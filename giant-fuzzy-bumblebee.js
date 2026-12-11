// Asset: giant_fuzzy_bumblebee | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)
// Features: Plush 3D striped fuzz thorax & abdomen, translucent veined airfoil wings, 6 articulated legs, pollen baskets & nectar flask

export const meta = {
    id: 'giant_fuzzy_bumblebee',
    name: 'Giant Fuzzy Bumblebee',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'pollen_harvester', 'fantasy_mount'],
    sceneTags: ['insect', 'bumblebee', 'bee', 'fuzzy', 'flyer', 'meadow', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_gold', options: ['meadow_gold', 'royal_amber', 'orchid_lavender'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.45, step: 0.10 },
        wingSpan: { type: 'number', group: 'proportion', default: 1.45, min: 1.10, max: 1.85, step: 0.15 },
        hasPollenSaddle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Meadow Bumblebee', values: { colorway: 'meadow_gold', accentColor: '', bodyLength: 1.20, wingSpan: 1.45, hasPollenSaddle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Drone', values: { colorway: 'royal_amber', accentColor: '', bodyLength: 0.95, wingSpan: 1.15, hasPollenSaddle: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Queen Bumblebee', values: { colorway: 'royal_amber', accentColor: '#FFD54F', bodyLength: 1.45, wingSpan: 1.85, hasPollenSaddle: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Twilight Nectar Glow', values: { colorway: 'orchid_lavender', accentColor: '#00E5FF', bodyLength: 1.20, wingSpan: 1.55, hasPollenSaddle: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Swift Forager', values: { colorway: 'meadow_gold', accentColor: '#FF9E2C', bodyLength: 1.10, wingSpan: 1.70, hasPollenSaddle: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['giant_honeycomb_hive', 'meadow_clover_blossom', 'pollen_collector_beetle', 'glowing_nectar_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        makeSmoothBlob, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeRoundedBox,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeCanvasDecal, mountSurfaceDecal, makeFaceted,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_gold', 'royal_amber', 'orchid_lavender'], 'meadow_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.95, 1.45, 1.20);
    const wingSpan = clamp(options.wingSpan, 1.10, 1.85, 1.45);
    const hasPollenSaddle = options.hasPollenSaddle !== undefined ? Boolean(options.hasPollenSaddle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpan, hasPollenSaddle, nightMode, scale: S });

    const PALETTES = {
        meadow_gold: {
            fuzzMain: '#F4B82A',
            fuzzDark: '#262328',
            fuzzCream: '#FFF5DF',
            chitin: '#1F1C22',
            wingGlass: '#DDF4FF',
            pollen: '#FFCA28',
            leather: '#6B4226',
            petal: '#FF8A80',
            glow: '#FFAE2B'
        },
        royal_amber: {
            fuzzMain: '#E88B22',
            fuzzDark: '#2E221D',
            fuzzCream: '#FFEBC8',
            chitin: '#251B17',
            wingGlass: '#FFF0D6',
            pollen: '#FFD54F',
            leather: '#5A341C',
            petal: '#F06292',
            glow: '#FF9E2C'
        },
        orchid_lavender: {
            fuzzMain: '#C7A3FF',
            fuzzDark: '#2A213A',
            fuzzCream: '#F2ECFF',
            chitin: '#1E182B',
            wingGlass: '#C8F4FF',
            pollen: '#80DEEA',
            leather: '#4B365F',
            petal: '#80CBC4',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyLen: bodyLength * S,
        wingSpan: wingSpan * S,
        halfWing: wingSpan * 0.5 * S,
        rThorax: 0.25 * S,
        thoraxZ: 0.19 * bodyLength * S,
        thoraxY: 0.04 * S,
        abdomenPivotZ: -0.02 * bodyLength * S,
        abdomenLen: 0.62 * bodyLength * S,
        rAbdomen: 0.29 * S,
        headZ: 0.37 * bodyLength * S,
        headY: 0.02 * S,
        headLen: 0.26 * S,
        headW: 0.30 * S,
        headH: 0.27 * S,
        wingRootX: 0.16 * S,
        wingRootY: 0.21 * S,
        wingRootZ: 0.16 * bodyLength * S,
        legLen: 0.36 * S,
        hipH: 0.28 * S,
        hasPollenSaddle
    });

    const matFuzzMain = makeMat('mat_bee_fuzz_main', 'primary_surface', {
        color: pal.fuzzMain, roughness: 0.90, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
    });
    const matFuzzDark = makeMat('mat_bee_fuzz_dark', 'secondary_trim', {
        color: pal.fuzzDark, roughness: 0.88, metalness: 0.02, microKind: 'cloth', aoMode: 'warm'
    });
    const matFuzzCream = makeMat('mat_bee_fuzz_cream', 'organic_skin', {
        color: pal.fuzzCream, roughness: 0.86, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
    });
    const matChitin = makeMat('mat_bee_chitin', 'metal_hardware', {
        color: pal.chitin, roughness: 0.32, metalness: 0.28, microKind: 'hide_wrinkle'
    });
    const matBrass = makeMat('mat_bee_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56
    });
    const matLeather = makeMat('mat_bee_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matPollen = makeMat('mat_bee_pollen', 'cloth_accent', {
        color: pal.pollen, roughness: 0.82, metalness: 0.0, microKind: 'cork'
    });
    const matPetal = makeMat('mat_bee_petal', 'cloth_accent', {
        color: pal.petal, roughness: 0.58, metalness: 0.02
    });
    const matLeaf = makeMat('mat_bee_leaf', 'cloth_accent', {
        color: '#56A846', roughness: 0.64, metalness: 0.02
    });
    const matWingGlass = makeMat('mat_bee_wing_glass', 'glass_clear', {
        color: pal.wingGlass, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.44, side: THREE.DoubleSide, depthWrite: false
    });
    const matVialGlass = makeMat('mat_bee_vial_glass', 'glass_clear', {
        color: '#D8F6FF', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_bee_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPouchBadge = makeCanvasDecal('mat_bee_pouch_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#3E2718';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = '#FFCA28';
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3 - Math.PI / 6;
            const hx = cx + Math.cos(ang) * rad * 0.56;
            const hy = cy + Math.sin(ang) * rad * 0.56;
            if (i === 0) ctx.moveTo(hx, hy);
            else ctx.lineTo(hx, hy);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#5A341C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.65, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bee_fuzz_main) matByName.mat_bee_fuzz_main.color.set(p.fuzzMain);
        if (matByName.mat_bee_fuzz_dark) matByName.mat_bee_fuzz_dark.color.set(p.fuzzDark);
        if (matByName.mat_bee_fuzz_cream) matByName.mat_bee_fuzz_cream.color.set(p.fuzzCream);
        if (matByName.mat_bee_chitin) matByName.mat_bee_chitin.color.set(p.chitin);
        if (matByName.mat_bee_wing_glass) matByName.mat_bee_wing_glass.color.set(p.wingGlass);
        if (matByName.mat_bee_pollen) matByName.mat_bee_pollen.color.set(p.pollen);
        if (matByName.mat_bee_leather) matByName.mat_bee_leather.color.set(p.leather);
        if (matByName.mat_bee_petal) matByName.mat_bee_petal.color.set(p.petal);
        if (matByName.mat_bee_glow) {
            matByName.mat_bee_glow.color.set(g);
            setDayEmissive(matByName.mat_bee_glow, g, 0.35);
            setNightEmissive(matByName.mat_bee_glow, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-25, 25] }
    }));

    // 1. Plump Fuzzy Thorax (3D layered golden & velvety charcoal bands + fluff tufts)
    const thoraxFrontGeo = makeSmoothBlob(L.rThorax, { wSeg: 16, hSeg: 12, amp: 0.055, freq: 4.2, scaleX: 1.06, scaleY: 0.96, scaleZ: 0.84, seed: 11 });
    const thoraxFront = markNamedPart(makeMesh('bee_thorax_front', thoraxFrontGeo, matFuzzMain));
    thoraxFront.position.set(0, L.thoraxY, L.thoraxZ + 0.05 * S);
    bodyPivot.add(thoraxFront);

    const thoraxBandGeo = makeSmoothBlob(L.rThorax * 0.98, { wSeg: 16, hSeg: 12, amp: 0.052, freq: 4.5, scaleX: 1.08, scaleY: 0.98, scaleZ: 0.62, seed: 23 });
    const thoraxBand = markNamedPart(makeMesh('bee_thorax_band', thoraxBandGeo, matFuzzDark));
    thoraxBand.position.set(0, L.thoraxY + 0.006 * S, L.thoraxZ - 0.06 * S);
    bodyPivot.add(thoraxBand);

    const thoraxCollarGeo = makeSmoothBlob(L.rThorax * 0.86, { wSeg: 14, hSeg: 10, amp: 0.065, freq: 5.0, scaleX: 1.08, scaleY: 0.94, scaleZ: 0.42, seed: 31 });
    const thoraxCollar = makeMesh('bee_thorax_collar', thoraxCollarGeo, matFuzzMain);
    thoraxCollar.position.set(0, L.thoraxY + 0.02 * S, L.thoraxZ + 0.14 * S);
    bodyPivot.add(thoraxCollar);

    const petioleGeo = makeLatheProfile([[0, -0.05 * S], [0.11 * S, -0.04 * S], [0.095 * S, 0], [0.11 * S, 0.04 * S], [0, 0.05 * S]], 10);
    const petiole = makeMesh('bee_waist_petiole', petioleGeo, matChitin);
    petiole.rotation.x = Math.PI * 0.5;
    petiole.position.set(0, L.thoraxY - 0.02 * S, L.abdomenPivotZ + 0.03 * S);
    bodyPivot.add(petiole);

    // Sculpted fluff tufts along thorax crown & flanks for fuzzy silhouette
    const tuftSpecs = [
        [0, L.thoraxY + L.rThorax * 0.88, L.thoraxZ + 0.09 * S, 0.075 * S, matFuzzMain, 41],
        [0.12 * S, L.thoraxY + L.rThorax * 0.72, L.thoraxZ + 0.06 * S, 0.065 * S, matFuzzMain, 42],
        [-0.12 * S, L.thoraxY + L.rThorax * 0.72, L.thoraxZ + 0.06 * S, 0.065 * S, matFuzzMain, 43],
        [0, L.thoraxY + L.rThorax * 0.86, L.thoraxZ - 0.06 * S, 0.070 * S, matFuzzDark, 44],
        [0.18 * S, L.thoraxY + 0.04 * S, L.thoraxZ + 0.04 * S, 0.068 * S, matFuzzMain, 45],
        [-0.18 * S, L.thoraxY + 0.04 * S, L.thoraxZ + 0.04 * S, 0.068 * S, matFuzzMain, 46]
    ];
    for (const [idx, [tx, ty, tz, rTuft, tMat, tSeed]] of tuftSpecs.entries()) {
        const tGeo = makeSmoothBlob(rTuft, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 5.2, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05, seed: tSeed });
        const tuft = makeMesh(`bee_thorax_tuft_${idx + 1}`, tGeo, tMat);
        tuft.position.set(tx, ty, tz);
        tuft.rotation.set((rand() - 0.5) * 0.12, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.12);
        bodyPivot.add(tuft);
    }

    // 2. Plump Striped Fuzzy Abdomen (Articulated Pivot + 5 3D Overlapping Stripes + Stinger)
    const abdomenPivot = markNamedPart(makeBonePivot('abdomen_pivot', bodyPivot, [0, L.thoraxY - 0.02 * S, L.abdomenPivotZ], {
        role: 'abdomen_bob', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-22, 18], y: [-18, 18] }
    }));
    const abdomenOffset = makeOffsetGroup(abdomenPivot, 'abdomen_offset', { rot: [-0.16, 0, 0], pos: [0, 0, 0] });

    const stripeDefs = [
        { zFrac: -0.14, rMul: 0.78, zScale: 0.58, mat: matFuzzMain, seed: 101 },
        { zFrac: -0.32, rMul: 0.96, zScale: 0.60, mat: matFuzzDark, seed: 102 },
        { zFrac: -0.52, rMul: 1.00, zScale: 0.62, mat: matFuzzMain, seed: 103 },
        { zFrac: -0.72, rMul: 0.86, zScale: 0.58, mat: matFuzzDark, seed: 104 },
        { zFrac: -0.89, rMul: 0.62, zScale: 0.64, mat: matFuzzCream, seed: 105 }
    ];
    for (const [idx, st] of stripeDefs.entries()) {
        const sGeo = makeSmoothBlob(L.rAbdomen * st.rMul, {
            wSeg: 16, hSeg: 12, amp: 0.048, freq: 4.8, scaleX: 1.02, scaleY: 0.94, scaleZ: st.zScale, seed: st.seed
        });
        const seg = markNamedPart(makeMesh(`bee_abdomen_stripe_${idx + 1}`, sGeo, st.mat));
        seg.position.set(0, -0.02 * S * idx * 0.25, st.zFrac * L.abdomenLen);
        abdomenOffset.add(seg);
    }

    const tailTuftGeo = makeSmoothBlob(L.rAbdomen * 0.36, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 5.5, scaleX: 1.05, scaleY: 0.95, scaleZ: 0.90, seed: 109 });
    const tailTuft = makeMesh('bee_abdomen_tail_tuft', tailTuftGeo, matFuzzCream);
    tailTuft.position.set(0, -0.02 * S, -0.98 * L.abdomenLen);
    abdomenOffset.add(tailTuft);

    const stingerGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0.01 * S], [0.028 * S, 0.06 * S], [0.011 * S, 0.12 * S], [0, 0.15 * S]
    ], 10);
    const stinger = markNamedPart(makeMesh('bee_stinger', stingerGeo, matChitin));
    stinger.rotation.x = -Math.PI * 0.5;
    stinger.position.set(0, -0.03 * S, -0.96 * L.abdomenLen);
    abdomenOffset.add(stinger);

    // 3. Cute Chitin & Fuzzy Head + Compound Eyes + Mandibles + Articulated Antennae
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, L.headY, L.headZ], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-35, 35], z: [-18, 18] }
    }));
    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.headW,
        craniumH: L.headH,
        snoutW: L.headW * 0.64,
        snoutH: L.headH * 0.54,
        snoutDrop: 0.035 * S
    };
    const headMesh = markNamedPart(makeMesh('bee_head', makeCreatureHeadLoft(headSpec), matFuzzDark));
    headPivot.add(headMesh);
    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matFuzzDark, trim: matChitin, primary: matFuzzMain
    }, { archetypeRole: 'arthropod_insect', irisColor: glowHex });

    // Fuzzy forehead crest & fluffy cream cheek ruffs
    const browPt = evalCreatureHeadPoint(headSpec, 0.42, 0, -0.012 * S);
    const headTuftGeo = makeSmoothBlob(0.088 * S, { wSeg: 12, hSeg: 9, amp: 0.13, freq: 5.0, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.95, seed: 61 });
    const headTuft = makeMesh('bee_head_fuzz_crest', headTuftGeo, matFuzzMain);
    headTuft.position.set(browPt[0], browPt[1] + 0.02 * S, browPt[2]);
    headPivot.add(headTuft);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.56, sgn * 108, -0.01 * S);
        const cheekGeo = makeSmoothBlob(0.062 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 4.8, scaleX: 0.85, scaleY: 1.05, scaleZ: 0.95, seed: sgn > 0 ? 63 : 64 });
        const cheek = makeMesh(`bee_cheek_ruff_${side}`, cheekGeo, matFuzzCream);
        cheek.position.set(cheekPt[0], cheekPt[1] - 0.02 * S, cheekPt[2]);
        headPivot.add(cheek);

        const antRoot = evalCreatureHeadPoint(headSpec, 0.62, sgn * 28, -0.014 * S);
        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, headPivot, antRoot, {
            role: 'antenna_sway', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-20, 20], z: [-20, 20] }
        }));
        const antGeo = makeTaperedTube([
            [0, 0, -0.01 * S],
            [sgn * 0.055 * S, 0.11 * S, 0.09 * S],
            [sgn * 0.12 * S, 0.16 * S, 0.18 * S],
            [sgn * 0.15 * S, 0.11 * S, 0.25 * S]
        ], [0.016 * S, 0.013 * S, 0.012 * S, 0.018 * S], 10, 6);
        antPivot.add(makeMesh(`bee_antenna_${side}`, antGeo, matChitin));
    }

    // Macro Asymmetric Focal Accent: Cute tilted meadow blossom + leaf tucked behind left antenna (+X)
    const flowerAnchor = evalCreatureHeadPoint(headSpec, 0.36, 42, -0.008 * S);
    const flowerGroup = new THREE.Group();
    flowerGroup.name = 'bee_asymmetric_clover_charm';
    flowerGroup.position.set(flowerAnchor[0], flowerAnchor[1] + 0.015 * S, flowerAnchor[2]);
    flowerGroup.rotation.set(-0.22, 0.35, -0.45);
    headPivot.add(flowerGroup);

    const leafGeo = makeLoftSurface([[0, 0, 0], [0.065 * S, 0.01 * S, -0.03 * S], [0.115 * S, 0.005 * S, -0.05 * S]], [
        { t: 0, profile: 'airfoil', thickness: 0.008 * S, chord: 0.025 * S },
        { t: 0.55, profile: 'airfoil', thickness: 0.010 * S, chord: 0.055 * S },
        { t: 1, profile: 'airfoil', thickness: 0.004 * S, chord: 0.012 * S }
    ], { tubularSeg: 6, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
    flowerGroup.add(makeMesh('bee_charm_leaf', leafGeo, matLeaf));

    const blossomCenter = makeMesh('bee_charm_center', makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.06, seed: 71 }), matPollen);
    blossomCenter.position.set(0.02 * S, 0.028 * S, 0.015 * S);
    flowerGroup.add(blossomCenter);
    for (let i = 0; i < 5; i++) {
        const ang = (i * Math.PI * 2) / 5;
        const pGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.35, scaleY: 0.55, scaleZ: 0.95, seed: 72 + i });
        const petal = makeMesh(`bee_charm_petal_${i + 1}`, pGeo, matPetal);
        petal.position.set(0.02 * S + Math.cos(ang) * 0.032 * S, 0.025 * S, 0.015 * S + Math.sin(ang) * 0.032 * S);
        petal.rotation.y = -ang;
        flowerGroup.add(petal);
    }

    // 4. Translucent Veined Airfoil Forewings & Hindwings (+X = Left, -X = Right)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPivot = markNamedPart(makeBonePivot(`wing_${side}_pivot`, bodyPivot, [sgn * L.wingRootX, L.wingRootY, L.wingRootZ], {
            role: 'wing_flap', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-20, 20], y: [-35, 35], z: sgn > 0 ? [-45, 55] : [-55, 45] }
        }));
        const wingOffset = makeOffsetGroup(wingPivot, `wing_${side}_offset`, {
            rot: [0.14, sgn * -0.32, sgn * 0.24], pos: [0, 0, 0]
        });

        const foreLen = L.halfWing - L.wingRootX;
        const foreChord = Math.min(0.32 * S, foreLen * 0.44);
        const foreGeo = makeLoftSurface([
            [-sgn * 0.02 * S, 0, 0],
            [sgn * foreLen * 0.35, 0.025 * S, -0.02 * S],
            [sgn * foreLen * 0.76, 0.018 * S, -0.06 * S],
            [sgn * foreLen, -0.006 * S, -0.10 * S]
        ], [
            { t: 0, profile: 'airfoil', thickness: 0.014 * S, chord: foreChord * 0.38 },
            { t: 0.38, profile: 'airfoil', thickness: 0.012 * S, chord: foreChord * 0.96 },
            { t: 0.78, profile: 'airfoil', thickness: 0.009 * S, chord: foreChord * 1.00 },
            { t: 1.0, profile: 'airfoil', thickness: 0.005 * S, chord: foreChord * 0.28 }
        ], { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        const foreMesh = markNamedPart(makeMesh(`bee_forewing_${side}`, foreGeo, matWingGlass, false));
        foreMesh.receiveShadow = false;
        wingOffset.add(foreMesh);

        // Chitin wing root collar + costal leading-edge vein + 2 branching veins
        const rootSocket = makeMesh(`bee_wing_root_${side}`, makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.2, scaleY: 0.8, scaleZ: 1.1, seed: sgn > 0 ? 81 : 82 }), matChitin);
        wingOffset.add(rootSocket);

        const costaGeo = makeTaperedTube([
            [0, 0.004 * S, 0.02 * S],
            [sgn * foreLen * 0.36, 0.028 * S, foreChord * 0.32],
            [sgn * foreLen * 0.78, 0.022 * S, foreChord * 0.28],
            [sgn * foreLen * 0.96, 0.0, foreChord * 0.04]
        ], [0.014 * S, 0.011 * S, 0.008 * S, 0.004 * S], 10, 6);
        wingOffset.add(makeMesh(`bee_wing_costa_${side}`, costaGeo, matChitin));

        const veinMidGeo = makeTaperedTube([
            [sgn * foreLen * 0.08, 0.008 * S, 0],
            [sgn * foreLen * 0.45, 0.024 * S, -foreChord * 0.06],
            [sgn * foreLen * 0.84, 0.012 * S, -foreChord * 0.14]
        ], [0.009 * S, 0.006 * S, 0.004 * S], 8, 5);
        wingOffset.add(makeMesh(`bee_wing_vein_mid_${side}`, veinMidGeo, matChitin));

        const veinRearGeo = makeTaperedTube([
            [sgn * foreLen * 0.10, 0.006 * S, -0.02 * S],
            [sgn * foreLen * 0.42, 0.018 * S, -foreChord * 0.28],
            [sgn * foreLen * 0.68, 0.010 * S, -foreChord * 0.40]
        ], [0.008 * S, 0.005 * S, 0.0035 * S], 8, 5);
        wingOffset.add(makeMesh(`bee_wing_vein_rear_${side}`, veinRearGeo, matChitin));

        // Localized bioluminescent wing-node shimmer gem
        const wingNode = makeMesh(`bee_wing_glow_node_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), matGlow, false);
        wingNode.position.set(sgn * foreLen * 0.32, 0.032 * S, foreChord * 0.24);
        wingOffset.add(wingNode);

        // Smaller Hindwing tucked slightly aft & below forewing
        const hindPivot = mountPivotAtLocal(`wing_hind_${side}_pivot`, bodyPivot, [sgn * (L.wingRootX - 0.02 * S), L.wingRootY - 0.035 * S, L.wingRootZ - 0.11 * S], {
            role: 'wing_flap', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-30, 30], z: sgn > 0 ? [-40, 48] : [-48, 40] }
        });
        const hindOffset = makeOffsetGroup(hindPivot, `wing_hind_${side}_offset`, {
            rot: [0.08, sgn * -0.58, sgn * 0.12], pos: [0, 0, 0]
        });
        const hindLen = foreLen * 0.64;
        const hindChord = foreChord * 0.74;
        const hindGeo = makeLoftSurface([
            [-sgn * 0.015 * S, 0, 0],
            [sgn * hindLen * 0.45, 0.012 * S, -0.02 * S],
            [sgn * hindLen, -0.004 * S, -0.05 * S]
        ], [
            { t: 0, profile: 'airfoil', thickness: 0.010 * S, chord: hindChord * 0.38 },
            { t: 0.55, profile: 'airfoil', thickness: 0.008 * S, chord: hindChord * 0.95 },
            { t: 1.0, profile: 'airfoil', thickness: 0.004 * S, chord: hindChord * 0.26 }
        ], { tubularSeg: 8, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        const hindMesh = makeMesh(`bee_hindwing_${side}`, hindGeo, matWingGlass, false);
        hindMesh.receiveShadow = false;
        hindOffset.add(hindMesh);

        const hindCostaGeo = makeTaperedTube([
            [0, 0.002 * S, 0.01 * S],
            [sgn * hindLen * 0.50, 0.014 * S, hindChord * 0.24],
            [sgn * hindLen * 0.94, 0.0, hindChord * 0.02]
        ], [0.010 * S, 0.007 * S, 0.0035 * S], 8, 5);
        hindOffset.add(makeMesh(`bee_hindwing_costa_${side}`, hindCostaGeo, matChitin));

        addCollider({
            name: `col_bee_wing_${side}`,
            type: 'box',
            parentNode: wingOffset,
            center: [sgn * foreLen * 0.5, 0.015 * S, -0.05 * S],
            halfExtents: [foreLen * 0.5, 0.03 * S, foreChord * 0.52],
            layer: 'creature'
        });
    }

    // 5. Six Articulated Insect Legs (leg_l1..3_pivot & leg_r1..3_pivot) + Hind Pollen Baskets
    const legConfigs = [
        { idx: 1, zOff: 0.14 * S, yOff: -0.17 * S, xOff: 0.14 * S, yaw: 0.42, pitch: 0.22, lenMul: 0.88 },
        { idx: 2, zOff: 0.01 * S, yOff: -0.18 * S, xOff: 0.17 * S, yaw: -0.05, pitch: 0.08, lenMul: 0.98 },
        { idx: 3, zOff: -0.12 * S, yOff: -0.17 * S, xOff: 0.16 * S, yaw: -0.48, pitch: -0.18, lenMul: 1.12 }
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const cfg of legConfigs) {
            const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}${cfg.idx}_pivot`, bodyPivot, [
                sgn * cfg.xOff, L.thoraxY + cfg.yOff, L.thoraxZ + cfg.zOff
            ], {
                role: 'insect_leg', order: 'XYZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-35, 35], y: [-25, 25], z: [-30, 30] }
            }));
            const legOffset = makeOffsetGroup(legPivot, `leg_${side}${cfg.idx}_offset`, {
                rot: [cfg.pitch, sgn * cfg.yaw, 0], pos: [0, 0, 0]
            });

            const segL = L.legLen * cfg.lenMul;
            const legGeo = makeTaperedTube([
                [0, 0.02 * S, 0],
                [sgn * segL * 0.30, -segL * 0.28, 0.02 * S],
                [sgn * segL * 0.22, -segL * 0.68, -0.04 * S],
                [sgn * segL * 0.08, -segL * 0.94, -0.02 * S]
            ], [0.032 * S, 0.028 * S, 0.024 * S, 0.015 * S], 10, 6);
            legOffset.add(makeMesh(`bee_leg_${side}${cfg.idx}`, legGeo, matChitin));

            // Fuzzy tibia cuff on each leg
            const cuffGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 0.95, scaleY: 1.35, scaleZ: 0.95, seed: 120 + cfg.idx * 2 + (sgn > 0 ? 1 : 0) });
            const cuff = makeMesh(`bee_leg_fuzz_${side}${cfg.idx}`, cuffGeo, cfg.idx === 3 ? matFuzzMain : matFuzzDark);
            cuff.position.set(sgn * segL * 0.26, -segL * 0.44, -0.01 * S);
            legOffset.add(cuff);

            // Hind leg chunky golden pollen baskets (corbiculae) when hasPollenSaddle is enabled
            if (hasPollenSaddle && cfg.idx === 3) {
                const pollenGeo = makeSmoothBlob(0.082 * S, { wSeg: 12, hSeg: 10, amp: 0.14, freq: 6.2, scaleX: 0.92, scaleY: 1.18, scaleZ: 1.04, seed: sgn > 0 ? 151 : 152 });
                const pollenBasket = markNamedPart(makeMesh(`bee_pollen_basket_${side}`, pollenGeo, matPollen));
                pollenBasket.position.set(sgn * (segL * 0.28 + 0.03 * S), -segL * 0.56, -0.03 * S);
                legOffset.add(pollenBasket);

                const nugget = makeMesh(`bee_pollen_nugget_${side}`, makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, amp: 0.15, seed: sgn > 0 ? 153 : 154 }), matPollen);
                nugget.position.set(sgn * (segL * 0.28 + 0.06 * S), -segL * 0.46, 0.01 * S);
                legOffset.add(nugget);
            }
        }
    }

    // 6. Optional Cozy Pollen Harness, Glowing Nectar Flask (+X) & Stitched Pouch (-X)
    if (hasPollenSaddle) {
        const strapPts = [];
        const rStrapX = L.rThorax * 1.07;
        const rStrapY = L.rThorax * 0.97;
        for (let i = 0; i <= 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            strapPts.push([Math.cos(ang) * rStrapX, L.thoraxY + Math.sin(ang) * rStrapY, L.thoraxZ - 0.05 * S]);
        }
        const harnessGeo = makeTaperedTube(strapPts, 0.022 * S, 20, 6, { profile: 'strap', closed: true, aspect: 0.45 });
        bodyPivot.add(markNamedPart(makeMesh('bee_harness_strap', harnessGeo, matLeather)));

        const buckleGeo = makeRoundedBox(0.075 * S, 0.026 * S, 0.068 * S, 0.008 * S, 2);
        const buckle = makeMesh('bee_harness_buckle', buckleGeo, matBrass);
        buckle.position.set(0, L.thoraxY + rStrapY + 0.004 * S, L.thoraxZ - 0.05 * S);
        bodyPivot.add(buckle);

        // Left flank (+X): Glowing Nectar Glass Vial
        const vialGroup = new THREE.Group();
        vialGroup.name = 'bee_nectar_vial_l';
        vialGroup.position.set(rStrapX + 0.048 * S, L.thoraxY - 0.02 * S, L.thoraxZ - 0.05 * S);
        vialGroup.rotation.set(0.24, 0, -0.22);
        bodyPivot.add(vialGroup);

        const vialGlassGeo = makeLatheProfile([
            [0, -0.075 * S], [0.056 * S, -0.068 * S], [0.064 * S, -0.02 * S],
            [0.052 * S, 0.04 * S], [0.030 * S, 0.065 * S], [0.036 * S, 0.088 * S], [0, 0.090 * S]
        ], 12);
        vialGroup.add(markNamedPart(makeMesh('bee_vial_glass', vialGlassGeo, matVialGlass, false)));

        const nectarCoreGeo = makeLatheProfile([
            [0, -0.066 * S], [0.048 * S, -0.060 * S], [0.055 * S, -0.018 * S], [0.044 * S, 0.028 * S], [0, 0.030 * S]
        ], 10);
        vialGroup.add(makeMesh('bee_vial_nectar_core', nectarCoreGeo, matGlow, false));

        const corkGeo = makeLatheProfile([[0, 0.082 * S], [0.028 * S, 0.082 * S], [0.032 * S, 0.112 * S], [0, 0.114 * S]], 10);
        vialGroup.add(makeMesh('bee_vial_cap', corkGeo, matBrass));

        // Right flank (-X): Stitched Honeycomb Satchel Pouch with Circular Badge Decal
        const pouchGeo = makeRoundedBox(0.085 * S, 0.145 * S, 0.155 * S, 0.026 * S, 2);
        const pouch = markNamedPart(makeMesh('bee_nectar_pouch_r', pouchGeo, matLeather));
        pouch.position.set(-(rStrapX + 0.038 * S), L.thoraxY - 0.02 * S, L.thoraxZ - 0.05 * S);
        pouch.rotation.set(0.08, 0, 0.16);
        bodyPivot.add(pouch);

        mountSurfaceDecal('bee_pouch_emblem', pouch, matPouchBadge, [0.095 * S, 0.095 * S], {
            face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: bodyPivot
        });
    }

    // 7. Standard Sockets & Physics Colliders
    addSocket('head_top', headPivot, [0, L.headH * 0.56, L.headLen * 0.18], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('familiar_perch', bodyPivot, [0, L.thoraxY + L.rThorax * 0.96, L.thoraxZ - 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });

    addAutoCollider([thoraxFront, thoraxBand, abdomenPivot, headPivot], {
        name: 'col_bee_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature'
    });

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
            hipHeight: Number(L.hipH.toFixed(4)),
            stridePhaseCount: 3
        }
    });
}