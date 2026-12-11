// Asset: rocket_mono_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Single-central-track armored rocket launcher mono-tank with elevated telescoping salvo turret.

export const meta = {
    id: 'rocket_mono_tank',
    name: 'Rocket Mono Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'articulated_turret', 'rocket_salvo'],
    sceneTags: ['vehicle', 'tank', 'rocket', 'military', 'tracked', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_camo', 'night_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 3.36, min: 3.0, max: 3.8, step: 0.2 },
        podConfig: { type: 'select', group: 'structure', default: 'quad_salvo', options: ['quad_salvo', 'six_salvo', 'heavy_twin'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Quad Salvo Olive', values: { colorway: 'olive_drab', accentColor: '', hullLength: 3.36, podConfig: 'quad_salvo', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Heavy Twin', values: { colorway: 'desert_sand', accentColor: '', hullLength: 3.0, podConfig: 'heavy_twin', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Six-Salvo Open', values: { colorway: 'arctic_camo', accentColor: '', hullLength: 3.8, podConfig: 'six_salvo', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Ops Six-Salvo', values: { colorway: 'night_ops', accentColor: '#00E5FF', hullLength: 3.36, podConfig: 'six_salvo', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Heavy Open', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', hullLength: 3.2, podConfig: 'heavy_twin', openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_radar_truck', 'mobile_ammo_carrier', 'modular_sandbag_bunker', 'guided_salvo_rocket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, buildTrackAssembly, buildElevatedTurret, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_camo', 'night_ops'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 3.0, 3.8, 3.36);
    const podConfig = pick(options.podConfig, ['quad_salvo', 'six_salvo', 'heavy_twin'], 'quad_salvo');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, podConfig, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { hull: '#556B45', armor: '#3E4F33', trim: '#2A3036', warhead: '#C93B4B', brass: '#D4A24C', light: '#FF9E2C', code: 'RM-01' },
        desert_sand: { hull: '#C7AE83', armor: '#9D835C', trim: '#342E28', warhead: '#D1493B', brass: '#D4A24C', light: '#FF9E2C', code: 'DS-04' },
        arctic_camo: { hull: '#DCE5EC', armor: '#8B9AA8', trim: '#29323C', warhead: '#E0483E', brass: '#B8C4D0', light: '#00E5FF', code: 'AR-07' },
        night_ops: { hull: '#2E3440', armor: '#1E232B', trim: '#151920', warhead: '#FF3B6B', brass: '#8892A0', light: '#00E5FF', code: 'NO-09' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const lightHex = resolveHex(accentColor, pal.light);

    const rWheelVal = 0.42 * S;
    const beltThickVal = 0.075 * S;
    const trackTopVal = rWheelVal * 2 + beltThickVal;
    const hullLenVal = hullLength * S;
    const hullDeckVal = trackTopVal + 0.46 * S;
    const frontAxleVal = hullLenVal * 0.34;
    const rearAxleVal = -hullLenVal * 0.34;

    const L = strictLayout({
        S,
        hullLen: hullLenVal,
        hullW: 1.98 * S,
        monoTrackW: 1.04 * S,
        rWheel: rWheelVal,
        beltThick: beltThickVal,
        trackTopY: trackTopVal,
        hullBotY: trackTopVal + 0.03 * S,
        hullDeckY: hullDeckVal,
        sponsonW: 0.44 * S,
        sponsonX: 0.78 * S,
        frontAxleZ: frontAxleVal,
        rearAxleZ: rearAxleVal,
        midAxle1Z: hullLenVal * 0.11,
        midAxle2Z: -hullLenVal * 0.11,
        driverZ: hullLenVal * 0.25,
        turretZ: -0.14 * S,
        rHatch: 0.28 * S,
        podLen: (podConfig === 'heavy_twin' ? 1.56 : 1.42) * S,
        podW: (podConfig === 'six_salvo' ? 0.80 : 0.72) * S,
        podH: (podConfig === 'heavy_twin' ? 0.46 : 0.56) * S
    });

    const matHull = makeMat('mat_tank_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.46, metalness: 0.16,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matArmor = makeMat('mat_tank_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.56, metalness: 0.18,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.10, microKind: 'carbon_weave'
    });
    const matTrackBelt = makeMat('mat_mono_track_belt', 'secondary_trim', {
        color: '#20242A', roughness: 0.88, metalness: 0.04, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matTrackPad = makeMat('mat_mono_track_pad', 'metal_hardware', {
        color: '#3A414A', roughness: 0.62, metalness: 0.42, hdrMetalness: 0.72, aoAxis: 'radial_x'
    });
    const matDarkMetal = makeMat('mat_tank_steel', 'metal_hardware', {
        color: '#3B424C', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWheelSteel = makeMat('mat_wheel_steel', 'metal_hardware', {
        color: '#525B66', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_tank_chrome', 'metal_hardware', {
        color: '#D2DCE6', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90
    });
    const matWarhead = makeMat('mat_rocket_warhead', 'cloth_accent', {
        color: pal.warhead, roughness: 0.28, metalness: 0.18
    });
    const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_tank_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalStencil = makeCanvasDecal('decal_tank_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E8DFC8';
        ctx.fillRect(28, 36, w - 56, 18);
        ctx.fillRect(28, h - 54, w - 56, 18);
        ctx.beginPath();
        ctx.moveTo(64, h * 0.5);
        ctx.lineTo(118, h * 0.28);
        ctx.lineTo(148, h * 0.28);
        ctx.lineTo(94, h * 0.5);
        ctx.lineTo(148, h * 0.72);
        ctx.lineTo(118, h * 0.72);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 116px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.62, h * 0.52, w * 0.58);
    }, { width: 512, height: 256, roughness: 0.58, metalness: 0.04, transparent: true });

    const decalHazard = makeCanvasDecal('decal_rocket_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E6A82E';
        for (let i = -h; i < w + h; i += 64) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 32, 0);
            ctx.lineTo(i - h + 32, h);
            ctx.lineTo(i - h, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(88, 36, w - 176, h - 72);
        ctx.fillStyle = '#F2EFE8';
        ctx.font = 'bold 68px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROCKET', w * 0.5, h * 0.52, w - 200);
    }, { width: 512, height: 192, roughness: 0.52, metalness: 0.06, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_tank_hull) matByName.mat_tank_hull.color.set(p.hull);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_rocket_warhead) matByName.mat_rocket_warhead.color.set(p.warhead);
        if (matByName.mat_tank_brass) matByName.mat_tank_brass.color.set(p.brass);
        if (matByName.mat_tank_light) {
            matByName.mat_tank_light.color.set(lx);
            setDayEmissive(matByName.mat_tank_light, lx, 0.28);
            setNightEmissive(matByName.mat_tank_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Central Mono-Track Assembly & Internal Road/Sprocket Wheels
    const monoTrack = markNamedPart(buildTrackAssembly(
        'mono_track_main', chassisPivot,
        L.frontAxleZ, L.rearAxleZ, L.rWheel, L.rWheel,
        L.monoTrackW, L.beltThick, 12, matTrackBelt, matTrackPad
    ));
    monoTrack.position.set(0, 0, 0);

    const sprocketGeo = makeLatheProfile([
        [0, -L.monoTrackW * 0.45], [L.rWheel * 0.86, -L.monoTrackW * 0.45],
        [L.rWheel * 0.92, -L.monoTrackW * 0.36], [L.rWheel * 0.72, -L.monoTrackW * 0.30],
        [L.rWheel * 0.72, L.monoTrackW * 0.30], [L.rWheel * 0.92, L.monoTrackW * 0.36],
        [L.rWheel * 0.86, L.monoTrackW * 0.45], [0, L.monoTrackW * 0.45]
    ], 16);
    sprocketGeo.rotateZ(Math.PI * 0.5);

    const roadWheelGeo = makeLatheProfile([
        [0, -L.monoTrackW * 0.42], [L.rWheel * 0.80, -L.monoTrackW * 0.42],
        [L.rWheel * 0.84, -L.monoTrackW * 0.32], [L.rWheel * 0.66, -L.monoTrackW * 0.26],
        [L.rWheel * 0.66, L.monoTrackW * 0.26], [L.rWheel * 0.84, L.monoTrackW * 0.32],
        [L.rWheel * 0.80, L.monoTrackW * 0.42], [0, L.monoTrackW * 0.42]
    ], 14);
    roadWheelGeo.rotateZ(Math.PI * 0.5);

    const hubCapGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.14 * S, 0.045 * S], [0.09 * S, 0.08 * S], [0, 0.08 * S]
    ], 10);

    const wheelSpecs = [
        ['wheel_f_pivot', L.frontAxleZ, L.rWheel, true],
        ['wheel_m1_pivot', L.midAxle1Z, L.rWheel * 0.94, false],
        ['wheel_m2_pivot', L.midAxle2Z, L.rWheel * 0.94, false],
        ['wheel_r_pivot', L.rearAxleZ, L.rWheel, true]
    ];
    for (const [wName, zPos, yPos, isSprocket] of wheelSpecs) {
        const wPivot = mountPivotAtLocal(wName, chassisPivot, [0, yPos, zPos], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        wPivot.add(makeMesh(`${wName}_drum`, isSprocket ? sprocketGeo : roadWheelGeo, matWheelSteel));
        for (const sgn of [-1, 1]) {
            const cap = makeMesh(`${wName}_hub_${sgn > 0 ? 'l' : 'r'}`, hubCapGeo, matBrass);
            cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            cap.position.set(sgn * (L.monoTrackW * 0.44), 0, 0);
            wPivot.add(cap);
        }
        makeStrutBetween(`${wName}_axle`, [-L.sponsonX, yPos, zPos], [L.sponsonX, yPos, zPos], 0.055 * S, matDarkMetal, { parent: chassisPivot });
    }
    sprocketGeo.dispose();
    roadWheelGeo.dispose();
    hubCapGeo.dispose();

    // 2. Sculpted Sloped Armored Upper Hull (Beveled Extrude along X -> u=+Z, v=+Y)
    const hHalfZ = L.hullLen * 0.5;
    const hullProfile = [
        [-hHalfZ + 0.14 * S, L.hullBotY],
        [hHalfZ - 0.18 * S, L.hullBotY],
        [hHalfZ + 0.06 * S, L.hullBotY + 0.16 * S],
        [hHalfZ - 0.36 * S, L.hullDeckY],
        [-hHalfZ + 0.18 * S, L.hullDeckY],
        [-hHalfZ - 0.04 * S, L.hullBotY + 0.24 * S]
    ];
    const upperHullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile, L.monoTrackW + 0.24 * S, 0.032 * S, {
        axis: 'x', cornerRadius: 0.045 * S, bevelSegments: 2
    }));
    const upperHull = markNamedPart(makeMesh('tank_upper_hull', upperHullGeo, matHull));
    chassisPivot.add(upperHull);
    upperHullGeo.dispose();

    const glacisPlate = makeMesh('front_glacis_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.monoTrackW * 0.86, 0.06 * S, 0.48 * S, 0.015 * S, 2, 2.4)), matArmor);
    glacisPlate.position.set(0, L.hullBotY + 0.30 * S, hHalfZ - 0.16 * S);
    glacisPlate.rotation.x = 0.56;
    chassisPivot.add(glacisPlate);
    mountSurfaceDecal('glacis_unit_decal', glacisPlate, decalStencil, [0.54 * S, 0.26 * S], {
        face: '+y', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: chassisPivot
    });

    // 3. Flanking Armored Sponsons, Suspension Bogies, Mudguards & ERA Blocks
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sponson = markNamedPart(makeMesh(`sponson_body_${side}`, bakeConvexEdgeHighlight(
            makeRoundedBox(L.sponsonW, 0.42 * S, L.hullLen * 0.88, 0.04 * S, 2, 2.4, 0.92)
        ), matHull));
        sponson.position.set(sgn * L.sponsonX, L.hullBotY + 0.14 * S, -0.02 * S);
        chassisPivot.add(sponson);

        const bogieBeam = makeMesh(`bogie_beam_${side}`, bakeConvexEdgeHighlight(
            makeRoundedBox(0.14 * S, 0.20 * S, L.frontAxleZ - L.rearAxleZ + 0.26 * S, 0.025 * S, 2, 2.5)
        ), matDarkMetal);
        bogieBeam.position.set(sgn * (L.sponsonX - 0.06 * S), L.rWheel + 0.02 * S, 0);
        chassisPivot.add(bogieBeam);

        makeStrutBetween(`bogie_strut_f_${side}`, [sgn * (L.sponsonX - 0.04 * S), L.rWheel + 0.06 * S, L.frontAxleZ * 0.65], [sgn * L.sponsonX, L.hullBotY + 0.04 * S, L.frontAxleZ * 0.65], 0.042 * S, matDarkMetal, { parent: chassisPivot });
        makeStrutBetween(`bogie_strut_r_${side}`, [sgn * (L.sponsonX - 0.04 * S), L.rWheel + 0.06 * S, L.rearAxleZ * 0.65], [sgn * L.sponsonX, L.hullBotY + 0.04 * S, L.rearAxleZ * 0.65], 0.042 * S, matDarkMetal, { parent: chassisPivot });

        const mudguardF = makeMesh(`mudguard_front_${side}`, bakeConvexEdgeHighlight(
            makeRoundedBox(L.sponsonW * 0.94, 0.065 * S, 0.34 * S, 0.016 * S, 2, 2.5)
        ), matTrim);
        mudguardF.position.set(sgn * L.sponsonX, L.hullBotY + 0.08 * S, hHalfZ - 0.10 * S);
        mudguardF.rotation.x = 0.42;
        chassisPivot.add(mudguardF);

        const mudguardR = makeMesh(`mudguard_rear_${side}`, bakeConvexEdgeHighlight(
            makeRoundedBox(L.sponsonW * 0.94, 0.065 * S, 0.28 * S, 0.016 * S, 2, 2.5)
        ), matTrim);
        mudguardR.position.set(sgn * L.sponsonX, L.hullBotY + 0.12 * S, -hHalfZ + 0.06 * S);
        mudguardR.rotation.x = -0.35;
        chassisPivot.add(mudguardR);

        for (let i = 0; i < 4; i++) {
            const zEra = L.hullLen * (-0.30 + i * 0.20);
            const era = makeMesh(`era_block_${side}_${i}`, bakeConvexEdgeHighlight(
                makeRoundedBox(0.065 * S, 0.24 * S, 0.44 * S, 0.012 * S, 2, 2.5)
            ), matArmor);
            era.position.set(sgn * (L.sponsonX + L.sponsonW * 0.5 + 0.022 * S), L.hullBotY + 0.12 * S, zEra);
            chassisPivot.add(era);
        }

        // Front Headlights & Rear Taillights
        const hlBezel = makeMesh(`headlight_bezel_${side}`, makeRecessedPanel(0.22 * S, 0.14 * S, 0.08 * S, 0.022 * S, 0.04 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * L.sponsonX, L.hullBotY + 0.24 * S, L.hullLen * 0.44);
        const hlLens = makeMesh(`headlight_lens_${side}`, makeRoundedBox(0.16 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * L.sponsonX, L.hullBotY + 0.24 * S, L.hullLen * 0.44 + 0.032 * S);

        const tlBezel = makeMesh(`taillight_bezel_${side}`, makeRecessedPanel(0.22 * S, 0.11 * S, 0.06 * S, 0.02 * S, 0.03 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * L.sponsonX, L.hullBotY + 0.22 * S, -L.hullLen * 0.45);
        const tlLens = makeMesh(`taillight_lens_${side}`, makeRoundedBox(0.16 * S, 0.06 * S, 0.022 * S, 0.006 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * L.sponsonX, L.hullBotY + 0.22 * S, -L.hullLen * 0.45 - 0.026 * S);

        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    // 4. Front Driver Viewport, Tow Hooks, Rear Engine Deck, Exhausts & Fuel Drum
    const driverHood = makeMesh('driver_viewport_hood', makeRecessedPanel(0.46 * S, 0.14 * S, 0.12 * S, 0.028 * S, 0.05 * S, 0.01 * S), matArmor);
    driverHood.position.set(0, L.hullDeckY + 0.04 * S, L.driverZ + 0.24 * S);
    const driverGlass = makeMesh('driver_viewport_glass', makeRoundedBox(0.36 * S, 0.065 * S, 0.026 * S, 0.008 * S, 1, 2.6), matGlass, false);
    driverGlass.position.set(0, L.hullDeckY + 0.04 * S, L.driverZ + 0.285 * S);
    chassisPivot.add(driverHood, driverGlass);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shackle = makeMesh(`front_tow_hook_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.10 * S, 0.16 * S, 0.016 * S, 2, 2.4)), matDarkMetal);
        shackle.position.set(sgn * 0.42 * S, L.hullBotY + 0.12 * S, hHalfZ + 0.04 * S);
        chassisPivot.add(shackle);

        const grille = makeMesh(`engine_grille_${tag}`, makeRecessedPanel(0.42 * S, 0.06 * S, 0.44 * S, 0.03 * S, 0.03 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
        grille.position.set(sgn * 0.32 * S, L.hullDeckY + 0.015 * S, -hHalfZ + 0.44 * S);
        chassisPivot.add(grille);

        const muffler = makeMesh(`exhaust_muffler_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.36 * S, 0.026 * S, 2, 2.4)), matDarkMetal);
        muffler.position.set(sgn * 0.66 * S, L.hullDeckY - 0.06 * S, -hHalfZ + 0.16 * S);
        const exhaustGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.18 * S], [0.036 * S, 0.18 * S], [0, 0.14 * S]], 10);
        exhaustGeo.rotateX(Math.PI * 0.5);
        const tip = makeMesh(`exhaust_tip_${tag}`, exhaustGeo, matChrome);
        tip.position.set(sgn * 0.66 * S, L.hullDeckY - 0.06 * S, -hHalfZ - 0.06 * S);
        chassisPivot.add(muffler, tip);
        exhaustGeo.dispose();
    }

    const drumGeo = makeLatheProfile([
        [0, -0.36 * S], [0.14 * S, -0.36 * S], [0.15 * S, -0.32 * S], [0.15 * S, 0.32 * S], [0.14 * S, 0.36 * S], [0, 0.36 * S]
    ], 14);
    drumGeo.rotateZ(Math.PI * 0.5);
    const fuelDrum = markNamedPart(makeMesh('rear_fuel_drum', drumGeo, matArmor));
    fuelDrum.position.set(0, L.hullBotY + 0.24 * S, -hHalfZ - 0.10 * S);
    chassisPivot.add(fuelDrum);
    drumGeo.dispose();
    for (const sgn of [-1, 1]) {
        const strap = makeMesh(`fuel_drum_strap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.045 * S, 0.32 * S, 0.32 * S, 0.01 * S, 1, 2.4), matTrim);
        strap.position.set(sgn * 0.20 * S, L.hullBotY + 0.24 * S, -hHalfZ - 0.10 * S);
        chassisPivot.add(strap);
    }

    // 5. Recessed Commander Hatch (Articulated with openAmount)
    const cupolaRingGeo = makeLatheProfile([
        [0, 0], [L.rHatch + 0.05 * S, 0], [L.rHatch + 0.04 * S, 0.09 * S],
        [L.rHatch - 0.03 * S, 0.09 * S], [L.rHatch - 0.03 * S, 0.02 * S], [0, 0.02 * S]
    ], 16);
    const cupolaRing = makeMesh('commander_cupola_ring', cupolaRingGeo, matArmor);
    cupolaRing.position.set(0, L.hullDeckY - 0.01 * S, L.driverZ - 0.16 * S);
    chassisPivot.add(cupolaRing);
    cupolaRingGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', chassisPivot, [0, L.hullDeckY + 0.08 * S, L.driverZ - 0.16 * S - L.rHatch], {
        role: 'hatch_lid', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-openAmount * 1.35, 0, 0] });
    const hatchLidGeo = makeLatheProfile([
        [0, 0], [L.rHatch, 0], [L.rHatch * 0.94, 0.055 * S], [0, 0.065 * S]
    ], 14);
    const hatchLid = makeMesh('commander_hatch_lid', hatchLidGeo, matHull);
    hatchLid.position.set(0, 0, L.rHatch);
    const hatchHandle = makeMesh('commander_hatch_handle', makeRoundedBox(0.14 * S, 0.035 * S, 0.04 * S, 0.008 * S, 1, 2.4), matDarkMetal);
    hatchHandle.position.set(0, 0.072 * S, L.rHatch + 0.10 * S);
    hatchOffset.add(hatchLid, hatchHandle);
    hatchLidGeo.dispose();

    // 6. Hero Asymmetric Focal Accents (Outside 360 Turret Sweep)
    const antBase = makeMesh('radio_antenna_base', makeRoundedBox(0.12 * S, 0.14 * S, 0.12 * S, 0.02 * S, 2, 2.4), matDarkMetal);
    antBase.position.set(L.sponsonX + 0.06 * S, L.hullDeckY - 0.04 * S, -hHalfZ + 0.34 * S);
    const antMastGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.012 * S, 0.86 * S], [0, 0.86 * S]], 8);
    const antMast = markNamedPart(makeMesh('radio_antenna_mast', antMastGeo, matDarkMetal));
    antMast.position.set(L.sponsonX + 0.06 * S, L.hullDeckY + 0.02 * S, -hHalfZ + 0.34 * S);
    const antBeacon = makeMesh('radio_antenna_beacon', makeRoundedBox(0.055 * S, 0.07 * S, 0.055 * S, 0.018 * S, 1, 2.4), matLight, false);
    antBeacon.position.set(L.sponsonX + 0.06 * S, L.hullDeckY + 0.89 * S, -hHalfZ + 0.34 * S);
    chassisPivot.add(antBase, antMast, antBeacon);
    antMastGeo.dispose();

    const stowBox = markNamedPart(makeMesh('side_stowage_box_r', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.62 * S, 0.025 * S, 2, 2.4)), matArmor));
    stowBox.position.set(-L.sponsonX - 0.04 * S, L.hullDeckY - 0.02 * S, -hHalfZ + 0.66 * S);
    chassisPivot.add(stowBox);

    const smokeGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.22 * S], [0.032 * S, 0.22 * S], [0, 0.16 * S]], 8);
    for (let i = 0; i < 3; i++) {
        const tube = makeMesh(`smoke_launcher_r_${i}`, smokeGeo, matDarkMetal);
        tube.position.set(-L.sponsonX - 0.12 * S, L.hullDeckY - 0.02 * S, 0.18 * S + i * 0.13 * S);
        tube.rotation.set(0.55, 0, 0.38);
        chassisPivot.add(tube);
    }
    smokeGeo.dispose();

    // 7. Elevated Rocket Launcher Turret (buildElevatedTurret + buildTelescopingPiston)
    const turret = buildElevatedTurret(chassisPivot, {
        scale: S,
        baseY: L.hullDeckY,
        turretZ: L.turretZ,
        driverSeatTopY: L.hullDeckY + 0.12 * S,
        cockpitRoofY: L.hullDeckY + 0.18 * S,
        driverSeatZ: L.driverZ,
        frontDeckY: L.hullDeckY,
        barrelOffsetZ: 0.10 * S,
        trunnionHeight: 0.38 * S,
        cradleHalfW: L.podW * 0.56,
        recoilStroke: 0.22 * S
    }, { frame: matDarkMetal, trim: matTrim, armor: matHull });

    const recoilOffset = makeOffsetGroup(turret.recoilPivot, 'recoil_offset', { pos: [0, 0, 0] });

    const podWFit = Math.min(L.podW, turret.cradleInnerHalfW * 1.88);
    const podBody = markNamedPart(makeMesh('rocket_pod_housing', bakeConvexEdgeHighlight(
        makeRoundedBox(podWFit, L.podH, L.podLen, 0.045 * S, 2, 2.35)
    ), matHull));
    recoilOffset.add(podBody);

    const podFrontFace = makeMesh('rocket_pod_front_face', makeRecessedPanel(podWFit * 0.88, L.podH * 0.84, 0.09 * S, 0.035 * S, 0.05 * S, 0.01 * S), matTrim);
    podFrontFace.position.set(0, 0, L.podLen * 0.5 - 0.01 * S);
    const podRearBaffle = makeMesh('rocket_pod_rear_baffle', makeRecessedPanel(podWFit * 0.84, L.podH * 0.78, 0.09 * S, 0.035 * S, 0.045 * S, 0.01 * S), matDarkMetal);
    podRearBaffle.rotation.y = Math.PI;
    podRearBaffle.position.set(0, 0, -L.podLen * 0.5 + 0.01 * S);
    recoilOffset.add(podFrontFace, podRearBaffle);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const flankArmor = makeMesh(`pod_flank_plate_${tag}`, bakeConvexEdgeHighlight(
            makeRoundedBox(0.05 * S, L.podH * 0.74, L.podLen * 0.78, 0.012 * S, 2, 2.5)
        ), matArmor);
        flankArmor.position.set(sgn * (podWFit * 0.5 + 0.018 * S), 0, 0);
        recoilOffset.add(flankArmor);
        mountSurfaceDecal(`pod_hazard_decal_${tag}`, flankArmor, decalHazard, [L.podLen * 0.62, L.podH * 0.42], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: recoilOffset
        });
    }

    // Configurable Rocket Salvo Tubes & Warheads
    const tubeCols = podConfig === 'six_salvo' ? 3 : 2;
    const tubeRows = podConfig === 'heavy_twin' ? 1 : 2;
    const rTube = (podConfig === 'heavy_twin' ? 0.135 : (podConfig === 'six_salvo' ? 0.088 : 0.105)) * S;
    const tubePitchX = podWFit * (tubeCols === 3 ? 0.28 : 0.24);
    const tubePitchY = L.podH * 0.24;

    const tubeGeo = makeLatheProfile([
        [0, -0.18 * S], [rTube, -0.18 * S], [rTube, 0.12 * S],
        [rTube * 1.12, 0.14 * S], [rTube * 1.12, 0.18 * S],
        [rTube * 0.84, 0.18 * S], [rTube * 0.84, 0.02 * S], [0, 0.02 * S]
    ], 12);
    tubeGeo.rotateX(Math.PI * 0.5);

    const warheadGeo = makeLatheProfile([
        [0, 0], [rTube * 0.76, 0], [rTube * 0.76, 0.12 * S],
        [rTube * 0.56, 0.22 * S], [rTube * 0.20, 0.30 * S], [0, 0.33 * S]
    ], 12);
    warheadGeo.rotateX(Math.PI * 0.5);

    for (let r = 0; r < tubeRows; r++) {
        for (let c = 0; c < tubeCols; c++) {
            const xT = (c - (tubeCols - 1) * 0.5) * tubePitchX * 2;
            const yT = tubeRows === 1 ? 0 : (r - 0.5) * tubePitchY * 2;
            const tMesh = makeMesh(`rocket_tube_${r}_${c}`, tubeGeo, matDarkMetal);
            tMesh.position.set(xT, yT, L.podLen * 0.5 - 0.02 * S);
            const wMesh = makeMesh(`rocket_warhead_${r}_${c}`, warheadGeo, matWarhead);
            wMesh.position.set(xT, yT, L.podLen * 0.5 - 0.06 * S);
            recoilOffset.add(tMesh, wMesh);
        }
    }
    tubeGeo.dispose();
    warheadGeo.dispose();

    // Top Target Acquisition Optic Pod & Rail
    const opticHousing = markNamedPart(makeMesh('target_optic_pod', bakeConvexEdgeHighlight(
        makeRoundedBox(0.24 * S, 0.16 * S, 0.34 * S, 0.028 * S, 2, 2.4)
    ), matArmor));
    opticHousing.position.set(podWFit * 0.24, L.podH * 0.5 + 0.075 * S, 0.16 * S);
    const opticLens = makeMesh('target_optic_lens', makeRoundedBox(0.14 * S, 0.08 * S, 0.03 * S, 0.012 * S, 1, 2.5), matLight, false);
    opticLens.position.set(podWFit * 0.24, L.podH * 0.5 + 0.075 * S, 0.33 * S);
    const topRail = makeMesh('pod_top_rail', makeRoundedBox(0.12 * S, 0.045 * S, L.podLen * 0.68, 0.01 * S, 1, 2.5), matDarkMetal);
    topRail.position.set(-podWFit * 0.18, L.podH * 0.5 + 0.022 * S, -0.04 * S);
    recoilOffset.add(opticHousing, opticLens, topRail);

    // Hydraulic Elevation Piston (look_at_pair across turretYaw -> barrelPitch)
    buildTelescopingPiston(
        'elev_piston',
        turret.turretYaw, [0, 0.06 * S, 0.22 * S],
        turret.barrelPitch, [0, -L.podH * 0.42, 0.28 * S],
        [0.036 * S, 0.022 * S],
        { cylinder: matDarkMetal, rod: matChrome },
        { maxStrokeRatio: 2.1 }
    );

    // 8. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.hullDeckY - 0.22 * S, L.driverZ - 0.16 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', turret.recoilPivot, [0, 0, L.podLen * 0.5 + 0.22 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turret.turretYaw, [-podWFit * 0.18, L.podH * 0.5 + 0.44 * S, -0.04 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider(chassisPivot, { name: 'col_tank_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turret.recoilPivot, { name: 'col_rocket_pod', type: 'box', parentNode: turret.recoilPivot, layer: 'vehicle' });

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