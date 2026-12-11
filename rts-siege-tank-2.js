// Asset: rts_siege_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Dual-Track Heavy Siege Tank
// Features: Caterpillar Tracks, Articulated Siege Stabilizers + Pistons, 360° Turret, Recoil Siege Cannon

export const meta = {
    id: 'rts_siege_tank',
    name: 'RTS Siege Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotating_turret', 'siege_mode_deploy'],
    sceneTags: ['rts', 'siege_tank', 'tank', 'armored_vehicle', 'military', 'tracked', 'heavy_armor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terran_olive', options: ['terran_olive', 'desert_vanguard', 'crimson_dominion', 'arctic_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 2.35, min: 1.85, max: 2.95, step: 0.22 },
        hasSideStabilizers: { type: 'boolean', group: 'structure', default: true },
        siegeDeploy: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Terran Siege Standard',
            values: { colorway: 'terran_olive', accentColor: '', barrelLength: 2.35, hasSideStabilizers: true, siegeDeploy: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Assault Tank',
            values: { colorway: 'desert_vanguard', accentColor: '', barrelLength: 1.85, hasSideStabilizers: false, siegeDeploy: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Deployed Siege Artillery',
            values: { colorway: 'crimson_dominion', accentColor: '', barrelLength: 2.95, hasSideStabilizers: true, siegeDeploy: 1.0, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Arctic Night Bombardment',
            values: { colorway: 'arctic_siege', accentColor: '#00E5FF', barrelLength: 2.57, hasSideStabilizers: true, siegeDeploy: 0.75, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Rapid Striker',
            values: { colorway: 'desert_vanguard', accentColor: '#FF9E2C', barrelLength: 2.07, hasSideStabilizers: false, siegeDeploy: 0.25, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['rts_command_bunker', 'rts_supply_depot', 'rts_missile_turret', 'rts_marine_trooper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, buildTrackAssembly, buildTelescopingPiston,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terran_olive', 'desert_vanguard', 'crimson_dominion', 'arctic_siege'], 'terran_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 1.85, 2.95, 2.35);
    const hasSideStabilizers = options.hasSideStabilizers !== undefined ? Boolean(options.hasSideStabilizers) : true;
    const siegeDeploy = clamp(options.siegeDeploy, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasSideStabilizers, siegeDeploy, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        terran_olive: { armor: '#4E5D47', armorDark: '#364133', trim: '#2B3038', steel: '#7D8792', brass: '#C99A49', stripe: '#E5A93B', glow: '#00E5FF', unit: '07' },
        desert_vanguard: { armor: '#B89B72', armorDark: '#87704F', trim: '#322E2A', steel: '#8B8E92', brass: '#D4A24C', stripe: '#C94B3B', glow: '#FF9E2C', unit: '14' },
        crimson_dominion: { armor: '#8A323B', armorDark: '#592027', trim: '#252830', steel: '#8A94A0', brass: '#D4A24C', stripe: '#F0C040', glow: '#FF5A36', unit: '99' },
        arctic_siege: { armor: '#C9D6E2', armorDark: '#7C8FA3', trim: '#262D38', steel: '#95A3B3', brass: '#B6C2CF', stripe: '#2F6FD6', glow: '#00E5FF', unit: '42' }
    };
    const pal = PALETTES[colorway] || PALETTES.terran_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hullL: 4.28 * S,
        hullW: 2.02 * S,
        groundY: 0.28 * S,
        deckY: 1.16 * S,
        trackOffsetX: 1.24 * S,
        trackW: 0.62 * S,
        trackThick: 0.075 * S,
        rWheel: 0.33 * S,
        trackCenterY: 0.405 * S,
        frontAxleZ: 1.66 * S,
        rearAxleZ: -1.66 * S,
        turretZ: -0.18 * S,
        turretBaseY: 1.20 * S,
        turretW: 1.88 * S,
        turretH: 0.64 * S,
        turretL: 2.16 * S,
        barrelLen: barrelLength * S,
        rBarrel: 0.115 * S,
        recoilStroke: 0.34 * S,
        siegeDeploy,
        hasSideStabilizers
    });

    const matArmor = makeMat('mat_tank_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.18, hdrMetalness: 0.32, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matArmorDark = makeMat('mat_tank_armor_dark', 'secondary_trim', {
        color: pal.armorDark, roughness: 0.56, metalness: 0.16, hdrMetalness: 0.28, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matSteel = makeMat('mat_tank_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matChrome = makeMat('mat_tank_chrome', 'metal_hardware', {
        color: '#D5DEE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.86
    });
    const matTrackBelt = makeMat('mat_tank_track_belt', 'secondary_trim', {
        color: '#22262D', roughness: 0.88, metalness: 0.06, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matTrackPad = makeMat('mat_tank_track_pad', 'metal_hardware', {
        color: '#3B424D', roughness: 0.64, metalness: 0.34, hdrMetalness: 0.62, aoAxis: 'radial_x'
    });
    const matRoadWheel = makeMat('mat_tank_wheel_hub', 'metal_hardware', {
        color: pal.armorDark, roughness: 0.44, metalness: 0.32, hdrMetalness: 0.55, aoAxis: 'radial_x'
    });
    const matWheelRim = makeMat('mat_tank_wheel_rim', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.85, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_tank_optics_glass', 'glass_clear', {
        color: '#7FD6F7', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_tank_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHeadlight = makeMat('mat_tank_headlight', 'emissive_core', {
        color: '#FFF4D4', roughness: 0.12, metalness: 0.05,
        emissive: '#FFE8B0', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#FFE8B0', dayEmissiveIntensity: 0.25, nightEmissive: '#FFE8B0', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF3240', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3240', emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: '#FF3240', dayEmissiveIntensity: 0.22, nightEmissive: '#FF3240', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    const decalInsigniaMat = makeCanvasDecal('mat_decal_siege_insignia', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(24, 56, w - 48, 36);
        ctx.fillRect(24, h - 92, w - 48, 22);
        ctx.fillStyle = '#181C22';
        for (let i = 0; i < 8; i++) {
            ctx.beginPath();
            ctx.moveTo(32 + i * 62, 56);
            ctx.lineTo(62 + i * 62, 56);
            ctx.lineTo(44 + i * 62, 92);
            ctx.lineTo(14 + i * 62, 92);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 164px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.unit, w * 0.5, h * 0.52, w - 72);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('SIEGE DIV', w * 0.5, h - 122, w - 80);
    }, { width: 512, height: 512, roughness: 0.58, metalness: 0.05, transparent: true });

    const decalHazardMat = makeCanvasDecal('mat_decal_siege_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1C2026';
        ctx.fillRect(16, 20, w - 32, h - 40);
        ctx.fillStyle = pal.stripe;
        for (let i = -2; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(24 + i * 64, 28);
            ctx.lineTo(54 + i * 64, 28);
            ctx.lineTo(28 + i * 64, h - 28);
            ctx.lineTo(-2 + i * 64, h - 28);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#14181E';
        ctx.fillRect(w * 0.22, h * 0.28, w * 0.56, h * 0.44);
        ctx.fillStyle = '#F5F7FA';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION BLAST', w * 0.5, h * 0.5, w * 0.5);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.05, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terran_olive;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_armor_dark) matByName.mat_tank_armor_dark.color.set(p.armorDark);
        if (matByName.mat_tank_wheel_hub) matByName.mat_tank_wheel_hub.color.set(p.armorDark);
        if (matByName.mat_tank_steel) matByName.mat_tank_steel.color.set(p.steel);
        if (matByName.mat_tank_wheel_rim) matByName.mat_tank_wheel_rim.color.set(p.steel);
        if (matByName.mat_tank_brass) matByName.mat_tank_brass.color.set(p.brass);
        if (matByName.mat_tank_core_glow) {
            matByName.mat_tank_core_glow.color.set(gx);
            setDayEmissive(matByName.mat_tank_core_glow, gx, 0.35);
            setNightEmissive(matByName.mat_tank_core_glow, gx, 1.55);
        }
    });

    // ---- 1. Single-Root Chassis Pivot & Sloped Armored Hull ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const hullProfile2D = [
        [-2.06 * S, 0.44 * S],
        [-2.14 * S, 0.88 * S],
        [-1.88 * S, L.deckY],
        [1.18 * S, L.deckY],
        [2.14 * S, 0.78 * S],
        [2.02 * S, 0.40 * S],
        [1.56 * S, L.groundY],
        [-1.62 * S, L.groundY]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile2D, L.hullW, 0.045 * S, {
        axis: 'x', cornerRadius: 0.05 * S, bevelSegments: 2, creaseDeg: 40
    }));
    const hullMesh = markNamedPart(makeMesh('tank_main_hull', hullGeo, matArmor));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const upperGlacisPlate = makeMesh('front_glacis_plate', bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, 0.10 * S, 0.92 * S, 0.02 * S, 2, 2.5)), matArmorDark);
    upperGlacisPlate.position.set(0, 0.99 * S, 1.62 * S);
    upperGlacisPlate.rotation.x = 0.38;
    chassisPivot.add(upperGlacisPlate);

    const driverBay = makeMesh('driver_viewport_housing', makeRecessedPanel(0.68 * S, 0.22 * S, 0.18 * S, 0.036 * S, 0.075 * S, 0.012 * S), matTrim);
    driverBay.position.set(0, 1.07 * S, 1.46 * S);
    driverBay.rotation.x = 0.22;
    const driverGlass = makeMesh('driver_viewport_glass', makeRoundedBox(0.54 * S, 0.11 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlass, false);
    driverGlass.position.set(0, 1.07 * S, 1.49 * S);
    driverGlass.rotation.x = 0.22;
    const frontRamBar = makeMesh('front_dozer_bumper', bakeConvexEdgeHighlight(makeRoundedBox(1.92 * S, 0.22 * S, 0.22 * S, 0.028 * S, 2, 2.5)), matTrim);
    frontRamBar.position.set(0, 0.48 * S, 2.08 * S);
    chassisPivot.add(driverBay, driverGlass, frontRamBar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shackle = makeMesh(`front_tow_shackle_${tag}`, makeRoundedBox(0.11 * S, 0.16 * S, 0.18 * S, 0.02 * S, 1, 2.5), matSteel);
        shackle.position.set(sgn * 0.66 * S, 0.56 * S, 2.16 * S);
        const hlPod = makeMesh(`headlight_pod_${tag}`, makeRecessedPanel(0.24 * S, 0.18 * S, 0.14 * S, 0.026 * S, 0.045 * S, 0.01 * S), matTrim);
        hlPod.position.set(sgn * 0.78 * S, 0.90 * S, 1.94 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.10 * S, 0.035 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.78 * S, 0.90 * S, 2.00 * S);
        const tlPod = makeMesh(`taillight_pod_${tag}`, makeRecessedPanel(0.24 * S, 0.14 * S, 0.10 * S, 0.022 * S, 0.032 * S, 0.008 * S), matTrim);
        tlPod.rotation.y = Math.PI;
        tlPod.position.set(sgn * 0.76 * S, 0.88 * S, -2.10 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.075 * S, 0.03 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.76 * S, 0.88 * S, -2.14 * S);
        chassisPivot.add(shackle, hlPod, hlLens, tlPod, tlLens);
    }

    // ---- 2. Rear Engine Deck, Radiator Louvers, Exhausts & Fuel Drums (Back-3/4 + Top-Down) ----
    const engineDeck = makeMesh('rear_engine_deck', bakeConvexEdgeHighlight(makeRoundedBox(1.82 * S, 0.12 * S, 1.18 * S, 0.024 * S, 2, 2.5)), matArmorDark);
    engineDeck.position.set(0, L.deckY + 0.04 * S, -1.36 * S);
    chassisPivot.add(engineDeck);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vent = makeMesh(`engine_radiator_vent_${tag}`, makeRecessedPanel(0.66 * S, 0.09 * S, 0.76 * S, 0.04 * S, 0.045 * S, 0.01 * S, { upAxis: '+y' }), matTrim);
        vent.position.set(sgn * 0.46 * S, L.deckY + 0.105 * S, -1.38 * S);
        chassisPivot.add(vent);
        for (let k = 0; k < 4; k++) {
            const slat = makeMesh(`vent_slat_${tag}_${k}`, makeRoundedBox(0.56 * S, 0.024 * S, 0.08 * S, 0.005 * S, 1, 2.5), matSteel);
            slat.position.set(sgn * 0.46 * S, L.deckY + 0.115 * S, (-1.62 + k * 0.16) * S);
            slat.rotation.x = 0.25;
            chassisPivot.add(slat);
        }
    }

    const rDrum = 0.19 * S;
    const drumGeo = makeLatheProfile([
        [0, -0.32 * S], [rDrum * 0.88, -0.32 * S], [rDrum, -0.28 * S],
        [rDrum, -0.10 * S], [rDrum * 1.06, -0.08 * S], [rDrum * 1.06, -0.04 * S], [rDrum, -0.02 * S],
        [rDrum, 0.02 * S], [rDrum * 1.06, 0.04 * S], [rDrum * 1.06, 0.08 * S], [rDrum, 0.10 * S],
        [rDrum, 0.28 * S], [rDrum * 0.88, 0.32 * S], [0, 0.32 * S]
    ], 14);
    drumGeo.rotateZ(Math.PI * 0.5);

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.082 * S, 0], [0.082 * S, 0.36 * S], [0.096 * S, 0.38 * S], [0.096 * S, 0.46 * S], [0.068 * S, 0.46 * S], [0, 0.42 * S]
    ], 10);
    exhaustGeo.rotateX(-Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const drum = makeMesh(`rear_fuel_drum_${tag}`, drumGeo, matArmorDark);
        drum.position.set(sgn * 0.48 * S, 0.68 * S, -2.24 * S);
        makeStrutBetween(`fuel_drum_brace_${tag}`, [sgn * 0.48 * S, 0.68 * S, -1.96 * S], [sgn * 0.48 * S, 0.68 * S, -2.24 * S], 0.045 * S, matTrim, { parent: chassisPivot });
        const pipe = makeMesh(`rear_exhaust_stack_${tag}`, exhaustGeo, matSteel);
        pipe.position.set(sgn * 0.72 * S, 1.04 * S, -1.86 * S);
        pipe.rotation.x = -0.22;
        chassisPivot.add(drum, pipe);
    }
    drumGeo.dispose();
    exhaustGeo.dispose();

    // ---- 3. Dual Armored Caterpillar Track Pods, Road Wheels & Side Skirts ----
    const roadWheelGeo = makeLatheProfile([
        [0, -0.24 * S], [L.rWheel * 0.78, -0.24 * S], [L.rWheel * 0.90, -0.21 * S],
        [L.rWheel * 0.90, -0.10 * S], [L.rWheel * 0.76, -0.08 * S], [L.rWheel * 0.76, 0.08 * S],
        [L.rWheel * 0.90, 0.10 * S], [L.rWheel * 0.90, 0.21 * S], [L.rWheel * 0.78, 0.24 * S], [0, 0.24 * S]
    ], 14);
    roadWheelGeo.rotateZ(Math.PI * 0.5);

    const hubCapGeo = makeLatheProfile([
        [0, -0.265 * S], [L.rWheel * 0.42, -0.265 * S], [L.rWheel * 0.48, -0.22 * S],
        [L.rWheel * 0.48, 0.22 * S], [L.rWheel * 0.42, 0.265 * S], [0, 0.265 * S]
    ], 12);
    hubCapGeo.rotateZ(Math.PI * 0.5);

    const skirtProfile2D = [
        [-2.08 * S, 0.56 * S],
        [-2.14 * S, 0.88 * S],
        [-1.78 * S, 1.04 * S],
        [1.78 * S, 1.04 * S],
        [2.16 * S, 0.86 * S],
        [2.08 * S, 0.56 * S],
        [1.72 * S, 0.68 * S],
        [-1.72 * S, 0.68 * S]
    ];
    const skirtGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(skirtProfile2D, L.trackW + 0.14 * S, 0.028 * S, {
        axis: 'x', cornerRadius: 0.035 * S, bevelSegments: 2, creaseDeg: 38
    }));

    const wheelZList = [
        ['f', L.frontAxleZ],
        ['m1', 0.56 * S],
        ['m2', -0.56 * S],
        ['r', L.rearAxleZ]
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackX = sgn * L.trackOffsetX;
        const trackGrp = buildTrackAssembly(
            `track_pod_${side}`, chassisPivot, L.frontAxleZ, L.rearAxleZ,
            L.trackCenterY, L.rWheel, L.trackW, L.trackThick, 14, matTrackBelt, matTrackPad
        );
        trackGrp.position.x = trackX;

        const skirt = markNamedPart(makeMesh(`armored_skirt_${side}`, skirtGeo, matArmor));
        skirt.position.x = trackX;
        chassisPivot.add(skirt);

        for (let b = 0; b < 4; b++) {
            const zPlate = (-1.18 + b * 0.78) * S;
            const eraBlock = makeMesh(`side_era_plate_${side}_${b}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.30 * S, 0.64 * S, 0.018 * S, 2, 2.5)), matArmorDark);
            eraBlock.position.set(trackX + sgn * (L.trackW * 0.5 + 0.085 * S), 0.82 * S, zPlate);
            chassisPivot.add(eraBlock);
        }

        for (const [wTag, zPos] of wheelZList) {
            makeStrutBetween(
                `suspension_arm_${wTag}${side}`,
                [sgn * (L.hullW * 0.44), 0.46 * S, zPos],
                [trackX, L.trackCenterY, zPos],
                0.068 * S, matTrim, { parent: chassisPivot }
            );
            const wPivot = mountPivotAtLocal(`wheel_${wTag}${side}_pivot`, chassisPivot, [trackX, L.trackCenterY, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            wPivot.add(
                makeMesh(`road_wheel_${wTag}${side}`, roadWheelGeo, matRoadWheel),
                makeMesh(`wheel_hub_${wTag}${side}`, hubCapGeo, matWheelRim)
            );
        }
    }
    roadWheelGeo.dispose();
    hubCapGeo.dispose();
    skirtGeo.dispose();

    // ---- 4. Articulated Siege Stabilizer Outriggers + Hydraulic Pistons (Structure Knob) ----
    if (hasSideStabilizers) {
        const deployAngle = 0.16 + siegeDeploy * 0.58;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const mountX = sgn * (L.trackOffsetX + L.trackW * 0.5 + 0.06 * S);
            const mountY = 0.86 * S;
            const mountZ = -0.22 * S;

            const stabHousing = makeMesh(`siege_stab_housing_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.36 * S, 0.88 * S, 0.025 * S, 2, 2.5)), matTrim);
            stabHousing.position.set(mountX - sgn * 0.04 * S, mountY, mountZ);
            chassisPivot.add(stabHousing);

            const stabPivot = markNamedPart(mountPivotAtLocal(`stabilizer_${side}_pivot`, chassisPivot, [mountX + sgn * 0.06 * S, mountY - 0.06 * S, mountZ], {
                role: 'siege_stabilizer', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-45, 10] : [-10, 45] }
            }));
            const stabHost = makeOffsetGroup(stabPivot, `stabilizer_${side}_offset`, { rot: [0, 0, -sgn * deployAngle] });

            const armBeam = makeMesh(`siege_stab_arm_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.22 * S, 0.44 * S, 0.024 * S, 2, 2.5)), matArmor);
            armBeam.position.set(sgn * 0.36 * S, -0.10 * S, 0);
            const spadeFoot = makeMesh(`siege_stab_spade_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.18 * S, 0.68 * S, 0.022 * S, 2, 2.5)), matSteel);
            spadeFoot.position.set(sgn * 0.72 * S, -0.20 * S, 0);
            spadeFoot.rotation.z = sgn * 0.42;
            const spadeClawF = makeMesh(`siege_stab_claw_f_${side}`, makeRoundedBox(0.18 * S, 0.22 * S, 0.14 * S, 0.014 * S, 1, 2.4), matTrim);
            spadeClawF.position.set(sgn * 0.78 * S, -0.30 * S, 0.22 * S);
            const spadeClawR = makeMesh(`siege_stab_claw_r_${side}`, makeRoundedBox(0.18 * S, 0.22 * S, 0.14 * S, 0.014 * S, 1, 2.4), matTrim);
            spadeClawR.position.set(sgn * 0.78 * S, -0.30 * S, -0.22 * S);
            stabHost.add(armBeam, spadeFoot, spadeClawF, spadeClawR);

            buildTelescopingPiston(
                `siege_piston_${side}`,
                chassisPivot,
                [mountX - sgn * 0.02 * S, mountY + 0.14 * S, mountZ],
                stabHost,
                [sgn * 0.56 * S, 0.01 * S, 0],
                [0.052 * S, 0.032 * S],
                { cylinder: matTrim, rod: matChrome },
                { maxStrokeRatio: 1.85 }
            );
        }
    }

    // ---- 5. Heavy 360° Siege Turret, Asymmetric Commander Cupola & Targeting Radar ----
    const slewRingGeo = makeLatheProfile([
        [0, 0], [0.84 * S, 0], [0.88 * S, 0.06 * S], [0.82 * S, 0.14 * S], [0, 0.14 * S]
    ], 18);
    const slewRing = makeMesh('turret_slew_ring', slewRingGeo, matTrim);
    slewRing.position.set(0, L.deckY - 0.03 * S, L.turretZ);
    chassisPivot.add(slewRing);
    slewRingGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.turretBaseY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const turretPoly2D = [
        [-0.78 * S, -1.04 * S],
        [0.78 * S, -1.04 * S],
        [0.98 * S, -0.26 * S],
        [0.78 * S, 0.82 * S],
        [-0.78 * S, 0.82 * S],
        [-0.98 * S, -0.26 * S]
    ];
    const turretCoreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(turretPoly2D, L.turretH, 0.055 * S, {
        axis: 'y', cornerRadius: 0.07 * S, bevelSegments: 2, creaseDeg: 40
    }));
    const turretCore = markNamedPart(makeMesh('turret_armored_body', turretCoreGeo, matArmor));
    turretCore.position.y = L.turretH * 0.5 + 0.04 * S;
    turretPivot.add(turretCore);
    turretCoreGeo.dispose();

    const turretRoofCap = makeMesh('turret_roof_plate', bakeConvexEdgeHighlight(makeRoundedBox(1.32 * S, 0.11 * S, 1.54 * S, 0.025 * S, 2, 2.5)), matArmorDark);
    turretRoofCap.position.set(0, L.turretH + 0.06 * S, -0.14 * S);
    const ammoBustle = makeMesh('turret_rear_bustle', bakeConvexEdgeHighlight(makeRoundedBox(1.44 * S, 0.44 * S, 0.48 * S, 0.028 * S, 2, 2.5)), matArmorDark);
    ammoBustle.position.set(0, L.turretH * 0.56, -1.16 * S);
    const bustleCore = makeMesh('turret_reactor_core', makeRoundedBox(0.56 * S, 0.16 * S, 0.08 * S, 0.016 * S, 1, 2.6), matGlow, false);
    bustleCore.position.set(0, L.turretH * 0.58, -1.39 * S);
    turretPivot.add(turretRoofCap, ammoBustle, bustleCore);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheekPlate = makeMesh(`turret_cheek_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.46 * S, 1.06 * S, 0.022 * S, 2, 2.5)), matArmorDark);
        cheekPlate.position.set(sgn * 0.94 * S, L.turretH * 0.52, -0.06 * S);
        cheekPlate.rotation.z = -sgn * 0.14;
        turretPivot.add(cheekPlate);

        for (let g = 0; g < 3; g++) {
            const tube = makeMesh(`smoke_launcher_${tag}_${g}`, makeRoundedBox(0.068 * S, 0.068 * S, 0.22 * S, 0.015 * S, 1, 2.4), matSteel);
            tube.position.set(sgn * (0.94 + g * 0.045) * S, L.turretH * 0.72, (0.48 - g * 0.10) * S);
            tube.rotation.set(-0.42, sgn * 0.35, 0);
            turretPivot.add(tube);
        }
    }

    // Asymmetric Commander Cupola (+X Left) with Hinged Hatch
    const cupolaGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.34 * S, 0.14 * S], [0.30 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    const cupolaBase = makeMesh('commander_cupola_ring', cupolaGeo, matTrim);
    cupolaBase.position.set(0.38 * S, L.turretH + 0.09 * S, -0.22 * S);
    turretPivot.add(cupolaBase);
    cupolaGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', turretPivot, [0.38 * S, L.turretH + 0.27 * S, -0.52 * S], {
        role: 'commander_hatch', axes: ['x'], limitsDeg: { x: [-95, 0] }
    }));
    const hatchHost = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-siegeDeploy * 0.38, 0, 0] });
    const hatchLidGeo = makeLatheProfile([[0, 0], [0.30 * S, 0], [0.27 * S, 0.06 * S], [0, 0.06 * S]], 14);
    const hatchLid = makeMesh('commander_hatch_lid', hatchLidGeo, matArmor);
    hatchLid.position.set(0, 0, 0.30 * S);
    const hatchHandle = makeMesh('commander_hatch_handle', makeRoundedBox(0.16 * S, 0.03 * S, 0.035 * S, 0.008 * S, 1, 2.5), matBrass);
    hatchHandle.position.set(0, 0.075 * S, 0.42 * S);
    hatchHost.add(hatchLid, hatchHandle);
    hatchLidGeo.dispose();

    // Asymmetric Targeting Sensor Pod & Whip Antenna (-X Right)
    const sensorMast = makeMesh('sensor_pod_mast', makeRoundedBox(0.24 * S, 0.30 * S, 0.32 * S, 0.022 * S, 2, 2.5), matTrim);
    sensorMast.position.set(-0.44 * S, L.turretH + 0.22 * S, -0.26 * S);
    const sensorLens = makeMesh('sensor_pod_lens', makeRoundedBox(0.16 * S, 0.12 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    sensorLens.position.set(-0.44 * S, L.turretH + 0.25 * S, -0.09 * S);
    const antennaGeo = makeTaperedTube([
        [-0.64 * S, L.turretH + 0.08 * S, -0.92 * S],
        [-0.68 * S, L.turretH + 0.64 * S, -1.02 * S],
        [-0.72 * S, L.turretH + 1.24 * S, -1.18 * S]
    ], [0.024 * S, 0.014 * S, 0.007 * S], 10, 6);
    const whipAntenna = makeMesh('comms_whip_antenna', antennaGeo, matSteel);
    turretPivot.add(sensorMast, sensorLens, whipAntenna);
    antennaGeo.dispose();

    // ---- 6. Articulated Heavy Siege Cannon (barrel_pitch_pivot -> recoil_pivot) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, L.turretH * 0.56, 0.68 * S], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-42, 6] }
    }));
    const pitchHost = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', { rot: [-siegeDeploy * 0.44, 0, 0] });

    const mantlet = makeMesh('cannon_gun_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.44 * S, 0.46 * S, 0.04 * S, 2, 2.5)), matArmorDark);
    mantlet.position.set(0, 0, 0.10 * S);
    const breechShroud = makeMesh('cannon_breech_shroud', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.36 * S, 0.72 * S, 0.03 * S, 2, 2.5)), matTrim);
    breechShroud.position.set(0, 0.02 * S, 0.52 * S);
    pitchHost.add(mantlet, breechShroud);

    const coaxGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.78 * S], [0.028 * S, 0.78 * S], [0, 0.76 * S]], 8);
    coaxGeo.rotateX(Math.PI * 0.5);
    const coaxBarrel = makeMesh('coaxial_autocannon', coaxGeo, matSteel);
    coaxBarrel.position.set(0.32 * S, 0.06 * S, 0.24 * S);
    pitchHost.add(coaxBarrel);
    coaxGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', pitchHost, [0, 0.02 * S, 0.54 * S], {
        role: 'cannon_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const recoilHost = makeOffsetGroup(recoilPivot, 'recoil_offset', { pos: [0, 0, -siegeDeploy * 0.10 * S] });

    const bLen = L.barrelLen;
    const rB = L.rBarrel;
    const barrelGeo = makeLatheProfile([
        [0, 0], [rB * 1.48, 0], [rB * 1.48, bLen * 0.22], [rB * 1.26, bLen * 0.26],
        [rB * 1.18, bLen * 0.46], [rB * 1.46, bLen * 0.49], [rB * 1.46, bLen * 0.62],
        [rB * 1.06, bLen * 0.65], [rB * 0.96, bLen * 0.92], [rB * 1.12, bLen * 0.94],
        [rB * 1.12, bLen], [rB * 0.72, bLen], [0, bLen * 0.96]
    ], 16);
    barrelGeo.rotateX(Math.PI * 0.5);
    const mainBarrel = markNamedPart(makeMesh('siege_main_barrel', barrelGeo, matSteel));
    recoilHost.add(mainBarrel);
    barrelGeo.dispose();

    const muzzleBrake = makeMesh('siege_muzzle_brake', bakeConvexEdgeHighlight(makeRoundedBox(rB * 3.0, rB * 2.55, 0.46 * S, 0.024 * S, 2, 2.5)), matTrim);
    muzzleBrake.position.set(0, 0, bLen + 0.16 * S);
    recoilHost.add(muzzleBrake);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const recuperator = makeMesh(`recoil_cylinder_${tag}`, makeRoundedBox(0.08 * S, 0.08 * S, 0.88 * S, 0.02 * S, 1, 2.6), matChrome);
        recuperator.position.set(sgn * 0.19 * S, -0.14 * S, 0.46 * S);
        const chargeCoil = makeMesh(`barrel_charge_coil_${tag}`, makeRoundedBox(0.045 * S, 0.065 * S, bLen * 0.34, 0.012 * S, 1, 2.6), matGlow, false);
        chargeCoil.position.set(sgn * (rB * 1.32), 0.04 * S, bLen * 0.34);
        recoilHost.add(recuperator, chargeCoil);
    }

    // ---- 7. 512px Livery Decals ----
    mountSurfaceDecal('decal_front_unit_id', upperGlacisPlate, decalInsigniaMat, [0.58 * S, 0.58 * S], {
        face: '+y', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_rear_hazard', engineDeck, decalHazardMat, [0.96 * S, 0.42 * S], {
        face: '+y', offsetUV: [0, 0.32 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: chassisPivot
    });

    // ---- 8. Standard Sockets & Colliders ----
    addSocket('driver_seat', chassisPivot, [0, 0.72 * S, 0.92 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilHost, [0, 0, bLen + 0.42 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretPivot, [0.38 * S, L.turretH + 0.34 * S, 0.04 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });
    addSocket('thruster_fx_1', chassisPivot, [0.72 * S, 1.14 * S, -2.32 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [-0.72 * S, 1.14 * S, -2.32 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_tank_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretPivot, { name: 'col_tank_turret', type: 'box', parentNode: turretPivot, layer: 'vehicle' });
    addAutoCollider(recoilHost, { name: 'col_tank_barrel', type: 'box', parentNode: recoilPivot, layer: 'vehicle' });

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
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}