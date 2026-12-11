// Asset: modular_ruined_pillar | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.000m Grid-Locked Seamless Ruined Pillar

export const meta = {
    id: 'modular_ruined_pillar',
    name: 'Modular Ruined Pillar',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'ruined_cover'],
    sceneTags: ['dungeon', 'ruin', 'pillar', 'column', 'modular', 'ancient', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'mossy_limestone', 'sandstone_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.4, step: 0.2 },
        ruinState: { type: 'select', group: 'structure', default: 'shattered', options: ['shattered', 'cracked', 'intact_capital'] },
        hasOvergrowth: { type: 'boolean', group: 'structure', default: true },
        hasRuneBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Shattered Crypt Pillar',
            values: { colorway: 'crypt_slate', accentColor: '', pillarHeight: 2.8, ruinState: 'shattered', hasOvergrowth: true, hasRuneBrazier: true, nightMode: false }
        },
        compact_min: {
            label: 'Bare Stub Column',
            values: { colorway: 'crypt_slate', accentColor: '', pillarHeight: 2.2, ruinState: 'shattered', hasOvergrowth: false, hasRuneBrazier: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Sandstone Capital',
            values: { colorway: 'sandstone_ruin', accentColor: '', pillarHeight: 3.4, ruinState: 'intact_capital', hasOvergrowth: true, hasRuneBrazier: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Arcane Ruin',
            values: { colorway: 'crypt_slate', accentColor: '#00E5FF', pillarHeight: 2.8, ruinState: 'cracked', hasOvergrowth: true, hasRuneBrazier: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Overgrown Cracked Pillar',
            values: { colorway: 'mossy_limestone', accentColor: '#FF9E2C', pillarHeight: 3.0, ruinState: 'cracked', hasOvergrowth: true, hasRuneBrazier: false, nightMode: false }
        }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'modular_crypt_floor_tile', 'stylized_treasure_chest', 'ancient_stone_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'mossy_limestone', 'sandstone_ruin'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 2.2, 3.4, 2.8);
    const ruinState = pick(options.ruinState, ['shattered', 'cracked', 'intact_capital'], 'shattered');
    const hasOvergrowth = options.hasOvergrowth !== undefined ? Boolean(options.hasOvergrowth) : true;
    const hasRuneBrazier = options.hasRuneBrazier !== undefined ? Boolean(options.hasRuneBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pillarHeight, ruinState, hasOvergrowth, hasRuneBrazier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#6E7785', trim: '#4E5663', rubble: '#5C6470', moss: '#3E7A4B', vine: '#4F5D3A', iron: '#343A44', ember: '#FF9E2C' },
        mossy_limestone: { stone: '#8B9084', trim: '#636A5F', rubble: '#747A6E', moss: '#4C8F4A', vine: '#475933', iron: '#383E42', ember: '#00E5FF' },
        sandstone_ruin: { stone: '#C6AA7E', trim: '#947A56', rubble: '#AE9168', moss: '#5B7C44', vine: '#625236', iron: '#3D3B38', ember: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const emberHex = resolveHex(accentColor, pal.ember);

    const sm = clamp(roleProfile.smoothness, 2.15, 2.65, 2.45);
    const L = strictLayout({
        wallW: 2.0,
        pillarH: pillarHeight,
        curbH: 0.24,
        curbD: 0.96,
        pedW: 0.84,
        pedH: 0.28,
        moldingH: 0.20,
        rShaft: 0.275,
        capH: 0.42,
        drumCount: ruinState === 'shattered' ? 3 : 4
    });

    const pedBaseY = L.curbH - 0.015;
    const pedTopY = pedBaseY + L.pedH;
    const shaftBaseY = pedTopY + L.moldingH - 0.025;
    const shaftTargetTopY = ruinState === 'shattered'
        ? L.pillarH * 0.78
        : (ruinState === 'cracked' ? L.pillarH - 0.28 : L.pillarH - L.capH);
    const shaftH = Math.max(0.95, shaftTargetTopY - shaftBaseY);

    const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.pillarH], weathering: roleProfile.weatheringPreset,
        microTexture: true, microKind: roleProfile.primaryMicroKind || 'stone'
    });
    const matTrim = makeMat('mat_pillar_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.85, metalness: 0.04,
        aoYRange: [0, L.pillarH], weathering: roleProfile.weatheringPreset,
        microTexture: true, microKind: 'stone'
    });
    const matRubble = makeMat('mat_pillar_rubble', 'stone_mineral', {
        color: pal.rubble, roughness: 0.90, metalness: 0.02,
        aoYRange: [0, L.pillarH], microTexture: true, microKind: 'stone'
    });
    const matMoss = makeMat('mat_pillar_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.80, metalness: 0.02,
        aoYRange: [0, L.pillarH], microTexture: true, microKind: 'bark'
    });
    const matVine = makeMat('mat_pillar_vine', 'wood_natural', {
        color: pal.vine, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'bark'
    });
    const matIron = makeMat('mat_pillar_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matEmber = makeMat('mat_pillar_ember', 'emissive_core', {
        color: emberHex, roughness: 0.12, metalness: 0.08,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.6 : 0.32,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.32,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_pillar_glyph_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(28, 32, 38, 0.72)';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = emberHex;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 34);
        ctx.lineTo(w * 0.62, h * 0.5);
        ctx.lineTo(w * 0.5, h - 34);
        ctx.lineTo(w * 0.38, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.14, 0, Math.PI * 2);
        ctx.stroke();
        for (const sx of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + sx * w * 0.18, h * 0.5);
            ctx.lineTo(w * 0.5 + sx * w * 0.34, h * 0.5);
            ctx.moveTo(w * 0.5 + sx * w * 0.26, h * 0.34);
            ctx.lineTo(w * 0.5 + sx * w * 0.26, h * 0.66);
            ctx.stroke();
        }
    }, {
        width: 512, height: 256, roughness: 0.82, metalness: 0.04,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.0,
        nightEmissive: emberHex, nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const e = rHex(applied.accentColor, p.ember);
        if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
        if (matByName.mat_pillar_trim) matByName.mat_pillar_trim.color.set(p.trim);
        if (matByName.mat_pillar_rubble) matByName.mat_pillar_rubble.color.set(p.rubble);
        if (matByName.mat_pillar_moss) matByName.mat_pillar_moss.color.set(p.moss);
        if (matByName.mat_pillar_vine) matByName.mat_pillar_vine.color.set(p.vine);
        if (matByName.mat_pillar_ember) {
            matByName.mat_pillar_ember.color.set(e);
            setDayEmissive(matByName.mat_pillar_ember, e, 0.32);
            setNightEmissive(matByName.mat_pillar_ember, e, 1.6);
        }
        if (matByName.mat_pillar_glyph_decal) {
            setDayEmissive(matByName.mat_pillar_glyph_decal, e, 0.0);
            setNightEmissive(matByName.mat_pillar_glyph_decal, e, 0.85);
        }
    });

    // 1. 2.000m Seamless Mating Base Plinth Curb (flatAxes: ['x'])
    const curbBase = markNamedPart(makeMesh(
        'curb_base',
        makeRoundedBox(L.wallW, L.curbH, L.curbD, 0.014, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matTrim
    ));
    curbBase.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbBase);

    const curbTrimGeo = makeRoundedBox(1.94, 0.08, 0.052, 0.010, 1, sm);
    for (const sgn of [-1, 1]) {
        const trimMesh = makeMesh(`curb_trim_${sgn > 0 ? 'f' : 'b'}`, curbTrimGeo, matStone);
        trimMesh.position.set(0, 0.06, sgn * (L.curbD * 0.5 + 0.014));
        animGroup.add(trimMesh);
    }
    curbTrimGeo.dispose();

    const endStoneSpecs = [
        { name: 'curb_end_stone_l', x: -0.74, w: 0.36, h: 0.16, d: 0.54, ry: 0.04, rz: 0.02 },
        { name: 'curb_end_stone_r', x: 0.76, w: 0.32, h: 0.12, d: 0.48, ry: -0.05, rz: -0.025 }
    ];
    for (const es of endStoneSpecs) {
        const block = makeMesh(es.name, bakeConvexEdgeHighlight(makeRoundedBox(es.w, es.h, es.d, 0.014, 1, sm)), matStone);
        block.position.set(es.x, L.curbH - 0.018 + es.h * 0.5, -0.04);
        block.rotation.set(0, es.ry, es.rz);
        animGroup.add(block);
    }

    // 2. Stepped Central Pedestal & Recessed Relief Panels
    const pedestalLower = markNamedPart(makeMesh(
        'pedestal_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedW, 0.016, 2, sm)),
        matStone
    ));
    pedestalLower.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(pedestalLower);

    const plaqueF = markNamedPart(makeMesh(
        'pedestal_plaque_f',
        makeRecessedPanel(0.54, 0.18, 0.048, 0.032, 0.026, 0.008, { upAxis: '+z' }),
        matTrim
    ));
    plaqueF.position.set(0, pedBaseY + L.pedH * 0.5, L.pedW * 0.5 + 0.014);
    animGroup.add(plaqueF);

    mountSurfaceDecal('pedestal_glyph_decal', plaqueF, matPlaqueDecal, [0.42, 0.11], {
        face: '+z', insideRecess: true, recessDepth: 0.026, surfaceOffset: 0.0045
    });

    const plaqueB = makeMesh(
        'pedestal_plaque_b',
        makeRecessedPanel(0.54, 0.18, 0.048, 0.032, 0.026, 0.008, { upAxis: '-z' }),
        matTrim
    );
    plaqueB.position.set(0, pedBaseY + L.pedH * 0.5, -(L.pedW * 0.5 + 0.014));
    animGroup.add(plaqueB);

    const moldingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.40, 0], [0.40, 0.055], [0.36, 0.09], [0.375, 0.13], [0.325, 0.17], [0.305, L.moldingH], [0, L.moldingH]
    ], lodSeg(16, 12)));
    const pedestalMolding = markNamedPart(makeMesh('pedestal_molding', moldingGeo, matTrim));
    pedestalMolding.position.set(0, pedTopY - 0.016, 0);
    animGroup.add(pedestalMolding);

    // 3. Stacked Weathered Stone Drums & Fluted Ribs
    const drumH = shaftH / L.drumCount;
    const latheSeg = lodSeg(16, 12);
    let curTopY = shaftBaseY;
    for (let i = 0; i < L.drumCount; i++) {
        const t = i / Math.max(1, L.drumCount - 1);
        const rBot = L.rShaft * (1.0 - t * 0.045);
        const rTop = L.rShaft * (1.0 - (t + 0.25) * 0.045);
        const dH = drumH + 0.018;
        const dGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [rBot * 0.94, 0], [rBot, 0.022], [rTop, dH - 0.022], [rTop * 0.94, dH], [0, dH]
        ], latheSeg));
        const drum = markNamedPart(makeMesh(`pillar_drum_${i + 1}`, dGeo, i % 2 === 0 ? matStone : matRubble));
        const jitterX = i === 0 ? 0 : (rand() - 0.5) * 0.016;
        const jitterZ = i === 0 ? 0 : (rand() - 0.5) * 0.016;
        const tiltX = i === 0 ? 0 : (rand() - 0.5) * 0.032;
        const tiltZ = i === 0 ? 0 : (rand() - 0.5) * 0.032;
        drum.position.set(jitterX, curTopY - 0.014, jitterZ);
        drum.rotation.set(tiltX, i * 0.35, tiltZ);
        animGroup.add(drum);
        curTopY += drumH;
    }

    const fluteLen = shaftH * 0.86;
    const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, fluteLen, 0.056, 0.012, 1, sm));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rFlute = L.rShaft - 0.008;
        const rib = makeMesh(`pillar_flute_rib_${i + 1}`, fluteGeo, matTrim);
        rib.position.set(Math.sin(ang) * rFlute, shaftBaseY + fluteLen * 0.5 + 0.04, Math.cos(ang) * rFlute);
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    fluteGeo.dispose();

    // 4. Forged Iron Reinforcement Bands & Rivets
    const bandHeights = [shaftBaseY + drumH * 0.96, shaftBaseY + drumH * Math.min(L.drumCount - 0.15, 2.02)];
    const rBand = L.rShaft + 0.032;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [rBand, 0], [rBand + 0.012, 0.014], [rBand + 0.012, 0.058], [rBand, 0.072], [0, 0.072]
    ], latheSeg));
    const rivetGeo = new THREE.CylinderGeometry(0.015, 0.017, 0.022, 6);
    for (let bi = 0; bi < bandHeights.length; bi++) {
        const by = bandHeights[bi];
        const band = markNamedPart(makeMesh(`pillar_iron_band_${bi + 1}`, bandGeo, matIron));
        band.position.set(0, by - 0.036, 0);
        animGroup.add(band);
        for (let ri = 0; ri < 6; ri++) {
            const ang = (ri / 6) * Math.PI * 2 + bi * 0.52;
            const rv = makeMesh(`pillar_band_rivet_${bi + 1}_${ri + 1}`, rivetGeo, matIron);
            rv.position.set(Math.sin(ang) * (rBand + 0.012), by, Math.cos(ang) * (rBand + 0.012));
            rv.rotation.set(Math.PI * 0.5, 0, -ang);
            animGroup.add(rv);
        }
    }
    bandGeo.dispose();
    rivetGeo.dispose();

    // 5. Structure-Driven Crown (Shattered / Cracked / Intact Capital) & Asymmetric Rubble
    let actualTopY = curTopY;
    if (ruinState === 'shattered') {
        const shearGeo = makeFaceted(makeBeveledExtrude(
            [[-0.22, -0.18], [0.24, -0.14], [0.20, 0.18], [-0.08, 0.22], [-0.24, 0.08]],
            0.22, 0.014, { axis: 'y', cornerRadius: 0.012 }
        ));
        const shearCrown = markNamedPart(makeMesh('pillar_shattered_crown', shearGeo, matStone));
        shearCrown.position.set(-0.01, curTopY - 0.04, 0.01);
        shearCrown.rotation.set(0.18, 0.4, -0.22);
        animGroup.add(shearCrown);

        const shardSpecs = [
            { x: -0.12, z: -0.06, h: 0.24, w: 0.15, rx: 0.12, rz: 0.16 },
            { x: 0.10, z: -0.10, h: 0.17, w: 0.14, rx: -0.15, rz: -0.12 },
            { x: -0.06, z: 0.12, h: 0.14, w: 0.13, rx: 0.20, rz: 0.08 }
        ];
        for (let i = 0; i < shardSpecs.length; i++) {
            const s = shardSpecs[i];
            const sh = makeMesh(
                `pillar_fracture_shard_${i + 1}`,
                makeFaceted(makeRoundedBox(s.w, s.h, s.w * 0.85, 0.012, 1, 2.2)),
                i % 2 === 0 ? matRubble : matTrim
            );
            sh.position.set(s.x, curTopY + s.h * 0.35 - 0.03, s.z);
            sh.rotation.set(s.rx, i * 1.1, s.rz);
            animGroup.add(sh);
        }
        actualTopY = curTopY + 0.22;

        // Fallen drum & rubble cluster on right side for hero asymmetry (strictly inside |x| <= 0.94)
        const fallenGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.21, 0], [0.23, 0.03], [0.22, 0.38], [0.19, 0.42], [0, 0.42]
        ], lodSeg(14, 10)));
        const fallenDrum = markNamedPart(makeMesh('rubble_fallen_drum', fallenGeo, matStone));
        fallenDrum.position.set(0.64, L.curbH + 0.19, 0.22);
        fallenDrum.rotation.set(0.06, 0.55, Math.PI * 0.5 + 0.08);
        animGroup.add(fallenDrum);

        const rubbleSpecs = [
            { x: -0.62, z: 0.24, r: 0.12, sx: 1.25, sy: 0.72, sz: 0.95 },
            { x: 0.48, z: -0.26, r: 0.11, sx: 1.1, sy: 0.68, sz: 1.15 },
            { x: 0.76, z: 0.06, r: 0.085, sx: 1.2, sy: 0.65, sz: 0.9 }
        ];
        for (let i = 0; i < rubbleSpecs.length; i++) {
            const rb = rubbleSpecs[i];
            const rock = makeMesh(
                `rubble_stone_${i + 1}`,
                makeFaceted(makeSmoothBlob(rb.r, { wSeg: 7, hSeg: 5, amp: 0.18, freq: 2.1, scaleX: rb.sx, scaleY: rb.sy, scaleZ: rb.sz, seed: 31 + i * 7 })),
                i === 1 ? matTrim : matRubble
            );
            rock.position.set(rb.x, L.curbH + rb.r * rb.sy * 0.65 - 0.015, rb.z);
            rock.rotation.y = i * 1.3;
            animGroup.add(rock);
        }
    } else if (ruinState === 'cracked') {
        const echGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.26, 0], [0.33, 0.12], [0.37, 0.18], [0, 0.18]
        ], latheSeg));
        const echinus = markNamedPart(makeMesh('capital_cracked_echinus', echGeo, matTrim));
        echinus.position.set(0, curTopY - 0.02, 0);
        animGroup.add(echinus);

        const abacus = markNamedPart(makeMesh(
            'capital_cracked_abacus',
            bakeConvexEdgeHighlight(makeRoundedBox(0.68, 0.12, 0.68, 0.014, 1, sm)),
            matStone
        ));
        abacus.position.set(-0.02, curTopY + 0.19, 0.01);
        abacus.rotation.set(0.03, 0.04, -0.05);
        animGroup.add(abacus);

        const chip = makeMesh('capital_fracture_chip', makeFaceted(makeRoundedBox(0.18, 0.10, 0.16, 0.010, 1, 2.2)), matRubble);
        chip.position.set(0.24, curTopY + 0.22, 0.20);
        chip.rotation.set(0.18, 0.4, -0.22);
        animGroup.add(chip);
        actualTopY = curTopY + 0.26;

        for (const [ri, rx, rz, rad] of [[1, -0.60, 0.22, 0.11], [2, 0.64, -0.20, 0.095]]) {
            const rock = makeMesh(
                `rubble_stone_${ri}`,
                makeFaceted(makeSmoothBlob(rad, { wSeg: 7, hSeg: 5, amp: 0.16, freq: 2.0, scaleX: 1.2, scaleY: 0.68, scaleZ: 1.0, seed: 51 + ri * 9 })),
                matRubble
            );
            rock.position.set(rx, L.curbH + rad * 0.45 - 0.015, rz);
            animGroup.add(rock);
        }
    } else {
        const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.27, 0], [0.30, 0.04], [0.28, 0.08], [0, 0.08]
        ], latheSeg));
        const neckRing = makeMesh('capital_necking_ring', neckGeo, matTrim);
        neckRing.position.set(0, curTopY - 0.02, 0);
        animGroup.add(neckRing);

        const echGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.28, 0], [0.36, 0.12], [0.40, 0.18], [0, 0.18]
        ], latheSeg));
        const echinus = markNamedPart(makeMesh('capital_echinus', echGeo, matStone));
        echinus.position.set(0, curTopY + 0.045, 0);
        animGroup.add(echinus);

        const abacus = markNamedPart(makeMesh(
            'capital_abacus',
            bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.13, 0.76, 0.016, 2, sm)),
            matTrim
        ));
        abacus.position.set(0, curTopY + 0.275, 0);
        animGroup.add(abacus);

        const voluteGeo = makeLatheProfile([[0, 0], [0.075, 0], [0.082, 0.05], [0.075, 0.10], [0, 0.10]], 10);
        for (const [vi, vx, vz] of [[1, -0.32, 0.28], [2, 0.32, 0.28], [3, -0.32, -0.28], [4, 0.32, -0.28]]) {
            const vol = makeMesh(`capital_volute_${vi}`, voluteGeo, matStone);
            vol.position.set(vx, curTopY + 0.19, vz);
            vol.rotation.x = Math.PI * 0.5;
            animGroup.add(vol);
        }
        voluteGeo.dispose();

        const lintelPad = markNamedPart(makeMesh(
            'capital_lintel_seat',
            makeRoundedBox(0.66, 0.08, 0.66, 0.012, 1, sm),
            matStone
        ));
        lintelPad.position.set(0, curTopY + 0.37, 0);
        animGroup.add(lintelPad);
        actualTopY = curTopY + 0.41;
    }

    // 6. Optional Overgrowth (Climbing Vines & Moss Cushions)
    if (hasOvergrowth) {
        const rVine = L.rShaft + 0.022;
        const vinePts1 = [];
        const vinePts2 = [];
        const vineTopY = shaftBaseY + shaftH * 0.88;
        for (let i = 0; i <= 7; i++) {
            const u = i / 7;
            const y = L.curbH + 0.02 + u * (vineTopY - L.curbH);
            const a1 = -0.65 + u * 3.1;
            const a2 = 2.15 - u * 2.4;
            const rad1 = u < 0.22 ? L.pedW * 0.5 + 0.012 : rVine;
            const rad2 = u < 0.22 ? L.pedW * 0.5 + 0.012 : rVine;
            vinePts1.push([Math.sin(a1) * rad1, y, Math.cos(a1) * rad1]);
            vinePts2.push([Math.sin(a2) * rad2, y * 0.92 + 0.08, Math.cos(a2) * rad2]);
        }
        const vine1 = markNamedPart(makeMesh('overgrowth_vine_1', makeTaperedTube(vinePts1, [0.028, 0.022, 0.014], 16, 6), matVine));
        const vine2 = makeMesh('overgrowth_vine_2', makeTaperedTube(vinePts2, [0.024, 0.018, 0.011], 14, 6), matVine);
        animGroup.add(vine1, vine2);

        const mossSpecs = [
            { x: -0.34, y: pedTopY + 0.01, z: 0.32, r: 0.11, sx: 1.3, sy: 0.55, sz: 1.1 },
            { x: 0.34, y: L.curbH + 0.02, z: -0.30, r: 0.12, sx: 1.25, sy: 0.5, sz: 1.2 },
            { x: -0.22, y: shaftBaseY + drumH, z: 0.20, r: 0.085, sx: 1.1, sy: 0.65, sz: 1.0 },
            { x: 0.20, y: shaftBaseY + drumH * 1.95, z: -0.22, r: 0.08, sx: 1.15, sy: 0.6, sz: 0.95 },
            { x: -0.06, y: actualTopY - 0.04, z: 0.08, r: 0.10, sx: 1.35, sy: 0.48, sz: 1.15 }
        ];
        for (let i = 0; i < mossSpecs.length; i++) {
            const m = mossSpecs[i];
            const blob = makeMesh(
                `overgrowth_moss_${i + 1}`,
                makeSmoothBlob(m.r, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.3, scaleX: m.sx, scaleY: m.sy, scaleZ: m.sz, seed: 71 + i * 11 }),
                matMoss
            );
            blob.position.set(m.x, m.y, m.z);
            animGroup.add(blob);
        }
    }

    // 7. Optional Forged Iron Rune Brazier Sconce
    if (hasRuneBrazier) {
        const sconceY = Math.min(shaftBaseY + shaftH * 0.56, 1.62);
        const ang = 0.58;
        const sx = Math.sin(ang);
        const sz = Math.cos(ang);
        const rMount = L.rShaft + 0.018;
        const rCup = L.rShaft + 0.20;

        const backplate = makeMesh('brazier_backplate', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.036, 0.008, 1, 2.5)), matIron);
        backplate.position.set(sx * rMount, sconceY, sz * rMount);
        backplate.rotation.y = ang;
        animGroup.add(backplate);

        makeStrutBetween(
            'brazier_arm_upper',
            [sx * (rMount - 0.01), sconceY + 0.05, sz * (rMount - 0.01)],
            [sx * rCup, sconceY + 0.05, sz * rCup],
            [0.018, 0.016], matIron, { parent: animGroup, embed: 0.015 }
        );
        makeStrutBetween(
            'brazier_arm_brace',
            [sx * (rMount - 0.01), sconceY - 0.08, sz * (rMount - 0.01)],
            [sx * (rCup - 0.02), sconceY + 0.03, sz * (rCup - 0.02)],
            [0.015, 0.013], matIron, { parent: animGroup, embed: 0.015 }
        );

        const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.035, 0], [0.095, 0.06], [0.11, 0.11], [0.088, 0.11], [0.072, 0.05], [0, 0.04]
        ], 10));
        const cup = markNamedPart(makeMesh('brazier_bowl', cupGeo, matIron));
        cup.position.set(sx * rCup, sconceY + 0.02, sz * rCup);
        animGroup.add(cup);

        const emberCore = markNamedPart(makeMesh('brazier_ember_core', makeFaceted(new THREE.OctahedronGeometry(0.066, 0)), matEmber, false));
        emberCore.position.set(sx * rCup, sconceY + 0.155, sz * rCup);
        emberCore.scale.set(0.85, 1.25, 0.85);
        animGroup.add(emberCore);

        const shardGeo = makeFaceted(new THREE.OctahedronGeometry(0.032, 0));
        for (const [si, ox, oz] of [[1, -0.038, 0.022], [2, 0.036, -0.026]]) {
            const sh = makeMesh(`brazier_ember_shard_${si}`, shardGeo, matEmber, false);
            sh.position.set(sx * rCup + ox, sconceY + 0.115, sz * rCup + oz);
            sh.rotation.set(0.25 * si, si * 1.2, -0.2 * si);
            animGroup.add(sh);
        }
        shardGeo.dispose();
    }

    // 8. Modular 2m Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    if (ruinState === 'intact_capital') {
        addSocket('top_stack', animGroup, [0, actualTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    }

    addCollider({
        name: 'col_curb_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.curbH * 0.5, 0],
        halfExtents: [L.wallW * 0.5, L.curbH * 0.5, L.curbD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pillar_shaft',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.curbH + (actualTopY - L.curbH) * 0.5, 0],
        halfExtents: [L.pedW * 0.46, (actualTopY - L.curbH) * 0.5, L.pedW * 0.46],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}