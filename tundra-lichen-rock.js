// Asset: tundra_lichen_rock | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Sculpted porous permafrost boulder cluster with 3D lichen cushions, pixie-cup rosettes, sedge tufts & optional frost crystals.

export const meta = {
    id: 'tundra_lichen_rock',
    name: 'Tundra Lichen Rock',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_scatter', 'lichen_cover', 'frost_crystals', 'night_bioluminescence'],
    sceneTags: ['rock', 'boulder', 'tundra', 'arctic', 'lichen', 'moss', 'frost', 'scatter', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'slate_chartreuse', options: ['slate_chartreuse', 'basalt_rust', 'glacial_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rockHeight: { type: 'number', group: 'proportion', default: 0.85, min: 0.55, max: 1.20, step: 0.05 },
        lichenDensity: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'overgrown'] },
        hasFrostCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Chartreuse Tundra Boulder',
            values: { colorway: 'slate_chartreuse', accentColor: '', rockHeight: 0.85, lichenDensity: 'lush', hasFrostCrystals: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Low Basalt Outcrop',
            values: { colorway: 'basalt_rust', accentColor: '', rockHeight: 0.55, lichenDensity: 'sparse', hasFrostCrystals: false, nightMode: false, scale: 0.75 }
        },
        grand_max: {
            label: 'Glacial Overgrown Monolith',
            values: { colorway: 'glacial_teal', accentColor: '', rockHeight: 1.20, lichenDensity: 'overgrown', hasFrostCrystals: true, nightMode: false, scale: 1.30 }
        },
        night_or_state: {
            label: 'Aurora Spore Frost Rock',
            values: { colorway: 'glacial_teal', accentColor: '#42F5E6', rockHeight: 0.90, lichenDensity: 'lush', hasFrostCrystals: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Rust Moss Cairn Stone',
            values: { colorway: 'basalt_rust', accentColor: '#FF9E2C', rockHeight: 1.05, lichenDensity: 'overgrown', hasFrostCrystals: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['arctic_pine_sapling', 'frozen_permafrost_arch', 'tundra_driftwood_cairn', 'glacial_ice_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeImplicitBlob, makeSmoothBlob, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['slate_chartreuse', 'basalt_rust', 'glacial_teal'], 'slate_chartreuse');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rockHeight = clamp(options.rockHeight, 0.55, 1.20, 0.85);
    const lichenDensity = pick(options.lichenDensity, ['sparse', 'lush', 'overgrown'], 'lush');
    const hasFrostCrystals = options.hasFrostCrystals !== undefined ? Boolean(options.hasFrostCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.30, 1.0);

    setAppliedOptions({ colorway, accentColor, rockHeight, lichenDensity, hasFrostCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        slate_chartreuse: {
            stone: '#6B7482',
            stoneDark: '#505865',
            earth: '#5D564E',
            lichen: '#A4C654',
            lichenCup: '#C8DA73',
            snow: '#EAF3FA',
            grassBase: '#586646',
            grassTip: '#B8AD6A',
            crystal: '#9CE3F8',
            glow: '#72F7D4'
        },
        basalt_rust: {
            stone: '#585D66',
            stoneDark: '#3F444D',
            earth: '#574E45',
            lichen: '#D47B3A',
            lichenCup: '#E8A556',
            snow: '#EBF0F5',
            grassBase: '#635A43',
            grassTip: '#C9985A',
            crystal: '#A6D8F0',
            glow: '#FFB347'
        },
        glacial_teal: {
            stone: '#617485',
            stoneDark: '#475868',
            earth: '#525E66',
            lichen: '#76BFA3',
            lichenCup: '#A5DEC6',
            snow: '#EEF7FC',
            grassBase: '#4A6862',
            grassTip: '#9CC7B8',
            crystal: '#86E5FF',
            glow: '#42F5E6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.slate_chartreuse;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rockH: rockHeight * S,
        baseW: 1.24 * S,
        baseD: 1.12 * S,
        moundH: 0.16 * S,
        rMain: 0.44 * S,
        rWest: 0.28 * S,
        rEast: 0.25 * S,
        rRear: 0.27 * S
    });

    const matStone = makeMat('mat_tundra_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'cool', aoBottom: 0.62, aoTop: 1.0
    });
    const matStoneDark = makeMat('mat_tundra_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.92, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle',
        aoMode: 'cool', aoBottom: 0.58, aoTop: 0.98
    });
    const matEarth = makeMat('mat_tundra_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.92, metalness: 0.01,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.56, aoTop: 0.96
    });
    const matLichen = makeMat('mat_tundra_lichen', 'organic_skin', {
        color: pal.lichen, roughness: 0.78, metalness: 0.02,
        microKind: 'cork', aoMode: 'warm', aoBottom: 0.68, aoTop: 1.02
    });
    const matLichenCup = makeMat('mat_tundra_lichen_cup', 'secondary_trim', {
        color: pal.lichenCup, roughness: 0.66, metalness: 0.03,
        aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
    });
    const matSnow = makeMat('mat_tundra_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.54, metalness: 0.04,
        aoMode: 'cool', aoBottom: 0.76, aoTop: 1.04
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 41, baseColor: pal.grassBase, tipColor: pal.grassTip
    });
    const matGrass = makeMat('mat_tundra_foliage', 'cloth_accent', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35,
        side: THREE.DoubleSide, roughness: 0.76, metalness: 0.02,
        aoBottom: 0.48, aoTop: 1.02
    });
    const matCrystal = makeMat('mat_tundra_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18,
        hdrMetalness: 0.35, hdrClearcoat: 0.90, hdrClearcoatRoughness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    const matSpore = makeMat('mat_tundra_spore', 'emissive_core', {
        color: glowHex, roughness: 0.20, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.slate_chartreuse;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tundra_stone) matByName.mat_tundra_stone.color.set(p.stone);
        if (matByName.mat_tundra_stone_dark) matByName.mat_tundra_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_tundra_earth) matByName.mat_tundra_earth.color.set(p.earth);
        if (matByName.mat_tundra_lichen) matByName.mat_tundra_lichen.color.set(p.lichen);
        if (matByName.mat_tundra_lichen_cup) matByName.mat_tundra_lichen_cup.color.set(p.lichenCup);
        if (matByName.mat_tundra_snow) matByName.mat_tundra_snow.color.set(p.snow);
        if (matByName.mat_tundra_crystal) {
            matByName.mat_tundra_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_tundra_crystal, g, 0.08);
            setNightEmissive(matByName.mat_tundra_crystal, g, 0.65);
        }
        if (matByName.mat_tundra_spore) {
            matByName.mat_tundra_spore.color.set(g);
            setDayEmissive(matByName.mat_tundra_spore, g, 0.18);
            setNightEmissive(matByName.mat_tundra_spore, g, 1.45);
        }
    });

    // 1. Grounded permafrost earth mound (bottom strictly at y = 0)
    const moundGeo = makeSmoothBlob(0.56 * S, {
        wSeg: lodSeg(16, 10), hSeg: lodSeg(10, 8),
        amp: 0.09, freq: 2.3, scaleX: 1.18, scaleY: 0.24, scaleZ: 1.08, seed: 11
    });
    moundGeo.computeBoundingBox();
    moundGeo.translate(0, -moundGeo.boundingBox.min.y, 0);
    const earthMound = markNamedPart(makeMesh('tundra_earth_mound', moundGeo, matEarth));
    earthMound.position.set(0, 0, 0);
    animGroup.add(earthMound);

    // 2. Primary sculpted hero boulder (porous chiseled monolith via makeImplicitBlob + makeFaceted)
    const hScale = L.rockH / (0.85 * S);
    const mainBlobRaw = makeImplicitBlob([
        { op: 'add', pos: [-0.04 * S, 0.34 * S * hScale, 0.02 * S], r: [0.40 * S, 0.36 * S * hScale, 0.36 * S] },
        { op: 'add', pos: [-0.14 * S, 0.56 * S * hScale, -0.04 * S], r: [0.26 * S, 0.28 * S * hScale, 0.25 * S] },
        { op: 'add', pos: [0.20 * S, 0.28 * S * hScale, 0.08 * S], r: [0.27 * S, 0.23 * S * hScale, 0.26 * S] },
        { op: 'add', pos: [0.06 * S, 0.38 * S * hScale, -0.18 * S], r: [0.25 * S, 0.27 * S * hScale, 0.23 * S] },
        { op: 'sub', pos: [0.26 * S, 0.48 * S * hScale, 0.22 * S], r: 0.16 * S }
    ], {
        resolution: lodSeg(22, 14),
        blend: 0.13 * S,
        noiseAmp: 0.026 * S,
        noiseFreq: 3.2,
        creaseAO: 0.26,
        seed: 23
    });
    mainBlobRaw.computeBoundingBox();
    mainBlobRaw.translate(0, -mainBlobRaw.boundingBox.min.y + 0.04 * S, 0);
    const mainGeo = bakeConvexEdgeHighlight(makeFaceted(mainBlobRaw), 0.14, 0.30);
    const mainBoulder = markNamedPart(makeMesh('tundra_main_boulder', mainGeo, matStone));
    mainBoulder.position.set(0, 0, 0);
    animGroup.add(mainBoulder);

    // 3. Secondary companion boulders (front-west, east shelf, rear buttress for 4-view silhouette)
    const westRaw = makeSmoothBlob(L.rWest, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 6),
        amp: 0.14, freq: 2.6, scaleX: 1.15, scaleY: 0.86 * Math.sqrt(hScale), scaleZ: 1.05, seed: 31
    });
    westRaw.computeBoundingBox();
    westRaw.translate(0, -westRaw.boundingBox.min.y + 0.03 * S, 0);
    const boulderWest = markNamedPart(makeMesh('tundra_boulder_west', bakeConvexEdgeHighlight(makeFaceted(westRaw), 0.12, 0.32), matStoneDark));
    boulderWest.position.set(-0.38 * S, 0, 0.20 * S);
    boulderWest.rotation.set(0.05, 0.42, -0.08);
    animGroup.add(boulderWest);

    const eastRaw = makeSmoothBlob(L.rEast, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 6),
        amp: 0.15, freq: 2.4, scaleX: 1.24, scaleY: 0.72 * Math.sqrt(hScale), scaleZ: 0.96, seed: 37
    });
    eastRaw.computeBoundingBox();
    eastRaw.translate(0, -eastRaw.boundingBox.min.y + 0.03 * S, 0);
    const boulderEast = markNamedPart(makeMesh('tundra_boulder_east', bakeConvexEdgeHighlight(makeFaceted(eastRaw), 0.12, 0.32), matStone));
    boulderEast.position.set(0.39 * S, 0, -0.06 * S);
    boulderEast.rotation.set(-0.04, -0.58, 0.07);
    animGroup.add(boulderEast);

    const rearRaw = makeSmoothBlob(L.rRear, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 6),
        amp: 0.14, freq: 2.8, scaleX: 1.12, scaleY: 0.94 * Math.sqrt(hScale), scaleZ: 1.08, seed: 43
    });
    rearRaw.computeBoundingBox();
    rearRaw.translate(0, -rearRaw.boundingBox.min.y + 0.03 * S, 0);
    const boulderRear = markNamedPart(makeMesh('tundra_boulder_rear', bakeConvexEdgeHighlight(makeFaceted(rearRaw), 0.12, 0.32), matStoneDark));
    boulderRear.position.set(-0.08 * S, 0, -0.34 * S);
    boulderRear.rotation.set(-0.06, 0.25, 0.04);
    animGroup.add(boulderRear);

    // 4. Wind-swept vinyl snow caps & base drifts
    const snowCapGeo = makeSmoothBlob(0.24 * S, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6),
        amp: 0.10, freq: 2.2, scaleX: 1.26, scaleY: 0.42, scaleZ: 1.14, seed: 51
    });
    const snowCapTop = markNamedPart(makeMesh('tundra_snow_cap_top', snowCapGeo, matSnow));
    snowCapTop.position.set(-0.13 * S, L.rockH * 0.88, -0.04 * S);
    snowCapTop.rotation.set(0.10, 0.22, -0.14);
    animGroup.add(snowCapTop);

    const driftGeo = makeSmoothBlob(0.22 * S, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6),
        amp: 0.11, freq: 2.0, scaleX: 1.45, scaleY: 0.36, scaleZ: 0.92, seed: 59
    });
    const snowDriftFront = makeMesh('tundra_snow_drift_front', driftGeo, matSnow);
    snowDriftFront.position.set(0.16 * S, 0.11 * S, 0.37 * S);
    snowDriftFront.rotation.set(0.14, -0.35, -0.05);
    const snowDriftRear = makeMesh('tundra_snow_drift_rear', driftGeo, matSnow);
    snowDriftRear.position.set(0.22 * S, 0.10 * S, -0.34 * S);
    snowDriftRear.rotation.set(-0.12, 0.62, 0.06);
    animGroup.add(snowDriftFront, snowDriftRear);
    driftGeo.dispose();

    // 5. Crustose map-lichen 512px procedural decal conformed to main boulder
    const lichenDecalMat = makeCanvasDecal('mat_tundra_lichen_crust', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        const patches = [
            [0.48, 0.46, 0.34, pal.lichen, 0.92],
            [0.34, 0.58, 0.22, pal.lichenCup, 0.88],
            [0.64, 0.38, 0.20, pal.lichenCup, 0.86],
            [0.58, 0.62, 0.18, pal.lichen, 0.90]
        ];
        for (const [px, py, pr, col, alpha] of patches) {
            ctx2d.save();
            ctx2d.globalAlpha = alpha;
            ctx2d.fillStyle = col;
            ctx2d.beginPath();
            ctx2d.arc(px * w, py * h, pr * w, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = pal.stoneDark;
            ctx2d.lineWidth = w * 0.018;
            ctx2d.stroke();
            ctx2d.restore();
        }
        ctx2d.fillStyle = pal.snow;
        ctx2d.globalAlpha = 0.55;
        for (let k = 0; k < 18; k++) {
            const ang = (k / 18) * Math.PI * 2 + 0.3;
            const dist = (0.08 + (k % 4) * 0.065) * w;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(ang) * dist, cy + Math.sin(ang) * dist, (0.012 + (k % 3) * 0.008) * w, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 512, height: 512, roughness: 0.78, metalness: 0.02, clipCircle: true });
    mountSurfaceDecal('tundra_lichen_crust_decal', mainBoulder, lichenDecalMat, [0.34 * S, 0.34 * S], {
        face: '+z', shape: 'circle', offsetUV: [-0.04 * S, 0.04 * S],
        surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 6. 3D Sculpted Lichen Cushions (structure knob: sparse / lush / overgrown)
    const lichenSpecs = [
        // Core 3 cushions (always present)
        { name: 'lichen_pad_crown', pos: [-0.24 * S, L.rockH * 0.74, 0.12 * S], rot: [0.35, 0.25, 0.42], r: 0.14 * S, sx: 1.25, sy: 0.42, sz: 1.05 },
        { name: 'lichen_pad_west_top', pos: [-0.36 * S, 0.34 * S * Math.sqrt(hScale), 0.22 * S], rot: [0.22, -0.30, 0.28], r: 0.15 * S, sx: 1.22, sy: 0.38, sz: 1.12 },
        { name: 'lichen_pad_rear_shelf', pos: [-0.04 * S, 0.44 * S * Math.sqrt(hScale), -0.32 * S], rot: [-0.38, 0.18, -0.12], r: 0.14 * S, sx: 1.30, sy: 0.40, sz: 1.02 },
        // Lush tier (+3 cushions)
        { name: 'lichen_pad_front_ledge', pos: [0.14 * S, 0.38 * S * hScale, 0.27 * S], rot: [0.46, 0.12, -0.22], r: 0.13 * S, sx: 1.18, sy: 0.38, sz: 0.96 },
        { name: 'lichen_pad_east_flank', pos: [0.38 * S, 0.29 * S * Math.sqrt(hScale), -0.02 * S], rot: [0.12, 0.40, -0.34], r: 0.13 * S, sx: 1.16, sy: 0.40, sz: 1.15 },
        { name: 'lichen_pad_mid_saddle', pos: [0.06 * S, L.rockH * 0.64, -0.14 * S], rot: [-0.24, -0.20, -0.26], r: 0.12 * S, sx: 1.20, sy: 0.36, sz: 1.08 },
        // Overgrown tier (+3 plush cushions)
        { name: 'lichen_pad_west_skirt', pos: [-0.47 * S, 0.17 * S, 0.04 * S], rot: [0.18, 0.52, 0.56], r: 0.12 * S, sx: 1.15, sy: 0.44, sz: 1.22 },
        { name: 'lichen_pad_east_front', pos: [0.33 * S, 0.20 * S, 0.20 * S], rot: [0.34, -0.45, -0.38], r: 0.11 * S, sx: 1.14, sy: 0.42, sz: 1.04 },
        { name: 'lichen_pad_rear_base', pos: [-0.26 * S, 0.22 * S, -0.36 * S], rot: [-0.32, -0.28, 0.24], r: 0.13 * S, sx: 1.26, sy: 0.40, sz: 1.06 }
    ];
    const lichenCount = lichenDensity === 'sparse' ? 3 : (lichenDensity === 'lush' ? 6 : 9);
    for (let i = 0; i < lichenCount; i++) {
        const sp = lichenSpecs[i];
        const padGeo = makeSmoothBlob(sp.r, {
            wSeg: lodSeg(10, 7), hSeg: lodSeg(7, 5),
            amp: 0.16, freq: 3.1, scaleX: sp.sx, scaleY: sp.sy, scaleZ: sp.sz, seed: 71 + i * 7
        });
        const padMesh = markNamedPart(makeMesh(sp.name, padGeo, i % 3 === 1 ? matLichenCup : matLichen));
        padMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        padMesh.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
        animGroup.add(padMesh);
    }

    // 7. Pixie-cup lichen rosettes (Cladonia trumpets, lush & overgrown)
    if (lichenDensity !== 'sparse') {
        const cupGeo = makeLatheProfile([
            [0.0, 0.0],
            [0.018 * S, 0.004 * S],
            [0.012 * S, 0.036 * S],
            [0.036 * S, 0.072 * S],
            [0.032 * S, 0.082 * S],
            [0.016 * S, 0.068 * S],
            [0.0, 0.062 * S]
        ], lodSeg(9, 6));
        const cupSpots = [
            [-0.22 * S, L.rockH * 0.77, 0.14 * S, 0.16, 0.24],
            [-0.33 * S, 0.37 * S * Math.sqrt(hScale), 0.25 * S, 0.12, -0.18],
            [-0.06 * S, 0.47 * S * Math.sqrt(hScale), -0.30 * S, -0.18, 0.10],
            [0.16 * S, 0.41 * S * hScale, 0.26 * S, 0.22, -0.15],
            [0.36 * S, 0.32 * S * Math.sqrt(hScale), -0.01 * S, 0.10, -0.26],
            [-0.25 * S, 0.25 * S, -0.34 * S, -0.16, 0.20]
        ];
        const cupCount = lichenDensity === 'overgrown' ? 6 : 3;
        for (let i = 0; i < cupCount; i++) {
            const [cx, cy, cz, rx, rz] = cupSpots[i];
            const cup = makeMesh(`lichen_pixie_cup_${i + 1}`, cupGeo, matLichenCup);
            cup.position.set(cx, cy - 0.012 * S, cz);
            cup.rotation.set(rx, rand() * Math.PI * 2, rz);
            const cScale = 0.85 + (i % 3) * 0.22;
            cup.scale.set(cScale, cScale, cScale);
            animGroup.add(cup);
        }
        cupGeo.dispose();
    }

    // 8. Localized bioluminescent lichen spore beads (<= 10% night accent)
    const sporeGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.1, scaleY: 0.75, scaleZ: 1.1, seed: 97 });
    const sporePositions = [
        [-0.20 * S, L.rockH * 0.78, 0.16 * S],
        [-0.39 * S, 0.36 * S * Math.sqrt(hScale), 0.18 * S],
        [0.02 * S, 0.46 * S * Math.sqrt(hScale), -0.34 * S]
    ];
    for (let i = 0; i < sporePositions.length; i++) {
        const [sx, sy, sz] = sporePositions[i];
        const spore = makeMesh(`lichen_spore_node_${i + 1}`, sporeGeo, matSpore, false);
        spore.position.set(sx, sy, sz);
        animGroup.add(spore);
    }
    sporeGeo.dispose();

    // 9. Optional asymmetric frost crystal clusters (hasFrostCrystals structure knob)
    if (hasFrostCrystals) {
        const crystalSpecs = [
            // Hero east shoulder cluster
            { name: 'frost_crystal_hero', pos: [0.25 * S, 0.38 * S * hScale, 0.04 * S], rot: [0.16, 0.25, -0.44], r: 0.068 * S, h: 0.34 * S },
            { name: 'frost_crystal_east_a', pos: [0.30 * S, 0.33 * S * hScale, 0.12 * S], rot: [0.34, -0.40, -0.62], r: 0.048 * S, h: 0.23 * S },
            { name: 'frost_crystal_east_b', pos: [0.22 * S, 0.35 * S * hScale, -0.05 * S], rot: [-0.26, 0.52, -0.32], r: 0.044 * S, h: 0.20 * S },
            // Counter-balance rear-west frost shard pair
            { name: 'frost_crystal_rear_a', pos: [-0.22 * S, 0.30 * S * Math.sqrt(hScale), -0.26 * S], rot: [-0.38, 0.30, 0.36], r: 0.052 * S, h: 0.24 * S },
            { name: 'frost_crystal_rear_b', pos: [-0.17 * S, 0.26 * S * Math.sqrt(hScale), -0.33 * S], rot: [-0.52, -0.22, 0.20], r: 0.036 * S, h: 0.16 * S }
        ];
        for (const cs of crystalSpecs) {
            const rawCry = makeLatheProfile([
                [0.0, 0.0],
                [cs.r * 0.92, cs.h * 0.06],
                [cs.r, cs.h * 0.70],
                [cs.r * 0.62, cs.h * 0.86],
                [0.0, cs.h]
            ], 6);
            const cryGeo = bakeConvexEdgeHighlight(makeFaceted(rawCry), 0.18, 0.26);
            const cryMesh = markNamedPart(makeMesh(cs.name, cryGeo, matCrystal));
            cryMesh.position.set(cs.pos[0], cs.pos[1] - 0.04 * S, cs.pos[2]);
            cryMesh.rotation.set(cs.rot[0], cs.rot[1], cs.rot[2]);
            animGroup.add(cryMesh);
        }
    }

    // 10. Grounded perimeter pebbles (4-view base detail, all bottom >= 0.02*S)
    const pebbleDefs = [
        [0.42 * S, 0.28 * S, 0.10 * S, 0.2, 0.4],
        [-0.46 * S, -0.14 * S, 0.11 * S, -0.1, 0.9],
        [0.04 * S, 0.44 * S, 0.085 * S, 0.15, -0.5],
        [-0.30 * S, 0.42 * S, 0.075 * S, -0.12, 0.7],
        [0.34 * S, -0.36 * S, 0.095 * S, 0.08, -0.8]
    ];
    for (let i = 0; i < pebbleDefs.length; i++) {
        const [px, pz, rPebble, rx, ry] = pebbleDefs[i];
        const pebRaw = makeSmoothBlob(rPebble, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.64, scaleZ: 1.05, seed: 121 + i * 11
        });
        pebRaw.computeBoundingBox();
        pebRaw.translate(0, -pebRaw.boundingBox.min.y + 0.02 * S, 0);
        const pebMesh = makeMesh(`tundra_pebble_${i + 1}`, makeFaceted(pebRaw), i % 2 === 0 ? matStoneDark : matStone);
        pebMesh.position.set(px, 0, pz);
        pebMesh.rotation.set(rx, ry, (rand() - 0.5) * 0.14);
        animGroup.add(pebMesh);
    }

    // 11. Hardy arctic sedge / tussock grass clumps nestled around rock base
    const tuftPositions = [
        [-0.22 * S, 0.07 * S, 0.39 * S, 0.22 * S, 0.26 * S, 0.2],
        [0.44 * S, 0.06 * S, 0.16 * S, 0.20 * S, 0.22 * S, 1.3],
        [-0.36 * S, 0.06 * S, -0.28 * S, 0.21 * S, 0.24 * S, -0.9]
    ];
    for (let i = 0; i < tuftPositions.length; i++) {
        const [tx, ty, tz, tw, th, tryRot] = tuftPositions[i];
        const tuft = makeGroundFoliageClump(`tundra_sedge_tuft_${i + 1}`, matGrass, {
            blades: 6, width: tw, height: th, tiltDeg: 24, shadow: false
        });
        tuft.position.set(tx, ty, tz);
        tuft.rotation.y = tryRot;
        animGroup.add(tuft);
    }

    // 12. Standard sockets & analytical colliders
    addSocket('top_stack', animGroup, [-0.12 * S, L.rockH * 0.94, -0.04 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });
    addSocket('front_entry', animGroup, [0, L.moundH * 0.5, L.baseD * 0.52], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([mainBoulder, boulderWest, boulderEast, boulderRear], {
        name: 'col_tundra_rock_main', type: 'box', parentNode: animGroup, layer: 'terrain'
    });
    addAutoCollider(earthMound, {
        name: 'col_tundra_rock_base', type: 'box', parentNode: animGroup, layer: 'terrain'
    });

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