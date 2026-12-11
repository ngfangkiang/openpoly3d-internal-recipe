// Asset: sunflower | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Botanical Hero Sunflower on Mossy Diorama Plinth
// Hybrid PBR · 4-View Detailed Calyx & Double-Tier Petals · Localized Night Pollen Glow

export const meta = {
    id: 'sunflower',
    name: 'Stylized Vinyl Sunflower',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_prop', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['sunflower', 'flower', 'plant', 'nature', 'botanical', 'meadow', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_sun', options: ['golden_sun', 'autumn_ember', 'moonlight_bloom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.1, max: 2.1, step: 0.15 },
        bloomScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        hasSideBudAndMoss: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Sun Hero', values: { colorway: 'golden_sun', accentColor: '', stemHeight: 1.55, bloomScale: 1.0, hasSideBudAndMoss: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sprout', values: { colorway: 'golden_sun', accentColor: '', stemHeight: 1.1, bloomScale: 0.8, hasSideBudAndMoss: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Autumn Giant', values: { colorway: 'autumn_ember', accentColor: '', stemHeight: 2.0, bloomScale: 1.25, hasSideBudAndMoss: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Nectar Bloom', values: { colorway: 'moonlight_bloom', accentColor: '#FFCE47', stemHeight: 1.55, bloomScale: 1.05, hasSideBudAndMoss: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Solo Stalk', values: { colorway: 'autumn_ember', accentColor: '#FF9E2C', stemHeight: 1.7, bloomScale: 1.15, hasSideBudAndMoss: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['meadow_tulip_cluster', 'wooden_garden_planter', 'bumblebee_pollinator', 'rustic_watering_can'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_sun', 'autumn_ember', 'moonlight_bloom'], 'golden_sun');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 1.1, 2.1, 1.55);
    const bloomScale = clamp(options.bloomScale, 0.75, 1.3, 1.0);
    const hasSideBudAndMoss = options.hasSideBudAndMoss !== undefined ? Boolean(options.hasSideBudAndMoss) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, stemHeight, bloomScale, hasSideBudAndMoss, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_sun: {
            petalOuter: '#F4A918', petalInner: '#FFD633', disc: '#4A2B18',
            stem: '#3E8A44', leaf: '#4FA848', calyx: '#3A7D3F',
            moss: '#5CA946', soil: '#5B3F2C', glow: '#FFCE47'
        },
        autumn_ember: {
            petalOuter: '#D95D24', petalInner: '#F79D2B', disc: '#3E2115',
            stem: '#4E7D3A', leaf: '#5F943E', calyx: '#466E34',
            moss: '#6B993F', soil: '#543828', glow: '#FF9E2C'
        },
        moonlight_bloom: {
            petalOuter: '#E8B84B', petalInner: '#FFF0A8', disc: '#35263B',
            stem: '#2F7A5E', leaf: '#3C9674', calyx: '#2B6B54',
            moss: '#428F68', soil: '#463736', glow: '#7CE8FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_sun;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bS = bloomScale * S;
    const L = strictLayout({
        S,
        bS,
        plinthH: 0.16 * S,
        rPlinth: 0.42 * S,
        stemH: stemHeight * S,
        rStemBase: 0.068 * S,
        rStemMid: 0.052 * S,
        rStemTop: 0.044 * S,
        headY: (0.12 + stemHeight) * S,
        headZ: 0.14 * S,
        rDisc: 0.23 * bS,
        discThick: 0.095 * bS,
        petalOuterLen: 0.25 * bS,
        petalOuterW: 0.095 * bS,
        petalInnerLen: 0.205 * bS,
        petalInnerW: 0.082 * bS,
        rBloom: (0.23 + 0.24) * bS,
        calyxDepth: 0.12 * bS,
        leafScale: 0.34 * S,
        hasSideBudAndMoss: hasSideBudAndMoss ? 1 : 0
    });

    const matSoil = makeMat('mat_sf_soil', 'stone_mineral', { color: pal.soil, roughness: 0.91, metalness: 0.02, microKind: 'stone' });
    const matMoss = makeMat('mat_sf_moss', 'primary_surface', { color: pal.moss, roughness: 0.86, metalness: 0.02, aoMode: 'warm' });
    const matPebble = makeMat('mat_sf_pebble', 'stone_mineral', { color: '#7D8590', roughness: 0.84, metalness: 0.03 });
    const matStem = makeMat('mat_sf_stem', 'wood_natural', { color: pal.stem, roughness: 0.72, metalness: 0.02, microKind: 'bark' });
    const matCalyx = makeMat('mat_sf_calyx', 'secondary_trim', { color: pal.calyx, roughness: 0.64, metalness: 0.02 });
    const matLeaf = makeMat('mat_sf_leaf', 'primary_surface', { color: pal.leaf, roughness: 0.50, metalness: 0.02, aoMode: 'warm' });
    const matPetalOuter = makeMat('mat_sf_petal_outer', 'primary_surface', { color: pal.petalOuter, roughness: 0.44, metalness: 0.02, aoMode: 'warm' });
    const matPetalInner = makeMat('mat_sf_petal_inner', 'secondary_trim', { color: pal.petalInner, roughness: 0.40, metalness: 0.02, aoMode: 'warm' });
    const matDisc = makeMat('mat_sf_disc', 'wood_natural', { color: pal.disc, roughness: 0.78, metalness: 0.03, microKind: 'cork' });
    const matPollen = makeMat('mat_sf_pollen_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matDew = makeMat('mat_sf_dewdrop', 'glass_clear', {
        color: '#D4F2FF', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.76, depthWrite: false, side: THREE.FrontSide
    });
    const matBugRed = makeMat('mat_sf_ladybug_shell', 'cloth_accent', { color: '#D6383E', roughness: 0.22, metalness: 0.05 });
    const matBugDark = makeMat('mat_sf_ladybug_dark', 'metal_hardware', { color: '#262B33', roughness: 0.26, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_sun;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sf_soil) matByName.mat_sf_soil.color.set(p.soil);
        if (matByName.mat_sf_moss) matByName.mat_sf_moss.color.set(p.moss);
        if (matByName.mat_sf_stem) matByName.mat_sf_stem.color.set(p.stem);
        if (matByName.mat_sf_calyx) matByName.mat_sf_calyx.color.set(p.calyx);
        if (matByName.mat_sf_leaf) matByName.mat_sf_leaf.color.set(p.leaf);
        if (matByName.mat_sf_petal_outer) matByName.mat_sf_petal_outer.color.set(p.petalOuter);
        if (matByName.mat_sf_petal_inner) matByName.mat_sf_petal_inner.color.set(p.petalInner);
        if (matByName.mat_sf_disc) matByName.mat_sf_disc.color.set(p.disc);
        if (matByName.mat_sf_pollen_glow) {
            matByName.mat_sf_pollen_glow.color.set(g);
            setDayEmissive(matByName.mat_sf_pollen_glow, g, 0.14);
            setNightEmissive(matByName.mat_sf_pollen_glow, g, 1.45);
        }
    });

    // 1. Grounded Miniature Soil Plinth & Moss Cushion
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.93, L.plinthH * 0.72],
        [L.rPlinth * 0.74, L.plinthH],
        [0, L.plinthH * 1.04]
    ], lodSeg(20, 12));
    const soilPlinth = markNamedPart(makeMesh('sunflower_soil_plinth', plinthGeo, matSoil));
    animGroup.add(soilPlinth);

    const mossCap = markNamedPart(makeMesh(
        'sunflower_moss_cushion',
        makeSmoothBlob(L.rPlinth * 0.78, { wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.08, scaleX: 1.04, scaleY: 0.22, scaleZ: 0.98 }),
        matMoss
    ));
    mossCap.position.set(0, L.plinthH * 0.94, 0);
    animGroup.add(mossCap);

    const rootCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rStemBase * 1.95, 0],
        [L.rStemBase * 1.65, 0.045 * S],
        [L.rStemBase * 1.18, 0.105 * S],
        [L.rStemBase * 0.98, 0.16 * S],
        [0, 0.16 * S]
    ], lodSeg(14, 10));
    const rootCollar = markNamedPart(makeMesh('sunflower_root_collar', rootCollarGeo, matStem));
    rootCollar.position.set(0, L.plinthH * 0.80, 0);
    animGroup.add(rootCollar);

    // Grounded grass blades ringing the stem base
    for (let gi = 0; gi < 6; gi++) {
        const ang = (gi / 6) * Math.PI * 2 + (rand() - 0.5) * 0.25;
        const rBase = L.rStemBase * 1.55 + (gi % 2) * 0.06 * S;
        const gx = Math.cos(ang) * rBase;
        const gz = Math.sin(ang) * rBase;
        const bladeH = (0.14 + (gi % 3) * 0.035) * S;
        const lean = 0.08 * S;
        const bladeGeo = makeTaperedTube([
            [gx, L.plinthH * 0.84, gz],
            [gx + Math.cos(ang) * lean * 0.45, L.plinthH + bladeH * 0.55, gz + Math.sin(ang) * lean * 0.45],
            [gx + Math.cos(ang) * lean, L.plinthH + bladeH, gz + Math.sin(ang) * lean]
        ], [0.022 * S, 0.015 * S, 0.004 * S], lodSeg(6, 4), 5, { profile: 'ribbon', aspect: 0.35 });
        animGroup.add(makeMesh(`sunflower_grass_blade_${gi + 1}`, bladeGeo, matMoss));
    }

    // 2. Sculpted Curved Hero Stem
    const stemPts = [
        [0, L.plinthH * 0.65, 0],
        [-0.035 * S, L.plinthH + L.stemH * 0.28, -0.02 * S],
        [0.025 * S, L.plinthH + L.stemH * 0.62, 0.025 * S],
        [0.01 * S, L.headY - 0.11 * S, L.headZ * 0.58],
        [0, L.headY, L.headZ - 0.03 * S]
    ];
    const stemGeo = makeTaperedTube(
        stemPts,
        [L.rStemBase, L.rStemBase * 0.88, L.rStemMid, L.rStemTop * 1.06, L.rStemTop],
        lodSeg(16, 10), lodSeg(10, 8)
    );
    const mainStem = markNamedPart(makeMesh('sunflower_main_stem', stemGeo, matStem));
    animGroup.add(mainStem);

    // 3. Broad Heart-Shaped Vinyl Leaves + Ladybug Focal Accent
    const leaf2D = [
        [0, 0],
        [0.24 * L.leafScale, -0.04 * L.leafScale],
        [0.44 * L.leafScale, 0.16 * L.leafScale],
        [0.42 * L.leafScale, 0.50 * L.leafScale],
        [0.24 * L.leafScale, 0.82 * L.leafScale],
        [0, 1.06 * L.leafScale],
        [-0.24 * L.leafScale, 0.82 * L.leafScale],
        [-0.42 * L.leafScale, 0.50 * L.leafScale],
        [-0.44 * L.leafScale, 0.16 * L.leafScale],
        [-0.24 * L.leafScale, -0.04 * L.leafScale]
    ];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leaf2D, 0.032 * S, 0.014 * S, {
        axis: 'y', cornerRadius: 0.04 * L.leafScale, cornerSegments: 3, bevelSegments: 2
    }));

    const leafSpecs = [
        { name: 'sunflower_leaf_low_l', yFrac: 0.30, stemX: -0.028 * S, stemZ: -0.012 * S, yaw: 0.92, pitch: 0.52, roll: 0.16, sc: 1.08, hasBug: true },
        { name: 'sunflower_leaf_mid_r', yFrac: 0.54, stemX: 0.015 * S, stemZ: 0.012 * S, yaw: -1.05, pitch: 0.44, roll: -0.14, sc: 0.98, hasBug: false },
        { name: 'sunflower_leaf_high_b', yFrac: 0.72, stemX: 0.018 * S, stemZ: 0.035 * S, yaw: 2.82, pitch: 0.36, roll: 0.08, sc: 0.84, hasBug: false }
    ];

    let leafPerchPos = [0.24 * S, L.plinthH + L.stemH * 0.56, 0.14 * S];

    for (const lf of leafSpecs) {
        const ly = L.plinthH + L.stemH * lf.yFrac;
        const leafNode = makeGroup(`${lf.name}_grp`);
        leafNode.position.set(lf.stemX, ly, lf.stemZ);
        leafNode.rotation.set(0, lf.yaw, 0);
        animGroup.add(leafNode);

        // Node collar around stem
        const collar = makeMesh(`${lf.name}_collar`, makeSmoothBlob(L.rStemMid * 1.24, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.05 }), matCalyx);
        leafNode.add(collar);

        // Petiole stalk connecting stem to leaf base
        const petLen = 0.13 * S * lf.sc;
        const petGeo = makeTaperedTube([
            [0, 0, -0.015 * S],
            [0, 0.03 * S * lf.sc, petLen * 0.52],
            [0, 0.012 * S * lf.sc, petLen + 0.02 * S]
        ], [0.022 * S * lf.sc, 0.018 * S * lf.sc, 0.015 * S * lf.sc], 6, 6);
        leafNode.add(makeMesh(`${lf.name}_petiole`, petGeo, matStem));

        const bladeHost = makeGroup(`${lf.name}_blade_host`);
        bladeHost.position.set(0, 0.012 * S * lf.sc, petLen);
        bladeHost.rotation.set(lf.pitch, 0, lf.roll);
        leafNode.add(bladeHost);

        const bladeMesh = markNamedPart(makeMesh(lf.name, leafGeo, matLeaf));
        bladeMesh.scale.set(lf.sc, lf.sc, lf.sc);
        bladeHost.add(bladeMesh);

        // Raised central midrib vein
        const veinGeo = makeTaperedTube([
            [0, 0.016 * S * lf.sc, 0.01 * S],
            [0, 0.019 * S * lf.sc, 0.48 * L.leafScale * lf.sc],
            [0, 0.015 * S * lf.sc, 0.90 * L.leafScale * lf.sc]
        ], [0.012 * S * lf.sc, 0.009 * S * lf.sc, 0.004 * S * lf.sc], 6, 5);
        bladeHost.add(makeMesh(`${lf.name}_vein`, veinGeo, matCalyx));

        if (lf.hasBug) {
            const bugGrp = makeGroup('sunflower_ladybug_grp');
            bugGrp.position.set(0.065 * L.leafScale * lf.sc, 0.020 * S * lf.sc, 0.52 * L.leafScale * lf.sc);
            bugGrp.rotation.y = -0.35;
            bladeHost.add(bugGrp);
            const bugShell = markNamedPart(makeMesh('sunflower_ladybug_shell', makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.92, scaleY: 0.68, scaleZ: 1.15 }), matBugRed));
            bugShell.position.set(0, 0.010 * S, 0);
            const bugHead = makeMesh('sunflower_ladybug_head', makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.0, scaleY: 0.8, scaleZ: 0.9 }), matBugDark);
            bugHead.position.set(0, 0.008 * S, 0.024 * S);
            bugGrp.add(bugShell, bugHead);
            for (const [si, sx, sz] of [[1, 0.012 * S, 0.004 * S], [2, -0.012 * S, 0.004 * S], [3, 0.009 * S, -0.012 * S], [4, -0.009 * S, -0.012 * S]]) {
                const spot = makeMesh(`ladybug_spot_${si}`, makeSmoothBlob(0.0055 * S, { wSeg: 6, hSeg: 5, amp: 0.01 }), matBugDark);
                spot.position.set(sx, 0.022 * S, sz);
                bugGrp.add(spot);
            }
        } else if (lf.name === 'sunflower_leaf_mid_r') {
            leafPerchPos = [
                lf.stemX + Math.sin(lf.yaw) * (petLen + 0.16 * L.leafScale),
                ly + 0.02 * S,
                lf.stemZ + Math.cos(lf.yaw) * (petLen + 0.16 * L.leafScale)
            ];
        }
    }
    leafGeo.dispose();

    // 4. Hero Sunflower Head (Front + Back 3/4 Detailed)
    const bloomGroup = makeGroup('sunflower_bloom_head');
    bloomGroup.position.set(0, L.headY, L.headZ);
    bloomGroup.rotation.set(-0.24, 0, 0.04);
    animGroup.add(bloomGroup);

    // Sculpted green calyx cup on the back (-Z)
    const calyxGeo = makeLatheProfile([
        [0, -L.calyxDepth],
        [L.rStemTop * 1.12, -L.calyxDepth * 0.92],
        [L.rDisc * 0.56, -L.calyxDepth * 0.62],
        [L.rDisc * 0.96, -L.calyxDepth * 0.18],
        [L.rDisc * 1.02, 0.012 * L.bS],
        [0, 0.012 * L.bS]
    ], lodSeg(20, 12));
    calyxGeo.rotateX(Math.PI * 0.5);
    const calyxMesh = markNamedPart(makeMesh('sunflower_calyx_cup', calyxGeo, matCalyx));
    bloomGroup.add(calyxMesh);

    // 10 Sculpted Sepal Bracts cupping the back of the petals
    const sepal2D = [
        [0, 0],
        [0.036 * L.bS, 0.025 * L.bS],
        [0.032 * L.bS, 0.085 * L.bS],
        [0, 0.145 * L.bS],
        [-0.032 * L.bS, 0.085 * L.bS],
        [-0.036 * L.bS, 0.025 * L.bS]
    ];
    const sepalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sepal2D, 0.016 * L.bS, 0.005 * L.bS, {
        axis: 'z', cornerRadius: 0.01 * L.bS, cornerSegments: 2, bevelSegments: 1
    }));
    const sepalCount = 10;
    for (let si = 0; si < sepalCount; si++) {
        const ang = (si / sepalCount) * Math.PI * 2 + 0.15;
        const sepPivot = makeGroup(`sunflower_sepal_grp_${si + 1}`);
        sepPivot.rotation.z = ang;
        bloomGroup.add(sepPivot);
        const sepMesh = makeMesh(`sunflower_sepal_${si + 1}`, sepalGeo, matCalyx);
        sepMesh.position.set(0, L.rDisc * 0.86, -L.calyxDepth * 0.34);
        sepMesh.rotation.x = -0.58 + (rand() - 0.5) * 0.08;
        sepPivot.add(sepMesh);
    }
    sepalGeo.dispose();

    // Central Domed Seed Disc (+Z front face)
    const discGeo = makeLatheProfile([
        [0, -0.02 * L.bS],
        [L.rDisc * 0.96, -0.02 * L.bS],
        [L.rDisc, L.discThick * 0.25],
        [L.rDisc * 0.94, L.discThick * 0.68],
        [L.rDisc * 0.66, L.discThick * 0.92],
        [0, L.discThick]
    ], lodSeg(24, 14));
    discGeo.rotateX(Math.PI * 0.5);
    const seedDisc = markNamedPart(makeMesh('sunflower_seed_disc', discGeo, matDisc));
    seedDisc.position.set(0, 0, 0.01 * L.bS);
    bloomGroup.add(seedDisc);

    // 512px Circular Fibonacci Seed Spiral Canvas Decal mounted cleanly on seed disc
    const seedDecalMat = makeCanvasDecal('mat_sf_seed_spiral_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.47;
        const bgGrad = ctx2d.createRadialGradient(cx, cy, rMax * 0.1, cx, cy, rMax);
        bgGrad.addColorStop(0, '#361D10');
        bgGrad.addColorStop(0.72, '#4E2D1A');
        bgGrad.addColorStop(0.92, '#734522');
        bgGrad.addColorStop(1, '#B87A28');
        ctx2d.fillStyle = bgGrad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx2d.fill();

        const goldenAngle = 2.399963229728653;
        const totalSeeds = 140;
        for (let k = 1; k <= totalSeeds; k++) {
            const frac = Math.sqrt(k / totalSeeds);
            const rr = frac * rMax * 0.88;
            const th = k * goldenAngle;
            const px = cx + Math.cos(th) * rr;
            const py = cy + Math.sin(th) * rr;
            const seedR = (6 + frac * 7.5);
            ctx2d.fillStyle = frac > 0.78 ? '#D49A3A' : (k % 2 === 0 ? '#683E24' : '#3E2212');
            ctx2d.beginPath();
            ctx2d.arc(px, py, seedR, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = frac > 0.78 ? '#FFE07D' : '#855331';
            ctx2d.beginPath();
            ctx2d.arc(px - seedR * 0.25, py - seedR * 0.25, seedR * 0.38, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 512, height: 512, roughness: 0.76, metalness: 0.02, clipCircle: true });
    mountSurfaceDecal('sunflower_seed_spiral_decal', seedDisc, seedDecalMat, [L.rDisc * 1.72, L.rDisc * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * L.bS, conformToSurface: 'auto', parent: bloomGroup
    });

    // Localized Golden Pollen Bead Ring (<= 10% accent emissive area)
    const pollenGeo = makeSmoothBlob(0.018 * L.bS, { wSeg: 8, hSeg: 6, amp: 0.06 });
    const pollenCount = 12;
    for (let pi = 0; pi < pollenCount; pi++) {
        const ang = (pi / pollenCount) * Math.PI * 2;
        const bead = makeMesh(`sunflower_pollen_bead_${pi + 1}`, pollenGeo, matPollen, false);
        bead.position.set(
            Math.cos(ang) * L.rDisc * 0.84,
            Math.sin(ang) * L.rDisc * 0.84,
            L.discThick * 0.74
        );
        bloomGroup.add(bead);
    }
    pollenGeo.dispose();

    // Double-Layered Chunky Vinyl Petals (Outer + Inner Offset Tiers)
    const outerPetal2D = [
        [0, 0],
        [L.petalOuterW * 0.46, L.petalOuterLen * 0.18],
        [L.petalOuterW * 0.56, L.petalOuterLen * 0.52],
        [L.petalOuterW * 0.36, L.petalOuterLen * 0.84],
        [0, L.petalOuterLen],
        [-L.petalOuterW * 0.36, L.petalOuterLen * 0.84],
        [-L.petalOuterW * 0.56, L.petalOuterLen * 0.52],
        [-L.petalOuterW * 0.46, L.petalOuterLen * 0.18]
    ];
    const outerPetalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPetal2D, 0.024 * L.bS, 0.009 * L.bS, {
        axis: 'z', cornerRadius: 0.018 * L.bS, cornerSegments: 2, bevelSegments: 2
    }));

    const innerPetal2D = [
        [0, 0],
        [L.petalInnerW * 0.45, L.petalInnerLen * 0.20],
        [L.petalInnerW * 0.54, L.petalInnerLen * 0.54],
        [L.petalInnerW * 0.34, L.petalInnerLen * 0.85],
        [0, L.petalInnerLen],
        [-L.petalInnerW * 0.34, L.petalInnerLen * 0.85],
        [-L.petalInnerW * 0.54, L.petalInnerLen * 0.54],
        [-L.petalInnerW * 0.45, L.petalInnerLen * 0.20]
    ];
    const innerPetalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerPetal2D, 0.020 * L.bS, 0.008 * L.bS, {
        axis: 'z', cornerRadius: 0.015 * L.bS, cornerSegments: 2, bevelSegments: 2
    }));

    const petalCount = 14;
    for (let k = 0; k < petalCount; k++) {
        const angOuter = (k / petalCount) * Math.PI * 2;
        const pOuterGrp = makeGroup(`sunflower_petal_outer_grp_${k + 1}`);
        pOuterGrp.rotation.z = angOuter;
        bloomGroup.add(pOuterGrp);
        const pOuter = makeMesh(`sunflower_petal_outer_${k + 1}`, outerPetalGeo, matPetalOuter);
        pOuter.position.set(0, L.rDisc * 0.82, -0.010 * L.bS);
        pOuter.rotation.x = -0.14 + (rand() - 0.5) * 0.07;
        pOuterGrp.add(pOuter);

        const angInner = angOuter + Math.PI / petalCount;
        const pInnerGrp = makeGroup(`sunflower_petal_inner_grp_${k + 1}`);
        pInnerGrp.rotation.z = angInner;
        bloomGroup.add(pInnerGrp);
        const pInner = makeMesh(`sunflower_petal_inner_${k + 1}`, innerPetalGeo, matPetalInner);
        pInner.position.set(0, L.rDisc * 0.80, 0.020 * L.bS);
        pInner.rotation.x = 0.08 + (rand() - 0.5) * 0.06;
        pInnerGrp.add(pInner);
    }
    outerPetalGeo.dispose();
    innerPetalGeo.dispose();

    // 5. Optional Asymmetric Side Bud, Baby Sprout, Pebbles & Dewdrops (Structure Knob)
    if (hasSideBudAndMoss) {
        const budBaseY = L.plinthH + L.stemH * 0.36;
        const budTip = [0.30 * S, budBaseY + 0.40 * S, 0.11 * S];
        const budStemGeo = makeTaperedTube([
            [-0.01 * S, budBaseY, 0],
            [0.14 * S, budBaseY + 0.14 * S, 0.05 * S],
            [0.26 * S, budBaseY + 0.29 * S, 0.09 * S],
            budTip
        ], [0.030 * S, 0.024 * S, 0.020 * S, 0.018 * S], 10, 7);
        animGroup.add(markNamedPart(makeMesh('sunflower_side_bud_stem', budStemGeo, matStem)));

        const budHead = makeGroup('sunflower_side_bud_head');
        budHead.position.set(budTip[0], budTip[1], budTip[2]);
        budHead.rotation.set(0.32, 0.42, -0.35);
        animGroup.add(budHead);

        const rBud = 0.085 * L.bS;
        const budCalyxGeo = makeLatheProfile([
            [0, -0.05 * L.bS],
            [rBud * 0.45, -0.04 * L.bS],
            [rBud * 0.96, 0.01 * L.bS],
            [rBud * 0.88, 0.06 * L.bS],
            [0, 0.06 * L.bS]
        ], 12);
        budHead.add(markNamedPart(makeMesh('sunflower_side_bud_calyx', budCalyxGeo, matCalyx)));

        const budCore = makeMesh('sunflower_side_bud_core', makeSmoothBlob(rBud * 0.62, { wSeg: 10, hSeg: 8, amp: 0.05, scaleY: 0.85 }), matDisc);
        budCore.position.set(0, 0.055 * L.bS, 0);
        budHead.add(budCore);

        const budPetal2D = [
            [0, 0],
            [0.032 * L.bS, 0.025 * L.bS],
            [0.026 * L.bS, 0.085 * L.bS],
            [0, 0.115 * L.bS],
            [-0.026 * L.bS, 0.085 * L.bS],
            [-0.032 * L.bS, 0.025 * L.bS]
        ];
        const budPetalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(budPetal2D, 0.014 * L.bS, 0.005 * L.bS, {
            axis: 'z', cornerRadius: 0.008 * L.bS, cornerSegments: 2, bevelSegments: 1
        }));
        for (let bi = 0; bi < 6; bi++) {
            const bAng = (bi / 6) * Math.PI * 2;
            const bpGrp = makeGroup(`sunflower_bud_petal_grp_${bi + 1}`);
            bpGrp.rotation.y = bAng;
            budHead.add(bpGrp);
            const bp = makeMesh(`sunflower_bud_petal_${bi + 1}`, budPetalGeo, bi % 2 === 0 ? matPetalOuter : matPetalInner);
            bp.position.set(0, 0.032 * L.bS, rBud * 0.72);
            bp.rotation.x = -0.45;
            bpGrp.add(bp);
        }
        budPetalGeo.dispose();

        // Companion miniature sprout on opposite plinth side
        const sprX = -0.20 * S, sprZ = 0.16 * S;
        const sprStemGeo = makeTaperedTube([
            [sprX, L.plinthH * 0.84, sprZ],
            [sprX - 0.02 * S, L.plinthH + 0.08 * S, sprZ + 0.015 * S],
            [sprX - 0.03 * S, L.plinthH + 0.15 * S, sprZ + 0.025 * S]
        ], [0.015 * S, 0.012 * S, 0.009 * S], 6, 6);
        animGroup.add(makeMesh('sunflower_companion_sprout_stem', sprStemGeo, matStem));
        for (const [ci, csgn] of [[1, 1], [2, -1]]) {
            const cot = makeMesh(`sunflower_sprout_leaf_${ci}`, makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.45, scaleY: 0.32, scaleZ: 0.82 }), matLeaf);
            cot.position.set(sprX - 0.03 * S + csgn * 0.038 * S, L.plinthH + 0.155 * S, sprZ + 0.025 * S);
            cot.rotation.z = csgn * -0.28;
            animGroup.add(cot);
        }

        // Clamped mossy pebbles + glossy morning dewdrops on plinth
        const pebbleSpecs = [
            [1, 0.23 * S, 0.17 * S, 0.062 * S, 0.3],
            [2, -0.24 * S, -0.15 * S, 0.072 * S, -0.5],
            [3, 0.16 * S, -0.22 * S, 0.052 * S, 0.8]
        ];
        for (const [pi, px, pz, pr, ry] of pebbleSpecs) {
            const peb = makeMesh(`sunflower_plinth_pebble_${pi}`, makeSmoothBlob(pr, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.95 }), matPebble);
            peb.position.set(px, L.plinthH * 0.96, pz);
            peb.rotation.y = ry;
            animGroup.add(peb);
        }

        const dewGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleY: 0.72 });
        const dew1 = makeMesh('sunflower_dewdrop_1', dewGeo, matDew, false);
        dew1.position.set(0.14 * S, L.plinthH * 1.12, 0.20 * S);
        const dew2 = makeMesh('sunflower_dewdrop_2', dewGeo, matDew, false);
        dew2.position.set(-0.14 * S, L.plinthH * 1.10, -0.16 * S);
        animGroup.add(dew1, dew2);
        dewGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Collider
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('bloom_top', animGroup, [0, L.headY + L.rBloom * 0.92, L.headZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('leaf_perch', animGroup, leafPerchPos, [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_sunflower_main', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}