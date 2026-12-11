// Asset: giant_bumblebee | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi giant bumblebee (aquatic_flyer rig, 4 veined translucent airfoil wings,
// articulated striped abdomen with stinger, 6 articulated legs, optional pollen baskets & explorer harness).

export const meta = {
    id: 'giant_bumblebee',
    name: 'Giant Bumblebee',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'pollen_carrier', 'mountable_insect'],
    sceneTags: ['insect', 'bumblebee', 'bee', 'flyer', 'pollen', 'meadow', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_gold', options: ['meadow_gold', 'royal_amber', 'orchid_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.20, min: 1.00, max: 1.45, step: 0.05 },
        wingSpan: { type: 'number', group: 'proportion', default: 0.78, min: 0.58, max: 1.00, step: 0.06 },
        gearStyle: { type: 'select', group: 'structure', default: 'pollen_scout', options: ['pollen_scout', 'wild_forager', 'royal_carrier'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Meadow Pollen Scout', values: { colorway: 'meadow_gold', accentColor: '', bodyLength: 1.20, wingSpan: 0.78, gearStyle: 'pollen_scout', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Orchid Sprite Bee', values: { colorway: 'orchid_frost', accentColor: '', bodyLength: 1.00, wingSpan: 0.58, gearStyle: 'wild_forager', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Nectar Carrier', values: { colorway: 'royal_amber', accentColor: '', bodyLength: 1.45, wingSpan: 1.00, gearStyle: 'royal_carrier', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Twilight Nectar Glow', values: { colorway: 'meadow_gold', accentColor: '#FF9E2C', bodyLength: 1.22, wingSpan: 0.82, gearStyle: 'pollen_scout', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Amber Forager', values: { colorway: 'royal_amber', accentColor: '#00E5FF', bodyLength: 1.32, wingSpan: 0.90, gearStyle: 'wild_forager', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['giant_honeycomb_hive', 'pollen_scout_beetle', 'meadow_clover_blossom', 'apiary_nectar_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCurvedPatch, makeSmoothBlob, makeFaceted,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        makeConformedSaddlePad, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_gold', 'royal_amber', 'orchid_frost'], 'meadow_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.00, 1.45, 1.20);
    const wingSpan = clamp(options.wingSpan, 0.58, 1.00, 0.78);
    const gearStyle = pick(options.gearStyle, ['pollen_scout', 'wild_forager', 'royal_carrier'], 'pollen_scout');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpan, gearStyle, nightMode, scale: S });

    const PALETTES = {
        meadow_gold: {
            fuzz: '#F2B824', stripe: '#252329', chitin: '#2C2933',
            pollen: '#FFE082', leather: '#6E4726', brass: '#D4A24C',
            wing: '#BCE8F7', glow: '#FF9E2C', eye: '#F4A236'
        },
        royal_amber: {
            fuzz: '#E67E22', stripe: '#2D2235', chitin: '#271E30',
            pollen: '#FFF0C2', leather: '#5A3A22', brass: '#E0B458',
            wing: '#D8C8F5', glow: '#00E5FF', eye: '#FFB74D'
        },
        orchid_frost: {
            fuzz: '#9BE3C8', stripe: '#2A354D', chitin: '#222B40',
            pollen: '#FFB8C6', leather: '#5D4866', brass: '#D8C29D',
            wing: '#C7F0FF', glow: '#FF3B6B', eye: '#80DEEA'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasPollen = gearStyle === 'pollen_scout' || gearStyle === 'wild_forager';
    const hasHarness = gearStyle === 'pollen_scout' || gearStyle === 'royal_carrier';
    const isRoyal = gearStyle === 'royal_carrier';

    const L = strictLayout({
        S,
        thoraxLen: bodyLength * 0.48 * S,
        halfThorax: bodyLength * 0.24 * S,
        thoraxRx: 0.25 * S,
        thoraxRy: 0.23 * S,
        abdomenLen: bodyLength * 0.56 * S,
        rAbdomen: 0.27 * S,
        headLen: 0.30 * S,
        wingSpan: wingSpan * S,
        hindWingSpan: wingSpan * 0.64 * S,
        legLen: 0.44 * S,
        hipH: 0.26 * S,
        rVial: 0.052 * S,
        rOcellus: 0.015 * S
    });

    const matFuzz = makeMat('mat_bee_fuzz', 'organic_skin', { color: pal.fuzz, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matStripe = makeMat('mat_bee_stripe', 'organic_skin', { color: pal.stripe, roughness: 0.84, metalness: 0.03, microKind: 'cloth_fold' });
    const matChitin = makeMat('mat_bee_chitin', 'primary_surface', { color: pal.chitin, roughness: 0.34, metalness: 0.14, microKind: 'scales' });
    const matPollen = makeMat('mat_bee_pollen', 'secondary_trim', { color: pal.pollen, roughness: 0.72, metalness: 0.04, microKind: 'cork' });
    const matLeather = makeMat('mat_bee_leather', 'cloth_accent', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_bee_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matWing = makeMat('mat_bee_wing', 'glass_clear', {
        color: pal.wing, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bee_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalBadge = makeCanvasDecal('mat_bee_crest_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3A2312';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.round(w * 0.08);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.fuzz;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rHex = w * 0.22;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (Math.PI / 3) * i - Math.PI / 6;
            const px = cx + Math.cos(a) * rHex;
            const py = cy + Math.sin(a) * rHex;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bee_fuzz) matByName.mat_bee_fuzz.color.set(p.fuzz);
        if (matByName.mat_bee_stripe) matByName.mat_bee_stripe.color.set(p.stripe);
        if (matByName.mat_bee_chitin) matByName.mat_bee_chitin.color.set(p.chitin);
        if (matByName.mat_bee_pollen) matByName.mat_bee_pollen.color.set(p.pollen);
        if (matByName.mat_bee_leather) matByName.mat_bee_leather.color.set(p.leather);
        if (matByName.mat_bee_brass) matByName.mat_bee_brass.color.set(p.brass);
        if (matByName.mat_bee_wing) matByName.mat_bee_wing.color.set(p.wing);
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

    const torsoSpec = createCreatureTorsoSpec(L.thoraxLen, L.thoraxRx, L.thoraxRy, 0.94, 0.84, 0.02 * S, {
        dorsalRidge: 0.04, sternalKeel: 0.06, bellyFlat: 0.08
    });
    const thoraxMesh = markNamedPart(makeMesh('bumblebee_thorax', torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 14 }), matFuzz));
    bodyPivot.add(thoraxMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const thoraxBandGeo = makeConformedSaddlePad(torsoSpec, -L.halfThorax * 0.36, L.halfThorax * 0.28, {
        segZ: 8, segA: 16, spanAngleDeg: 250, thickness: 0.016 * S, clearance: 0.008 * S
    });
    bodyPivot.add(makeMesh('bumblebee_thorax_stripe', thoraxBandGeo, matStripe));
    thoraxBandGeo.dispose();

    const sternGeo = makeCurvedPatch(sMid.rx * 1.15, L.thoraxLen * 0.68, 0.012 * S, 1 / (sMid.rx * 1.1), 0, { oval: 0.82 });
    const sternMesh = makeMesh('bumblebee_sternum', sternGeo, matChitin);
    sternMesh.rotation.x = Math.PI * 0.5;
    sternMesh.position.set(0, sMid.botY + 0.006 * S, 0);
    bodyPivot.add(sternMesh);
    sternGeo.dispose();

    const ruffPts = [];
    for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ruffPts.push([Math.sin(a) * L.thoraxRx * 0.72, Math.cos(a) * L.thoraxRy * 0.64 + 0.02 * S, L.halfThorax * 0.76]);
    }
    const ruffGeo = makeTaperedTube(ruffPts, 0.042 * S, 14, 8, { closed: true });
    bodyPivot.add(makeMesh('bumblebee_neck_ruff', ruffGeo, matFuzz));
    ruffGeo.dispose();

    // ---- 2. Chitinous Head, Compound Eyes, Ocelli & Antennae ----
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, -0.02 * S, L.halfThorax - 0.02 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-32, 32], z: [-18, 18] }
    }));

    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: 0.25 * S,
        craniumH: 0.24 * S,
        snoutW: 0.15 * S,
        snoutH: 0.13 * S,
        snoutDrop: 0.04 * S
    };
    const headMesh = markNamedPart(makeMesh('bumblebee_head', makeCreatureHeadLoft(headSpec), matChitin));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matChitin, primary: matChitin, trim: matBrass, horn: matChitin
    }, {
        archetypeRole: 'arthropod_insect',
        irisColor: pal.eye,
        pupilShape: 'round'
    });

    const headTuftGeo = makeSmoothBlob(0.088 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.92, seed: 11 });
    const headTuft = makeMesh('bumblebee_forehead_tuft', headTuftGeo, matFuzz);
    headTuft.position.set(0, 0.115 * S, 0.075 * S);
    headPivot.add(headTuft);
    headTuftGeo.dispose();

    const ocelliPos = [[0, 0.118 * S, 0.155 * S], [0.036 * S, 0.105 * S, 0.145 * S], [-0.036 * S, 0.105 * S, 0.145 * S]];
    for (const [idx, op] of ocelliPos.entries()) {
        const ocGeo = makeFaceted(new THREE.OctahedronGeometry(L.rOcellus, 1));
        const oc = makeMesh(`bumblebee_ocellus_${idx + 1}`, ocGeo, matGlow, false);
        oc.position.set(op[0], op[1], op[2]);
        headPivot.add(oc);
        ocGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, headPivot, [sgn * 0.056 * S, 0.068 * S, 0.155 * S], {
            role: 'antenna_sway', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 28], y: [-24, 24] }
        }));
        const antOffset = makeOffsetGroup(antPivot, `antenna_${side}_offset`, { rot: [-0.22, sgn * 0.18, 0] });
        const antGeo = makeTaperedTube([
            [0, 0, -0.015 * S],
            [sgn * 0.052 * S, 0.095 * S, 0.075 * S],
            [sgn * 0.115 * S, 0.088 * S, 0.165 * S],
            [sgn * 0.138 * S, 0.035 * S, 0.225 * S]
        ], [0.016 * S, 0.014 * S, 0.012 * S, 0.015 * S], 10, 6);
        antOffset.add(makeMesh(`bumblebee_antenna_${side}`, antGeo, matChitin));
        antGeo.dispose();

        const antTipGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleZ: 1.25 });
        const antTip = makeMesh(`bumblebee_antenna_tip_${side}`, antTipGeo, matBrass);
        antTip.position.set(sgn * 0.138 * S, 0.035 * S, 0.225 * S);
        antOffset.add(antTip);
        antTipGeo.dispose();
    }

    // ---- 3. Plump Striped Abdomen & Stinger ----
    const abdomenPivot = markNamedPart(makeBonePivot('abdomen_pivot', bodyPivot, [0, -0.01 * S, -L.halfThorax + 0.03 * S], {
        role: 'abdomen_bob', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-22, 26], y: [-18, 18] }
    }));
    const abdOffset = makeOffsetGroup(abdomenPivot, 'abdomen_offset', { rot: [0.18, 0, 0] });

    const abdLen = L.abdomenLen;
    const rAbd = L.rAbdomen;
    const abdProfile = [
        [0, -0.03 * S],
        [rAbd * 0.42, 0.02 * S],
        [rAbd * 0.86, abdLen * 0.18],
        [rAbd * 1.00, abdLen * 0.44],
        [rAbd * 0.94, abdLen * 0.68],
        [rAbd * 0.68, abdLen * 0.86],
        [rAbd * 0.30, abdLen * 0.97],
        [0, abdLen]
    ];
    const abdGeo = makeLatheProfile(abdProfile, 16, [1.0, 1.0, 0.96]);
    const abdMesh = markNamedPart(makeMesh('bumblebee_abdomen_core', abdGeo, matFuzz));
    abdMesh.rotation.x = -Math.PI * 0.5;
    abdOffset.add(abdMesh);
    abdGeo.dispose();

    const stripeBands = [
        { u0: 0.22, u1: 0.39, rMul: 1.045, mat: matStripe, tag: 'band_1' },
        { u0: 0.52, u1: 0.69, rMul: 1.045, mat: matStripe, tag: 'band_2' },
        { u0: 0.78, u1: 0.94, rMul: 1.050, mat: matPollen, tag: 'tail_fuzz' }
    ];
    for (const band of stripeBands) {
        const y0 = band.u0 * abdLen;
        const y1 = band.u1 * abdLen;
        const yM = (y0 + y1) * 0.5;
        const evalR = (u) => {
            if (u < 0.44) return rAbd * (0.42 + (u / 0.44) * 0.58);
            const t = (u - 0.44) / 0.56;
            return rAbd * Math.max(0.22, 1.0 - t * t * 0.78);
        };
        const r0 = evalR(band.u0);
        const rM = evalR((band.u0 + band.u1) * 0.5) * band.rMul;
        const r1 = evalR(band.u1);
        const bGeo = makeLatheProfile([
            [r0 * 0.88, y0],
            [r0 * band.rMul, y0 + 0.012 * S],
            [rM, yM],
            [r1 * band.rMul, y1 - 0.012 * S],
            [r1 * 0.88, y1]
        ], 16, [1.0, 1.0, 0.96]);
        const bMesh = makeMesh(`bumblebee_abdomen_${band.tag}`, bGeo, band.mat);
        bMesh.rotation.x = -Math.PI * 0.5;
        abdOffset.add(bMesh);
        bGeo.dispose();
    }

    const stingerGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0.01 * S],
        [0.022 * S, 0.065 * S],
        [0.008 * S, 0.115 * S],
        [0, 0.135 * S]
    ], 10);
    const stingerMesh = markNamedPart(makeMesh('bumblebee_stinger', stingerGeo, matChitin));
    stingerMesh.rotation.x = -Math.PI * 0.5;
    stingerMesh.position.set(0, -0.01 * S, -abdLen + 0.03 * S);
    abdOffset.add(stingerMesh);
    stingerGeo.dispose();

    const petioleGeo = makeLatheProfile([
        [0, -0.04 * S], [0.085 * S, -0.02 * S], [0.072 * S, 0.02 * S], [0.088 * S, 0.05 * S], [0, 0.06 * S]
    ], 10);
    const petioleMesh = makeMesh('bumblebee_petiole_waist', petioleGeo, matChitin);
    petioleMesh.rotation.x = Math.PI * 0.5;
    petioleMesh.position.set(0, 0, 0.01 * S);
    abdOffset.add(petioleMesh);
    petioleGeo.dispose();

    // ---- 4. Four Translucent Veined Airfoil Wings (Forewings + Hindwings) ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        // Forewing
        const foreAnchor = torsoSpec.evalSurfaceAt(L.halfThorax * 0.14, sgn * (54 * Math.PI / 180), -0.018 * S);
        const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, bodyPivot, foreAnchor, {
            role: 'wing_flap', order: 'YXZ', axes: ['y', 'z'],
            limitsDeg: { y: [-35, 35], z: [-55, 55] }
        }));
        const wingOff = makeOffsetGroup(wingPivot, `wing_${side}_offset`, { rot: [0.06, -sgn * 0.24, sgn * 0.28] });

        const tegulaGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.9, scaleY: 0.72, scaleZ: 1.35 });
        const tegula = makeMesh(`bumblebee_tegula_${side}`, tegulaGeo, matChitin);
        tegula.position.set(sgn * 0.015 * S, 0.012 * S, 0.01 * S);
        wingOff.add(tegula);
        tegulaGeo.dispose();

        const sp = L.wingSpan;
        const forePath = [
            [0, 0, 0],
            [sgn * sp * 0.34, 0.026 * S, 0.018 * S],
            [sgn * sp * 0.72, 0.018 * S, -0.036 * S],
            [sgn * sp, -0.008 * S, -0.095 * S]
        ];
        const foreGeo = makeLoftSurface(forePath, [
            { t: 0.0, profile: 'airfoil', thickness: 0.018 * S, chord: 0.11 * S },
            { t: 0.35, profile: 'airfoil', thickness: 0.014 * S, chord: 0.24 * S },
            { t: 0.75, profile: 'airfoil', thickness: 0.011 * S, chord: 0.21 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.006 * S, chord: 0.07 * S }
        ], { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        const foreMesh = markNamedPart(makeMesh(`bumblebee_forewing_${side}`, foreGeo, matWing, false));
        wingOff.add(foreMesh);
        foreGeo.dispose();

        const costalGeo = makeTaperedTube([
            [-sgn * 0.01 * S, 0.004 * S, 0.03 * S],
            [sgn * sp * 0.35, 0.032 * S, 0.088 * S],
            [sgn * sp * 0.74, 0.024 * S, 0.035 * S],
            [sgn * sp * 0.96, -0.004 * S, -0.072 * S]
        ], [0.015 * S, 0.012 * S, 0.009 * S, 0.005 * S], 10, 6);
        wingOff.add(makeMesh(`bumblebee_forewing_spar_${side}`, costalGeo, matChitin));
        costalGeo.dispose();

        const veinSpecs = [
            [[sgn * sp * 0.22, 0.022 * S, 0.055 * S], [sgn * sp * 0.56, 0.020 * S, -0.025 * S], [sgn * sp * 0.86, 0.002 * S, -0.085 * S]],
            [[sgn * sp * 0.34, 0.026 * S, 0.035 * S], [sgn * sp * 0.54, 0.016 * S, -0.095 * S], [sgn * sp * 0.70, 0.004 * S, -0.135 * S]],
            [[sgn * sp * 0.10, 0.010 * S, 0.005 * S], [sgn * sp * 0.34, 0.012 * S, -0.088 * S], [sgn * sp * 0.48, 0.004 * S, -0.125 * S]]
        ];
        for (const [vi, vPts] of veinSpecs.entries()) {
            const vGeo = makeTaperedTube(vPts, [0.0065 * S, 0.0050 * S, 0.0035 * S], 6, 5);
            wingOff.add(makeMesh(`bumblebee_forewing_vein_${side}_${vi + 1}`, vGeo, matChitin, false));
            vGeo.dispose();
        }

        const stigmaGeo = makeRoundedBox(0.068 * S, 0.014 * S, 0.026 * S, 0.005 * S, 2);
        const stigma = makeMesh(`bumblebee_pterostigma_${side}`, stigmaGeo, matBrass, false);
        stigma.position.set(sgn * sp * 0.72, 0.024 * S, 0.032 * S);
        stigma.rotation.y = -sgn * 0.22;
        wingOff.add(stigma);
        stigmaGeo.dispose();

        // Hindwing
        const hindAnchor = torsoSpec.evalSurfaceAt(-L.halfThorax * 0.34, sgn * (62 * Math.PI / 180), -0.018 * S);
        const hindPivot = markNamedPart(mountPivotAtLocal(`wing_hind_${side}_pivot`, bodyPivot, hindAnchor, {
            role: 'wing_flap', order: 'YXZ', axes: ['y', 'z'],
            limitsDeg: { y: [-30, 30], z: [-45, 45] }
        }));
        const hindOff = makeOffsetGroup(hindPivot, `wing_hind_${side}_offset`, { rot: [0.04, -sgn * 0.52, sgn * 0.14] });

        const hsp = L.hindWingSpan;
        const hindGeo = makeLoftSurface([
            [0, 0, 0],
            [sgn * hsp * 0.45, 0.014 * S, -0.015 * S],
            [sgn * hsp, -0.006 * S, -0.075 * S]
        ], [
            { t: 0.0, profile: 'airfoil', thickness: 0.013 * S, chord: 0.08 * S },
            { t: 0.45, profile: 'airfoil', thickness: 0.010 * S, chord: 0.16 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.005 * S, chord: 0.05 * S }
        ], { tubularSeg: 8, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        hindOff.add(makeMesh(`bumblebee_hindwing_${side}`, hindGeo, matWing, false));
        hindGeo.dispose();

        const hindSparGeo = makeTaperedTube([
            [0, 0.003 * S, 0.02 * S],
            [sgn * hsp * 0.48, 0.018 * S, 0.035 * S],
            [sgn * hsp * 0.95, -0.004 * S, -0.058 * S]
        ], [0.010 * S, 0.008 * S, 0.004 * S], 8, 5);
        hindOff.add(makeMesh(`bumblebee_hindwing_spar_${side}`, hindSparGeo, matChitin, false));
        hindSparGeo.dispose();
    }

    // ---- 5. Six Articulated Insect Legs (3 Pairs) + Optional Pollen Baskets ----
    const legConfigs = [
        { idx: 1, zFrac: 0.44, yawDeg: 34, pitchDeg: -16, spread: 1.0 },
        { idx: 2, zFrac: 0.02, yawDeg: 4, pitchDeg: 6, spread: 1.08 },
        { idx: 3, zFrac: -0.40, yawDeg: -30, pitchDeg: 22, spread: 1.18 }
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const cfg of legConfigs) {
            const hipPt = torsoSpec.evalSurfaceAt(L.halfThorax * cfg.zFrac, sgn * (132 * Math.PI / 180), -0.022 * S);
            const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}${cfg.idx}_pivot`, bodyPivot, hipPt, {
                role: 'insect_leg', order: 'XYZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-35, 35], y: [-25, 25], z: [-30, 30] }
            }));
            const legOff = makeOffsetGroup(legPivot, `leg_${side}${cfg.idx}_offset`, {
                rot: [cfg.pitchDeg * Math.PI / 180, sgn * cfg.yawDeg * Math.PI / 180, 0]
            });

            const sp = cfg.spread * S;
            const legGeo = makeTaperedTube([
                [0, 0.015 * S, 0],
                [sgn * 0.095 * sp, -0.055 * S, 0.02 * S],
                [sgn * 0.145 * sp, -0.225 * S, -0.015 * S],
                [sgn * 0.115 * sp, -0.355 * S, 0.025 * S],
                [sgn * 0.125 * sp, -0.405 * S, 0.055 * S]
            ], [0.032 * S, 0.028 * S, 0.024 * S, 0.016 * S, 0.011 * S], 12, 7);
            legOff.add(makeMesh(`bumblebee_leg_${side}${cfg.idx}`, legGeo, matChitin));
            legGeo.dispose();

            const cuffGeo = makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 1.25 });
            const cuff = makeMesh(`bumblebee_leg_cuff_${side}${cfg.idx}`, cuffGeo, matFuzz);
            cuff.position.set(sgn * 0.095 * sp, -0.058 * S, 0.02 * S);
            legOff.add(cuff);
            cuffGeo.dispose();

            if (hasPollen && cfg.idx === 3) {
                const basketGeo = makeSmoothBlob(0.072 * S, {
                    wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 0.92, scaleY: 1.28, scaleZ: 1.05, seed: sgn > 0 ? 21 : 37
                });
                const basket = markNamedPart(makeMesh(`bumblebee_pollen_basket_${side}`, basketGeo, matPollen));
                basket.position.set(sgn * 0.148 * sp, -0.215 * S, -0.012 * S);
                legOff.add(basket);
                basketGeo.dispose();

                const dropGeo = makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0));
                const drop = makeMesh(`bumblebee_nectar_drop_${side}`, dropGeo, matGlow, false);
                drop.position.set(sgn * 0.195 * sp, -0.225 * S, 0.018 * S);
                legOff.add(drop);
                dropGeo.dispose();
            }
        }
    }

    // ---- 6. Structure Gear & Hero Asymmetry ----
    if (hasHarness) {
        const padGeo = makeConformedSaddlePad(torsoSpec, -L.halfThorax * 0.42, L.halfThorax * 0.34, {
            segZ: 8, segA: 16, spanAngleDeg: 145, thickness: 0.018 * S, clearance: 0.026 * S
        });
        const saddlePad = markNamedPart(makeMesh('bumblebee_scout_saddle', padGeo, matLeather));
        bodyPivot.add(saddlePad);
        padGeo.dispose();

        const crestPlateGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.072 * S, 0.016 * S], [0.064 * S, 0.024 * S], [0, 0.024 * S]
        ], 14);
        const crestPlate = makeMesh('bumblebee_saddle_crest', crestPlateGeo, matBrass);
        crestPlate.position.set(0, sMid.topY + 0.032 * S, -0.02 * S);
        bodyPivot.add(crestPlate);
        crestPlateGeo.dispose();
        mountSurfaceDecal('bumblebee_crest_badge', crestPlate, decalBadge, [0.11 * S, 0.11 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Asymmetric Left Flank Honey-Nectar Glass Vial (+X)
        const vialAnchor = torsoSpec.evalSurfaceAt(-L.halfThorax * 0.10, 74 * Math.PI / 180, 0.056 * S);
        const vialBodyGeo = makeLatheProfile([
            [0, -0.08 * S], [L.rVial * 0.85, -0.072 * S], [L.rVial, -0.02 * S],
            [L.rVial, 0.055 * S], [L.rVial * 0.52, 0.085 * S], [0, 0.09 * S]
        ], 12);
        const vialMesh = makeMesh('bumblebee_nectar_vial_l', vialBodyGeo, matWing, false);
        vialMesh.position.set(vialAnchor[0], vialAnchor[1], vialAnchor[2]);
        vialMesh.rotation.set(0.32, 0, -0.35);
        bodyPivot.add(vialMesh);
        vialBodyGeo.dispose();

        const vialCoreGeo = makeLatheProfile([
            [0, -0.062 * S], [L.rVial * 0.72, -0.055 * S], [L.rVial * 0.76, 0.032 * S], [0, 0.038 * S]
        ], 10);
        const vialCore = makeMesh('bumblebee_nectar_core_l', vialCoreGeo, matGlow, false);
        vialCore.position.copy(vialMesh.position);
        vialCore.rotation.copy(vialMesh.rotation);
        bodyPivot.add(vialCore);
        vialCoreGeo.dispose();

        const vialCapGeo = makeRoundedBox(0.062 * S, 0.032 * S, 0.062 * S, 0.008 * S, 2);
        const vialCap = makeMesh('bumblebee_nectar_cap_l', vialCapGeo, matBrass);
        vialCap.position.set(vialAnchor[0] + 0.028 * S, vialAnchor[1] + 0.075 * S, vialAnchor[2] + 0.024 * S);
        vialCap.rotation.copy(vialMesh.rotation);
        bodyPivot.add(vialCap);
        vialCapGeo.dispose();

        // Asymmetric Right Flank Explorer Pouch (-X) or Royal Second Canister
        const pouchAnchor = torsoSpec.evalSurfaceAt(-L.halfThorax * 0.14, -76 * Math.PI / 180, 0.048 * S);
        if (isRoyal) {
            const canGeo = makeLatheProfile([
                [0, -0.08 * S], [L.rVial * 0.88, -0.072 * S], [L.rVial, 0.052 * S], [0, 0.085 * S]
            ], 12);
            const canMesh = makeMesh('bumblebee_royal_canister_r', canGeo, matBrass);
            canMesh.position.set(pouchAnchor[0], pouchAnchor[1], pouchAnchor[2]);
            canMesh.rotation.set(0.30, 0, 0.35);
            bodyPivot.add(canMesh);
            canGeo.dispose();

            const crownGeo = makeTaperedTube([
                [-0.08 * S, sMid.topY + 0.045 * S, 0.08 * S],
                [0, sMid.topY + 0.095 * S, 0.11 * S],
                [0.08 * S, sMid.topY + 0.045 * S, 0.08 * S]
            ], [0.016 * S, 0.022 * S, 0.016 * S], 8, 6);
            bodyPivot.add(makeMesh('bumblebee_royal_arch', crownGeo, matBrass));
            crownGeo.dispose();
        } else {
            const pouchGeo = makeRoundedBox(0.082 * S, 0.105 * S, 0.125 * S, 0.022 * S, 2);
            const pouch = makeMesh('bumblebee_scout_pouch_r', pouchGeo, matLeather);
            pouch.position.set(pouchAnchor[0], pouchAnchor[1], pouchAnchor[2]);
            pouch.rotation.set(0.12, 0.10, 0.42);
            bodyPivot.add(pouch);
            pouchGeo.dispose();

            const claspGeo = makeRoundedBox(0.028 * S, 0.032 * S, 0.042 * S, 0.006 * S, 2);
            const clasp = makeMesh('bumblebee_pouch_clasp_r', claspGeo, matBrass);
            clasp.position.set(pouchAnchor[0] - 0.036 * S, pouchAnchor[1] + 0.01 * S, pouchAnchor[2] + 0.015 * S);
            clasp.rotation.copy(pouch.rotation);
            bodyPivot.add(clasp);
            claspGeo.dispose();
        }
    } else {
        // Natural wild asymmetry: golden pollen cluster on right shoulder tuft
        const tuftAnchor = torsoSpec.evalSurfaceAt(L.halfThorax * 0.24, -46 * Math.PI / 180, 0.018 * S);
        for (let i = 0; i < 3; i++) {
            const pGeo = makeSmoothBlob((0.028 + rand() * 0.012) * S, { wSeg: 8, hSeg: 6, amp: 0.10, seed: 50 + i });
            const pMesh = makeMesh(`bumblebee_wild_pollen_${i + 1}`, pGeo, matPollen);
            pMesh.position.set(
                tuftAnchor[0] - i * 0.018 * S,
                tuftAnchor[1] + (i % 2) * 0.016 * S,
                tuftAnchor[2] - i * 0.026 * S
            );
            bodyPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('head_top', headPivot, [0, 0.155 * S, 0.075 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.05 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, [0, sMid.topY + 0.045 * S, -0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(bodyPivot, { name: 'col_bumblebee_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number((L.wingSpan * 2).toFixed(4)),
            legLength: Number(L.legLen.toFixed(4)),
            hipHeight: Number(L.hipH.toFixed(4)),
            stridePhaseCount: 3
        }
    });
}