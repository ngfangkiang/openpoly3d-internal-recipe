// Asset: honey_bee | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Vinyl-chibi stylized honey bee with articulated 6-leg hover rig, dual-pair airfoil wings,
// segmented chitin abdomen, compound eyes, and optional pollen baskets or queen crown.

export const meta = {
    id: 'honey_bee',
    name: 'Honey Bee',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 0.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_insect', 'pollinator'],
    sceneTags: ['bee', 'honeybee', 'insect', 'pollinator', 'flying', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_honey', options: ['golden_honey', 'bumble_amber', 'royal_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        abdomenLength: { type: 'number', group: 'proportion', default: 0.54, min: 0.42, max: 0.68, step: 0.06 },
        wingSpan: { type: 'number', group: 'proportion', default: 1.08, min: 0.84, max: 1.36, step: 0.08 },
        accessoryStyle: { type: 'select', group: 'structure', default: 'pollen_baskets', options: ['pollen_baskets', 'queen_crown', 'worker_bare'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Honey Bee', values: { colorway: 'golden_honey', accentColor: '', abdomenLength: 0.54, wingSpan: 1.08, accessoryStyle: 'pollen_baskets', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Meadow Worker', values: { colorway: 'bumble_amber', accentColor: '', abdomenLength: 0.44, wingSpan: 0.88, accessoryStyle: 'worker_bare', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sovereign Queen Bee', values: { colorway: 'royal_obsidian', accentColor: '#FF9E2C', abdomenLength: 0.66, wingSpan: 1.32, accessoryStyle: 'queen_crown', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nectar Glow Forager', values: { colorway: 'golden_honey', accentColor: '#FF9E2C', abdomenLength: 0.54, wingSpan: 1.14, accessoryStyle: 'pollen_baskets', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bumble Monarch', values: { colorway: 'bumble_amber', accentColor: '#00E5FF', abdomenLength: 0.60, wingSpan: 1.24, accessoryStyle: 'queen_crown', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['monarch_butterfly', 'ladybug_beetle', 'honeycomb_hive', 'wildflower_clover'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeCurvedPatch,
        makeFaceted, makeRoundedBox,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_honey', 'bumble_amber', 'royal_obsidian'], 'golden_honey');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const abdomenLength = clamp(options.abdomenLength, 0.42, 0.68, 0.54);
    const wingSpan = clamp(options.wingSpan, 0.84, 1.36, 1.08);
    const accessoryStyle = pick(options.accessoryStyle, ['pollen_baskets', 'queen_crown', 'worker_bare'], 'pollen_baskets');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, abdomenLength, wingSpan, accessoryStyle, nightMode, scale: S });

    const PALETTES = {
        golden_honey: {
            fuzz: '#F2B632',
            abdomen: '#F7C644',
            stripe: '#2D211A',
            head: '#342720',
            wing: '#DCEFF7',
            vein: '#94B4C4',
            pollen: '#FFAA22',
            gold: '#D4A24C',
            glow: '#FF9E2C',
            blush: '#FF8A80'
        },
        bumble_amber: {
            fuzz: '#E89B2D',
            abdomen: '#F0AE3C',
            stripe: '#231D1A',
            head: '#2A221E',
            wing: '#E8F3FA',
            vein: '#8BA5B5',
            pollen: '#FFD147',
            gold: '#D9A752',
            glow: '#FFB833',
            blush: '#FF8A80'
        },
        royal_obsidian: {
            fuzz: '#D49A2A',
            abdomen: '#E0A838',
            stripe: '#1B1A22',
            head: '#22202B',
            wing: '#D4E4F7',
            vein: '#849AB8',
            pollen: '#FF9E2C',
            gold: '#E5B85B',
            glow: '#FF9E2C',
            blush: '#E87A90'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_honey;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasPollen = accessoryStyle === 'pollen_baskets';
    const hasCrown = accessoryStyle === 'queen_crown';
    const hasSatchel = accessoryStyle !== 'worker_bare';

    const L = strictLayout({
        S,
        thoraxLen: 0.36 * S,
        thoraxRx: 0.165 * S,
        thoraxRy: 0.160 * S,
        thoraxZ: 0.08 * S,
        thoraxFrontZ: (0.08 + 0.18) * S,
        thoraxRearZ: (0.08 - 0.18) * S,
        headLen: 0.25 * S,
        headW: 0.24 * S,
        headH: 0.23 * S,
        abdomenLen: abdomenLength * S,
        abdomenR: 0.185 * S,
        wingSpan: wingSpan * S,
        singleWingLen: wingSpan * 0.5 * S,
        foreWingChord: 0.165 * S,
        hindWingChord: 0.115 * S,
        legFemur: 0.125 * S,
        legTibia: 0.145 * S,
        legLen: (0.125 + 0.145) * S,
        hipHeight: 0.26 * S,
        rFemur: 0.022 * S,
        rTibia: 0.017 * S,
        rPollen: 0.056 * S,
        rOcellus: 0.015 * S
    });

    const matFuzz = makeMat('mat_bee_fuzz', 'organic_skin', {
        color: pal.fuzz, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matAbdomen = makeMat('mat_bee_abdomen', 'primary_surface', {
        color: pal.abdomen, roughness: 0.44, metalness: 0.05, aoMode: 'warm'
    });
    const matStripe = makeMat('mat_bee_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.40, metalness: 0.08
    });
    const matHead = makeMat('mat_bee_head', 'secondary_trim', {
        color: pal.head, roughness: 0.38, metalness: 0.08
    });
    const matWing = makeMat('mat_bee_wing', 'glass_clear', {
        color: pal.wing, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.58, depthWrite: false, side: THREE.FrontSide
    });
    const matVein = makeMat('mat_bee_vein', 'metal_hardware', {
        color: pal.vein, roughness: 0.30, metalness: 0.45
    });
    const matPollen = makeMat('mat_bee_pollen', 'cloth_accent', {
        color: pal.pollen, roughness: 0.62, metalness: 0.02, microKind: 'cork', aoMode: 'warm'
    });
    const matGold = makeMat('mat_bee_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLeather = makeMat('mat_bee_strap', 'wood_natural', {
        color: '#5A3A22', roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBlush = makeMat('mat_bee_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.46, metalness: 0.02
    });
    const matGlow = makeMat('mat_bee_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_honey;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bee_fuzz) matByName.mat_bee_fuzz.color.set(p.fuzz);
        if (matByName.mat_bee_abdomen) matByName.mat_bee_abdomen.color.set(p.abdomen);
        if (matByName.mat_bee_stripe) matByName.mat_bee_stripe.color.set(p.stripe);
        if (matByName.mat_bee_head) matByName.mat_bee_head.color.set(p.head);
        if (matByName.mat_bee_wing) matByName.mat_bee_wing.color.set(p.wing);
        if (matByName.mat_bee_vein) matByName.mat_bee_vein.color.set(p.vein);
        if (matByName.mat_bee_pollen) matByName.mat_bee_pollen.color.set(p.pollen);
        if (matByName.mat_bee_gold) matByName.mat_bee_gold.color.set(p.gold);
        if (matByName.mat_bee_blush) matByName.mat_bee_blush.color.set(p.blush);
        if (matByName.mat_bee_glow) {
            matByName.mat_bee_glow.color.set(g);
            setDayEmissive(matByName.mat_bee_glow, g, 0.35);
            setNightEmissive(matByName.mat_bee_glow, g, 1.55);
        }
    });

    // ---- 1. Root & Fuzzy Thorax ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-25, 25] }
    }));

    const thoraxSpec = createCreatureTorsoSpec(L.thoraxLen, L.thoraxRx, L.thoraxRy, 0.94, 0.90, 0.015 * S, {
        dorsalRidge: 0.05, sternalKeel: 0.06
    });
    const thoraxMesh = markNamedPart(makeMesh('bee_thorax', thoraxSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 14 }), matFuzz));
    thoraxMesh.position.set(0, 0.02 * S, L.thoraxZ);
    bodyPivot.add(thoraxMesh);

    const scutumGeo = makeCurvedPatch(L.thoraxRx * 1.16, L.thoraxLen * 0.54, 0.012 * S, 1 / (L.thoraxRx * 1.12), 1 / (L.thoraxLen * 0.9), { segX: 8, segY: 8, oval: 0.88 });
    const scutumMesh = makeMesh('bee_thorax_scutum', scutumGeo, matStripe);
    scutumMesh.rotation.x = -Math.PI * 0.5;
    scutumMesh.position.set(0, 0.02 * S + L.thoraxRy * 0.94, L.thoraxZ + 0.01 * S);
    bodyPivot.add(scutumMesh);
    scutumGeo.dispose();

    const ruffPts = [];
    for (let i = 0; i <= 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        ruffPts.push([Math.sin(a) * L.thoraxRx * 0.84, 0.02 * S + Math.cos(a) * L.thoraxRy * 0.82, L.thoraxFrontZ - 0.03 * S]);
    }
    const ruffGeo = makeTaperedTube(ruffPts, 0.036 * S, 16, 7, { closed: true });
    bodyPivot.add(makeMesh('bee_collar_ruff', ruffGeo, matFuzz));
    ruffGeo.dispose();

    // ---- 2. Articulated Head, Compound Eyes, Mandibles & Antennae ----
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.01 * S, L.thoraxFrontZ - 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-35, 35], z: [-18, 18] }
    }));

    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.headW,
        craniumH: L.headH,
        snoutW: L.headW * 0.54,
        snoutH: L.headH * 0.48,
        snoutDrop: 0.028 * S
    };
    const headMesh = markNamedPart(makeMesh('bee_head', makeCreatureHeadLoft(headSpec), matHead));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHead, trim: matStripe, horn: matGold
    }, {
        archetypeRole: 'arthropod_insect',
        irisColor: glowHex
    });

    const ocellusGeo = makeSmoothBlob(L.rOcellus, { wSeg: 8, hSeg: 6, amp: 0.03, scaleY: 0.72 });
    const ocelliPos = [
        [0, L.headH * 0.46, L.headLen * 0.34],
        [0.032 * S, L.headH * 0.43, L.headLen * 0.24],
        [-0.032 * S, L.headH * 0.43, L.headLen * 0.24]
    ];
    for (let i = 0; i < ocelliPos.length; i++) {
        const oc = makeMesh(`bee_ocellus_${i + 1}`, ocellusGeo, matGlow, false);
        oc.position.set(ocelliPos[i][0], ocelliPos[i][1], ocelliPos[i][2]);
        headPivot.add(oc);
    }
    ocellusGeo.dispose();

    const blushGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.25, scaleY: 0.75, scaleZ: 0.55 });
    for (const sgn of [-1, 1]) {
        const blush = makeMesh(`bee_cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        blush.position.set(sgn * L.headW * 0.36, -0.022 * S, L.headLen * 0.56);
        blush.rotation.y = sgn * 0.55;
        headPivot.add(blush);
    }
    blushGeo.dispose();

    const antTipGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleZ: 1.35 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, headPivot, [sgn * 0.048 * S, 0.072 * S, L.headLen * 0.52], {
            role: 'antenna_sway', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 30], y: [-25, 25], z: [-20, 20] }
        }));
        const antPts = [
            [0, -0.015 * S, -0.018 * S],
            [sgn * 0.040 * S, 0.055 * S, 0.055 * S],
            [sgn * 0.078 * S, 0.078 * S, 0.130 * S],
            [sgn * 0.095 * S, 0.042 * S, 0.195 * S]
        ];
        const antGeo = makeTaperedTube(antPts, [0.012 * S, 0.010 * S, 0.009 * S, 0.008 * S], 10, 6);
        antPivot.add(makeMesh(`bee_antenna_stalk_${side}`, antGeo, matStripe));
        antGeo.dispose();
        const tip = makeMesh(`bee_antenna_tip_${side}`, antTipGeo, matGold);
        tip.position.set(antPts[3][0], antPts[3][1], antPts[3][2]);
        antPivot.add(tip);
    }
    antTipGeo.dispose();

    if (hasCrown) {
        const crownGroup = makeOffsetGroup(headPivot, 'bee_crown_offset', { rot: [-0.14, 0, 0.10], pos: [0.006 * S, L.headH * 0.45, L.headLen * 0.24] });
        const bandGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.076 * S, 0.032 * S], [0.062 * S, 0.036 * S], [0.058 * S, 0.006 * S], [0, 0.006 * S]
        ], 12);
        crownGroup.add(markNamedPart(makeMesh('bee_queen_crown_band', bandGeo, matGold)));
        bandGeo.dispose();

        const spireGeo = makeFaceted(new THREE.ConeGeometry(0.018 * S, 0.052 * S, 5));
        for (let i = 0; i < 5; i++) {
            const ang = (i / 5) * Math.PI * 2;
            const spire = makeMesh(`bee_crown_spire_${i + 1}`, spireGeo, matGold);
            spire.position.set(Math.sin(ang) * 0.066 * S, 0.052 * S, Math.cos(ang) * 0.066 * S);
            crownGroup.add(spire);
        }
        spireGeo.dispose();

        const gem = makeMesh('bee_crown_gem', makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), matGlow, false);
        gem.position.set(0, 0.044 * S, 0.068 * S);
        crownGroup.add(gem);
    }

    // ---- 3. Articulated Striped Abdomen & Stinger ----
    const abdomenPivot = markNamedPart(makeBonePivot('abdomen_pivot', bodyPivot, [0, 0.015 * S, L.thoraxRearZ + 0.026 * S], {
        role: 'tail_swim', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-18, 22], y: [-20, 20] }
    }));
    const abdomenOffset = makeOffsetGroup(abdomenPivot, 'abdomen_offset', { rot: [0.16, 0, 0], pos: [0, 0, 0] });

    const petioleGeo = makeSmoothBlob(0.062 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleZ: 1.25 });
    const petiole = makeMesh('bee_petiole_waist', petioleGeo, matStripe);
    petiole.position.set(0, 0, -0.02 * S);
    abdomenOffset.add(petiole);
    petioleGeo.dispose();

    const evalAbdR = (u) => {
        const s = Math.sin(Math.pow(u, 0.78) * Math.PI);
        return L.abdomenR * Math.max(0.0, s * (0.94 + 0.14 * Math.sin(u * Math.PI)));
    };
    const abdPairs = [[0, 0]];
    const abdSteps = 14;
    for (let i = 1; i < abdSteps; i++) {
        const u = i / abdSteps;
        abdPairs.push([evalAbdR(u), u * L.abdomenLen]);
    }
    abdPairs.push([0, L.abdomenLen]);

    const abdGeo = makeLatheProfile(abdPairs, 18);
    const abdMesh = markNamedPart(makeMesh('bee_abdomen_body', abdGeo, matAbdomen));
    abdMesh.rotation.x = -Math.PI * 0.5;
    abdMesh.position.set(0, 0, -0.01 * S);
    abdomenOffset.add(abdMesh);
    abdGeo.dispose();

    const stripeBands = [
        [0.16, 0.30],
        [0.42, 0.57],
        [0.68, 0.82]
    ];
    for (let b = 0; b < stripeBands.length; b++) {
        const u0 = stripeBands[b][0];
        const u1 = stripeBands[b][1];
        const um = (u0 + u1) * 0.5;
        const pad = 0.009 * S;
        const bandPairs = [
            [evalAbdR(u0) * 0.90, u0 * L.abdomenLen],
            [evalAbdR(u0) + pad * 0.7, (u0 + 0.02) * L.abdomenLen],
            [evalAbdR(um) + pad, um * L.abdomenLen],
            [evalAbdR(u1) + pad * 0.7, (u1 - 0.02) * L.abdomenLen],
            [evalAbdR(u1) * 0.90, u1 * L.abdomenLen]
        ];
        const bandGeo = makeLatheProfile(bandPairs, 18);
        const bandMesh = makeMesh(`bee_abdomen_stripe_${b + 1}`, bandGeo, matStripe);
        bandMesh.rotation.x = -Math.PI * 0.5;
        bandMesh.position.set(0, 0, -0.01 * S);
        abdomenOffset.add(bandMesh);
        bandGeo.dispose();
    }

    const stingerGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.014 * S, 0.048 * S], [0.004 * S, 0.095 * S], [0, 0.105 * S]
    ], 10);
    const stingerMesh = markNamedPart(makeMesh('bee_stinger', stingerGeo, matStripe));
    stingerMesh.rotation.x = -Math.PI * 0.5;
    stingerMesh.position.set(0, 0, -L.abdomenLen + 0.015 * S);
    abdomenOffset.add(stingerMesh);
    stingerGeo.dispose();

    if (hasSatchel) {
        const strapPts = [];
        for (let i = 0; i <= 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const rStrap = evalAbdR(0.36) + 0.013 * S;
            strapPts.push([Math.sin(a) * rStrap, Math.cos(a) * rStrap, -0.36 * L.abdomenLen - 0.01 * S]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.012 * S, 16, 6, { profile: 'strap', closed: true });
        abdomenOffset.add(makeMesh('bee_nectar_strap', strapGeo, matLeather));
        strapGeo.dispose();

        const rPotAnchor = evalAbdR(0.36) + 0.022 * S;
        const potGroup = makeOffsetGroup(abdomenOffset, 'bee_honey_pot_offset', {
            rot: [0.12, 0.25, -0.32],
            pos: [rPotAnchor, -0.02 * S, -0.36 * L.abdomenLen]
        });
        const potGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.052 * S, 0.024 * S], [0.054 * S, 0.058 * S],
            [0.038 * S, 0.084 * S], [0.044 * S, 0.096 * S], [0.030 * S, 0.096 * S], [0, 0.092 * S]
        ], 12);
        potGroup.add(markNamedPart(makeMesh('bee_honey_satchel_pot', potGeo, matGlow, false)));
        potGeo.dispose();

        const corkGeo = makeRoundedBox(0.042 * S, 0.024 * S, 0.042 * S, 0.008 * S, 2);
        const cork = makeMesh('bee_honey_satchel_cork', corkGeo, matLeather);
        cork.position.set(0, 0.102 * S, 0);
        potGroup.add(cork);
        corkGeo.dispose();
    }

    // ---- 4. Dual-Pair Airfoil Translucent Wings (+X = Left, -X = Right) ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPivot = markNamedPart(makeBonePivot(`wing_${side}_pivot`, bodyPivot, [sgn * L.thoraxRx * 0.68, 0.02 * S + L.thoraxRy * 0.72, L.thoraxZ + 0.02 * S], {
            role: 'wing_flap', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-45, 55] }
        }));
        const wingOffset = makeOffsetGroup(wingPivot, `wing_${side}_offset`, {
            rot: [-0.14, -0.26 * sgn, 0.28 * sgn],
            pos: [0, 0, 0]
        });

        const rootJoint = makeMesh(`bee_wing_root_${side}`, makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matStripe);
        rootJoint.position.set(-sgn * 0.012 * S, -0.006 * S, 0);
        wingOffset.add(rootJoint);

        const fwPath = [
            [-sgn * 0.01 * S, 0, 0],
            [sgn * L.singleWingLen * 0.34, 0.014 * S, -0.02 * S],
            [sgn * L.singleWingLen * 0.72, 0.018 * S, -0.06 * S],
            [sgn * L.singleWingLen, 0.006 * S, -0.10 * S]
        ];
        const fwStations = [
            { t: 0.0, profile: 'airfoil', thickness: 0.016 * S, chord: L.foreWingChord * 0.42 },
            { t: 0.35, profile: 'airfoil', thickness: 0.014 * S, chord: L.foreWingChord * 0.96 },
            { t: 0.75, profile: 'airfoil', thickness: 0.011 * S, chord: L.foreWingChord * 1.05 },
            { t: 1.0, profile: 'airfoil', thickness: 0.006 * S, chord: L.foreWingChord * 0.36 }
        ];
        const fwGeo = makeLoftSurface(fwPath, fwStations, {
            tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1]
        });
        const fwMesh = markNamedPart(makeMesh(`bee_forewing_${side}`, fwGeo, matWing, false));
        fwMesh.receiveShadow = false;
        wingOffset.add(fwMesh);
        fwGeo.dispose();

        const costaPts = [
            [0, 0.006 * S, L.foreWingChord * 0.16],
            [sgn * L.singleWingLen * 0.36, 0.020 * S, L.foreWingChord * 0.36],
            [sgn * L.singleWingLen * 0.74, 0.022 * S, L.foreWingChord * 0.30],
            [sgn * L.singleWingLen * 0.96, 0.008 * S, -0.06 * S]
        ];
        const costaGeo = makeTaperedTube(costaPts, [0.009 * S, 0.007 * S, 0.005 * S, 0.003 * S], 10, 5);
        wingOffset.add(makeMesh(`bee_forewing_costa_${side}`, costaGeo, matVein, false));
        costaGeo.dispose();

        const branchPts = [
            [sgn * L.singleWingLen * 0.28, 0.018 * S, L.foreWingChord * 0.22],
            [sgn * L.singleWingLen * 0.56, 0.020 * S, -0.02 * S],
            [sgn * L.singleWingLen * 0.80, 0.014 * S, -0.10 * S]
        ];
        const branchGeo = makeTaperedTube(branchPts, [0.006 * S, 0.005 * S, 0.003 * S], 8, 5);
        wingOffset.add(makeMesh(`bee_forewing_vein_${side}`, branchGeo, matVein, false));
        branchGeo.dispose();

        const hwLen = L.singleWingLen * 0.66;
        const hwPath = [
            [-sgn * 0.01 * S, -0.016 * S, -0.045 * S],
            [sgn * hwLen * 0.45, -0.010 * S, -0.095 * S],
            [sgn * hwLen, -0.018 * S, -0.155 * S]
        ];
        const hwStations = [
            { t: 0.0, profile: 'airfoil', thickness: 0.012 * S, chord: L.hindWingChord * 0.44 },
            { t: 0.55, profile: 'airfoil', thickness: 0.010 * S, chord: L.hindWingChord * 1.00 },
            { t: 1.0, profile: 'airfoil', thickness: 0.005 * S, chord: L.hindWingChord * 0.34 }
        ];
        const hwGeo = makeLoftSurface(hwPath, hwStations, {
            tubularSeg: 8, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1]
        });
        const hwMesh = makeMesh(`bee_hindwing_${side}`, hwGeo, matWing, false);
        hwMesh.receiveShadow = false;
        wingOffset.add(hwMesh);
        hwGeo.dispose();

        addAutoCollider(wingOffset, { name: `col_bee_wing_${side}`, type: 'box', parentNode: wingPivot, layer: 'creature' });
    }

    // ---- 5. 6 Articulated Multiped Legs (leg_l1..3_pivot / leg_r1..3_pivot) ----
    const legSpecs = [
        { idx: 1, zOff: 0.095 * S, yaw: 0.42, pitch: -0.35, splay: 0.36 },
        { idx: 2, zOff: 0.005 * S, yaw: 0.04, pitch: 0.05, splay: 0.42 },
        { idx: 3, zOff: -0.088 * S, yaw: -0.38, pitch: 0.34, splay: 0.38 }
    ];
    const pawGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 0.85, scaleZ: 1.25 });
    const pollenGeo = makeSmoothBlob(L.rPollen, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 0.88, scaleY: 1.18, scaleZ: 1.05 });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const ls of legSpecs) {
            const hipPos = [sgn * L.thoraxRx * 0.62, 0.02 * S - L.thoraxRy * 0.72, L.thoraxZ + ls.zOff];
            const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}${ls.idx}_pivot`, bodyPivot, hipPos, {
                role: 'multiped_leg', order: 'XYZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-35, 35], y: [-25, 25], z: [-30, 30] }
            }));
            const legOffset = makeOffsetGroup(legPivot, `leg_${side}${ls.idx}_offset`, {
                rot: [ls.pitch, sgn * ls.yaw, sgn * ls.splay],
                pos: [0, 0, 0]
            });

            const kneePt = [sgn * 0.055 * S, -L.legFemur * 0.78, 0.015 * S];
            const footPt = [sgn * 0.032 * S, -(L.legFemur * 0.78 + L.legTibia * 0.88), -0.028 * S];

            const femurGeo = makeTaperedTube([[0, 0.022 * S, 0], kneePt], [L.rFemur, L.rFemur * 0.82], 6, 6);
            legOffset.add(makeMesh(`bee_leg_femur_${side}${ls.idx}`, femurGeo, matStripe));
            femurGeo.dispose();

            const tibiaGeo = makeTaperedTube([kneePt, footPt], [L.rTibia * 1.05, L.rTibia * 0.72], 6, 6);
            legOffset.add(makeMesh(`bee_leg_tibia_${side}${ls.idx}`, tibiaGeo, matHead));
            tibiaGeo.dispose();

            const paw = makeMesh(`bee_leg_paw_${side}${ls.idx}`, pawGeo, matStripe);
            paw.position.set(footPt[0], footPt[1], footPt[2]);
            legOffset.add(paw);

            if (hasPollen && ls.idx === 3) {
                const midX = (kneePt[0] + footPt[0]) * 0.5 + sgn * 0.018 * S;
                const midY = (kneePt[1] + footPt[1]) * 0.5;
                const midZ = (kneePt[2] + footPt[2]) * 0.5;
                const basket = markNamedPart(makeMesh(`bee_pollen_basket_${side}`, pollenGeo, matPollen));
                basket.position.set(midX, midY, midZ);
                legOffset.add(basket);
            }
        }
    }
    pawGeo.dispose();
    pollenGeo.dispose();

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('head_top', headPivot, [0, L.headH * 0.52, L.headLen * 0.22], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider([thoraxMesh, abdMesh, headMesh], { name: 'col_bee_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });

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