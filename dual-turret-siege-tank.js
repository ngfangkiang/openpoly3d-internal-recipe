// Asset: dual_turret_siege_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Dual-Turret Tracked Siege Super-Tank with twin 155mm primary cannons, stepped forward twin-autocannon turret, ERA skirts, and deployable siege spades.

export const meta = {
    id: 'dual_turret_siege_tank',
    name: 'Dual-Turret Tracked Siege Super-Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotating_turret', 'recoil_cannon', 'tracked_locomotion'],
    sceneTags: ['tank', 'siege', 'military', 'tracked', 'dual_turret', 'heavy_armor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_siege', options: ['olive_siege', 'desert_sand', 'arctic_bastion', 'obsidian_guard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 4.8, min: 4.3, max: 5.3, step: 0.25 },
        hasReactiveArmor: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Siege', values: { colorway: 'olive_siege', accentColor: '', hullLength: 4.8, hasReactiveArmor: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Stripped', values: { colorway: 'desert_sand', accentColor: '', hullLength: 4.3, hasReactiveArmor: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Arctic Siege Deployed', values: { colorway: 'arctic_bastion', accentColor: '', hullLength: 5.3, hasReactiveArmor: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Obsidian Night Watch', values: { colorway: 'obsidian_guard', accentColor: '#00E5FF', hullLength: 5.05, hasReactiveArmor: true, openAmount: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Assault Hull Open', values: { colorway: 'olive_siege', accentColor: '#FF9E2C', hullLength: 4.55, hasReactiveArmor: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['armored_infantry_apc', 'mobile_artillery_launcher', 'tactical_command_bunker', 'heavy_supply_convoy_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, buildTrackAssembly,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_siege', 'desert_sand', 'arctic_bastion', 'obsidian_guard'], 'olive_siege');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.3, 5.3, 4.8);
    const hasReactiveArmor = options.hasReactiveArmor !== undefined ? Boolean(options.hasReactiveArmor) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasReactiveArmor, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_siege: { armor: '#4A5942', dark: '#2A3035', steel: '#6E7882', brass: '#C49A4E', light: '#FF9E2C', stripe: '#D8B458' },
        desert_sand: { armor: '#C4AA7E', dark: '#36332F', steel: '#656B72', brass: '#B8843E', light: '#00E5FF', stripe: '#3A352E' },
        arctic_bastion: { armor: '#D6E0E8', dark: '#394656', steel: '#9BA8B4', brass: '#C8A252', light: '#00E5FF', stripe: '#2B5B84' },
        obsidian_guard: { armor: '#2D323A', dark: '#191D23', steel: '#5B6470', brass: '#C68B45', light: '#FF3B5C', stripe: '#E0465B' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_siege;
    const lightHex = resolveHex(accentColor, pal.light);
    const smooth = roleProfile.smoothness || 2.35;

    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: hullLength * 0.5 * S,
        hullW: 1.92 * S,
        totalW: 3.16 * S,
        rWheel: 0.44 * S,
        rRoadWheel: 0.34 * S,
        trackBeltW: 0.62 * S,
        trackThick: 0.075 * S,
        trackX: 1.24 * S,
        trackCenterY: 0.49 * S,
        trackFrontZ: hullLength * 0.41 * S,
        trackRearZ: -hullLength * 0.41 * S,
        bellyY: 0.34 * S,
        hullTopY: 1.20 * S,
        auxDeckY: 0.96 * S,
        sponsonTopY: 1.06 * S,
        turretZ: -0.36 * S,
        turretRingY: 1.20 * S,
        turretDeckY: 1.34 * S,
        barrelPitchY: 1.62 * S,
        mainBarrelLen: 2.55 * S,
        rBarrel: 0.095 * S,
        recoilStroke: 0.34 * S,
        auxTurretZ: hullLength * 0.255 * S,
        auxTurretY: 0.96 * S,
        auxBarrelLen: 1.08 * S,
        rAuxBarrel: 0.042 * S,
        hasReactiveArmor: hasReactiveArmor ? 1 : 0
    });

    const matArmor = makeMat('mat_tank_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.56, metalness: 0.14, hdrMetalness: 0.28,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matDark = makeMat('mat_tank_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.68, metalness: 0.18, hdrMetalness: 0.34,
        microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_tank_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWheelMetal = makeMat('mat_tank_wheel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matTrackBelt = makeMat('mat_tank_belt', 'secondary_trim', {
        color: '#22262B', roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matTrackPad = makeMat('mat_tank_pad', 'metal_hardware', {
        color: '#464E57', roughness: 0.52, metalness: 0.42, hdrMetalness: 0.72
    });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_tank_wood', 'wood_natural', {
        color: '#8C6239', roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.56,
        side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_tank_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matOptic = makeMat('mat_tank_optic', 'emissive_core', {
        color: lightHex, roughness: 0.10, metalness: 0.10,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30, nightEmissive: lightHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matDecalHull = makeCanvasDecal('mat_tank_decal_hull', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(28, 36, w - 56, 22);
        ctx.fillRect(28, h - 58, w - 56, 22);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 104px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('S-09', w * 0.5, h * 0.52, w - 80);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.05 });

    const matDecalTurret = makeCanvasDecal('mat_tank_decal_turret', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.moveTo(44, h * 0.5);
        ctx.lineTo(132, 44);
        ctx.lineTo(132, h - 44);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(168, 56, 296, 36);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 78px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('SIEGE', 170, h * 0.68, 290);
    }, { width: 512, height: 256, roughness: 0.60, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_siege;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_dark) matByName.mat_tank_dark.color.set(p.dark);
        if (matByName.mat_tank_steel) matByName.mat_tank_steel.color.set(p.steel);
        if (matByName.mat_tank_wheel) matByName.mat_tank_wheel.color.set(p.steel);
        if (matByName.mat_tank_brass) matByName.mat_tank_brass.color.set(p.brass);
        if (matByName.mat_tank_headlight) {
            matByName.mat_tank_headlight.color.set(lx);
            setDayEmissive(matByName.mat_tank_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_tank_headlight, lx, 1.55);
        }
        if (matByName.mat_tank_optic) {
            matByName.mat_tank_optic.color.set(lx);
            setDayEmissive(matByName.mat_tank_optic, lx, 0.30);
            setNightEmissive(matByName.mat_tank_optic, lx, 1.35);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // Primary Sculpted Hull Core (stepped forward glacis for secondary turret + elevated rear battle deck)
    const hullProfile2D = [
        [-L.halfL + 0.14 * S, L.bellyY + 0.18 * S],
        [-L.halfL + 0.42 * S, L.bellyY],
        [L.halfL - 0.56 * S, L.bellyY],
        [L.halfL, L.bellyY + 0.34 * S],
        [L.halfL - 0.24 * S, L.auxDeckY],
        [L.auxTurretZ - 0.62 * S, L.auxDeckY],
        [L.auxTurretZ - 0.90 * S, L.hullTopY],
        [-L.halfL + 0.18 * S, L.hullTopY],
        [-L.halfL, L.hullTopY - 0.22 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile2D, L.hullW, 0.045 * S, {
        axis: 'x', cornerRadius: 0.06 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const hullMesh = markNamedPart(makeMesh('tank_main_hull', hullGeo, matArmor));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // Heavy Front Ramming Bumper & Tow Shackles
    const ramBumper = makeMesh('front_ram_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 1.04, 0.24 * S, 0.28 * S, 0.03 * S, 2, smooth)), matDark);
    ramBumper.position.set(0, L.bellyY + 0.24 * S, L.halfL + 0.04 * S);
    chassisPivot.add(ramBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tooth = makeMesh(`ram_tooth_${tag}`, makeRoundedBox(0.18 * S, 0.22 * S, 0.16 * S, 0.02 * S, 2, 2.2), matSteel);
        tooth.position.set(sgn * 0.58 * S, L.bellyY + 0.20 * S, L.halfL + 0.18 * S);
        const shackle = makeMesh(`tow_shackle_${tag}`, new THREE.TorusGeometry(0.08 * S, 0.024 * S, 6, 10), matBrass);
        shackle.rotation.y = Math.PI * 0.5;
        shackle.position.set(sgn * 0.78 * S, L.bellyY + 0.32 * S, L.halfL + 0.12 * S);
        chassisPivot.add(tooth, shackle);
    }

    // Driver Armored Periscope Hood & Recessed Headlights
    const driverHood = makeMesh('driver_periscope_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.18 * S, 0.42 * S, 0.028 * S, 2, smooth)), matDark);
    driverHood.position.set(0, L.auxDeckY + 0.06 * S, L.halfL - 0.54 * S);
    const driverSlit = makeMesh('driver_vision_slit', makeRoundedBox(0.36 * S, 0.055 * S, 0.06 * S, 0.01 * S, 1, 2.5), matGlass, false);
    driverSlit.position.set(0, L.auxDeckY + 0.08 * S, L.halfL - 0.34 * S);
    chassisPivot.add(driverHood, driverSlit);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlPod = makeMesh(`headlight_housing_${tag}`, makeRecessedPanel(0.28 * S, 0.18 * S, 0.16 * S, 0.03 * S, 0.05 * S, 0.012 * S), matDark);
        hlPod.position.set(sgn * (L.trackX - 0.06 * S), L.sponsonTopY + 0.07 * S, L.trackFrontZ + 0.16 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.09 * S, 0.03 * S, 0.01 * S, 1, 2.5), matHeadlight, false);
        hlLens.position.set(sgn * (L.trackX - 0.06 * S), L.sponsonTopY + 0.07 * S, L.trackFrontZ + 0.23 * S);
        const tlPod = makeMesh(`taillight_housing_${tag}`, makeRecessedPanel(0.24 * S, 0.14 * S, 0.10 * S, 0.024 * S, 0.04 * S, 0.01 * S), matDark);
        tlPod.rotation.y = Math.PI;
        tlPod.position.set(sgn * (L.trackX - 0.04 * S), L.sponsonTopY + 0.04 * S, -L.halfL + 0.06 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.15 * S, 0.065 * S, 0.024 * S, 0.008 * S, 1, 2.5), matTailLight, false);
        tlLens.position.set(sgn * (L.trackX - 0.04 * S), L.sponsonTopY + 0.04 * S, -L.halfL + 0.01 * S);
        chassisPivot.add(hlPod, hlLens, tlPod, tlLens);
    }

    // Track Assemblies, Armored Sponsons, Drive Sprockets, Roadwheels & Optional ERA Skirts
    const wheelHubGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rRoadWheel * 0.86, -0.14 * S], [L.rRoadWheel, -0.09 * S],
        [L.rRoadWheel, 0.09 * S], [L.rRoadWheel * 0.86, 0.14 * S], [0.14 * S, 0.16 * S], [0, 0.16 * S]
    ], 12);
    wheelHubGeo.rotateZ(-Math.PI * 0.5);

    const sprocketGeo = makeLatheProfile([
        [0, -0.18 * S], [L.rWheel * 0.88, -0.18 * S], [L.rWheel * 0.96, -0.10 * S],
        [L.rWheel * 0.96, 0.10 * S], [L.rWheel * 0.88, 0.18 * S], [0.18 * S, 0.20 * S], [0, 0.20 * S]
    ], 12);
    sprocketGeo.rotateZ(-Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackGroup = buildTrackAssembly(
            `track_${side}`, chassisPivot, L.trackFrontZ, L.trackRearZ,
            L.trackCenterY, L.rWheel, L.trackBeltW, L.trackThick, 14, matTrackBelt, matTrackPad
        );
        trackGroup.position.set(sgn * L.trackX, 0, 0);

        // Front Idler & Rear Drive Sprocket Pivots (standard wheeled_vehicle wheel_roll pivots)
        for (const [axleTag, zPos] of [['f', L.trackFrontZ], ['r', L.trackRearZ]]) {
            makeStrutBetween(`drive_axle_${axleTag}${side}`, [sgn * (L.hullW * 0.44), L.trackCenterY, zPos], [sgn * L.trackX, L.trackCenterY, zPos], 0.095 * S, matDark, { parent: chassisPivot });
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackX, L.trackCenterY, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            const sprock = makeMesh(`sprocket_${axleTag}${side}`, sprocketGeo, matWheelMetal);
            if (sgn < 0) sprock.rotation.y = Math.PI;
            wPivot.add(sprock);
        }

        // 4 Inner Roadwheels per Side + Armored Suspension Arms
        const rwCount = 4;
        for (let i = 0; i < rwCount; i++) {
            const zRw = L.trackRearZ + (L.trackFrontZ - L.trackRearZ) * ((i + 1) / (rwCount + 1));
            makeStrutBetween(`susp_arm_${side}_${i}`, [sgn * (L.hullW * 0.46), L.bellyY + 0.12 * S, zRw], [sgn * L.trackX, L.trackCenterY - 0.08 * S, zRw], 0.065 * S, matDark, { parent: chassisPivot });
            const rw = makeMesh(`roadwheel_${side}_${i}`, wheelHubGeo, matWheelMetal);
            rw.position.set(sgn * L.trackX, L.trackCenterY - 0.08 * S, zRw);
            if (sgn < 0) rw.rotation.y = Math.PI;
            chassisPivot.add(rw);
        }

        // Upper Armored Track Sponson / Fender Deck
        const sponsonLen = (L.trackFrontZ - L.trackRearZ) + 0.96 * S;
        const sponson = makeMesh(`track_sponson_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.trackBeltW + 0.16 * S, 0.18 * S, sponsonLen, 0.032 * S, 2, smooth)), matArmor);
        sponson.position.set(sgn * L.trackX, L.sponsonTopY + 0.06 * S, 0);
        chassisPivot.add(sponson);

        // Front & Rear Sloped Mudguards
        const fGuard = makeMesh(`front_mudguard_${side}`, makeRoundedBox(L.trackBeltW + 0.14 * S, 0.10 * S, 0.36 * S, 0.02 * S, 2, 2.2), matDark);
        fGuard.position.set(sgn * L.trackX, L.sponsonTopY - 0.02 * S, L.trackFrontZ + 0.56 * S);
        fGuard.rotation.x = 0.52;
        const rGuard = makeMesh(`rear_mudguard_${side}`, makeRoundedBox(L.trackBeltW + 0.14 * S, 0.10 * S, 0.34 * S, 0.02 * S, 2, 2.2), matDark);
        rGuard.position.set(sgn * L.trackX, L.sponsonTopY - 0.02 * S, L.trackRearZ - 0.54 * S);
        rGuard.rotation.x = -0.50;
        chassisPivot.add(fGuard, rGuard);

        // Structure Knob: Reactive Armor Side Skirts (ERA)
        if (hasReactiveArmor) {
            const eraCount = 5;
            const eraSpan = sponsonLen * 0.84;
            const eraStep = eraSpan / eraCount;
            for (let i = 0; i < eraCount; i++) {
                const zEra = -eraSpan * 0.5 + eraStep * (i + 0.5);
                const plate = makeMesh(`era_skirt_${side}_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.44 * S, eraStep * 0.88, 0.018 * S, 2, 2.3)), i % 2 === 0 ? matArmor : matDark);
                plate.position.set(sgn * (L.trackX + L.trackBeltW * 0.5 + 0.075 * S), L.sponsonTopY - 0.16 * S, zEra);
                chassisPivot.add(plate);
            }
        }
    }
    wheelHubGeo.dispose();
    sprocketGeo.dispose();

    // Front Glacis ERA Bricks (when hasReactiveArmor is enabled)
    if (hasReactiveArmor) {
        for (let i = -1; i <= 1; i++) {
            const brick = makeMesh(`glacis_era_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.12 * S, 0.24 * S, 0.018 * S, 2, 2.3)), matDark);
            brick.position.set(i * 0.52 * S, L.bellyY + 0.48 * S, L.halfL - 0.14 * S);
            brick.rotation.x = 0.62;
            chassisPivot.add(brick);
        }
    }

    // Top-Down & Back-3/4 Engine Deck Details: Louvers, Exhausts, External Fuel Drums & Asymmetric Stowage
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vent = makeMesh(`engine_vent_${tag}`, makeRecessedPanel(0.68 * S, 0.08 * S, 0.72 * S, 0.05 * S, 0.045 * S, 0.012 * S, { upAxis: '+y' }), matDark);
        vent.position.set(sgn * 0.44 * S, L.hullTopY + 0.01 * S, -L.halfL + 0.66 * S);
        chassisPivot.add(vent);
    }

    const drumGeo = makeLatheProfile([
        [0, -0.34 * S], [0.22 * S, -0.34 * S], [0.24 * S, -0.28 * S],
        [0.24 * S, 0.28 * S], [0.22 * S, 0.34 * S], [0, 0.34 * S]
    ], 12);
    drumGeo.rotateZ(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const drum = makeMesh(`rear_fuel_drum_${tag}`, drumGeo, matDark);
        drum.position.set(sgn * 0.52 * S, L.hullTopY - 0.14 * S, -L.halfL - 0.16 * S);
        makeStrutBetween(`drum_bracket_${tag}`, [sgn * 0.52 * S, L.hullTopY - 0.24 * S, -L.halfL + 0.06 * S], [sgn * 0.52 * S, L.hullTopY - 0.18 * S, -L.halfL - 0.16 * S], 0.045 * S, matSteel, { parent: chassisPivot });
        chassisPivot.add(drum);
    }
    drumGeo.dispose();

    const exhaustGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.42 * S], [0.075 * S, 0.46 * S], [0, 0.46 * S]], 10);
    exhaustGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const muffler = makeMesh(`exhaust_muffler_${tag}`, exhaustGeo, matSteel);
        muffler.position.set(sgn * (L.hullW * 0.5 + 0.06 * S), L.sponsonTopY + 0.20 * S, -L.halfL + 0.56 * S);
        chassisPivot.add(muffler);
    }
    exhaustGeo.dispose();

    // Hero Asymmetry: Left-Rear Tactical Radar Mast (clear of main turret bustle) & Right Sponson Supply Crate + Pioneer Tool
    const mastBase = makeMesh('rear_radar_base', makeRoundedBox(0.24 * S, 0.20 * S, 0.24 * S, 0.025 * S, 2, 2.3), matDark);
    mastBase.position.set(L.trackX - 0.08 * S, L.sponsonTopY + 0.22 * S, -L.halfL + 0.36 * S);
    const mastPole = makeStrutBetween('rear_radar_pole', [L.trackX - 0.08 * S, L.sponsonTopY + 0.28 * S, -L.halfL + 0.36 * S], [L.trackX - 0.08 * S, L.sponsonTopY + 1.18 * S, -L.halfL + 0.36 * S], 0.032 * S, matSteel, { parent: chassisPivot });
    const radarDish = makeMesh('rear_radar_dish', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.16 * S, 0.12 * S, 0.024 * S, 2, 2.4)), matBrass);
    radarDish.position.set(L.trackX - 0.08 * S, L.sponsonTopY + 1.20 * S, -L.halfL + 0.36 * S);
    radarDish.rotation.y = 0.42;
    chassisPivot.add(mastBase, mastPole, radarDish);

    const stowCrate = makeMesh('side_stowage_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.68 * S, 0.024 * S, 2, 2.2)), matWood);
    stowCrate.position.set(-L.trackX + 0.06 * S, L.sponsonTopY + 0.25 * S, -L.halfL + 0.88 * S);
    const toolHandle = makeStrutBetween('pioneer_tool_handle', [-L.trackX - 0.18 * S, L.sponsonTopY + 0.20 * S, 0.15 * S], [-L.trackX - 0.18 * S, L.sponsonTopY + 0.20 * S, 1.05 * S], 0.024 * S, matWood, { parent: chassisPivot });
    chassisPivot.add(stowCrate, toolHandle);

    // Articulated Rear Siege Stabilizer Spades (deploy downward with openAmount)
    const spadePivot = markNamedPart(mountPivotAtLocal('spade_pivot', chassisPivot, [0, L.bellyY + 0.18 * S, -L.halfL + 0.06 * S], {
        role: 'siege_spade', axes: ['x'], limitsDeg: { x: [0, 52] }
    }));
    const spadeOffset = makeOffsetGroup(spadePivot, 'spade_offset', { rot: [openAmount * 0.72, 0, 0] });
    const spadeBeam = makeMesh('spade_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.86, 0.16 * S, 0.18 * S, 0.022 * S, 2, 2.3)), matDark);
    spadeBeam.position.set(0, -0.04 * S, -0.18 * S);
    spadeOffset.add(spadeBeam);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const blade = makeMesh(`spade_blade_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.10 * S, 0.018 * S, 2, 2.2)), matSteel);
        blade.position.set(sgn * 0.56 * S, -0.14 * S, -0.26 * S);
        blade.rotation.x = 0.25;
        spadeOffset.add(blade);
    }

    // ==================== PRIMARY REAR-CENTER SIEGE TURRET (TWIN 155MM CANNONS) ====================
    const turretPedestal = makeMesh('main_turret_ring', makeLatheProfile([
        [0, 0], [0.84 * S, 0], [0.82 * S, 0.14 * S], [0.76 * S, 0.16 * S], [0, 0.16 * S]
    ], 16), matDark);
    turretPedestal.position.set(0, L.turretRingY - 0.02 * S, L.turretZ);
    chassisPivot.add(turretPedestal);

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.turretDeckY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const mainTurretProfile = [
        [-0.96 * S, 0.0],
        [0.82 * S, 0.0],
        [0.98 * S, 0.24 * S],
        [0.72 * S, 0.62 * S],
        [-0.78 * S, 0.66 * S],
        [-1.02 * S, 0.38 * S]
    ];
    const mainTurretGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mainTurretProfile, 1.56 * S, 0.055 * S, {
        axis: 'x', cornerRadius: 0.06 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const mainTurretBody = markNamedPart(makeMesh('main_turret_body', mainTurretGeo, matArmor));
    turretPivot.add(mainTurretBody);
    mainTurretGeo.dispose();

    // Turret Cheek Armor Wedges & Rear Ammo Bustle
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`turret_cheek_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.44 * S, 1.18 * S, 0.032 * S, 2, smooth)), matDark);
        cheek.position.set(sgn * 0.84 * S, 0.30 * S, -0.06 * S);
        turretPivot.add(cheek);

        // Twin 3-Tube Smoke Dischargers per Cheek
        for (let k = 0; k < 3; k++) {
            const tube = makeMesh(`smoke_tube_${tag}_${k}`, makeRoundedBox(0.065 * S, 0.065 * S, 0.20 * S, 0.015 * S, 1, 2.4), matSteel);
            tube.position.set(sgn * 0.98 * S, 0.36 * S + k * 0.04 * S, 0.34 * S - k * 0.11 * S);
            tube.rotation.set(-0.35, sgn * 0.28, 0);
            turretPivot.add(tube);
        }
    }

    const bustleRack = makeMesh('turret_bustle_rack', bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 0.32 * S, 0.38 * S, 0.028 * S, 2, 2.3)), matDark);
    bustleRack.position.set(0, 0.38 * S, -1.12 * S);
    turretPivot.add(bustleRack);

    // Commander Cupola + Articulated Hatch + Panoramic Optic Pod
    const cupolaBase = makeMesh('commander_cupola', makeLatheProfile([[0, 0], [0.28 * S, 0], [0.26 * S, 0.14 * S], [0, 0.14 * S]], 12), matDark);
    cupolaBase.position.set(0.36 * S, 0.64 * S, -0.22 * S);
    turretPivot.add(cupolaBase);

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', turretPivot, [0.36 * S, 0.78 * S, -0.46 * S], {
        role: 'cupola_hatch', axes: ['x'], limitsDeg: { x: [-110, 0] }
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-openAmount * 1.45, 0, 0] });
    const hatchLid = makeMesh('commander_hatch_lid', makeLatheProfile([[0, 0], [0.26 * S, 0], [0.24 * S, 0.06 * S], [0, 0.06 * S]], 12), matArmor);
    hatchLid.position.set(0, 0.01 * S, 0.24 * S);
    hatchOffset.add(hatchLid);

    const opticPod = makeMesh('panoramic_optic_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.34 * S, 0.03 * S, 2, smooth)), matDark);
    opticPod.position.set(-0.40 * S, 0.74 * S, 0.14 * S);
    const opticLens = makeMesh('panoramic_optic_lens', makeRoundedBox(0.20 * S, 0.11 * S, 0.04 * S, 0.01 * S, 1, 2.5), matOptic, false);
    opticLens.position.set(-0.40 * S, 0.75 * S, 0.31 * S);
    turretPivot.add(opticPod, opticLens);

    // Primary Twin 155mm Siege Cannons (barrel_pitch_pivot -> recoil_pivot)
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, L.barrelPitchY - L.turretDeckY, 0.76 * S], {
        role: 'barrel_pitch', axes: ['x'], limitsDeg: { x: [-28, 6] }
    }));
    const mantlet = makeMesh('main_gun_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.40 * S, 0.46 * S, 0.04 * S, 2, smooth)), matDark);
    mantlet.position.set(0, 0, 0.10 * S);
    barrelPitchPivot.add(mantlet);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.26 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_offset', { pos: [0, 0, -openAmount * L.recoilStroke * 0.4] });

    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.38, 0],
        [L.rBarrel * 1.32, 0.52 * S],
        [L.rBarrel * 1.04, 0.56 * S],
        [L.rBarrel * 1.04, 1.05 * S],
        [L.rBarrel * 1.48, 1.12 * S],
        [L.rBarrel * 1.48, 1.56 * S],
        [L.rBarrel * 0.94, 1.62 * S],
        [L.rBarrel * 0.88, L.mainBarrelLen - 0.36 * S],
        [L.rBarrel * 1.42, L.mainBarrelLen - 0.32 * S],
        [L.rBarrel * 1.42, L.mainBarrelLen],
        [0, L.mainBarrelLen]
    ], 12);
    barrelGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const barrel = makeMesh(`main_cannon_${tag}`, barrelGeo, matSteel);
        barrel.position.set(sgn * 0.24 * S, 0, 0);
        const collar = makeMesh(`cannon_collar_${tag}`, makeRoundedBox(0.24 * S, 0.24 * S, 0.16 * S, 0.025 * S, 2, 2.3), matBrass);
        collar.position.set(sgn * 0.24 * S, 0, 0.44 * S);
        recoilOffset.add(barrel, collar);
    }
    barrelGeo.dispose();

    // ==================== SECONDARY FORWARD TWIN-AUTOCANNON TURRET ====================
    const auxRing = makeMesh('aux_turret_ring', makeLatheProfile([[0, 0], [0.54 * S, 0], [0.50 * S, 0.08 * S], [0, 0.08 * S]], 12), matDark);
    auxRing.position.set(0, L.auxTurretY - 0.02 * S, L.auxTurretZ);
    chassisPivot.add(auxRing);

    const auxTurretPivot = markNamedPart(mountPivotAtLocal('turret_aux_pivot', chassisPivot, [0, L.auxTurretY + 0.05 * S, L.auxTurretZ], {
        role: 'aux_turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-135, 135] }
    }));
    const auxBody = markNamedPart(makeMesh('aux_turret_body', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.30 * S, 0.96 * S, 0.045 * S, 2, smooth, 0.86)), matArmor));
    auxBody.position.set(0, 0.15 * S, -0.04 * S);
    const auxAmmoBox = makeMesh('aux_ammo_box', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.20 * S, 0.48 * S, 0.022 * S, 2, 2.2)), matDark);
    auxAmmoBox.position.set(-0.54 * S, 0.14 * S, -0.06 * S);
    const auxSensor = makeMesh('aux_sensor_eye', makeRoundedBox(0.18 * S, 0.12 * S, 0.14 * S, 0.018 * S, 2, 2.4), matOptic, false);
    auxSensor.position.set(0.28 * S, 0.28 * S, 0.28 * S);
    auxTurretPivot.add(auxBody, auxAmmoBox, auxSensor);

    const auxPitchPivot = markNamedPart(mountPivotAtLocal('aux_pitch_pivot', auxTurretPivot, [0, 0.16 * S, 0.42 * S], {
        role: 'aux_barrel_pitch', axes: ['x'], limitsDeg: { x: [-35, 8] }
    }));
    const auxMantlet = makeMesh('aux_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.20 * S, 0.22 * S, 0.024 * S, 2, 2.3)), matDark);
    auxPitchPivot.add(auxMantlet);

    const auxBarrelGeo = makeLatheProfile([
        [0, 0], [L.rAuxBarrel * 1.4, 0], [L.rAuxBarrel * 1.15, 0.30 * S],
        [L.rAuxBarrel, L.auxBarrelLen - 0.12 * S], [L.rAuxBarrel * 1.35, L.auxBarrelLen], [0, L.auxBarrelLen]
    ], 10);
    auxBarrelGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const ab = makeMesh(`aux_autocannon_${sgn > 0 ? 'l' : 'r'}`, auxBarrelGeo, matSteel);
        ab.position.set(sgn * 0.12 * S, 0, 0.06 * S);
        auxPitchPivot.add(ab);
    }
    auxBarrelGeo.dispose();

    // 512px Tactical Unit Markings via mountSurfaceDecal
    mountSurfaceDecal('decal_turret_l', mainTurretBody, matDecalTurret, [0.72 * S, 0.34 * S], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.02 * S], parent: turretPivot
    });
    mountSurfaceDecal('decal_turret_r', mainTurretBody, matDecalTurret, [0.72 * S, 0.34 * S], {
        face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.02 * S], parent: turretPivot
    });
    mountSurfaceDecal('decal_hull_rear', hullMesh, matDecalHull, [0.78 * S, 0.34 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.04 * S], parent: chassisPivot
    });

    // Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.bellyY + 0.42 * S, L.halfL - 0.88 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilOffset, [0, 0, L.mainBarrelLen + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretPivot, [0.36 * S, 0.82 * S, -0.02 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider(chassisPivot, { name: 'col_tank_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretPivot, { name: 'col_main_turret', type: 'box', parentNode: turretPivot, layer: 'vehicle' });
    addAutoCollider(auxTurretPivot, { name: 'col_aux_turret', type: 'box', parentNode: auxTurretPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.trackFrontZ - L.trackRearZ).toFixed(4))
        }
    });
}