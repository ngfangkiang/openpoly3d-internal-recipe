// Asset: gummy_bear_candy | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'gummy_bear_candy',
    name: 'Gummy Bear Candy',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'sweet_candy'],
    sceneTags: ['gummy', 'bear', 'candy', 'food', 'sweet', 'dessert', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'strawberry', options: ['strawberry', 'pineapple', 'apple', 'orange', 'blueberry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chubbiness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasSugarCoating: { type: 'boolean', group: 'structure', default: true },
        hasPaperCup: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ruby Berry Gummy', values: { flavor: 'strawberry', accentColor: '', chubbiness: 1.0, hasSugarCoating: true, hasPaperCup: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Bare Pineapple', values: { flavor: 'pineapple', accentColor: '', chubbiness: 0.85, hasSugarCoating: false, hasPaperCup: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Jumbo Frosted Citrus', values: { flavor: 'orange', accentColor: '', chubbiness: 1.20, hasSugarCoating: true, hasPaperCup: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Neon Sour Berry', values: { flavor: 'blueberry', accentColor: '#00E5FF', chubbiness: 1.05, hasSugarCoating: true, hasPaperCup: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sour Apple Bare', values: { flavor: 'apple', accentColor: '', chubbiness: 1.10, hasSugarCoating: true, hasPaperCup: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['glazed_berry_donut', 'swirl_lollipop_candy', 'striped_candy_jar', 'strawberry_cupcake_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, lodSeg, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeBeveledExtrude,
        makeFaceted, bakeConvexEdgeHighlight,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['strawberry', 'pineapple', 'apple', 'orange', 'blueberry'], 'strawberry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chubbiness = clamp(options.chubbiness, 0.85, 1.20, 1.0);
    const hasSugarCoating = options.hasSugarCoating !== undefined ? Boolean(options.hasSugarCoating) : true;
    const hasPaperCup = options.hasPaperCup !== undefined ? Boolean(options.hasPaperCup) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, chubbiness, hasSugarCoating, hasPaperCup, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        strawberry: { body: '#E83A59', recess: '#B81D3A', frost: '#F598AA', core: '#FF5C8A', trim: '#FF8FA3', label: 'BERRY' },
        pineapple: { body: '#F7C931', recess: '#C99612', frost: '#FCE48B', core: '#FFE066', trim: '#FFD166', label: 'GOLD' },
        apple: { body: '#48C75A', recess: '#268C38', frost: '#9CE3A4', core: '#72F084', trim: '#80ED99', label: 'APPLE' },
        orange: { body: '#FF7B29', recess: '#C84E0E', frost: '#FFB885', core: '#FFA347', trim: '#FFAD60', label: 'CITRUS' },
        blueberry: { body: '#3B78F2', recess: '#1D4AB8', frost: '#94B8FA', core: '#4DD2FF', trim: '#74A9FF', label: 'BLUE' }
    };
    const pal = PALETTES[flavor] || PALETTES.strawberry;
    const bodyHex = resolveHex(accentColor, pal.body);
    const coreHex = resolveHex(accentColor, pal.core);

    const cupBaseY = hasPaperCup ? 0.022 * S : 0.0;
    const L = strictLayout({
        S,
        chubbiness,
        cupBaseY,
        cupH: 0.105 * S,
        rCupBot: 0.132 * S * Math.sqrt(chubbiness),
        rCupTop: 0.172 * S * Math.sqrt(chubbiness),
        torsoW: 0.210 * S * chubbiness,
        torsoH: 0.215 * S,
        torsoD: 0.165 * S * chubbiness,
        torsoY: cupBaseY + 0.132 * S,
        rHead: 0.106 * S * (0.65 + 0.35 * chubbiness),
        headY: cupBaseY + 0.308 * S,
        rEar: 0.044 * S,
        rSnout: 0.048 * S,
        rArm: 0.044 * S * Math.sqrt(chubbiness),
        rLeg: 0.052 * S * Math.sqrt(chubbiness),
        coreY: cupBaseY + 0.155 * S,
        coreZ: 0.078 * S * chubbiness,
        centerY: cupBaseY + 0.215 * S
    });

    const matBody = makeMat('mat_gummy_body', 'organic_skin', {
        color: bodyHex, roughness: 0.14, metalness: 0.04,
        clearcoat: 0.88, clearcoatRoughness: 0.08,
        hdrClearcoat: 0.92, hdrClearcoatRoughness: 0.06,
        aoMode: 'warm'
    });
    const matRecess = makeMat('mat_gummy_recess', 'primary_surface', {
        color: pal.recess, roughness: 0.26, metalness: 0.03,
        clearcoat: 0.55, clearcoatRoughness: 0.16,
        aoMode: 'warm'
    });
    const matFrost = makeMat('mat_gummy_frost', 'secondary_trim', {
        color: pal.frost, roughness: 0.72, metalness: 0.01,
        aoMode: 'warm'
    });
    const matEye = makeMat('mat_gummy_eye', 'glass_clear', {
        color: '#2A181D', roughness: 0.08, metalness: 0.12
    });
    const matGlint = makeMat('mat_gummy_glint', 'primary_surface', {
        color: '#FFFDF8', roughness: 0.10, metalness: 0.05
    });
    const matCore = makeMat('mat_gummy_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.06,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matSugar = makeMat('mat_sugar_crystal', 'stone_mineral', {
        color: '#FFFBF2', roughness: 0.86, metalness: 0.02
    });
    const matPaper = makeMat('mat_paper_cup', 'cloth_accent', {
        color: '#FFF6E5', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_cup_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.02
    });
    const matBrass = makeMat('mat_foil_hardware', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });

    const matLabelDecal = makeCanvasDecal('mat_candy_label_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF8EC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.recess;
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, w * 0.5, h * 0.44, w - 72);
        ctx.fillStyle = '#7A5438';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('GUMMY CO.', w * 0.5, h * 0.76, w - 80);
    }, { width: 512, height: 256, roughness: 0.68, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.strawberry;
        const bHex = rHex(applied.accentColor, p.body);
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_gummy_body) matByName.mat_gummy_body.color.set(bHex);
        if (matByName.mat_gummy_recess) matByName.mat_gummy_recess.color.set(p.recess);
        if (matByName.mat_gummy_frost) matByName.mat_gummy_frost.color.set(p.frost);
        if (matByName.mat_cup_trim) matByName.mat_cup_trim.color.set(p.trim);
        if (matByName.mat_gummy_core) {
            matByName.mat_gummy_core.color.set(cHex);
            setDayEmissive(matByName.mat_gummy_core, cHex, 0.18);
            setNightEmissive(matByName.mat_gummy_core, cHex, 1.35);
        }
    });

    // Primary Torso & Molded Back Pad
    const torsoGeo = makeRoundedBox(L.torsoW, L.torsoH, L.torsoD, 0.068 * S, lodSeg(3, 2), 2.35, 0.86);
    const torsoMesh = markNamedPart(makeMesh('gummy_torso_body', torsoGeo, matBody));
    torsoMesh.position.set(0, L.torsoY, 0);
    animGroup.add(torsoMesh);
    torsoGeo.dispose();

    const bellyGeo = makeSmoothBlob(0.082 * S, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.015, freq: 2.2,
        scaleX: 1.05 * L.chubbiness, scaleY: 1.02, scaleZ: 0.62 * L.chubbiness, seed: 11
    });
    const bellyMesh = markNamedPart(makeMesh('gummy_belly_pad', bellyGeo, matBody));
    bellyMesh.position.set(0, L.torsoY - 0.010 * S, L.torsoD * 0.34);
    animGroup.add(bellyMesh);
    bellyGeo.dispose();

    const backMoldGeo = makeRoundedBox(L.torsoW * 0.72, L.torsoH * 0.74, 0.032 * S, 0.014 * S, 2, 2.3);
    const backMoldMesh = markNamedPart(makeMesh('gummy_back_mold_pad', backMoldGeo, matFrost));
    backMoldMesh.position.set(0, L.torsoY + 0.004 * S, -L.torsoD * 0.44);
    animGroup.add(backMoldMesh);
    backMoldGeo.dispose();

    const tailGeo = makeSmoothBlob(0.034 * S, {
        wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.04, freq: 3.0,
        scaleX: 1.05, scaleY: 0.96, scaleZ: 0.92, seed: 19
    });
    const tailMesh = markNamedPart(makeMesh('gummy_tail_puff', tailGeo, matBody));
    tailMesh.position.set(0, L.torsoY - L.torsoH * 0.28, -L.torsoD * 0.50);
    animGroup.add(tailMesh);
    tailGeo.dispose();

    // Energy Core Pivot: Embossed Translucent-Look Belly Heart
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.003 * S, bobHz: 1.1 }
    });
    const heartPts = [];
    for (let i = 0; i < 16; i++) {
        const t = (i / 16) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3) * 0.0022 * S;
        const hy = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.0022 * S;
        heartPts.push([hx, hy]);
    }
    const heartGeo = makeBeveledExtrude(heartPts, 0.018 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 });
    const heartMesh = markNamedPart(makeMesh('gummy_belly_heart_core', heartGeo, matCore));
    heartMesh.position.set(0, 0, 0.004 * S);
    corePivot.add(heartMesh);
    heartGeo.dispose();

    // Head, Ears, Snout & Facial Details
    const headGeo = makeSmoothBlob(L.rHead, {
        wSeg: lodSeg(16, 12), hSeg: lodSeg(12, 8), amp: 0.012, freq: 2.0,
        scaleX: 1.12, scaleY: 0.96, scaleZ: 0.98, seed: 27
    });
    const headMesh = markNamedPart(makeMesh('gummy_head_cranium', headGeo, matBody));
    headMesh.position.set(0, L.headY, 0.006 * S);
    animGroup.add(headMesh);
    headGeo.dispose();

    const snoutGeo = makeSmoothBlob(L.rSnout, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 8), amp: 0.015, freq: 2.5,
        scaleX: 1.18, scaleY: 0.88, scaleZ: 0.95, seed: 31
    });
    const snoutMesh = markNamedPart(makeMesh('gummy_snout_muzzle', snoutGeo, matBody));
    snoutMesh.position.set(0, L.headY - 0.018 * S, L.rHead * 0.86);
    animGroup.add(snoutMesh);
    snoutGeo.dispose();

    const noseGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.022 * S, 0.009 * S, 2, 2.4);
    const noseMesh = markNamedPart(makeMesh('gummy_nose_button', noseGeo, matRecess));
    noseMesh.position.set(0, L.headY - 0.004 * S, L.rHead * 0.86 + L.rSnout * 0.82);
    animGroup.add(noseMesh);
    noseGeo.dispose();

    const smileGeo = makeTaperedTube([
        [-0.024 * S, L.headY - 0.026 * S, L.rHead * 0.86 + L.rSnout * 0.76],
        [0, L.headY - 0.036 * S, L.rHead * 0.86 + L.rSnout * 0.84],
        [0.024 * S, L.headY - 0.026 * S, L.rHead * 0.86 + L.rSnout * 0.76]
    ], 0.0045 * S, 8, 6);
    animGroup.add(makeMesh('gummy_mouth_smile', smileGeo, matRecess));
    smileGeo.dispose();

    const earOuterGeo = makeSmoothBlob(L.rEar, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 8), amp: 0.018, freq: 2.4,
        scaleX: 1.0, scaleY: 1.04, scaleZ: 0.56, seed: 41
    });
    const earInnerGeo = makeSmoothBlob(L.rEar * 0.58, {
        wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.01, freq: 2.0,
        scaleX: 1.0, scaleY: 1.0, scaleZ: 0.44, seed: 43
    });
    const eyeGeo = new THREE.SphereGeometry(0.0165 * S, 10, 8);
    const glintGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    const cheekGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const earOuter = markNamedPart(makeMesh(`gummy_ear_${side}_outer`, earOuterGeo, matBody));
        earOuter.position.set(sgn * L.rHead * 0.86, L.headY + L.rHead * 0.76, -0.006 * S);
        earOuter.rotation.set(0.06, -sgn * 0.14, -sgn * 0.34);
        animGroup.add(earOuter);

        const earInner = makeMesh(`gummy_ear_${side}_inner`, earInnerGeo, matRecess);
        earInner.position.set(sgn * L.rHead * 0.86, L.headY + L.rHead * 0.75, 0.010 * S);
        earInner.rotation.set(0.06, -sgn * 0.14, -sgn * 0.34);
        animGroup.add(earInner);

        const eye = markNamedPart(makeMesh(`gummy_eye_${side}`, eyeGeo, matEye));
        eye.position.set(sgn * L.rHead * 0.42, L.headY + 0.020 * S, L.rHead * 0.86);
        eye.scale.set(0.95, 1.08, 0.72);
        animGroup.add(eye);

        const glint = makeMesh(`gummy_eye_${side}_glint`, glintGeo, matGlint, false);
        glint.position.set(sgn * L.rHead * 0.42 + 0.005 * S, L.headY + 0.026 * S, L.rHead * 0.86 + 0.010 * S);
        animGroup.add(glint);

        const cheek = makeMesh(`gummy_cheek_${side}`, cheekGeo, matFrost);
        cheek.position.set(sgn * L.rHead * 0.64, L.headY - 0.016 * S, L.rHead * 0.70);
        cheek.scale.set(1.1, 0.72, 0.55);
        animGroup.add(cheek);
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();
    eyeGeo.dispose();
    glintGeo.dispose();
    cheekGeo.dispose();

    // Asymmetric Tilted Gummy Bowtie at Neck
    const bowWingGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.020 * S, 0.008 * S, 2, 2.3);
    const bowKnotGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.008 * S, 2, 2.4);
    const bowY = L.torsoY + L.torsoH * 0.42;
    const bowZ = L.torsoD * 0.46;
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const wing = makeMesh(`gummy_bowtie_${side}`, bowWingGeo, matRecess);
        wing.position.set(sgn * 0.028 * S + 0.005 * S, bowY + sgn * 0.004 * S, bowZ);
        wing.rotation.set(0.08, -sgn * 0.16, 0.14 - sgn * 0.18);
        animGroup.add(wing);
    }
    const bowKnot = markNamedPart(makeMesh('gummy_bowtie_knot', bowKnotGeo, matBrass));
    bowKnot.position.set(0.005 * S, bowY, bowZ + 0.005 * S);
    bowKnot.rotation.z = 0.14;
    animGroup.add(bowKnot);
    bowWingGeo.dispose();
    bowKnotGeo.dispose();

    // Chubby Molded Arms, Paws, Seated Legs & Foot Pads
    const armGeo = makeSmoothBlob(L.rArm, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 8), amp: 0.015, freq: 2.2,
        scaleX: 0.94, scaleY: 1.02, scaleZ: 1.48, seed: 53
    });
    const pawPadGeo = makeSmoothBlob(L.rArm * 0.52, {
        wSeg: 8, hSeg: 6, amp: 0.01, freq: 2.0,
        scaleX: 1.0, scaleY: 1.05, scaleZ: 0.45, seed: 59
    });
    const legGeo = makeSmoothBlob(L.rLeg, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 8), amp: 0.015, freq: 2.2,
        scaleX: 0.96, scaleY: 0.92, scaleZ: 1.46, seed: 61
    });
    const footPadGeo = makeSmoothBlob(L.rLeg * 0.62, {
        wSeg: 10, hSeg: 8, amp: 0.01, freq: 2.0,
        scaleX: 0.95, scaleY: 1.08, scaleZ: 0.42, seed: 67
    });

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const arm = markNamedPart(makeMesh(`gummy_arm_${side}`, armGeo, matBody));
        arm.position.set(sgn * (L.torsoW * 0.46), L.torsoY + 0.028 * S, L.torsoD * 0.34);
        arm.rotation.set(0.18, -sgn * 0.38, -sgn * 0.18);
        animGroup.add(arm);

        const pawPad = makeMesh(`gummy_paw_pad_${side}`, pawPadGeo, matFrost);
        pawPad.position.set(sgn * (L.torsoW * 0.42), L.torsoY + 0.016 * S, L.torsoD * 0.34 + L.rArm * 1.24);
        pawPad.rotation.set(0.18, -sgn * 0.36, 0);
        animGroup.add(pawPad);

        const leg = markNamedPart(makeMesh(`gummy_leg_${side}`, legGeo, matBody));
        leg.position.set(sgn * (L.torsoW * 0.36), L.cupBaseY + L.rLeg * 0.94, L.torsoD * 0.38);
        leg.rotation.set(0.04, sgn * 0.24, 0);
        animGroup.add(leg);

        const footPad = makeMesh(`gummy_foot_pad_${side}`, footPadGeo, matFrost);
        footPad.position.set(sgn * (L.torsoW * 0.40), L.cupBaseY + L.rLeg * 0.94, L.torsoD * 0.38 + L.rLeg * 1.32);
        footPad.rotation.set(0.04, sgn * 0.24, 0);
        animGroup.add(footPad);
    }
    armGeo.dispose();
    pawPadGeo.dispose();
    legGeo.dispose();
    footPadGeo.dispose();

    // Structure Knob 1: Sour Sugar Crystal Coating (Faceted Grains Embedded Across 4 Views)
    if (hasSugarCoating) {
        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0115 * S, 0)));
        const sugarSpots = [
            [0.055, L.headY + 0.072 * S, 0.048], [-0.048, L.headY + 0.078 * S, 0.042],
            [0.014, L.headY + 0.095 * S, -0.022], [-0.068, L.headY + 0.032 * S, -0.062],
            [0.074, L.headY + 0.025 * S, -0.058], [0.088, L.headY + 0.092 * S, 0.008],
            [-0.086, L.headY + 0.095 * S, -0.014], [0.072 * L.chubbiness, L.torsoY + 0.058 * S, 0.056 * L.chubbiness],
            [-0.076 * L.chubbiness, L.torsoY + 0.042 * S, 0.054 * L.chubbiness],
            [0.054 * L.chubbiness, L.torsoY - 0.038 * S, 0.072 * L.chubbiness],
            [-0.058 * L.chubbiness, L.torsoY - 0.032 * S, 0.068 * L.chubbiness],
            [0.062 * L.chubbiness, L.torsoY + 0.040 * S, -0.072 * L.chubbiness],
            [-0.056 * L.chubbiness, L.torsoY - 0.018 * S, -0.074 * L.chubbiness],
            [0.088 * L.chubbiness, L.torsoY + 0.020 * S, 0.085 * L.chubbiness],
            [-0.084 * L.chubbiness, L.torsoY + 0.018 * S, 0.082 * L.chubbiness],
            [0.068 * L.chubbiness, L.cupBaseY + L.rLeg * 1.48, 0.092 * L.chubbiness]
        ];
        for (let i = 0; i < sugarSpots.length; i++) {
            const [sx, sy, sz] = sugarSpots[i];
            const grain = makeMesh(`gummy_sugar_grain_${i + 1}`, crystalGeo, matSugar);
            grain.position.set(sx * (i < 7 ? S : 1), sy, sz * (i < 7 ? S : 1));
            grain.rotation.set(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI);
            const gScale = 0.72 + rand() * 0.56;
            grain.scale.set(gScale, gScale * 0.85, gScale);
            animGroup.add(grain);
        }
        crystalGeo.dispose();
    }

    // Structure Knob 2: Pleated Bakery Paper Cup, Satin Ribbon, Brass Clasp & Flavor Plaque
    if (hasPaperCup) {
        const cupGeo = makeLatheProfile([
            [0, 0], [L.rCupBot, 0], [L.rCupTop, L.cupH],
            [L.rCupTop - 0.012 * S, L.cupH], [L.rCupBot - 0.010 * S, 0.016 * S], [0, 0.016 * S]
        ], lodSeg(20, 14));
        animGroup.add(markNamedPart(makeMesh('candy_paper_cup_body', cupGeo, matPaper)));
        cupGeo.dispose();

        const rimGeo = makeLatheProfile([
            [L.rCupTop - 0.014 * S, L.cupH - 0.012 * S], [L.rCupTop + 0.009 * S, L.cupH - 0.008 * S],
            [L.rCupTop + 0.009 * S, L.cupH + 0.006 * S], [L.rCupTop - 0.014 * S, L.cupH + 0.006 * S]
        ], lodSeg(20, 14));
        animGroup.add(makeMesh('candy_paper_cup_rim', rimGeo, matTrim));
        rimGeo.dispose();

        const pleatGeo = makeRoundedBox(0.014 * S, L.cupH * 0.90, 0.012 * S, 0.004 * S, 1, 2.2);
        const pleatCount = 12;
        const rMidCup = (L.rCupBot + L.rCupTop) * 0.5;
        const cupSlope = Math.atan2(L.rCupTop - L.rCupBot, L.cupH);
        for (let i = 0; i < pleatCount; i++) {
            const ang = (i / pleatCount) * Math.PI * 2 + Math.PI / pleatCount;
            const pleat = makeMesh(`candy_cup_pleat_${i + 1}`, pleatGeo, matPaper);
            pleat.position.set(Math.sin(ang) * (rMidCup + 0.002 * S), L.cupH * 0.50, Math.cos(ang) * (rMidCup + 0.002 * S));
            pleat.rotation.set(0, ang, 0);
            pleat.rotateX(-cupSlope);
            animGroup.add(pleat);
        }
        pleatGeo.dispose();

        const ribbonY = L.cupH * 0.48;
        const rRibbon = L.rCupBot + (L.rCupTop - L.rCupBot) * 0.48 + 0.006 * S;
        const ribbonGeo = makeLatheProfile([
            [rRibbon - 0.005 * S, ribbonY - 0.012 * S], [rRibbon + 0.006 * S, ribbonY - 0.012 * S],
            [rRibbon + 0.006 * S, ribbonY + 0.012 * S], [rRibbon - 0.005 * S, ribbonY + 0.012 * S]
        ], lodSeg(20, 14));
        animGroup.add(makeMesh('candy_cup_ribbon', ribbonGeo, matTrim));
        ribbonGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.028 * S, 0.014 * S, 0.005 * S, 2, 2.3));
        const claspAng = 0.55;
        const clasp = markNamedPart(makeMesh('candy_ribbon_clasp', claspGeo, matBrass));
        clasp.position.set(Math.sin(claspAng) * (rRibbon + 0.006 * S), ribbonY, Math.cos(claspAng) * (rRibbon + 0.006 * S));
        clasp.rotation.set(0, claspAng, 0);
        animGroup.add(clasp);
        claspGeo.dispose();

        const plaqueGeo = makeRoundedBox(0.088 * S, 0.046 * S, 0.012 * S, 0.004 * S, 2, 2.2);
        const plaqueMesh = markNamedPart(makeMesh('candy_flavor_plaque', plaqueGeo, matBrass));
        plaqueMesh.position.set(0, ribbonY, rRibbon + 0.009 * S);
        plaqueMesh.rotation.x = -cupSlope;
        animGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('candy_flavor_decal', plaqueMesh, matLabelDecal, [0.076 * S, 0.036 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_gummy_bear_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}