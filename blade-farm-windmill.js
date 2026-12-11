// Asset: blade_farm_windmill | Pack: farm | OpenPoly3D V1.0 Recipe
// Rig: rotary_mechanism (turret_yaw_pivot -> rotor_pivot) | Archetype: nature_structure
// Direction: vinyl_chibi miniature diorama multi-blade ranch windmill with water tank & trough

export const meta = {
    id: 'blade_farm_windmill',
    name: 'Blade Farm Windmill',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_blades', 'yaw_wind_vane', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['windmill', 'farm', 'agriculture', 'turbine', 'tower', 'rural', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_red', options: ['galvanized_red', 'cedar_brass', 'prairie_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.8, step: 0.3 },
        bladeCount: { type: 'integer', group: 'structure', default: 12, min: 8, max: 16, step: 4 },
        hasTankAndTrough: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Ranch Windmill', values: { colorway: 'galvanized_red', accentColor: '', towerHeight: 4.8, bladeCount: 12, hasTankAndTrough: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Homestead Mill', values: { colorway: 'cedar_brass', accentColor: '', towerHeight: 4.0, bladeCount: 8, hasTankAndTrough: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Tall Prairie Pumping Mill', values: { colorway: 'galvanized_red', accentColor: '', towerHeight: 5.8, bladeCount: 16, hasTankAndTrough: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Dusk Mill', values: { colorway: 'prairie_teal', accentColor: '#FF9E2C', towerHeight: 5.1, bladeCount: 12, hasTankAndTrough: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'High-Blade Bare Tower', values: { colorway: 'prairie_teal', accentColor: '#E6B84C', towerHeight: 4.5, bladeCount: 16, hasTankAndTrough: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_farm_barn', 'farm_grain_silo', 'wooden_water_trough', 'farm_hay_wagon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_red', 'cedar_brass', 'prairie_teal'], 'galvanized_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.0, 5.8, 4.8);
    const bladeCount = clampInt(options.bladeCount, 8, 16, 12);
    const hasTankAndTrough = options.hasTankAndTrough !== undefined ? Boolean(options.hasTankAndTrough) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, bladeCount, hasTankAndTrough, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galvanized_red: { wood: '#9C6B3F', darkWood: '#6E4726', metal: '#B8C4D0', blade: '#C7D2DC', accent: '#C93B4B', iron: '#3A414A', brass: '#D4A24C', stone: '#7A828E', grass: '#56A846', glow: '#FF9E2C' },
        cedar_brass: { wood: '#A86E3E', darkWood: '#6B4222', metal: '#9AA6B2', blade: '#D8C9B0', accent: '#D4A24C', iron: '#3C3A38', brass: '#E2B456', stone: '#847E76', grass: '#62A347', glow: '#FFB84D' },
        prairie_teal: { wood: '#8B6544', darkWood: '#5A3E28', metal: '#AEB9C4', blade: '#C2D0D8', accent: '#2D7D7E', iron: '#36404A', brass: '#CFA04A', stone: '#727C84', grass: '#4E9E4C', glow: '#FFAE38' }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_red;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.24 * S;
    const turfH = 0.08 * S;
    const plinthTopY = plinthH + turfH - 0.02 * S;
    const towerBaseY = plinthTopY + 0.14 * S;
    const towerTopY = plinthTopY + towerHeight * S;
    const platformY = towerTopY - 1.48 * S;
    const yawPivotY = towerTopY + 0.10 * S;
    const rRotor = Math.min(1.10 * S, (0.23 * towerHeight) * S);

    const L = strictLayout({
        S,
        towerHeight,
        bladeCount,
        plinthW: 2.96 * S,
        plinthD: 2.96 * S,
        plinthH,
        turfH,
        plinthTopY,
        towerBaseY,
        towerTopY,
        towerBaseHalf: 0.72 * S,
        towerTopHalf: 0.30 * S,
        platformY,
        platformHalf: 0.56 * S,
        railH: 0.42 * S,
        yawPivotY,
        nacelleW: 0.42 * S,
        nacelleH: 0.44 * S,
        nacelleD: 0.68 * S,
        rotorLocalY: 0.28 * S,
        rotorLocalZ: 0.76 * S,
        rRotor,
        rRingOuter: rRotor * 0.88,
        rRingInner: rRotor * 0.40,
        rHub: 0.16 * S,
        vaneStartZ: -0.92 * S,
        vaneLen: 0.96 * S,
        vaneH: 0.74 * S,
        vaneThick: 0.055 * S,
        rTank: 0.30 * S,
        tankH: 0.88 * S
    });

    const matStone = makeMat('mat_wm_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matGrass = makeMat('mat_wm_grass', 'primary_surface', { color: pal.grass, roughness: 0.86, metalness: 0.02 });
    const matWood = makeMat('mat_wm_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matDarkWood = makeMat('mat_wm_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.03, microKind: 'wood' });
    const matMetal = makeMat('mat_wm_metal', 'secondary_trim', { color: pal.metal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matBlade = makeMat('mat_wm_blade', 'primary_surface', { color: pal.blade, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84 });
    const matAccent = makeMat('mat_wm_accent', 'cloth_accent', { color: accentHex, roughness: 0.42, metalness: 0.14 });
    const matIron = makeMat('mat_wm_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_wm_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matWater = makeMat('mat_wm_water', 'glass_clear', { color: '#58B8DF', roughness: 0.10, metalness: 0.12 });
    const matGlow = makeMat('mat_wm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_red;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wm_wood) matByName.mat_wm_wood.color.set(p.wood);
        if (matByName.mat_wm_dark_wood) matByName.mat_wm_dark_wood.color.set(p.darkWood);
        if (matByName.mat_wm_metal) matByName.mat_wm_metal.color.set(p.metal);
        if (matByName.mat_wm_blade) matByName.mat_wm_blade.color.set(p.blade);
        if (matByName.mat_wm_accent) matByName.mat_wm_accent.color.set(aHex);
        if (matByName.mat_wm_brass) matByName.mat_wm_brass.color.set(p.brass);
        if (matByName.mat_wm_glow) {
            matByName.mat_wm_glow.color.set(gHex);
            setDayEmissive(matByName.mat_wm_glow, gHex, 0.18);
            setNightEmissive(matByName.mat_wm_glow, gHex, 1.55);
        }
    });

    const evalTowerHalf = (y) => {
        const t = Math.max(0, Math.min(1, (y - L.towerBaseY) / (L.towerTopY - L.towerBaseY)));
        return L.towerBaseHalf + (L.towerTopHalf - L.towerBaseHalf) * t;
    };

    const plinthBase = markNamedPart(makeMesh('windmill_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthTurf = makeMesh('windmill_plinth_turf', makeRoundedBox(L.plinthW - 0.10 * S, L.turfH, L.plinthD - 0.10 * S, 0.035 * S, 2, 2.35), matGrass);
    plinthTurf.position.set(0, L.plinthH + L.turfH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthTurf);

    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.22 * S, 0.28 * S, 0.04 * S, 2, 2.45, 0.84));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`tower_footing_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footingGeo, matStone);
            foot.position.set(sx * L.towerBaseHalf, L.plinthTopY + 0.08 * S, sz * L.towerBaseHalf);
            animGroup.add(foot);
        }
    }
    footingGeo.dispose();

    const stepGeo = makeRoundedBox(0.36 * S, 0.07 * S, 0.26 * S, 0.025 * S, 1, 2.4);
    for (const [si, sx, sz, ry] of [[1, 0.06 * S, 1.14 * S, 0.08], [2, -0.10 * S, 0.82 * S, -0.12], [3, 0.34 * S, 1.06 * S, 0.22]]) {
        const st = makeMesh(`plinth_step_stone_${si}`, stepGeo, matStone);
        st.position.set(sx, L.plinthTopY + 0.02 * S, sz);
        st.rotation.y = ry;
        animGroup.add(st);
    }
    stepGeo.dispose();

    const bushGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.12, seed: 17 });
    for (const [bi, bx, bz, sc] of [[1, -1.04 * S, 1.02 * S, 1.0], [2, 1.08 * S, -1.04 * S, 0.92], [3, -1.06 * S, -1.02 * S, 0.85]]) {
        const bush = makeMesh(`plinth_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthTopY + 0.11 * S * sc, bz);
        bush.scale.setScalar(sc);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const rLeg = 0.068 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `tower_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * L.towerBaseHalf, L.towerBaseY, sz * L.towerBaseHalf],
                [sx * L.towerTopHalf, L.towerTopY, sz * L.towerTopHalf],
                [rLeg, rLeg * 0.82],
                matWood,
                { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
            );
        }
    }

    const tierFracs = [0.26, 0.56, 0.84];
    const girtYs = tierFracs.map((f) => L.towerBaseY + (L.towerTopY - L.towerBaseY) * f);
    for (let ti = 0; ti < girtYs.length; ti++) {
        const y = girtYs[ti];
        const h = evalTowerHalf(y);
        const rGirt = 0.036 * S;
        makeStrutBetween(`girt_t${ti + 1}_f`, [-h, y, h], [h, y, h], rGirt, matDarkWood, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
        makeStrutBetween(`girt_t${ti + 1}_b`, [-h, y, -h], [h, y, -h], rGirt, matDarkWood, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
        makeStrutBetween(`girt_t${ti + 1}_l`, [h, y + 0.014 * S, -h], [h, y + 0.014 * S, h], rGirt, matDarkWood, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
        makeStrutBetween(`girt_t${ti + 1}_r`, [-h, y + 0.014 * S, -h], [-h, y + 0.014 * S, h], rGirt, matDarkWood, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
    }

    const bracePairs = [
        [L.towerBaseY + 0.08 * S, girtYs[0]],
        [girtYs[0], girtYs[1]]
    ];
    for (let bi = 0; bi < bracePairs.length; bi++) {
        const [y0, y1] = bracePairs[bi];
        const h0 = evalTowerHalf(y0);
        const h1 = evalTowerHalf(y1);
        const rBr = 0.022 * S;
        const off = 0.018 * S;
        makeStrutBetween(`brace_b${bi + 1}_fa`, [-h0, y0, h0], [h1, y1, h1], rBr, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        makeStrutBetween(`brace_b${bi + 1}_fb`, [h0, y0, h0 - off], [-h1, y1, h1 - off], rBr, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        makeStrutBetween(`brace_b${bi + 1}_ba`, [-h0, y0, -h0], [h1, y1, -h1], rBr, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        makeStrutBetween(`brace_b${bi + 1}_bb`, [h0, y0, -h0 + off], [-h1, y1, -h1 + off], rBr, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        makeStrutBetween(`brace_b${bi + 1}_la`, [h0, y0, -h0], [h1, y1, h1], rBr, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        makeStrutBetween(`brace_b${bi + 1}_lb`, [h0 - off, y0, h0], [h1 - off, y1, -h1], rBr, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        makeStrutBetween(`brace_b${bi + 1}_ra`, [-h0, y0, -h0], [-h1, y1, h1], rBr, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        makeStrutBetween(`brace_b${bi + 1}_rb`, [-h0 + off, y0, h0], [-h1 + off, y1, -h1], rBr, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
    }

    const crownCap = markNamedPart(makeMesh('tower_crown_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.towerTopHalf * 2.35, 0.16 * S, L.towerTopHalf * 2.35, 0.035 * S, 2, 2.5)), matIron));
    crownCap.position.set(0, L.towerTopY, 0);
    animGroup.add(crownCap);

    const platformDeck = markNamedPart(makeMesh('service_platform_deck', makeRoundedBox(L.platformHalf * 2, 0.11 * S, L.platformHalf * 2, 0.028 * S, 2, 2.45), matWood));
    platformDeck.position.set(0, L.platformY, 0);
    animGroup.add(platformDeck);

    const railPostX = L.platformHalf - 0.06 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `platform_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * railPostX, L.platformY + 0.02 * S, sz * railPostX],
                [sx * railPostX, L.platformY + L.railH, sz * railPostX],
                0.028 * S,
                matDarkWood,
                { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
            );
        }
    }
    const rRail = 0.020 * S;
    for (const ryOff of [L.railH - 0.03 * S, L.railH * 0.52]) {
        const ry = L.platformY + ryOff;
        makeStrutBetween(`plat_rail_f_${ryOff.toFixed(2)}`, [-railPostX, ry, railPostX], [railPostX, ry, railPostX], rRail, matDarkWood, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        makeStrutBetween(`plat_rail_b_${ryOff.toFixed(2)}`, [-railPostX, ry, -railPostX], [railPostX, ry, -railPostX], rRail, matDarkWood, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        makeStrutBetween(`plat_rail_l_${ryOff.toFixed(2)}`, [railPostX, ry + 0.012 * S, -railPostX], [railPostX, ry + 0.012 * S, railPostX], rRail, matDarkWood, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        makeStrutBetween(`plat_rail_r_${ryOff.toFixed(2)}`, [-railPostX, ry + 0.012 * S, -railPostX], [-railPostX, ry + 0.012 * S, railPostX], rRail, matDarkWood, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
    }

    const ladBotZ = -(L.towerBaseHalf + 0.06 * S);
    const ladTopZ = -(evalTowerHalf(L.platformY) + 0.08 * S);
    const ladHalfW = 0.16 * S;
    const ladCenterX = 0.08 * S;
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `ladder_rail_${sx > 0 ? 'l' : 'r'}`,
            [ladCenterX + sx * ladHalfW, L.plinthTopY + 0.02 * S, ladBotZ],
            [ladCenterX + sx * ladHalfW, L.platformY + 0.02 * S, ladTopZ],
            0.024 * S,
            matDarkWood,
            { parent: animGroup, embed: 0.03 * S, radialSeg: 6 }
        );
    }
    const rungCount = 8;
    for (let ri = 0; ri < rungCount; ri++) {
        const f = (ri + 0.7) / (rungCount + 0.4);
        const ry = L.plinthTopY + (L.platformY - L.plinthTopY) * f;
        const rz = ladBotZ + (ladTopZ - ladBotZ) * f;
        makeStrutBetween(
            `ladder_rung_${ri + 1}`,
            [ladCenterX - ladHalfW, ry, rz],
            [ladCenterX + ladHalfW, ry, rz],
            0.016 * S,
            matIron,
            { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
        );
    }

    const wellPad = makeMesh('pump_well_pad', makeLatheProfile([[0, 0], [0.24 * S, 0], [0.24 * S, 0.10 * S], [0.20 * S, 0.14 * S], [0, 0.14 * S]], 14), matStone);
    wellPad.position.set(0, L.plinthTopY - 0.01 * S, 0);
    animGroup.add(wellPad);

    const pumpBody = markNamedPart(makeMesh('wellhead_pump_body', makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.14 * S, 0.12 * S], [0.11 * S, 0.52 * S], [0.15 * S, 0.58 * S], [0.14 * S, 0.70 * S], [0.09 * S, 0.76 * S], [0, 0.76 * S]
    ], 14), matAccent));
    pumpBody.position.set(0, L.plinthTopY + 0.12 * S, 0);
    animGroup.add(pumpBody);

    makeStrutBetween('central_pump_rod', [0, L.plinthTopY + 0.84 * S, 0], [0, L.towerTopY + 0.08 * S, 0], 0.026 * S, matIron, { parent: animGroup, embed: 0.04 * S, radialSeg: 8 });

    const pumpGuide = makeMesh('pump_rod_guide', makeRoundedBox(0.24 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5), matBrass);
    pumpGuide.position.set(0, girtYs[1], 0);
    animGroup.add(pumpGuide);

    if (hasTankAndTrough) {
        const tankX = 1.06 * S;
        const tankZ = 0.12 * S;
        const tankBaseY = L.plinthTopY - 0.01 * S;
        const tankMesh = markNamedPart(makeMesh('farm_water_tank', makeLatheProfile([
            [0, 0], [L.rTank, 0], [L.rTank * 1.03, L.tankH * 0.45], [L.rTank * 0.98, L.tankH], [L.rTank * 0.84, L.tankH], [L.rTank * 0.84, L.tankH * 0.86], [0, L.tankH * 0.86]
        ], 18), matWood));
        tankMesh.position.set(tankX, tankBaseY, tankZ);
        animGroup.add(tankMesh);

        const tankWater = makeMesh('tank_water_surface', makeLatheProfile([[0, 0], [L.rTank * 0.85, 0], [L.rTank * 0.85, 0.04 * S], [0, 0.04 * S]], 16), matWater, false);
        tankWater.position.set(tankX, tankBaseY + L.tankH * 0.85, tankZ);
        animGroup.add(tankWater);

        for (const [hi, hyFrac] of [[1, 0.24], [2, 0.74]]) {
            const rHoop = L.rTank * 1.045;
            const hoopPts = [];
            for (let k = 0; k < 18; k++) {
                const a = (k / 18) * Math.PI * 2;
                hoopPts.push([tankX + Math.cos(a) * rHoop, tankBaseY + L.tankH * hyFrac, tankZ + Math.sin(a) * rHoop]);
            }
            const hoop = makeMesh(`tank_iron_hoop_${hi}`, makeTaperedTube(hoopPts, 0.016 * S, 20, 6, { closed: true }), matIron);
            animGroup.add(hoop);
        }

        const pipePts = [
            [0.08 * S, L.plinthTopY + 0.56 * S, 0.02 * S],
            [0.44 * S, L.plinthTopY + 0.56 * S, 0.08 * S],
            [0.64 * S, tankBaseY + L.tankH + 0.10 * S, tankZ],
            [tankX - 0.10 * S, tankBaseY + L.tankH + 0.06 * S, tankZ],
            [tankX - 0.10 * S, tankBaseY + L.tankH - 0.06 * S, tankZ]
        ];
        const pipeMesh = markNamedPart(makeMesh('pump_delivery_pipe', makeTaperedTube(pipePts, 0.032 * S, 20, 8, { capEnds: true }), matIron));
        animGroup.add(pipeMesh);

        const troughX = -1.06 * S;
        const troughZ = 0.0;
        const troughBody = markNamedPart(makeMesh('farm_water_trough', makeRoundedBox(0.36 * S, 0.28 * S, 0.78 * S, 0.03 * S, 2, 2.45, 1.08), matDarkWood));
        troughBody.position.set(troughX, L.plinthTopY + 0.13 * S, troughZ);
        animGroup.add(troughBody);

        const troughWater = makeMesh('trough_water_surface', makeRoundedBox(0.28 * S, 0.04 * S, 0.68 * S, 0.01 * S, 1, 2.5), matWater, false);
        troughWater.position.set(troughX, L.plinthTopY + 0.26 * S, troughZ);
        animGroup.add(troughWater);

        const lanY = L.plinthTopY + 1.56 * S;
        const legHAtLan = evalTowerHalf(lanY);
        const lanX = legHAtLan + 0.24 * S;
        const lanZ = legHAtLan + 0.24 * S;
        makeStrutBetween('lantern_arm', [legHAtLan, lanY + 0.14 * S, legHAtLan], [lanX, lanY + 0.14 * S, lanZ], 0.020 * S, matIron, { parent: animGroup, embed: 0.025 * S, radialSeg: 6 });
        const lanCap = makeMesh('farm_lantern_cap', makeLatheProfile([[0, 0], [0.12 * S, 0], [0.09 * S, 0.08 * S], [0.03 * S, 0.13 * S], [0, 0.13 * S]], 10), matIron);
        lanCap.position.set(lanX, lanY + 0.02 * S, lanZ);
        const lanCore = markNamedPart(makeMesh('farm_lantern_glow', makeLatheProfile([[0, 0], [0.075 * S, 0], [0.085 * S, 0.08 * S], [0.072 * S, 0.16 * S], [0, 0.16 * S]], 10), matGlow, false));
        lanCore.position.set(lanX, lanY - 0.13 * S, lanZ);
        const lanBase = makeMesh('farm_lantern_base', makeLatheProfile([[0, 0], [0.09 * S, 0], [0.08 * S, 0.04 * S], [0, 0.04 * S]], 10), matIron);
        lanBase.position.set(lanX, lanY - 0.16 * S, lanZ);
        animGroup.add(lanCap, lanCore, lanBase);
    }

    const yawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'wind_vane_yaw',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const slewCollar = makeMesh('head_slew_collar', makeLatheProfile([[0, -0.04 * S], [0.22 * S, -0.04 * S], [0.22 * S, 0.08 * S], [0.18 * S, 0.11 * S], [0, 0.11 * S]], 16), matBrass);
    yawPivot.add(slewCollar);

    const gearbox = markNamedPart(makeMesh('head_gearbox_nacelle', bakeConvexEdgeHighlight(makeRoundedBox(L.nacelleW, L.nacelleH, L.nacelleD, 0.06 * S, 2, 2.4)), matMetal));
    gearbox.position.set(0, L.nacelleH * 0.5 + 0.06 * S, 0.04 * S);
    yawPivot.add(gearbox);

    const gearboxCap = makeMesh('head_gearbox_dome', makeRoundedBox(L.nacelleW * 0.84, 0.14 * S, L.nacelleD * 0.82, 0.05 * S, 2, 2.3), matAccent);
    gearboxCap.position.set(0, L.nacelleH + 0.11 * S, 0.04 * S);
    yawPivot.add(gearboxCap);

    const driveShaft = makeMesh('rotor_drive_shaft', makeLatheProfile([[0, 0], [0.07 * S, 0], [0.065 * S, L.rotorLocalZ - 0.22 * S], [0, L.rotorLocalZ - 0.22 * S]], 12), matIron);
    driveShaft.rotation.x = Math.PI * 0.5;
    driveShaft.position.set(0, L.rotorLocalY, 0.24 * S);
    yawPivot.add(driveShaft);

    makeStrutBetween('tail_boom_upper', [0, L.nacelleH * 0.72 + 0.06 * S, -0.22 * S], [0, L.rotorLocalY + 0.14 * S, L.vaneStartZ - 0.10 * S], 0.028 * S, matIron, { parent: yawPivot, embed: 0.03 * S, radialSeg: 6 });
    makeStrutBetween('tail_boom_lower', [0, L.nacelleH * 0.32 + 0.06 * S, -0.22 * S], [0, L.rotorLocalY - 0.14 * S, L.vaneStartZ - 0.10 * S], 0.028 * S, matIron, { parent: yawPivot, embed: 0.03 * S, radialSeg: 6 });

    const vanePts = [
        [0, -L.vaneH * 0.26],
        [-L.vaneLen * 0.86, -L.vaneH * 0.48],
        [-L.vaneLen, -L.vaneH * 0.34],
        [-L.vaneLen, L.vaneH * 0.34],
        [-L.vaneLen * 0.86, L.vaneH * 0.48],
        [0, L.vaneH * 0.26]
    ];
    const tailVane = markNamedPart(makeMesh('tail_vane_fin', makeBeveledExtrude(vanePts, L.vaneThick, 0.012 * S, { axis: 'x', cornerRadius: 0.04 * S }), matAccent));
    tailVane.position.set(0, L.rotorLocalY, L.vaneStartZ);
    yawPivot.add(tailVane);

    const vaneBadgeMat = makeCanvasDecal('mat_wm_vane_badge', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.roundRect(24, 54, w - 48, h - 108, 42);
        ctx2d.fill();
        ctx2d.stroke();
        ctx2d.fillStyle = pal.iron;
        ctx2d.font = 'bold 84px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FARM MILL', w * 0.5, h * 0.40, w - 96);
        ctx2d.fillStyle = accentHex;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('EST. 1898', w * 0.5, h * 0.64, w - 120);
    }, { width: 512, height: 320, roughness: 0.44, metalness: 0.08 });

    mountSurfaceDecal('tail_vane_badge_l', tailVane, vaneBadgeMat, [0.56 * S, 0.36 * S], { face: '+x', offsetUV: [0.06 * S, 0], surfaceOffset: 0.005 * S, parent: yawPivot });
    mountSurfaceDecal('tail_vane_badge_r', tailVane, vaneBadgeMat, [0.56 * S, 0.36 * S], { face: '-x', offsetUV: [-0.06 * S, 0], surfaceOffset: 0.005 * S, parent: yawPivot });

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', yawPivot, [0, L.rotorLocalY, L.rotorLocalZ], {
        role: 'windmill_rotor',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    }));

    const hubCone = markNamedPart(makeMesh('rotor_hub_cone', makeLatheProfile([
        [0, -0.06 * S], [L.rHub, -0.06 * S], [L.rHub * 1.05, 0.04 * S], [L.rHub * 0.72, 0.16 * S], [0.04 * S, 0.22 * S], [0, 0.22 * S]
    ], 16), matAccent));
    hubCone.rotation.x = Math.PI * 0.5;
    rotorPivot.add(hubCone);

    const hubBolt = makeMesh('rotor_hub_cap', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.05 * S, 0.05 * S], [0, 0.06 * S]], 10), matBrass);
    hubBolt.rotation.x = Math.PI * 0.5;
    hubBolt.position.set(0, 0, 0.19 * S);
    rotorPivot.add(hubBolt);

    const makeRotorRing = (name, rRing, rTube) => {
        const pts = [];
        for (let k = 0; k < 24; k++) {
            const a = (k / 24) * Math.PI * 2;
            pts.push([Math.cos(a) * rRing, Math.sin(a) * rRing, 0]);
        }
        return makeMesh(name, makeTaperedTube(pts, rTube, 28, 8, { closed: true }), matIron);
    };
    rotorPivot.add(makeRotorRing('rotor_ring_inner', L.rRingInner, 0.022 * S));
    rotorPivot.add(makeRotorRing('rotor_ring_outer', L.rRingOuter, 0.024 * S));

    const spokeCount = 6;
    for (let si = 0; si < spokeCount; si++) {
        const a = (si / spokeCount) * Math.PI * 2;
        makeStrutBetween(
            `rotor_spoke_${si + 1}`,
            [Math.cos(a) * L.rHub * 0.75, Math.sin(a) * L.rHub * 0.75, -0.015 * S],
            [Math.cos(a) * L.rRingOuter, Math.sin(a) * L.rRingOuter, -0.015 * S],
            0.018 * S,
            matIron,
            { parent: rotorPivot, embed: 0.02 * S, radialSeg: 6 }
        );
    }

    const bladeInnerR = L.rRingInner * 0.88;
    const bladeLen = L.rRotor - bladeInnerR;
    const bladeBaseW = Math.min(0.24 * S, (2 * Math.PI * bladeInnerR / L.bladeCount) * 0.84);
    const bladeThick = 0.024 * S;
    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(bladeBaseW, bladeLen, bladeThick, 0.009 * S, 1, 2.5, 1.38));
    const tipGeo = makeRoundedBox(bladeBaseW * 1.34, bladeLen * 0.22, bladeThick + 0.008 * S, 0.008 * S, 1, 2.5, 1.06);

    for (let bi = 0; bi < L.bladeCount; bi++) {
        const ang = (bi / L.bladeCount) * Math.PI * 2;
        const arm = new THREE.Group();
        arm.name = `rotor_blade_arm_${bi + 1}`;
        arm.rotation.z = ang;
        const blade = makeMesh(`rotor_blade_${bi + 1}`, bladeGeo, matBlade);
        blade.position.set(0, bladeInnerR + bladeLen * 0.5, 0.01 * S);
        blade.rotation.y = 0.48;
        const tip = makeMesh(`rotor_blade_tip_${bi + 1}`, tipGeo, matAccent);
        tip.position.set(0, bladeInnerR + bladeLen * 0.88, 0.01 * S);
        tip.rotation.y = 0.48;
        arm.add(blade, tip);
        rotorPivot.add(arm);
    }
    bladeGeo.dispose();
    tipGeo.dispose();

    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.plinthD * 0.5 - 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', yawPivot, [0, L.nacelleH + 0.18 * S, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [0.46 * S, L.plinthTopY + 0.56 * S, 0.08 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', rotorPivot, [0, 0, 0.24 * S], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });

    addAutoCollider([plinthBase, plinthTurf], { name: 'col_windmill_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([crownCap, platformDeck, wellPad], { name: 'col_windmill_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([gearbox, tailVane], { name: 'col_windmill_head', type: 'box', parentNode: yawPivot, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_windmill_rotor', type: 'sphere', parentNode: rotorPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}