// Asset: koinobori_carp_streamer | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Traditional Japanese Koinobori carp windsock pole with spinning yaguruma pinwheel, gilded kaitendama finial,
// skinned cloth carp streamers, and asymmetric stone garden lantern plinth.

export const meta = {
    id: 'koinobori_carp_streamer',
    name: 'Koinobori Carp Streamer',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_mechanism', 'wind_streamers', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['koinobori', 'carp_streamer', 'feudal_japan', 'festival', 'banner', 'vinyl_chibi'],
    region: ['japan', 'east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'festival_classic', options: ['festival_classic', 'sakura_spring', 'indigo_shogun'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        poleHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.6, max: 6.0, step: 0.4 },
        carpCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasLanternAndShrineBase: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Festival Koinobori',
            values: { colorway: 'festival_classic', accentColor: '', poleHeight: 4.8, carpCount: 3, hasLanternAndShrineBase: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Courtyard Mini Pole',
            values: { colorway: 'sakura_spring', accentColor: '', poleHeight: 3.6, carpCount: 2, hasLanternAndShrineBase: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Family Mast',
            values: { colorway: 'festival_classic', accentColor: '#FFB340', poleHeight: 6.0, carpCount: 4, hasLanternAndShrineBase: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Evening Lantern Festival',
            values: { colorway: 'indigo_shogun', accentColor: '#FF9E2C', poleHeight: 5.2, carpCount: 3, hasLanternAndShrineBase: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Shogun Four-Carp Banner',
            values: { colorway: 'indigo_shogun', accentColor: '#FFD166', poleHeight: 4.4, carpCount: 4, hasLanternAndShrineBase: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['torii_shrine_gate', 'stone_garden_lantern', 'japanese_tea_pavilion', 'bamboo_water_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        makeSmoothBlob, makeStrutBetween, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['festival_classic', 'sakura_spring', 'indigo_shogun'], 'festival_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const poleHeight = clamp(options.poleHeight, 3.6, 6.0, 4.8);
    const carpCount = clampInt(options.carpCount, 2, 4, 3);
    const hasLanternAndShrineBase = options.hasLanternAndShrineBase !== undefined ? Boolean(options.hasLanternAndShrineBase) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, poleHeight, carpCount, hasLanternAndShrineBase, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        festival_classic: {
            stone: '#7E858E', wood: '#6E4726', bamboo: '#B69454', brass: '#D9A74A',
            koi1: '#232933', koi2: '#D43B3B', koi3: '#2E6BC6', koi4: '#369268',
            fuki: '#FFF3DC', glow: '#FF9E2C', moss: '#559E45'
        },
        sakura_spring: {
            stone: '#898B92', wood: '#7C5130', bamboo: '#C4A564', brass: '#E2B65C',
            koi1: '#353A4A', koi2: '#E46A82', koi3: '#4F8FD6', koi4: '#68B478',
            fuki: '#FFF7EE', glow: '#FFAE42', moss: '#64AD52'
        },
        indigo_shogun: {
            stone: '#6B727D', wood: '#4E311B', bamboo: '#8B6B3B', brass: '#E0AD44',
            koi1: '#1B2434', koi2: '#B8323A', koi3: '#29508C', koi4: '#C98A32',
            fuki: '#F3E9D4', glow: '#FF9224', moss: '#478642'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.festival_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        carpCount,
        hasLanternAndShrineBase,
        plinthW: 1.56 * S,
        plinthH: 0.22 * S,
        plinthD: 1.56 * S,
        stepW: 1.08 * S,
        stepH: 0.14 * S,
        stepD: 1.08 * S,
        collarH: 0.42 * S,
        poleH: poleHeight * S,
        rPoleBot: 0.088 * S,
        rPoleTop: 0.052 * S,
        halyardX: 0.155 * S,
        mouthX: 0.30 * S,
        rotorY: (poleHeight - 0.16) * S,
        rotorZ: 0.15 * S,
        rWheel: 0.30 * S,
        rHub: 0.068 * S,
        finialBaseY: poleHeight * S,
        rOrb: 0.125 * S
    });

    const matStone = makeMat('mat_koi_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matWood = makeMat('mat_koi_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matBamboo = makeMat('mat_koi_bamboo', 'wood_natural', { color: pal.bamboo, roughness: 0.66, metalness: 0.03, microKind: 'bark' });
    const matBrass = makeMat('mat_koi_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_koi_iron', 'metal_hardware', { color: '#39404A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matRope = makeMat('mat_koi_rope', 'secondary_trim', { color: '#E8DEC8', roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold' });
    const matMoss = makeMat('mat_koi_moss', 'primary_surface', { color: pal.moss, roughness: 0.86, metalness: 0.02 });
    const matFuki = makeMat('mat_koi_fukinagashi', 'cloth_accent', { color: pal.fuki, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold' });
    const matKoi1 = makeMat('mat_koi_magoi', 'primary_surface', { color: pal.koi1, roughness: 0.58, metalness: 0.04, microKind: 'scales' });
    const matKoi2 = makeMat('mat_koi_higoi', 'cloth_accent', { color: pal.koi2, roughness: 0.56, metalness: 0.04, microKind: 'scales' });
    const matKoi3 = makeMat('mat_koi_kogoi', 'cloth_accent', { color: pal.koi3, roughness: 0.56, metalness: 0.04, microKind: 'scales' });
    const matKoi4 = makeMat('mat_koi_wakagoi', 'cloth_accent', { color: pal.koi4, roughness: 0.58, metalness: 0.04, microKind: 'scales' });
    const matEyeWhite = makeMat('mat_koi_eye_sclera', 'secondary_trim', { color: '#FFFDF8', roughness: 0.14, metalness: 0.06 });
    const matEyePupil = makeMat('mat_koi_eye_pupil', 'secondary_trim', { color: '#171A21', roughness: 0.10, metalness: 0.14 });
    const matGlow = makeMat('mat_koi_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.festival_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_koi_stone) matByName.mat_koi_stone.color.set(p.stone);
        if (matByName.mat_koi_wood) matByName.mat_koi_wood.color.set(p.wood);
        if (matByName.mat_koi_bamboo) matByName.mat_koi_bamboo.color.set(p.bamboo);
        if (matByName.mat_koi_brass) matByName.mat_koi_brass.color.set(p.brass);
        if (matByName.mat_koi_moss) matByName.mat_koi_moss.color.set(p.moss);
        if (matByName.mat_koi_fukinagashi) matByName.mat_koi_fukinagashi.color.set(p.fuki);
        if (matByName.mat_koi_magoi) matByName.mat_koi_magoi.color.set(p.koi1);
        if (matByName.mat_koi_higoi) matByName.mat_koi_higoi.color.set(p.koi2);
        if (matByName.mat_koi_kogoi) matByName.mat_koi_kogoi.color.set(p.koi3);
        if (matByName.mat_koi_wakagoi) matByName.mat_koi_wakagoi.color.set(p.koi4);
        if (matByName.mat_koi_lantern_glow) {
            matByName.mat_koi_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_koi_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_koi_lantern_glow, g, 1.55);
        }
    });

    // 1. Stepped Stone Garden Plinth & Timber Socket Collar
    const plinth = markNamedPart(makeMesh('koi_stone_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const stepY = L.plinthH - 0.015 * S;
    const stepSlab = makeMesh('koi_stone_step', makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.045 * S, 2, 2.45, 0.94), matStone);
    stepSlab.position.set(0, stepY + L.stepH * 0.5, 0);
    animGroup.add(stepSlab);

    const baseTopY = stepY + L.stepH;
    const collarMesh = markNamedPart(makeMesh('koi_timber_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.collarH, 0.36 * S, 0.035 * S, 2, 2.5, 0.88)), matWood));
    collarMesh.position.set(0, baseTopY + L.collarH * 0.5 - 0.02 * S, 0);
    animGroup.add(collarMesh);

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.39 * S, 0.055 * S, 0.39 * S, 0.016 * S, 1, 2.5));
    for (const [bi, by] of [[1, baseTopY + 0.09 * S], [2, baseTopY + L.collarH - 0.11 * S]]) {
        const band = makeMesh(`koi_collar_band_${bi}`, bandGeo, matBrass);
        band.position.set(0, by, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const cx = Math.cos(ang), cz = Math.sin(ang);
        makeStrutBetween(
            `koi_base_brace_${i + 1}`,
            [cx * 0.44 * S, baseTopY - 0.01 * S, cz * 0.44 * S],
            [cx * 0.15 * S, baseTopY + L.collarH * 0.86, cz * 0.15 * S],
            [0.026 * S, 0.022 * S],
            matIron,
            { parent: animGroup, embed: 0.025 * S }
        );
    }

    const plaqueMat = makeCanvasDecal('mat_koi_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: pal.wood, primaryColor: pal.brass, accentColor: pal.koi2 });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18, clipCircle: true });
    mountSurfaceDecal('koi_collar_crest', collarMesh, plaqueMat, [0.22 * S, 0.22 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 2. Segmented Bamboo Mast Pole & Halyard Rigging
    const polePairs = [[0, baseTopY - 0.05 * S], [L.rPoleBot, baseTopY - 0.05 * S]];
    const nodeCount = Math.max(4, Math.round(poleHeight / 0.72));
    for (let n = 1; n < nodeCount; n++) {
        const t = n / nodeCount;
        const ny = baseTopY + t * (L.poleH - baseTopY);
        const rHere = L.rPoleBot + (L.rPoleTop - L.rPoleBot) * t;
        polePairs.push([rHere, ny - 0.028 * S]);
        polePairs.push([rHere * 1.13, ny]);
        polePairs.push([rHere, ny + 0.028 * S]);
    }
    polePairs.push([L.rPoleTop, L.poleH + 0.02 * S], [0, L.poleH + 0.02 * S]);
    const poleMesh = markNamedPart(makeMesh('koi_bamboo_pole', makeLatheProfile(polePairs, lodSeg(16, 10)), matBamboo));
    animGroup.add(poleMesh);

    const cleatY = baseTopY + L.collarH + 0.42 * S;
    const cleatMesh = makeMesh('koi_halyard_cleat', makeRoundedBox(0.05 * S, 0.18 * S, 0.045 * S, 0.012 * S, 1, 2.5), matWood);
    cleatMesh.position.set(L.rPoleBot + 0.02 * S, cleatY, 0);
    animGroup.add(cleatMesh);

    const pulleyY = L.rotorY - 0.18 * S;
    makeStrutBetween('koi_pulley_arm', [0, pulleyY, 0], [L.halyardX + 0.02 * S, pulleyY, 0], 0.020 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
    const pulleyBlock = makeMesh('koi_pulley_block', makeRoundedBox(0.06 * S, 0.09 * S, 0.06 * S, 0.015 * S, 1, 2.4), matBrass);
    pulleyBlock.position.set(L.halyardX, pulleyY, 0);
    animGroup.add(pulleyBlock);

    const halyardMesh = markNamedPart(makeMesh('koi_halyard_rope', makeTaperedTube([
        [L.rPoleBot + 0.02 * S, cleatY, 0],
        [L.halyardX, cleatY + 0.18 * S, 0],
        [L.halyardX, pulleyY, 0]
    ], 0.011 * S, lodSeg(14, 8), lodSeg(8, 6)), matRope));
    animGroup.add(halyardMesh);

    // 3. Top Rotary Mechanism: Yaguruma Arrow Pinwheel (rotor_pivot) & Kaitendama Finial (finial_pivot)
    makeStrutBetween('koi_rotor_axle', [0, L.rotorY, 0], [0, L.rotorY, L.rotorZ + 0.03 * S], 0.024 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, L.rotorZ], {
        role: 'wind_pinwheel',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'z' }
    });
    markNamedPart(rotorPivot);

    const hubGeo = makeLatheProfile([
        [0, -0.055 * S], [L.rHub, -0.045 * S], [L.rHub * 1.12, 0], [L.rHub, 0.045 * S], [0, 0.055 * S]
    ], lodSeg(14, 10));
    const hubMesh = makeMesh('koi_yaguruma_hub', hubGeo, matBrass);
    hubMesh.rotation.x = Math.PI * 0.5;
    rotorPivot.add(hubMesh);

    const rimPts = [];
    const rimSeg = lodSeg(24, 14);
    for (let i = 0; i < rimSeg; i++) {
        const a = (i / rimSeg) * Math.PI * 2;
        rimPts.push([Math.cos(a) * L.rWheel * 0.82, Math.sin(a) * L.rWheel * 0.82, 0]);
    }
    const rimMesh = makeMesh('koi_yaguruma_rim', makeTaperedTube(rimPts, 0.014 * S, rimSeg, lodSeg(8, 6), { closed: true }), matBrass);
    rotorPivot.add(rimMesh);

    const arrowTipGeo = makeBeveledExtrude([
        [-0.028 * S, 0], [0.028 * S, 0], [0, 0.085 * S]
    ], 0.016 * S, 0.004 * S, { cornerRadius: 0.004 * S });
    const fletchGeo = makeBeveledExtrude([
        [-0.026 * S, 0], [0.026 * S, 0], [0.018 * S, 0.075 * S], [-0.018 * S, 0.075 * S]
    ], 0.010 * S, 0.003 * S, { cornerRadius: 0.003 * S });
    const spokeCount = 8;
    for (let i = 0; i < spokeCount; i++) {
        const a = (i / spokeCount) * Math.PI * 2;
        const ca = Math.cos(a), sa = Math.sin(a);
        makeStrutBetween(
            `koi_yaguruma_spoke_${i + 1}`,
            [ca * L.rHub * 0.7, sa * L.rHub * 0.7, 0],
            [ca * L.rWheel * 0.98, sa * L.rWheel * 0.98, 0],
            0.010 * S,
            matBrass,
            { parent: rotorPivot, embed: 0.01 * S }
        );
        const tip = makeMesh(`koi_yaguruma_tip_${i + 1}`, arrowTipGeo, matBrass);
        tip.position.set(ca * L.rWheel * 0.96, sa * L.rWheel * 0.96, 0);
        tip.rotation.z = a - Math.PI * 0.5;
        rotorPivot.add(tip);

        const fl = makeMesh(`koi_yaguruma_fletch_${i + 1}`, fletchGeo, matKoi2);
        fl.position.set(ca * L.rWheel * 0.52, sa * L.rWheel * 0.52, 0);
        fl.rotation.z = a - Math.PI * 0.5;
        rotorPivot.add(fl);
    }
    arrowTipGeo.dispose();
    fletchGeo.dispose();

    const finialPivot = mountPivotAtLocal('finial_pivot', animGroup, [0, L.finialBaseY, 0], {
        role: 'finial_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y' }
    });
    markNamedPart(finialPivot);

    const finialCollar = makeMesh('koi_finial_collar', makeLatheProfile([
        [0, -0.02 * S], [L.rPoleTop * 1.15, -0.02 * S], [L.rPoleTop * 1.45, 0.04 * S],
        [L.rPoleTop * 0.85, 0.10 * S], [0, 0.11 * S]
    ], lodSeg(14, 10)), matBrass);
    finialPivot.add(finialCollar);

    const orbY = 0.22 * S;
    const orbCore = makeMesh('koi_kaitendama_orb', makeLatheProfile([
        [0, -L.rOrb * 0.72], [L.rOrb * 0.62, -L.rOrb * 0.52], [L.rOrb * 0.74, 0],
        [L.rOrb * 0.62, L.rOrb * 0.52], [0, L.rOrb * 0.72]
    ], lodSeg(14, 10)), matGlow, false);
    orbCore.position.set(0, orbY, 0);
    finialPivot.add(orbCore);

    const cagePts = [];
    const cageSeg = lodSeg(18, 12);
    for (let i = 0; i < cageSeg; i++) {
        const a = (i / cageSeg) * Math.PI * 2;
        cagePts.push([Math.cos(a) * L.rOrb, Math.sin(a) * L.rOrb, 0]);
    }
    const cageGeo = makeTaperedTube(cagePts, 0.011 * S, cageSeg, lodSeg(6, 5), { closed: true });
    for (let c = 0; c < 3; c++) {
        const rib = makeMesh(`koi_kaitendama_rib_${c + 1}`, cageGeo, matBrass);
        rib.position.set(0, orbY, 0);
        rib.rotation.y = (c * Math.PI) / 3;
        finialPivot.add(rib);
    }
    cageGeo.dispose();

    const spireTip = makeMesh('koi_finial_spire', makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.022 * S, 0.08 * S], [0.008 * S, 0.18 * S], [0, 0.21 * S]
    ], lodSeg(12, 8)), matBrass);
    spireTip.position.set(0, orbY + L.rOrb - 0.01 * S, 0);
    finialPivot.add(spireTip);

    // 4. Fukinagashi (5-Color Wind Streamer) & Skinned Carp Windsocks
    const fukiY = pulleyY - 0.16 * S;
    const fukiLen = 1.28 * S;
    const rFukiMouth = 0.085 * S;
    const fukiRingPts = [];
    for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        fukiRingPts.push([L.mouthX, fukiY + Math.sin(a) * rFukiMouth, Math.cos(a) * rFukiMouth]);
    }
    const fukiRing = makeMesh('koi_fuki_ring', makeTaperedTube(fukiRingPts, 0.012 * S, 14, 6, { closed: true }), matBrass);
    animGroup.add(fukiRing);
    for (const dy of [-rFukiMouth * 0.85, rFukiMouth * 0.85]) {
        makeStrutBetween(
            `koi_fuki_bridle_${dy > 0 ? 't' : 'b'}`,
            [L.halyardX, fukiY, 0],
            [L.mouthX, fukiY + dy, 0],
            0.008 * S,
            matRope,
            { parent: animGroup, embed: 0.01 * S }
        );
    }

    const fukiRig = makeSkinnedTube('koi_fukinagashi_body', [
        [L.mouthX, fukiY, 0],
        [L.mouthX + fukiLen * 0.34, fukiY - 0.05 * S, 0.05 * S],
        [L.mouthX + fukiLen * 0.68, fukiY - 0.12 * S, -0.04 * S],
        [L.mouthX + fukiLen, fukiY - 0.18 * S, 0.03 * S]
    ], [rFukiMouth * 1.02, rFukiMouth * 0.94, rFukiMouth * 0.72, rFukiMouth * 0.45], matFuki, {
        boneCount: 3, bonePrefix: 'fukinagashi', parent: animGroup, pinRoot: true,
        tubularSeg: lodSeg(16, 10), radialSeg: lodSeg(12, 8), aspect: 1.08, normalHint: [0, 1, 0]
    });
    markNamedPart(fukiRig.mesh);

    const ribbonMats = [matKoi2, matKoi3, matKoi4];
    for (let r = 0; r < 3; r++) {
        const yOff = (r - 1) * 0.036 * S;
        const rMesh = makeMesh(`koi_fuki_ribbon_${r + 1}`, makeTaperedTube([
            [fukiRig.tipLocalPos[0] - 0.04 * S, fukiRig.tipLocalPos[1] + yOff, fukiRig.tipLocalPos[2]],
            [fukiRig.tipLocalPos[0] + 0.16 * S, fukiRig.tipLocalPos[1] + yOff - 0.03 * S, fukiRig.tipLocalPos[2] + (r - 1) * 0.03 * S],
            [fukiRig.tipLocalPos[0] + 0.34 * S, fukiRig.tipLocalPos[1] + yOff - 0.06 * S, fukiRig.tipLocalPos[2] - (r - 1) * 0.02 * S]
        ], [0.024 * S, 0.018 * S, 0.008 * S], lodSeg(10, 6), 6, { profile: 'ribbon', aspect: 1.8, normalHint: [0, 1, 0] }), ribbonMats[r]);
        fukiRig.tipBone.add(rMesh);
    }

    const carpDefs = [
        { key: 'magoi', mat: matKoi1, len: 1.48 * S, rMouth: 0.115 * S, waveZ: 0.08 * S },
        { key: 'higoi', mat: matKoi2, len: 1.24 * S, rMouth: 0.098 * S, waveZ: -0.07 * S },
        { key: 'kogoi', mat: matKoi3, len: 1.02 * S, rMouth: 0.082 * S, waveZ: 0.06 * S },
        { key: 'wakagoi', mat: matKoi4, len: 0.84 * S, rMouth: 0.068 * S, waveZ: -0.05 * S }
    ];
    const spanTopY = fukiY - 0.42 * S;
    const spanBotY = Math.max(baseTopY + L.collarH + 0.72 * S, spanTopY - (carpCount - 1) * 0.58 * S);

    for (let c = 0; c < carpCount; c++) {
        const def = carpDefs[c];
        const frac = carpCount > 1 ? c / (carpCount - 1) : 0;
        const cy = spanTopY - frac * (spanTopY - spanBotY);
        const rM = def.rMouth;

        const mouthPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            mouthPts.push([L.mouthX, cy + Math.sin(a) * rM * 1.18, Math.cos(a) * rM * 0.92]);
        }
        const mouthRing = makeMesh(`koi_${def.key}_mouth_ring`, makeTaperedTube(mouthPts, 0.013 * S, 14, 6, { closed: true }), matBrass);
        animGroup.add(mouthRing);

        for (const dy of [-rM * 1.05, rM * 1.05]) {
            makeStrutBetween(
                `koi_${def.key}_bridle_${dy > 0 ? 't' : 'b'}`,
                [L.halyardX, cy, 0],
                [L.mouthX, cy + dy, 0],
                0.008 * S,
                matRope,
                { parent: animGroup, embed: 0.012 * S }
            );
        }

        const koiRig = makeSkinnedTube(`koi_${def.key}_body`, [
            [L.mouthX, cy, 0],
            [L.mouthX + def.len * 0.25, cy - 0.02 * S, def.waveZ * 0.7],
            [L.mouthX + def.len * 0.56, cy - 0.08 * S, -def.waveZ * 0.65],
            [L.mouthX + def.len * 0.84, cy - 0.14 * S, def.waveZ * 0.45],
            [L.mouthX + def.len, cy - 0.17 * S, 0]
        ], [rM * 0.96, rM * 1.24, rM * 1.10, rM * 0.68, rM * 0.36], def.mat, {
            boneCount: 3, bonePrefix: `koi_${c + 1}`, parent: animGroup, pinRoot: true,
            tubularSeg: lodSeg(18, 12), radialSeg: lodSeg(12, 8), aspect: 1.32, normalHint: [0, 1, 0]
        });
        markNamedPart(koiRig.mesh);

        // Bold vinyl chibi carp eyes & gold gill collar on bones[0]
        const gillPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            gillPts.push([def.len * 0.22, Math.sin(a) * rM * 1.56, Math.cos(a) * rM * 1.22]);
        }
        const gillBand = makeMesh(`koi_${def.key}_gill_band`, makeTaperedTube(gillPts, 0.014 * S, 14, 6, { closed: true }), matBrass);
        koiRig.bones[0].add(gillBand);

        const rEye = rM * 0.42;
        const scleraGeo = makeLatheProfile([
            [0, -0.012 * S], [rEye, -0.010 * S], [rEye, 0.012 * S], [rEye * 0.72, 0.020 * S], [0, 0.022 * S]
        ], lodSeg(12, 8));
        const pupilGeo = makeLatheProfile([
            [0, -0.008 * S], [rEye * 0.56, -0.006 * S], [rEye * 0.56, 0.014 * S], [0, 0.018 * S]
        ], lodSeg(10, 8));
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const sclera = makeMesh(`koi_${def.key}_eye_sclera_${side}`, scleraGeo, matEyeWhite);
            sclera.position.set(def.len * 0.13, rM * 0.30, sgn * (rM * 0.96));
            sclera.rotation.x = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            koiRig.bones[0].add(sclera);

            const pupil = makeMesh(`koi_${def.key}_eye_pupil_${side}`, pupilGeo, matEyePupil);
            pupil.position.set(def.len * 0.13 + rEye * 0.12, rM * 0.30, sgn * (rM * 0.96 + 0.014 * S));
            pupil.rotation.x = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            koiRig.bones[0].add(pupil);
        }
        scleraGeo.dispose();
        pupilGeo.dispose();

        // Dorsal fin on bones[1]
        const dorsalGeo = makeBeveledExtrude([
            [-def.len * 0.14, 0], [def.len * 0.18, 0],
            [def.len * 0.12, rM * 0.85], [-def.len * 0.08, rM * 0.65]
        ], 0.022 * S, 0.006 * S, { cornerRadius: 0.012 * S });
        const dorsalMesh = makeMesh(`koi_${def.key}_dorsal_fin`, dorsalGeo, def.mat);
        dorsalMesh.position.set(0.04 * S, rM * 1.18, 0);
        koiRig.bones[1].add(dorsalMesh);

        // Paired pectoral fins on bones[0]
        const pecGeo = makeBeveledExtrude([
            [0, 0], [def.len * 0.22, -rM * 0.25], [def.len * 0.16, -rM * 0.78], [-0.02 * S, -rM * 0.52]
        ], 0.018 * S, 0.005 * S, { cornerRadius: 0.010 * S });
        for (const sgn of [-1, 1]) {
            const pec = makeMesh(`koi_${def.key}_pec_fin_${sgn > 0 ? 'l' : 'r'}`, pecGeo, def.mat);
            pec.position.set(def.len * 0.20, -rM * 0.52, sgn * rM * 0.78);
            pec.rotation.x = sgn * 0.48;
            koiRig.bones[0].add(pec);
        }
        pecGeo.dispose();

        // Forked caudal tail fin on tipBone
        const tailGeo = makeBeveledExtrude([
            [0, -rM * 0.38], [def.len * 0.26, -rM * 1.12], [def.len * 0.14, 0],
            [def.len * 0.28, rM * 1.15], [0, rM * 0.38]
        ], 0.024 * S, 0.006 * S, { cornerRadius: 0.012 * S });
        const tailMesh = makeMesh(`koi_${def.key}_tail_fin`, tailGeo, def.mat);
        tailMesh.position.set(koiRig.tipLocalPos[0] - 0.03 * S, koiRig.tipLocalPos[1], koiRig.tipLocalPos[2]);
        koiRig.tipBone.add(tailMesh);
    }

    // 5. Hero Asymmetric Garden Accents & Festival Lantern (when enabled)
    const mossGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.15, seed: 19 });
    for (const [mi, mx, mz] of [[1, -0.52 * S, 0.48 * S], [2, 0.50 * S, -0.48 * S], [3, -0.48 * S, -0.44 * S]]) {
        const moss = makeMesh(`koi_garden_moss_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, L.plinthH + 0.04 * S, mz);
        moss.rotation.y = rand() * Math.PI * 2;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    if (hasLanternAndShrineBase) {
        // Asymmetric timber lantern post on -X/+Z corner, strictly clamped inside plinth
        const lanX = -0.54 * S;
        const lanZ = 0.44 * S;
        const lanPostH = 1.42 * S;
        const lanPost = markNamedPart(makeMesh('koi_lantern_post', makeRoundedBox(0.11 * S, lanPostH, 0.11 * S, 0.02 * S, 1, 2.5), matWood));
        lanPost.position.set(lanX, L.plinthH + lanPostH * 0.5 - 0.02 * S, lanZ);
        animGroup.add(lanPost);

        const armEndX = lanX + 0.30 * S;
        const armY = L.plinthH + lanPostH - 0.12 * S;
        makeStrutBetween('koi_lantern_arm', [lanX, armY, lanZ], [armEndX + 0.04 * S, armY, lanZ], 0.022 * S, matWood, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('koi_lantern_brace', [lanX, armY - 0.22 * S, lanZ], [armEndX - 0.06 * S, armY, lanZ], 0.016 * S, matWood, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween('koi_lantern_cord', [armEndX, armY, lanZ], [armEndX, armY - 0.12 * S, lanZ], 0.009 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanCenterY = armY - 0.28 * S;
        const chochinMesh = markNamedPart(makeMesh('koi_festival_lantern', makeLatheProfile([
            [0, -0.15 * S], [0.068 * S, -0.14 * S], [0.115 * S, -0.07 * S],
            [0.128 * S, 0], [0.115 * S, 0.07 * S], [0.068 * S, 0.14 * S], [0, 0.15 * S]
        ], lodSeg(14, 10)), matGlow, false));
        chochinMesh.position.set(armEndX, lanCenterY, lanZ);
        animGroup.add(chochinMesh);

        const capGeo = makeLatheProfile([
            [0, -0.018 * S], [0.078 * S, -0.018 * S], [0.082 * S, 0.018 * S], [0, 0.022 * S]
        ], lodSeg(12, 8));
        for (const [ci, dy] of [[1, 0.15 * S], [2, -0.15 * S]]) {
            const cap = makeMesh(`koi_lantern_cap_${ci}`, capGeo, matWood);
            cap.position.set(armEndX, lanCenterY + dy, lanZ);
            animGroup.add(cap);
        }
        capGeo.dispose();

        // Low bamboo garden rail along rear -Z edge for back_34 depth
        const railZ = -0.58 * S;
        for (const sx of [-0.54 * S, 0.54 * S]) {
            const post = makeMesh(`koi_rail_post_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.56 * S, 0.08 * S, 0.016 * S, 1, 2.5), matBamboo);
            post.position.set(sx, L.plinthH + 0.26 * S, railZ);
            animGroup.add(post);
        }
        makeStrutBetween('koi_rail_bar_top', [-0.54 * S, L.plinthH + 0.44 * S, railZ], [0.54 * S, L.plinthH + 0.44 * S, railZ], 0.024 * S, matBamboo, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('koi_rail_bar_low', [-0.54 * S, L.plinthH + 0.22 * S, railZ], [0.54 * S, L.plinthH + 0.22 * S, railZ], 0.020 * S, matBamboo, { parent: animGroup, embed: 0.02 * S });
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', finialPivot, [0, orbY + L.rOrb + 0.20 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('vfx_origin', rotorPivot, [0, 0, 0.06 * S], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });

    addAutoCollider([plinth, stepSlab, collarMesh], { name: 'col_koi_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([poleMesh], { name: 'col_koi_pole', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'prop' });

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