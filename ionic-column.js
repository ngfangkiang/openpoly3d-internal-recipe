// Asset: ionic_column | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Classical Greco-Roman Ionic Order Column with fluted entasis shaft, twin spiral volute capital,
// optional stepped entablature with Greek meander frieze, and plinth-clamped bronze tripod brazier + laurel vine.

export const meta = {
    id: 'ionic_column',
    name: 'Ionic Column',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['architectural_pillar', 'night_brazier', 'equippable_sockets'],
    sceneTags: ['column', 'ionic', 'greco_roman', 'temple', 'marble', 'classical', 'architecture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pentelic_marble', options: ['pentelic_marble', 'terracotta_temple', 'aegean_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        columnHeight: { type: 'number', group: 'proportion', default: 4.6, min: 3.4, max: 5.8, step: 0.4 },
        hasEntablature: { type: 'boolean', group: 'structure', default: true },
        hasBrazierAndVine: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pentelic Temple Column', values: { colorway: 'pentelic_marble', accentColor: '', columnHeight: 4.6, hasEntablature: true, hasBrazierAndVine: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Votive Pillar', values: { colorway: 'pentelic_marble', accentColor: '', columnHeight: 3.4, hasEntablature: false, hasBrazierAndVine: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Acropolis Colonnade', values: { colorway: 'terracotta_temple', accentColor: '', columnHeight: 5.8, hasEntablature: true, hasBrazierAndVine: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Oracle Night Brazier', values: { colorway: 'aegean_bronze', accentColor: '#FF9E2C', columnHeight: 5.0, hasEntablature: false, hasBrazierAndVine: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Entablature Pier', values: { colorway: 'terracotta_temple', accentColor: '#FF7B29', columnHeight: 4.2, hasEntablature: true, hasBrazierAndVine: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['greco_roman_temple_pediment', 'corinthian_marble_column', 'classical_stone_amphora', 'acropolis_marble_statue_plinth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pentelic_marble', 'terracotta_temple', 'aegean_bronze'], 'pentelic_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const columnHeight = clamp(options.columnHeight, 3.4, 5.8, 4.6);
    const hasEntablature = options.hasEntablature !== undefined ? Boolean(options.hasEntablature) : true;
    const hasBrazierAndVine = options.hasBrazierAndVine !== undefined ? Boolean(options.hasBrazierAndVine) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, columnHeight, hasEntablature, hasBrazierAndVine, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pentelic_marble: {
            marble: '#F2ECE1', trimStone: '#DDD2BE', plinthStone: '#8E939C',
            bronze: '#4A5D52', gold: '#D8A648', leaf: '#4D8E46', vine: '#6B4E31',
            friezeBg: '#2F5588', glow: '#FF9E2C'
        },
        terracotta_temple: {
            marble: '#EDE1CE', trimStone: '#C76D4A', plinthStone: '#867B72',
            bronze: '#5A4638', gold: '#E0AC48', leaf: '#5B8F40', vine: '#66482B',
            friezeBg: '#9B3F2E', glow: '#FF8A2B'
        },
        aegean_bronze: {
            marble: '#D5DCE2', trimStone: '#7B8A99', plinthStone: '#525B66',
            bronze: '#3B6E68', gold: '#E6B84C', leaf: '#3D7E52', vine: '#57422E',
            friezeBg: '#244A63', glow: '#FFB833'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pentelic_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = columnHeight * S;
    const L = strictLayout({
        S,
        totalH,
        hasEntablature: hasEntablature ? 1 : 0,
        hasBrazierAndVine: hasBrazierAndVine ? 1 : 0,
        plinthW: 1.96 * S,
        plinthH: 0.22 * S,
        plinthD: 1.96 * S,
        step2W: 1.56 * S,
        step2H: 0.16 * S,
        step2D: 1.56 * S,
        pedestalW: 1.16 * S,
        pedestalH: 0.18 * S,
        pedestalD: 1.16 * S,
        baseMoldingH: 0.34 * S,
        rShaftBot: 0.36 * S,
        rShaftTop: 0.31 * S,
        capitalH: 0.44 * S,
        abacusW: 1.06 * S,
        abacusH: 0.14 * S,
        abacusD: 1.06 * S,
        entabH: 0.62 * S,
        rVolute: 0.21 * S,
        voluteOffsetX: 0.43 * S,
        bolsterLen: 0.66 * S,
        rEye: 0.056 * S,
        rBrazier: 0.20 * S,
        brazierH: 0.52 * S
    });

    const plinthTopY = L.plinthH + L.step2H - 0.02 * S;
    const pedestalTopY = plinthTopY + L.pedestalH - 0.02 * S;
    const shaftBotY = pedestalTopY + L.baseMoldingH - 0.02 * S;
    const shaftH = Math.max(1.6 * S, L.totalH - shaftBotY - L.capitalH - L.abacusH);
    const shaftTopY = shaftBotY + shaftH;
    const voluteCenterY = shaftTopY + L.capitalH * 0.56;
    const abacusBotY = voluteCenterY + L.rVolute * 0.72;
    const abacusTopY = abacusBotY + L.abacusH;

    const evalShaftRadius = (y) => {
        const u = Math.max(0, Math.min(1, (y - shaftBotY) / shaftH));
        const entasis = Math.sin(u * Math.PI) * 0.018 * S;
        return L.rShaftBot * (1 - u) + L.rShaftTop * u + entasis;
    };

    const matMarble = makeMat('mat_col_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.84, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matTrimStone = makeMat('mat_col_trim_stone', 'secondary_trim', {
        color: pal.trimStone, roughness: 0.78, metalness: 0.03, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matPlinth = makeMat('mat_col_plinth', 'stone_mineral', {
        color: pal.plinthStone, roughness: 0.88, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matBronze = makeMat('mat_col_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGold = makeMat('mat_col_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matLeaf = makeMat('mat_col_laurel_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.64, metalness: 0.02
    });
    const matVine = makeMat('mat_col_vine_stem', 'wood_natural', {
        color: pal.vine, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matEmber = makeMat('mat_col_brazier_ember', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pentelic_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_col_marble) matByName.mat_col_marble.color.set(p.marble);
        if (matByName.mat_col_trim_stone) matByName.mat_col_trim_stone.color.set(p.trimStone);
        if (matByName.mat_col_plinth) matByName.mat_col_plinth.color.set(p.plinthStone);
        if (matByName.mat_col_bronze) matByName.mat_col_bronze.color.set(p.bronze);
        if (matByName.mat_col_gold) matByName.mat_col_gold.color.set(p.gold);
        if (matByName.mat_col_laurel_leaf) matByName.mat_col_laurel_leaf.color.set(p.leaf);
        if (matByName.mat_col_brazier_ember) {
            matByName.mat_col_brazier_ember.color.set(g);
            setDayEmissive(matByName.mat_col_brazier_ember, g, 0.24);
            setNightEmissive(matByName.mat_col_brazier_ember, g, 1.65);
        }
    });

    // 1. Stepped Stylobate Plinth & Pedestal Base
    const plinthSlab = markNamedPart(makeMesh(
        'stylobate_plinth_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.05 * S, 2, 2.45)),
        matPlinth
    ));
    plinthSlab.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthSlab);

    const plinthStep2 = markNamedPart(makeMesh(
        'stylobate_plinth_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.step2W, L.step2H, L.step2D, 0.04 * S, 2, 2.45)),
        matTrimStone
    ));
    plinthStep2.position.set(0, L.plinthH + L.step2H * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthStep2);

    const pedestalBlock = markNamedPart(makeMesh(
        'column_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.032 * S, 2, 2.5)),
        matMarble
    ));
    pedestalBlock.position.set(0, plinthTopY + L.pedestalH * 0.5 - 0.015 * S, 0);
    animGroup.add(pedestalBlock);

    const cornerCapGeo = makeRoundedBox(0.14 * S, 0.08 * S, 0.14 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cCap = makeMesh(`plinth_corner_block_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matTrimStone);
            cCap.position.set(sx * (L.plinthW * 0.43), L.plinthH + 0.02 * S, sz * (L.plinthD * 0.43));
            animGroup.add(cCap);
        }
    }
    cornerCapGeo.dispose();

    // 2. Attic-Ionic Molded Lathe Base (Lower Torus -> Scotia -> Upper Torus -> Apophyge)
    const rB = L.rShaftBot;
    const basePairs = [
        [0, 0],
        [rB * 1.48, 0],
        [rB * 1.54, L.baseMoldingH * 0.16],
        [rB * 1.46, L.baseMoldingH * 0.30],
        [rB * 1.28, L.baseMoldingH * 0.42],
        [rB * 1.18, L.baseMoldingH * 0.54],
        [rB * 1.32, L.baseMoldingH * 0.68],
        [rB * 1.34, L.baseMoldingH * 0.80],
        [rB * 1.14, L.baseMoldingH * 0.90],
        [rB * 1.03, L.baseMoldingH],
        [0, L.baseMoldingH]
    ];
    const atticBase = markNamedPart(makeMesh(
        'attic_ionic_base',
        makeLatheProfile(basePairs, lodSeg(28, 16)),
        matMarble
    ));
    atticBase.position.set(0, pedestalTopY - 0.015 * S, 0);
    animGroup.add(atticBase);

    const baseCollarRing = makeMesh(
        'base_bronze_collar',
        makeLatheProfile([
            [0, 0], [rB * 1.38, 0], [rB * 1.42, 0.025 * S], [rB * 1.38, 0.05 * S], [0, 0.05 * S]
        ], lodSeg(24, 14)),
        matBronze
    );
    baseCollarRing.position.set(0, pedestalTopY + L.baseMoldingH * 0.47, 0);
    animGroup.add(baseCollarRing);

    // 3. Fluted Ionic Column Shaft with Classical Entasis (16 Sculpted Concave Flutes)
    const fluteCount = 16;
    const fluteProfile = [];
    for (let i = 0; i < fluteCount; i++) {
        const a0 = (i / fluteCount) * Math.PI * 2;
        const stepA = (Math.PI * 2) / fluteCount;
        const pts = [
            [a0 + stepA * 0.06, 1.0],
            [a0 + stepA * 0.24, 0.91],
            [a0 + stepA * 0.50, 0.87],
            [a0 + stepA * 0.76, 0.91],
            [a0 + stepA * 0.94, 1.0]
        ];
        for (const [ang, rad] of pts) {
            fluteProfile.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
    }
    const shaftStations = [0, 0.22, 0.45, 0.72, 1.0].map((t) => {
        const yVal = shaftBotY + t * shaftH;
        return { t, profile: fluteProfile, scale: evalShaftRadius(yVal) };
    });
    const flutedShaft = markNamedPart(makeMesh(
        'ionic_fluted_shaft',
        makeLoftSurface(
            [[0, shaftBotY - 0.02 * S, 0], [0, shaftBotY + shaftH * 0.5, 0], [0, shaftTopY + 0.02 * S, 0]],
            shaftStations,
            { tubularSeg: lodSeg(10, 6), normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }
        ),
        matMarble
    ));
    animGroup.add(flutedShaft);

    // Astragal Necking Ring & Echinus Cushion
    const astragalRing = markNamedPart(makeMesh(
        'capital_astragal_ring',
        makeLatheProfile([
            [0, 0], [L.rShaftTop * 1.12, 0], [L.rShaftTop * 1.18, 0.032 * S],
            [L.rShaftTop * 1.12, 0.064 * S], [0, 0.064 * S]
        ], lodSeg(24, 14)),
        matGold
    ));
    astragalRing.position.set(0, shaftTopY - 0.02 * S, 0);
    animGroup.add(astragalRing);

    const echinusH = L.capitalH * 0.48;
    const echinusMesh = markNamedPart(makeMesh(
        'capital_echinus',
        makeLatheProfile([
            [0, 0],
            [L.rShaftTop * 1.04, 0],
            [L.rShaftTop * 1.24, echinusH * 0.35],
            [L.rShaftTop * 1.38, echinusH * 0.72],
            [L.rShaftTop * 1.34, echinusH],
            [0, echinusH]
        ], lodSeg(24, 14)),
        matTrimStone
    ));
    echinusMesh.position.set(0, shaftTopY + 0.03 * S, 0);
    animGroup.add(echinusMesh);

    // Egg-and-Dart Sculpted Beads around Echinus
    const eggGeo = makeSmoothBlob(0.056 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.78, scaleY: 1.15, scaleZ: 0.72 });
    const eggCount = 12;
    const eggRingR = L.rShaftTop * 1.31;
    const eggY = shaftTopY + 0.03 * S + echinusH * 0.56;
    for (let i = 0; i < eggCount; i++) {
        const ang = (i / eggCount) * Math.PI * 2;
        const egg = makeMesh(`echinus_ovolo_egg_${i + 1}`, eggGeo, matMarble);
        egg.position.set(Math.cos(ang) * eggRingR, eggY, Math.sin(ang) * eggRingR);
        egg.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(egg);
    }
    eggGeo.dispose();

    // 4. Iconic Ionic Volute Capital (Canalis Cushion, Twin Bolsters, 4 Spiral Scrolls & Gold Eyes)
    const cushionMesh = markNamedPart(makeMesh(
        'capital_canalis_cushion',
        bakeConvexEdgeHighlight(makeRoundedBox(L.voluteOffsetX * 2.02, L.rVolute * 1.42, L.bolsterLen * 0.90, 0.045 * S, 2, 2.45)),
        matMarble
    ));
    cushionMesh.position.set(0, voluteCenterY + L.rVolute * 0.10, 0);
    animGroup.add(cushionMesh);

    const bolsterPairs = [
        [0, -L.bolsterLen * 0.5],
        [L.rVolute * 0.96, -L.bolsterLen * 0.5],
        [L.rVolute * 1.02, -L.bolsterLen * 0.36],
        [L.rVolute * 0.84, 0],
        [L.rVolute * 1.02, L.bolsterLen * 0.36],
        [L.rVolute * 0.96, L.bolsterLen * 0.5],
        [0, L.bolsterLen * 0.5]
    ];
    const bolsterGeo = makeLatheProfile(bolsterPairs, lodSeg(22, 14));
    const balteusGeo = makeLatheProfile([
        [0, -0.048 * S], [L.rVolute * 0.92, -0.048 * S], [L.rVolute * 0.98, 0],
        [L.rVolute * 0.92, 0.048 * S], [0, 0.048 * S]
    ], lodSeg(20, 12));
    const eyeGeo = makeSmoothBlob(L.rEye, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.62 });

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const bolster = markNamedPart(makeMesh(`volute_bolster_${sideTag}`, bolsterGeo, matMarble));
        bolster.position.set(sx * L.voluteOffsetX, voluteCenterY, 0);
        bolster.rotation.x = Math.PI * 0.5;
        animGroup.add(bolster);

        const balteus = makeMesh(`volute_balteus_band_${sideTag}`, balteusGeo, matGold);
        balteus.position.set(sx * L.voluteOffsetX, voluteCenterY, 0);
        balteus.rotation.x = Math.PI * 0.5;
        animGroup.add(balteus);

        // Twin Front (+Z) & Back (-Z) Spiral Volute Scrolls
        for (const sz of [1, -1]) {
            const faceTag = sz > 0 ? 'f' : 'b';
            const spiralPts = [];
            const spiralRadii = [];
            const turns = 2.15;
            const segs = 26;
            const zBase = sz * (L.bolsterLen * 0.5 + 0.012 * S);
            for (let k = 0; k <= segs; k++) {
                const u = k / segs;
                const theta = Math.PI * 0.5 - sx * u * turns * Math.PI * 2;
                const rSpiral = L.rVolute * (0.90 * (1 - u * 0.80));
                const px = sx * L.voluteOffsetX + Math.cos(theta) * rSpiral;
                const py = voluteCenterY + Math.sin(theta) * rSpiral;
                const pz = zBase + sz * (u * 0.018 * S);
                spiralPts.push([px, py, pz]);
                spiralRadii.push((0.036 - u * 0.017) * S);
            }
            const scrollMesh = markNamedPart(makeMesh(
                `volute_scroll_${sideTag}_${faceTag}`,
                makeTaperedTube(spiralPts, spiralRadii, lodSeg(26, 16), lodSeg(8, 6)),
                matTrimStone
            ));
            animGroup.add(scrollMesh);

            const eyeMesh = makeMesh(`volute_eye_${sideTag}_${faceTag}`, eyeGeo, matGold);
            eyeMesh.position.set(sx * L.voluteOffsetX, voluteCenterY, zBase + sz * 0.026 * S);
            animGroup.add(eyeMesh);
        }
    }
    bolsterGeo.dispose();
    balteusGeo.dispose();
    eyeGeo.dispose();

    // 5. Molded Abacus Cap
    const abacusLower = markNamedPart(makeMesh(
        'capital_abacus_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW * 0.92, L.abacusH * 0.48, L.abacusD * 0.92, 0.022 * S, 2, 2.5)),
        matTrimStone
    ));
    abacusLower.position.set(0, abacusBotY + L.abacusH * 0.24, 0);
    animGroup.add(abacusLower);

    const abacusUpper = markNamedPart(makeMesh(
        'capital_abacus_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW, L.abacusH * 0.58, L.abacusD, 0.028 * S, 2, 2.45)),
        matMarble
    ));
    abacusUpper.position.set(0, abacusBotY + L.abacusH * 0.72, 0);
    animGroup.add(abacusUpper);

    let topCapY = abacusTopY;
    let topCapHost = abacusUpper;
    let topCapDecalSize = L.abacusW * 0.58;

    // 6. Optional Stepped Classical Entablature (Architrave + Greek Meander Frieze + Dentils + Cornice)
    if (hasEntablature) {
        const archLowerH = L.entabH * 0.24;
        const archUpperH = L.entabH * 0.16;
        const friezeH = L.entabH * 0.34;
        const corniceH = L.entabH * 0.26;

        const archLower = markNamedPart(makeMesh(
            'entablature_architrave_lower',
            bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW * 1.18, archLowerH, L.abacusD * 0.96, 0.025 * S, 2, 2.5)),
            matMarble
        ));
        archLower.position.set(0, abacusTopY + archLowerH * 0.5 - 0.01 * S, 0);
        animGroup.add(archLower);

        const archUpperY = abacusTopY + archLowerH - 0.015 * S;
        const archUpper = makeMesh(
            'entablature_architrave_upper',
            bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW * 1.24, archUpperH, L.abacusD * 1.02, 0.022 * S, 2, 2.5)),
            matTrimStone
        );
        archUpper.position.set(0, archUpperY + archUpperH * 0.5, 0);
        animGroup.add(archUpper);

        const friezeBotY = archUpperY + archUpperH - 0.01 * S;
        const friezeMesh = markNamedPart(makeMesh(
            'entablature_frieze',
            bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW * 1.20, friezeH, L.abacusD * 0.98, 0.022 * S, 2, 2.5)),
            matMarble
        ));
        friezeMesh.position.set(0, friezeBotY + friezeH * 0.5, 0);
        animGroup.add(friezeMesh);

        const friezeDecalMat = makeCanvasDecal('mat_col_frieze_meander', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.friezeBg;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.gold;
            ctx2d.lineWidth = Math.max(4, h * 0.065);
            ctx2d.strokeRect(8, 8, w - 16, h - 16);
            const cell = h * 0.56;
            const count = Math.floor((w - 48) / cell);
            const startX = (w - count * cell) * 0.5;
            const cy = h * 0.5;
            ctx2d.lineWidth = Math.max(3, h * 0.055);
            for (let i = 0; i < count; i++) {
                const x0 = startX + i * cell;
                const s = cell * 0.74;
                ctx2d.beginPath();
                ctx2d.moveTo(x0, cy + s * 0.35);
                ctx2d.lineTo(x0, cy - s * 0.35);
                ctx2d.lineTo(x0 + s, cy - s * 0.35);
                ctx2d.lineTo(x0 + s, cy + s * 0.25);
                ctx2d.lineTo(x0 + s * 0.38, cy + s * 0.25);
                ctx2d.lineTo(x0 + s * 0.38, cy - s * 0.05);
                ctx2d.lineTo(x0 + s * 0.68, cy - s * 0.05);
                ctx2d.stroke();
            }
        }, { width: 512, height: 128, roughness: 0.42, metalness: 0.22 });

        mountSurfaceDecal('frieze_meander_front', friezeMesh, friezeDecalMat, [L.abacusW * 1.06, friezeH * 0.72], {
            face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
        });
        mountSurfaceDecal('frieze_meander_back', friezeMesh, friezeDecalMat, [L.abacusW * 1.06, friezeH * 0.72], {
            face: '-z', surfaceOffset: 0.006 * S, parent: animGroup
        });

        const corniceBotY = friezeBotY + friezeH - 0.01 * S;
        const dentilGeo = makeRoundedBox(0.075 * S, 0.065 * S, 0.075 * S, 0.012 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            for (let d = -3; d <= 3; d++) {
                const dent = makeMesh(`entab_dentil_${sz > 0 ? 'f' : 'b'}_${d + 4}`, dentilGeo, matTrimStone);
                dent.position.set(d * 0.16 * S, corniceBotY - 0.01 * S, sz * (L.abacusD * 0.52));
                animGroup.add(dent);
            }
        }
        dentilGeo.dispose();

        const corniceCap = markNamedPart(makeMesh(
            'entablature_cornice_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW * 1.40, corniceH, L.abacusD * 1.18, 0.032 * S, 2, 2.45)),
            matMarble
        ));
        corniceCap.position.set(0, corniceBotY + corniceH * 0.5, 0);
        animGroup.add(corniceCap);

        topCapY = corniceBotY + corniceH;
        topCapHost = corniceCap;
        topCapDecalSize = L.abacusD * 0.68;
    }

    // Top-Down Carved Rosette Medallion Decal (4-View Top-Down Polish)
    const rosetteDecalMat = makeCanvasDecal('mat_col_top_rosette', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.46;
        ctx2d.fillStyle = pal.trimStone;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = w * 0.04;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.marble;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.save();
            ctx2d.translate(cx + Math.cos(a) * rOuter * 0.45, cy + Math.sin(a) * rOuter * 0.45);
            ctx2d.rotate(a);
            ctx2d.beginPath();
            ctx2d.ellipse(0, 0, rOuter * 0.24, rOuter * 0.11, 0, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.restore();
        }
        ctx2d.fillStyle = pal.gold;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.16, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.46, metalness: 0.16 });

    mountSurfaceDecal('column_top_rosette_decal', topCapHost, rosetteDecalMat, [topCapDecalSize, topCapDecalSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Front Plinth Dedicatory Laurel Plaque Decal
    const plaqueDecalMat = makeCanvasDecal('mat_col_plinth_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.bronze;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.gold;
        ctx2d.font = 'bold 54px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('IONIA · IV', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.42 });

    mountSurfaceDecal('plinth_dedication_plaque', pedestalBlock, plaqueDecalMat, [L.pedestalW * 0.68, L.pedestalH * 0.62], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 7. Optional Hero Asymmetry: Plinth-Clamped Bronze Tripod Brazier + Climbing Laurel Vine
    if (hasBrazierAndVine) {
        // Clamp brazier strictly inside plinth footprint (zero overhang!)
        const brazierX = L.plinthW * 0.5 - L.rBrazier - 0.14 * S;
        const brazierZ = L.plinthD * 0.5 - L.rBrazier - 0.14 * S;
        const brazierBaseY = L.plinthH - 0.015 * S;
        const bowlY = brazierBaseY + L.brazierH;

        const brazierBowl = markNamedPart(makeMesh(
            'bronze_tripod_bowl',
            makeLatheProfile([
                [0, 0], [L.rBrazier * 0.52, 0.01 * S], [L.rBrazier * 0.94, 0.09 * S],
                [L.rBrazier * 1.06, 0.16 * S], [L.rBrazier * 0.92, 0.17 * S],
                [L.rBrazier * 0.78, 0.08 * S], [0, 0.06 * S]
            ], lodSeg(18, 12)),
            matBronze
        ));
        brazierBowl.position.set(brazierX, bowlY, brazierZ);
        animGroup.add(brazierBowl);

        const brazierRim = makeMesh(
            'bronze_tripod_rim',
            makeLatheProfile([
                [0, 0], [L.rBrazier * 1.08, 0], [L.rBrazier * 1.12, 0.024 * S],
                [L.rBrazier * 1.04, 0.04 * S], [0, 0.04 * S]
            ], lodSeg(18, 12)),
            matGold
        );
        brazierRim.position.set(brazierX, bowlY + 0.135 * S, brazierZ);
        animGroup.add(brazierRim);

        const emberCore = markNamedPart(makeMesh(
            'brazier_glowing_embers',
            makeSmoothBlob(L.rBrazier * 0.62, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.52, scaleZ: 1.0 }),
            matEmber,
            false
        ));
        emberCore.position.set(brazierX, bowlY + 0.125 * S, brazierZ);
        animGroup.add(emberCore);

        for (let legIdx = 0; legIdx < 3; legIdx++) {
            const ang = (legIdx / 3) * Math.PI * 2 + 0.35;
            const footX = brazierX + Math.cos(ang) * L.rBrazier * 0.88;
            const footZ = brazierZ + Math.sin(ang) * L.rBrazier * 0.88;
            const topX = brazierX + Math.cos(ang) * L.rBrazier * 0.56;
            const topZ = brazierZ + Math.sin(ang) * L.rBrazier * 0.56;
            makeStrutBetween(
                `brazier_tripod_leg_${legIdx + 1}`,
                [footX, brazierBaseY, footZ],
                [topX, bowlY + 0.04 * S, topZ],
                [0.024 * S, 0.018 * S],
                matBronze,
                { parent: animGroup, embed: 0.02 * S }
            );
        }

        // Organic Climbing Laurel Vine wrapped cleanly along entasis shaft outer skin
        const vineY0 = shaftBotY + 0.06 * S;
        const vineY1 = shaftBotY + shaftH * 0.64;
        const vineTurns = 1.35;
        const vineStartDeg = 40;
        const vineMesh = markNamedPart(makeMesh(
            'climbing_laurel_vine',
            wrapRibbonOnSurface((y) => evalShaftRadius(y), vineY0, vineY1, {
                turns: vineTurns, samples: lodSeg(30, 18), thickness: 0.032 * S, width: 0.036 * S,
                embed: 0.010 * S, startDeg: vineStartDeg, profile: 'round'
            }),
            matVine
        ));
        animGroup.add(vineMesh);

        const leafGeo = makeSmoothBlob(0.072 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.35, scaleY: 0.65, scaleZ: 0.92 });
        const leafCount = 9;
        for (let k = 0; k < leafCount; k++) {
            const u = (k + 0.5) / leafCount;
            const ly = vineY0 + u * (vineY1 - vineY0);
            const ang = (vineStartDeg * Math.PI) / 180 + u * vineTurns * Math.PI * 2;
            const rSurf = evalShaftRadius(ly) + 0.026 * S;
            const leaf = makeMesh(`laurel_leaf_cluster_${k + 1}`, leafGeo, matLeaf);
            leaf.position.set(Math.cos(ang) * rSurf, ly, Math.sin(ang) * rSurf);
            leaf.rotation.set((rand() - 0.5) * 0.25, -ang + Math.PI * 0.5, (k % 2 === 0 ? 0.32 : -0.32));
            animGroup.add(leaf);
        }
        leafGeo.dispose();
    }

    // Standard Sockets & Analytical Collider
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, topCapY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_ionic_column_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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