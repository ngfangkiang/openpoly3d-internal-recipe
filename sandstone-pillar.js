// Asset: sandstone_pillar | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Sculpted desert sandstone temple column with stepped plinth, fluted drums, hieroglyph reliefs, and selectable capital/ruin/brazier crowns.

export const meta = {
    id: 'sandstone_pillar',
    name: 'Sandstone Pillar',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['architectural_column', 'night_glyphs', 'equippable_sockets'],
    sceneTags: ['pillar', 'column', 'sandstone', 'desert', 'ruin', 'ancient', 'arid_desert', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunlit_ochre', options: ['sunlit_ochre', 'red_canyon', 'obsidian_temple'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 3.6, min: 2.6, max: 4.8, step: 0.2 },
        pillarState: { type: 'select', group: 'structure', default: 'intact_capital', options: ['intact_capital', 'weathered_ruin', 'brazier_crown'] },
        hasCarvedRelics: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunlit Temple Pillar', values: { colorway: 'sunlit_ochre', accentColor: '', pillarHeight: 3.6, pillarState: 'intact_capital', hasCarvedRelics: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Broken Desert Stub', values: { colorway: 'sunlit_ochre', accentColor: '', pillarHeight: 2.6, pillarState: 'weathered_ruin', hasCarvedRelics: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Canyon Brazier', values: { colorway: 'red_canyon', accentColor: '', pillarHeight: 4.8, pillarState: 'brazier_crown', hasCarvedRelics: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Obsidian Night Beacon', values: { colorway: 'obsidian_temple', accentColor: '#00E5FF', pillarHeight: 3.8, pillarState: 'brazier_crown', hasCarvedRelics: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Red Canyon Ruin', values: { colorway: 'red_canyon', accentColor: '#FF9E2C', pillarHeight: 3.2, pillarState: 'weathered_ruin', hasCarvedRelics: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_sandstone_archway', 'arid_temple_brazier', 'sandstone_obelisk', 'desert_ruin_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeSmoothBlob, makeImplicitBlob, makeFaceted,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunlit_ochre', 'red_canyon', 'obsidian_temple'], 'sunlit_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 2.6, 4.8, 3.6);
    const pillarState = pick(options.pillarState, ['intact_capital', 'weathered_ruin', 'brazier_crown'], 'intact_capital');
    const hasCarvedRelics = options.hasCarvedRelics !== undefined ? Boolean(options.hasCarvedRelics) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pillarHeight, pillarState, hasCarvedRelics, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunlit_ochre: { stone: '#D8B179', trim: '#B38550', sand: '#E6C892', terra: '#C46841', bronze: '#C89646', glow: '#29D3C2' },
        red_canyon: { stone: '#C27452', trim: '#8F4E36', sand: '#D99B72', terra: '#A64D32', bronze: '#D4A24C', glow: '#FF9E2C' },
        obsidian_temple: { stone: '#6A6562', trim: '#474344', sand: '#A6957E', terra: '#8C5843', bronze: '#D6A64F', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.sunlit_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isRuin = pillarState === 'weathered_ruin';
    const isBrazier = pillarState === 'brazier_crown';
    const plinthH = 0.24 * S;
    const stepH = 0.20 * S;
    const pedH = 0.62 * S;
    const torusH = 0.24 * S;
    const baseTopY = plinthH + stepH + pedH + torusH - 0.06 * S;
    const crownH = isRuin ? 0.28 * S : (isBrazier ? 0.96 * S : 0.78 * S);
    const rawShaftH = Math.max(1.15 * S, pillarHeight * S - baseTopY - crownH);
    const shaftH = isRuin ? rawShaftH * 0.80 : rawShaftH;
    const shaftTopY = baseTopY + shaftH;
    const drumCount = pillarHeight >= 4.2 ? 4 : 3;

    const L = strictLayout({
        S,
        plinthW: 2.08 * S, plinthH, plinthD: 2.08 * S,
        stepW: 1.66 * S, stepH, stepD: 1.66 * S,
        pedW: 1.24 * S, pedH, pedD: 1.24 * S,
        torusH,
        baseTopY,
        shaftH,
        shaftTopY,
        drumCount,
        rShaftBot: 0.42 * S,
        rShaftTop: 0.34 * S,
        rShaftMid: 0.38 * S,
        capH: 0.44 * S,
        abacusW: 1.24 * S, abacusH: 0.18 * S,
        crownH,
        topSocketY: shaftTopY + crownH
    });

    const matStone = makeMat('mat_pillar_sandstone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        microKind: roleProfile.primaryMicroKind || 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_pillar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.03,
        microKind: 'stone', weathering: 'subtle'
    });
    const matSand = makeMat('mat_pillar_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.92, metalness: 0.01
    });
    const matTerra = makeMat('mat_pillar_terracotta', 'primary_surface', {
        color: pal.terra, roughness: 0.68, metalness: 0.04
    });
    const matScrub = makeMat('mat_pillar_scrub', 'primary_surface', {
        color: '#5D8C4A', roughness: 0.82, metalness: 0.02
    });
    const matBronze = makeMat('mat_pillar_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matGlow = makeMat('mat_pillar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunlit_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pillar_sandstone) matByName.mat_pillar_sandstone.color.set(p.stone);
        if (matByName.mat_pillar_trim) matByName.mat_pillar_trim.color.set(p.trim);
        if (matByName.mat_pillar_sand) matByName.mat_pillar_sand.color.set(p.sand);
        if (matByName.mat_pillar_terracotta) matByName.mat_pillar_terracotta.color.set(p.terra);
        if (matByName.mat_pillar_bronze) matByName.mat_pillar_bronze.color.set(p.bronze);
        if (matByName.mat_pillar_glow) {
            matByName.mat_pillar_glow.color.set(g);
            setDayEmissive(matByName.mat_pillar_glow, g, 0.25);
            setNightEmissive(matByName.mat_pillar_glow, g, 1.55);
        }
    });

    const plinthGroup = makeGroup('pillar_plinth_group');
    const shaftGroup = makeGroup('pillar_shaft_group');
    animGroup.add(plinthGroup, shaftGroup);

    const plinthBase = markNamedPart(makeMesh('pillar_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45, 0.94)), matStone));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    plinthGroup.add(plinthBase);

    const stepY0 = L.plinthH - 0.02 * S;
    const plinthStep = markNamedPart(makeMesh('pillar_plinth_step', bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.06 * S, 2, 2.5, 0.95)), matTrim));
    plinthStep.position.set(0, stepY0 + L.stepH * 0.5, 0);
    plinthGroup.add(plinthStep);

    const pedY0 = stepY0 + L.stepH - 0.02 * S;
    const pedestal = markNamedPart(makeMesh('pillar_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.05 * S, 2, 2.5, 0.92)), matStone));
    pedestal.position.set(0, pedY0 + L.pedH * 0.5, 0);
    plinthGroup.add(pedestal);

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.46 * S, 0.24 * S, 0.03 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const boss = makeMesh(`pedestal_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bossGeo, matTrim);
            boss.position.set(sx * 0.53 * S, pedY0 + 0.23 * S, sz * 0.53 * S);
            plinthGroup.add(boss);
        }
    }
    bossGeo.dispose();

    const frameZ = L.pedW * 0.5 + 0.02 * S;
    const frameY = pedY0 + L.pedH * 0.52;
    const frontFrame = markNamedPart(makeMesh('pillar_front_glyph_frame', makeRecessedPanel(0.68 * S, 0.42 * S, 0.10 * S, 0.06 * S, 0.045 * S, 0.012 * S, { face: '+z' }), matTrim));
    frontFrame.position.set(0, frameY, frameZ);
    const backFrame = markNamedPart(makeMesh('pillar_back_glyph_frame', makeRecessedPanel(0.68 * S, 0.42 * S, 0.10 * S, 0.06 * S, 0.045 * S, 0.012 * S, { face: '-z' }), matTrim));
    backFrame.position.set(0, frameY, -frameZ);
    plinthGroup.add(frontFrame, backFrame);

    const hieroMat = makeCanvasDecal('mat_pillar_hieroglyph', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', { bgColor: pal.trim, primaryColor: pal.sand, accentColor: glowHex });
    }, { width: 512, height: 512, roughness: 0.52, metalness: 0.12 });
    mountSurfaceDecal('pillar_front_hieroglyph', frontFrame, hieroMat, [0.50 * S, 0.28 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.0045 * S, parent: plinthGroup });

    const sunburstMat = makeCanvasDecal('mat_pillar_sunburst', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.trim, primaryColor: pal.bronze, accentColor: pal.sand });
    }, { width: 512, height: 512, roughness: 0.46, metalness: 0.18 });
    mountSurfaceDecal('pillar_back_sunburst', backFrame, sunburstMat, [0.50 * S, 0.28 * S], { face: '-z', insideRecess: true, surfaceOffset: 0.0045 * S, parent: plinthGroup });

    const torusY0 = pedY0 + L.pedH - 0.02 * S;
    const rSeg = lodSeg(16, 12);
    const torusProfile = [
        [0, 0], [0.54 * S, 0], [0.56 * S, 0.06 * S], [0.52 * S, 0.12 * S],
        [0.48 * S, 0.16 * S], [0.49 * S, 0.20 * S], [0.44 * S, L.torusH], [0, L.torusH]
    ];
    const baseTorus = markNamedPart(makeMesh('pillar_base_torus', makeLatheProfile(torusProfile, rSeg), matTrim));
    baseTorus.position.set(0, torusY0, 0);
    shaftGroup.add(baseTorus);

    const drumH = L.shaftH / L.drumCount;
    for (let i = 0; i < L.drumCount; i++) {
        const t0 = i / L.drumCount;
        const t1 = (i + 1) / L.drumCount;
        const r0 = L.rShaftBot + (L.rShaftTop - L.rShaftBot) * t0;
        const r1 = L.rShaftBot + (L.rShaftTop - L.rShaftBot) * t1;
        const rMid = (r0 + r1) * 0.5 + 0.012 * S;
        const bev = 0.022 * S;
        const drumProf = [
            [0, 0], [r0 - 0.014 * S, 0], [r0, bev],
            [rMid, drumH * 0.5],
            [r1, drumH - bev], [r1 - 0.014 * S, drumH], [0, drumH]
        ];
        const drumGeo = makeLatheProfile(drumProf, rSeg);
        const drum = markNamedPart(makeMesh(`pillar_shaft_drum_${i + 1}`, drumGeo, matStone));
        drum.position.set(0, L.baseTopY + i * drumH - 0.006 * S, 0);
        drum.rotation.y = (rand() - 0.5) * 0.08;
        shaftGroup.add(drum);
    }

    const fluteLen = L.shaftH - 0.12 * S;
    const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, fluteLen, 0.075 * S, 0.02 * S, 1, 2.4, 0.86));
    const fluteTilt = Math.atan2(L.rShaftBot - L.rShaftTop, L.shaftH);
    for (let f = 0; f < 8; f++) {
        const ang = (f / 8) * Math.PI * 2 + Math.PI / 8;
        const flute = makeMesh(`pillar_flute_rib_${f + 1}`, fluteGeo, matTrim);
        flute.position.set(Math.sin(ang) * (L.rShaftMid - 0.008 * S), L.baseTopY + L.shaftH * 0.5, Math.cos(ang) * (L.rShaftMid - 0.008 * S));
        flute.rotation.y = ang;
        flute.rotateX(-fluteTilt);
        shaftGroup.add(flute);
    }
    fluteGeo.dispose();

    const rivetGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.02 });
    const bandFracs = isRuin ? [0.28, 0.72] : [0.24, 0.76];
    for (const [bi, frac] of bandFracs.entries()) {
        const bandY = L.baseTopY + L.shaftH * frac;
        const rAtBand = L.rShaftBot + (L.rShaftTop - L.rShaftBot) * frac;
        const rBand = rAtBand + 0.042 * S;
        const bandH = 0.095 * S;
        const bandProf = [
            [0, 0], [rBand - 0.015 * S, 0], [rBand, bandH * 0.25],
            [rBand, bandH * 0.75], [rBand - 0.015 * S, bandH], [0, bandH]
        ];
        const band = markNamedPart(makeMesh(`pillar_bronze_band_${bi + 1}`, makeLatheProfile(bandProf, rSeg), matBronze));
        band.position.set(0, bandY - bandH * 0.5, 0);
        shaftGroup.add(band);

        for (let r = 0; r < 4; r++) {
            const ang = (r / 4) * Math.PI * 2;
            const rivet = makeMesh(`pillar_band_rivet_${bi + 1}_${r + 1}`, rivetGeo, matBronze);
            rivet.position.set(Math.sin(ang) * (rBand + 0.008 * S), bandY, Math.cos(ang) * (rBand + 0.008 * S));
            shaftGroup.add(rivet);
        }
    }
    rivetGeo.dispose();

    if (isRuin) {
        const ruinCapGeo = makeFaceted(makeImplicitBlob([
            { pos: [0, 0.08 * S, 0], rx: L.rShaftTop * 1.05, ry: 0.16 * S, rz: L.rShaftTop * 1.05 },
            { pos: [0.14 * S, 0.18 * S, 0.08 * S], rx: 0.20 * S, ry: 0.18 * S, rz: 0.19 * S },
            { pos: [-0.15 * S, 0.12 * S, -0.10 * S], rx: 0.18 * S, ry: 0.13 * S, rz: 0.17 * S },
            { op: 'sub', pos: [-0.18 * S, 0.26 * S, 0.16 * S], r: 0.19 * S }
        ], { resolution: 22, blend: 0.08 * S, noiseAmp: 0.025 * S, seed: 41 }));
        const ruinCap = markNamedPart(makeMesh('pillar_ruin_fracture_cap', ruinCapGeo, matStone));
        ruinCap.position.set(0, L.shaftTopY - 0.06 * S, 0);
        shaftGroup.add(ruinCap);

        const rubble1Geo = makeFaceted(makeRoundedBox(0.34 * S, 0.22 * S, 0.28 * S, 0.04 * S, 2, 2.3));
        const rubble1 = markNamedPart(makeMesh('pillar_fallen_block_1', rubble1Geo, matStone));
        rubble1.position.set(0.66 * S, L.plinthH + 0.09 * S, 0.62 * S);
        rubble1.rotation.set(0.14, 0.52, -0.18);
        const rubble2Geo = makeFaceted(makeRoundedBox(0.26 * S, 0.18 * S, 0.24 * S, 0.03 * S, 2, 2.3));
        const rubble2 = makeMesh('pillar_fallen_block_2', rubble2Geo, matTrim);
        rubble2.position.set(-0.68 * S, L.plinthH + 0.07 * S, -0.62 * S);
        rubble2.rotation.set(-0.12, -0.68, 0.15);
        plinthGroup.add(rubble1, rubble2);
    } else {
        const capY0 = L.shaftTopY - 0.02 * S;
        const capProf = [
            [0, 0], [L.rShaftTop + 0.05 * S, 0], [L.rShaftTop + 0.07 * S, 0.06 * S],
            [L.rShaftTop + 0.03 * S, 0.12 * S], [0.46 * S, 0.24 * S],
            [0.58 * S, 0.36 * S], [0.60 * S, L.capH], [0, L.capH]
        ];
        const capitalBell = markNamedPart(makeMesh('pillar_lotus_capital', makeLatheProfile(capProf, rSeg), matStone));
        capitalBell.position.set(0, capY0, 0);
        shaftGroup.add(capitalBell);

        const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.34 * S, 0.09 * S, 0.03 * S, 2, 2.4, 1.18));
        for (let p = 0; p < 8; p++) {
            const ang = (p / 8) * Math.PI * 2;
            const petal = makeMesh(`capital_lotus_petal_${p + 1}`, petalGeo, matTrim);
            petal.position.set(Math.sin(ang) * 0.45 * S, capY0 + 0.22 * S, Math.cos(ang) * 0.45 * S);
            petal.rotation.y = ang;
            petal.rotateX(0.42);
            shaftGroup.add(petal);
        }
        petalGeo.dispose();

        const abacusY0 = capY0 + L.capH - 0.02 * S;
        const abacus = markNamedPart(makeMesh('pillar_capital_abacus', bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW, L.abacusH, L.abacusW, 0.04 * S, 2, 2.5, 1.06)), matStone));
        abacus.position.set(0, abacusY0 + L.abacusH * 0.5, 0);
        shaftGroup.add(abacus);

        const abacusTopY = abacusY0 + L.abacusH;
        if (isBrazier) {
            const bowlY0 = abacusTopY + 0.06 * S;
            const bowlProf = [
                [0, 0], [0.22 * S, 0], [0.36 * S, 0.08 * S],
                [0.48 * S, 0.22 * S], [0.52 * S, 0.30 * S],
                [0.44 * S, 0.30 * S], [0.34 * S, 0.14 * S], [0, 0.12 * S]
            ];
            const brazierBowl = markNamedPart(makeMesh('pillar_brazier_bowl', makeLatheProfile(bowlProf, rSeg), matBronze));
            brazierBowl.position.set(0, bowlY0, 0);
            shaftGroup.add(brazierBowl);

            for (let s = 0; s < 4; s++) {
                const ang = (s / 4) * Math.PI * 2 + Math.PI / 4;
                makeStrutBetween(`brazier_strut_${s + 1}`,
                    [Math.sin(ang) * 0.48 * S, abacusTopY - 0.02 * S, Math.cos(ang) * 0.48 * S],
                    [Math.sin(ang) * 0.38 * S, bowlY0 + 0.18 * S, Math.cos(ang) * 0.38 * S],
                    0.036 * S, matBronze, { parent: shaftGroup, embed: 0.02 * S }
                );
            }

            const emberBed = markNamedPart(makeMesh('pillar_brazier_embers', makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.0, scaleY: 0.38, scaleZ: 1.0, seed: 11 }), matGlow, false));
            emberBed.position.set(0, bowlY0 + 0.20 * S, 0);
            const flameCore = makeMesh('pillar_brazier_flame', makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 0.85, scaleY: 1.65, scaleZ: 0.85, seed: 23 }), matGlow, false);
            flameCore.position.set(0, bowlY0 + 0.34 * S, 0);
            shaftGroup.add(emberBed, flameCore);
        } else {
            const finialBase = markNamedPart(makeMesh('pillar_finial_plinth', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.14 * S, 0.76 * S, 0.03 * S, 2, 2.5, 0.78)), matTrim));
            finialBase.position.set(0, abacusTopY + 0.05 * S, 0);
            const sunGem = makeMesh('pillar_finial_gem', makeFaceted(makeSmoothBlob(0.12 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85 })), matGlow, false);
            sunGem.position.set(0, abacusTopY + 0.20 * S, 0);
            shaftGroup.add(finialBase, sunGem);
        }
    }

    if (hasCarvedRelics) {
        const sconceY = L.baseTopY + L.shaftH * 0.56;
        const rAtSconce = L.rShaftBot + (L.rShaftTop - L.rShaftBot) * 0.56;
        makeStrutBetween('pillar_sconce_arm',
            [rAtSconce - 0.03 * S, sconceY, 0],
            [rAtSconce + 0.26 * S, sconceY + 0.08 * S, 0],
            0.026 * S, matBronze, { parent: shaftGroup, embed: 0.02 * S }
        );
        const sconceCup = markNamedPart(makeMesh('pillar_sconce_cup', makeLatheProfile([
            [0, 0], [0.06 * S, 0], [0.10 * S, 0.08 * S], [0.08 * S, 0.10 * S], [0, 0.08 * S]
        ], 12), matBronze));
        sconceCup.position.set(rAtSconce + 0.26 * S, sconceY + 0.04 * S, 0);
        const sconceGem = makeMesh('pillar_sconce_crystal', makeFaceted(makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85 })), matGlow, false);
        sconceGem.position.set(rAtSconce + 0.26 * S, sconceY + 0.16 * S, 0);
        shaftGroup.add(sconceCup, sconceGem);

        const urnX = -0.68 * S, urnZ = 0.66 * S, urnY = L.plinthH - 0.015 * S;
        const urnProf = [
            [0, 0], [0.10 * S, 0], [0.16 * S, 0.12 * S], [0.15 * S, 0.24 * S],
            [0.08 * S, 0.34 * S], [0.11 * S, 0.40 * S], [0.07 * S, 0.40 * S], [0, 0.34 * S]
        ];
        const desertUrn = markNamedPart(makeMesh('pillar_desert_urn', makeLatheProfile(urnProf, 14), matTerra));
        desertUrn.position.set(urnX, urnY, urnZ);
        desertUrn.rotation.z = 0.06;
        plinthGroup.add(desertUrn);

        for (const sgn of [-1, 1]) {
            const handleGeo = makeTaperedTube([
                [sgn * 0.12 * S, 0.24 * S, 0],
                [sgn * 0.19 * S, 0.30 * S, 0],
                [sgn * 0.10 * S, 0.36 * S, 0]
            ], 0.018 * S, 8, 6);
            const handle = makeMesh(`pillar_urn_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matTerra);
            handle.position.set(urnX, urnY, urnZ);
            plinthGroup.add(handle);
        }

        const sandDrift = markNamedPart(makeMesh('pillar_sand_drift', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.18, scaleY: 0.36, scaleZ: 1.12, seed: 7 }), matSand));
        sandDrift.position.set(0.62 * S, L.plinthH + 0.02 * S, -0.60 * S);
        const scrub1 = makeMesh('pillar_desert_scrub_1', makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85, seed: 13 }), matScrub);
        scrub1.position.set(0.64 * S, L.plinthH + 0.13 * S, -0.58 * S);
        scrub1.rotation.z = -0.18;
        const scrub2 = makeMesh('pillar_desert_scrub_2', makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 0.9, scaleY: 1.2, scaleZ: 0.9, seed: 19 }), matScrub);
        scrub2.position.set(0.54 * S, L.plinthH + 0.10 * S, -0.66 * S);
        scrub2.rotation.z = 0.24;
        plinthGroup.add(sandDrift, scrub1, scrub2);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.topSocketY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.baseTopY + L.shaftH * 0.55, L.rShaftMid + 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthGroup, { name: 'col_pillar_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaftGroup, { name: 'col_pillar_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}