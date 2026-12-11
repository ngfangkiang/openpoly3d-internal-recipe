// Asset: stone_komainu_lion | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Seated Shinto guardian lion-dog statue on a stepped stone shrine plinth with Agyo/Ungyo poses,
// baroque curled mane & flame tail, shimenawa/shide accents, and an asymmetric night-lit stone lantern.

export const meta = {
    id: 'stone_komainu_lion',
    name: 'Stone Komainu Guardian Lion',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['shrine_guardian', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['komainu', 'statue', 'shrine', 'feudal_japan', 'guardian_lion', 'stone', 'vinyl_chibi'],
    region: ['east_asia', 'japan'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_granite', options: ['weathered_granite', 'mossy_basalt', 'imperial_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mouthPose: { type: 'select', group: 'structure', default: 'agyo_open', options: ['agyo_open', 'ungyo_closed'] },
        hasShrineAccents: { type: 'boolean', group: 'structure', default: true },
        plinthHeight: { type: 'number', group: 'proportion', default: 0.48, min: 0.32, max: 0.68, step: 0.06 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Agyo Granite Guardian',
            values: { colorway: 'weathered_granite', accentColor: '', mouthPose: 'agyo_open', hasShrineAccents: true, plinthHeight: 0.48, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Bare Ungyo',
            values: { colorway: 'weathered_granite', accentColor: '', mouthPose: 'ungyo_closed', hasShrineAccents: false, plinthHeight: 0.32, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Imperial Shrine Lion',
            values: { colorway: 'imperial_sandstone', accentColor: '#D4A24C', mouthPose: 'agyo_open', hasShrineAccents: true, plinthHeight: 0.68, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Lantern Lit Night Guardian',
            values: { colorway: 'mossy_basalt', accentColor: '#FF9E2C', mouthPose: 'agyo_open', hasShrineAccents: true, plinthHeight: 0.54, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Horned Ungyo Basalt',
            values: { colorway: 'mossy_basalt', accentColor: '#C93B4B', mouthPose: 'ungyo_closed', hasShrineAccents: true, plinthHeight: 0.42, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['shinto_torii_gate', 'stone_toro_lantern', 'wooden_ema_plaque_stand', 'feudal_shrine_pavilion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
        makeCurvedPatch, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_granite', 'mossy_basalt', 'imperial_sandstone'], 'weathered_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mouthPose = pick(options.mouthPose, ['agyo_open', 'ungyo_closed'], 'agyo_open');
    const hasShrineAccents = options.hasShrineAccents !== undefined ? Boolean(options.hasShrineAccents) : true;
    const plinthHeight = clamp(options.plinthHeight, 0.32, 0.68, 0.48);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, mouthPose, hasShrineAccents, plinthHeight, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_granite: {
            stone: '#8B9096', stoneDark: '#636970', stoneTrim: '#A4A9AE',
            moss: '#4E7D44', bib: '#C93B4B', rope: '#C8A86B',
            brass: '#D4A24C', eye: '#1C2026', glow: '#FF9E2C'
        },
        mossy_basalt: {
            stone: '#5E656E', stoneDark: '#424850', stoneTrim: '#78808A',
            moss: '#3F7A3E', bib: '#B8323F', rope: '#BFA065',
            brass: '#C99742', eye: '#181B20', glow: '#FF9E2C'
        },
        imperial_sandstone: {
            stone: '#B8A68E', stoneDark: '#8F7E68', stoneTrim: '#CEC0AA',
            moss: '#62834B', bib: '#C43743', rope: '#D4B77A',
            brass: '#DEB052', eye: '#221E1B', glow: '#FFB340'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = plinthHeight * 0.28 * S;
    const midH = plinthHeight * 0.50 * S;
    const capH = plinthHeight * 0.24 * S;
    const plinthTopY = baseH + midH + capH - 0.025 * S;

    const L = strictLayout({
        S,
        baseW: 1.24 * S, baseH, baseD: 1.38 * S,
        midW: 0.96 * S, midH, midD: 1.12 * S,
        capW: 1.08 * S, capH, capD: 1.22 * S,
        plinthTopY,
        bodyH: 0.94 * S,
        chestY: plinthTopY + 0.54 * S,
        chestZ: 0.14 * S,
        headY: plinthTopY + 0.80 * S,
        headZ: 0.22 * S,
        headW: 0.42 * S,
        headH: 0.38 * S,
        headD: 0.36 * S,
        crownTopY: plinthTopY + 1.06 * S,
        shoulderX: 0.195 * S,
        haunchX: 0.21 * S,
        isAgyo: mouthPose === 'agyo_open' ? 1 : 0,
        hasAccents: hasShrineAccents ? 1 : 0
    });

    const matStone = makeMat('mat_komainu_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle', aoBottom: 0.56
    });
    const matStoneDark = makeMat('mat_komainu_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.91, metalness: 0.03,
        microKind: 'stone', weathering: 'subtle', aoBottom: 0.52
    });
    const matStoneTrim = makeMat('mat_komainu_stone_trim', 'secondary_trim', {
        color: pal.stoneTrim, roughness: 0.82, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle'
    });
    const matMoss = makeMat('mat_komainu_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.0, aoBottom: 0.54
    });
    const matBib = makeMat('mat_komainu_bib', 'cloth_accent', {
        color: pal.bib, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPaper = makeMat('mat_komainu_shide', 'cloth_accent', {
        color: '#F5F0E4', roughness: 0.70, metalness: 0.01
    });
    const matRope = makeMat('mat_komainu_rope', 'wood_natural', {
        color: pal.rope, roughness: 0.80, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_komainu_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matEye = makeMat('mat_komainu_eye', 'glass_clear', {
        color: pal.eye, roughness: 0.11, metalness: 0.18
    });
    const matLanternGlow = makeMat('mat_komainu_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_komainu_stone) matByName.mat_komainu_stone.color.set(p.stone);
        if (matByName.mat_komainu_stone_dark) matByName.mat_komainu_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_komainu_stone_trim) matByName.mat_komainu_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_komainu_moss) matByName.mat_komainu_moss.color.set(p.moss);
        if (matByName.mat_komainu_bib) matByName.mat_komainu_bib.color.set(p.bib);
        if (matByName.mat_komainu_rope) matByName.mat_komainu_rope.color.set(p.rope);
        if (matByName.mat_komainu_brass) matByName.mat_komainu_brass.color.set(p.brass);
        if (matByName.mat_komainu_lantern_glow) {
            matByName.mat_komainu_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_komainu_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_komainu_lantern_glow, g, 1.55);
        }
    });

    // ---- 1. Stepped Shrine Plinth ----
    const plinthBase = markNamedPart(makeMesh(
        'komainu_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.045 * S, 2, 2.45, 0.96)),
        matStoneDark
    ));
    plinthBase.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinthBase);

    const midCenterY = L.baseH + L.midH * 0.5 - 0.012 * S;
    const plinthMid = markNamedPart(makeMesh(
        'komainu_plinth_mid',
        bakeConvexEdgeHighlight(makeRoundedBox(L.midW, L.midH, L.midD, 0.036 * S, 2, 2.5, 0.94)),
        matStone
    ));
    plinthMid.position.set(0, midCenterY, 0);
    animGroup.add(plinthMid);

    const capCenterY = L.plinthTopY - L.capH * 0.5;
    const plinthCap = markNamedPart(makeMesh(
        'komainu_plinth_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.036 * S, 2, 2.4, 1.06)),
        matStoneTrim
    ));
    plinthCap.position.set(0, capCenterY, 0);
    animGroup.add(plinthCap);

    // Carved corner bolsters on middle plinth block
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.midH * 0.88, 0.11 * S, 0.02 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`plinth_bolster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bolsterGeo, matStoneTrim);
            b.position.set(sx * (L.midW * 0.47), midCenterY, sz * (L.midD * 0.47));
            animGroup.add(b);
        }
    }
    bolsterGeo.dispose();

    // Front & rear recessed shrine crest tablets (strictly proud of tapered plinthMid)
    const plaqueW = L.midW * 0.58;
    const plaqueH = Math.min(L.midH * 0.68, 0.24 * S);
    const plaqueD = 0.065 * S;
    const frontPlaque = markNamedPart(makeMesh(
        'komainu_front_plaque',
        makeRecessedPanel(plaqueW, plaqueH, plaqueD, 0.028 * S, 0.022 * S, 0.008 * S),
        matStoneTrim
    ));
    frontPlaque.position.set(0, midCenterY, L.midD * 0.5 + 0.018 * S);
    animGroup.add(frontPlaque);

    const wadangMat = makeCanvasDecal('mat_komainu_wadang', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: pal.bib
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.20, clipCircle: true });
    const decalDiam = Math.min(plaqueW, plaqueH) * 0.72;
    mountSurfaceDecal('komainu_plinth_crest', frontPlaque, wadangMat, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup
    });

    const rearPlaque = makeMesh(
        'komainu_rear_plaque',
        makeRecessedPanel(plaqueW * 0.92, plaqueH * 0.92, plaqueD, 0.026 * S, 0.02 * S, 0.008 * S),
        matStoneTrim
    );
    rearPlaque.position.set(0, midCenterY, -(L.midD * 0.5 + 0.018 * S));
    rearPlaque.rotation.y = Math.PI;
    animGroup.add(rearPlaque);

    // ---- 2. Seated Komainu Body, Haunches & Forelegs ----
    const statueGroup = animGroup;

    // Seated hindquarters & upright barrel chest loft
    const torsoPath = [
        [0, L.plinthTopY + 0.09 * S, -0.24 * S],
        [0, L.plinthTopY + 0.20 * S, -0.14 * S],
        [0, L.plinthTopY + 0.36 * S, -0.02 * S],
        [0, L.plinthTopY + 0.52 * S, 0.10 * S],
        [0, L.plinthTopY + 0.66 * S, 0.16 * S]
    ];
    const torsoStations = [
        { t: 0.0, profile: 'circle', scaleX: 0.20 * S, scaleY: 0.14 * S },
        { t: 0.28, profile: 'circle', scaleX: 0.25 * S, scaleY: 0.20 * S },
        { t: 0.58, profile: 'circle', scaleX: 0.22 * S, scaleY: 0.21 * S },
        { t: 0.84, profile: 'circle', scaleX: 0.24 * S, scaleY: 0.22 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.16 * S, scaleY: 0.15 * S }
    ];
    const torsoMesh = markNamedPart(makeMesh(
        'komainu_torso',
        makeLoftSurface(torsoPath, torsoStations, {
            tubularSeg: lodSeg(16, 10), radialSeg: lodSeg(14, 10),
            normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        }),
        matStone
    ));
    statueGroup.add(torsoMesh);

    // Seated pelvis anchor cushion embedded flush into plinth top
    const pelvisMesh = makeMesh(
        'komainu_pelvis_base',
        makeSmoothBlob(0.24 * S, { wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 6), amp: 0.04, scaleX: 1.12, scaleY: 0.68, scaleZ: 1.18, seed: 11 }),
        matStone
    );
    pelvisMesh.position.set(0, L.plinthTopY + 0.13 * S, -0.17 * S);
    statueGroup.add(pelvisMesh);

    // Muscular folded hind legs & rear paws
    const clawGeo = makeLatheProfile([[0, 0], [0.026 * S, 0.01 * S], [0.022 * S, 0.045 * S], [0, 0.075 * S]], lodSeg(8, 6));
    const rearPawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.095 * S, 0.21 * S, 0.032 * S, 2, 2.35));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const thigh = markNamedPart(makeMesh(
            `komainu_thigh_${tag}`,
            makeSmoothBlob(0.18 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.05, scaleX: 0.78, scaleY: 1.05, scaleZ: 1.18, seed: sgn > 0 ? 21 : 22 }),
            matStone
        ));
        thigh.position.set(sgn * L.haunchX, L.plinthTopY + 0.19 * S, -0.16 * S);
        thigh.rotation.set(0.18, sgn * 0.16, -sgn * 0.12);
        statueGroup.add(thigh);

        const rearPaw = makeMesh(`komainu_rear_paw_${tag}`, rearPawGeo, matStoneTrim);
        rearPaw.position.set(sgn * (L.haunchX + 0.03 * S), L.plinthTopY + 0.042 * S, -0.02 * S);
        rearPaw.rotation.y = sgn * 0.18;
        statueGroup.add(rearPaw);

        for (let t = -1; t <= 1; t++) {
            const toe = makeMesh(`komainu_rear_claw_${tag}_${t + 2}`, clawGeo, matStoneDark);
            toe.position.set(sgn * (L.haunchX + 0.03 * S) + t * 0.042 * S, L.plinthTopY + 0.028 * S, 0.075 * S);
            toe.rotation.x = Math.PI * 0.44;
            statueGroup.add(toe);
        }
    }
    rearPawGeo.dispose();

    // Planted straight forelegs, shoulder muscle caps, & front paws
    const frontPawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.105 * S, 0.20 * S, 0.036 * S, 2, 2.35));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const legPts = [
            [sgn * L.shoulderX, L.plinthTopY + 0.52 * S, 0.16 * S],
            [sgn * (L.shoulderX + 0.015 * S), L.plinthTopY + 0.30 * S, 0.24 * S],
            [sgn * (L.shoulderX - 0.01 * S), L.plinthTopY + 0.06 * S, 0.27 * S]
        ];
        const foreleg = markNamedPart(makeMesh(
            `komainu_foreleg_${tag}`,
            makeTaperedTube(legPts, [0.095 * S, 0.082 * S, 0.072 * S], lodSeg(10, 6), lodSeg(10, 8)),
            matStone
        ));
        statueGroup.add(foreleg);

        const shoulder = makeMesh(
            `komainu_shoulder_${tag}`,
            makeSmoothBlob(0.125 * S, { wSeg: lodSeg(9, 6), hSeg: lodSeg(7, 6), amp: 0.06, scaleX: 0.92, scaleY: 1.08, scaleZ: 1.05, seed: sgn > 0 ? 31 : 32 }),
            matStone
        );
        shoulder.position.set(sgn * (L.shoulderX + 0.01 * S), L.plinthTopY + 0.50 * S, 0.15 * S);
        statueGroup.add(shoulder);

        // Decorative carved stone elbow tuft on rear of foreleg
        const elbowTuft = makeMesh(
            `komainu_elbow_tuft_${tag}`,
            makeTaperedTube([
                [sgn * (L.shoulderX + 0.015 * S), L.plinthTopY + 0.34 * S, 0.19 * S],
                [sgn * (L.shoulderX + 0.045 * S), L.plinthTopY + 0.31 * S, 0.11 * S],
                [sgn * (L.shoulderX + 0.035 * S), L.plinthTopY + 0.37 * S, 0.06 * S]
            ], [0.044 * S, 0.034 * S, 0.016 * S], lodSeg(8, 6), lodSeg(8, 6)),
            matStoneTrim
        );
        statueGroup.add(elbowTuft);

        const pawY = L.plinthTopY + 0.046 * S;
        const frontPaw = markNamedPart(makeMesh(`komainu_front_paw_${tag}`, frontPawGeo, matStoneTrim));
        frontPaw.position.set(sgn * (L.shoulderX - 0.01 * S), pawY, 0.30 * S);
        frontPaw.rotation.y = sgn * 0.08;
        statueGroup.add(frontPaw);

        for (let t = -1; t <= 1; t++) {
            const claw = makeMesh(`komainu_front_claw_${tag}_${t + 2}`, clawGeo, matStoneDark);
            claw.position.set(sgn * (L.shoulderX - 0.01 * S) + t * 0.046 * S, L.plinthTopY + 0.030 * S, 0.39 * S);
            claw.rotation.x = Math.PI * 0.45;
            statueGroup.add(claw);
        }
    }
    frontPawGeo.dispose();
    clawGeo.dispose();

    // ---- 3. Head, Baroque Mane Curls, Eyes & Agyo/Ungyo Jaw ----
    const headMesh = markNamedPart(makeMesh(
        'komainu_head_cranium',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.12 * S, 3, 2.30, 0.92)),
        matStone
    ));
    headMesh.position.set(0, L.headY, L.headZ);
    statueGroup.add(headMesh);

    // Sculpted broad snout & flared nostrils
    const snoutMesh = markNamedPart(makeMesh(
        'komainu_snout',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.135 * S, 0.16 * S, 0.052 * S, 2, 2.30)),
        matStoneTrim
    ));
    snoutMesh.position.set(0, L.headY - 0.035 * S, L.headZ + 0.175 * S);
    statueGroup.add(snoutMesh);

    const noseMesh = makeMesh(
        'komainu_nose',
        makeSmoothBlob(0.058 * S, { wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6), amp: 0.05, scaleX: 1.45, scaleY: 0.85, scaleZ: 0.92, seed: 40 }),
        matStoneDark
    );
    noseMesh.position.set(0, L.headY + 0.008 * S, L.headZ + 0.245 * S);
    statueGroup.add(noseMesh);

    // Prominent furrowed guardian brow ridges, eyes, cheeks & cupped ears
    const rEye = 0.040 * S;
    const eyeGeo = makeSmoothBlob(rEye, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.0, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.78 });
    const rimGeo = makeLatheProfile([
        [rEye * 0.85, -0.012 * S], [rEye * 1.24, 0], [rEye * 1.24, 0.018 * S], [rEye * 0.88, 0.022 * S]
    ], lodSeg(12, 8));
    const earPts = [[-0.048 * S, 0], [0.048 * S, 0], [0.058 * S, 0.095 * S], [0.022 * S, 0.145 * S], [-0.022 * S, 0.145 * S], [-0.058 * S, 0.095 * S]];
    const earGeo = makeBeveledExtrude(earPts, 0.045 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.015 * S });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const browPts = [
            [sgn * 0.032 * S, L.headY + 0.072 * S, L.headZ + 0.185 * S],
            [sgn * 0.105 * S, L.headY + 0.118 * S, L.headZ + 0.195 * S],
            [sgn * 0.175 * S, L.headY + 0.092 * S, L.headZ + 0.145 * S]
        ];
        const brow = makeMesh(
            `komainu_brow_${tag}`,
            makeTaperedTube(browPts, [0.026 * S, 0.036 * S, 0.024 * S], lodSeg(8, 6), lodSeg(8, 6)),
            matStoneTrim
        );
        statueGroup.add(brow);

        const eyeRim = makeMesh(`komainu_eye_rim_${tag}`, rimGeo, matStoneDark);
        eyeRim.position.set(sgn * 0.098 * S, L.headY + 0.046 * S, L.headZ + 0.165 * S);
        eyeRim.rotation.set(Math.PI * 0.5, 0, -sgn * 0.18);
        statueGroup.add(eyeRim);

        const eye = markNamedPart(makeMesh(`komainu_eye_${tag}`, eyeGeo, matEye));
        eye.position.set(sgn * 0.098 * S, L.headY + 0.046 * S, L.headZ + 0.176 * S);
        statueGroup.add(eye);

        const cheek = makeMesh(
            `komainu_cheek_${tag}`,
            makeSmoothBlob(0.088 * S, { wSeg: lodSeg(8, 6), hSeg: lodSeg(7, 6), amp: 0.05, scaleX: 1.05, scaleY: 0.85, scaleZ: 0.95, seed: sgn > 0 ? 41 : 42 }),
            matStoneTrim
        );
        cheek.position.set(sgn * 0.155 * S, L.headY - 0.052 * S, L.headZ + 0.115 * S);
        statueGroup.add(cheek);

        const ear = markNamedPart(makeMesh(`komainu_ear_${tag}`, earGeo, matStone));
        ear.position.set(sgn * 0.165 * S, L.headY + 0.125 * S, L.headZ - 0.02 * S);
        ear.rotation.set(-0.18, sgn * 0.34, -sgn * 0.42);
        statueGroup.add(ear);
    }
    eyeGeo.dispose();
    rimGeo.dispose();
    earGeo.dispose();

    // Agyo (open roaring mouth + fangs + tongue + sacred pearl) vs Ungyo (closed jaw + guardian horn)
    if (mouthPose === 'agyo_open') {
        const jawOpen = markNamedPart(makeMesh(
            'komainu_jaw_agyo',
            bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.075 * S, 0.165 * S, 0.028 * S, 2, 2.35)),
            matStone
        ));
        jawOpen.position.set(0, L.headY - 0.152 * S, L.headZ + 0.145 * S);
        jawOpen.rotation.x = 0.42;
        statueGroup.add(jawOpen);

        const mouthCavity = makeMesh(
            'komainu_mouth_cavity',
            makeRoundedBox(0.16 * S, 0.085 * S, 0.11 * S, 0.025 * S, 1, 2.5),
            matStoneDark
        );
        mouthCavity.position.set(0, L.headY - 0.098 * S, L.headZ + 0.145 * S);
        statueGroup.add(mouthCavity);

        const tongue = makeMesh(
            'komainu_tongue',
            makeSmoothBlob(0.048 * S, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 6), amp: 0.04, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.35 }),
            matBib
        );
        tongue.position.set(0, L.headY - 0.126 * S, L.headZ + 0.175 * S);
        tongue.rotation.x = 0.32;
        statueGroup.add(tongue);

        const fangGeo = makeLatheProfile([[0, 0], [0.018 * S, 0.008 * S], [0.012 * S, 0.036 * S], [0, 0.056 * S]], lodSeg(7, 6));
        for (const sgn of [-1, 1]) {
            const upFang = makeMesh(`komainu_fang_up_${sgn > 0 ? 'l' : 'r'}`, fangGeo, matPaper);
            upFang.position.set(sgn * 0.068 * S, L.headY - 0.085 * S, L.headZ + 0.212 * S);
            upFang.rotation.x = Math.PI;
            statueGroup.add(upFang);

            const loFang = makeMesh(`komainu_fang_lo_${sgn > 0 ? 'l' : 'r'}`, fangGeo, matPaper);
            loFang.position.set(sgn * 0.058 * S, L.headY - 0.135 * S, L.headZ + 0.198 * S);
            loFang.rotation.x = 0.25;
            statueGroup.add(loFang);
        }
        fangGeo.dispose();

        const rPearl = 0.034 * S;
        const mouthPearl = makeMesh(
            'komainu_mouth_pearl',
            makeSmoothBlob(rPearl, { wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6), amp: 0.0 }),
            matBrass
        );
        mouthPearl.position.set(0, L.headY - 0.095 * S, L.headZ + 0.188 * S);
        statueGroup.add(mouthPearl);
    } else {
        const jawClosed = markNamedPart(makeMesh(
            'komainu_jaw_ungyo',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.088 * S, 0.155 * S, 0.032 * S, 2, 2.35)),
            matStone
        ));
        jawClosed.position.set(0, L.headY - 0.118 * S, L.headZ + 0.158 * S);
        jawClosed.rotation.x = 0.06;
        statueGroup.add(jawClosed);

        // Authentic Ungyo single guardian horn on crown
        const hornGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0.01 * S], [0.038 * S, 0.065 * S], [0.022 * S, 0.135 * S], [0, 0.185 * S]
        ], lodSeg(10, 8));
        const horn = markNamedPart(makeMesh('komainu_ungyo_horn', hornGeo, matStoneTrim));
        horn.position.set(0, L.headY + 0.155 * S, L.headZ + 0.06 * S);
        horn.rotation.x = 0.36;
        statueGroup.add(horn);
    }

    // Baroque spiral mane curls framing the face & cascading down upper back
    const rCurl = 0.072 * S;
    const maneCurlGeo = makeSmoothBlob(rCurl, { wSeg: lodSeg(8, 6), hSeg: lodSeg(7, 6), amp: 0.10, scaleX: 1.05, scaleY: 1.0, scaleZ: 1.1 });
    const maneCount = 10;
    for (let i = 0; i < maneCount; i++) {
        const ang = (i / maneCount) * Math.PI * 2;
        const mx = Math.sin(ang) * 0.215 * S;
        const my = L.headY + Math.cos(ang) * 0.185 * S;
        const mz = L.headZ - 0.065 * S - Math.abs(Math.cos(ang)) * 0.03 * S;
        const curl = makeMesh(`komainu_mane_ring_${i + 1}`, maneCurlGeo, i % 2 === 0 ? matStoneTrim : matStone);
        curl.position.set(mx, my, mz);
        curl.rotation.set(rand() * 0.25, ang * 0.5, rand() * 0.25);
        statueGroup.add(curl);
    }
    // Rear mane cascade (for rich back_34 & top_down silhouette)
    for (let j = 0; j < 6; j++) {
        const row = Math.floor(j / 3);
        const col = (j % 3) - 1;
        const backCurl = makeMesh(`komainu_mane_back_${j + 1}`, maneCurlGeo, row === 0 ? matStoneTrim : matStone);
        backCurl.position.set(col * 0.115 * S, L.headY - 0.06 * S - row * 0.125 * S, L.headZ - 0.185 * S - row * 0.045 * S);
        backCurl.scale.set(1.08, 1.12, 0.92);
        statueGroup.add(backCurl);
    }
    maneCurlGeo.dispose();

    // ---- 4. Flame-Like Upright Curled Tail (Hero back_34 & top_down silhouette) ----
    const tailSpinePts = [
        [0, L.plinthTopY + 0.14 * S, -0.32 * S],
        [0, L.plinthTopY + 0.26 * S, -0.44 * S],
        [0, L.plinthTopY + 0.48 * S, -0.45 * S],
        [0, L.plinthTopY + 0.66 * S, -0.35 * S],
        [0, L.plinthTopY + 0.72 * S, -0.24 * S]
    ];
    const tailMain = markNamedPart(makeMesh(
        'komainu_tail_main',
        makeTaperedTube(tailSpinePts, [0.075 * S, 0.088 * S, 0.078 * S, 0.056 * S, 0.028 * S], lodSeg(14, 10), lodSeg(10, 8)),
        matStoneTrim
    ));
    statueGroup.add(tailMain);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plumePts = [
            [sgn * 0.02 * S, L.plinthTopY + 0.38 * S, -0.43 * S],
            [sgn * 0.13 * S, L.plinthTopY + 0.52 * S, -0.42 * S],
            [sgn * 0.19 * S, L.plinthTopY + 0.65 * S, -0.34 * S],
            [sgn * 0.12 * S, L.plinthTopY + 0.69 * S, -0.26 * S]
        ];
        const tailPlume = makeMesh(
            `komainu_tail_plume_${tag}`,
            makeTaperedTube(plumePts, [0.052 * S, 0.058 * S, 0.044 * S, 0.020 * S], lodSeg(10, 8), lodSeg(8, 6)),
            matStone
        );
        statueGroup.add(tailPlume);
    }

    // ---- 5. Shrine Accents (Shimenawa, Vermilion Bib, Bell, Shide, Asymmetric Lantern & Moss) ----
    if (hasShrineAccents) {
        // Vermilion shrine bib (yodarekake) draped over chest
        const bibMesh = markNamedPart(makeMesh(
            'komainu_shrine_bib',
            makeCurvedPatch(0.28 * S, 0.25 * S, 0.022 * S, 1.35, 0.55, { segX: 10, segY: 8, oval: 0.78 }),
            matBib
        ));
        bibMesh.position.set(0, L.chestY - 0.03 * S, L.chestZ + 0.215 * S);
        bibMesh.rotation.x = 0.22;
        statueGroup.add(bibMesh);

        // Braided shimenawa rope collar wrapping around the upper chest/neck
        const ropePts = [];
        const ropeSegs = 12;
        for (let i = 0; i < ropeSegs; i++) {
            const a = (i / ropeSegs) * Math.PI * 2;
            const rx = Math.sin(a) * 0.235 * S;
            const rz = L.chestZ + 0.02 * S + Math.cos(a) * 0.215 * S;
            const ry = L.chestY + 0.11 * S - Math.cos(a) * 0.055 * S;
            ropePts.push([rx, ry, rz]);
        }
        const shimenawa = markNamedPart(makeMesh(
            'komainu_shimenawa_rope',
            makeTaperedTube(ropePts, 0.036 * S, lodSeg(18, 12), lodSeg(8, 6), { closed: true }),
            matRope
        ));
        statueGroup.add(shimenawa);

        // Brass suzu shrine bell centered on the shimenawa collar
        const rBell = 0.042 * S;
        const bellMesh = markNamedPart(makeMesh(
            'komainu_shrine_bell',
            makeLatheProfile([
                [0, -rBell], [rBell * 0.92, -rBell * 0.55], [rBell, 0],
                [rBell * 0.85, rBell * 0.65], [rBell * 0.35, rBell * 0.95], [0, rBell]
            ], lodSeg(12, 8)),
            matBrass
        ));
        bellMesh.position.set(0, L.chestY + 0.032 * S, L.chestZ + 0.245 * S);
        statueGroup.add(bellMesh);

        // 3 Zigzag white Shide paper talismans hanging from the shimenawa
        const shidePts = [
            [-0.022 * S, 0], [0.022 * S, 0], [0.028 * S, -0.045 * S], [0.008 * S, -0.052 * S],
            [0.032 * S, -0.095 * S], [0.006 * S, -0.105 * S], [0.024 * S, -0.148 * S],
            [-0.018 * S, -0.148 * S], [-0.006 * S, -0.105 * S], [-0.028 * S, -0.095 * S],
            [-0.008 * S, -0.052 * S], [-0.026 * S, -0.045 * S]
        ];
        const shideGeo = makeBeveledExtrude(shidePts, 0.009 * S, 0.002 * S, { axis: 'z' });
        for (const [si, sx, sy, sz, ry] of [
            [1, -0.115 * S, L.chestY + 0.075 * S, L.chestZ + 0.215 * S, -0.45],
            [2, 0.115 * S, L.chestY + 0.075 * S, L.chestZ + 0.215 * S, 0.45],
            [3, 0, L.chestY + 0.125 * S, L.chestZ - 0.195 * S, Math.PI]
        ]) {
            const shide = makeMesh(`komainu_shide_${si}`, shideGeo, matPaper);
            shide.position.set(sx, sy, sz);
            shide.rotation.set(0.14, ry, 0);
            statueGroup.add(shide);
        }
        shideGeo.dispose();

        // Asymmetric miniature stone lantern (ishidoro) clamped inside front-right plinth base
        const lanX = -(L.baseW * 0.5 - 0.145 * S);
        const lanZ = L.baseD * 0.5 - 0.155 * S;
        const lanBaseY = L.baseH - 0.01 * S;

        const lanPed = markNamedPart(makeMesh(
            'komainu_mini_lantern_base',
            makeLatheProfile([
                [0, 0], [0.11 * S, 0], [0.095 * S, 0.055 * S], [0.055 * S, 0.075 * S],
                [0.048 * S, 0.22 * S], [0.098 * S, 0.255 * S], [0.105 * S, 0.285 * S], [0, 0.285 * S]
            ], lodSeg(8, 6)),
            matStoneTrim
        ));
        lanPed.position.set(lanX, lanBaseY, lanZ);
        statueGroup.add(lanPed);

        const fireBoxY = lanBaseY + 0.285 * S;
        const fireBoxH = 0.135 * S;
        const lanCore = markNamedPart(makeMesh(
            'komainu_mini_lantern_glow',
            makeRoundedBox(0.11 * S, fireBoxH - 0.015 * S, 0.11 * S, 0.02 * S, 1, 2.5),
            matLanternGlow,
            false
        ));
        lanCore.position.set(lanX, fireBoxY + fireBoxH * 0.5, lanZ);
        statueGroup.add(lanCore);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `lantern_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [lanX + sx * 0.068 * S, fireBoxY, lanZ + sz * 0.068 * S],
                    [lanX + sx * 0.068 * S, fireBoxY + fireBoxH, lanZ + sz * 0.068 * S],
                    0.014 * S, matStoneDark, { parent: statueGroup, embed: 0.012 * S }
                );
            }
        }

        const lanRoof = markNamedPart(makeMesh(
            'komainu_mini_lantern_roof',
            makeLatheProfile([
                [0, 0], [0.155 * S, 0], [0.148 * S, 0.028 * S], [0.088 * S, 0.078 * S],
                [0.032 * S, 0.115 * S], [0.042 * S, 0.145 * S], [0, 0.185 * S]
            ], lodSeg(8, 6)),
            matStone
        ));
        lanRoof.position.set(lanX, fireBoxY + fireBoxH - 0.008 * S, lanZ);
        statueGroup.add(lanRoof);

        // Asymmetric velvety moss cushions on plinth step & rear haunch
        const mossGeo = makeSmoothBlob(0.085 * S, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 6), amp: 0.14, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.15, seed: 77 });
        for (const [mi, mx, my, mz, sc] of [
            [1, L.baseW * 0.36, L.baseH + 0.015 * S, L.baseD * 0.36, 1.0],
            [2, L.baseW * 0.38, L.baseH + 0.012 * S, -L.baseD * 0.32, 0.85],
            [3, -L.capW * 0.34, L.plinthTopY + 0.012 * S, -L.capD * 0.36, 0.78],
            [4, L.capW * 0.36, L.plinthTopY + 0.015 * S, 0.18 * S, 0.72]
        ]) {
            const moss = makeMesh(`komainu_moss_tuft_${mi}`, mossGeo, matMoss);
            moss.position.set(mx, my, mz);
            moss.scale.setScalar(sc);
            moss.rotation.y = rand() * Math.PI;
            statueGroup.add(moss);
        }
        mossGeo.dispose();
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, 0, L.baseD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.crownTopY, L.headZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('offering_slot', animGroup, [0.16 * S, L.plinthTopY, L.capD * 0.40], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinthBase, plinthMid, plinthCap], { name: 'col_komainu_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([torsoMesh, headMesh, tailMain], { name: 'col_komainu_statue', type: 'box', parentNode: animGroup, layer: 'architecture' });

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