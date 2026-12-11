// Asset: rhino_heavy_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Tracked Heavy Tank
// Single-root chassis_pivot -> tracks/wheels + turret_pivot -> barrel_pitch_pivot -> recoil_pivot

export const meta = {
    id: 'rhino_heavy_tank',
    name: 'Rhino Heavy Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotating_turret', 'recoil_cannon', 'openable_hatch'],
    sceneTags: ['tank', 'heavy_tank', 'military', 'tracked', 'armor', 'rhino', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_camo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 2.35, min: 1.85, max: 2.85, step: 0.25 },
        hasReactiveArmor: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Siege',
            values: { colorway: 'olive_drab', accentColor: '', barrelLength: 2.35, hasReactiveArmor: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Desert Scout',
            values: { colorway: 'desert_sand', accentColor: '', barrelLength: 1.85, hasReactiveArmor: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Siege Open',
            values: { colorway: 'olive_drab', accentColor: '#FF9E2C', barrelLength: 2.85, hasReactiveArmor: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Recon',
            values: { colorway: 'olive_drab', accentColor: '#00E5FF', barrelLength: 2.6, hasReactiveArmor: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Arctic Striker',
            values: { colorway: 'arctic_camo', accentColor: '#00E5FF', barrelLength: 2.1, hasReactiveArmor: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['armored_apc_transport', 'tactical_radar_truck', 'modular_bunker_wall', 'field_artillery_howitzer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, buildTrackAssembly, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_camo'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 1.85, 2.85, 2.35);
    const hasReactiveArmor = options.hasReactiveArmor !== undefined ? Boolean(options.hasReactiveArmor) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasReactiveArmor, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { armor: '#4E5B43', trim: '#343D2E', dark: '#2A2F35', rim: '#5A664F', brass: '#D4A24C', light: '#FF9E2C' },
        desert_sand: { armor: '#C8A878', trim: '#8F734E', dark: '#38322B', rim: '#A98A5C', brass: '#D4A24C', light: '#00E5FF' },
        arctic_camo: { armor: '#CFD9E2', trim: '#6B7A8C', dark: '#2E3640', rim: '#8C9BA8', brass: '#B8C4D0', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        hullLen: 4.32 * S,
        hullW: 1.84 * S,
        deckY: 1.16 * S,
        engineDeckY: 1.24 * S,
        bellyY: 0.34 * S,
        rWheel: 0.31 * S,
        wheelCenterY: 0.35 * S,
        trackX: 1.16 * S,
        trackW: 0.56 * S,
        trackFrontZ: 1.72 * S,
        trackRearZ: -1.72 * S,
        fenderY: 0.90 * S,
        turretZ: 0.06 * S,
        turretW: 1.98 * S,
        turretH: 0.68 * S,
        turretLen: 2.26 * S,
        mantletLocalY: 0.34 * S,
        mantletLocalZ: 1.04 * S,
        barrelLen: barrelLength * S,
        recoilStroke: 0.30 * S,
        hasReactiveArmor
    });

    const matArmor = makeMat('mat_tank_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.56, metalness: 0.16,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.14,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matDark = makeMat('mat_tank_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.78, metalness: 0.12, microKind: 'metal'
    });
    const matTrackBelt = makeMat('mat_tank_track_belt', 'secondary_trim', {
        color: '#22262C', roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matTrackPad = makeMat('mat_tank_track_pad', 'metal_hardware', {
        color: '#4A515B', roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80
    });
    const matWheelTire = makeMat('mat_tank_wheel_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matWheelRim = makeMat('mat_tank_wheel_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matGunMetal = makeMat('mat_tank_gunmetal', 'metal_hardware', {
        color: '#3B424C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
        color: '#7EC8E3', roughness: 0.10, metalness: 0.20,
        transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_tank_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.16, metalness: 0.06,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    const matDecalRhino = makeCanvasDecal('mat_tank_decal_rhino', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(240, 236, 222, 0.92)';
        ctx.fillStyle = 'rgba(240, 236, 222, 0.92)';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(44, h * 0.22);
        ctx.lineTo(132, h * 0.50);
        ctx.lineTo(44, h * 0.78);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(92, h * 0.22);
        ctx.lineTo(180, h * 0.50);
        ctx.lineTo(92, h * 0.78);
        ctx.stroke();
        ctx.font = 'bold 96px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('RH-01', 208, h * 0.52, w - 230);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.05, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_tank_dark) matByName.mat_tank_dark.color.set(p.dark);
        if (matByName.mat_tank_wheel_rim) matByName.mat_tank_wheel_rim.color.set(p.rim);
        if (matByName.mat_tank_brass) matByName.mat_tank_brass.color.set(p.brass);
        if (matByName.mat_tank_light) {
            matByName.mat_tank_light.color.set(lx);
            setDayEmissive(matByName.mat_tank_light, lx, 0.28);
            setNightEmissive(matByName.mat_tank_light, lx, 1.55);
        }
    });

    // ---- 1. Single-Root Chassis Pivot & Sloped Armored Hull ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const hullProfile = [
        [-2.08 * S, L.bellyY + 0.14 * S],
        [-1.78 * S, L.bellyY],
        [1.68 * S, L.bellyY],
        [2.16 * S, 0.72 * S],
        [1.42 * S, L.deckY],
        [-0.92 * S, L.deckY],
        [-1.12 * S, L.engineDeckY],
        [-2.04 * S, L.engineDeckY - 0.04 * S],
        [-2.14 * S, 0.84 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile, L.hullW, 0.045 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    const hullMesh = markNamedPart(makeMesh('tank_main_hull', hullGeo, matArmor));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const glacisPlate = makeMesh('front_glacis_plate', bakeConvexEdgeHighlight(makeRoundedBox(1.52 * S, 0.09 * S, 0.78 * S, 0.02 * S, 2, 2.5)), matTrim);
    glacisPlate.position.set(0, 0.93 * S, 1.72 * S);
    glacisPlate.rotation.x = 0.52;
    chassisPivot.add(glacisPlate);

    const driverHood = makeMesh('driver_visor_hood', makeRecessedPanel(0.54 * S, 0.18 * S, 0.26 * S, 0.035 * S, 0.05 * S, 0.012 * S), matDark);
    driverHood.position.set(0, L.deckY + 0.04 * S, 1.24 * S);
    const driverGlass = makeMesh('driver_visor_glass', makeRoundedBox(0.38 * S, 0.08 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlass, false);
    driverGlass.position.set(0, L.deckY + 0.045 * S, 1.35 * S);
    chassisPivot.add(driverHood, driverGlass);

    const prowBar = makeMesh('front_prow_bumper', bakeConvexEdgeHighlight(makeRoundedBox(1.88 * S, 0.18 * S, 0.24 * S, 0.028 * S, 2, 2.4)), matGunMetal);
    prowBar.position.set(0, 0.68 * S, 2.12 * S);
    chassisPivot.add(prowBar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shackle = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.14 * S, 0.16 * S, 0.20 * S, 0.025 * S, 1, 2.4), matBrass);
        shackle.position.set(sgn * 0.68 * S, 0.68 * S, 2.24 * S);
        const hlHousing = makeMesh(`headlight_housing_${tag}`, makeRecessedPanel(0.24 * S, 0.16 * S, 0.18 * S, 0.024 * S, 0.04 * S, 0.01 * S), matDark);
        hlHousing.position.set(sgn * 1.12 * S, L.fenderY + 0.12 * S, 1.94 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.09 * S, 0.03 * S, 0.008 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 1.12 * S, L.fenderY + 0.12 * S, 2.02 * S);
        const tlHousing = makeMesh(`taillight_housing_${tag}`, makeRecessedPanel(0.22 * S, 0.12 * S, 0.10 * S, 0.02 * S, 0.03 * S, 0.008 * S), matDark);
        tlHousing.rotation.y = Math.PI;
        tlHousing.position.set(sgn * 1.14 * S, L.fenderY + 0.08 * S, -2.02 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.14 * S, 0.065 * S, 0.026 * S, 0.006 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 1.14 * S, L.fenderY + 0.08 * S, -2.06 * S);
        chassisPivot.add(shackle, hlHousing, hlLens, tlHousing, tlLens);
    }

    // ---- 2. Rear Engine Deck, Louvers, Exhausts & Auxiliary Fuel Drums (back_34 + top_down polish) ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louver = makeMesh(`engine_louver_${tag}`, makeRecessedPanel(0.68 * S, 0.07 * S, 0.74 * S, 0.045 * S, 0.036 * S, 0.01 * S, { upAxis: '+y' }), matDark);
        louver.position.set(sgn * 0.44 * S, L.engineDeckY + 0.02 * S, -1.52 * S);
        chassisPivot.add(louver);

        const muffler = makeMesh(`exhaust_muffler_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.22 * S, 0.62 * S, 0.035 * S, 2, 2.5)), matGunMetal);
        muffler.position.set(sgn * 0.68 * S, L.engineDeckY - 0.12 * S, -2.02 * S);
        chassisPivot.add(muffler);
    }

    const rDrum = 0.16 * S;
    const drumGeo = makeLatheProfile([
        [0, -0.34 * S], [rDrum * 0.92, -0.34 * S], [rDrum, -0.30 * S],
        [rDrum, -0.10 * S], [rDrum * 1.06, -0.08 * S], [rDrum * 1.06, 0.08 * S],
        [rDrum, 0.10 * S], [rDrum, 0.30 * S], [rDrum * 0.92, 0.34 * S], [0, 0.34 * S]
    ], 14);
    drumGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const drum = makeMesh(`aux_fuel_drum_${tag}`, drumGeo, matTrim);
        drum.position.set(sgn * 0.44 * S, 0.88 * S, -2.22 * S);
        chassisPivot.add(drum);
        makeStrutBetween(`drum_bracket_${tag}`, [sgn * 0.44 * S, 0.88 * S, -1.96 * S], [sgn * 0.44 * S, 0.88 * S, -2.18 * S], 0.045 * S, matDark, { parent: chassisPivot });
    }
    drumGeo.dispose();

    // ---- 3. Track Assemblies, Fenders, Side Skirts & Roadwheels ----
    const rSprocket = L.rWheel * 0.92;
    const wheelRimGeo = makeLatheProfile([
        [0, -0.22 * S], [rSprocket * 0.86, -0.22 * S], [rSprocket * 0.86, -0.14 * S],
        [rSprocket * 0.62, -0.12 * S], [rSprocket * 0.62, 0.12 * S],
        [rSprocket * 0.86, 0.14 * S], [rSprocket * 0.86, 0.22 * S], [0, 0.22 * S]
    ], 14);
    wheelRimGeo.rotateZ(Math.PI * 0.5);

    const wheelTireGeo = makeLatheProfile([
        [0, -0.24 * S], [L.rWheel, -0.24 * S], [L.rWheel, -0.15 * S],
        [L.rWheel * 0.84, -0.14 * S], [L.rWheel * 0.84, 0.14 * S],
        [L.rWheel, 0.15 * S], [L.rWheel, 0.24 * S], [0, 0.24 * S]
    ], 14);
    wheelTireGeo.rotateZ(Math.PI * 0.5);

    for (const [axleTag, zPos] of [['f', L.trackFrontZ], ['r', L.trackRearZ]]) {
        makeStrutBetween(`drive_axle_${axleTag}`, [-L.trackX, L.wheelCenterY, zPos], [L.trackX, L.wheelCenterY, zPos], 0.075 * S, matDark, { parent: chassisPivot });
    }

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const trackGrp = buildTrackAssembly(
            `track_assembly_${side}`, chassisPivot,
            L.trackFrontZ, L.trackRearZ, L.wheelCenterY, L.rWheel,
            L.trackW, 0.055 * S, 12, matTrackBelt, matTrackPad
        );
        trackGrp.position.x = sgn * L.trackX;

        const fender = makeMesh(`track_fender_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.trackW + 0.12 * S, 0.10 * S, 4.18 * S, 0.022 * S, 2, 2.5)), matArmor);
        fender.position.set(sgn * (L.trackX + 0.02 * S), L.fenderY, 0);
        const skirt = makeMesh(`side_skirt_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.44 * S, 3.82 * S, 0.018 * S, 2, 2.5)), matTrim);
        skirt.position.set(sgn * (L.trackX + L.trackW * 0.5 + 0.05 * S), L.fenderY - 0.22 * S, 0);
        chassisPivot.add(fender, skirt);

        for (const [axleTag, zPos] of [['f', L.trackFrontZ], ['r', L.trackRearZ]]) {
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackX, L.wheelCenterY, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            const rim = makeMesh(`sprocket_rim_${axleTag}${side}`, wheelRimGeo, matWheelRim);
            const hub = makeMesh(`sprocket_hub_${axleTag}${side}`, makeRoundedBox(0.52 * S, 0.16 * S, 0.16 * S, 0.025 * S, 1, 2.4), matBrass);
            wPivot.add(rim, hub);
        }

        for (const [idx, zBogie] of [-0.86 * S, 0, 0.86 * S].entries()) {
            const bogieTire = makeMesh(`roadwheel_tire_${side}_${idx}`, wheelTireGeo, matWheelTire);
            bogieTire.position.set(sgn * L.trackX, L.wheelCenterY, zBogie);
            const bogieHub = makeMesh(`roadwheel_hub_${side}_${idx}`, wheelRimGeo, matWheelRim);
            bogieHub.position.set(sgn * L.trackX, L.wheelCenterY, zBogie);
            chassisPivot.add(bogieTire, bogieHub);
            makeStrutBetween(`bogie_arm_${side}_${idx}`, [sgn * (L.hullW * 0.48), L.wheelCenterY + 0.06 * S, zBogie], [sgn * L.trackX, L.wheelCenterY, zBogie], 0.055 * S, matDark, { parent: chassisPivot });
        }
    }
    wheelRimGeo.dispose();
    wheelTireGeo.dispose();

    // ---- 4. Turret Ring, Rotating Turret, Asymmetric Cupola & Optics ----
    const turretCollarGeo = makeLatheProfile([
        [0, 0], [0.92 * S, 0], [0.92 * S, 0.09 * S], [0.84 * S, 0.12 * S], [0, 0.12 * S]
    ], 20);
    const turretCollar = makeMesh('turret_ring_collar', turretCollarGeo, matDark);
    turretCollar.position.set(0, L.deckY - 0.02 * S, L.turretZ);
    chassisPivot.add(turretCollar);
    turretCollarGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.deckY + 0.08 * S, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const turretCore = markNamedPart(makeMesh('turret_main_body', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretH, L.turretLen, 0.075 * S, 2, 2.35, 0.88)), matArmor));
    turretCore.position.set(0, L.turretH * 0.5, -0.06 * S);
    turretPivot.add(turretCore);

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`turret_cheek_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.turretH * 0.78, 0.96 * S, 0.04 * S, 2, 2.4)), matTrim);
        cheek.position.set(sgn * (L.turretW * 0.44), L.turretH * 0.48, 0.62 * S);
        cheek.rotation.y = sgn * 0.24;
        turretPivot.add(cheek);
    }

    const bustleRack = makeMesh('turret_rear_bustle', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW * 0.84, 0.34 * S, 0.54 * S, 0.03 * S, 2, 2.5)), matDark);
    bustleRack.position.set(0, L.turretH * 0.58, -1.32 * S);
    const ammoCrate = makeMesh('turret_stowage_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.26 * S, 0.36 * S, 0.025 * S, 2, 2.5)), matTrim);
    ammoCrate.position.set(0, L.turretH * 0.62, -1.32 * S);
    turretPivot.add(bustleRack, ammoCrate);

    // Mount Rhino unit insignia decals on both turret sides
    mountSurfaceDecal('decal_turret_l', turretCore, matDecalRhino, [0.84 * S, 0.42 * S], { face: '+x', surfaceOffset: 0.005, conformToSurface: 'auto' });
    mountSurfaceDecal('decal_turret_r', turretCore, matDecalRhino, [0.84 * S, 0.42 * S], { face: '-x', surfaceOffset: 0.005, conformToSurface: 'auto' });

    // Hero Asymmetry Left (+X): Commander Cupola + Articulated Openable Hatch + Pintle MG
    const cupolaBaseGeo = makeLatheProfile([
        [0, 0], [0.38 * S, 0], [0.36 * S, 0.16 * S], [0.32 * S, 0.18 * S], [0, 0.18 * S]
    ], 16);
    const cupolaBase = makeMesh('commander_cupola_ring', cupolaBaseGeo, matTrim);
    cupolaBase.position.set(0.42 * S, L.turretH - 0.02 * S, -0.18 * S);
    turretPivot.add(cupolaBase);
    cupolaBaseGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('commander_hatch_pivot', turretPivot, [0.42 * S, L.turretH + 0.16 * S, -0.52 * S], {
        role: 'hatch_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'commander_hatch_offset', { rot: [-openAmount * 1.48, 0, 0] });
    const hatchLidGeo = makeLatheProfile([[0, 0], [0.34 * S, 0], [0.32 * S, 0.07 * S], [0, 0.08 * S]], 16);
    const hatchLid = makeMesh('commander_hatch_lid', hatchLidGeo, matArmor);
    hatchLid.position.set(0, 0, 0.34 * S);
    const hatchHandle = makeMesh('commander_hatch_handle', makeRoundedBox(0.18 * S, 0.04 * S, 0.04 * S, 0.01 * S, 1, 2.4), matBrass);
    hatchHandle.position.set(0, 0.09 * S, 0.46 * S);
    hatchOffset.add(hatchLid, hatchHandle);
    hatchLidGeo.dispose();

    // Hero Asymmetry Right (-X): Gunner Thermal Sight Housing + Whip Radio Antenna
    const opticBox = makeMesh('gunner_optic_housing', makeRecessedPanel(0.34 * S, 0.24 * S, 0.36 * S, 0.032 * S, 0.05 * S, 0.012 * S), matDark);
    opticBox.position.set(-0.46 * S, L.turretH + 0.08 * S, 0.44 * S);
    const opticLens = makeMesh('gunner_optic_lens', makeRoundedBox(0.22 * S, 0.12 * S, 0.03 * S, 0.01 * S, 1, 2.6), matLight, false);
    opticLens.position.set(-0.46 * S, L.turretH + 0.08 * S, 0.60 * S);
    turretPivot.add(opticBox, opticLens);

    const antBase = makeMesh('antenna_mount_base', makeRoundedBox(0.12 * S, 0.14 * S, 0.12 * S, 0.02 * S, 1, 2.4), matDark);
    antBase.position.set(-0.62 * S, L.turretH + 0.04 * S, -0.82 * S);
    const antWhipGeo = makeTaperedTube([
        [-0.62 * S, L.turretH + 0.08 * S, -0.82 * S],
        [-0.65 * S, L.turretH + 0.72 * S, -0.94 * S],
        [-0.70 * S, L.turretH + 1.38 * S, -1.16 * S]
    ], [0.022 * S, 0.012 * S, 0.006 * S], 10, 6);
    const antWhip = makeMesh('radio_whip_antenna', antWhipGeo, matGunMetal);
    turretPivot.add(antBase, antWhip);
    antWhipGeo.dispose();

    // ---- 5. Barrel Pitch, Recoil Slide & Rhino Heavy Cannon ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, L.mantletLocalY, L.mantletLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-22, 8] }
    }));

    const mantletMesh = markNamedPart(makeMesh('gun_mantlet_shield', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.42 * S, 0.40 * S, 0.055 * S, 2, 2.4)), matGunMetal));
    mantletMesh.position.set(0, 0, 0.04 * S);
    const coaxBarrelGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.028 * S, 0.46 * S], [0, 0.46 * S]], 8);
    coaxBarrelGeo.rotateX(Math.PI * 0.5);
    const coaxBarrel = makeMesh('coax_mg_barrel', coaxBarrelGeo, matDark);
    coaxBarrel.position.set(0.24 * S, 0.02 * S, 0.12 * S);
    barrelPitchPivot.add(mantletMesh, coaxBarrel);
    coaxBarrelGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const rBarrelBase = 0.115 * S;
    const rBarrelTip = 0.082 * S;
    const barrelProfile = [
        [0, 0.08 * S],
        [rBarrelBase * 1.18, 0.08 * S],
        [rBarrelBase * 1.18, 0.34 * S],
        [rBarrelBase, 0.38 * S],
        [rBarrelBase * 0.94, L.barrelLen * 0.40],
        [rBarrelBase * 1.38, L.barrelLen * 0.44],
        [rBarrelBase * 1.38, L.barrelLen * 0.60],
        [rBarrelTip * 1.06, L.barrelLen * 0.64],
        [rBarrelTip, L.barrelLen - 0.24 * S],
        [rBarrelTip * 1.32, L.barrelLen - 0.22 * S],
        [rBarrelTip * 1.32, L.barrelLen],
        [0, L.barrelLen]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, 16);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('main_cannon_barrel', barrelGeo, matGunMetal));
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    const muzzleBrake = makeMesh('rhino_muzzle_brake', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.22 * S, 0.34 * S, 0.03 * S, 2, 2.5)), matDark);
    muzzleBrake.position.set(0, 0, L.barrelLen - 0.10 * S);
    const muzzleCollar = makeMesh('muzzle_brass_collar', makeRoundedBox(0.28 * S, 0.24 * S, 0.06 * S, 0.014 * S, 1, 2.4), matBrass);
    muzzleCollar.position.set(0, 0, L.barrelLen - 0.24 * S);
    recoilPivot.add(muzzleBrake, muzzleCollar);

    // ---- 6. Structure Knob: Reactive Armor (ERA Blocks, Smoke Launchers & Rhino Ram Horn) ----
    if (L.hasReactiveArmor) {
        const eraGrp = makeGroup('reactive_armor_kit');
        const eraSkirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.32 * S, 0.56 * S, 0.016 * S, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            for (const [idx, zEra] of [-1.28 * S, -0.64 * S, 0, 0.64 * S, 1.28 * S].entries()) {
                const block = makeMesh(`era_skirt_${side}_${idx}`, eraSkirtGeo, matArmor);
                block.position.set(sgn * (L.trackX + L.trackW * 0.5 + 0.12 * S), L.fenderY - 0.20 * S, zEra);
                eraGrp.add(block);
            }
        }
        eraSkirtGeo.dispose();

        const ramBlade = makeMesh('rhino_ram_blade', bakeConvexEdgeHighlight(makeRoundedBox(2.28 * S, 0.32 * S, 0.22 * S, 0.03 * S, 2, 2.4)), matGunMetal);
        ramBlade.position.set(0, 0.44 * S, 2.28 * S);
        ramBlade.rotation.x = 0.28;
        const rhinoHorn = makeMesh('rhino_prow_crest', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.28 * S, 0.34 * S, 0.04 * S, 2, 2.2, 0.55)), matBrass);
        rhinoHorn.position.set(0, 0.72 * S, 2.28 * S);
        rhinoHorn.rotation.x = -0.32;
        eraGrp.add(ramBlade, rhinoHorn);
        chassisPivot.add(eraGrp);

        const smokeGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.22 * S], [0, 0.22 * S]], 8);
        smokeGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            for (let k = 0; k < 3; k++) {
                const tube = makeMesh(`smoke_launcher_${side}_${k}`, smokeGeo, matGunMetal);
                tube.position.set(sgn * (L.turretW * 0.52 + 0.06 * S), L.turretH * 0.54 + k * 0.04 * S, 0.48 * S - k * 0.09 * S);
                tube.rotation.set(-0.42, sgn * 0.36, 0);
                turretPivot.add(tube);
            }
            const cheekEra = makeMesh(`era_turret_cheek_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.36 * S, 0.62 * S, 0.02 * S, 2, 2.5)), matArmor);
            cheekEra.position.set(sgn * (L.turretW * 0.52 + 0.02 * S), L.turretH * 0.48, 0.62 * S);
            cheekEra.rotation.y = sgn * 0.24;
            turretPivot.add(cheekEra);
        }
        smokeGeo.dispose();
    }

    // ---- 7. Strongly-Bound Sockets & Analytical Physics Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.deckY - 0.38 * S, 0.96 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.08 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretPivot, [0.42 * S, L.turretH + 0.24 * S, 0.16 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider(chassisPivot, { name: 'col_tank_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretPivot, { name: 'col_tank_turret', type: 'box', parentNode: turretPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.trackFrontZ - L.trackRearZ).toFixed(4))
        }
    });
}