// Asset: zen_bonsai_tree | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Informal-upright Moyogi bonsai in glazed Tokoname pot on optional rosewood stand with miniature stone toro lantern.
// Vinyl-chibi cloud-puff foliage pads, flared nebari roots, 512px wadang ceramic seal, and night lantern glow.

export const meta = {
    id: 'zen_bonsai_tree',
    name: 'Zen Bonsai Tree',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['decorative_nature', 'night_lantern', 'seasonal_foliage'],
    sceneTags: ['bonsai', 'tree', 'japan', 'zen', 'pot', 'garden', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'pine_jade', options: ['pine_jade', 'sakura_blossom', 'autumn_maple', 'winter_snow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 0.52, min: 0.38, max: 0.68, step: 0.05 },
        canopySpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.22, step: 0.06 },
        hasLanternAndStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Jade Pine Bonsai',
            values: { season: 'pine_jade', accentColor: '', trunkHeight: 0.52, canopySpread: 1.0, hasLanternAndStand: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mame Tabletop Pine',
            values: { season: 'pine_jade', accentColor: '', trunkHeight: 0.38, canopySpread: 0.80, hasLanternAndStand: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Imperial Autumn Maple',
            values: { season: 'autumn_maple', accentColor: '', trunkHeight: 0.68, canopySpread: 1.22, hasLanternAndStand: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Moonlit Sakura Lantern',
            values: { season: 'sakura_blossom', accentColor: '#FF9E2C', trunkHeight: 0.52, canopySpread: 1.06, hasLanternAndStand: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Snowy Minimalist Pine',
            values: { season: 'winter_snow', accentColor: '#FFD57E', trunkHeight: 0.62, canopySpread: 0.92, hasLanternAndStand: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['stone_toro_lantern', 'zen_bamboo_fountain', 'tatami_tea_table', 'koi_garden_pond'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, inferWorldTerrainRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['pine_jade', 'sakura_blossom', 'autumn_maple', 'winter_snow'], 'pine_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 0.38, 0.68, 0.52);
    const canopySpread = clamp(options.canopySpread, 0.80, 1.22, 1.0);
    const hasLanternAndStand = options.hasLanternAndStand !== undefined ? Boolean(options.hasLanternAndStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ season, accentColor, trunkHeight, canopySpread, hasLanternAndStand, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        season
    });

    const PALETTES = {
        pine_jade: {
            pot: '#2F4D63', rim: '#C8A36A', stand: '#4B2B1B', bark: '#6B4830',
            soil: '#5A4332', moss: '#4E8C44', leafMain: '#2E6F40', leafHi: '#56A846',
            bud: '#B5844A', glow: '#FF9E2C'
        },
        sakura_blossom: {
            pot: '#3B4254', rim: '#DFC5A4', stand: '#44261A', bark: '#5C3D31',
            soil: '#594235', moss: '#5C9650', leafMain: '#E88DA4', leafHi: '#FFD0DC',
            bud: '#FFF5F8', glow: '#FF9E2C'
        },
        autumn_maple: {
            pot: '#36524C', rim: '#D4A24C', stand: '#3E2216', bark: '#60412C',
            soil: '#573F2D', moss: '#64853C', leafMain: '#B8392E', leafHi: '#E87A32',
            bud: '#F4B844', glow: '#FFAE38'
        },
        winter_snow: {
            pot: '#28364A', rim: '#C5CED8', stand: '#37231A', bark: '#5B4639',
            soil: '#524943', moss: '#6B856E', leafMain: '#386350', leafHi: '#EEF5FB',
            bud: '#DCEAF7', glow: '#FFD57E'
        }
    };
    const pal = PALETTES[season] || PALETTES.pine_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const standH = hasLanternAndStand ? 0.088 * S : 0;
    const potFootH = 0.024 * S;
    const potBodyH = 0.125 * S;
    const potTopY = standH + potFootH + potBodyH;
    const tH = trunkHeight * S;

    const L = strictLayout({
        S,
        standW: 0.66 * S,
        standD: 0.48 * S,
        standH,
        standTopThick: 0.028 * S,
        potW: 0.54 * S,
        potD: 0.38 * S,
        potFootH,
        potBodyH,
        potRimH: 0.032 * S,
        potTopY,
        soilTopY: potTopY + 0.022 * S,
        trunkH: tH,
        spread: canopySpread,
        rTrunkBase: 0.046 * S,
        rTrunkMid: 0.031 * S,
        rTrunkTip: 0.014 * S,
        lanternX: 0.155 * S,
        lanternZ: 0.068 * S,
        apexX: 0.015 * S,
        apexY: potTopY + tH * 0.96,
        apexZ: -0.010 * S
    });

    const matPot = makeMat('mat_bonsai_pot', 'primary_surface', {
        color: pal.pot, roughness: 0.28, metalness: 0.08, aoMode: 'warm', surfaceFinish: 'glossy'
    });
    const matPotRim = makeMat('mat_bonsai_pot_rim', 'secondary_trim', {
        color: pal.rim, roughness: 0.42, metalness: 0.14, aoMode: 'warm'
    });
    const matStand = makeMat('mat_bonsai_stand', 'wood_natural', {
        color: pal.stand, roughness: 0.38, metalness: 0.04, microKind: 'wood', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_bonsai_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSoil = makeMat('mat_bonsai_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.01, microKind: 'stone'
    });
    const matMoss = makeMat('mat_bonsai_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.01, aoMode: 'warm'
    });
    const matRock = makeMat('mat_bonsai_rock', 'stone_mineral', {
        color: '#7A828E', roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matBark = makeMat('mat_bonsai_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
    });
    const matLeafMain = makeMat('mat_bonsai_foliage_main', 'primary_surface', {
        color: pal.leafMain, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
    });
    const matLeafHi = makeMat('mat_bonsai_foliage_hi', 'secondary_trim', {
        color: pal.leafHi, roughness: 0.64, metalness: 0.02, aoMode: 'warm'
    });
    const matBud = makeMat('mat_bonsai_blossom', 'secondary_trim', {
        color: pal.bud, roughness: 0.44, metalness: 0.04
    });
    const matGlow = makeMat('mat_bonsai_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.pine_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bonsai_pot) matByName.mat_bonsai_pot.color.set(p.pot);
        if (matByName.mat_bonsai_pot_rim) matByName.mat_bonsai_pot_rim.color.set(p.rim);
        if (matByName.mat_bonsai_stand) matByName.mat_bonsai_stand.color.set(p.stand);
        if (matByName.mat_bonsai_bark) matByName.mat_bonsai_bark.color.set(p.bark);
        if (matByName.mat_bonsai_soil) matByName.mat_bonsai_soil.color.set(p.soil);
        if (matByName.mat_bonsai_moss) matByName.mat_bonsai_moss.color.set(p.moss);
        if (matByName.mat_bonsai_foliage_main) matByName.mat_bonsai_foliage_main.color.set(p.leafMain);
        if (matByName.mat_bonsai_foliage_hi) matByName.mat_bonsai_foliage_hi.color.set(p.leafHi);
        if (matByName.mat_bonsai_blossom) matByName.mat_bonsai_blossom.color.set(p.bud);
        if (matByName.mat_bonsai_lantern_glow) {
            matByName.mat_bonsai_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_bonsai_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_bonsai_lantern_glow, g, 1.55);
        }
    });

    const potGroup = makeGroup('bonsai_pot_group');
    const foliageGroup = makeGroup('bonsai_foliage_group');
    animGroup.add(potGroup, foliageGroup);

    if (hasLanternAndStand) {
        const standTop = markNamedPart(makeMesh(
            'bonsai_stand_top',
            bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standTopThick, L.standD, 0.010 * S, 2, 2.4)),
            matStand
        ));
        standTop.position.set(0, L.standH - L.standTopThick * 0.5, 0);
        potGroup.add(standTop);

        const apronH = 0.022 * S;
        const standApron = makeMesh(
            'bonsai_stand_apron',
            makeRoundedBox(L.standW - 0.06 * S, apronH, L.standD - 0.06 * S, 0.006 * S, 2, 2.4),
            matStand
        );
        standApron.position.set(0, L.standH - L.standTopThick - apronH * 0.35, 0);
        potGroup.add(standApron);

        const legH = L.standH - L.standTopThick * 0.7;
        const legGeo = makeRoundedBox(0.052 * S, legH, 0.052 * S, 0.010 * S, 2, 2.4, 0.82);
        const capGeo = makeRoundedBox(0.058 * S, 0.014 * S, 0.058 * S, 0.004 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const lx = sx * (L.standW * 0.5 - 0.055 * S);
                const lz = sz * (L.standD * 0.5 - 0.055 * S);
                const leg = makeMesh(`stand_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, legGeo, matStand);
                leg.position.set(lx, legH * 0.5, lz);
                const cap = makeMesh(`stand_brass_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capGeo, matBrass);
                cap.position.set(lx, 0.007 * S, lz);
                potGroup.add(leg, cap);
            }
        }
        legGeo.dispose();
        capGeo.dispose();

        for (const sx of [-1, 1]) {
            const rx = sx * (L.standW * 0.5 - 0.055 * S);
            makeStrutBetween(
                `stand_stretcher_${sx > 0 ? 'l' : 'r'}`,
                [rx, 0.022 * S, -(L.standD * 0.5 - 0.055 * S)],
                [rx, 0.022 * S, L.standD * 0.5 - 0.055 * S],
                0.010 * S, matStand, { parent: potGroup, embed: 0.012 * S }
            );
        }
    }

    const potFootGeo = makeRoundedBox(0.068 * S, L.potFootH + 0.010 * S, 0.056 * S, 0.010 * S, 2, 2.4, 0.85);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pf = makeMesh(`pot_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, potFootGeo, matPot);
            pf.position.set(
                sx * (L.potW * 0.36),
                L.standH + L.potFootH * 0.5,
                sz * (L.potD * 0.34)
            );
            potGroup.add(pf);
        }
    }
    potFootGeo.dispose();

    const potBody = markNamedPart(makeMesh(
        'bonsai_pot_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.potW, L.potBodyH, L.potD, 0.022 * S, 2, 2.35, 1.10)),
        matPot
    ));
    potBody.position.set(0, L.standH + L.potFootH + L.potBodyH * 0.5 - 0.004 * S, 0);
    potGroup.add(potBody);

    const potRimW = L.potW * 1.10 + 0.028 * S;
    const potRimD = L.potD * 1.10 + 0.028 * S;
    const potRim = markNamedPart(makeMesh(
        'bonsai_pot_rim',
        makeRecessedPanel(potRimW, L.potRimH, potRimD, 0.036 * S, L.potRimH * 0.62, 0.008 * S, { upAxis: '+y' }),
        matPotRim
    ));
    potRim.position.set(0, L.potTopY - 0.006 * S, 0);
    potGroup.add(potRim);

    const sealMat = makeCanvasDecal('mat_bonsai_pot_seal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.pot, primaryColor: pal.rim, accentColor: '#D4A24C'
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.16, clipCircle: true });
    mountSurfaceDecal('pot_front_crest', potBody, sealMat, [0.072 * S, 0.072 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: potGroup
    });
    mountSurfaceDecal('pot_back_chop', potBody, sealMat, [0.052 * S, 0.052 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: potGroup
    });

    const soilMound = markNamedPart(makeMesh(
        'bonsai_soil_mound',
        makeSmoothBlob(0.18 * S, { wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.4, scaleX: 1.38, scaleY: 0.24, scaleZ: 0.94, seed: 11 }),
        matSoil
    ));
    soilMound.position.set(-0.01 * S, L.potTopY - 0.004 * S, 0);
    potGroup.add(soilMound);

    const mossDefs = [
        ['moss_pad_left', -0.11 * S, L.potTopY + 0.012 * S, 0.025 * S, 0.115 * S, 1.25, 0.32, 0.95, 21],
        ['moss_pad_right', 0.12 * S, L.potTopY + 0.010 * S, -0.02 * S, 0.105 * S, 1.18, 0.28, 0.92, 33],
        ['moss_pad_rear', -0.02 * S, L.potTopY + 0.014 * S, -0.08 * S, 0.095 * S, 1.30, 0.30, 0.80, 47]
    ];
    for (const [mName, mx, my, mz, rMoss, sx, sy, sz, mSeed] of mossDefs) {
        const moss = makeMesh(mName, makeSmoothBlob(rMoss, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: sx, scaleY: sy, scaleZ: sz, seed: mSeed }), matMoss);
        moss.position.set(mx, my, mz);
        potGroup.add(moss);
    }

    const rockHeroGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.056 * S, {
        wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.95, seed: 71
    })));
    const rockHero = markNamedPart(makeMesh('suiseki_rock_main', rockHeroGeo, matRock));
    rockHero.position.set(-0.155 * S, L.soilTopY + 0.012 * S, -0.045 * S);
    rockHero.rotation.set(0.08, 0.42, -0.06);
    potGroup.add(rockHero);

    const rockSubGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.036 * S, {
        wSeg: 7, hSeg: 5, amp: 0.16, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.90, seed: 83
    })));
    const rockSub = makeMesh('suiseki_rock_side', rockSubGeo, matRock);
    rockSub.position.set(-0.115 * S, L.soilTopY + 0.004 * S, 0.082 * S);
    rockSub.rotation.set(-0.06, -0.35, 0.08);
    potGroup.add(rockSub);

    const pebbleGeo = makeSmoothBlob(0.016 * S, { wSeg: 7, hSeg: 5, amp: 0.10, scaleX: 1.2, scaleY: 0.62, scaleZ: 0.95, seed: 95 });
    for (const [pi, px, pz] of [[1, 0.045 * S, 0.095 * S], [2, -0.055 * S, 0.105 * S], [3, 0.085 * S, -0.095 * S]]) {
        const peb = makeMesh(`river_pebble_${pi}`, pebbleGeo, matRock);
        peb.position.set(px, L.soilTopY - 0.002 * S, pz);
        peb.rotation.y = (rand() - 0.5) * Math.PI;
        potGroup.add(peb);
    }
    pebbleGeo.dispose();

    const trunkBaseY = L.potTopY - 0.016 * S;
    const trunkPts = [
        [-0.035 * S, trunkBaseY, 0.005 * S],
        [-0.015 * S, trunkBaseY + L.trunkH * 0.22, 0.022 * S],
        [0.068 * S, trunkBaseY + L.trunkH * 0.46, 0.014 * S],
        [-0.042 * S, trunkBaseY + L.trunkH * 0.74, -0.018 * S],
        [L.apexX, L.apexY, L.apexZ]
    ];
    const trunkRadii = [L.rTrunkBase, L.rTrunkBase * 0.80, L.rTrunkMid, L.rTrunkMid * 0.68, L.rTrunkTip];
    const trunkMesh = markNamedPart(makeMesh(
        'bonsai_trunk_main',
        makeTaperedTube(trunkPts, trunkRadii, 22, 10, { capEnds: true }),
        matBark
    ));
    foliageGroup.add(trunkMesh);

    const rootDefs = [
        ['nebari_root_fl', [-0.032 * S, trunkBaseY + 0.042 * S, 0.012 * S], [-0.085 * S, trunkBaseY + 0.028 * S, 0.055 * S], [-0.125 * S, trunkBaseY - 0.004 * S, 0.082 * S]],
        ['nebari_root_fr', [-0.028 * S, trunkBaseY + 0.040 * S, 0.014 * S], [0.025 * S, trunkBaseY + 0.026 * S, 0.058 * S], [0.065 * S, trunkBaseY - 0.004 * S, 0.088 * S]],
        ['nebari_root_bl', [-0.038 * S, trunkBaseY + 0.040 * S, -0.004 * S], [-0.095 * S, trunkBaseY + 0.026 * S, -0.045 * S], [-0.132 * S, trunkBaseY - 0.004 * S, -0.075 * S]],
        ['nebari_root_br', [-0.024 * S, trunkBaseY + 0.038 * S, -0.004 * S], [0.032 * S, trunkBaseY + 0.024 * S, -0.042 * S], [0.078 * S, trunkBaseY - 0.004 * S, -0.072 * S]]
    ];
    for (const [rName, p0, p1, p2] of rootDefs) {
        const rGeo = makeTaperedTube([p0, p1, p2], [0.024 * S, 0.015 * S, 0.007 * S], 10, 7, { capEnds: true });
        foliageGroup.add(makeMesh(rName, rGeo, matBark));
    }

    const sp = L.spread;
    const branchSpecs = [
        {
            name: 'bonsai_branch_lower_l',
            pts: [
                [0.010 * S, trunkBaseY + L.trunkH * 0.34, 0.018 * S],
                [-0.125 * S * sp, trunkBaseY + L.trunkH * 0.40, 0.042 * S * sp],
                [-0.245 * S * sp, trunkBaseY + L.trunkH * 0.45, 0.052 * S * sp]
            ],
            radii: [0.024 * S, 0.016 * S, 0.009 * S],
            padScale: [1.35, 0.44, 1.05],
            rPad: 0.115 * S * sp
        },
        {
            name: 'bonsai_branch_mid_r',
            pts: [
                [0.058 * S, trunkBaseY + L.trunkH * 0.50, 0.010 * S],
                [0.165 * S * sp, trunkBaseY + L.trunkH * 0.56, 0.018 * S * sp],
                [0.258 * S * sp, trunkBaseY + L.trunkH * 0.59, 0.012 * S * sp]
            ],
            radii: [0.022 * S, 0.014 * S, 0.008 * S],
            padScale: [1.32, 0.42, 1.02],
            rPad: 0.112 * S * sp
        },
        {
            name: 'bonsai_branch_rear',
            pts: [
                [0.012 * S, trunkBaseY + L.trunkH * 0.62, -0.008 * S],
                [0.035 * S * sp, trunkBaseY + L.trunkH * 0.69, -0.105 * S * sp],
                [0.042 * S * sp, trunkBaseY + L.trunkH * 0.72, -0.185 * S * sp]
            ],
            radii: [0.019 * S, 0.012 * S, 0.007 * S],
            padScale: [1.18, 0.44, 1.05],
            rPad: 0.098 * S * sp
        },
        {
            name: 'bonsai_branch_upper_l',
            pts: [
                [-0.036 * S, trunkBaseY + L.trunkH * 0.74, -0.015 * S],
                [-0.125 * S * sp, trunkBaseY + L.trunkH * 0.81, -0.022 * S * sp],
                [-0.195 * S * sp, trunkBaseY + L.trunkH * 0.84, -0.010 * S * sp]
            ],
            radii: [0.018 * S, 0.011 * S, 0.007 * S],
            padScale: [1.22, 0.44, 0.98],
            rPad: 0.096 * S * sp
        }
    ];

    const padCenters = [];
    for (let bi = 0; bi < branchSpecs.length; bi++) {
        const b = branchSpecs[bi];
        const bMesh = markNamedPart(makeMesh(b.name, makeTaperedTube(b.pts, b.radii, 12, 8, { capEnds: true }), matBark));
        foliageGroup.add(bMesh);

        const tip = b.pts[b.pts.length - 1];
        padCenters.push({ pos: tip, rPad: b.rPad, padScale: b.padScale, idx: bi + 1 });
    }

    const twig1 = makeMesh(
        'bonsai_twig_front',
        makeTaperedTube([
            [0.052 * S, trunkBaseY + L.trunkH * 0.52, 0.014 * S],
            [0.105 * S * sp, trunkBaseY + L.trunkH * 0.57, 0.072 * S * sp]
        ], [0.011 * S, 0.006 * S], 8, 6, { capEnds: true }),
        matBark
    );
    const twig2 = makeMesh(
        'bonsai_twig_left',
        makeTaperedTube([
            [-0.118 * S * sp, trunkBaseY + L.trunkH * 0.40, 0.040 * S * sp],
            [-0.165 * S * sp, trunkBaseY + L.trunkH * 0.44, -0.032 * S * sp]
        ], [0.011 * S, 0.006 * S], 8, 6, { capEnds: true }),
        matBark
    );
    foliageGroup.add(twig1, twig2);

    padCenters.push({
        pos: [L.apexX, L.apexY + 0.012 * S, L.apexZ],
        rPad: 0.125 * S * sp,
        padScale: [1.34, 0.48, 1.10],
        idx: 5
    });

    const budGeo = makeSmoothBlob(0.016 * S, { wSeg: 7, hSeg: 5, amp: 0.10, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.15, seed: 201 });
    for (const pad of padCenters) {
        const [px, py, pz] = pad.pos;
        const mainGeo = makeSmoothBlob(pad.rPad, {
            wSeg: 12, hSeg: 9, amp: 0.11, freq: 2.3,
            scaleX: pad.padScale[0], scaleY: pad.padScale[1], scaleZ: pad.padScale[2],
            seed: 100 + pad.idx * 17
        });
        const mainPad = markNamedPart(makeMesh(`canopy_pad_${pad.idx}`, mainGeo, matLeafMain));
        mainPad.position.set(px, py + pad.rPad * 0.16, pz);
        mainPad.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.08);
        foliageGroup.add(mainPad);

        const hiGeo = makeSmoothBlob(pad.rPad * 0.78, {
            wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.6,
            scaleX: pad.padScale[0] * 0.94, scaleY: pad.padScale[1] * 0.92, scaleZ: pad.padScale[2] * 0.94,
            seed: 150 + pad.idx * 19
        });
        const hiPad = makeMesh(`canopy_puff_hi_${pad.idx}`, hiGeo, matLeafHi);
        hiPad.position.set(px + (pad.idx % 2 === 0 ? 0.018 : -0.018) * S, py + pad.rPad * 0.34, pz + 0.010 * S);
        hiPad.rotation.set((rand() - 0.5) * 0.10, (rand() - 0.5) * 0.5, (rand() - 0.5) * 0.10);
        foliageGroup.add(hiPad);

        for (let bi = 0; bi < 2; bi++) {
            const ang = pad.idx * 1.9 + bi * 2.7;
            const bud = makeMesh(`canopy_bud_${pad.idx}_${bi + 1}`, budGeo, matBud);
            bud.position.set(
                px + Math.cos(ang) * pad.rPad * 0.62,
                py + pad.rPad * 0.44,
                pz + Math.sin(ang) * pad.rPad * 0.52
            );
            foliageGroup.add(bud);
        }
    }
    budGeo.dispose();

    if (hasLanternAndStand) {
        const lGroup = makeGroup('mini_toro_lantern');
        lGroup.position.set(L.lanternX, L.soilTopY - 0.008 * S, L.lanternZ);
        potGroup.add(lGroup);

        const lBase = makeMesh('toro_base', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.018 * S, 0.068 * S, 0.004 * S, 1, 2.5)), matRock);
        lBase.position.set(0, 0.009 * S, 0);
        lGroup.add(lBase);

        const postGeo = makeLatheProfile([
            [0, 0],
            [0.022 * S, 0],
            [0.014 * S, 0.012 * S],
            [0.012 * S, 0.056 * S],
            [0.024 * S, 0.068 * S],
            [0, 0.068 * S]
        ], 10);
        const lPost = makeMesh('toro_post', postGeo, matRock);
        lPost.position.set(0, 0.014 * S, 0);
        lGroup.add(lPost);

        const fireY = 0.082 * S;
        const fireH = 0.038 * S;
        const lCore = markNamedPart(makeMesh('toro_lantern_core', makeRoundedBox(0.034 * S, fireH, 0.034 * S, 0.004 * S, 1, 2.5), matGlow, false));
        lCore.position.set(0, fireY + fireH * 0.5, 0);
        lGroup.add(lCore);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `toro_mullion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [sx * 0.020 * S, fireY - 0.004 * S, sz * 0.020 * S],
                    [sx * 0.020 * S, fireY + fireH + 0.004 * S, sz * 0.020 * S],
                    0.0045 * S, matRock, { parent: lGroup, embed: 0.004 * S }
                );
            }
        }

        const roofGeo = makeLatheProfile([
            [0, 0],
            [0.050 * S, 0],
            [0.044 * S, 0.012 * S],
            [0.024 * S, 0.028 * S],
            [0.010 * S, 0.036 * S],
            [0, 0.038 * S]
        ], 8);
        const lRoof = markNamedPart(makeMesh('toro_pagoda_roof', roofGeo, matRock));
        lRoof.position.set(0, fireY + fireH - 0.003 * S, 0);
        lRoof.rotation.y = Math.PI * 0.125;
        lGroup.add(lRoof);

        const lFinial = makeMesh('toro_finial', makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 1.25 }), matRock);
        lFinial.position.set(0, fireY + fireH + 0.038 * S, 0);
        lGroup.add(lFinial);
    }

    addSocket('front_entry', animGroup, [0, 0, L.potD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.apexX, L.apexY + 0.08 * S, L.apexZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('pot_top_accent', animGroup, [L.lanternX, L.soilTopY + 0.01 * S, L.lanternZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(potGroup, { name: 'col_bonsai_pot', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(foliageGroup, { name: 'col_bonsai_canopy', type: 'box', parentNode: animGroup, layer: 'foliage' });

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