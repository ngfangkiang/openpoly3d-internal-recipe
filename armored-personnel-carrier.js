// Asset: armored_personnel_carrier | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | 6x6 & 8x8 Tactical APC
// Features: Arch-cutout hull, elevated RWS autocannon turret, recessed troop bay & hydraulic rear ramp

export const meta = {
    id: 'armored_personnel_carrier',
    name: 'Armored Personnel Carrier',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'turret_aim', 'openable_ramp'],
    sceneTags: ['vehicle', 'apc', 'armored', 'military', 'tactical', 'wheeled'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'urban_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 5.2, min: 4.6, max: 5.8, step: 0.3 },
        axleCount: { type: 'select', group: 'structure', default: '8x8', options: ['6x6', '8x8'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive 8x8 Patrol', values: { colorway: 'olive_drab', accentColor: '', chassisLength: 5.2, axleCount: '8x8', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert 6x6 Scout', values: { colorway: 'desert_sand', accentColor: '', chassisLength: 4.6, axleCount: '6x6', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy 8x8 Ramp Open', values: { colorway: 'olive_drab', accentColor: '', chassisLength: 5.8, axleCount: '8x8', openAmount: 0.85, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Urban Ops', values: { colorway: 'urban_slate', accentColor: '#00E5FF', chassisLength: 5.2, axleCount: '8x8', openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Desert 6x6 Deploying', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', chassisLength: 4.9, axleCount: '6x6', openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_supply_truck', 'mobile_radar_station', 'modular_sandbag_bunker', 'tactical_recon_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, markNamedPart,
        makeWheelWellChassis, buildVehicleWheel, buildElevatedTurret, buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'urban_slate'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.6, 5.8, 5.2);
    const axleCount = pick(options.axleCount, ['6x6', '8x8'], '8x8');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, axleCount, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { hull: '#4E5D46', trim: '#2A3028', armor: '#3E4B38', rim: '#424A3E', metal: '#555E66', accent: '#FF9E2C', stencil: '#E6DEC5' },
        desert_sand: { hull: '#C2AA82', trim: '#3D352B', armor: '#A68E68', rim: '#7C6D56', metal: '#58534C', accent: '#FF9E2C', stencil: '#2D2720' },
        urban_slate: { hull: '#505A66', trim: '#22272E', armor: '#3C444E', rim: '#48505B', metal: '#687380', accent: '#00E5FF', stencil: '#DCE5EE' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const lightHex = resolveHex(accentColor, pal.accent);
    const is8x8 = axleCount === '8x8';

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 2.46 * S,
        groundClearance: 0.36 * S,
        beltlineY: 1.24 * S,
        roofY: 1.98 * S,
        rWheel: 0.50 * S,
        tireW: 0.36 * S,
        trackHalfW: 1.06 * S,
        frontAxleZ: chassisLength * 0.33 * S,
        rearAxleZ: -chassisLength * 0.34 * S,
        turretZ: 0.36 * S,
        rampH: 1.18 * S,
        rampW: 1.38 * S,
        rampHingeY: 0.52 * S,
        rampHingeZ: -chassisLength * 0.48 * S,
        is8x8
    });

    const axleSpecs = is8x8
        ? [
            { tag: 'f', z: L.frontAxleZ, steer: true, steerLim: 28 },
            { tag: 'mf', z: L.length * 0.105, steer: true, steerLim: 16 },
            { tag: 'mr', z: -L.length * 0.115, steer: false, steerLim: 0 },
            { tag: 'r', z: L.rearAxleZ, steer: false, steerLim: 0 }
        ]
        : [
            { tag: 'f', z: L.frontAxleZ, steer: true, steerLim: 28 },
            { tag: 'm', z: -L.length * 0.015, steer: false, steerLim: 0 },
            { tag: 'r', z: L.rearAxleZ, steer: false, steerLim: 0 }
        ];

    const matHull = makeMat('mat_apc_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_apc_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.62, metalness: 0.18, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_apc_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'rubber'
    });
    const matDarkMetal = makeMat('mat_apc_gunmetal', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_apc_chrome', 'metal_hardware', {
        color: '#CDD6E0', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTire = makeMat('mat_apc_tire', 'secondary_trim', {
        color: '#1F2329', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_apc_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_apc_rotor', 'metal_hardware', {
        color: '#6B727C', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_apc_caliper', 'secondary_trim', {
        color: '#343A40', roughness: 0.42, metalness: 0.32, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_apc_glass', 'glass_clear', {
        color: '#6BB8D6', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_apc_headlight', 'emissive_core', {
        color: '#FFF4D8', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF4D8', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF4D8', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF4D8', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTaillight = makeMat('mat_apc_taillight', 'emissive_core', {
        color: '#FF2E3B', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2E3B', emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: '#FF2E3B', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2E3B', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });
    const matOptic = makeMat('mat_apc_optic', 'emissive_core', {
        color: lightHex, roughness: 0.10, metalness: 0.10,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.5 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matJerry = makeMat('mat_apc_jerrycan', 'cloth_accent', {
        color: '#8C3B2B', roughness: 0.68, metalness: 0.10
    });

    const sideStencilMat = makeCanvasDecal('mat_apc_side_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stencil;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.72);
        ctx.lineTo(w * 0.26, h * 0.26);
        ctx.lineTo(w * 0.38, h * 0.72);
        ctx.lineTo(w * 0.31, h * 0.72);
        ctx.lineTo(w * 0.26, h * 0.48);
        ctx.lineTo(w * 0.21, h * 0.72);
        ctx.closePath();
        ctx.fill();
        ctx.fillRect(w * 0.44, h * 0.28, w * 0.42, h * 0.08);
        ctx.fillRect(w * 0.44, h * 0.66, w * 0.42, h * 0.06);
        ctx.font = `bold ${Math.round(h * 0.26)}px monospace`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(is8x8 ? 'APC-08' : 'APC-06', w * 0.45, h * 0.51, w * 0.40);
    }, { width: 512, height: 192, roughness: 0.65, metalness: 0.05 });

    const rampHazardMat = makeCanvasDecal('mat_apc_ramp_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#20242A';
        ctx.fillRect(w * 0.06, h * 0.14, w * 0.88, h * 0.72);
        ctx.fillStyle = '#E6A82E';
        for (let i = -2; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(w * (0.08 + i * 0.12), h * 0.16);
            ctx.lineTo(w * (0.14 + i * 0.12), h * 0.16);
            ctx.lineTo(w * (0.08 + i * 0.12), h * 0.84);
            ctx.lineTo(w * (0.02 + i * 0.12), h * 0.84);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#181B20';
        ctx.fillRect(w * 0.24, h * 0.28, w * 0.52, h * 0.44);
        ctx.fillStyle = '#E6DEC5';
        ctx.font = `bold ${Math.round(h * 0.28)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KEEP CLEAR', w * 0.50, h * 0.52, w * 0.46);
    }, { width: 512, height: 128, roughness: 0.72, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const lx = rHex(applied.accentColor, p.accent);
        if (matByName.mat_apc_hull) matByName.mat_apc_hull.color.set(p.hull);
        if (matByName.mat_apc_armor) matByName.mat_apc_armor.color.set(p.armor);
        if (matByName.mat_apc_trim) matByName.mat_apc_trim.color.set(p.trim);
        if (matByName.mat_apc_rim) matByName.mat_apc_rim.color.set(p.rim);
        if (matByName.mat_apc_gunmetal) matByName.mat_apc_gunmetal.color.set(p.metal);
        if (matByName.mat_apc_optic) {
            matByName.mat_apc_optic.color.set(lx);
            setDayEmissive(matByName.mat_apc_optic, lx, 0.35);
            setNightEmissive(matByName.mat_apc_optic, lx, 1.5);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const lowerGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.16 * S,
        trunkSlopeDrop: 0.04 * S,
        hoodLength: L.length * 0.22,
        trunkLength: L.length * 0.08,
        bevel: 0.03 * S,
        axles: axleSpecs.map((ax) => ({
            z: ax.z, wheelRadius: L.rWheel, clearance: 0.062 * S, tireWidth: L.tireW
        }))
    });
    const lowerHullMesh = markNamedPart(makeMesh('apc_lower_hull', lowerGeo, matHull));
    chassisPivot.add(lowerHullMesh);
    lowerGeo.dispose();

    const casematePts = [
        [-L.length * 0.47, L.beltlineY - 0.05 * S],
        [-L.length * 0.44, L.roofY],
        [L.length * 0.16, L.roofY],
        [L.length * 0.45, L.beltlineY + 0.06 * S],
        [L.length * 0.47, L.beltlineY - 0.05 * S]
    ];
    const upperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(casematePts, L.width * 0.86, 0.045 * S, {
        axis: 'x', cornerRadius: 0.06 * S, bevelSegments: 2
    }));
    const upperHullMesh = markNamedPart(makeMesh('apc_upper_casemate', upperGeo, matHull));
    chassisPivot.add(upperHullMesh);
    upperGeo.dispose();

    const roofDeck = makeMesh('apc_roof_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.78, 0.06 * S, L.length * 0.56, 0.018 * S, 2, 2.4)), matArmor);
    roofDeck.position.set(0, L.roofY + 0.015 * S, -L.length * 0.13);
    chassisPivot.add(roofDeck);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const applique = makeMesh(`side_armor_plate_${tag}`, makeRecessedPanel(0.08 * S, 0.52 * S, L.length * 0.58, 0.04 * S, 0.03 * S, 0.012 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matArmor);
        applique.position.set(sgn * (L.width * 0.43 + 0.025 * S), L.beltlineY + 0.34 * S, -L.length * 0.10);
        chassisPivot.add(applique);
        mountSurfaceDecal(`apc_decal_${tag}`, applique, sideStencilMat, [0.96 * S, 0.34 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, offsetUV: [0, 0.01 * S]
        });

        const skirtRail = makeMesh(`side_sponson_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, L.length * 0.78, 0.018 * S, 2, 2.5)), matTrim);
        skirtRail.position.set(sgn * (L.width * 0.5 + 0.01 * S), L.beltlineY - 0.04 * S, -0.02 * S);
        chassisPivot.add(skirtRail);
    }

    const frontBumper = makeMesh('front_ram_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.24 * S, 0.28 * S, 0.028 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.28 * S, L.length * 0.5 - 0.02 * S);
    const engineLouver = makeMesh('engine_deck_louver', makeRecessedPanel(0.96 * S, 0.07 * S, 0.62 * S, 0.04 * S, 0.04 * S, 0.01 * S, { upAxis: '+y' }), matDarkMetal);
    engineLouver.position.set(-0.34 * S, L.beltlineY + 0.46 * S, L.length * 0.27);
    engineLouver.rotation.x = 0.42;
    const driverHood = makeMesh('driver_visor_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.24 * S, 0.56 * S, 0.025 * S, 2, 2.4)), matArmor);
    driverHood.position.set(0.44 * S, L.roofY - 0.10 * S, L.length * 0.16);
    chassisPivot.add(frontBumper, engineLouver, driverHood);

    for (let i = -1; i <= 1; i++) {
        const slit = makeMesh(`driver_periscope_${i + 2}`, makeRoundedBox(0.18 * S, 0.075 * S, 0.05 * S, 0.008 * S, 1, 2.4), matGlass, false);
        slit.position.set(0.44 * S + i * 0.22 * S, L.roofY - 0.08 * S, L.length * 0.16 + 0.27 * S);
        chassisPivot.add(slit);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBox = makeMesh(`headlight_guard_${tag}`, makeRecessedPanel(0.30 * S, 0.18 * S, 0.12 * S, 0.026 * S, 0.045 * S, 0.008 * S), matTrim);
        hlBox.position.set(sgn * 0.82 * S, L.beltlineY - 0.16 * S, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.10 * S, 0.03 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.82 * S, L.beltlineY - 0.16 * S, L.length * 0.5 + 0.03 * S);
        const shackle = makeMesh(`front_tow_shackle_${tag}`, makeRoundedBox(0.10 * S, 0.14 * S, 0.16 * S, 0.02 * S, 2, 2.4), matDarkMetal);
        shackle.position.set(sgn * 0.58 * S, L.groundClearance + 0.28 * S, L.length * 0.5 + 0.12 * S);

        const tlBox = makeMesh(`taillight_guard_${tag}`, makeRecessedPanel(0.24 * S, 0.14 * S, 0.08 * S, 0.022 * S, 0.035 * S, 0.008 * S, { upAxis: '-z' }), matTrim);
        tlBox.position.set(sgn * 0.92 * S, L.beltlineY + 0.12 * S, -L.length * 0.47 - 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.075 * S, 0.026 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.92 * S, L.beltlineY + 0.12 * S, -L.length * 0.47 - 0.035 * S);
        chassisPivot.add(hlBox, hlLens, shackle, tlBox, tlLens);
    }

    const rearBayFrame = makeMesh('rear_troop_bay_recess', makeRecessedPanel(L.rampW + 0.14 * S, L.rampH + 0.10 * S, 0.36 * S, 0.09 * S, 0.28 * S, 0.014 * S, { upAxis: '-z' }), matTrim);
    rearBayFrame.position.set(0, L.rampHingeY + L.rampH * 0.5, -L.length * 0.47 + 0.13 * S);
    const cabinDomeLight = makeMesh('troop_bay_dome_light', makeRoundedBox(0.26 * S, 0.04 * S, 0.12 * S, 0.01 * S, 1, 2.5), matOptic, false);
    cabinDomeLight.position.set(0, L.rampHingeY + L.rampH - 0.06 * S, -L.length * 0.47 + 0.18 * S);
    chassisPivot.add(rearBayFrame, cabinDomeLight);

    for (const sgn of [-1, 1]) {
        const bench = makeMesh(`troop_bench_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.20 * S, 0.08 * S, 0.26 * S, 0.015 * S, 1, 2.4), matArmor);
        bench.position.set(sgn * (L.rampW * 0.34), L.rampHingeY + 0.32 * S, -L.length * 0.47 + 0.16 * S);
        chassisPivot.add(bench);
    }

    const rearRampPivot = markNamedPart(mountPivotAtLocal('rear_ramp_pivot', chassisPivot, [0, L.rampHingeY, L.rampHingeZ], {
        role: 'cargo_ramp', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-84, 0] }
    }));
    const rearRampHost = makeOffsetGroup(rearRampPivot, 'rear_ramp_offset', { rot: [-openAmount * 1.32, 0, 0] });
    const rampDoor = makeMesh('rear_ramp_door', bakeConvexEdgeHighlight(makeRoundedBox(L.rampW, L.rampH, 0.10 * S, 0.02 * S, 2, 2.5)), matArmor);
    rampDoor.position.set(0, L.rampH * 0.5, -0.02 * S);
    const rampVision = makeMesh('rear_ramp_hatch_door', makeRecessedPanel(0.56 * S, 0.72 * S, 0.06 * S, 0.04 * S, 0.025 * S, 0.008 * S, { upAxis: '-z' }), matHull);
    rampVision.position.set(0, L.rampH * 0.54, -0.06 * S);
    rearRampHost.add(rampDoor, rampVision);
    mountSurfaceDecal('rear_ramp_hazard_decal', rampDoor, rampHazardMat, [L.rampW * 0.84, 0.22 * S], {
        face: '-z', surfaceOffset: 0.006 * S, offsetUV: [0, -L.rampH * 0.34]
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `ramp_piston_${tag}`,
            chassisPivot, [sgn * (L.rampW * 0.48), L.rampHingeY + L.rampH * 0.82, L.rampHingeZ + 0.16 * S],
            rearRampHost, [sgn * (L.rampW * 0.46), L.rampH * 0.62, 0.04 * S],
            [0.028 * S, 0.016 * S],
            { cylinder: matDarkMetal, rod: matChrome },
            { maxStrokeRatio: 2.3 }
        );
    }

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', chassisPivot, [0.46 * S, L.roofY + 0.06 * S, -0.92 * S], {
        role: 'commander_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }
    }));
    const hatchRing = makeMesh('commander_cupola_ring', makeLatheProfile([[0, 0], [0.38 * S, 0], [0.38 * S, 0.08 * S], [0.32 * S, 0.10 * S], [0, 0.10 * S]], 14), matArmor);
    hatchRing.position.set(0.46 * S, L.roofY + 0.01 * S, -0.66 * S);
    chassisPivot.add(hatchRing);
    const hatchHost = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-openAmount * 1.4, 0, 0] });
    const hatchLid = makeMesh('commander_hatch_lid', makeLatheProfile([[0, 0], [0.34 * S, 0], [0.34 * S, 0.055 * S], [0.28 * S, 0.08 * S], [0, 0.08 * S]], 14), matHull);
    hatchLid.position.set(0, 0.04 * S, 0.26 * S);
    hatchHost.add(hatchLid);

    const turret = buildElevatedTurret(chassisPivot, {
        scale: S, baseY: L.roofY + 0.04 * S, turretZ: L.turretZ,
        cockpitRoofY: L.roofY, barrelOffsetZ: 0.16 * S,
        trunnionHeight: 0.26 * S, cradleHalfW: 0.24 * S, recoilStroke: 0.14 * S
    }, { frame: matDarkMetal, trim: matTrim, armor: matArmor });

    const turretShroud = makeMesh('rws_turret_shroud', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.22 * S, 0.82 * S, 0.03 * S, 2, 2.4)), matHull);
    turretShroud.position.set(0, 0.12 * S, -0.06 * S);
    const opticHousing = makeMesh('rws_optic_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.26 * S, 0.025 * S, 2, 2.4)), matTrim);
    opticHousing.position.set(-0.34 * S, 0.34 * S, 0.12 * S);
    const opticLens = makeMesh('rws_optic_lens', makeRoundedBox(0.14 * S, 0.11 * S, 0.04 * S, 0.012 * S, 1, 2.5), matOptic, false);
    opticLens.position.set(-0.34 * S, 0.34 * S, 0.25 * S);
    const ammoBox = makeMesh('rws_ammo_box', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.24 * S, 0.36 * S, 0.02 * S, 2, 2.5)), matArmor);
    ammoBox.position.set(0.36 * S, 0.28 * S, -0.04 * S);
    turret.turretYaw.add(turretShroud, opticHousing, opticLens, ammoBox);

    const smokeTubeGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.18 * S], [0.026 * S, 0.18 * S], [0, 0.16 * S]], 8);
    smokeTubeGeo.rotateX(Math.PI * 0.34);
    for (const sgn of [-1, 1]) {
        for (let t = 0; t < 3; t++) {
            const tube = makeMesh(`smoke_discharger_${sgn > 0 ? 'l' : 'r'}_${t + 1}`, smokeTubeGeo, matDarkMetal);
            tube.position.set(sgn * (0.40 * S + t * 0.025 * S), 0.18 * S + t * 0.035 * S, 0.22 * S - t * 0.04 * S);
            tube.rotation.y = sgn * 0.28;
            turret.turretYaw.add(tube);
        }
    }
    smokeTubeGeo.dispose();

    const receiver = makeMesh('autocannon_receiver', bakeConvexEdgeHighlight(makeRoundedBox(turret.cradleInnerHalfW * 1.80, 0.22 * S, 0.68 * S, 0.022 * S, 2, 2.5)), matDarkMetal);
    receiver.position.set(0, 0, 0.04 * S);
    const topRail = makeMesh('autocannon_top_rail', makeRoundedBox(0.10 * S, 0.04 * S, 0.56 * S, 0.006 * S, 1, 2.4), matTrim);
    topRail.position.set(0, 0.125 * S, 0.06 * S);
    turret.barrelPitch.add(receiver, topRail);

    const barrelGeo = makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.056 * S, 0.32 * S], [0.042 * S, 0.36 * S],
        [0.036 * S, 1.32 * S], [0.058 * S, 1.36 * S], [0.058 * S, 1.52 * S], [0.032 * S, 1.52 * S], [0, 1.48 * S]
    ], 12);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = makeMesh('autocannon_barrel', barrelGeo, matDarkMetal);
    barrelMesh.position.set(0, 0.02 * S, 0.22 * S);
    turret.recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    // Hero Asymmetry: Right-rear comms antenna & exhaust shroud; Left-side jerrycans & roof basket
    const antennaBase = makeMesh('comms_antenna_base', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.05 * S, 0.14 * S], [0.022 * S, 0.18 * S], [0, 0.18 * S]], 10), matTrim);
    antennaBase.position.set(-0.92 * S, L.roofY + 0.02 * S, -L.length * 0.40);
    const antennaWhip = makeMesh('comms_antenna_whip', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.008 * S, 1.35 * S], [0, 1.36 * S]], 6), matDarkMetal);
    antennaWhip.position.set(-0.92 * S, L.roofY + 0.18 * S, -L.length * 0.40);
    const muffler = makeMesh('exhaust_muffler_r', makeRecessedPanel(0.14 * S, 0.24 * S, 0.88 * S, 0.03 * S, 0.04 * S, 0.01 * S, { upAxis: '-x' }), matDarkMetal);
    muffler.position.set(-(L.width * 0.44 + 0.06 * S), L.beltlineY + 0.44 * S, 0.62 * S);
    const roofBasket = makeMesh('roof_stowage_basket', makeRecessedPanel(0.76 * S, 0.20 * S, 1.08 * S, 0.05 * S, 0.14 * S, 0.012 * S, { upAxis: '+y' }), matTrim);
    roofBasket.position.set(-0.46 * S, L.roofY + 0.12 * S, -L.length * 0.24);
    const packRoll = makeMesh('roof_tarp_roll', makeRoundedBox(0.58 * S, 0.16 * S, 0.34 * S, 0.05 * S, 2, 2.2), matArmor);
    packRoll.position.set(-0.46 * S, L.roofY + 0.14 * S, -L.length * 0.28);
    chassisPivot.add(antennaBase, antennaWhip, muffler, roofBasket, packRoll);

    for (let j = 0; j < 2; j++) {
        const can = makeMesh(`side_jerrycan_${j + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.38 * S, 0.26 * S, 0.022 * S, 2, 2.4)), matJerry);
        can.position.set(L.width * 0.46 + 0.06 * S, L.beltlineY + 0.30 * S, -L.length * 0.34 + j * 0.30 * S);
        chassisPivot.add(can);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.065 * S, 0.045 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const ax of axleSpecs) {
        makeStrutBetween(`axle_housing_${ax.tag}`, [-L.trackHalfW, L.rWheel, ax.z], [L.trackHalfW, L.rWheel, ax.z], 0.068 * S, matDarkMetal, { parent: chassisPivot });
        const diff = makeMesh(`axle_diff_${ax.tag}`, makeRoundedBox(0.24 * S, 0.22 * S, 0.24 * S, 0.05 * S, 2, 2.2), matDarkMetal);
        diff.position.set(0, L.rWheel, ax.z);
        chassisPivot.add(diff);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${ax.tag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.015 * S), L.rWheel, ax.z);
            chassisPivot.add(flare);

            makeStrutBetween(`susp_strut_${ax.tag}${side}`, [sgn * (L.trackHalfW - 0.14 * S), L.rWheel + 0.08 * S, ax.z], [sgn * (L.trackHalfW - 0.22 * S), L.beltlineY - 0.10 * S, ax.z], 0.036 * S, matChrome, { parent: chassisPivot });

            const host = ax.steer
                ? mountPivotAtLocal(`steer_${ax.tag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, ax.z], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-ax.steerLim, ax.steerLim] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${ax.tag}${side}_pivot`, host, ax.steer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, ax.z], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${ax.tag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, [0.44 * S, L.beltlineY - 0.12 * S, L.length * 0.14], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', turret.recoilPivot, [0, 0.02 * S, 1.74 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    for (let p = 0; p < 4; p++) {
        const sgn = p % 2 === 0 ? 1 : -1;
        const row = Math.floor(p / 2);
        addSocket(`passenger_seat_${p + 1}`, chassisPivot, [sgn * 0.56 * S, L.rampHingeY + 0.42 * S, -L.length * 0.24 - row * 0.62 * S], [0, -sgn * Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    }

    addAutoCollider(chassisPivot, { name: 'col_apc_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turret.turretYaw, { name: 'col_apc_turret', type: 'box', parentNode: turret.turretYaw, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}