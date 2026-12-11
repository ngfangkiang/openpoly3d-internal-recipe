// Asset: wasp | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (aquatic_flyer) | Rig: aquatic_flyer | Pivot: center
// Features: Segmented striped gaster, twin translucent veined wings, compound eyes, 6 articulated legs & retractable stinger

export const meta = {
    id: 'wasp',
    name: 'Giant Yellowjacket Wasp',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_insect', 'stinger_attack', 'hover_scout'],
    sceneTags: ['wasp', 'hornet', 'insect', 'flyer', 'insects_micro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'yellowjacket', options: ['yellowjacket', 'asian_hornet', 'emerald_jewel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.48, min: 1.15, max: 1.85, step: 0.10 },
        abdomenLength: { type: 'number', group: 'proportion', default: 0.68, min: 0.54, max: 0.84, step: 0.06 },
        hasPollenBaskets: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Yellowjacket Scout', values: { colorway: 'yellowjacket', accentColor: '', wingSpan: 1.48, abdomenLength: 0.68, hasPollenBaskets: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Darting Worker', values: { colorway: 'yellowjacket', accentColor: '', wingSpan: 1.15, abdomenLength: 0.54, hasPollenBaskets: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Giant Asian Hornet', values: { colorway: 'asian_hornet', accentColor: '', wingSpan: 1.85, abdomenLength: 0.84, hasPollenBaskets: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Jewel Wasp', values: { colorway: 'emerald_jewel', accentColor: '#00E5FF', wingSpan: 1.58, abdomenLength: 0.72, hasPollenBaskets: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Hunter Hornet', values: { colorway: 'asian_hornet', accentColor: '#FF9E2C', wingSpan: 1.65, abdomenLength: 0.78, hasPollenBaskets: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hornet_queen', 'honeybee_worker', 'wasp_paper_nest', 'dragonfly_scout'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        makeLoftSurface, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeSmoothBlob, makeRoundedBox, makeFaceted, buildMechanicalLeg,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['yellowjacket', 'asian_hornet', 'emerald_jewel'], 'yellowjacket');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 1.15, 1.85, 1.48);
    const abdomenLength = clamp(options.abdomenLength, 0.54, 0.84, 0.68);
    const hasPollenBaskets = options.hasPollenBaskets !== undefined ? Boolean(options.hasPollenBaskets) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, abdomenLength, hasPollenBaskets, nightMode, scale: S });

    const PALETTES = {
        yellowjacket: { chitin: '#23262E', stripe: '#F2B705', trim: '#5A3A22', pollen: '#E8A838', wing: '#DCEEFB', glow: '#FF9E2C' },
        asian_hornet: { chitin: '#241B18', stripe: '#E86A17', trim: '#6B3418', pollen: '#F0B642', wing: '#F5DFC0', glow: '#FF5E1A' },
        emerald_jewel: { chitin: '#163B36', stripe: '#22B59B', trim: '#254C5A', pollen: '#64E6B8', wing: '#C8F4FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.yellowjacket;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        thoraxLen: 0.44 * S,
        thoraxHalfL: 0.22 * S,
        thoraxRx: 0.16 * S,
        thoraxRy: 0.17 * S,
        thoraxZ: 0.14 * S,
        headLen: 0.25 * S,
        headW: 0.24 * S,
        headH: 0.22 * S,
        wingSpan: wingSpan * S,
        wingHalfSpan: wingSpan * 0.5 * S,
        foreWingChord: 0.18 * S,
        hindWingSpan: wingSpan * 0.34 * S,
        hindWingChord: 0.11 * S,
        abdomenLen: abdomenLength * S,
        abdomenRx: 0.175 * S,
        abdomenRy: 0.185 * S,
        petioleLen: 0.10 * S,
        stingerLen: 0.16 * S,
        femurLen: 0.18 * S,
        tibiaLen: 0.22 * S,
        hasPollenBaskets
    });

    const matChitin = makeMat('mat_wasp_chitin', 'organic_skin', { color: pal.chitin, roughness: 0.34, metalness: 0.12, microKind: 'hide_wrinkle' });
    const matStripe = makeMat('mat_wasp_stripe', 'primary_surface', { color: pal.stripe, roughness: 0.42, metalness: 0.06 });
    const matTrim = makeMat('mat_wasp_trim', 'secondary_trim', { color: pal.trim, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matPollen = makeMat('mat_wasp_pollen', 'cloth_accent', { color: pal.pollen, roughness: 0.88, metalness: 0.02 });
    const matMetal = makeMat('mat_wasp_metal', 'metal_hardware', { color: '#3A414A', roughness: 0.26, metalness: 0.54 });
    const matWing = makeMat('mat_wasp_wing', 'glass_clear', {
        color: pal.wing, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_wasp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.yellowjacket;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wasp_chitin) matByName.mat_wasp_chitin.color.set(p.chitin);
        if (matByName.mat_wasp_stripe) matByName.mat_wasp_stripe.color.set(p.stripe);
        if (matByName.mat_wasp_trim) matByName.mat_wasp_trim.color.set(p.trim);
        if (matByName.mat_wasp_pollen) matByName.mat_wasp_pollen.color.set(p.pollen);
        if (matByName.mat_wasp_wing) matByName.mat_wasp_wing.color.set(p.wing);
        if (matByName.mat_wasp_glow) {
            matByName.mat_wasp_glow.color.set(g);
            setDayEmissive(matByName.mat_wasp_glow, g, 0.35);
            setNightEmissive(matByName.mat_wasp_glow, g, 1.65);
        }
    });

    // 1. Root & Thorax (Mesosoma)
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-25, 25] }
    }));

    const thoraxGroup = makeOffsetGroup(bodyPivot, 'thorax_offset', { rot: [-0.08, 0, 0], pos: [0, 0.03 * S, L.thoraxZ] });
    const thoraxSpec = createCreatureTorsoSpec(L.thoraxLen, L.thoraxRx, L.thoraxRy, 0.86, 0.72, 0.035 * S, { dorsalRidge: 0.08, sternalKeel: 0.12 });
    thoraxGroup.add(markNamedPart(makeMesh('wasp_thorax', thoraxSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 14 }), matChitin)));

    const sMid = thoraxSpec.evalAtZ(0.02 * S);
    const pronotumGeo = makeCurvedPatch(sMid.rx * 1.65, L.thoraxLen * 0.34, 0.014 * S, 1 / (sMid.rx * 1.05), 0.8, { oval: 0.78 });
    const pronotum = makeMesh('wasp_pronotum_collar', pronotumGeo, matStripe);
    pronotum.rotation.x = -Math.PI * 0.44;
    pronotum.position.set(0, sMid.topY - 0.012 * S, L.thoraxHalfL * 0.46);
    thoraxGroup.add(pronotum);

    const scutellum = makeMesh('wasp_scutellum_shield', makeRoundedBox(L.thoraxRx * 1.06, 0.042 * S, 0.11 * S, 0.016 * S, { smoothness: 2.3 }), matStripe);
    scutellum.position.set(0, sMid.topY - 0.008 * S, -L.thoraxHalfL * 0.28);
    scutellum.rotation.x = 0.22;
    thoraxGroup.add(scutellum);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const flankStripe = makeMesh(`wasp_thorax_stripe_${side}`, makeRoundedBox(0.028 * S, 0.068 * S, 0.15 * S, 0.012 * S, { smoothness: 2.2 }), matStripe);
        flankStripe.position.set(sgn * (L.thoraxRx * 0.86), 0.01 * S, 0.02 * S);
        flankStripe.rotation.z = -sgn * 0.25;
        thoraxGroup.add(flankStripe);

        const tegula = makeMesh(`wasp_tegula_${side}`, makeSmoothBlob(0.034 * S, { scaleX: 0.9, scaleY: 0.75, scaleZ: 1.35, amp: 0.04, seed: sgn > 0 ? 11 : 17 }), matStripe);
        tegula.position.set(sgn * (L.thoraxRx * 0.74), L.thoraxRy * 0.72, 0.03 * S);
        thoraxGroup.add(tegula);
    }

    if (L.hasPollenBaskets) {
        const crestGeo = makeTaperedTube([[0, sMid.topY - 0.01 * S, 0.06 * S], [0, sMid.topY + 0.045 * S, -0.02 * S], [0, sMid.topY + 0.022 * S, -0.14 * S]], [0.018 * S, 0.024 * S, 0.012 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
        thoraxGroup.add(makeMesh('wasp_dorsal_crest', crestGeo, matTrim));

        // Hero asymmetric accent: right-flank nectar scout capsule & strap
        const vial = makeMesh('wasp_nectar_vial_r', makeLatheProfile([[0, -0.055 * S], [0.028 * S, -0.045 * S], [0.032 * S, 0.038 * S], [0.018 * S, 0.055 * S], [0, 0.055 * S]], 10), matGlow, false);
        vial.position.set(-L.thoraxRx * 0.96, -0.02 * S, -0.05 * S);
        vial.rotation.set(0.32, 0, -0.42);
        thoraxGroup.add(vial);

        const vialCap = makeMesh('wasp_nectar_cap_r', makeRoundedBox(0.044 * S, 0.024 * S, 0.044 * S, 0.008 * S), matMetal);
        vialCap.position.set(-L.thoraxRx * 0.96 + 0.018 * S, 0.024 * S, -0.035 * S);
        vialCap.rotation.set(0.32, 0, -0.42);
        thoraxGroup.add(vialCap);
    }

    // 2. Articulated Head, Compound Eyes, Mandibles & Antennae
    const neckBridge = makeMesh('wasp_neck_bridge', makeTaperedTube([[0, 0.02 * S, L.thoraxHalfL - 0.03 * S], [0, 0.01 * S, L.thoraxHalfL + 0.06 * S]], [0.062 * S, 0.054 * S], 6, 8), matTrim);
    thoraxGroup.add(neckBridge);

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.02 * S, L.thoraxZ + L.thoraxHalfL + 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-40, 40], z: [-20, 20] }
    }));
    const headOffset = makeOffsetGroup(headPivot, 'head_offset', { rot: [0.22, 0, 0] });
    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.headW,
        craniumH: L.headH,
        snoutW: L.headW * 0.46,
        snoutH: L.headH * 0.42,
        snoutDrop: 0.045 * S
    };
    const headMesh = markNamedPart(makeMesh('wasp_head', makeCreatureHeadLoft(headSpec), matChitin));
    headOffset.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headOffset, { skin: matChitin, trim: matStripe, horn: matMetal }, {
        archetypeRole: 'arthropod_insect',
        irisColor: glowHex
    });

    const faceMask = makeMesh('wasp_clypeus_mask', makeRoundedBox(L.headW * 0.56, L.headH * 0.48, 0.055 * S, 0.018 * S, { smoothness: 2.3 }), matStripe);
    faceMask.position.set(0, -0.025 * S, L.headLen * 0.62);
    faceMask.rotation.x = 0.28;
    headOffset.add(faceMask);

    for (let i = 0; i < 3; i++) {
        const ang = (i - 1) * 0.45;
        const ocellus = makeMesh(`wasp_ocellus_${i + 1}`, makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), matGlow, false);
        ocellus.position.set(Math.sin(ang) * 0.036 * S, L.headH * 0.42, L.headLen * (0.28 + (i === 1 ? 0.08 : 0)));
        headOffset.add(ocellus);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, headPivot, [sgn * 0.042 * S, 0.055 * S, L.headLen * 0.56], {
            role: 'antenna_twitch', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-25, 25] }
        }));
        const antOffset = makeOffsetGroup(antPivot, `antenna_${side}_offset`, { rot: [sgn > 0 ? -0.06 : -0.18, sgn * 0.14, 0] });
        const scape = makeMesh(`wasp_antenna_scape_${side}`, makeTaperedTube([[0, 0, -0.015 * S], [sgn * 0.055 * S, 0.065 * S, 0.085 * S]], [0.014 * S, 0.011 * S], 6, 6), matStripe);
        antOffset.add(scape);
        const flagellum = makeMesh(`wasp_antenna_flagellum_${side}`, makeTaperedTube([
            [sgn * 0.052 * S, 0.062 * S, 0.080 * S],
            [sgn * 0.115 * S, 0.085 * S, 0.165 * S],
            [sgn * 0.165 * S, 0.048 * S, 0.245 * S],
            [sgn * 0.195 * S, -0.005 * S, 0.295 * S]
        ], [0.011 * S, 0.009 * S, 0.007 * S, 0.004 * S], 10, 6), matChitin);
        antOffset.add(flagellum);
    }

    // 3. Articulated Forewings & Hindwings (+X = Left, -X = Right under body_pivot)
    const wingNodes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, bodyPivot, [sgn * (L.thoraxRx * 0.72), L.thoraxRy * 0.78, L.thoraxZ + 0.04 * S], {
            role: 'wing_flap', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-35, 35], z: sgn > 0 ? [-45, 55] : [-55, 45] }
        }));
        wingNodes[side] = wingPivot;
        const wingOffset = makeOffsetGroup(wingPivot, `wing_${side}_offset`, { rot: [0.14, -sgn * 0.36, sgn * 0.28] });

        const forePath = [
            [0, 0, 0],
            [sgn * L.wingHalfSpan * 0.32, 0.022 * S, -0.025 * S],
            [sgn * L.wingHalfSpan * 0.72, 0.028 * S, -0.055 * S],
            [sgn * L.wingHalfSpan, 0.008 * S, -0.095 * S]
        ];
        const foreGeo = makeLoftSurface(forePath, [
            { t: 0.0, profile: 'airfoil', thickness: 0.014 * S, chord: L.foreWingChord * 0.36 },
            { t: 0.32, profile: 'airfoil', thickness: 0.011 * S, chord: L.foreWingChord * 0.92 },
            { t: 0.74, profile: 'airfoil', thickness: 0.009 * S, chord: L.foreWingChord * 1.05 },
            { t: 1.0, profile: 'airfoil', thickness: 0.006 * S, chord: L.foreWingChord * 0.28 }
        ], { tubularSeg: 12, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        const foreMesh = markNamedPart(makeMesh(`wasp_forewing_${side}`, foreGeo, matWing, false));
        wingOffset.add(foreMesh);

        const costalSpar = makeMesh(`wasp_wing_spar_${side}`, makeTaperedTube([
            [-sgn * 0.015 * S, 0.004 * S, 0.024 * S],
            [sgn * L.wingHalfSpan * 0.34, 0.026 * S, 0.052 * S],
            [sgn * L.wingHalfSpan * 0.74, 0.032 * S, 0.032 * S],
            [sgn * L.wingHalfSpan * 0.98, 0.011 * S, -0.072 * S]
        ], [0.011 * S, 0.009 * S, 0.007 * S, 0.004 * S], 10, 6), matTrim);
        wingOffset.add(costalSpar);

        const midVein = makeMesh(`wasp_wing_vein_${side}`, makeTaperedTube([
            [sgn * L.wingHalfSpan * 0.20, 0.018 * S, 0.022 * S],
            [sgn * L.wingHalfSpan * 0.56, 0.026 * S, -0.048 * S],
            [sgn * L.wingHalfSpan * 0.86, 0.016 * S, -0.118 * S]
        ], [0.006 * S, 0.005 * S, 0.0035 * S], 8, 5), matChitin);
        wingOffset.add(midVein);

        // Smaller secondary hindwing coupled to wingOffset
        const hindPath = [
            [0, -0.006 * S, -0.04 * S],
            [sgn * L.hindWingSpan * 0.45, 0.002 * S, -0.10 * S],
            [sgn * L.hindWingSpan, -0.012 * S, -0.17 * S]
        ];
        const hindGeo = makeLoftSurface(hindPath, [
            { t: 0.0, profile: 'airfoil', thickness: 0.010 * S, chord: L.hindWingChord * 0.35 },
            { t: 0.50, profile: 'airfoil', thickness: 0.008 * S, chord: L.hindWingChord * 0.95 },
            { t: 1.0, profile: 'airfoil', thickness: 0.005 * S, chord: L.hindWingChord * 0.25 }
        ], { tubularSeg: 8, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        wingOffset.add(makeMesh(`wasp_hindwing_${side}`, hindGeo, matWing, false));
    }

    // 4. Narrow Wasp Petiole, Segmented Striped Abdomen (Gaster) & Stinger
    const petioleZ = L.thoraxZ - L.thoraxHalfL;
    const petioleMesh = makeMesh('wasp_petiole', makeTaperedTube([
        [0, 0.015 * S, petioleZ + 0.03 * S],
        [0, -0.005 * S, petioleZ - L.petioleLen * 0.5],
        [0, -0.022 * S, petioleZ - L.petioleLen - 0.02 * S]
    ], [0.044 * S, 0.024 * S, 0.040 * S], 8, 8), matChitin);
    bodyPivot.add(petioleMesh);

    const tailPivot = markNamedPart(mountPivotAtLocal('tail_pivot', bodyPivot, [0, -0.022 * S, petioleZ - L.petioleLen], {
        role: 'abdomen_flex', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-30, 45], y: [-25, 25] }
    }));
    const abdomenOffset = makeOffsetGroup(tailPivot, 'abdomen_offset', { rot: [0.34, 0, 0] });

    const segSpecs = [
        { y0: 0.00, y1: 0.22, rA: 0.042, rPeak: 0.148, rB: 0.158, mat: matChitin },
        { y0: 0.18, y1: 0.40, rA: 0.154, rPeak: 0.176, rB: 0.168, mat: matStripe },
        { y0: 0.36, y1: 0.58, rA: 0.164, rPeak: 0.172, rB: 0.152, mat: matChitin },
        { y0: 0.54, y1: 0.76, rA: 0.148, rPeak: 0.146, rB: 0.112, mat: matStripe },
        { y0: 0.72, y1: 0.92, rA: 0.108, rPeak: 0.092, rB: 0.048, mat: matChitin },
        { y0: 0.88, y1: 1.00, rA: 0.046, rPeak: 0.038, rB: 0.016, mat: matStripe }
    ];
    for (let i = 0; i < segSpecs.length; i++) {
        const sg = segSpecs[i];
        const y0 = sg.y0 * L.abdomenLen;
        const yMid = ((sg.y0 + sg.y1) * 0.5) * L.abdomenLen;
        const y1 = sg.y1 * L.abdomenLen;
        const stepOut = (i % 2 === 1 ? 0.007 : 0.0) * S;
        const latheGeo = makeLatheProfile([
            [0, y0],
            [(sg.rA * S) + stepOut, y0 + 0.01 * S],
            [(sg.rPeak * S) + stepOut, yMid],
            [(sg.rB * S) + stepOut, y1 - 0.01 * S],
            [0, y1]
        ], 14, [0.95, 1.0, 1.04]);
        const segMesh = makeMesh(`wasp_abdomen_seg_${i + 1}`, latheGeo, sg.mat);
        segMesh.rotation.x = -Math.PI * 0.5;
        abdomenOffset.add(segMesh);
    }

    // Subtle localized dorsal bioluminescent markings on posterior tergites
    for (let i = 0; i < 2; i++) {
        const zMark = -(0.46 + i * 0.22) * L.abdomenLen;
        const yMark = (i === 0 ? 0.166 : 0.132) * S;
        const chev = makeMesh(`wasp_dorsal_mark_${i + 1}`, makeRoundedBox((0.082 - i * 0.018) * S, 0.016 * S, 0.038 * S, 0.006 * S), matGlow, false);
        chev.position.set(0, yMark, zMark);
        chev.rotation.x = 0.22 + i * 0.12;
        abdomenOffset.add(chev);
    }

    const stingerPivot = markNamedPart(mountPivotAtLocal('tail_seg_2_pivot', abdomenOffset, [0, 0, -L.abdomenLen + 0.015 * S], {
        role: 'stinger_strike', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 35] }
    }));
    const stingerGeo = makeLatheProfile([
        [0, 0],
        [0.022 * S, 0.012 * S],
        [0.014 * S, L.stingerLen * 0.55],
        [0.004 * S, L.stingerLen * 0.94],
        [0, L.stingerLen]
    ], 10);
    const stingerMesh = markNamedPart(makeMesh('wasp_stinger', stingerGeo, matMetal));
    stingerMesh.rotation.x = -Math.PI * 0.5;
    stingerPivot.add(stingerMesh);

    const venomTip = makeMesh('wasp_venom_bead', makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), matGlow, false);
    venomTip.position.set(0, 0, -L.stingerLen + 0.006 * S);
    stingerPivot.add(venomTip);

    // 5. Six Articulated Insect Legs (leg_l1..3_pivot / leg_r1..3_pivot)
    const legConfigs = [
        { idx: 1, zOff: 0.10, yaw: 42, kneeOut: 0.13, kneeY: -0.10, footOut: 0.10, footY: -0.26, footZ: 0.08 },
        { idx: 2, zOff: -0.01, yaw: 88, kneeOut: 0.17, kneeY: -0.09, footOut: 0.14, footY: -0.29, footZ: -0.04 },
        { idx: 3, zOff: -0.12, yaw: 132, kneeOut: 0.18, kneeY: -0.08, footOut: 0.15, footY: -0.32, footZ: -0.18 }
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const cfg of legConfigs) {
            const coxaPos = [sgn * (L.thoraxRx * 0.68), -L.thoraxRy * 0.62, L.thoraxZ + cfg.zOff * S];
            const kneePos = [coxaPos[0] + sgn * cfg.kneeOut * S, coxaPos[1] + cfg.kneeY * S, coxaPos[2] + (cfg.idx === 1 ? 0.05 : cfg.idx === 3 ? -0.06 : -0.01) * S];
            const footPos = [coxaPos[0] + sgn * cfg.footOut * S, coxaPos[1] + cfg.footY * S, coxaPos[2] + cfg.footZ * S];
            const leg = buildMechanicalLeg(`leg_${side}${cfg.idx}`, bodyPivot, {
                coxaPos,
                kneePos,
                footPos,
                yawDeg: sgn * cfg.yaw,
                includeFemurPivot: false,
                includeAnklePivot: false,
                coxaAxes: ['x', 'z'],
                coxaLimitsDeg: { x: [-30, 30], z: [-25, 25] },
                kneeLimitsDeg: { x: [-40, 50] }
            });
            markNamedPart(leg.coxaPivot);

            const femurMesh = makeMesh(`wasp_femur_${side}${cfg.idx}`, makeTaperedTube([[0, 0, 0], leg.femurEndLocal], [0.022 * S, 0.016 * S], 6, 6), matChitin);
            leg.femurHost.add(femurMesh);

            const kneeBall = makeMesh(`wasp_knee_${side}${cfg.idx}`, new THREE.SphereGeometry(0.018 * S, 6, 6), matStripe);
            leg.kneePivot.add(kneeBall);

            const tibiaMesh = makeMesh(`wasp_tibia_${side}${cfg.idx}`, makeTaperedTube([[0, 0, 0], leg.footEndLocal], [0.015 * S, 0.008 * S], 6, 6), matStripe);
            leg.kneePivot.add(tibiaMesh);

            const clawTip = [leg.footEndLocal[0], leg.footEndLocal[1] - 0.035 * S, leg.footEndLocal[2] + (cfg.idx === 1 ? 0.02 : -0.02) * S];
            const clawMesh = makeMesh(`wasp_tarsus_${side}${cfg.idx}`, makeTaperedTube([leg.footEndLocal, clawTip], [0.008 * S, 0.003 * S], 5, 5), matMetal);
            leg.kneePivot.add(clawMesh);

            if (L.hasPollenBaskets && cfg.idx === 3) {
                const basket = makeMesh(`wasp_pollen_basket_${side}`, makeSmoothBlob(0.044 * S, { scaleX: 0.85, scaleY: 1.25, scaleZ: 0.95, amp: 0.14, freq: 3.2, seed: sgn > 0 ? 41 : 53 }), matPollen);
                basket.position.set(leg.footEndLocal[0] * 0.55, leg.footEndLocal[1] * 0.55, leg.footEndLocal[2] * 0.55);
                basket.rotation.set((rand() - 0.5) * 0.12, 0, (rand() - 0.5) * 0.12);
                leg.kneePivot.add(basket);
            }
        }
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('head_top', headPivot, [0, L.headH * 0.58, L.headLen * 0.25], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('stinger_fx', stingerPivot, [0, 0, -L.stingerLen], [0, Math.PI, 0], { accepts: ['vfx_impact', 'vfx_status'] });

    addAutoCollider([thoraxGroup, headPivot], { name: 'col_wasp_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(abdomenOffset, { name: 'col_wasp_abdomen', type: 'capsule', axis: 'z', parentNode: tailPivot, layer: 'creature' });
    addAutoCollider(wingNodes.l, { name: 'col_wasp_wing_l', type: 'box', parentNode: wingNodes.l, layer: 'creature' });
    addAutoCollider(wingNodes.r, { name: 'col_wasp_wing_r', type: 'box', parentNode: wingNodes.r, layer: 'creature' });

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
            legLength: Number((L.femurLen + L.tibiaLen).toFixed(4)),
            hipHeight: Number((L.thoraxRy * 1.4).toFixed(4)),
            stridePhaseCount: 6
        }
    });
}