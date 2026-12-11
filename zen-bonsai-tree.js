// Asset: zen_bonsai_tree | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi
// Sculpted moyogi bonsai in glazed tokoname ceramic pot on rosewood kadan stand with optional toro stone lantern.

export const meta = {
    id: 'zen_bonsai_tree',
    name: 'Zen Bonsai Tree',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['decorative_nature', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['bonsai', 'tree', 'nature', 'zen', 'japanese', 'diorama', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_pine', options: ['spring_pine', 'sakura_bloom', 'autumn_maple'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 0.58, min: 0.44, max: 0.74, step: 0.06 },
        canopyTiers: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasStoneLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spring Pine Bonsai', values: { season: 'spring_pine', accentColor: '', trunkHeight: 0.58, canopyTiers: 5, hasStoneLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Table Pine', values: { season: 'spring_pine', accentColor: '', trunkHeight: 0.44, canopyTiers: 3, hasStoneLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Autumn Maple', values: { season: 'autumn_maple', accentColor: '', trunkHeight: 0.74, canopyTiers: 7, hasStoneLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Sakura', values: { season: 'sakura_bloom', accentColor: '#FF9E2C', trunkHeight: 0.62, canopyTiers: 6, hasStoneLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Sakura', values: { season: 'sakura_bloom', accentColor: '#FFB7C5', trunkHeight: 0.52, canopyTiers: 4, hasStoneLantern: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stone_toro_lantern', 'wooden_tea_table', 'bamboo_water_fountain', 'ceramic_tea_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeLatheProfile, makeSmoothBlob, makeFlaredRoof, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_pine', 'sakura_bloom', 'autumn_maple'], 'spring_pine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 0.44, 0.74, 0.58);
    const canopyTiers = clampInt(options.canopyTiers, 3, 7, 5);
    const hasStoneLantern = options.hasStoneLantern !== undefined ? Boolean(options.hasStoneLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, trunkHeight, canopyTiers, hasStoneLantern, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        spring_pine: {
            pot: '#2B5B6C', foliage: '#2E6F40', foliageHi: '#56A846', moss: '#4E9A42',
            bark: '#6E4726', petal: '#56A846', glow: '#FF9E2C'
        },
        sakura_bloom: {
            pot: '#3C4A68', foliage: '#E88AA4', foliageHi: '#FFD4E0', moss: '#56A846',
            bark: '#5E3D28', petal: '#FFC4D6', glow: '#FF9E2C'
        },
        autumn_maple: {
            pot: '#2F4852', foliage: '#C93B2B', foliageHi: '#F07E2E', moss: '#6E8E3A',
            bark: '#5C3A22', petal: '#E86A2C', glow: '#FFB347'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_pine;
    const glowHex = resolveHex(accentColor, pal.glow);

    const standFootH = 0.055 * S;
    const standTopH = 0.048 * S;
    const standTopY = standFootH + standTopH - 0.010 * S;
    const potFootH = 0.028 * S;
    const potH = 0.145 * S;
    const rimH = 0.036 * S;
    const potBaseY = standTopY + potFootH - 0.008 * S;
    const potTopY = potBaseY + potH;
    const soilY = potTopY - 0.012 * S;
    const trunkH = trunkHeight * S;

    const L = strictLayout({
        S,
        standW: 0.72 * S, standD: 0.52 * S, standFootH, standTopH, standTopY,
        potW: 0.58 * S, potD: 0.42 * S, potH, potFootH, rimH, potBaseY, potTopY,
        innerHalfW: 0.23 * S, innerHalfD: 0.155 * S, soilY,
        trunkH, rTrunkBase: 0.056 * S, rTrunkTip: 0.022 * S,
        apexY: soilY + trunkH + 0.10 * S
    });

    const matStand = makeMat('mat_bonsai_stand', 'wood_natural', { color: '#4A2C1A', roughness: 0.44, metalness: 0.04 });
    const matPot = makeMat('mat_bonsai_pot', 'primary_surface', {
        color: pal.pot, roughness: 0.24, metalness: 0.08, clearcoat: 0.45, clearcoatRoughness: 0.18
    });
    const matRim = makeMat('mat_bonsai_rim', 'secondary_trim', { color: '#C4A47C', roughness: 0.78, metalness: 0.02, microKind: 'stone' });
    const matSoil = makeMat('mat_bonsai_soil', 'stone_mineral', { color: '#4E3A2C', roughness: 0.92, metalness: 0.0, microKind: 'stone' });
    const matMoss = makeMat('mat_bonsai_moss', 'primary_surface', { color: pal.moss, roughness: 0.86, metalness: 0.02 });
    const matBark = makeMat('mat_bonsai_bark', 'wood_natural', { color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark' });
    const matFoliage = makeMat('mat_bonsai_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.68, metalness: 0.02 });
    const matFoliageHi = makeMat('mat_bonsai_foliage_hi', 'cloth_accent', { color: pal.foliageHi, roughness: 0.62, metalness: 0.02 });
    const matStone = makeMat('mat_bonsai_stone', 'stone_mineral', { color: '#7A828E', roughness: 0.89, metalness: 0.02, microKind: 'stone' });
    const matBrass = makeMat('mat_bonsai_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_bonsai_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const crestMat = makeCanvasDecal('mat_bonsai_pot_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.pot, primaryColor: '#E6C36A', accentColor: '#FFF6E5'
        });
    }, { width: 512, height: 512, roughness: 0.30, metalness: 0.18, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_pine;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bonsai_pot) matByName.mat_bonsai_pot.color.set(p.pot);
        if (matByName.mat_bonsai_foliage) matByName.mat_bonsai_foliage.color.set(p.foliage);
        if (matByName.mat_bonsai_foliage_hi) matByName.mat_bonsai_foliage_hi.color.set(p.foliageHi);
        if (matByName.mat_bonsai_moss) matByName.mat_bonsai_moss.color.set(p.moss);
        if (matByName.mat_bonsai_bark) matByName.mat_bonsai_bark.color.set(p.bark);
        if (matByName.mat_bonsai_lantern_glow) {
            matByName.mat_bonsai_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_bonsai_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_bonsai_lantern_glow, g, 1.55);
        }
    });

    // 1. Rosewood Kadan Display Stand
    const standTop = markNamedPart(makeMesh(
        'bonsai_stand_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standTopH, L.standD, 0.016 * S, 2, 2.4)),
        matStand
    ));
    standTop.position.set(0, L.standFootH + L.standTopH * 0.5 - 0.010 * S, 0);
    animGroup.add(standTop);

    const standApron = makeMesh(
        'bonsai_stand_apron',
        makeRoundedBox(L.standW - 0.07 * S, 0.026 * S, L.standD - 0.07 * S, 0.008 * S, 1, 2.5),
        matStand
    );
    standApron.position.set(0, L.standFootH - 0.010 * S, 0);
    animGroup.add(standApron);

    const standFootGeo = makeRoundedBox(0.068 * S, L.standFootH, 0.068 * S, 0.014 * S, 2, 2.35, 0.88);
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const fx = sx * (L.standW * 0.5 - 0.062 * S);
            const fz = sz * (L.standD * 0.5 - 0.062 * S);
            const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, standFootGeo, matStand);
            foot.position.set(fx, L.standFootH * 0.5, fz);
            animGroup.add(foot);

            const clasp = makeMesh(`stand_clasp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, claspGeo, matBrass);
            clasp.position.set(sx * (L.standW * 0.5 - 0.048 * S), L.standFootH + L.standTopH * 0.42 - 0.010 * S, sz * (L.standD * 0.5 + 0.003 * S));
            animGroup.add(clasp);
        }
    }
    standFootGeo.dispose();
    claspGeo.dispose();

    // 2. Glazed Tokoname Ceramic Pot + Recessed Rim + Medallion
    const potFootGeo = makeRoundedBox(0.062 * S, L.potFootH, 0.052 * S, 0.010 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pf = makeMesh(`pot_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, potFootGeo, matRim);
            pf.position.set(sx * (L.potW * 0.36), L.standTopY + L.potFootH * 0.5 - 0.004 * S, sz * (L.potD * 0.34));
            animGroup.add(pf);
        }
    }
    potFootGeo.dispose();

    const potBody = markNamedPart(makeMesh(
        'bonsai_ceramic_pot',
        makeRoundedBox(L.potW, L.potH, L.potD, 0.042 * S, 2, 2.35, 1.10),
        matPot
    ));
    potBody.position.set(0, L.potBaseY + L.potH * 0.5, 0);
    animGroup.add(potBody);

    const potRim = markNamedPart(makeMesh(
        'bonsai_pot_rim',
        makeRecessedPanel(L.potW + 0.048 * S, L.rimH, L.potD + 0.048 * S, 0.048 * S, L.rimH * 0.62, 0.012 * S, { upAxis: '+y' }),
        matPot
    ));
    potRim.position.set(0, L.potTopY + L.rimH * 0.32, 0);
    animGroup.add(potRim);

    const potBand = makeMesh(
        'bonsai_pot_collar',
        makeRoundedBox(L.potW + 0.016 * S, 0.018 * S, L.potD + 0.016 * S, 0.006 * S, 1, 2.4),
        matRim
    );
    potBand.position.set(0, L.potBaseY + 0.022 * S, 0);
    animGroup.add(potBand);

    mountSurfaceDecal('bonsai_pot_medallion', potBody, crestMat, [L.potH * 0.62, L.potH * 0.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 3. Akadama Soil Mound & Cushion Moss
    const soilMound = markNamedPart(makeMesh(
        'bonsai_soil_bed',
        makeSmoothBlob(0.24 * S, { wSeg: 14, hSeg: 10, amp: 0.05, scaleX: 1.02, scaleY: 0.24, scaleZ: 0.72, seed: 11 }),
        matSoil
    ));
    soilMound.position.set(0, L.soilY + 0.012 * S, 0);
    animGroup.add(soilMound);

    const mossL = makeMesh(
        'bonsai_moss_mound_l',
        makeSmoothBlob(0.115 * S, { wSeg: 12, hSeg: 8, amp: 0.09, scaleX: 1.18, scaleY: 0.34, scaleZ: 0.92, seed: 23 }),
        matMoss
    );
    mossL.position.set(-0.105 * S, L.soilY + 0.024 * S, 0.032 * S);
    animGroup.add(mossL);

    const mossBack = makeMesh(
        'bonsai_moss_mound_b',
        makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.22, scaleY: 0.32, scaleZ: 0.85, seed: 37 }),
        matMoss
    );
    mossBack.position.set(0.065 * S, L.soilY + 0.022 * S, -0.058 * S);
    animGroup.add(mossBack);

    // 4. Sweeping Moyogi S-Curve Trunk & 1.6x Nebari Root Flare
    const trunkPts = [
        [-0.045 * S, L.soilY - 0.018 * S, -0.010 * S],
        [-0.065 * S, L.soilY + L.trunkH * 0.16, 0.012 * S],
        [-0.125 * S, L.soilY + L.trunkH * 0.38, 0.028 * S],
        [-0.042 * S, L.soilY + L.trunkH * 0.62, -0.018 * S],
        [0.055 * S, L.soilY + L.trunkH * 0.82, 0.010 * S],
        [0.012 * S, L.soilY + L.trunkH, 0.018 * S]
    ];
    const trunkRadii = [
        L.rTrunkBase * 1.28,
        L.rTrunkBase * 0.96,
        L.rTrunkBase * 0.78,
        L.rTrunkBase * 0.62,
        L.rTrunkBase * 0.46,
        L.rTrunkTip
    ];
    const trunkMesh = markNamedPart(makeMesh(
        'bonsai_trunk_main',
        makeTaperedTube(trunkPts, trunkRadii, 18, 10, { capEnds: true }),
        matBark
    ));
    animGroup.add(trunkMesh);

    const rootSpecs = [
        { tag: 'fl', dx: -0.105 * S, dz: 0.062 * S },
        { tag: 'fr', dx: 0.075 * S, dz: 0.068 * S },
        { tag: 'bl', dx: -0.098 * S, dz: -0.072 * S },
        { tag: 'br', dx: 0.082 * S, dz: -0.056 * S }
    ];
    for (const r of rootSpecs) {
        const rootGeo = makeTaperedTube([
            [-0.048 * S, L.soilY + 0.048 * S, -0.004 * S],
            [-0.045 * S + r.dx * 0.55, L.soilY + 0.032 * S, r.dz * 0.55],
            [-0.045 * S + r.dx, L.soilY - 0.014 * S, r.dz]
        ], [0.028 * S, 0.020 * S, 0.010 * S], 8, 7, { capEnds: true });
        animGroup.add(makeMesh(`bonsai_root_${r.tag}`, rootGeo, matBark));
    }

    // 5. Artistic Branches & Plump Vinyl Cloud-Puff Canopy Pads
    const canopyGroup = makeGroup('bonsai_canopy_group');
    animGroup.add(canopyGroup);

    const padSpecs = [
        {
            name: 'apex',
            start: [0.022 * S, L.soilY + L.trunkH * 0.94, 0.015 * S],
            mid: [0.005 * S, L.soilY + L.trunkH + 0.045 * S, 0.016 * S],
            tip: [0.002 * S, L.soilY + L.trunkH + 0.072 * S, 0.015 * S],
            rPad: 0.145 * S, sx: 1.48, sy: 0.50, sz: 1.28, seed: 101
        },
        {
            name: 'low_left',
            start: [-0.118 * S, L.soilY + L.trunkH * 0.39, 0.024 * S],
            mid: [-0.215 * S, L.soilY + L.trunkH * 0.44, 0.052 * S],
            tip: [-0.295 * S, L.soilY + L.trunkH * 0.48, 0.068 * S],
            rPad: 0.132 * S, sx: 1.42, sy: 0.48, sz: 1.24, seed: 117
        },
        {
            name: 'mid_right',
            start: [-0.028 * S, L.soilY + L.trunkH * 0.64, -0.012 * S],
            mid: [0.115 * S, L.soilY + L.trunkH * 0.66, 0.032 * S],
            tip: [0.228 * S, L.soilY + L.trunkH * 0.69, 0.058 * S],
            rPad: 0.136 * S, sx: 1.44, sy: 0.48, sz: 1.22, seed: 131
        },
        {
            name: 'back_depth',
            start: [-0.045 * S, L.soilY + L.trunkH * 0.56, -0.014 * S],
            mid: [-0.030 * S, L.soilY + L.trunkH * 0.64, -0.125 * S],
            tip: [-0.018 * S, L.soilY + L.trunkH * 0.70, -0.205 * S],
            rPad: 0.122 * S, sx: 1.38, sy: 0.50, sz: 1.20, seed: 149
        },
        {
            name: 'upper_left',
            start: [0.028 * S, L.soilY + L.trunkH * 0.78, 0.004 * S],
            mid: [-0.095 * S, L.soilY + L.trunkH * 0.84, 0.022 * S],
            tip: [-0.185 * S, L.soilY + L.trunkH * 0.88, 0.035 * S],
            rPad: 0.115 * S, sx: 1.38, sy: 0.48, sz: 1.22, seed: 163
        },
        {
            name: 'front_accent',
            start: [-0.060 * S, L.soilY + L.trunkH * 0.48, 0.012 * S],
            mid: [0.035 * S, L.soilY + L.trunkH * 0.52, 0.112 * S],
            tip: [0.095 * S, L.soilY + L.trunkH * 0.56, 0.182 * S],
            rPad: 0.105 * S, sx: 1.32, sy: 0.46, sz: 1.18, seed: 179
        },
        {
            name: 'high_right',
            start: [0.042 * S, L.soilY + L.trunkH * 0.84, 0.010 * S],
            mid: [0.132 * S, L.soilY + L.trunkH * 0.88, -0.052 * S],
            tip: [0.195 * S, L.soilY + L.trunkH * 0.92, -0.095 * S],
            rPad: 0.108 * S, sx: 1.35, sy: 0.48, sz: 1.20, seed: 197
        }
    ].slice(0, canopyTiers);

    for (let i = 0; i < padSpecs.length; i++) {
        const p = padSpecs[i];
        const bGeo = makeTaperedTube(
            [p.start, p.mid, p.tip],
            [0.024 * S, 0.016 * S, 0.010 * S],
            10, 7, { capEnds: true }
        );
        animGroup.add(makeMesh(`bonsai_branch_${p.name}`, bGeo, matBark));

        const padGeo = makeSmoothBlob(p.rPad, {
            wSeg: 14, hSeg: 10, amp: 0.11, scaleX: p.sx, scaleY: p.sy, scaleZ: p.sz, seed: p.seed
        });
        const padMesh = markNamedPart(makeMesh(`bonsai_canopy_${p.name}`, padGeo, matFoliage));
        padMesh.position.set(p.tip[0], p.tip[1] + 0.018 * S, p.tip[2]);
        padMesh.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.25, (rand() - 0.5) * 0.08);
        canopyGroup.add(padMesh);

        const capGeo = makeSmoothBlob(p.rPad * 0.68, {
            wSeg: 12, hSeg: 8, amp: 0.10, scaleX: p.sx * 0.92, scaleY: p.sy * 0.85, scaleZ: p.sz * 0.92, seed: p.seed + 7
        });
        const capMesh = makeMesh(`bonsai_canopy_hi_${p.name}`, capGeo, matFoliageHi);
        capMesh.position.set(p.tip[0] + 0.012 * S, p.tip[1] + 0.044 * S, p.tip[2] + 0.008 * S);
        canopyGroup.add(capMesh);
    }

    // Subtle fallen petals / leaves resting on moss bed
    const petalGeo = makeRoundedBox(0.024 * S, 0.006 * S, 0.016 * S, 0.003 * S, 1, 2.2);
    for (const [pi, px, pz, pyaw] of [
        [1, -0.14 * S, 0.075 * S, 0.4],
        [2, -0.06 * S, 0.105 * S, -0.8],
        [3, 0.02 * S, -0.095 * S, 1.1],
        [4, -0.15 * S, -0.045 * S, 2.2]
    ]) {
        const pt = makeMesh(`bonsai_fallen_leaf_${pi}`, petalGeo, matFoliageHi);
        pt.position.set(px, L.soilY + 0.036 * S, pz);
        pt.rotation.y = pyaw;
        animGroup.add(pt);
    }
    petalGeo.dispose();

    // 6. Hero Asymmetric Accents: Miniature Stone Toro Lantern & Zen Boulder
    if (hasStoneLantern) {
        const lanX = Math.min(0.145 * S, L.innerHalfW - 0.065 * S);
        const lanZ = Math.min(0.055 * S, L.innerHalfD - 0.065 * S);
        const lanBaseY = L.soilY + 0.014 * S;

        const lanBase = markNamedPart(makeMesh(
            'bonsai_lantern_base',
            makeRoundedBox(0.088 * S, 0.026 * S, 0.088 * S, 0.007 * S, 1, 2.4),
            matStone
        ));
        lanBase.position.set(lanX, lanBaseY + 0.013 * S, lanZ);
        animGroup.add(lanBase);

        const postLathe = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.022 * S, 0.014 * S],
            [0.016 * S, 0.056 * S], [0.024 * S, 0.074 * S], [0, 0.074 * S]
        ], 10);
        const lanPost = makeMesh('bonsai_lantern_post', postLathe, matStone);
        lanPost.position.set(lanX, lanBaseY + 0.020 * S, lanZ);
        animGroup.add(lanPost);

        const boxY = lanBaseY + 0.092 * S;
        const lanTray = makeMesh(
            'bonsai_lantern_tray',
            makeRoundedBox(0.078 * S, 0.016 * S, 0.078 * S, 0.005 * S, 1, 2.4),
            matStone
        );
        lanTray.position.set(lanX, boxY, lanZ);
        animGroup.add(lanTray);

        const lanCore = markNamedPart(makeMesh(
            'bonsai_lantern_core',
            makeRoundedBox(0.044 * S, 0.046 * S, 0.044 * S, 0.008 * S, 1, 2.4),
            matGlow, false
        ));
        lanCore.position.set(lanX, boxY + 0.028 * S, lanZ);
        animGroup.add(lanCore);

        const pillarGeo = makeRoundedBox(0.012 * S, 0.052 * S, 0.012 * S, 0.003 * S, 1, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pl = makeMesh(`lantern_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matStone);
                pl.position.set(lanX + sx * 0.025 * S, boxY + 0.028 * S, lanZ + sz * 0.025 * S);
                animGroup.add(pl);
            }
        }
        pillarGeo.dispose();

        const roofY = boxY + 0.050 * S;
        const lanRoof = markNamedPart(makeMesh(
            'bonsai_lantern_roof',
            makeFlaredRoof(0.118 * S, 0.046 * S, 0.118 * S, 0.014 * S, 0.008 * S, { ridgeAxis: 'x' }),
            matStone
        ));
        lanRoof.position.set(lanX, roofY, lanZ);
        animGroup.add(lanRoof);

        const finialGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.018 * S, 0.010 * S],
            [0.010 * S, 0.024 * S], [0.003 * S, 0.032 * S], [0, 0.034 * S]
        ], 10);
        const lanFinial = makeMesh('bonsai_lantern_finial', finialGeo, matStone);
        lanFinial.position.set(lanX, roofY + 0.044 * S, lanZ);
        animGroup.add(lanFinial);

        const boulderGeo = makeFaceted(makeSmoothBlob(0.058 * S, {
            wSeg: 9, hSeg: 7, amp: 0.18, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.96, seed: 73
        }));
        const zenBoulder = markNamedPart(makeMesh('bonsai_zen_boulder', boulderGeo, matStone));
        zenBoulder.position.set(0.125 * S, L.soilY + 0.022 * S, -0.072 * S);
        zenBoulder.rotation.y = 0.65;
        animGroup.add(zenBoulder);

        const pebbleGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.25, scaleY: 0.55, scaleZ: 0.95, seed: 89 });
        const peb1 = makeMesh('bonsai_zen_pebble_1', pebbleGeo, matStone);
        peb1.position.set(0.062 * S, L.soilY + 0.020 * S, 0.088 * S);
        const peb2 = makeMesh('bonsai_zen_pebble_2', pebbleGeo, matStone);
        peb2.position.set(0.025 * S, L.soilY + 0.018 * S, 0.102 * S);
        peb2.scale.set(0.78, 0.85, 0.82);
        animGroup.add(peb1, peb2);
        pebbleGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.standTopY, L.standD * 0.5 + 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.apexY + 0.05 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([standTop, potBody], { name: 'col_bonsai_pot', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(canopyGroup, { name: 'col_bonsai_canopy', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}