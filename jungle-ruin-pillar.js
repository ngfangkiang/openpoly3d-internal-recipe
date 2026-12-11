// Asset: jungle_ruin_pillar | Pack: mesoamerican_ruins | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'jungle_ruin_pillar',
    name: 'Jungle Ruin Pillar',
    pack: 'mesoamerican_ruins',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.8, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_pillar', 'night_runes', 'equippable_sockets'],
    sceneTags: ['ruin', 'pillar', 'jungle', 'mesoamerican', 'temple', 'column', 'moss', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_limestone', options: ['mossy_limestone', 'jade_sanctuary', 'obsidian_sun'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 3.6, min: 2.8, max: 4.4, step: 0.4 },
        ruinStyle: { type: 'select', group: 'structure', default: 'intact_capital', options: ['intact_capital', 'broken_spire'] },
        hasVinesAndBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mossy Temple Pillar', values: { colorway: 'mossy_limestone', accentColor: '', pillarHeight: 3.6, ruinStyle: 'intact_capital', hasVinesAndBrazier: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Shattered Relic Stub', values: { colorway: 'mossy_limestone', accentColor: '', pillarHeight: 2.8, ruinStyle: 'broken_spire', hasVinesAndBrazier: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Jade Monolith', values: { colorway: 'jade_sanctuary', accentColor: '', pillarHeight: 4.4, ruinStyle: 'intact_capital', hasVinesAndBrazier: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Glowing Obsidian Ruin', values: { colorway: 'obsidian_sun', accentColor: '#00E5FF', pillarHeight: 3.6, ruinStyle: 'broken_spire', hasVinesAndBrazier: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Weathered Sun Column', values: { colorway: 'jade_sanctuary', accentColor: '#FF9E2C', pillarHeight: 4.0, ruinStyle: 'intact_capital', hasVinesAndBrazier: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['jungle_stepped_altar', 'mesoamerican_serpent_statue', 'overgrown_temple_archway', 'ancient_jade_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeSmoothBlob, makeImplicitBlob, makeFaceted,
        bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeFoliageAlphaTexture, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_limestone', 'jade_sanctuary', 'obsidian_sun'], 'mossy_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 2.8, 4.4, 3.6);
    const ruinStyle = pick(options.ruinStyle, ['intact_capital', 'broken_spire'], 'intact_capital');
    const hasVinesAndBrazier = options.hasVinesAndBrazier !== undefined ? Boolean(options.hasVinesAndBrazier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pillarHeight, ruinStyle, hasVinesAndBrazier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_limestone: {
            stone: '#8D897D', basalt: '#5E5B52', moss: '#4C8F42', vine: '#5E4B32',
            gold: '#D4A24C', glow: '#00E5FF', ember: '#FF9E2C', glyphBg: '#6B675C'
        },
        jade_sanctuary: {
            stone: '#7E8D86', basalt: '#485A54', moss: '#3B8C5A', vine: '#544630',
            gold: '#D9AE56', glow: '#38F5B2', ember: '#FF9E2C', glyphBg: '#4E625B'
        },
        obsidian_sun: {
            stone: '#525761', basalt: '#323740', moss: '#3A7047', vine: '#4A3A28',
            gold: '#E0AC48', glow: '#FF9E2C', ember: '#FF5A2C', glyphBg: '#3A3F49'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.24 * S;
    const stepH = 0.22 * S;
    const collarH = 0.24 * S;
    const shaftBaseY = plinthH + stepH + collarH - 0.05 * S;
    const rawShaftH = Math.max(1.55 * S, (pillarHeight - 1.05) * S);
    const shaftH = ruinStyle === 'broken_spire' ? rawShaftH * 0.86 : rawShaftH;
    const shaftTopY = shaftBaseY + shaftH;
    const capTotalH = ruinStyle === 'intact_capital' ? 0.62 * S : 0.34 * S;

    const L = strictLayout({
        S,
        plinthW: 2.48 * S, plinthH, plinthD: 2.48 * S,
        stepW: 1.76 * S, stepH, stepD: 1.76 * S,
        collarW: 1.18 * S, collarH, collarD: 1.18 * S,
        shaftBaseY, shaftH, shaftTopY,
        shaftBotW: 0.92 * S, shaftMidW: 0.84 * S, shaftTopW: 0.78 * S,
        capTotalH,
        topSocketY: shaftTopY + capTotalH
    });

    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBasalt = makeMat('mat_ruin_basalt', 'secondary_trim', {
        color: pal.basalt, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle'
    });
    const matMoss = makeMat('mat_ruin_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.76, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.52
    });
    const matVine = makeMat('mat_ruin_vine', 'wood_natural', {
        color: pal.vine, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matGold = makeMat('mat_ruin_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRuneGlow = makeMat('mat_ruin_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matEmber = makeMat('mat_ruin_ember', 'emissive_core', {
        color: pal.ember, roughness: 0.18, metalness: 0.05,
        emissive: pal.ember, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: pal.ember, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.ember, nightEmissiveIntensity: 1.65
    });

    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, seed: 41, baseColor: '#2E6F40', tipColor: '#69B852'
    });
    const matFern = makeMat('mat_ruin_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35,
        side: THREE.DoubleSide, roughness: 0.72, metalness: 0.02, aoBottom: 0.48
    });

    const glyphDecalMat = makeCanvasDecal('mat_ruin_glyph_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.glyphBg, primaryColor: pal.gold, accentColor: glowHex
        });
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = Math.max(4, w * 0.022);
        ctx2d.strokeRect(w * 0.07, h * 0.07, w * 0.86, h * 0.86);
    }, {
        width: 512, height: 512, roughness: 0.46, metalness: 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.62, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_basalt) matByName.mat_ruin_basalt.color.set(p.basalt);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_vine) matByName.mat_ruin_vine.color.set(p.vine);
        if (matByName.mat_ruin_gold) matByName.mat_ruin_gold.color.set(p.gold);
        if (matByName.mat_ruin_rune_glow) {
            matByName.mat_ruin_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_ruin_rune_glow, g, 0.18);
            setNightEmissive(matByName.mat_ruin_rune_glow, g, 1.55);
        }
        if (matByName.mat_ruin_ember) {
            matByName.mat_ruin_ember.color.set(p.ember);
            setDayEmissive(matByName.mat_ruin_ember, p.ember, 0.25);
            setNightEmissive(matByName.mat_ruin_ember, p.ember, 1.65);
        }
        if (matByName.mat_ruin_glyph_decal) {
            setDayEmissive(matByName.mat_ruin_glyph_decal, g, 0.08);
            setNightEmissive(matByName.mat_ruin_glyph_decal, g, 0.62);
        }
    });

    const plinthGroup = makeGroup('pillar_plinth_group');
    animGroup.add(plinthGroup);

    const plinthBase = markNamedPart(makeMesh(
        'ruin_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.4, 0.96)),
        matStone
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    plinthGroup.add(plinthBase);

    const plinthStep = markNamedPart(makeMesh(
        'ruin_plinth_step',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.06 * S, 2, 2.45, 0.94)),
        matBasalt
    ));
    plinthStep.position.set(0, L.plinthH + L.stepH * 0.5 - 0.02 * S, 0);
    plinthGroup.add(plinthStep);

    const plinthCollar = markNamedPart(makeMesh(
        'ruin_plinth_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.05 * S, 2, 2.45, 0.90)),
        matStone
    ));
    plinthCollar.position.set(0, L.plinthH + L.stepH + L.collarH * 0.5 - 0.04 * S, 0);
    plinthGroup.add(plinthCollar);

    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.24 * S, 0.04 * S, 2, 2.5, 0.86));
    const bollardOff = L.stepW * 0.5 - 0.16 * S;
    for (const [bi, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const bol = makeMesh(`plinth_corner_quoin_${bi}`, bollardGeo, matStone);
        bol.position.set(sx * bollardOff, L.plinthH + L.stepH + 0.12 * S, sz * bollardOff);
        bol.rotation.set((rand() - 0.5) * 0.05, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.05);
        plinthGroup.add(bol);
    }
    bollardGeo.dispose();

    const shaftGroup = makeGroup('pillar_shaft_group');
    animGroup.add(shaftGroup);

    const drumH = L.shaftH / 3;
    const drumWidths = [L.shaftBotW, L.shaftMidW, L.shaftTopW];
    const drumMeshes = [];
    for (let i = 0; i < 3; i++) {
        const wCur = drumWidths[i];
        const yBot = L.shaftBaseY + i * drumH - 0.02 * S;
        const hCur = drumH + 0.04 * S;
        const drum = markNamedPart(makeMesh(
            `pillar_shaft_drum_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(wCur, hCur, wCur, 0.06 * S, 2, 2.45, 0.95)),
            matStone
        ));
        drum.position.set(0, yBot + hCur * 0.5, 0);
        if (i > 0) {
            drum.rotation.set((rand() - 0.5) * 0.025, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.025);
        }
        shaftGroup.add(drum);
        drumMeshes.push(drum);

        if (i < 2) {
            const bandW = (wCur + drumWidths[i + 1]) * 0.5 + 0.08 * S;
            const band = makeMesh(
                `pillar_mortar_band_${i + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(bandW, 0.10 * S, bandW, 0.025 * S, 2, 2.5)),
                matBasalt
            );
            band.position.set(0, L.shaftBaseY + (i + 1) * drumH, 0);
            shaftGroup.add(band);
        }
    }

    const midY = L.shaftBaseY + drumH * 1.5;
    const midFaceOff = L.shaftMidW * 0.5 + 0.03 * S;
    const panelGeo = makeRecessedPanel(0.54 * S, Math.min(0.86 * S, drumH * 0.78), 0.11 * S, 0.065 * S, 0.045 * S, 0.015 * S);
    const studGeo = makeRoundedBox(0.28 * S, 0.065 * S, 0.055 * S, 0.015 * S, 1, 2.5);
    const frontBackPanels = [];

    for (const [fi, fx, fz, ry] of [
        [1, 0, midFaceOff, 0],
        [2, 0, -midFaceOff, Math.PI],
        [3, midFaceOff, 0, Math.PI * 0.5],
        [4, -midFaceOff, 0, -Math.PI * 0.5]
    ]) {
        const panel = makeMesh(`pillar_carved_tablet_${fi}`, panelGeo, matBasalt);
        panel.position.set(fx, midY, fz);
        panel.rotation.y = ry;
        shaftGroup.add(panel);
        if (fi <= 2) frontBackPanels.push({ panel, face: fi === 1 ? '+z' : '-z', fi });

        const stud = makeMesh(`pillar_rune_inlay_${fi}`, studGeo, matRuneGlow, false);
        stud.position.set(
            fx + Math.sin(ry) * 0.025 * S,
            L.shaftBaseY + drumH,
            fz + Math.cos(ry) * 0.025 * S
        );
        stud.rotation.y = ry;
        shaftGroup.add(stud);
    }
    panelGeo.dispose();
    studGeo.dispose();

    animGroup.updateMatrixWorld(true);
    for (const item of frontBackPanels) {
        mountSurfaceDecal(
            `pillar_glyph_plaque_${item.fi}`,
            item.panel,
            glyphDecalMat,
            [0.36 * S, Math.min(0.62 * S, drumH * 0.56)],
            { face: item.face, insideRecess: true, surfaceOffset: 0.005 * S, parent: shaftGroup }
        );
    }

    if (ruinStyle === 'intact_capital') {
        const capLowerH = 0.20 * S;
        const capLower = markNamedPart(makeMesh(
            'pillar_capital_corbel',
            bakeConvexEdgeHighlight(makeRoundedBox(L.shaftTopW + 0.14 * S, capLowerH, L.shaftTopW + 0.14 * S, 0.05 * S, 2, 2.45, 1.14)),
            matBasalt
        ));
        capLower.position.set(0, L.shaftTopY + capLowerH * 0.5 - 0.02 * S, 0);
        shaftGroup.add(capLower);

        const capUpperH = 0.22 * S;
        const capUpperW = L.shaftTopW + 0.42 * S;
        const capUpper = markNamedPart(makeMesh(
            'pillar_capital_abacus',
            bakeConvexEdgeHighlight(makeRoundedBox(capUpperW, capUpperH, capUpperW, 0.055 * S, 2, 2.4, 1.04)),
            matStone
        ));
        capUpper.position.set(0, L.shaftTopY + capLowerH + capUpperH * 0.5 - 0.03 * S, 0);
        shaftGroup.add(capUpper);

        const lintelH = 0.24 * S;
        const lintel = markNamedPart(makeMesh(
            'pillar_broken_lintel',
            bakeConvexEdgeHighlight(makeRoundedBox(capUpperW * 1.18, lintelH, capUpperW * 0.72, 0.05 * S, 2, 2.45, 0.96)),
            matStone
        ));
        lintel.position.set(0.14 * S, L.shaftTopY + capLowerH + capUpperH + lintelH * 0.5 - 0.05 * S, -0.04 * S);
        lintel.rotation.set(0.02, 0.06, -0.035);
        shaftGroup.add(lintel);

        const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.03 * S, 1, 2.5));
        const bOff = capUpperW * 0.44;
        for (const [ki, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
            const boss = makeMesh(`capital_gold_boss_${ki}`, bossGeo, matGold);
            boss.position.set(sx * bOff, L.shaftTopY + capLowerH + capUpperH * 0.5 - 0.03 * S, sz * bOff);
            shaftGroup.add(boss);
        }
        bossGeo.dispose();

        const capMoss1 = makeMesh('capital_moss_cap_1', makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.48, scaleZ: 1.15, seed: 11 }), matMoss);
        capMoss1.position.set(-0.22 * S, L.shaftTopY + capLowerH + capUpperH + lintelH - 0.06 * S, 0.10 * S);
        const capMoss2 = makeMesh('capital_moss_cap_2', makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.15, scaleY: 0.52, scaleZ: 1.25, seed: 19 }), matMoss);
        capMoss2.position.set(0.36 * S, L.shaftTopY + capLowerH + capUpperH + 0.02 * S, -0.22 * S);
        shaftGroup.add(capMoss1, capMoss2);
    } else {
        const rawFracture = makeImplicitBlob([
            { op: 'add', pos: [0, 0.06 * S, 0], rx: L.shaftTopW * 0.48, ry: 0.24 * S, rz: L.shaftTopW * 0.48 },
            { op: 'add', pos: [-0.14 * S, 0.22 * S, -0.10 * S], rx: 0.24 * S, ry: 0.22 * S, rz: 0.24 * S },
            { op: 'sub', pos: [0.24 * S, 0.24 * S, 0.20 * S], r: 0.30 * S }
        ], { resolution: 14, blend: 0.06 * S, noiseAmp: 0.025 * S, seed: 37 });
        const fractureGeo = bakeConvexEdgeHighlight(makeFaceted(rawFracture, true));
        const fractureMesh = markNamedPart(makeMesh('pillar_fractured_crown', fractureGeo, matStone));
        fractureMesh.position.set(0, L.shaftTopY - 0.04 * S, 0);
        shaftGroup.add(fractureMesh);

        const rFallen = 0.28 * S;
        const fallenDrum = markNamedPart(makeMesh(
            'pillar_fallen_drum',
            bakeConvexEdgeHighlight(makeRoundedBox(rFallen * 2, 0.46 * S, rFallen * 2, 0.05 * S, 2, 2.45)),
            matStone
        ));
        fallenDrum.position.set(-0.76 * S, L.plinthH + rFallen - 0.03 * S, 0.68 * S);
        fallenDrum.rotation.set(Math.PI * 0.48, 0.52, 0.14);
        plinthGroup.add(fallenDrum);

        const rubbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.22, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.0, seed: 53 }), true));
        for (const [ri, rx, rz, rs] of [[1, -0.52 * S, 0.92 * S, 1.0], [2, -0.96 * S, 0.32 * S, 0.85], [3, 0.72 * S, -0.78 * S, 1.1]]) {
            const rub = makeMesh(`ruin_rubble_chunk_${ri}`, rubbleGeo, matBasalt);
            rub.position.set(rx, L.plinthH + 0.06 * S * rs, rz);
            rub.scale.setScalar(rs);
            rub.rotation.set(0.1 * ri, 0.8 * ri, -0.12 * ri);
            plinthGroup.add(rub);
        }
        rubbleGeo.dispose();
    }

    if (hasVinesAndBrazier) {
        const evalShaftOuterR = (y) => {
            const u = clamp((y - L.shaftBaseY) / Math.max(0.01, L.shaftH), 0, 1, 0);
            const wAtY = L.shaftBotW * (1 - u) + L.shaftTopW * u;
            return wAtY * 0.565;
        };

        const mainVineGeo = wrapRibbonOnSurface(
            evalShaftOuterR,
            L.shaftBaseY + 0.08 * S,
            L.shaftTopY - 0.12 * S,
            { turns: 1.6, samples: 40, thickness: 0.048 * S, width: 0.072 * S, embed: 0.012 * S, startDeg: 25, profile: 'round' }
        );
        const mainVine = markNamedPart(makeMesh('pillar_creeping_vine_main', mainVineGeo, matVine));
        shaftGroup.add(mainVine);

        const subVineGeo = wrapRibbonOnSurface(
            evalShaftOuterR,
            L.shaftBaseY + 0.04 * S,
            L.shaftBaseY + L.shaftH * 0.58,
            { turns: -0.95, samples: 24, thickness: 0.034 * S, width: 0.052 * S, embed: 0.010 * S, startDeg: 185, profile: 'round' }
        );
        const subVine = makeMesh('pillar_creeping_vine_sub', subVineGeo, matVine);
        shaftGroup.add(subVine);

        const mossSpecs = [
            [1, 0.42 * S, L.shaftBaseY + drumH + 0.04 * S, 0.40 * S, 0.19 * S, 1.2, 0.65, 1.1],
            [2, -0.44 * S, L.shaftBaseY + drumH * 2 + 0.03 * S, -0.36 * S, 0.18 * S, 1.15, 0.62, 1.2],
            [3, -0.82 * S, L.plinthH + 0.09 * S, -0.78 * S, 0.25 * S, 1.35, 0.55, 1.2],
            [4, 0.86 * S, L.plinthH + 0.08 * S, -0.56 * S, 0.21 * S, 1.2, 0.52, 1.3],
            [5, -0.42 * S, L.plinthH + L.stepH + 0.04 * S, 0.66 * S, 0.17 * S, 1.25, 0.58, 1.05]
        ];
        for (const [mi, mx, my, mz, mr, sx, sy, sz] of mossSpecs) {
            const moss = makeMesh(`ruin_moss_puff_${mi}`, makeSmoothBlob(mr, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 20 + mi * 7 }), matMoss);
            moss.position.set(mx, my, mz);
            animGroup.add(moss);
        }

        const fernPositions = [
            [1, -0.92 * S, L.plinthH - 0.01 * S, 0.84 * S, 0.42 * S, 0.36 * S, 0.4],
            [2, 0.90 * S, L.plinthH - 0.01 * S, -0.86 * S, 0.40 * S, 0.34 * S, 2.1],
            [3, -0.88 * S, L.plinthH - 0.01 * S, -0.88 * S, 0.36 * S, 0.30 * S, 3.8],
            [4, 0.34 * S, L.plinthH + L.stepH - 0.02 * S, -0.74 * S, 0.32 * S, 0.28 * S, 1.2]
        ];
        for (const [ci, cx, cy, cz, cw, ch, cry] of fernPositions) {
            const fern = makeGroundFoliageClump(`ruin_fern_clump_${ci}`, matFern, { blades: 6, width: cw, height: ch, tiltDeg: 32, shadow: true });
            fern.position.set(cx, cy, cz);
            fern.rotation.y = cry;
            animGroup.add(fern);
        }

        const brazierX = 0.78 * S;
        const brazierZ = 0.76 * S;
        const brazierBaseY = L.plinthH - 0.02 * S;
        const brazierPedH = 0.42 * S;
        const brazierPed = markNamedPart(makeMesh(
            'ruin_brazier_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, brazierPedH, 0.38 * S, 0.04 * S, 2, 2.45, 0.84)),
            matBasalt
        ));
        brazierPed.position.set(brazierX, brazierBaseY + brazierPedH * 0.5, brazierZ);
        plinthGroup.add(brazierPed);

        const bowlGeo = makeLatheProfile([
            [0, 0],
            [0.14 * S, 0.01 * S],
            [0.24 * S, 0.08 * S],
            [0.27 * S, 0.19 * S],
            [0.23 * S, 0.20 * S],
            [0.18 * S, 0.10 * S],
            [0, 0.09 * S]
        ], 14, null, 35);
        const brazierBowl = markNamedPart(makeMesh('ruin_brazier_bowl', bowlGeo, matGold));
        brazierBowl.position.set(brazierX, brazierBaseY + brazierPedH - 0.02 * S, brazierZ);
        plinthGroup.add(brazierBowl);

        const emberGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.05, scaleY: 0.58, scaleZ: 1.05, seed: 71 });
        const brazierEmber = makeMesh('ruin_brazier_embers', emberGeo, matEmber, false);
        brazierEmber.position.set(brazierX, brazierBaseY + brazierPedH + 0.11 * S, brazierZ);
        plinthGroup.add(brazierEmber);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.topSocketY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, midY, midFaceOff + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthGroup, { name: 'col_pillar_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaftGroup, { name: 'col_pillar_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}