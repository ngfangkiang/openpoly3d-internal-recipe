// Asset: giant_ripe_strawberry | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi giant ripe strawberry diorama on stepped mossy earthen plinth with
// sculpted 3D achenes, 7 draped lofted calyx sepals, curved stem, optional vine/blossoms & dewdrop glow.

export const meta = {
    id: 'giant_ripe_strawberry',
    name: 'Giant Ripe Strawberry',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_diorama', 'night_glow', 'equippable_sockets'],
    sceneTags: ['strawberry', 'fruit', 'giant', 'fairytale', 'nature', 'botanical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ruby_ripe', options: ['ruby_ripe', 'blush_pink', 'golden_sunberry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        berryPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        leafSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasVineAndBlossoms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ruby Ripe Berry',
            values: { colorway: 'ruby_ripe', accentColor: '', berryPlumpness: 1.0, leafSpread: 1.0, hasVineAndBlossoms: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Garden Berry',
            values: { colorway: 'ruby_ripe', accentColor: '', berryPlumpness: 0.85, leafSpread: 0.8, hasVineAndBlossoms: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Blush Harvest',
            values: { colorway: 'blush_pink', accentColor: '', berryPlumpness: 1.2, leafSpread: 1.25, hasVineAndBlossoms: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Moonlit Sunberry',
            values: { colorway: 'golden_sunberry', accentColor: '#FFCE54', berryPlumpness: 1.05, leafSpread: 1.05, hasVineAndBlossoms: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Plump Bare Blush',
            values: { colorway: 'blush_pink', accentColor: '#FF7EB6', berryPlumpness: 1.15, leafSpread: 0.9, hasVineAndBlossoms: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['giant_honeycomb_spire', 'storybook_toadstool_cluster', 'sugar_crystal_arch', 'giant_pumpkin_patch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ruby_ripe', 'blush_pink', 'golden_sunberry'], 'ruby_ripe');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const berryPlumpness = clamp(options.berryPlumpness, 0.85, 1.2, 1.0);
    const leafSpread = clamp(options.leafSpread, 0.8, 1.25, 1.0);
    const hasVineAndBlossoms = options.hasVineAndBlossoms !== undefined ? Boolean(options.hasVineAndBlossoms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, berryPlumpness, leafSpread, hasVineAndBlossoms, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ruby_ripe: {
            berry: '#D92B3A', seed: '#F2C94C', calyx: '#3E8E41', stem: '#4F9A46',
            moss: '#56A846', soil: '#6E4B32', stone: '#868E99', wood: '#8B5E3C',
            blossom: '#FFF7EB', dew: '#7CE8FF', plaqueBg: '#6B4423'
        },
        blush_pink: {
            berry: '#F26B8A', seed: '#FFE082', calyx: '#4A9C58', stem: '#5AA862',
            moss: '#63B353', soil: '#75533A', stone: '#8E94A0', wood: '#946745',
            blossom: '#FFF2F6', dew: '#FFB6D9', plaqueBg: '#7A4C32'
        },
        golden_sunberry: {
            berry: '#E88B28', seed: '#FFF0A6', calyx: '#39804A', stem: '#498F54',
            moss: '#5CA644', soil: '#68472F', stone: '#828A94', wood: '#7E5233',
            blossom: '#FFF9E6', dew: '#FFCE54', plaqueBg: '#633F20'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ruby_ripe;
    const dewHex = resolveHex(accentColor, pal.dew);

    const L = strictLayout({
        S,
        rPlinth: 1.08 * S,
        plinthH: 0.22 * S,
        rMoss: 1.00 * S,
        mossH: 0.07 * S,
        berryBotY: 0.20 * S,
        berryH: 1.48 * S,
        rBerry: 0.68 * berryPlumpness * S,
        rSeed: 0.036 * S,
        seedH: 0.082 * S,
        leafLen: 0.56 * leafSpread * S,
        leafW: 0.19 * S,
        stemH: 0.36 * S,
        rStem: 0.058 * S,
        rDew: 0.052 * S,
        hasVineAndBlossoms
    });

    const evalBerryRadius = (u) => {
        const t = Math.max(0, Math.min(1, u));
        if (t <= 0 || t >= 1) return 0;
        const baseBulge = Math.pow(Math.sin(t * Math.PI), 0.72);
        const shoulderBoost = 0.84 + 0.28 * Math.sin(Math.pow(t, 0.85) * Math.PI);
        const crownPinch = t > 0.78 ? 1 - 0.14 * Math.pow((t - 0.78) / 0.22, 1.5) : 1;
        return L.rBerry * baseBulge * shoulderBoost * crownPinch;
    };

    const matSoil = makeMat('mat_berry_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matMoss = makeMat('mat_berry_moss', 'primary_surface', { color: pal.moss, roughness: 0.85, metalness: 0.02, aoAxis: 'y', aoBottom: 0.58, aoTop: 1.0 });
    const matStone = makeMat('mat_berry_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matWood = makeMat('mat_berry_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matBerry = makeMat('mat_berry_skin', 'organic_skin', {
        color: pal.berry, roughness: 0.34, metalness: 0.04,
        clearcoat: 0.36, clearcoatRoughness: 0.22,
        aoAxis: 'y', aoBottom: 0.62, aoTop: 1.0
    });
    const matSeed = makeMat('mat_berry_seed', 'secondary_trim', { color: pal.seed, roughness: 0.42, metalness: 0.14 });
    const matCalyx = makeMat('mat_berry_calyx', 'primary_surface', { color: pal.calyx, roughness: 0.56, metalness: 0.02, aoAxis: 'y', aoBottom: 0.68, aoTop: 1.0 });
    const matStem = makeMat('mat_berry_stem', 'wood_natural', { color: pal.stem, roughness: 0.64, metalness: 0.02, microKind: 'bark' });
    const matBlossom = makeMat('mat_berry_blossom', 'cloth_accent', { color: pal.blossom, roughness: 0.50, metalness: 0.02 });
    const matDew = makeMat('mat_berry_dew_glow', 'emissive_core', {
        color: dewHex, roughness: 0.10, metalness: 0.08,
        emissive: dewHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: dewHex, dayEmissiveIntensity: 0.18,
        nightEmissive: dewHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ruby_ripe;
        const dHex = rHex(applied.accentColor, p.dew);
        if (matByName.mat_berry_skin) matByName.mat_berry_skin.color.set(p.berry);
        if (matByName.mat_berry_seed) matByName.mat_berry_seed.color.set(p.seed);
        if (matByName.mat_berry_calyx) matByName.mat_berry_calyx.color.set(p.calyx);
        if (matByName.mat_berry_stem) matByName.mat_berry_stem.color.set(p.stem);
        if (matByName.mat_berry_moss) matByName.mat_berry_moss.color.set(p.moss);
        if (matByName.mat_berry_soil) matByName.mat_berry_soil.color.set(p.soil);
        if (matByName.mat_berry_blossom) matByName.mat_berry_blossom.color.set(p.blossom);
        if (matByName.mat_berry_dew_glow) {
            matByName.mat_berry_dew_glow.color.set(dHex);
            setDayEmissive(matByName.mat_berry_dew_glow, dHex, 0.18);
            setNightEmissive(matByName.mat_berry_dew_glow, dHex, 1.55);
        }
    });

    // 1. Stepped Mossy Garden Plinth
    const plinthSoilGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.25],
        [L.rPlinth * 0.98, L.plinthH * 0.78],
        [L.rPlinth * 0.92, L.plinthH],
        [0, L.plinthH]
    ], lodSeg(22, 14));
    const plinthSoil = markNamedPart(makeMesh('garden_plinth_soil', plinthSoilGeo, matSoil));
    animGroup.add(plinthSoil);

    const mossBaseY = L.plinthH - 0.015 * S;
    const plinthMossGeo = makeLatheProfile([
        [0, 0],
        [L.rMoss * 0.96, 0],
        [L.rMoss, L.mossH * 0.45],
        [L.rMoss * 0.90, L.mossH * 0.92],
        [L.rMoss * 0.55, L.mossH],
        [0, L.mossH * 1.05]
    ], lodSeg(22, 14));
    const plinthMoss = markNamedPart(makeMesh('garden_plinth_moss', plinthMossGeo, matMoss));
    plinthMoss.position.set(0, mossBaseY, 0);
    animGroup.add(plinthMoss);

    // Grounded garden pebbles & mossy grass tufts clamped strictly inside plinth radius
    const pebbleAngles = [0.35, 1.48, 2.55, 3.85, 5.10];
    const pebbleBaseGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.32, scaleY: 0.68, scaleZ: 1.08 });
    for (let i = 0; i < pebbleAngles.length; i++) {
        const ang = pebbleAngles[i];
        const dist = L.rMoss * (0.76 + (i % 2) * 0.06);
        const pebble = makeMesh(`garden_pebble_${i + 1}`, pebbleBaseGeo, matStone);
        const sc = 0.85 + (i % 3) * 0.16;
        pebble.scale.set(sc, sc, sc);
        pebble.position.set(Math.cos(ang) * dist, mossBaseY + L.mossH * 0.62, Math.sin(ang) * dist);
        pebble.rotation.set((rand() - 0.5) * 0.12, ang + 0.5, (rand() - 0.5) * 0.12);
        animGroup.add(pebble);
    }
    pebbleBaseGeo.dispose();

    const tuftAngles = [0.92, 2.05, 3.28, 4.58];
    const tuftGeo = makeSmoothBlob(0.13 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.15 });
    for (let i = 0; i < tuftAngles.length; i++) {
        const ang = tuftAngles[i];
        const dist = L.rMoss * 0.72;
        const tuft = makeMesh(`moss_tuft_${i + 1}`, tuftGeo, matMoss);
        tuft.position.set(Math.cos(ang) * dist, mossBaseY + L.mossH * 0.88, Math.sin(ang) * dist);
        tuft.rotation.y = ang;
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    // 2. Primary Hero Mass: Giant Ripe Strawberry Body
    const berryPts = [];
    const berrySteps = 16;
    for (let i = 0; i <= berrySteps; i++) {
        const u = i / berrySteps;
        berryPts.push([evalBerryRadius(u), u * L.berryH]);
    }
    const berryGeo = makeLatheProfile(berryPts, lodSeg(28, 18));
    const berryMesh = markNamedPart(makeMesh('strawberry_body', berryGeo, matBerry));
    berryMesh.position.set(0, L.berryBotY, 0);
    animGroup.add(berryMesh);

    // 3. Sculpted 3D Golden Achenes (Seeds) in Staggered Rings
    const seedGeo = makeLatheProfile([
        [0, -L.seedH * 0.5],
        [L.rSeed * 0.78, -L.seedH * 0.25],
        [L.rSeed, 0.0],
        [L.rSeed * 0.64, L.seedH * 0.28],
        [0, L.seedH * 0.5]
    ], lodSeg(6, 5), [0.85, 1.0, 0.62]);

    const seedRings = [
        { u: 0.24, count: 5, offset: 0.20 },
        { u: 0.44, count: 8, offset: 0.55 },
        { u: 0.64, count: 8, offset: 0.15 },
        { u: 0.80, count: 5, offset: 0.50 }
    ];
    let seedIdx = 0;
    for (const ring of seedRings) {
        const rSurf = evalBerryRadius(ring.u);
        const rPrev = evalBerryRadius(Math.max(0.02, ring.u - 0.03));
        const rNext = evalBerryRadius(Math.min(0.98, ring.u + 0.03));
        const dr = rNext - rPrev;
        const dy = 0.06 * L.berryH;
        const slopePitch = Math.atan2(dr, dy);
        const yPos = L.berryBotY + ring.u * L.berryH;
        for (let k = 0; k < ring.count; k++) {
            seedIdx++;
            const theta = (k / ring.count) * Math.PI * 2 + ring.offset;
            const rEmbed = rSurf - 0.008 * S;
            const seed = makeMesh(`berry_seed_${seedIdx}`, seedGeo, matSeed);
            seed.position.set(Math.sin(theta) * rEmbed, yPos, Math.cos(theta) * rEmbed);
            seed.rotation.order = 'YXZ';
            seed.rotation.set(-slopePitch, theta, (rand() - 0.5) * 0.08);
            animGroup.add(seed);
        }
    }
    seedGeo.dispose();

    // 4. Lush Layered Calyx Crown & Curved Botanical Stem
    const crownY = L.berryBotY + L.berryH * 0.94;
    const calyxCollarGeo = makeLatheProfile([
        [0, 0],
        [0.26 * S, 0],
        [0.29 * S, 0.04 * S],
        [0.21 * S, 0.10 * S],
        [0.10 * S, 0.13 * S],
        [0, 0.13 * S]
    ], lodSeg(14, 10));
    const calyxCollar = markNamedPart(makeMesh('strawberry_calyx_collar', calyxCollarGeo, matCalyx));
    calyxCollar.position.set(0, crownY - 0.02 * S, 0);
    animGroup.add(calyxCollar);

    const leafProfile = [
        [0.0, -0.5], [0.55, -0.25], [0.95, 0.0], [0.45, 0.30],
        [0.0, 0.42], [-0.45, 0.30], [-0.95, 0.0], [-0.55, -0.25]
    ];
    const leafCount = 7;
    const leafTipCoords = [];
    for (let i = 0; i < leafCount; i++) {
        const ang = (i / leafCount) * Math.PI * 2 + 0.18 + (rand() - 0.5) * 0.08;
        const lenScale = 0.90 + (i % 2) * 0.16;
        const lLen = L.leafLen * lenScale;
        const archLift = (0.075 + (i % 3) * 0.015) * S;
        const tipDrop = -(0.13 + (i % 2) * 0.04) * S;
        const leafPath = [
            [0, 0.02 * S, 0.02 * S],
            [0, archLift, lLen * 0.28],
            [0, archLift * 0.65, lLen * 0.58],
            [0, tipDrop * 0.45, lLen * 0.84],
            [0, tipDrop, lLen]
        ];
        const leafStations = [
            { t: 0.0, profile: leafProfile, scaleX: 0.042 * S, scaleY: L.leafW * 0.48 },
            { t: 0.32, profile: leafProfile, scaleX: 0.046 * S, scaleY: L.leafW * 0.96 },
            { t: 0.68, profile: leafProfile, scaleX: 0.036 * S, scaleY: L.leafW * 0.72 },
            { t: 1.0, profile: leafProfile, scaleX: 0.014 * S, scaleY: L.leafW * 0.10 }
        ];
        const leafGeo = makeLoftSurface(leafPath, leafStations, {
            tubularSeg: lodSeg(10, 6), radialSeg: 8,
            normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true
        });
        const leafPivot = makeGroup(`calyx_leaf_holder_${i + 1}`);
        leafPivot.position.set(0, crownY + 0.03 * S, 0);
        leafPivot.rotation.set(0, ang, (rand() - 0.5) * 0.09);
        const leafMesh = markNamedPart(makeMesh(`calyx_sepal_${i + 1}`, leafGeo, matCalyx));
        leafPivot.add(leafMesh);
        animGroup.add(leafPivot);

        leafTipCoords.push([
            Math.sin(ang) * lLen * 0.86,
            crownY + 0.03 * S + tipDrop * 0.55,
            Math.cos(ang) * lLen * 0.86
        ]);
    }

    // Curved Crown Stem
    const stemPts = [
        [0, crownY + 0.04 * S, 0],
        [-0.02 * S, crownY + L.stemH * 0.38, 0.02 * S],
        [-0.08 * S, crownY + L.stemH * 0.76, 0.06 * S],
        [-0.15 * S, crownY + L.stemH, 0.09 * S]
    ];
    const stemGeo = makeTaperedTube(
        stemPts,
        [L.rStem * 1.42, L.rStem * 0.92, L.rStem * 0.78, L.rStem * 0.96],
        lodSeg(12, 8), lodSeg(10, 6),
        { capEnds: true }
    );
    const stemMesh = markNamedPart(makeMesh('strawberry_crown_stem', stemGeo, matStem));
    animGroup.add(stemMesh);

    // 5. Fairytale Wooden Garden Plaque with 512px Botanical Decal
    const plaqueX = 0.58 * S;
    const plaqueZ = 0.52 * S;
    const postH = 0.44 * S;
    const plaquePost = makeMesh('garden_plaque_post', bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, postH, 0.065 * S, 0.014 * S, 2, 2.4)), matWood);
    plaquePost.position.set(plaqueX, mossBaseY + L.mossH * 0.5 + postH * 0.42, plaqueZ);
    plaquePost.rotation.set(0.05, -0.45, -0.04);
    animGroup.add(plaquePost);

    const plaqueBoard = markNamedPart(makeMesh('garden_plaque_board', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.24 * S, 0.055 * S, 0.02 * S, 2, 2.4)), matWood));
    plaqueBoard.position.set(plaqueX, mossBaseY + L.mossH * 0.5 + postH * 0.78, plaqueZ + 0.02 * S);
    plaqueBoard.rotation.set(-0.14, -0.45, -0.03);
    animGroup.add(plaqueBoard);

    const plaqueDecalMat = makeCanvasDecal('mat_garden_plaque_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.plaqueBg;
        ctx2d.beginPath();
        ctx2d.roundRect(24, 24, w - 48, h - 48, 28);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E8C06A';
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        ctx2d.fillStyle = pal.berry;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.24, h * 0.52, 46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.calyx;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24 - 36, h * 0.34);
        ctx2d.lineTo(w * 0.24, h * 0.44);
        ctx2d.lineTo(w * 0.24 + 36, h * 0.34);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF5DF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SWEET', w * 0.40, h * 0.39, w * 0.50);
        ctx2d.fillStyle = '#F2C94C';
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.fillText('BERRY', w * 0.40, h * 0.64, w * 0.50);
    }, { width: 512, height: 340, roughness: 0.44, metalness: 0.08 });

    mountSurfaceDecal('garden_plaque_emblem', plaqueBoard, plaqueDecalMat, [0.30 * S, 0.19 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: plaqueBoard
    });

    // 6. Optional Hero Asymmetric Curling Vine, Blossoms, Baby Bud & Dewdrop Glows
    if (L.hasVineAndBlossoms) {
        const vinePts = [
            [-0.48 * S, mossBaseY + L.mossH * 0.55, -0.52 * S],
            [-0.78 * S, L.berryBotY + 0.32 * S, -0.34 * S],
            [-0.86 * S, L.berryBotY + 0.72 * S, 0.06 * S],
            [-0.74 * S, L.berryBotY + 1.02 * S, 0.42 * S],
            [-0.54 * S, L.berryBotY + 0.88 * S, 0.56 * S],
            [-0.62 * S, L.berryBotY + 0.76 * S, 0.48 * S]
        ];
        const vineGeo = makeTaperedTube(
            vinePts,
            [0.052 * S, 0.044 * S, 0.038 * S, 0.030 * S, 0.022 * S, 0.014 * S],
            lodSeg(18, 12), lodSeg(8, 6),
            { capEnds: true }
        );
        const vineMesh = markNamedPart(makeMesh('strawberry_hero_vine', vineGeo, matStem));
        animGroup.add(vineMesh);

        // Side ground runner vine to mini baby strawberry bud
        const runnerPts = [
            [-0.44 * S, mossBaseY + L.mossH * 0.65, -0.46 * S],
            [-0.64 * S, mossBaseY + L.mossH * 1.15, 0.10 * S],
            [-0.50 * S, mossBaseY + L.mossH * 1.05, 0.52 * S]
        ];
        const runnerGeo = makeTaperedTube(runnerPts, [0.032 * S, 0.026 * S, 0.022 * S], lodSeg(10, 6), 6, { capEnds: true });
        animGroup.add(makeMesh('strawberry_runner_vine', runnerGeo, matStem));

        // Mini Baby Strawberry Bud for Big-Medium-Small massing
        const miniH = 0.28 * S;
        const rMini = 0.14 * S;
        const miniPts = [];
        for (let i = 0; i <= 8; i++) {
            const u = i / 8;
            const r = u === 0 || u === 1 ? 0 : rMini * Math.pow(Math.sin(u * Math.PI), 0.74);
            miniPts.push([r, u * miniH]);
        }
        const miniBerry = markNamedPart(makeMesh('mini_strawberry_bud', makeLatheProfile(miniPts, lodSeg(14, 10)), matBerry));
        miniBerry.position.set(-0.50 * S, mossBaseY + L.mossH * 0.65, 0.52 * S);
        miniBerry.rotation.set(0.18, 0.4, -0.22);
        animGroup.add(miniBerry);

        const miniCalyx = makeMesh('mini_bud_calyx', makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.35, scaleY: 0.42, scaleZ: 1.35 }), matCalyx);
        miniCalyx.position.set(-0.46 * S, mossBaseY + L.mossH * 0.65 + miniH * 0.90, 0.56 * S);
        miniCalyx.rotation.set(0.18, 0.4, -0.22);
        animGroup.add(miniCalyx);

        // Two 5-Petal Fairytale Strawberry Blossoms along the vine
        const petalGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.82, scaleY: 0.34, scaleZ: 1.24 });
        const centerGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 0.68, scaleZ: 1.0 });
        const blossomSpecs = [
            { pos: [-0.85 * S, L.berryBotY + 0.74 * S, 0.08 * S], rot: [0.35, -1.25, 0.25], sc: 1.08 },
            { pos: [-0.72 * S, L.berryBotY + 1.02 * S, 0.40 * S], rot: [0.55, -0.55, -0.18], sc: 0.88 }
        ];
        for (let b = 0; b < blossomSpecs.length; b++) {
            const spec = blossomSpecs[b];
            const bGroup = makeGroup(`strawberry_blossom_${b + 1}`);
            bGroup.position.set(...spec.pos);
            bGroup.rotation.set(...spec.rot);
            bGroup.scale.setScalar(spec.sc);
            for (let p = 0; p < 5; p++) {
                const pAng = (p / 5) * Math.PI * 2;
                const petal = makeMesh(`blossom_${b + 1}_petal_${p + 1}`, petalGeo, matBlossom);
                petal.position.set(Math.sin(pAng) * 0.068 * S, 0, Math.cos(pAng) * 0.068 * S);
                petal.rotation.y = pAng;
                bGroup.add(petal);
            }
            const center = makeMesh(`blossom_${b + 1}_center`, centerGeo, matSeed);
            center.position.set(0, 0.018 * S, 0);
            bGroup.add(center);
            animGroup.add(bGroup);
        }
        petalGeo.dispose();
        centerGeo.dispose();

        // Localized Glossy Fairytale Dewdrop / Bioluminescent Accents (<= 10% surface area)
        const dewGeo = makeLatheProfile([
            [0, -L.rDew * 0.9],
            [L.rDew * 0.86, -L.rDew * 0.4],
            [L.rDew, 0.0],
            [L.rDew * 0.58, L.rDew * 0.65],
            [0, L.rDew * 1.15]
        ], lodSeg(10, 8));
        const rShoulder = evalBerryRadius(0.72);
        const dewSpecs = [
            [Math.sin(0.55) * (rShoulder - 0.01 * S), L.berryBotY + 0.72 * L.berryH, Math.cos(0.55) * (rShoulder - 0.01 * S)],
            leafTipCoords[1],
            [-0.56 * S, L.berryBotY + 0.85 * S, 0.54 * S]
        ];
        for (let d = 0; d < dewSpecs.length; d++) {
            const dew = makeMesh(`fairytale_dewdrop_${d + 1}`, dewGeo, matDew);
            dew.position.set(...dewSpecs[d]);
            dew.scale.setScalar(d === 0 ? 1.05 : 0.88);
            animGroup.add(dew);
        }
        dewGeo.dispose();
    }

    // Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, mossBaseY + L.mossH, L.rMoss * 0.85], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [-0.15 * S, crownY + L.stemH, 0.09 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthSoil, { name: 'col_garden_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(berryMesh, { name: 'col_strawberry_body', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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