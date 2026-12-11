// Asset: giant_yellow_bee | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 2C aquatic_flyer (Giant Flying Insect) | Rig: aquatic_flyer | Pivot: center (locked)
// Features: 3-segment fuzzy vinyl-chibi anatomy, stepped striped abdomen, 4 veined crystal wings, 6 articulated legs, optional pollen baskets & asymmetric honey satchel.

export const meta = {
    id: 'giant_yellow_bee',
    name: 'Giant Yellow Bee',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_insect', 'pollen_carrier', 'winged_creature'],
    sceneTags: ['insect', 'bee', 'bumblebee', 'flyer', 'creature', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_honey', options: ['golden_honey', 'sunburst_bumble', 'royal_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.18, min: 0.96, max: 1.42, step: 0.06 },
        wingSpan: { type: 'number', group: 'proportion', default: 1.24, min: 0.96, max: 1.56, step: 0.06 },
        hasPollenSaddle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Honey Bee', values: { colorway: 'golden_honey', accentColor: '', bodyLength: 1.18, wingSpan: 1.24, hasPollenSaddle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Bumble', values: { colorway: 'sunburst_bumble', accentColor: '', bodyLength: 0.96, wingSpan: 0.96, hasPollenSaddle: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Queen Bee', values: { colorway: 'royal_amber', accentColor: '', bodyLength: 1.42, wingSpan: 1.56, hasPollenSaddle: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Nectar Glow Flight', values: { colorway: 'golden_honey', accentColor: '#FF9E2C', bodyLength: 1.20, wingSpan: 1.28, hasPollenSaddle: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Meadow Striker', values: { colorway: 'sunburst_bumble', accentColor: '#FFE066', bodyLength: 1.30, wingSpan: 1.44, hasPollenSaddle: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['giant_honeycomb_hive', 'giant_monarch_butterfly', 'giant_stag_beetle', 'giant_garden_ladybug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures, evalCreatureHeadPoint,
        makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeCurvedPatch, makeRoundedBox,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_honey', 'sunburst_bumble', 'royal_amber'], 'golden_honey');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.96, 1.42, 1.18);
    const wingSpan = clamp(options.wingSpan, 0.96, 1.56, 1.24);
    const hasPollenSaddle = options.hasPollenSaddle !== undefined ? Boolean(options.hasPollenSaddle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpan, hasPollenSaddle, nightMode, scale: S });

    const PALETTES = {
        golden_honey: { yellow: '#F6C324', stripe: '#24201E', dark: '#3B2D22', wing: '#E8F7FF', pollen: '#FFB41C', glow: '#FF9E2C' },
        sunburst_bumble: { yellow: '#FFD633', stripe: '#1D1B1A', dark: '#362B24', wing: '#EEF9FF', pollen: '#FF9E1B', glow: '#FFE066' },
        royal_amber: { yellow: '#E69F1C', stripe: '#2A1D18', dark: '#4A301F', wing: '#FFF5E0', pollen: '#FFC83D', glow: '#FF6B2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_honey;
    const glowHex = resolveHex(accentColor, pal.glow);

    const lenScale = bodyLength / 1.18;
    const L = strictLayout({
        S,
        bodyLen: bodyLength * S,
        thoraxLen: 0.44 * lenScale * S,
        rThoraxX: 0.21 * S,
        rThoraxY: 0.20 * S,
        thoraxCenterZ: 0.14 * lenScale * S,
        thoraxFrontZ: (0.14 + 0.22) * lenScale * S,
        abdLen: 0.62 * lenScale * S,
        rAbdomen: 0.23 * S,
        abdPivotZ: -0.05 * lenScale * S,
        headLen: 0.30 * S,
        craniumW: 0.29 * S,
        craniumH: 0.27 * S,
        wingSpan: wingSpan * S,
        foreWingLen: wingSpan * 0.50 * S,
        hindWingLen: wingSpan * 0.35 * S,
        wingMountX: 0.13 * S,
        wingMountY: 0.14 * S,
        wingMountZ: 0.15 * lenScale * S,
        legFemurLen: 0.19 * S,
        legTibiaLen: 0.22 * S,
        legLen: 0.41 * S,
        hipHeight: 0.34 * S,
        rStinger: 0.036 * S,
        stingerLen: 0.14 * S
    });

    const matYellowFur = makeMat('mat_bee_yellow_fur', 'primary_surface', {
        color: pal.yellow, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matBlackChitin = makeMat('mat_bee_black_chitin', 'secondary_trim', {
        color: pal.stripe, roughness: 0.38, metalness: 0.08, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matDarkChitin = makeMat('mat_bee_dark_chitin', 'secondary_trim', {
        color: pal.dark, roughness: 0.44, metalness: 0.06, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_bee_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matEyeGloss = makeMat('mat_bee_eye_gloss', 'organic_skin', {
        color: '#19141C', roughness: 0.10, metalness: 0.22
    });
    const matWingGlass = makeMat('mat_bee_wing_glass', 'glass_clear', {
        color: pal.wing, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.54, depthWrite: false, side: THREE.FrontSide
    });
    const matPollen = makeMat('mat_bee_pollen', 'cloth_accent', {
        color: pal.pollen, roughness: 0.86, metalness: 0.02, microKind: 'cork', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_bee_leather', 'cloth_accent', {
        color: '#6B4226', roughness: 0.72, metalness: 0.04, microKind: 'leather', aoMode: 'warm'
    });
    const matHoneyGlow = makeMat('mat_bee_honey_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalEmblem = makeCanvasDecal('mat_bee_honey_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2616';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        ctx.fillStyle = '#FFB41C';
        const cx = w * 0.5, cy = h * 0.5, rHex = w * 0.24;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI / 6;
            const px = cx + Math.cos(a) * rHex;
            const py = cy + Math.sin(a) * rHex;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HV', cx, cy + w * 0.01, w * 0.40);
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_honey;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bee_yellow_fur) matByName.mat_bee_yellow_fur.color.set(p.yellow);
        if (matByName.mat_bee_black_chitin) matByName.mat_bee_black_chitin.color.set(p.stripe);
        if (matByName.mat_bee_dark_chitin) matByName.mat_bee_dark_chitin.color.set(p.dark);
        if (matByName.mat_bee_wing_glass) matByName.mat_bee_wing_glass.color.set(p.wing);
        if (matByName.mat_bee_pollen) matByName.mat_bee_pollen.color.set(p.pollen);
        if (matByName.mat_bee_honey_glow) {
            matByName.mat_bee_honey_glow.color.set(g);
            setDayEmissive(matByName.mat_bee_honey_glow, g, 0.32);
            setNightEmissive(matByName.mat_bee_honey_glow, g, 1.55);
        }
    });

    // ---- 1. Root Body Pivot & Fuzzy Thorax ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-25, 25] }
    }));

    const thoraxSpec = createCreatureTorsoSpec(L.thoraxLen, L.rThoraxX, L.rThoraxY, 0.94, 0.82, 0.018 * S, { dorsalRidge: 0.06, sternalKeel: 0.08 });
    const thoraxMesh = markNamedPart(makeMesh('bee_thorax_core', thoraxSpec.makeTorsoGeo({ tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(16, 12) }), matYellowFur));
    thoraxMesh.position.set(0, 0, L.thoraxCenterZ);
    bodyPivot.add(thoraxMesh);

    const sThoraxMid = thoraxSpec.evalAtZ(0);
    const sternumGeo = makeCurvedPatch(sThoraxMid.rx * 1.16, L.thoraxLen * 0.62, 0.014 * S, 1 / (sThoraxMid.rx * 1.02), 0, { oval: 0.88 });
    const sternumMesh = makeMesh('bee_thorax_sternum', sternumGeo, matBlackChitin);
    sternumMesh.rotation.x = Math.PI * 0.5;
    sternumMesh.position.set(0, sThoraxMid.botY + 0.008 * S, L.thoraxCenterZ);
    bodyPivot.add(sternumMesh);
    sternumGeo.dispose();

    const ruffGeo = makeSmoothBlob(0.115 * S, { wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 8), amp: 0.12, freq: 3.2, scaleX: 1.68, scaleY: 0.95, scaleZ: 0.82, seed: 11 });
    const ruffMesh = makeMesh('bee_thorax_ruff', ruffGeo, matYellowFur);
    ruffMesh.position.set(0, 0.105 * S, L.thoraxCenterZ + L.thoraxLen * 0.24);
    bodyPivot.add(ruffMesh);
    ruffGeo.dispose();

    const scutellumGeo = makeSmoothBlob(0.088 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.06, freq: 2.5, scaleX: 1.32, scaleY: 0.62, scaleZ: 1.10, seed: 23 });
    const scutellumMesh = makeMesh('bee_thorax_scutellum', scutellumGeo, matBlackChitin);
    scutellumMesh.position.set(0, 0.155 * S, L.thoraxCenterZ - L.thoraxLen * 0.14);
    bodyPivot.add(scutellumMesh);
    scutellumGeo.dispose();

    const petioleGeo = makeLatheProfile([[0, 0], [0.068 * S, 0.005 * S], [0.056 * S, 0.045 * S], [0.072 * S, 0.085 * S], [0, 0.09 * S]], lodSeg(12, 8));
    const petioleMesh = makeMesh('bee_waist_petiole', petioleGeo, matBlackChitin);
    petioleMesh.rotation.x = -Math.PI * 0.5;
    petioleMesh.position.set(0, -0.015 * S, L.abdPivotZ + 0.055 * S);
    bodyPivot.add(petioleMesh);
    petioleGeo.dispose();

    // ---- 2. Articulated Striped Abdomen & Stinger (tail_pivot) ----
    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, -0.018 * S, L.abdPivotZ], {
        role: 'abdomen_pitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-28, 18], y: [-18, 18] }
    }));
    const abdOffset = makeOffsetGroup(tailPivot, 'abdomen_offset', { rot: [0.16, 0, 0] });

    const abdProfile = [
        [0, 0],
        [L.rAbdomen * 0.42, L.abdLen * 0.04],
        [L.rAbdomen * 0.84, L.abdLen * 0.18],
        [L.rAbdomen * 1.00, L.abdLen * 0.40],
        [L.rAbdomen * 0.96, L.abdLen * 0.62],
        [L.rAbdomen * 0.72, L.abdLen * 0.82],
        [L.rAbdomen * 0.34, L.abdLen * 0.95],
        [0, L.abdLen]
    ];
    const abdGeo = makeLatheProfile(abdProfile, lodSeg(18, 12), [1.0, 1.0, 0.94]);
    const abdCore = markNamedPart(makeMesh('bee_abdomen_core', abdGeo, matYellowFur));
    abdCore.rotation.x = -Math.PI * 0.5;
    abdOffset.add(abdCore);
    abdGeo.dispose();

    const stripeBands = [
        { name: 'bee_stripe_1', y0: 0.17, y1: 0.30, r0: 0.85, r1: 0.98, mat: matBlackChitin },
        { name: 'bee_stripe_2', y0: 0.43, y1: 0.56, r0: 1.01, r1: 0.98, mat: matBlackChitin },
        { name: 'bee_stripe_3', y0: 0.68, y1: 0.80, r0: 0.90, r1: 0.74, mat: matBlackChitin },
        { name: 'bee_abdomen_tip_cap', y0: 0.87, y1: 1.005, r0: 0.58, r1: 0.10, mat: matBlackChitin }
    ];
    for (const band of stripeBands) {
        const stepOut = 0.009 * S;
        const rStart = L.rAbdomen * band.r0 + stepOut;
        const rMid = L.rAbdomen * ((band.r0 + band.r1) * 0.5) + stepOut + 0.004 * S;
        const rEnd = L.rAbdomen * band.r1 + stepOut;
        const yA = L.abdLen * band.y0;
        const yB = L.abdLen * band.y1;
        const bPts = [
            [0, yA],
            [rStart * 0.94, yA + 0.004 * S],
            [rStart, yA + (yB - yA) * 0.18],
            [rMid, (yA + yB) * 0.5],
            [rEnd, yB - (yB - yA) * 0.18],
            [rEnd * 0.92, yB - 0.004 * S],
            [0, yB]
        ];
        const bGeo = makeLatheProfile(bPts, lodSeg(18, 12), [1.0, 1.0, 0.94]);
        const bMesh = makeMesh(band.name, bGeo, band.mat);
        bMesh.rotation.x = -Math.PI * 0.5;
        abdOffset.add(bMesh);
        bGeo.dispose();
    }

    const stingerGeo = makeLatheProfile([
        [0, 0],
        [L.rStinger, 0.015 * S],
        [L.rStinger * 0.62, L.stingerLen * 0.45],
        [L.rStinger * 0.24, L.stingerLen * 0.82],
        [0, L.stingerLen]
    ], lodSeg(10, 8));
    const stingerMesh = markNamedPart(makeMesh('bee_stinger', stingerGeo, matDarkChitin));
    stingerMesh.rotation.x = -Math.PI * 0.5;
    stingerMesh.position.set(0, -0.008 * S, -L.abdLen + 0.024 * S);
    abdOffset.add(stingerMesh);
    stingerGeo.dispose();

    const stingerRingGeo = makeLatheProfile([
        [0, 0], [L.rStinger * 1.24, 0.004 * S], [L.rStinger * 1.18, 0.022 * S], [0, 0.026 * S]
    ], lodSeg(10, 8));
    const stingerRing = makeMesh('bee_stinger_collar', stingerRingGeo, matHoneyGlow, false);
    stingerRing.rotation.x = -Math.PI * 0.5;
    stingerRing.position.set(0, -0.008 * S, -L.abdLen + 0.020 * S);
    abdOffset.add(stingerRing);
    stingerRingGeo.dispose();

    // ---- 3. Head, Compound Eyes, Ocelli, Mandibles & Antennae ----
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.025 * S, L.thoraxFrontZ - 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 24], y: [-32, 32], z: [-18, 18] }
    }));

    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.16 * S,
        snoutH: 0.14 * S,
        snoutDrop: 0.055 * S
    };
    const headMesh = markNamedPart(makeMesh('bee_head_cranium', makeCreatureHeadLoft(headSpec), matBlackChitin));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matBlackChitin, primary: matYellowFur, trim: matDarkChitin, horn: matBrass
    }, { archetypeRole: 'arthropod_insect', irisColor: glowHex });

    const fronsTuftGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.4, scaleX: 1.45, scaleY: 0.85, scaleZ: 0.95, seed: 37 });
    const fronsTuft = makeMesh('bee_head_frons_tuft', fronsTuftGeo, matYellowFur);
    const crownPt = evalCreatureHeadPoint(headSpec, 0.36, 0, 0.004 * S);
    fronsTuft.position.set(crownPt[0] + 0.012 * S, crownPt[1] + 0.006 * S, crownPt[2] + 0.010 * S);
    fronsTuft.rotation.z = -0.14;
    headPivot.add(fronsTuft);
    fronsTuftGeo.dispose();

    const ocelliCoords = [[0, 0.42, 0], [0.028 * S, 0.34, 18], [-0.028 * S, 0.34, -18]];
    for (const [idx, oc] of ocelliCoords.entries()) {
        const pt = evalCreatureHeadPoint(headSpec, oc[1], oc[2], 0.003 * S);
        const oGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
        const oMesh = makeMesh(`bee_ocellus_${idx + 1}`, oGeo, matHoneyGlow, false);
        oMesh.position.set(pt[0], pt[1] + 0.004 * S, pt[2]);
        headPivot.add(oMesh);
        oGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const browPt = evalCreatureHeadPoint(headSpec, 0.46, sgn * 64, 0.004 * S);
        const browGeo = makeTaperedTube([
            [0, 0.055 * S, -0.025 * S],
            [sgn * 0.014 * S, 0.032 * S, 0.022 * S],
            [sgn * 0.010 * S, -0.024 * S, 0.042 * S]
        ], [0.010 * S, 0.013 * S, 0.009 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn, 0.2, 0.3] });
        const browMesh = makeMesh(`bee_eye_bezel_${side}`, browGeo, matEyeGloss);
        browMesh.position.set(browPt[0], browPt[1], browPt[2]);
        headPivot.add(browMesh);
        browGeo.dispose();

        const antRoot = evalCreatureHeadPoint(headSpec, 0.62, sgn * 28, -0.012 * S);
        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, headPivot, antRoot, {
            role: 'antenna_twitch', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-22, 22], z: [-20, 20] }
        }));
        const antGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.045 * S, 0.068 * S, 0.065 * S],
            [sgn * 0.095 * S, 0.092 * S, 0.145 * S],
            [sgn * 0.125 * S, 0.052 * S, 0.215 * S]
        ], [0.015 * S, 0.012 * S, 0.010 * S, 0.014 * S], 10, 6);
        antPivot.add(makeMesh(`bee_antenna_${side}`, antGeo, matDarkChitin));
        antGeo.dispose();
    }

    const probGeo = makeTaperedTube([
        [0, -0.065 * S, 0.13 * S],
        [0, -0.115 * S, 0.18 * S],
        [0, -0.145 * S, 0.15 * S]
    ], [0.020 * S, 0.014 * S, 0.007 * S], 8, 6);
    headPivot.add(makeMesh('bee_proboscis', probGeo, matDarkChitin));
    probGeo.dispose();

    // ---- 4. Four Sculpted Veined Crystal Wings (+X = Left, -X = Right) ----
    const wingPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tegulaGeo = makeSmoothBlob(0.046 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.85, scaleY: 0.72, scaleZ: 1.25, seed: sgn > 0 ? 41 : 47 });
        const tegulaMesh = makeMesh(`bee_wing_tegula_${side}`, tegulaGeo, matBlackChitin);
        tegulaMesh.position.set(sgn * (L.wingMountX - 0.01 * S), L.wingMountY + 0.005 * S, L.wingMountZ + 0.01 * S);
        bodyPivot.add(tegulaMesh);
        tegulaGeo.dispose();

        const wingPivot = markNamedPart(makeBonePivot(`wing_${side}_pivot`, bodyPivot, [sgn * L.wingMountX, L.wingMountY, L.wingMountZ], {
            role: 'wing_flap', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-22, 22], y: [-35, 35], z: sgn > 0 ? [-45, 58] : [-58, 45] }
        }));
        wingPivots[side] = wingPivot;

        const wingOffset = makeOffsetGroup(wingPivot, `wing_${side}_offset`, { rot: [0.14, sgn * -0.26, sgn * 0.24] });

        const fwL = L.foreWingLen;
        const fwC = fwL * 0.36;
        const foreRaw = [
            [0, 0.018 * S],
            [sgn * fwL * 0.28, fwC * 0.28],
            [sgn * fwL * 0.68, fwC * 0.26],
            [sgn * fwL * 0.96, fwC * 0.08],
            [sgn * fwL * 1.00, -fwC * 0.14],
            [sgn * fwL * 0.82, -fwC * 0.56],
            [sgn * fwL * 0.46, -fwC * 0.72],
            [sgn * fwL * 0.14, -fwC * 0.44],
            [0, -0.022 * S]
        ];
        const forePts = sgn > 0 ? foreRaw : foreRaw.slice().reverse();
        const foreGeo = makeBeveledExtrude(forePts, 0.009 * S, 0.003 * S, { axis: 'y', bevelSegments: 2 });
        const foreMesh = markNamedPart(makeMesh(`bee_forewing_${side}`, foreGeo, matWingGlass, false));
        wingOffset.add(foreMesh);
        foreGeo.dispose();

        const foreVeins = [
            [[0, 0.005 * S, 0.012 * S], [sgn * fwL * 0.32, 0.006 * S, fwC * 0.22], [sgn * fwL * 0.72, 0.005 * S, fwC * 0.20], [sgn * fwL * 0.96, 0.004 * S, fwC * 0.02]],
            [[0, 0.005 * S, 0], [sgn * fwL * 0.36, 0.006 * S, -fwC * 0.04], [sgn * fwL * 0.78, 0.005 * S, -fwC * 0.18]],
            [[0, 0.005 * S, -0.010 * S], [sgn * fwL * 0.28, 0.005 * S, -fwC * 0.26], [sgn * fwL * 0.62, 0.004 * S, -fwC * 0.48]],
            [[sgn * fwL * 0.34, 0.005 * S, fwC * 0.20], [sgn * fwL * 0.42, 0.005 * S, -fwC * 0.06], [sgn * fwL * 0.32, 0.005 * S, -fwC * 0.28]]
        ];
        for (const [vIdx, pts] of foreVeins.entries()) {
            const vGeo = makeTaperedTube(pts, [0.0085 * S, 0.0065 * S, 0.0045 * S, 0.003 * S].slice(0, pts.length), 8, 5);
            wingOffset.add(makeMesh(`bee_forewing_vein_${side}_${vIdx + 1}`, vGeo, matDarkChitin, false));
            vGeo.dispose();
        }

        const hwOffset = makeOffsetGroup(wingOffset, `hindwing_${side}_offset`, {
            rot: [-0.08, sgn * -0.22, sgn * -0.10],
            pos: [sgn * 0.01 * S, -0.016 * S, -0.052 * S]
        });
        const hwL = L.hindWingLen;
        const hwC = hwL * 0.38;
        const hindRaw = [
            [0, 0.012 * S],
            [sgn * hwL * 0.35, hwC * 0.20],
            [sgn * hwL * 0.85, hwC * 0.08],
            [sgn * hwL * 1.00, -hwC * 0.18],
            [sgn * hwL * 0.70, -hwC * 0.62],
            [sgn * hwL * 0.26, -hwC * 0.56],
            [0, -0.016 * S]
        ];
        const hindPts = sgn > 0 ? hindRaw : hindRaw.slice().reverse();
        const hindGeo = makeBeveledExtrude(hindPts, 0.008 * S, 0.0025 * S, { axis: 'y', bevelSegments: 2 });
        hwOffset.add(makeMesh(`bee_hindwing_${side}`, hindGeo, matWingGlass, false));
        hindGeo.dispose();

        const hindVeins = [
            [[0, 0.004 * S, 0.006 * S], [sgn * hwL * 0.42, 0.005 * S, hwC * 0.12], [sgn * hwL * 0.88, 0.004 * S, 0]],
            [[0, 0.004 * S, -0.006 * S], [sgn * hwL * 0.38, 0.004 * S, -fwC * 0.18], [sgn * hwL * 0.68, 0.004 * S, -hwC * 0.42]]
        ];
        for (const [vIdx, pts] of hindVeins.entries()) {
            const vGeo = makeTaperedTube(pts, [0.0065 * S, 0.0045 * S, 0.003 * S], 6, 5);
            hwOffset.add(makeMesh(`bee_hindwing_vein_${side}_${vIdx + 1}`, vGeo, matDarkChitin, false));
            vGeo.dispose();
        }
    }

    // ---- 5. Six Articulated Insect Legs (leg_l1..3_pivot / leg_r1..3_pivot) ----
    const legConfigs = [
        { idx: 1, zOff: 0.10 * S, xOff: 0.115 * S, yaw: 0.42, pitch: -0.30, roll: 0.22, kneeBend: 0.85, scale: 0.86 },
        { idx: 2, zOff: -0.01 * S, xOff: 0.132 * S, yaw: -0.05, pitch: 0.10, roll: 0.28, kneeBend: 0.72, scale: 0.96 },
        { idx: 3, zOff: -0.11 * S, xOff: 0.122 * S, yaw: -0.52, pitch: 0.38, roll: 0.20, kneeBend: 0.64, scale: 1.12 }
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const cfg of legConfigs) {
            const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}${cfg.idx}_pivot`, bodyPivot, [
                sgn * cfg.xOff, -0.13 * S, L.thoraxCenterZ + cfg.zOff
            ], {
                role: 'insect_leg_coxa', order: 'XYZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-40, 40], y: [-30, 30], z: [-35, 35] }
            }));

            const femurOff = makeOffsetGroup(legPivot, `leg_${side}${cfg.idx}_offset`, {
                rot: [cfg.pitch, sgn * cfg.yaw, sgn * cfg.roll]
            });
            const fLen = L.legFemurLen * cfg.scale;
            const tLen = L.legTibiaLen * cfg.scale;
            const rSeg = 0.022 * cfg.scale * S;

            const femurGeo = makeTaperedTube([
                [0, 0.022 * S, 0],
                [sgn * fLen * 0.46, -fLen * 0.42, 0.012 * S],
                [sgn * fLen * 0.72, -fLen * 0.88, 0]
            ], [rSeg * 1.15, rSeg * 0.95, rSeg * 0.78], 8, 6);
            femurOff.add(makeMesh(`bee_leg_${side}${cfg.idx}_femur`, femurGeo, matBlackChitin));
            femurGeo.dispose();

            const kneePos = [sgn * fLen * 0.72, -fLen * 0.88, 0];
            const kneeSphereGeo = new THREE.SphereGeometry(rSeg * 0.86, 8, 6);
            const kneeBall = makeMesh(`bee_leg_${side}${cfg.idx}_knee_ball`, kneeSphereGeo, matDarkChitin);
            kneeBall.position.set(kneePos[0], kneePos[1], kneePos[2]);
            femurOff.add(kneeBall);
            kneeSphereGeo.dispose();

            const kneePivot = mountPivotAtLocal(`leg_${side}${cfg.idx}_knee_pivot`, femurOff, kneePos, {
                role: 'insect_leg_knee', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-55, 55], z: [-40, 40] }
            });
            const tibiaOff = makeOffsetGroup(kneePivot, `leg_${side}${cfg.idx}_tibia_offset`, {
                rot: [cfg.kneeBend, 0, sgn * -0.18]
            });

            const tibiaGeo = makeTaperedTube([
                [0, 0.012 * S, 0],
                [sgn * tLen * 0.14, -tLen * 0.52, -0.015 * S],
                [sgn * tLen * 0.06, -tLen, -0.032 * S]
            ], [rSeg * 0.82, rSeg * (cfg.idx === 3 ? 1.12 : 0.72), rSeg * 0.52], 8, 6);
            tibiaOff.add(makeMesh(`bee_leg_${side}${cfg.idx}_tibia`, tibiaGeo, matBlackChitin));
            tibiaGeo.dispose();

            const tarsusGeo = makeTaperedTube([
                [sgn * tLen * 0.06, -tLen + 0.01 * S, -0.032 * S],
                [sgn * tLen * 0.10, -tLen - 0.055 * S, -0.010 * S],
                [sgn * tLen * 0.08, -tLen - 0.092 * S, 0.025 * S]
            ], [rSeg * 0.50, rSeg * 0.42, rSeg * 0.24], 6, 5);
            tibiaOff.add(makeMesh(`bee_leg_${side}${cfg.idx}_tarsus`, tarsusGeo, matDarkChitin));
            tibiaGeo.dispose();
            tarsusGeo.dispose();

            if (hasPollenSaddle && cfg.idx === 3) {
                const pollenGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 3.8, scaleX: 0.92, scaleY: 1.24, scaleZ: 1.05, seed: sgn > 0 ? 61 : 73 });
                const pollenMesh = makeMesh(`bee_pollen_basket_${side}`, pollenGeo, matPollen);
                pollenMesh.position.set(sgn * (tLen * 0.22 + 0.018 * S), -tLen * 0.50, -0.015 * S);
                pollenMesh.rotation.z = sgn * (0.06 + (rand() - 0.5) * 0.05);
                tibiaOff.add(pollenMesh);
                pollenGeo.dispose();

                const pollenAccentGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.15, freq: 3.2, seed: sgn > 0 ? 83 : 89 });
                const pollenAccent = makeMesh(`bee_pollen_clump_${side}`, pollenAccentGeo, matHoneyGlow, false);
                pollenAccent.position.set(sgn * (tLen * 0.22 + 0.044 * S), -tLen * 0.44, 0.014 * S);
                tibiaOff.add(pollenAccent);
                pollenAccentGeo.dispose();
            }
        }
    }

    // ---- 6. Structure Knob & Hero Asymmetry: Pollen Harness + Left-Flank Honey Satchel ----
    if (hasPollenSaddle) {
        const harnessGeo = makeTaperedTube([
            [0, 0.16 * S, L.thoraxCenterZ - 0.06 * S],
            [0.195 * S, 0.04 * S, L.thoraxCenterZ - 0.08 * S],
            [0.12 * S, -0.15 * S, L.thoraxCenterZ - 0.07 * S],
            [-0.12 * S, -0.15 * S, L.thoraxCenterZ - 0.07 * S],
            [-0.195 * S, 0.04 * S, L.thoraxCenterZ - 0.08 * S],
            [0, 0.16 * S, L.thoraxCenterZ - 0.06 * S]
        ], 0.014 * S, 18, 6, { profile: 'strap', closed: true });
        bodyPivot.add(makeMesh('bee_harness_strap', harnessGeo, matLeather));
        harnessGeo.dispose();

        const buckleGeo = makeRoundedBox(0.052 * S, 0.022 * S, 0.052 * S, 0.008 * S, 2);
        const buckleMesh = makeMesh('bee_harness_dorsal_clasp', buckleGeo, matBrass);
        buckleMesh.position.set(0, 0.172 * S, L.thoraxCenterZ - 0.06 * S);
        bodyPivot.add(buckleMesh);
        buckleGeo.dispose();

        const satchelGroup = makeOffsetGroup(bodyPivot, 'bee_honey_satchel_offset', {
            rot: [0.08, 0.14, -0.18],
            pos: [0.225 * S, -0.02 * S, L.thoraxCenterZ - 0.10 * S]
        });
        const pouchGeo = makeRoundedBox(0.088 * S, 0.115 * S, 0.125 * S, 0.024 * S, 2);
        const pouchMesh = markNamedPart(makeMesh('bee_nectar_satchel', pouchGeo, matLeather));
        satchelGroup.add(pouchMesh);
        pouchGeo.dispose();

        const jarGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0.006 * S], [0.042 * S, 0.045 * S], [0.028 * S, 0.078 * S], [0.032 * S, 0.092 * S], [0, 0.095 * S]
        ], 12);
        const jarMesh = makeMesh('bee_honey_jar_glow', jarGeo, matHoneyGlow, false);
        jarMesh.position.set(0.012 * S, 0.042 * S, 0.010 * S);
        satchelGroup.add(jarMesh);
        jarGeo.dispose();

        const corkGeo = makeLatheProfile([[0, 0], [0.022 * S, 0.003 * S], [0.026 * S, 0.028 * S], [0, 0.030 * S]], 10);
        const corkMesh = makeMesh('bee_honey_jar_cork', corkGeo, matPollen);
        corkMesh.position.set(0.012 * S, 0.128 * S, 0.010 * S);
        satchelGroup.add(corkMesh);
        corkGeo.dispose();

        const claspGeo = makeRoundedBox(0.016 * S, 0.032 * S, 0.042 * S, 0.005 * S, 2);
        const claspMesh = makeMesh('bee_satchel_clasp', claspGeo, matBrass);
        claspMesh.position.set(0.046 * S, 0.008 * S, 0);
        satchelGroup.add(claspMesh);
        claspGeo.dispose();

        mountSurfaceDecal('bee_satchel_emblem', pouchMesh, decalEmblem, [0.068 * S, 0.068 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.018 * S]
        });
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('head_top', headPivot, [0, L.craniumH * 0.56, L.headLen * 0.34], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.06 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddle_mount', bodyPivot, [0, L.rThoraxY * 0.96, L.thoraxCenterZ - 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'backpack'] });

    addAutoCollider([thoraxMesh, abdCore, headMesh], { name: 'col_bee_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(wingPivots.l, { name: 'col_bee_wing_l', type: 'box', parentNode: wingPivots.l, layer: 'creature' });
    addAutoCollider(wingPivots.r, { name: 'col_bee_wing_r', type: 'box', parentNode: wingPivots.r, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            legLength: Number(L.legLen.toFixed(4)),
            hipHeight: Number(L.hipHeight.toFixed(4)),
            stridePhaseCount: 3
        }
    });
}