// Asset: miniature_pine_bonsai | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'miniature_pine_bonsai',
    name: 'Miniature Pine Bonsai',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'tabletop', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['tabletop_decor', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['bonsai', 'pine', 'tree', 'zen', 'japanese', 'pot', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'celadon_pine', options: ['celadon_pine', 'indigo_imperial', 'terracotta_autumn'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopySpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        trunkSweep: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        hasLanternAndRocks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Celadon Zen Pine', values: { colorway: 'celadon_pine', accentColor: '', canopySpread: 1.0, trunkSweep: 1.0, hasLanternAndRocks: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Shohin Desk Bonsai', values: { colorway: 'celadon_pine', accentColor: '', canopySpread: 0.80, trunkSweep: 0.80, hasLanternAndRocks: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Imperial Windswept Pine', values: { colorway: 'indigo_imperial', accentColor: '', canopySpread: 1.25, trunkSweep: 1.25, hasLanternAndRocks: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Moonlit Lantern Pine', values: { colorway: 'indigo_imperial', accentColor: '#FF9E2C', canopySpread: 1.05, trunkSweep: 1.0, hasLanternAndRocks: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Autumn Terracotta Bare', values: { colorway: 'terracotta_autumn', accentColor: '#FF9E2C', canopySpread: 1.15, trunkSweep: 1.20, hasLanternAndRocks: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['japanese_stone_lantern', 'ceramic_tea_set', 'zen_sand_garden', 'shoji_room_divider'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeLatheProfile, makeSmoothBlob, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['celadon_pine', 'indigo_imperial', 'terracotta_autumn'], 'celadon_pine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopySpread = clamp(options.canopySpread, 0.80, 1.25, 1.0);
    const trunkSweep = clamp(options.trunkSweep, 0.75, 1.25, 1.0);
    const hasLanternAndRocks = options.hasLanternAndRocks !== undefined ? Boolean(options.hasLanternAndRocks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, canopySpread, trunkSweep, hasLanternAndRocks, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        celadon_pine: {
            pot: '#6B9080', potRim: '#557567', stand: '#4B2E1E',
            bark: '#6E4C35', jin: '#D8CCB8',
            foliageDeep: '#2A633C', foliageTip: '#4A8C56', moss: '#5C9642',
            soil: '#46382E', stone: '#7C848D', cone: '#7A4A28',
            copper: '#C8844A', glow: '#FF9E2C', motifPrimary: '#E8D5A8'
        },
        indigo_imperial: {
            pot: '#2E476B', potRim: '#223654', stand: '#3A2318',
            bark: '#634430', jin: '#DFD4C2',
            foliageDeep: '#24583D', foliageTip: '#3E825A', moss: '#528A42',
            soil: '#3E332B', stone: '#757D88', cone: '#734525',
            copper: '#D4A24C', glow: '#FFB84D', motifPrimary: '#E6C16C'
        },
        terracotta_autumn: {
            pot: '#A6543A', potRim: '#88412B', stand: '#543422',
            bark: '#6B4934', jin: '#DDD0BC',
            foliageDeep: '#35663A', foliageTip: '#6E9A46', moss: '#6B9944',
            soil: '#4B3A2E', stone: '#837E78', cone: '#864D28',
            copper: '#C9894E', glow: '#FF8C24', motifPrimary: '#F0DEC0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.celadon_pine;
    const glowHex = resolveHex(accentColor, pal.glow);

    const standTotalH = hasLanternAndRocks ? 0.044 * S : 0;
    const potFootH = 0.028 * S;
    const potH = 0.115 * S;
    const potW = 0.46 * S;
    const potD = 0.34 * S;
    const potRimW = 0.032 * S;
    const potRecessD = 0.068 * S;
    const potBaseY = standTotalH + potFootH - 0.006 * S;
    const soilTopY = potBaseY + potH - 0.012 * S;
    const trunkBaseX = -0.055 * S;
    const trunkBaseZ = -0.015 * S;
    const apexX = (0.045 * trunkSweep - 0.015) * S;
    const apexY = soilTopY + 0.42 * S;
    const apexZ = 0.012 * S;

    const L = strictLayout({
        S,
        standW: 0.54 * S,
        standD: 0.41 * S,
        standH: 0.024 * S,
        standFootH: 0.024 * S,
        standTotalH,
        potW,
        potH,
        potD,
        potRimW,
        potRecessD,
        potFootH,
        potBaseY,
        potInnerW: potW - potRimW * 2,
        potInnerD: potD - potRimW * 2,
        soilTopY,
        trunkBaseX,
        trunkBaseZ,
        rTrunkBase: 0.038 * S,
        rTrunkMid: 0.024 * S,
        rTrunkApex: 0.011 * S,
        trunkSweep,
        canopySpread,
        apexX,
        apexY,
        apexZ,
        hasLanternAndRocks: hasLanternAndRocks ? 1 : 0
    });

    const matPot = makeMat('mat_bonsai_pot', 'primary_surface', {
        color: pal.pot, roughness: 0.34, metalness: 0.06, clearcoat: 0.42, clearcoatRoughness: 0.22
    });
    const matPotRim = makeMat('mat_bonsai_pot_rim', 'secondary_trim', {
        color: pal.potRim, roughness: 0.38, metalness: 0.06, clearcoat: 0.32, clearcoatRoughness: 0.26
    });
    const matStand = makeMat('mat_bonsai_stand', 'wood_natural', {
        color: pal.stand, roughness: 0.48, metalness: 0.04, microKind: 'wood'
    });
    const matBark = makeMat('mat_bonsai_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark'
    });
    const matJin = makeMat('mat_bonsai_jin', 'wood_natural', {
        color: pal.jin, roughness: 0.84, metalness: 0.02, microKind: 'wood'
    });
    const matFoliageDeep = makeMat('mat_bonsai_foliage_deep', 'primary_surface', {
        color: pal.foliageDeep, roughness: 0.78, metalness: 0.02
    });
    const matFoliageTip = makeMat('mat_bonsai_foliage_tip', 'cloth_accent', {
        color: pal.foliageTip, roughness: 0.74, metalness: 0.02
    });
    const matMoss = makeMat('mat_bonsai_moss', 'organic_skin', {
        color: pal.moss, roughness: 0.90, metalness: 0.01
    });
    const matSoil = makeMat('mat_bonsai_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.01, microKind: 'stone'
    });
    const matStone = makeMat('mat_bonsai_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matCone = makeMat('mat_bonsai_cone', 'secondary_trim', {
        color: pal.cone, roughness: 0.72, metalness: 0.02
    });
    const matCopper = makeMat('mat_bonsai_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_bonsai_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.celadon_pine;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bonsai_pot) matByName.mat_bonsai_pot.color.set(p.pot);
        if (matByName.mat_bonsai_pot_rim) matByName.mat_bonsai_pot_rim.color.set(p.potRim);
        if (matByName.mat_bonsai_stand) matByName.mat_bonsai_stand.color.set(p.stand);
        if (matByName.mat_bonsai_bark) matByName.mat_bonsai_bark.color.set(p.bark);
        if (matByName.mat_bonsai_foliage_deep) matByName.mat_bonsai_foliage_deep.color.set(p.foliageDeep);
        if (matByName.mat_bonsai_foliage_tip) matByName.mat_bonsai_foliage_tip.color.set(p.foliageTip);
        if (matByName.mat_bonsai_moss) matByName.mat_bonsai_moss.color.set(p.moss);
        if (matByName.mat_bonsai_copper) matByName.mat_bonsai_copper.color.set(p.copper);
        if (matByName.mat_bonsai_lantern_glow) {
            matByName.mat_bonsai_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_bonsai_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_bonsai_lantern_glow, g, 1.55);
        }
    });

    const potGroup = makeGroup('bonsai_pot_assembly');
    const treeGroup = makeGroup('bonsai_tree_assembly');
    animGroup.add(potGroup, treeGroup);

    if (hasLanternAndRocks) {
        const standTop = markNamedPart(makeMesh(
            'bonsai_display_stand',
            bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standH, L.standD, 0.008 * S, 2, 2.35, 0.96)),
            matStand
        ));
        standTop.position.set(0, L.standFootH + L.standH * 0.5 - 0.004 * S, 0);
        potGroup.add(standTop);

        const standFootGeo = makeRoundedBox(0.058 * S, L.standFootH + 0.008 * S, 0.048 * S, 0.008 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const sf = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, standFootGeo, matStand);
                sf.position.set(sx * (L.standW * 0.39), (L.standFootH + 0.008 * S) * 0.5, sz * (L.standD * 0.37));
                potGroup.add(sf);
            }
        }
        standFootGeo.dispose();

        const rivetGeo = makeRoundedBox(0.016 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            for (const sx of [-1, 1]) {
                const rv = makeMesh(`stand_inlay_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matCopper);
                rv.position.set(sx * (L.standW * 0.34), L.standFootH + L.standH * 0.48 - 0.004 * S, sz * (L.standD * 0.5 + 0.002 * S));
                potGroup.add(rv);
            }
        }
        rivetGeo.dispose();
    }

    const potFootGeo = makeRoundedBox(0.064 * S, L.potFootH + 0.010 * S, 0.052 * S, 0.010 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pf = makeMesh(`pot_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, potFootGeo, matPotRim);
            pf.position.set(sx * (L.potW * 0.36), L.standTotalH + (L.potFootH + 0.010 * S) * 0.5 - 0.004 * S, sz * (L.potD * 0.34));
            potGroup.add(pf);
        }
    }
    potFootGeo.dispose();

    const potBody = markNamedPart(makeMesh(
        'bonsai_ceramic_pot',
        makeRecessedPanel(L.potW, L.potH, L.potD, L.potRimW, L.potRecessD, 0.014 * S, { upAxis: '+y' }),
        matPot
    ));
    potBody.position.set(0, L.potBaseY + L.potH * 0.5, 0);
    potGroup.add(potBody);

    const potBellyTrim = makeMesh(
        'bonsai_pot_base_band',
        bakeConvexEdgeHighlight(makeRoundedBox(L.potW + 0.014 * S, 0.020 * S, L.potD + 0.014 * S, 0.006 * S, 2, 2.4)),
        matPotRim
    );
    potBellyTrim.position.set(0, L.potBaseY + 0.016 * S, 0);
    potGroup.add(potBellyTrim);

    const potSealMat = makeCanvasDecal('mat_bonsai_pot_seal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.potRim, primaryColor: pal.motifPrimary, accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.14, clipCircle: true });
    mountSurfaceDecal('bonsai_seal_front', potBody, potSealMat, [0.068 * S, 0.068 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.004 * S], surfaceOffset: 0.0045 * S, parent: potGroup
    });
    mountSurfaceDecal('bonsai_seal_back', potBody, potSealMat, [0.068 * S, 0.068 * S], {
        face: '-z', shape: 'circle', offsetUV: [0, 0.004 * S], surfaceOffset: 0.0045 * S, parent: potGroup
    });

    const soilMound = markNamedPart(makeMesh(
        'bonsai_soil_mound',
        makeSmoothBlob(0.14 * S, { wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.2, scaleX: 1.46, scaleY: 0.34, scaleZ: 1.02, seed: 11 }),
        matSoil
    ));
    soilMound.position.set(-0.01 * S, L.soilTopY - 0.014 * S, 0);
    potGroup.add(soilMound);

    const mossSpecs = [
        [-0.085 * S, L.soilTopY + 0.012 * S, 0.020 * S, 0.082 * S, 1.25, 0.42, 1.05, 21],
        [0.045 * S, L.soilTopY + 0.008 * S, 0.032 * S, 0.072 * S, 1.30, 0.38, 0.96, 22],
        [-0.030 * S, L.soilTopY + 0.010 * S, -0.052 * S, 0.078 * S, 1.28, 0.38, 0.98, 23],
        [0.095 * S, L.soilTopY + 0.004 * S, -0.025 * S, 0.064 * S, 1.15, 0.34, 1.02, 24],
        [-0.125 * S, L.soilTopY + 0.005 * S, -0.020 * S, 0.056 * S, 1.10, 0.36, 0.92, 25]
    ];
    for (const [mi, [mx, my, mz, mr, sx, sy, sz, mseed]] of mossSpecs.entries()) {
        const mossMesh = makeMesh(
            `bonsai_moss_pad_${mi + 1}`,
            makeSmoothBlob(mr, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: mseed }),
            matMoss
        );
        mossMesh.position.set(mx, my, mz);
        mossMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        potGroup.add(mossMesh);
    }

    const trunkPts = [
        [L.trunkBaseX, L.soilTopY - 0.018 * S, L.trunkBaseZ],
        [L.trunkBaseX + 0.022 * trunkSweep * S, L.soilTopY + 0.055 * S, L.trunkBaseZ + 0.012 * S],
        [L.trunkBaseX + 0.092 * trunkSweep * S, L.soilTopY + 0.135 * S, L.trunkBaseZ + 0.018 * S],
        [L.trunkBaseX + 0.105 * trunkSweep * S, L.soilTopY + 0.215 * S, L.trunkBaseZ - 0.008 * S],
        [L.trunkBaseX + 0.048 * trunkSweep * S, L.soilTopY + 0.295 * S, L.trunkBaseZ - 0.016 * S],
        [L.trunkBaseX + 0.062 * trunkSweep * S, L.soilTopY + 0.365 * S, L.trunkBaseZ + 0.006 * S],
        [L.apexX, L.apexY, L.apexZ]
    ];
    const trunkRadii = [
        L.rTrunkBase * 1.25, L.rTrunkBase, L.rTrunkMid * 1.18,
        L.rTrunkMid * 0.98, L.rTrunkMid * 0.80, L.rTrunkApex * 1.35, L.rTrunkApex
    ];
    const trunkMesh = markNamedPart(makeMesh(
        'bonsai_gnarled_trunk',
        makeTaperedTube(trunkPts, trunkRadii, 22, 10),
        matBark
    ));
    treeGroup.add(trunkMesh);

    const nebariSpecs = [
        { ang: 0.35, reach: 0.095 * S, r0: 0.019 * S, r1: 0.006 * S },
        { ang: 1.55, reach: 0.088 * S, r0: 0.018 * S, r1: 0.005 * S },
        { ang: 2.75, reach: 0.082 * S, r0: 0.017 * S, r1: 0.005 * S },
        { ang: 4.05, reach: 0.092 * S, r0: 0.018 * S, r1: 0.006 * S },
        { ang: 5.35, reach: 0.085 * S, r0: 0.016 * S, r1: 0.005 * S }
    ];
    for (const [ri, spec] of nebariSpecs.entries()) {
        const dx = Math.cos(spec.ang), dz = Math.sin(spec.ang);
        const rootPts = [
            [L.trunkBaseX + dx * 0.010 * S, L.soilTopY + 0.032 * S, L.trunkBaseZ + dz * 0.010 * S],
            [L.trunkBaseX + dx * (spec.reach * 0.52), L.soilTopY + 0.016 * S, L.trunkBaseZ + dz * (spec.reach * 0.52)],
            [L.trunkBaseX + dx * spec.reach, L.soilTopY - 0.014 * S, L.trunkBaseZ + dz * spec.reach]
        ];
        const rootMesh = makeMesh(
            `bonsai_nebari_root_${ri + 1}`,
            makeTaperedTube(rootPts, [spec.r0, spec.r0 * 0.65, spec.r1], 10, 7),
            matBark
        );
        treeGroup.add(rootMesh);
    }

    const wirePts = [];
    for (let wi = 0; wi <= 16; wi++) {
        const u = wi / 16;
        const ang = u * Math.PI * 3.2;
        const wy = L.soilTopY + (0.045 + u * 0.145) * S;
        const cx = L.trunkBaseX + (0.022 + u * 0.078) * trunkSweep * S;
        const cz = L.trunkBaseZ + (0.012 + Math.sin(u * Math.PI) * 0.008) * S;
        const rWrap = (0.036 - u * 0.009) * S;
        wirePts.push([cx + Math.cos(ang) * rWrap, wy, cz + Math.sin(ang) * rWrap]);
    }
    const trainingWire = markNamedPart(makeMesh(
        'bonsai_training_wire',
        makeTaperedTube(wirePts, 0.0042 * S, 24, 6),
        matCopper
    ));
    treeGroup.add(trainingWire);

    const branchDefs = [
        {
            name: 'bonsai_branch_lower_r',
            pts: [
                [L.trunkBaseX + 0.088 * trunkSweep * S, L.soilTopY + 0.142 * S, L.trunkBaseZ + 0.014 * S],
                [L.trunkBaseX + (0.088 * trunkSweep + 0.085 * canopySpread) * S, L.soilTopY + 0.155 * S, L.trunkBaseZ + 0.042 * S],
                [L.trunkBaseX + (0.088 * trunkSweep + 0.175 * canopySpread) * S, L.soilTopY + 0.172 * S, L.trunkBaseZ + 0.052 * S]
            ],
            radii: [0.019 * S, 0.013 * S, 0.008 * S],
            padScale: [1.32, 0.56, 1.05], padR: 0.088 * canopySpread * S, seed: 31
        },
        {
            name: 'bonsai_branch_mid_l',
            pts: [
                [L.trunkBaseX + 0.095 * trunkSweep * S, L.soilTopY + 0.222 * S, L.trunkBaseZ - 0.004 * S],
                [L.trunkBaseX + (0.095 * trunkSweep - 0.095 * canopySpread) * S, L.soilTopY + 0.242 * S, L.trunkBaseZ + 0.026 * S],
                [L.trunkBaseX + (0.095 * trunkSweep - 0.185 * canopySpread) * S, L.soilTopY + 0.258 * S, L.trunkBaseZ + 0.034 * S]
            ],
            radii: [0.017 * S, 0.012 * S, 0.008 * S],
            padScale: [1.28, 0.54, 1.02], padR: 0.084 * canopySpread * S, seed: 32
        },
        {
            name: 'bonsai_branch_back',
            pts: [
                [L.trunkBaseX + 0.068 * trunkSweep * S, L.soilTopY + 0.272 * S, L.trunkBaseZ - 0.014 * S],
                [L.trunkBaseX + (0.068 * trunkSweep + 0.015) * S, L.soilTopY + 0.288 * S, L.trunkBaseZ - 0.085 * canopySpread * S],
                [L.trunkBaseX + (0.068 * trunkSweep + 0.032) * S, L.soilTopY + 0.302 * S, L.trunkBaseZ - 0.135 * canopySpread * S]
            ],
            radii: [0.015 * S, 0.011 * S, 0.007 * S],
            padScale: [1.18, 0.52, 1.05], padR: 0.078 * canopySpread * S, seed: 33
        },
        {
            name: 'bonsai_branch_upper_r',
            pts: [
                [L.trunkBaseX + 0.056 * trunkSweep * S, L.soilTopY + 0.338 * S, L.trunkBaseZ + 0.002 * S],
                [L.trunkBaseX + (0.056 * trunkSweep + 0.068 * canopySpread) * S, L.soilTopY + 0.352 * S, L.trunkBaseZ - 0.010 * S],
                [L.trunkBaseX + (0.056 * trunkSweep + 0.125 * canopySpread) * S, L.soilTopY + 0.365 * S, L.trunkBaseZ - 0.012 * S]
            ],
            radii: [0.014 * S, 0.010 * S, 0.006 * S],
            padScale: [1.15, 0.52, 0.96], padR: 0.074 * canopySpread * S, seed: 34
        }
    ];

    const coneProfile = [
        [0, -0.016 * S], [0.009 * S, -0.012 * S], [0.012 * S, -0.002 * S],
        [0.010 * S, 0.008 * S], [0.005 * S, 0.015 * S], [0, 0.018 * S]
    ];
    const coneGeo = makeLatheProfile(coneProfile, 8);

    for (const [bi, b] of branchDefs.entries()) {
        const bMesh = makeMesh(b.name, makeTaperedTube(b.pts, b.radii, 12, 7), matBark);
        treeGroup.add(bMesh);

        const tip = b.pts[b.pts.length - 1];
        const padBase = markNamedPart(makeMesh(
            `bonsai_canopy_pad_${bi + 1}`,
            makeSmoothBlob(b.padR, {
                wSeg: 12, hSeg: 9, amp: 0.11, freq: 2.8,
                scaleX: b.padScale[0], scaleY: b.padScale[1], scaleZ: b.padScale[2], seed: b.seed
            }),
            matFoliageDeep
        ));
        padBase.position.set(tip[0], tip[1] + b.padR * 0.28, tip[2]);
        treeGroup.add(padBase);

        const padCrown = makeMesh(
            `bonsai_canopy_tuft_${bi + 1}`,
            makeSmoothBlob(b.padR * 0.72, {
                wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.1,
                scaleX: b.padScale[0] * 0.92, scaleY: b.padScale[1] * 0.92, scaleZ: b.padScale[2] * 0.90, seed: b.seed + 50
            }),
            matFoliageTip
        );
        padCrown.position.set(tip[0] + (bi % 2 === 0 ? 0.014 : -0.014) * S, tip[1] + b.padR * 0.56, tip[2] + 0.008 * S);
        treeGroup.add(padCrown);

        const cone = makeMesh(`bonsai_pine_cone_${bi + 1}`, coneGeo, matCone);
        cone.position.set(tip[0] - 0.018 * S, tip[1] - 0.008 * S, tip[2] + 0.022 * S);
        cone.rotation.set(0.32, bi * 1.4, -0.22);
        treeGroup.add(cone);
    }

    const rApexPad = 0.095 * canopySpread * S;
    const apexPad = markNamedPart(makeMesh(
        'bonsai_canopy_apex',
        makeSmoothBlob(rApexPad, {
            wSeg: 14, hSeg: 10, amp: 0.11, freq: 2.7, scaleX: 1.34, scaleY: 0.58, scaleZ: 1.08, seed: 41
        }),
        matFoliageDeep
    ));
    apexPad.position.set(L.apexX, L.apexY + rApexPad * 0.24, L.apexZ);
    treeGroup.add(apexPad);

    const apexTuftL = makeMesh(
        'bonsai_apex_tuft_l',
        makeSmoothBlob(rApexPad * 0.68, {
            wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.0, scaleX: 1.12, scaleY: 0.56, scaleZ: 0.98, seed: 42
        }),
        matFoliageTip
    );
    apexTuftL.position.set(L.apexX - 0.036 * canopySpread * S, L.apexY + rApexPad * 0.54, L.apexZ + 0.012 * S);
    const apexTuftR = makeMesh(
        'bonsai_apex_tuft_r',
        makeSmoothBlob(rApexPad * 0.60, {
            wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.06, scaleY: 0.54, scaleZ: 0.96, seed: 43
        }),
        matFoliageTip
    );
    apexTuftR.position.set(L.apexX + 0.044 * canopySpread * S, L.apexY + rApexPad * 0.48, L.apexZ - 0.014 * S);
    treeGroup.add(apexTuftL, apexTuftR);

    const jinPts = [
        [L.trunkBaseX + 0.054 * trunkSweep * S, L.soilTopY + 0.285 * S, L.trunkBaseZ + 0.002 * S],
        [L.trunkBaseX + (0.054 * trunkSweep - 0.052) * S, L.soilTopY + 0.305 * S, L.trunkBaseZ + 0.036 * S],
        [L.trunkBaseX + (0.054 * trunkSweep - 0.082) * S, L.soilTopY + 0.332 * S, L.trunkBaseZ + 0.048 * S]
    ];
    const jinSpur = markNamedPart(makeMesh(
        'bonsai_deadwood_jin',
        makeTaperedTube(jinPts, [0.012 * S, 0.007 * S, 0.0022 * S], 10, 6),
        matJin
    ));
    treeGroup.add(jinSpur);
    coneGeo.dispose();

    if (hasLanternAndRocks) {
        const lanX = Math.min(L.potInnerW * 0.5 - 0.055 * S, 0.115 * S);
        const lanZ = Math.min(L.potInnerD * 0.5 - 0.055 * S, 0.045 * S);
        const lanBaseY = L.soilTopY - 0.008 * S;

        const lanPedestal = markNamedPart(makeMesh(
            'bonsai_stone_lantern_base',
            makeLatheProfile([
                [0, 0], [0.032 * S, 0], [0.030 * S, 0.014 * S],
                [0.015 * S, 0.022 * S], [0.013 * S, 0.054 * S],
                [0.028 * S, 0.062 * S], [0.030 * S, 0.072 * S], [0, 0.072 * S]
            ], 8),
            matStone
        ));
        lanPedestal.position.set(lanX, lanBaseY, lanZ);
        potGroup.add(lanPedestal);

        const fireboxY = lanBaseY + 0.072 * S;
        const fireboxH = 0.034 * S;
        const lanCore = markNamedPart(makeMesh(
            'bonsai_lantern_firebox',
            makeRoundedBox(0.030 * S, fireboxH, 0.030 * S, 0.005 * S, 1, 2.5),
            matGlow, false
        ));
        lanCore.position.set(lanX, fireboxY + fireboxH * 0.5, lanZ);
        potGroup.add(lanCore);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `lantern_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [lanX + sx * 0.019 * S, fireboxY - 0.004 * S, lanZ + sz * 0.019 * S],
                    [lanX + sx * 0.019 * S, fireboxY + fireboxH + 0.004 * S, lanZ + sz * 0.019 * S],
                    0.0042 * S, matStone, { parent: potGroup, embed: 0.004 * S }
                );
            }
        }

        const lanRoof = markNamedPart(makeMesh(
            'bonsai_stone_lantern_roof',
            makeLatheProfile([
                [0, 0], [0.048 * S, 0], [0.052 * S, 0.008 * S],
                [0.032 * S, 0.022 * S], [0.014 * S, 0.032 * S],
                [0.011 * S, 0.040 * S], [0.006 * S, 0.048 * S], [0, 0.052 * S]
            ], 8),
            matStone
        ));
        lanRoof.position.set(lanX, fireboxY + fireboxH - 0.003 * S, lanZ);
        potGroup.add(lanRoof);

        const rockSpecs = [
            { x: -0.135 * S, z: 0.055 * S, r: 0.036 * S, sx: 1.25, sy: 0.72, sz: 0.92, seed: 61 },
            { x: 0.032 * S, z: -0.072 * S, r: 0.032 * S, sx: 1.18, sy: 0.68, sz: 0.95, seed: 62 },
            { x: 0.058 * S, z: 0.078 * S, r: 0.022 * S, sx: 1.22, sy: 0.58, sz: 0.88, seed: 63 }
        ];
        for (const [ki, rk] of rockSpecs.entries()) {
            const clampedX = clamp(rk.x, -(L.potInnerW * 0.5 - rk.r * rk.sx), L.potInnerW * 0.5 - rk.r * rk.sx, rk.x);
            const clampedZ = clamp(rk.z, -(L.potInnerD * 0.5 - rk.r * rk.sz), L.potInnerD * 0.5 - rk.r * rk.sz, rk.z);
            const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rk.r, {
                wSeg: 7, hSeg: 6, amp: 0.16, freq: 2.2, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: rk.seed
            })));
            const rockMesh = makeMesh(`bonsai_zen_rock_${ki + 1}`, rockGeo, matStone);
            rockMesh.position.set(clampedX, L.soilTopY + rk.r * rk.sy * 0.25, clampedZ);
            rockMesh.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);
            potGroup.add(rockMesh);
        }
    }

    addSocket('front_entry', animGroup, [0, 0, L.potD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.apexX, L.apexY + rApexPad * 0.82, L.apexZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(potGroup, { name: 'col_bonsai_pot', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(treeGroup, { name: 'col_bonsai_canopy', type: 'box', parentNode: animGroup, layer: 'foliage' });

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