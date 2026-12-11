// Asset: dragonfly | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Jewel Dragonfly — aquatic_flyer rig, 4 articulated airfoil wings, segmented skinned abdomen, 6 tucked legs

export const meta = {
    id: 'dragonfly',
    name: 'Jewel Dragonfly',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'hovering_insect', 'bioluminescent_accent'],
    sceneTags: ['insect', 'dragonfly', 'flyer', 'nature', 'pond', 'micro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_pond', options: ['emerald_pond', 'cobalt_darner', 'amber_skimmer', 'obsidian_emperor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.45, min: 1.20, max: 1.70, step: 0.10 },
        wingSpan: { type: 'number', group: 'proportion', default: 1.65, min: 1.30, max: 2.00, step: 0.10 },
        wingStyle: { type: 'select', group: 'structure', default: 'veined_jewel', options: ['veined_jewel', 'double_filigree', 'trimmed_glide'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Pond Jewel', values: { colorway: 'emerald_pond', accentColor: '', bodyLength: 1.45, wingSpan: 1.65, wingStyle: 'veined_jewel', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Amber Skimmer', values: { colorway: 'amber_skimmer', accentColor: '', bodyLength: 1.20, wingSpan: 1.30, wingStyle: 'trimmed_glide', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Cobalt Darner', values: { colorway: 'cobalt_darner', accentColor: '', bodyLength: 1.70, wingSpan: 2.00, wingStyle: 'double_filigree', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Midnight Glow Emperor', values: { colorway: 'obsidian_emperor', accentColor: '#00E5FF', bodyLength: 1.50, wingSpan: 1.75, wingStyle: 'double_filigree', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Longwing Glider', values: { colorway: 'cobalt_darner', accentColor: '#FF9E2C', bodyLength: 1.35, wingSpan: 1.85, wingStyle: 'veined_jewel', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['monarch_butterfly', 'golden_scarab_beetle', 'pond_water_lily', 'glowing_firefly'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureTail, makeLoftSurface, makeTaperedTube, makeCurvedPatch,
        makeRoundedBox, makeSmoothBlob, makeFaceted,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_pond', 'cobalt_darner', 'amber_skimmer', 'obsidian_emperor'], 'emerald_pond');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.20, 1.70, 1.45);
    const wingSpan = clamp(options.wingSpan, 1.30, 2.00, 1.65);
    const wingStyle = pick(options.wingStyle, ['veined_jewel', 'double_filigree', 'trimmed_glide'], 'veined_jewel');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpan, wingStyle, nightMode, scale: S });

    const PALETTES = {
        emerald_pond: { chitin: '#1E8A6E', trim: '#56C896', belly: '#B8E0C8', dark: '#1D2D2B', brass: '#D4A24C', wing: '#B5F2E6', eye: '#1A7A7A', glow: '#00E5FF' },
        cobalt_darner: { chitin: '#2358B8', trim: '#5CA4F0', belly: '#BDD6F2', dark: '#1A2438', brass: '#D8B258', wing: '#C2E4FF', eye: '#1C4B8F', glow: '#4DF3FF' },
        amber_skimmer: { chitin: '#C95A2B', trim: '#E89B42', belly: '#F5D6B0', dark: '#38221A', brass: '#DFB054', wing: '#FFE8B8', eye: '#9E3E1E', glow: '#FF9E2C' },
        obsidian_emperor: { chitin: '#2A2F42', trim: '#5B6488', belly: '#8C94B0', dark: '#171A24', brass: '#D4A24C', wing: '#A8C4F0', eye: '#2D3866', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_pond;
    const glowHex = resolveHex(accentColor, pal.glow);

    const thoraxLen = bodyLength * 0.36 * S;
    const abdomenLen = bodyLength * 0.64 * S;
    const halfSpan = wingSpan * 0.5 * S;

    const L = strictLayout({
        S,
        bodyLen: bodyLength * S,
        thoraxLen,
        thoraxHalfL: thoraxLen * 0.5,
        thoraxRx: 0.145 * S,
        thoraxRy: 0.165 * S,
        abdomenLen,
        wingSpan: wingSpan * S,
        halfSpan,
        hindHalfSpan: halfSpan * 0.86,
        foreChord: 0.21 * S,
        hindChord: 0.23 * S,
        wingThick: 0.011 * S,
        headLen: 0.23 * S,
        headW: 0.28 * S,
        headH: 0.23 * S,
        rEye: 0.095 * S,
        legLen: 0.24 * S
    });

    const matChitin = makeMat('mat_df_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.32, metalness: 0.44, hdrMetalness: 0.72, hdrClearcoat: 0.6, microKind: 'scales'
    });
    const matTrim = makeMat('mat_df_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.18, hdrMetalness: 0.35
    });
    const matBelly = makeMat('mat_df_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.72, metalness: 0.02
    });
    const matDark = makeMat('mat_df_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.44, metalness: 0.38, hdrMetalness: 0.62
    });
    const matBrass = makeMat('mat_df_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86
    });
    const matWingGlass = makeMat('mat_df_wing_glass', 'glass_clear', {
        color: pal.wing, roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.42, depthWrite: false, hdrClearcoat: 0.85
    });
    const matEyeDome = makeMat('mat_df_eye_dome', 'glass_clear', {
        color: pal.eye, roughness: 0.08, metalness: 0.24, hdrClearcoat: 0.92
    });
    const matDewdrop = makeMat('mat_df_dewdrop', 'glass_clear', {
        color: '#FFF3D6', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.76, depthWrite: false
    });
    const matGlow = makeMat('mat_df_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_pond;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_df_chitin) matByName.mat_df_chitin.color.set(p.chitin);
        if (matByName.mat_df_trim) matByName.mat_df_trim.color.set(p.trim);
        if (matByName.mat_df_belly) matByName.mat_df_belly.color.set(p.belly);
        if (matByName.mat_df_dark) matByName.mat_df_dark.color.set(p.dark);
        if (matByName.mat_df_brass) matByName.mat_df_brass.color.set(p.brass);
        if (matByName.mat_df_wing_glass) matByName.mat_df_wing_glass.color.set(p.wing);
        if (matByName.mat_df_eye_dome) matByName.mat_df_eye_dome.color.set(p.eye);
        if (matByName.mat_df_glow) {
            matByName.mat_df_glow.color.set(g);
            setDayEmissive(matByName.mat_df_glow, g, 0.35);
            setNightEmissive(matByName.mat_df_glow, g, 1.65);
        }
    });

    // ---- 1. Root & Thorax ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0.12 * S], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-28, 28] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.thoraxLen, L.thoraxRx, L.thoraxRy, 0.88, 0.72, 0.024 * S, {
        dorsalRidge: 0.14, sternalKeel: 0.16, bellyFlat: 0.14
    });
    const thoraxMesh = markNamedPart(makeMesh('dragonfly_thorax', torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 14 }), matChitin));
    bodyPivot.add(thoraxMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.18, L.thoraxLen * 0.62, 0.008 * S, 1 / (sMid.rx * 1.02), 0, { oval: 0.84 });
    const bellyMesh = makeMesh('thorax_sternum_plate', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    // Pronotum collar & lateral iridescent stripes
    const sFront = torsoSpec.evalAtZ(L.thoraxHalfL * 0.72);
    const collarPts = [];
    for (let i = 0; i <= 10; i++) {
        const ang = -Math.PI * 0.72 + (i / 10) * Math.PI * 1.44;
        collarPts.push(torsoSpec.evalSurfaceAt(L.thoraxHalfL * 0.74, ang, 0.006 * S));
    }
    const collarGeo = makeTaperedTube(collarPts, 0.015 * S, 12, 6);
    bodyPivot.add(makeMesh('thorax_pronotum_collar', collarGeo, matBrass));
    collarGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stripePts = [
            torsoSpec.evalSurfaceAt(L.thoraxHalfL * 0.45, sgn * 1.15, 0.005 * S),
            torsoSpec.evalSurfaceAt(0, sgn * 1.38, 0.006 * S),
            torsoSpec.evalSurfaceAt(-L.thoraxHalfL * 0.48, sgn * 1.25, 0.005 * S)
        ];
        const stripeGeo = makeTaperedTube(stripePts, [0.011 * S, 0.018 * S, 0.010 * S], 10, 6, { profile: 'd_trim', normalHint: [sgn, 0.2, 0] });
        bodyPivot.add(makeMesh(`thorax_flank_stripe_${side}`, stripeGeo, matTrim));
        stripeGeo.dispose();
    }

    // Dorsal thorax scute crest (structure knob)
    if (wingStyle !== 'trimmed_glide') {
        const scuteCount = wingStyle === 'double_filigree' ? 3 : 2;
        for (let i = 0; i < scuteCount; i++) {
            const zScute = L.thoraxHalfL * (0.36 - i * 0.34);
            const slice = torsoSpec.evalAtZ(zScute);
            const scuteGeo = makeRoundedBox(0.056 * S, 0.026 * S, 0.072 * S, 0.008 * S, 2, 2.2, 0.76);
            const scute = makeMesh(`thorax_dorsal_scute_${i + 1}`, scuteGeo, i === 0 ? matBrass : matTrim);
            scute.position.set(0, slice.topY + 0.004 * S, zScute);
            scute.rotation.x = -0.14;
            bodyPivot.add(scute);
            scuteGeo.dispose();
        }
    }

    // Hero Asymmetry: perched amber dewdrop on right-dorsal thorax flank
    const dewPt = torsoSpec.evalSurfaceAt(-L.thoraxHalfL * 0.28, -0.78, 0.010 * S);
    const dewGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.92, scaleY: 0.78, scaleZ: 1.08, seed: 42 });
    const dewMesh = makeMesh('thorax_asymmetric_dewdrop', dewGeo, matDewdrop);
    dewMesh.position.set(dewPt[0], dewPt[1], dewPt[2]);
    bodyPivot.add(dewMesh);
    dewGeo.dispose();

    // ---- 2. Head, Compound Eyes, Ocelli & Antennae ----
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, sFront.cy + 0.012 * S, L.thoraxHalfL - 0.025 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.headW,
        craniumH: L.headH,
        snoutW: L.headW * 0.50,
        snoutH: L.headH * 0.52,
        snoutDrop: 0.032 * S
    };
    const headMesh = markNamedPart(makeMesh('dragonfly_head', makeCreatureHeadLoft(headSpec), matChitin));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matChitin, trim: matTrim, trimDark: matDark
    }, { archetypeRole: 'arthropod_insect', irisColor: glowHex, eyeRadius: L.rEye * 0.55 });

    // Oversized wrap-around compound eye domes + brass brow rims
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeDomeGeo = makeSmoothBlob(L.rEye, { wSeg: 14, hSeg: 10, amp: 0.02, scaleX: 0.82, scaleY: 1.08, scaleZ: 1.04, seed: side === 'l' ? 11 : 17 });
        const eyeDome = makeMesh(`compound_eye_${side}`, eyeDomeGeo, matEyeDome);
        eyeDome.position.set(sgn * L.headW * 0.36, 0.018 * S, L.headLen * 0.34);
        eyeDome.rotation.y = sgn * 0.24;
        headPivot.add(eyeDome);
        eyeDomeGeo.dispose();

        const glintGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
        const glint = makeMesh(`eye_glint_${side}`, glintGeo, matGlow, false);
        glint.position.set(sgn * (L.headW * 0.36 + L.rEye * 0.58), 0.052 * S, L.headLen * 0.54);
        headPivot.add(glint);
        glintGeo.dispose();

        const antTilt = (rand() - 0.5) * 0.06;
        const antGeo = makeTaperedTube([
            [sgn * 0.032 * S, 0.055 * S, L.headLen * 0.62],
            [sgn * 0.068 * S, 0.115 * S + antTilt * S, L.headLen * 0.88],
            [sgn * (0.095 + (side === 'l' ? 0.014 : 0)) * S, 0.138 * S, L.headLen * 1.06]
        ], [0.008 * S, 0.005 * S, 0.0025 * S], 8, 5);
        headPivot.add(makeMesh(`head_antenna_${side}`, antGeo, matDark));
        antGeo.dispose();
    }

    // Central ocelli triad on frons
    const ocelliOffsets = [[0, 0.072 * S, L.headLen * 0.66], [-0.022 * S, 0.082 * S, L.headLen * 0.62], [0.022 * S, 0.082 * S, L.headLen * 0.62]];
    for (let i = 0; i < ocelliOffsets.length; i++) {
        const ocGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
        const oc = makeMesh(`head_ocellus_${i + 1}`, ocGeo, matGlow, false);
        oc.position.set(ocelliOffsets[i][0], ocelliOffsets[i][1], ocelliOffsets[i][2]);
        headPivot.add(oc);
        ocGeo.dispose();
    }

    // ---- 3. Four Articulated Airfoil Wings (Fore & Hind Pairs) ----
    const wingPairs = [
        { key: 'fore', zPos: L.thoraxHalfL * 0.24, yPos: L.thoraxRy * 0.74, span: L.halfSpan, chord: L.foreChord, sweep: 0.08 * S, dihedral: 0.14, pitch: -0.06 },
        { key: 'hind', zPos: -L.thoraxHalfL * 0.26, yPos: L.thoraxRy * 0.68, span: L.hindHalfSpan, chord: L.hindChord, sweep: -0.14 * S, dihedral: 0.07, pitch: 0.04 }
    ];

    const wingPivots = {};
    for (const wp of wingPairs) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pivotName = wp.key === 'fore' ? `wing_${side}_pivot` : `wing_hind_${side}_pivot`;
            const wRootPt = torsoSpec.evalSurfaceAt(wp.zPos, sgn * 0.52, -0.012 * S);
            const wPivot = markNamedPart(makeBonePivot(pivotName, bodyPivot, [wRootPt[0], wp.yPos, wp.zPos], {
                role: 'wing_flap', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-28, 28], y: [-24, 24], z: [-52, 52] }
            }));
            if (wp.key === 'fore') wingPivots[side] = wPivot;

            // Wing-root chitinous hinge collar on thorax
            const collarMountGeo = makeRoundedBox(0.044 * S, 0.028 * S, 0.054 * S, 0.008 * S, 2, 2.2);
            const collarMount = makeMesh(`wing_root_mount_${wp.key}_${side}`, collarMountGeo, matBrass);
            collarMount.position.set(-sgn * 0.008 * S, 0, 0);
            wPivot.add(collarMount);
            collarMountGeo.dispose();

            const wOff = makeOffsetGroup(wPivot, `wing_${wp.key}_${side}_offset`, {
                rot: [wp.pitch, -sgn * (wp.key === 'fore' ? 0.06 : -0.10), sgn * wp.dihedral]
            });

            // Horizontal cambered airfoil membrane (normalHint +Y = thickness, binormalHint +Z = chord)
            const wPath = [
                [0, 0, 0],
                [sgn * wp.span * 0.25, 0.008 * S, wp.sweep * 0.25],
                [sgn * wp.span * 0.62, 0.012 * S, wp.sweep * 0.68],
                [sgn * wp.span * 0.90, 0.006 * S, wp.sweep * 0.92],
                [sgn * wp.span, 0, wp.sweep]
            ];
            const wStations = [
                { t: 0.0, profile: 'airfoil', thickness: L.wingThick * 1.15, chord: wp.chord * 0.42 },
                { t: 0.25, profile: 'airfoil', thickness: L.wingThick, chord: wp.chord * 0.88 },
                { t: 0.62, profile: 'airfoil', thickness: L.wingThick * 0.92, chord: wp.chord * 1.00 },
                { t: 0.90, profile: 'airfoil', thickness: L.wingThick * 0.72, chord: wp.chord * 0.66 },
                { t: 1.0, profile: 'airfoil', thickness: L.wingThick * 0.40, chord: wp.chord * 0.16 }
            ];
            const wingGeo = makeLoftSurface(wPath, wStations, {
                tubularSeg: 14, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1],
                planarAirfoil: true, smoothCapNormals: true
            });
            const wingMesh = makeMesh(`wing_membrane_${wp.key}_${side}`, wingGeo, matWingGlass, false);
            wingMesh.receiveShadow = false;
            wOff.add(wingMesh);
            wingGeo.dispose();

            // Leading-edge costal vein spar
            const costaPts = wPath.map((p, idx) => [p[0], p[1] + 0.003 * S, p[2] + wp.chord * [0.16, 0.34, 0.38, 0.24, 0.04][idx]]);
            const costaGeo = makeTaperedTube(costaPts, [0.011 * S, 0.009 * S, 0.007 * S, 0.005 * S, 0.003 * S], 12, 6);
            wOff.add(makeMesh(`wing_costa_spar_${wp.key}_${side}`, costaGeo, matDark));
            costaGeo.dispose();

            // Central radial vein
            const radialPts = wPath.map((p) => [p[0] * 0.94, p[1] + 0.004 * S, p[2] - wp.chord * 0.04]);
            const radialGeo = makeTaperedTube(radialPts, [0.008 * S, 0.006 * S, 0.005 * S, 0.0035 * S, 0.002 * S], 10, 5);
            wOff.add(makeMesh(`wing_radial_vein_${wp.key}_${side}`, radialGeo, matBrass));
            radialGeo.dispose();

            // Pterostigma jewel node near outer leading edge
            if (wingStyle !== 'trimmed_glide') {
                const stGeo = makeRoundedBox(wp.span * 0.12, 0.014 * S, wp.chord * 0.16, 0.004 * S, 2, 2.2);
                const stMesh = makeMesh(`wing_pterostigma_${wp.key}_${side}`, stGeo, matGlow, false);
                stMesh.position.set(sgn * wp.span * 0.78, 0.010 * S, wp.sweep * 0.80 + wp.chord * 0.24);
                wOff.add(stMesh);
                stGeo.dispose();
            }

            // Extra filigree cross-vein ribs for double_filigree style
            if (wingStyle === 'double_filigree') {
                const trailPts = [
                    [sgn * wp.span * 0.16, 0.005 * S, wp.sweep * 0.16 - wp.chord * 0.34],
                    [sgn * wp.span * 0.48, 0.008 * S, wp.sweep * 0.48 - wp.chord * 0.44],
                    [sgn * wp.span * 0.78, 0.006 * S, wp.sweep * 0.78 - wp.chord * 0.28]
                ];
                const trailGeo = makeTaperedTube(trailPts, [0.005 * S, 0.0045 * S, 0.003 * S], 8, 5);
                wOff.add(makeMesh(`wing_filigree_arc_${wp.key}_${side}`, trailGeo, matBrass));
                trailGeo.dispose();
            }
        }
    }

    // ---- 4. Long Segmented Skinned Abdomen + Bioluminescent Rings + Cerci ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matChitin, {
        scale: S,
        style: 'terrestrial',
        name: 'dragonfly_abdomen',
        length: L.abdomenLen,
        rBase: L.thoraxRy * 0.44,
        rMid: L.thoraxRy * 0.35,
        rTip: L.thoraxRy * 0.24,
        droopY: -0.03 * S,
        boneCount: 4,
        bonePrefix: 'tail',
        tubularSeg: 18,
        radialSeg: 10
    });
    markNamedPart(tailRes.tailPivot);

    const segRadii = [L.thoraxRy * 0.42, L.thoraxRy * 0.37, L.thoraxRy * 0.33, L.thoraxRy * 0.27];
    for (let i = 0; i < tailRes.bones.length; i++) {
        const b = tailRes.bones[i];
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 20], y: [-24, 24] } });
        const rSeg = segRadii[i] || L.thoraxRy * 0.26;
        const ringGeo = new THREE.TorusGeometry(rSeg * 1.02, 0.008 * S, 6, 12);
        const ring = makeMesh(`abdomen_ring_${i + 1}`, ringGeo, i % 2 === 0 ? matBrass : matDark);
        ring.position.set(0, 0, -0.02 * S);
        b.add(ring);
        ringGeo.dispose();

        const bandGeo = makeRoundedBox(rSeg * 1.12, 0.014 * S, 0.052 * S, 0.005 * S, 2, 2.2);
        const band = makeMesh(`abdomen_glow_band_${i + 1}`, bandGeo, i >= 1 ? matGlow : matTrim, false);
        band.position.set(0, rSeg * 0.94, -0.06 * S);
        b.add(band);
        bandGeo.dispose();
    }

    // Terminal cerci (tail claspers) on tipBone
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cercusGeo = makeTaperedTube([
            [sgn * 0.012 * S, 0.004 * S, 0.018 * S],
            [sgn * 0.032 * S, -0.004 * S, -0.052 * S],
            [sgn * 0.018 * S, -0.012 * S, -0.105 * S]
        ], [0.012 * S, 0.009 * S, 0.004 * S], 8, 6);
        const cercus = makeMesh(`abdomen_cercus_${side}`, cercusGeo, matDark);
        cercus.position.set(tailRes.caudalAnchorLocal[0], tailRes.caudalAnchorLocal[1], tailRes.caudalAnchorLocal[2]);
        tailRes.tipBone.add(cercus);
        cercusGeo.dispose();
    }

    // ---- 5. Six Articulated Tucked Insect Legs (Prey Basket Posture) ----
    const legSpecs = [
        { idx: 1, zFrac: 0.44, tuckX: 0.22, tuckZ: 0.28, lenMul: 0.86 },
        { idx: 2, zFrac: 0.08, tuckX: 0.30, tuckZ: 0.14, lenMul: 1.00 },
        { idx: 3, zFrac: -0.28, tuckX: 0.26, tuckZ: -0.08, lenMul: 1.12 }
    ];
    for (const ls of legSpecs) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const coxaPt = torsoSpec.evalSurfaceAt(L.thoraxHalfL * ls.zFrac, sgn * 2.22, -0.014 * S);
            const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}${ls.idx}_pivot`, bodyPivot, coxaPt, {
                role: 'insect_leg', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-25, 25] }
            }));
            const legOff = makeOffsetGroup(legPivot, `leg_${side}${ls.idx}_offset`, {
                rot: [ls.tuckZ * 0.35, 0, sgn * ls.tuckX * 0.22]
            });

            const segL = L.legLen * ls.lenMul;
            const coxaGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.04, seed: ls.idx * 7 + (sgn > 0 ? 1 : 2) });
            legOff.add(makeMesh(`leg_coxa_${side}${ls.idx}`, coxaGeo, matBrass));
            coxaGeo.dispose();

            const limbGeo = makeTaperedTube([
                [0, 0, 0],
                [sgn * segL * 0.42, -segL * 0.36, segL * 0.20 * (2 - ls.idx * 0.5)],
                [sgn * segL * 0.28, -segL * 0.78, segL * 0.46 * (2 - ls.idx * 0.45)],
                [sgn * segL * 0.10, -segL * 0.92, segL * 0.58 * (2 - ls.idx * 0.4)]
            ], [0.012 * S, 0.009 * S, 0.0065 * S, 0.0035 * S], 10, 6);
            legOff.add(makeMesh(`leg_limb_${side}${ls.idx}`, limbGeo, matDark));
            limbGeo.dispose();
        }
    }

    // ---- 6. Sockets & Colliders ----
    addSocket('head_top', headPivot, [0, L.headH * 0.56, L.headLen * 0.32], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('back_mount', bodyPivot, [0, L.thoraxRy + 0.02 * S, 0], [0, Math.PI, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(bodyPivot, { name: 'col_dragonfly_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    if (wingPivots.l) addAutoCollider(wingPivots.l, { name: 'col_wing_l', type: 'box', parentNode: wingPivots.l, layer: 'creature' });
    if (wingPivots.r) addAutoCollider(wingPivots.r, { name: 'col_wing_r', type: 'box', parentNode: wingPivots.r, layer: 'creature' });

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
            tailLength: Number(L.abdomenLen.toFixed(4)),
            legLength: Number(L.legLen.toFixed(4)),
            hipHeight: Number(L.thoraxRy.toFixed(4)),
            stridePhaseCount: 3
        }
    });
}