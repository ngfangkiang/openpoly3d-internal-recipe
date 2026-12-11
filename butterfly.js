// Asset: butterfly | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02C aquatic_flyer) | Rig: aquatic_flyer | Vinyl-Chibi Monarch Butterfly

export const meta = {
    id: 'butterfly',
    name: 'Monarch Butterfly',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'ambient_wildlife', 'pollinator'],
    sceneTags: ['butterfly', 'insect', 'flyer', 'monarch', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'monarch_amber', options: ['monarch_amber', 'morpho_azure', 'luna_emerald', 'sakura_pearl'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.46, max: 0.68, step: 0.04 },
        wingSpan: { type: 'number', group: 'proportion', default: 1.48, min: 1.16, max: 1.80, step: 0.08 },
        hasSwallowtails: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Monarch Swallowtail', values: { colorway: 'monarch_amber', accentColor: '', bodyLength: 0.56, wingSpan: 1.48, hasSwallowtails: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sakura Gossamer', values: { colorway: 'sakura_pearl', accentColor: '', bodyLength: 0.46, wingSpan: 1.16, hasSwallowtails: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Emperor Morpho', values: { colorway: 'morpho_azure', accentColor: '', bodyLength: 0.68, wingSpan: 1.80, hasSwallowtails: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Luna', values: { colorway: 'luna_emerald', accentColor: '#00E5FF', bodyLength: 0.58, wingSpan: 1.56, hasSwallowtails: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Azure Meadowfly', values: { colorway: 'morpho_azure', accentColor: '#FF9E2C', bodyLength: 0.52, wingSpan: 1.64, hasSwallowtails: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ladybug_beetle', 'bumblebee_companion', 'dragonfly_glider', 'firefly_lantern_bug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeCurvedPatch, makeFaceted,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures, buildCreatureTail,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['monarch_amber', 'morpho_azure', 'luna_emerald', 'sakura_pearl'], 'monarch_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.46, 0.68, 0.56);
    const wingSpan = clamp(options.wingSpan, 1.16, 1.80, 1.48);
    const hasSwallowtails = options.hasSwallowtails !== undefined ? Boolean(options.hasSwallowtails) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpan, hasSwallowtails, nightMode, scale: S });

    const PALETTES = {
        monarch_amber: { chitin: '#2A2226', wingMain: '#E87324', wingSub: '#F2A33A', vein: '#231C20', cream: '#FFF6E5', glow: '#FF9E2C', eye: '#FFB84D' },
        morpho_azure: { chitin: '#1E2438', wingMain: '#2F6FD6', wingSub: '#5CA9F8', vein: '#1A2030', cream: '#EEF5FB', glow: '#00E5FF', eye: '#4DE8FF' },
        luna_emerald: { chitin: '#2B3A32', wingMain: '#56A846', wingSub: '#9AD97B', vein: '#294235', cream: '#F5FBE8', glow: '#7BFFB2', eye: '#A8FFD0' },
        sakura_pearl: { chitin: '#472E3A', wingMain: '#F29BB2', wingSub: '#FFD6E0', vein: '#3D2430', cream: '#FFF7FA', glow: '#FF3B6B', eye: '#FF85A1' }
    };
    const pal = PALETTES[colorway] || PALETTES.monarch_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        thoraxLen: bodyLength * 0.56 * S,
        thoraxHalfL: bodyLength * 0.28 * S,
        thoraxRx: 0.088 * S,
        thoraxRy: 0.094 * S,
        abdomenLen: bodyLength * 0.66 * S,
        headLen: 0.145 * S,
        headW: 0.132 * S,
        headH: 0.124 * S,
        wingSpan: wingSpan * S,
        halfSpan: wingSpan * 0.5 * S,
        fwDepth: 0.010 * S,
        fwPanelDepth: 0.022 * S,
        hwDepth: 0.009 * S,
        hwPanelDepth: 0.020 * S,
        wingDihedral: 0.26,
        wingRootX: 0.062 * S,
        wingRootY: 0.036 * S,
        wingRootZ: 0.022 * S
    });

    const matChitin = makeMat('mat_bf_chitin', 'organic_skin', { color: pal.chitin, roughness: 0.44, metalness: 0.06, microKind: 'scales' });
    const matWingMain = makeMat('mat_bf_wing_main', 'primary_surface', { color: pal.wingMain, roughness: 0.42, metalness: 0.12, hdrClearcoat: 0.35, microKind: 'scales' });
    const matWingSub = makeMat('mat_bf_wing_sub', 'secondary_trim', { color: pal.wingSub, roughness: 0.54, metalness: 0.08 });
    const matVein = makeMat('mat_bf_vein', 'metal_hardware', { color: pal.vein, roughness: 0.30, metalness: 0.38 });
    const matCream = makeMat('mat_bf_cream', 'cloth_accent', { color: pal.cream, roughness: 0.84, metalness: 0.02 });
    const matPollen = makeMat('mat_bf_pollen', 'cloth_accent', { color: '#F2C94C', roughness: 0.86, metalness: 0.02 });
    const matDew = makeMat('mat_bf_dew', 'glass_clear', { color: '#DDF6FF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.78, depthWrite: false });
    const matGlow = makeMat('mat_bf_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.monarch_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bf_chitin) matByName.mat_bf_chitin.color.set(p.chitin);
        if (matByName.mat_bf_wing_main) matByName.mat_bf_wing_main.color.set(p.wingMain);
        if (matByName.mat_bf_wing_sub) matByName.mat_bf_wing_sub.color.set(p.wingSub);
        if (matByName.mat_bf_vein) matByName.mat_bf_vein.color.set(p.vein);
        if (matByName.mat_bf_cream) matByName.mat_bf_cream.color.set(p.cream);
        if (matByName.mat_bf_glow) {
            matByName.mat_bf_glow.color.set(g);
            setDayEmissive(matByName.mat_bf_glow, g, 0.35);
            setNightEmissive(matByName.mat_bf_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.thoraxLen, L.thoraxRx, L.thoraxRy, 0.86, 0.74, 0.014 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.12
    });
    bodyPivot.add(markNamedPart(makeMesh('butterfly_thorax', torsoSpec.makeTorsoGeo({ tubularSeg: lodSeg(12, 8), radialSeg: lodSeg(12, 8) }), matChitin)));

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.thoraxHalfL * 0.62);

    const pronotumGeo = makeCurvedPatch(L.thoraxRx * 1.48, L.thoraxLen * 0.26, 0.016 * S, 1 / (L.thoraxRx * 1.1), 0, { segX: 8, segY: 6, oval: 0.85 });
    const pronotum = makeMesh('thorax_pronotum_collar', pronotumGeo, matVein);
    pronotum.rotation.x = -Math.PI * 0.5;
    pronotum.position.set(0, sFront.topY - 0.004 * S, L.thoraxHalfL * 0.56);
    bodyPivot.add(pronotum);
    pronotumGeo.dispose();

    const scutellumGeo = makeCurvedPatch(L.thoraxRx * 1.24, L.thoraxLen * 0.44, 0.014 * S, 1 / (L.thoraxRx * 1.15), 0, { segX: 8, segY: 6, oval: 0.9 });
    const scutellum = makeMesh('thorax_scutellum_plate', scutellumGeo, matWingSub);
    scutellum.rotation.x = -Math.PI * 0.5;
    scutellum.position.set(0, sMid.topY - 0.002 * S, -L.thoraxHalfL * 0.08);
    bodyPivot.add(scutellum);
    scutellumGeo.dispose();

    const keelGeo = makeCurvedPatch(L.thoraxRx * 1.12, L.thoraxLen * 0.58, 0.012 * S, 1 / (L.thoraxRx * 1.08), 0, { segX: 8, segY: 6, oval: 0.85 });
    const keel = makeMesh('thorax_ventral_keel', keelGeo, matVein);
    keel.rotation.x = Math.PI * 0.5;
    keel.position.set(0, sMid.botY + 0.004 * S, 0);
    bodyPivot.add(keel);
    keelGeo.dispose();

    const rSpot = 0.013 * S;
    const spotGeo = makeSmoothBlob(rSpot, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 0.85 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [idx, zFrac] of [0.36, -0.18].entries()) {
            const spPt = torsoSpec.evalSurfaceAt(L.thoraxHalfL * zFrac, sgn * (68 * Math.PI / 180), -0.002 * S);
            const sp = makeMesh(`thorax_spot_${side}${idx + 1}`, spotGeo, matCream);
            sp.position.set(spPt[0], spPt[1], spPt[2]);
            bodyPivot.add(sp);
        }
    }
    spotGeo.dispose();

    const pollenGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.5, scaleX: 0.9, scaleY: 1.15, scaleZ: 1.05, seed: 19 });
    const pollenPt = torsoSpec.evalSurfaceAt(-L.thoraxHalfL * 0.15, -130 * Math.PI / 180, 0.004 * S);
    const pollenCluster = makeMesh('pollen_cluster_r', pollenGeo, matPollen);
    pollenCluster.position.set(pollenPt[0], pollenPt[1], pollenPt[2]);
    bodyPivot.add(pollenCluster);
    pollenGeo.dispose();

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matChitin, {
        scale: S,
        style: 'terrestrial',
        name: 'butterfly_abdomen',
        zAttach: -L.thoraxHalfL * 0.74,
        length: L.abdomenLen,
        droopY: -0.055 * S,
        rBase: L.thoraxRx * 0.74,
        rMid: L.thoraxRx * 0.68,
        rTip: L.thoraxRx * 0.28,
        boneCount: 3,
        bonePrefix: 'tail',
        tubularSeg: lodSeg(14, 10),
        radialSeg: lodSeg(10, 8)
    });
    markNamedPart(tailRes.tailPivot);
    for (const [i, bone] of tailRes.bones.entries()) {
        registerJoint(bone, { role: 'abdomen_flex', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 20], y: [-20, 20] } });
        const rBand = (0.060 - i * 0.011) * S;
        const bandGeo = makeLatheProfile([
            [rBand * 0.76, -0.016 * S],
            [rBand * 1.05, -0.008 * S],
            [rBand * 1.08, 0],
            [rBand * 1.05, 0.008 * S],
            [rBand * 0.76, 0.016 * S]
        ], lodSeg(12, 8));
        const band = makeMesh(`abdomen_band_${i + 1}`, bandGeo, i % 2 === 0 ? matVein : matCream);
        band.rotation.x = Math.PI * 0.5;
        band.position.set(0, 0, -0.045 * S);
        bone.add(band);
        bandGeo.dispose();
    }
    const tipCapGeo = makeLatheProfile([
        [0, -0.032 * S],
        [0.022 * S, -0.018 * S],
        [0.028 * S, 0.004 * S],
        [0.016 * S, 0.016 * S],
        [0, 0.016 * S]
    ], lodSeg(10, 8));
    const tipCap = makeMesh('abdomen_tip_cap', tipCapGeo, matVein);
    tipCap.rotation.x = Math.PI * 0.5;
    tipCap.position.set(0, 0, 0.006 * S);
    tailRes.tipBone.add(tipCap);
    tipCapGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.014 * S, L.thoraxHalfL - 0.024 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-30, 30], z: [-18, 18] }
    }));
    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.headW,
        craniumH: L.headH,
        snoutW: L.headW * 0.56,
        snoutH: L.headH * 0.52,
        snoutDrop: 0.014 * S
    };
    const headMesh = markNamedPart(makeMesh('butterfly_head', makeCreatureHeadLoft(headSpec), matChitin));
    headPivot.add(headMesh);
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matChitin, trim: matVein, trimDark: matVein }, {
        archetypeRole: 'arthropod_insect',
        irisColor: pal.eye,
        eyeRadius: 0.038 * S
    });

    const proboscisPts = [
        [0, -0.028 * S, 0.055 * S],
        [0, -0.058 * S, 0.105 * S],
        [0, -0.092 * S, 0.095 * S],
        [0, -0.098 * S, 0.062 * S],
        [0, -0.074 * S, 0.056 * S],
        [0, -0.068 * S, 0.078 * S]
    ];
    const proboscisGeo = makeTaperedTube(proboscisPts, [0.011 * S, 0.009 * S, 0.008 * S, 0.007 * S, 0.006 * S, 0.004 * S], lodSeg(14, 10), 6);
    headPivot.add(makeMesh('butterfly_proboscis', proboscisGeo, matVein));
    proboscisGeo.dispose();

    if (hasSwallowtails) {
        const crestGeo = makeLatheProfile([
            [0, 0],
            [0.022 * S, 0.010 * S],
            [0.018 * S, 0.032 * S],
            [0.008 * S, 0.050 * S],
            [0, 0.056 * S]
        ], lodSeg(10, 8), [1.1, 1.0, 0.85]);
        const crest = makeMesh('head_nectar_crest', crestGeo, matWingSub);
        crest.position.set(0, L.headH * 0.42, 0.024 * S);
        crest.rotation.x = -0.32;
        headPivot.add(crest);
        crestGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, headPivot, [sgn * 0.024 * S, L.headH * 0.34, 0.048 * S], {
            role: 'antenna_sway', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-20, 20] }
        }));
        const antPts = [
            [0, -0.010 * S, -0.006 * S],
            [sgn * 0.038 * S, 0.062 * S, 0.076 * S],
            [sgn * 0.095 * S, 0.118 * S, 0.168 * S],
            [sgn * 0.142 * S, 0.145 * S, 0.242 * S]
        ];
        const antGeo = makeTaperedTube(antPts, [0.008 * S, 0.007 * S, 0.006 * S, 0.007 * S], lodSeg(12, 8), 6);
        antPivot.add(makeMesh(`antenna_stalk_${side}`, antGeo, matVein));
        antGeo.dispose();

        const clubGeo = makeLatheProfile([
            [0, -0.022 * S],
            [0.010 * S, -0.012 * S],
            [0.017 * S, 0.006 * S],
            [0.014 * S, 0.022 * S],
            [0, 0.030 * S]
        ], lodSeg(10, 8));
        const club = makeMesh(`antenna_club_${side}`, clubGeo, matChitin);
        club.position.set(sgn * 0.148 * S, 0.149 * S, 0.252 * S);
        club.rotation.set(0.92, 0, -sgn * 0.38);
        antPivot.add(club);
        clubGeo.dispose();

        const ringGeo = makeLatheProfile([
            [0.008 * S, -0.007 * S],
            [0.015 * S, 0],
            [0.008 * S, 0.007 * S]
        ], lodSeg(10, 6));
        const antRing = makeMesh(`antenna_ring_${side}`, ringGeo, matGlow, false);
        antRing.position.set(sgn * 0.136 * S, 0.141 * S, 0.232 * S);
        antRing.rotation.set(0.92, 0, -sgn * 0.38);
        antPivot.add(antRing);
        ringGeo.dispose();
    }

    const legZOffsets = [0.075 * S, 0.005 * S, -0.068 * S];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [i, zPos] of legZOffsets.entries()) {
            const legIdx = i + 1;
            const legPivot = mountPivotAtLocal(`leg_${side}${legIdx}_pivot`, bodyPivot, [sgn * L.thoraxRx * 0.56, -L.thoraxRy * 0.62, zPos], {
                role: 'insect_leg', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-25, 25] }
            });
            const legOffset = makeOffsetGroup(legPivot, `leg_${side}${legIdx}_offset`, { rot: [0.18 - i * 0.16, 0, sgn * 0.16] });
            const legPts = [
                [0, 0.018 * S, 0],
                [sgn * 0.036 * S, -0.048 * S, (1 - i) * 0.018 * S],
                [sgn * 0.022 * S, -0.106 * S, (1 - i) * 0.028 * S - 0.012 * S],
                [sgn * 0.008 * S, -0.136 * S, (1 - i) * 0.036 * S - 0.032 * S]
            ];
            const legGeo = makeTaperedTube(legPts, [0.010 * S, 0.009 * S, 0.007 * S, 0.005 * S], 10, 6);
            legOffset.add(makeMesh(`insect_leg_${side}${legIdx}`, legGeo, matVein));
            legGeo.dispose();

            const tipGeo = makeSmoothBlob(0.008 * S, { wSeg: 6, hSeg: 5, amp: 0.05 });
            const legTip = makeMesh(`insect_leg_tip_${side}${legIdx}`, tipGeo, matCream);
            legTip.position.set(legPts[3][0], legPts[3][1], legPts[3][2]);
            legOffset.add(legTip);
            tipGeo.dispose();
        }
    }

    const fwOuterBase = [
        [-0.024 * S, -0.045 * S],
        [L.halfSpan * 0.34, -0.095 * S],
        [L.halfSpan * 0.72, -0.042 * S],
        [L.halfSpan * 0.96, 0.110 * S],
        [L.halfSpan * 1.00, 0.285 * S],
        [L.halfSpan * 0.88, 0.378 * S],
        [L.halfSpan * 0.54, 0.312 * S],
        [L.halfSpan * 0.18, 0.195 * S],
        [-0.024 * S, 0.072 * S]
    ];
    const fwPanelBase = [
        [0.022 * S, -0.018 * S],
        [L.halfSpan * 0.32, -0.048 * S],
        [L.halfSpan * 0.65, 0.004 * S],
        [L.halfSpan * 0.83, 0.125 * S],
        [L.halfSpan * 0.84, 0.258 * S],
        [L.halfSpan * 0.74, 0.316 * S],
        [L.halfSpan * 0.48, 0.260 * S],
        [L.halfSpan * 0.16, 0.152 * S],
        [0.022 * S, 0.050 * S]
    ];
    const hwOuterBase = [
        [-0.024 * S, -0.095 * S],
        [L.halfSpan * 0.10, -0.345 * S],
        [L.halfSpan * 0.34, -0.445 * S],
        [L.halfSpan * 0.60, -0.365 * S],
        [L.halfSpan * 0.70, -0.195 * S],
        [L.halfSpan * 0.62, -0.042 * S],
        [L.halfSpan * 0.28, 0.012 * S],
        [-0.024 * S, -0.012 * S]
    ];
    const hwPanelBase = [
        [0.020 * S, -0.090 * S],
        [L.halfSpan * 0.13, -0.292 * S],
        [L.halfSpan * 0.33, -0.372 * S],
        [L.halfSpan * 0.52, -0.308 * S],
        [L.halfSpan * 0.59, -0.175 * S],
        [L.halfSpan * 0.51, -0.056 * S],
        [L.halfSpan * 0.25, -0.016 * S],
        [0.020 * S, -0.032 * S]
    ];

    const mirrorPts = (pts, sgn) => (sgn > 0 ? pts : pts.map(([x, y]) => [-x, y]).reverse());

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, bodyPivot, [sgn * L.wingRootX, L.wingRootY, L.wingRootZ], {
            role: 'wing_flap', order: 'XYZ', axes: ['z', 'y'],
            limitsDeg: side === 'l' ? { z: [-55, 65], y: [-22, 22] } : { z: [-65, 55], y: [-22, 22] }
        }));
        const wingOffset = makeOffsetGroup(wingPivot, `wing_${side}_offset`, { rot: [0, 0, sgn * L.wingDihedral] });

        const tegulaGeo = makeSmoothBlob(0.030 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.55 });
        const tegula = makeMesh(`wing_tegula_${side}`, tegulaGeo, matChitin);
        tegula.position.set(sgn * 0.012 * S, 0.018 * S, 0.018 * S);
        wingOffset.add(tegula);
        tegulaGeo.dispose();

        const fwY = 0.012 * S;
        const fwGeo = makeBeveledExtrude(mirrorPts(fwOuterBase, sgn), L.fwDepth, 0.003 * S, {
            axis: 'z', cornerRadius: 0.024 * S, cornerSegments: 3, bevelSegments: 2
        });
        const fwMesh = markNamedPart(makeMesh(`forewing_frame_${side}`, fwGeo, matVein));
        fwMesh.rotation.x = Math.PI * 0.5;
        fwMesh.position.set(0, fwY, 0);
        wingOffset.add(fwMesh);
        fwGeo.dispose();

        const fwPanelGeo = makeBeveledExtrude(mirrorPts(fwPanelBase, sgn), L.fwPanelDepth, 0.004 * S, {
            axis: 'z', cornerRadius: 0.022 * S, cornerSegments: 3, bevelSegments: 2
        });
        const fwPanel = makeMesh(`forewing_panel_${side}`, fwPanelGeo, matWingMain);
        fwPanel.rotation.x = Math.PI * 0.5;
        fwPanel.position.set(0, fwY, 0);
        wingOffset.add(fwPanel);
        fwPanelGeo.dispose();

        const costaPts = [
            [-sgn * 0.018 * S, fwY + 0.006 * S, 0.068 * S],
            [sgn * L.halfSpan * 0.28, fwY + 0.008 * S, 0.228 * S],
            [sgn * L.halfSpan * 0.62, fwY + 0.006 * S, 0.335 * S],
            [sgn * L.halfSpan * 0.90, fwY + 0.004 * S, 0.358 * S]
        ];
        const costaGeo = makeTaperedTube(costaPts, [0.015 * S, 0.013 * S, 0.011 * S, 0.008 * S], lodSeg(12, 8), 6);
        wingOffset.add(makeMesh(`forewing_costa_${side}`, costaGeo, matVein));
        costaGeo.dispose();

        const fwVeinTargets = [
            [L.halfSpan * 0.86, 0.245 * S],
            [L.halfSpan * 0.82, 0.105 * S],
            [L.halfSpan * 0.62, -0.012 * S]
        ];
        for (const [vIdx, [vx, vz]] of fwVeinTargets.entries()) {
            const vPts = [
                [sgn * 0.015 * S, fwY + 0.013 * S, 0.032 * S],
                [sgn * vx * 0.52, fwY + 0.014 * S, vz * 0.58 + 0.028 * S],
                [sgn * vx, fwY + 0.012 * S, vz]
            ];
            const vGeo = makeTaperedTube(vPts, [0.008 * S, 0.007 * S, 0.005 * S], 8, 5);
            wingOffset.add(makeMesh(`forewing_vein_${side}${vIdx + 1}`, vGeo, matVein));
            vGeo.dispose();
        }

        const dotGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 0.95 });
        const fwDots = [
            [L.halfSpan * 0.89, 0.310 * S],
            [L.halfSpan * 0.93, 0.210 * S],
            [L.halfSpan * 0.88, 0.115 * S],
            [L.halfSpan * 0.76, 0.015 * S]
        ];
        for (const [dIdx, [dx, dz]] of fwDots.entries()) {
            const dot = makeMesh(`forewing_dot_${side}${dIdx + 1}`, dotGeo, matCream);
            dot.position.set(sgn * dx, fwY, dz);
            wingOffset.add(dot);
        }

        const fwOcellusRingGeo = makeLatheProfile([
            [0.024 * S, -0.004 * S],
            [0.056 * S, -0.004 * S],
            [0.056 * S, 0.008 * S],
            [0.038 * S, 0.013 * S],
            [0.024 * S, 0.008 * S]
        ], lodSeg(14, 10));
        const fwOcellusRing = makeMesh(`forewing_eyespot_ring_${side}`, fwOcellusRingGeo, matVein);
        fwOcellusRing.position.set(sgn * L.halfSpan * 0.64, fwY + 0.013 * S, 0.195 * S);
        wingOffset.add(fwOcellusRing);
        fwOcellusRingGeo.dispose();

        const fwOcellusCoreGeo = makeLatheProfile([
            [0, -0.002 * S],
            [0.034 * S, -0.002 * S],
            [0.032 * S, 0.011 * S],
            [0.018 * S, 0.018 * S],
            [0, 0.020 * S]
        ], lodSeg(12, 8));
        const fwOcellusCore = makeMesh(`forewing_eyespot_core_${side}`, fwOcellusCoreGeo, matGlow, false);
        fwOcellusCore.position.set(sgn * L.halfSpan * 0.64, fwY + 0.013 * S, 0.195 * S);
        wingOffset.add(fwOcellusCore);
        fwOcellusCoreGeo.dispose();

        const hwY = -0.018 * S;
        const hwGeo = makeBeveledExtrude(mirrorPts(hwOuterBase, sgn), L.hwDepth, 0.003 * S, {
            axis: 'z', cornerRadius: 0.024 * S, cornerSegments: 3, bevelSegments: 2
        });
        const hwMesh = markNamedPart(makeMesh(`hindwing_frame_${side}`, hwGeo, matVein));
        hwMesh.rotation.x = Math.PI * 0.5;
        hwMesh.position.set(0, hwY, 0);
        wingOffset.add(hwMesh);
        hwGeo.dispose();

        const hwPanelGeo = makeBeveledExtrude(mirrorPts(hwPanelBase, sgn), L.hwPanelDepth, 0.004 * S, {
            axis: 'z', cornerRadius: 0.020 * S, cornerSegments: 3, bevelSegments: 2
        });
        const hwPanel = makeMesh(`hindwing_panel_${side}`, hwPanelGeo, matWingSub);
        hwPanel.rotation.x = Math.PI * 0.5;
        hwPanel.position.set(0, hwY, 0);
        wingOffset.add(hwPanel);
        hwPanelGeo.dispose();

        const hwVeinTargets = [
            [L.halfSpan * 0.56, -0.175 * S],
            [L.halfSpan * 0.36, -0.355 * S]
        ];
        for (const [vIdx, [vx, vz]] of hwVeinTargets.entries()) {
            const vPts = [
                [sgn * 0.012 * S, hwY + 0.012 * S, -0.048 * S],
                [sgn * vx * 0.55, hwY + 0.013 * S, vz * 0.52 - 0.020 * S],
                [sgn * vx, hwY + 0.011 * S, vz]
            ];
            const vGeo = makeTaperedTube(vPts, [0.007 * S, 0.006 * S, 0.005 * S], 8, 5);
            wingOffset.add(makeMesh(`hindwing_vein_${side}${vIdx + 1}`, vGeo, matVein));
            vGeo.dispose();
        }

        const hwDots = [
            [L.halfSpan * 0.62, -0.195 * S],
            [L.halfSpan * 0.53, -0.325 * S],
            [L.halfSpan * 0.34, -0.402 * S]
        ];
        for (const [dIdx, [dx, dz]] of hwDots.entries()) {
            const dot = makeMesh(`hindwing_dot_${side}${dIdx + 1}`, dotGeo, matCream);
            dot.position.set(sgn * dx, hwY, dz);
            wingOffset.add(dot);
        }
        dotGeo.dispose();

        const hwGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0));
        const hwGem = makeMesh(`hindwing_eyespot_${side}`, hwGemGeo, matGlow, false);
        hwGem.scale.set(1.0, 0.55, 1.15);
        hwGem.position.set(sgn * L.halfSpan * 0.38, hwY + 0.014 * S, -0.220 * S);
        wingOffset.add(hwGem);
        hwGemGeo.dispose();

        if (hasSwallowtails) {
            const stPts = [
                [sgn * L.halfSpan * 0.34, hwY, -0.375 * S],
                [sgn * L.halfSpan * 0.36, hwY - 0.012 * S, -0.505 * S],
                [sgn * L.halfSpan * 0.29, hwY - 0.022 * S, -0.625 * S],
                [sgn * L.halfSpan * 0.25, hwY - 0.016 * S, -0.710 * S]
            ];
            const stGeo = makeTaperedTube(stPts, [0.024 * S, 0.016 * S, 0.012 * S, 0.018 * S], lodSeg(12, 8), 6, {
                profile: 'ribbon', aspect: 0.42, normalHint: [0, 1, 0]
            });
            wingOffset.add(makeMesh(`swallowtail_streamer_${side}`, stGeo, matVein));
            stGeo.dispose();

            const pearlGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 0.72, scaleZ: 1.28 });
            const pearl = makeMesh(`swallowtail_pearl_${side}`, pearlGeo, matGlow, false);
            pearl.position.set(sgn * L.halfSpan * 0.25, hwY - 0.015 * S, -0.715 * S);
            wingOffset.add(pearl);
            pearlGeo.dispose();
        }

        if (side === 'l') {
            const dewGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 0.76, scaleZ: 1.18 });
            const dew = makeMesh('forewing_dewdrop_l', dewGeo, matDew, false);
            dew.position.set(L.halfSpan * 0.34, fwY + 0.020 * S, 0.145 * S);
            wingOffset.add(dew);
            dewGeo.dispose();
        }

        addCollider({
            name: `col_wing_${side}`,
            type: 'box',
            parentNode: wingPivot,
            center: [sgn * L.halfSpan * 0.50, 0.08 * S, -0.02 * S],
            rot: [0, 0, sgn * L.wingDihedral],
            halfExtents: [L.halfSpan * 0.50, 0.045 * S, 0.40 * S],
            layer: 'creature'
        });
    }

    addSocket('head_top', headPivot, [0, L.headH * 0.55, 0.02 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.055 * S, L.headLen * 0.80], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(bodyPivot, { name: 'col_butterfly_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });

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
            tailLength: Number(L.abdomenLen.toFixed(4))
        }
    });
}