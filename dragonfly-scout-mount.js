// Asset: dragonfly_scout_mount | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi giant dragonfly scout-mount with 4 transparent airfoil wings,
// segmented ringed abdomen, 6 articulated insect legs, and asymmetric scout saddle rig.

export const meta = {
    id: 'dragonfly_scout_mount',
    name: 'Dragonfly Scout-Mount with Quad Transparent Wings',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'air',
        clearanceRadius: 1.45,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['flying_mount', 'quad_wing_hover', 'scout_lantern', 'rider_saddle'],
    sceneTags: ['dragonfly', 'insect', 'mount', 'flyer', 'scout', 'transparent_wings', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'emerald_iridescent',
            options: ['emerald_iridescent', 'cobalt_azure', 'amber_monarch']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.90, min: 1.50, max: 2.30, step: 0.10 },
        abdomenLength: { type: 'number', group: 'proportion', default: 1.15, min: 0.90, max: 1.45, step: 0.05 },
        scoutGear: {
            type: 'select',
            group: 'structure',
            default: 'full_scout',
            options: ['full_scout', 'light_harness', 'feral']
        },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Scout-Mount',
            values: {
                colorway: 'emerald_iridescent',
                accentColor: '',
                wingSpan: 1.90,
                abdomenLength: 1.15,
                scoutGear: 'full_scout',
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Dart Courier',
            values: {
                colorway: 'cobalt_azure',
                accentColor: '',
                wingSpan: 1.50,
                abdomenLength: 0.90,
                scoutGear: 'light_harness',
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Sovereign Hawker',
            values: {
                colorway: 'amber_monarch',
                accentColor: '',
                wingSpan: 2.30,
                abdomenLength: 1.45,
                scoutGear: 'full_scout',
                nightMode: false,
                scale: 1.18
            }
        },
        night_or_state: {
            label: 'Night Recon',
            values: {
                colorway: 'emerald_iridescent',
                accentColor: '#00E5FF',
                wingSpan: 1.95,
                abdomenLength: 1.15,
                scoutGear: 'full_scout',
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Wild Skimmer',
            values: {
                colorway: 'cobalt_azure',
                accentColor: '#FF9E2C',
                wingSpan: 2.10,
                abdomenLength: 1.25,
                scoutGear: 'feral',
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'forest_ranger_scout_rider',
        'beetle_cargo_hauler_mount',
        'moth_lantern_companion',
        'canopy_watchtower_outpost'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeCurvedPatch,
        makeSmoothBlob, makeFaceted, makeStrutBetween,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureTail, makeConformedSaddlePad, buildSaddleBedroll,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_iridescent', 'cobalt_azure', 'amber_monarch'], 'emerald_iridescent');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 1.50, 2.30, 1.90);
    const abdomenLength = clamp(options.abdomenLength, 0.90, 1.45, 1.15);
    const scoutGear = pick(options.scoutGear, ['full_scout', 'light_harness', 'feral'], 'full_scout');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, abdomenLength, scoutGear, nightMode, scale: S });

    const PALETTES = {
        emerald_iridescent: {
            chitin: '#1E8A6E',
            chitinDark: '#12493D',
            belly: '#A8D4B8',
            eye: '#26C6B8',
            wingTint: '#A9F0E6',
            wingVein: '#175749',
            leather: '#5E3B24',
            cloth: '#C94B3B',
            brass: '#D4A24C',
            glow: '#00E5FF'
        },
        cobalt_azure: {
            chitin: '#2864C8',
            chitinDark: '#19356B',
            belly: '#A4C4EA',
            eye: '#38B6FF',
            wingTint: '#B2DBFF',
            wingVein: '#1E4282',
            leather: '#4E3524',
            cloth: '#D89B38',
            brass: '#C9B278',
            glow: '#40E0FF'
        },
        amber_monarch: {
            chitin: '#C86D24',
            chitinDark: '#5C2C14',
            belly: '#EAD0A4',
            eye: '#E69A28',
            wingTint: '#FFE3B0',
            wingVein: '#6E3618',
            leather: '#52321E',
            cloth: '#2E6F58',
            brass: '#DFB15B',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_iridescent;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasHarness = scoutGear !== 'feral';
    const hasFullScout = scoutGear === 'full_scout';

    const L = strictLayout({
        S,
        thoraxLen: 0.78 * S,
        halfThorax: 0.39 * S,
        chestRx: 0.22 * S,
        chestRy: 0.23 * S,
        headLen: 0.34 * S,
        craniumW: 0.34 * S,
        craniumH: 0.28 * S,
        wingSpan: wingSpan * S,
        foreWingLen: wingSpan * 0.50 * S,
        hindWingLen: wingSpan * 0.45 * S,
        foreWingChord: 0.24 * S,
        hindWingChord: 0.27 * S,
        abdomenLen: abdomenLength * S,
        legUpperLen: 0.22 * S,
        legLowerLen: 0.24 * S,
        hipHeight: 0.34 * S
    });

    const matChitin = makeMat('mat_df_chitin', 'primary_surface', {
        color: pal.chitin,
        roughness: 0.34,
        metalness: 0.22,
        hdrMetalness: 0.44,
        clearcoat: 0.38,
        clearcoatRoughness: 0.22,
        microKind: 'scales',
        weathering: 'subtle'
    });
    const matChitinDark = makeMat('mat_df_chitin_dark', 'secondary_trim', {
        color: pal.chitinDark,
        roughness: 0.44,
        metalness: 0.16,
        hdrMetalness: 0.32,
        microKind: 'scales'
    });
    const matBelly = makeMat('mat_df_belly', 'organic_skin', {
        color: pal.belly,
        roughness: 0.62,
        metalness: 0.04
    });
    const matEye = makeMat('mat_df_compound_eye', 'glass_clear', {
        color: pal.eye,
        roughness: 0.10,
        metalness: 0.26,
        hdrMetalness: 0.40,
        clearcoat: 0.85,
        clearcoatRoughness: 0.08
    });
    const matWingMembrane = makeMat('mat_df_wing_membrane', 'glass_clear', {
        color: pal.wingTint,
        roughness: 0.14,
        metalness: 0.16,
        transparent: true,
        opacity: 0.40,
        depthWrite: false,
        transparentLayer: 'outer'
    });
    const matWingVein = makeMat('mat_df_wing_vein', 'secondary_trim', {
        color: pal.wingVein,
        roughness: 0.38,
        metalness: 0.18
    });
    const matLeather = makeMat('mat_df_leather', 'cloth_accent', {
        color: pal.leather,
        roughness: 0.74,
        metalness: 0.03,
        microKind: 'leather'
    });
    const matCloth = makeMat('mat_df_cloth', 'cloth_accent', {
        color: pal.cloth,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_df_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_df_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matScoutCrest = makeCanvasDecal('mat_df_scout_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.42;
        ctx.fillStyle = '#3B2416';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = '#E8C56B';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx + r * 0.16, cy);
        ctx.lineTo(cx, cy + r * 0.62);
        ctx.lineTo(cx - r * 0.16, cy);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(cx - r * 0.34, cy - r * 0.10, r * 0.28, r * 0.10, -0.35, 0, Math.PI * 2);
        ctx.ellipse(cx + r * 0.34, cy - r * 0.10, r * 0.28, r * 0.10, 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SCOUT', cx, cy + r * 0.72, w * 0.64);
    }, { size: 256, clipCircle: true, roughness: 0.52, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_iridescent;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_df_chitin) matByName.mat_df_chitin.color.set(p.chitin);
        if (matByName.mat_df_chitin_dark) matByName.mat_df_chitin_dark.color.set(p.chitinDark);
        if (matByName.mat_df_belly) matByName.mat_df_belly.color.set(p.belly);
        if (matByName.mat_df_compound_eye) matByName.mat_df_compound_eye.color.set(p.eye);
        if (matByName.mat_df_wing_membrane) matByName.mat_df_wing_membrane.color.set(p.wingTint);
        if (matByName.mat_df_wing_vein) matByName.mat_df_wing_vein.color.set(p.wingVein);
        if (matByName.mat_df_leather) matByName.mat_df_leather.color.set(p.leather);
        if (matByName.mat_df_cloth) matByName.mat_df_cloth.color.set(p.cloth);
        if (matByName.mat_df_brass) matByName.mat_df_brass.color.set(p.brass);
        if (matByName.mat_df_glow) {
            matByName.mat_df_glow.color.set(g);
            setDayEmissive(matByName.mat_df_glow, g, 0.42);
            setNightEmissive(matByName.mat_df_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root',
        kind: 'skinned_bone',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-28, 28] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.thoraxLen, L.chestRx, L.chestRy, 0.88, 0.74, 0.024 * S, {
        dorsalRidge: 0.11,
        sternalKeel: 0.14,
        bellyFlat: 0.08
    });
    const thoraxMesh = markNamedPart(makeMesh('dragonfly_thorax', torsoSpec.makeTorsoGeo({ tubularSeg: lodSeg(16, 10), radialSeg: lodSeg(16, 10) }), matChitin));
    bodyPivot.add(thoraxMesh);

    const sFront = torsoSpec.evalAtZ(L.halfThorax * 0.58);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfThorax * 0.56);

    const pronotumGeo = makeConformedSaddlePad(torsoSpec, L.halfThorax * 0.34, L.halfThorax * 0.78, {
        segZ: 6, segA: 12, spanAngleDeg: 138, thickness: 0.018 * S, clearance: 0.008 * S
    });
    bodyPivot.add(makeMesh('dragonfly_pronotum_plate', pronotumGeo, matChitinDark));
    pronotumGeo.dispose();

    const metathoraxGeo = makeConformedSaddlePad(torsoSpec, -L.halfThorax * 0.72, -L.halfThorax * 0.24, {
        segZ: 6, segA: 12, spanAngleDeg: 130, thickness: 0.016 * S, clearance: 0.008 * S
    });
    bodyPivot.add(makeMesh('dragonfly_metathorax_plate', metathoraxGeo, matChitinDark));
    metathoraxGeo.dispose();

    const sternumGeo = makeCurvedPatch(sMid.rx * 1.18, L.thoraxLen * 0.62, 0.014 * S, 1 / (sMid.rx * 1.1), 0, { oval: 0.85 });
    const sternumMesh = makeMesh('dragonfly_sternum', sternumGeo, matBelly);
    sternumMesh.rotation.x = Math.PI * 0.5;
    sternumMesh.position.set(0, sMid.botY + 0.006 * S, 0.02 * S);
    bodyPivot.add(sternumMesh);
    sternumGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stripePts = [
            torsoSpec.evalSurfaceAt(L.halfThorax * 0.42, sgn * (74 * Math.PI / 180), 0.006 * S),
            torsoSpec.evalSurfaceAt(0.02 * S, sgn * (86 * Math.PI / 180), 0.008 * S),
            torsoSpec.evalSurfaceAt(-L.halfThorax * 0.46, sgn * (82 * Math.PI / 180), 0.006 * S)
        ];
        const stripeGeo = makeTaperedTube(stripePts, [0.011 * S, 0.016 * S, 0.010 * S], 10, 6, {
            profile: 'd_trim', normalHint: [sgn, 0.2, 0]
        });
        bodyPivot.add(makeMesh(`thorax_carina_${tag}`, stripeGeo, matChitinDark));
        stripeGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, sFront.cy + 0.03 * S, L.halfThorax - 0.02 * S], {
        role: 'head_look',
        kind: 'skinned_bone',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-38, 38], z: [-18, 18] }
    }));

    const neckCollarGeo = makeLatheProfile([
        [0, -0.05 * S], [0.095 * S, -0.05 * S], [0.105 * S, 0], [0.092 * S, 0.05 * S], [0, 0.05 * S]
    ], lodSeg(12, 8));
    const neckCollar = makeMesh('dragonfly_neck_collar', neckCollarGeo, matChitinDark);
    neckCollar.rotation.x = Math.PI * 0.5;
    neckCollar.position.set(0, -0.01 * S, -0.02 * S);
    headPivot.add(neckCollar);
    neckCollarGeo.dispose();

    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.19 * S,
        snoutH: 0.16 * S,
        snoutDrop: 0.03 * S
    };
    const headMesh = markNamedPart(makeMesh('dragonfly_head', makeCreatureHeadLoft(headSpec), matChitin));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matChitin,
        trim: matChitinDark,
        horn: matChitinDark
    }, {
        archetypeRole: 'arthropod_insect',
        irisColor: glowHex,
        skipEyes: true
    });

    const rEye = 0.118 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeGeo = makeSmoothBlob(rEye, { wSeg: lodSeg(14, 10), hSeg: lodSeg(12, 8), amp: 0.015, scaleX: 0.88, scaleY: 1.08, scaleZ: 1.04 });
        const eyeMesh = makeMesh(`dragonfly_eye_${tag}`, eyeGeo, matEye);
        eyeMesh.position.set(sgn * 0.112 * S, 0.025 * S, L.headLen * 0.34);
        eyeMesh.rotation.set(0.08, sgn * 0.24, -sgn * 0.14);
        headPivot.add(eyeMesh);
        eyeGeo.dispose();

        const rimGeo = makeTaperedTube([
            [sgn * 0.06 * S, 0.125 * S, L.headLen * 0.14],
            [sgn * 0.145 * S, 0.075 * S, L.headLen * 0.10],
            [sgn * 0.155 * S, -0.045 * S, L.headLen * 0.14]
        ], [0.011 * S, 0.014 * S, 0.010 * S], 8, 6);
        headPivot.add(makeMesh(`eye_orbital_rim_${tag}`, rimGeo, matChitinDark));
        rimGeo.dispose();

        const antGeo = makeTaperedTube([
            [sgn * 0.048 * S, 0.055 * S, L.headLen * 0.62],
            [sgn * 0.095 * S, 0.105 * S, L.headLen * 0.88],
            [sgn * 0.135 * S, 0.085 * S, L.headLen * 1.10]
        ], [0.011 * S, 0.008 * S, 0.004 * S], 8, 6);
        headPivot.add(makeMesh(`dragonfly_antenna_${tag}`, antGeo, matChitinDark));
        antGeo.dispose();
    }

    const fronsGeo = makeRoundedBox(0.11 * S, 0.08 * S, 0.07 * S, 0.025 * S, 2, 2.3);
    const frons = makeMesh('dragonfly_frons_shield', fronsGeo, matBelly);
    frons.position.set(0, -0.025 * S, L.headLen * 0.66);
    headPivot.add(frons);
    fronsGeo.dispose();

    const ocelliGlow = makeMesh('dragonfly_ocelli_gem', makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), matGlow, false);
    ocelliGlow.position.set(0, 0.102 * S, L.headLen * 0.42);
    headPivot.add(ocelliGlow);

    if (hasFullScout) {
        const browGeo = makeTaperedTube([
            [-0.14 * S, 0.105 * S, L.headLen * 0.24],
            [-0.07 * S, 0.142 * S, L.headLen * 0.44],
            [0, 0.148 * S, L.headLen * 0.50],
            [0.07 * S, 0.142 * S, L.headLen * 0.44],
            [0.14 * S, 0.105 * S, L.headLen * 0.24]
        ], [0.010 * S, 0.014 * S, 0.016 * S, 0.014 * S, 0.010 * S], 12, 6);
        headPivot.add(makeMesh('scout_brow_visor_bar', browGeo, matBrass));
        browGeo.dispose();
    }

    const wingSpecs = [
        {
            key: 'fore',
            pivotPrefix: 'wing',
            zMount: L.halfThorax * 0.30,
            yMount: sFront.topY - 0.045 * S,
            span: L.foreWingLen,
            chord: L.foreWingChord,
            sweepZ: 0.05 * S,
            dihedralRad: 0.14,
            pitchRad: -0.06
        },
        {
            key: 'hind',
            pivotPrefix: 'wing_hind',
            zMount: -L.halfThorax * 0.18,
            yMount: sMid.topY - 0.055 * S,
            span: L.hindWingLen,
            chord: L.hindWingChord,
            sweepZ: -0.18 * S,
            dihedralRad: 0.04,
            pitchRad: -0.04
        }
    ];

    const wingPivots = {};
    for (const ws of wingSpecs) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const sMount = torsoSpec.evalAtZ(ws.zMount);
            const mountPos = [sgn * (sMount.rx * 0.86), ws.yMount, ws.zMount];
            const pivotName = `${ws.pivotPrefix}_${side}_pivot`;
            const wingPivot = markNamedPart(makeBonePivot(pivotName, bodyPivot, mountPos, {
                role: 'wing_flap',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-20, 20], y: [-18, 18], z: [-42, 42] }
            }));
            wingPivots[`${ws.key}_${side}`] = wingPivot;

            const collarGeo = makeLatheProfile([
                [0, -0.035 * S], [0.036 * S, -0.035 * S], [0.044 * S, 0], [0.032 * S, 0.042 * S], [0, 0.042 * S]
            ], 8);
            const collarMesh = makeMesh(`wing_root_collar_${ws.key}_${side}`, collarGeo, matChitinDark);
            collarMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            wingPivot.add(collarMesh);
            collarGeo.dispose();

            const wingOffset = makeOffsetGroup(wingPivot, `wing_${ws.key}_${side}_offset`, {
                rot: [ws.pitchRad, sgn * (ws.key === 'fore' ? 0.06 : -0.10), sgn * ws.dihedralRad],
                pos: [0, 0, 0]
            });

            const sp = ws.span;
            const ch = ws.chord;
            const wingPath = [
                [-sgn * 0.015 * S, 0, 0],
                [sgn * sp * 0.24, 0.012 * S, ws.sweepZ * 0.30 - ch * 0.06],
                [sgn * sp * 0.58, 0.018 * S, ws.sweepZ * 0.68 - ch * 0.08],
                [sgn * sp * 0.86, 0.010 * S, ws.sweepZ * 0.90 - ch * 0.03],
                [sgn * sp, 0, ws.sweepZ]
            ];
            const wingStations = [
                { t: 0.00, profile: 'airfoil', thickness: 0.014 * S, chord: ch * 0.38 },
                { t: 0.25, profile: 'airfoil', thickness: 0.012 * S, chord: ch * 0.88 },
                { t: 0.58, profile: 'airfoil', thickness: 0.010 * S, chord: ch * 1.00 },
                { t: 0.86, profile: 'airfoil', thickness: 0.008 * S, chord: ch * 0.66 },
                { t: 1.00, profile: 'airfoil', thickness: 0.005 * S, chord: ch * 0.16 }
            ];
            const memGeo = makeLoftSurface(wingPath, wingStations, {
                tubularSeg: lodSeg(14, 8),
                radialSeg: lodSeg(10, 6),
                normalHint: [0, 1, 0],
                binormalHint: [0, 0, 1]
            });
            const memMesh = markNamedPart(makeMesh(`wing_membrane_${ws.key}_${side}`, memGeo, matWingMembrane, false));
            memMesh.receiveShadow = false;
            wingOffset.add(memMesh);

            const costaPts = wingPath.map((p, idx) => {
                const cRatio = [0.16, 0.40, 0.46, 0.30, 0.06][idx];
                return [p[0], p[1] + 0.003 * S, p[2] + ch * cRatio];
            });
            const costaGeo = makeTaperedTube(costaPts, [0.014 * S, 0.011 * S, 0.009 * S, 0.007 * S, 0.004 * S], 12, 6);
            wingOffset.add(makeMesh(`wing_costa_${ws.key}_${side}`, costaGeo, matWingVein));
            costaGeo.dispose();

            const mediaPts = wingPath.slice(0, 4).map((p, idx) => {
                const cRatio = [0.02, -0.08, -0.14, -0.06][idx];
                return [p[0], p[1] + 0.002 * S, p[2] + ch * cRatio];
            });
            const mediaGeo = makeTaperedTube(mediaPts, [0.009 * S, 0.007 * S, 0.005 * S, 0.004 * S], 8, 5);
            wingOffset.add(makeMesh(`wing_media_${ws.key}_${side}`, mediaGeo, matWingVein));
            mediaGeo.dispose();

            for (let vi = 0; vi < 2; vi++) {
                const frac = vi === 0 ? 0.36 : 0.66;
                const xRib = sgn * sp * frac;
                const zLead = ws.sweepZ * frac + ch * (vi === 0 ? 0.36 : 0.34);
                const zTrail = ws.sweepZ * frac - ch * (vi === 0 ? 0.40 : 0.32);
                const ribGeo = makeTaperedTube([
                    [xRib, 0.016 * S, zLead],
                    [xRib - sgn * 0.04 * S, 0.012 * S, (zLead + zTrail) * 0.5],
                    [xRib - sgn * 0.09 * S, 0.006 * S, zTrail]
                ], [0.0055 * S, 0.0045 * S, 0.0035 * S], 6, 5);
                wingOffset.add(makeMesh(`wing_rib_${ws.key}_${side}_${vi}`, ribGeo, matWingVein));
                ribGeo.dispose();
            }

            const stigmaGeo = makeRoundedBox(sp * 0.14, 0.014 * S, ch * 0.18, 0.004 * S, 2, 2.2);
            const stigmaMesh = makeMesh(`wing_pterostigma_${ws.key}_${side}`, stigmaGeo, matChitinDark);
            stigmaMesh.position.set(sgn * sp * 0.80, 0.012 * S, ws.sweepZ * 0.84 + ch * 0.25);
            wingOffset.add(stigmaMesh);
            stigmaGeo.dispose();

            if (hasFullScout && ws.key === 'fore') {
                const claspGeo = makeRoundedBox(0.055 * S, 0.036 * S, 0.068 * S, 0.010 * S, 2, 2.2);
                const clasp = makeMesh(`wing_brass_clasp_${side}`, claspGeo, matBrass);
                clasp.position.set(sgn * 0.05 * S, 0.008 * S, 0.01 * S);
                wingOffset.add(clasp);
                claspGeo.dispose();
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matChitin, {
        scale: S,
        style: 'terrestrial',
        name: 'dragonfly_abdomen',
        length: L.abdomenLen,
        droopY: -0.05 * S,
        rBase: 0.105 * S,
        rMid: 0.070 * S,
        rTip: 0.048 * S,
        boneCount: 4,
        bonePrefix: 'tail',
        tubularSeg: lodSeg(18, 12),
        radialSeg: lodSeg(12, 8)
    });
    markNamedPart(tailRes.tailPivot);
    for (let bi = 0; bi < tailRes.bones.length; bi++) {
        const b = tailRes.bones[bi];
        registerJoint(b, {
            role: 'tail_swim',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'y'],
            limitsDeg: { x: [-18, 18], y: [-24, 24] }
        });
        const rSeg = (0.098 - bi * 0.014) * S;
        const ringGeo = makeLatheProfile([
            [0, -0.022 * S], [rSeg * 0.92, -0.022 * S], [rSeg * 1.12, 0], [rSeg * 0.92, 0.022 * S], [0, 0.022 * S]
        ], lodSeg(12, 8));
        const ringMesh = makeMesh(`abdomen_tergite_${bi + 1}`, ringGeo, matChitinDark);
        ringMesh.rotation.x = Math.PI * 0.5;
        ringMesh.position.set(0, 0, -0.04 * S);
        b.add(ringMesh);
        ringGeo.dispose();

        const pip = makeMesh(`abdomen_glow_pip_${bi + 1}`, makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), matGlow, false);
        pip.position.set(0, rSeg * 0.98, -0.04 * S);
        b.add(pip);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cercusGeo = makeTaperedTube([
            [sgn * 0.016 * S, 0.008 * S, 0.02 * S],
            [sgn * 0.052 * S, 0.012 * S, -0.08 * S],
            [sgn * 0.032 * S, 0.004 * S, -0.17 * S]
        ], [0.016 * S, 0.013 * S, 0.005 * S], 8, 6);
        tailRes.tipBone.add(makeMesh(`abdomen_cercus_${tag}`, cercusGeo, matChitinDark));
        cercusGeo.dispose();
    }

    const legZOffsets = [L.halfThorax * 0.44, L.halfThorax * 0.04, -L.halfThorax * 0.34];
    for (let li = 0; li < 3; li++) {
        const zLeg = legZOffsets[li];
        const sLeg = torsoSpec.evalAtZ(zLeg);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const coxaPos = [sgn * (sLeg.rx * 0.58), sLeg.botY + 0.035 * S, zLeg];
            const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}${li + 1}_pivot`, bodyPivot, coxaPos, {
                role: 'insect_leg',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-25, 25] }
            }));
            const fwdSweep = (1 - li) * 0.09 * S;
            const femurEnd = [sgn * 0.13 * S, -L.legUpperLen * 0.62, fwdSweep + 0.04 * S];
            const tibiaEnd = [sgn * 0.08 * S, -(L.legUpperLen * 0.62 + L.legLowerLen * 0.78), fwdSweep + 0.14 * S];
            const legPts = [[0, 0.02 * S, 0], femurEnd, tibiaEnd];
            const legGeo = makeTaperedTube(legPts, [0.024 * S, 0.018 * S, 0.010 * S], 10, 6);
            legPivot.add(makeMesh(`insect_leg_${side}${li + 1}`, legGeo, matChitinDark));
            legGeo.dispose();

            const kneeGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.02 });
            const kneeMesh = makeMesh(`insect_knee_${side}${li + 1}`, kneeGeo, matChitin);
            kneeMesh.position.set(femurEnd[0], femurEnd[1], femurEnd[2]);
            legPivot.add(kneeMesh);
            kneeGeo.dispose();

            const clawGeo = makeTaperedTube([
                [tibiaEnd[0], tibiaEnd[1], tibiaEnd[2]],
                [tibiaEnd[0] - sgn * 0.015 * S, tibiaEnd[1] - 0.022 * S, tibiaEnd[2] + 0.035 * S]
            ], [0.008 * S, 0.003 * S], 5, 5);
            legPivot.add(makeMesh(`insect_claw_${side}${li + 1}`, clawGeo, matBrass));
            clawGeo.dispose();
        }
    }

    const saddleSeatY = sMid.topY + 0.035 * S;
    if (hasHarness) {
        const padGeo = makeConformedSaddlePad(torsoSpec, -L.halfThorax * 0.56, L.halfThorax * 0.44, {
            segZ: 10, segA: 14, spanAngleDeg: 146, thickness: 0.024 * S, clearance: 0.010 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('scout_saddle_pad', padGeo, matLeather)));
        padGeo.dispose();

        const pommelGeo = makeRoundedBox(0.18 * S, 0.095 * S, 0.068 * S, 0.022 * S, 2, 2.3, 0.85);
        const pommel = makeMesh('scout_saddle_pommel', pommelGeo, matLeather);
        pommel.position.set(0, sFront.topY + 0.042 * S, L.halfThorax * 0.34);
        pommel.rotation.x = -0.22;
        bodyPivot.add(pommel);
        pommelGeo.dispose();

        const cantleGeo = makeRoundedBox(0.20 * S, 0.11 * S, 0.065 * S, 0.024 * S, 2, 2.3, 0.90);
        const cantle = makeMesh('scout_saddle_cantle', cantleGeo, matLeather);
        cantle.position.set(0, sRear.topY + 0.048 * S, -L.halfThorax * 0.44);
        cantle.rotation.x = 0.28;
        bodyPivot.add(cantle);
        cantleGeo.dispose();

        const gripBarGeo = makeLatheProfile([
            [0, -0.11 * S], [0.015 * S, -0.11 * S], [0.015 * S, 0.11 * S], [0, 0.11 * S]
        ], 8);
        const gripBar = makeMesh('scout_reins_bar', gripBarGeo, matBrass);
        gripBar.rotation.z = Math.PI * 0.5;
        gripBar.position.set(0, sFront.topY + 0.085 * S, L.halfThorax * 0.36);
        bodyPivot.add(gripBar);
        gripBarGeo.dispose();

        const cinchPts = [];
        for (let ci = 0; ci <= 12; ci++) {
            const ang = (-180 + ci * 30) * Math.PI / 180;
            cinchPts.push(torsoSpec.evalSurfaceAt(-0.02 * S, ang, 0.016 * S));
        }
        const cinchGeo = makeTaperedTube(cinchPts, 0.015 * S, 20, 6, { profile: 'strap', closed: true });
        bodyPivot.add(makeMesh('scout_girth_cinch', cinchGeo, matLeather));
        cinchGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const topPt = torsoSpec.evalSurfaceAt(0.02 * S, sgn * (68 * Math.PI / 180), 0.018 * S);
            const stirrupY = sMid.botY + 0.02 * S;
            makeStrutBetween(`stirrup_strap_${tag}`, topPt, [sgn * (sMid.rx + 0.055 * S), stirrupY + 0.04 * S, 0.02 * S], 0.009 * S, matLeather, {
                embed: 0.012 * S, parent: bodyPivot
            });
            const stirrupGeo = makeRoundedBox(0.024 * S, 0.065 * S, 0.062 * S, 0.008 * S, 2, 2.2);
            const stirrup = makeMesh(`scout_stirrup_${tag}`, stirrupGeo, matBrass);
            stirrup.position.set(sgn * (sMid.rx + 0.055 * S), stirrupY, 0.02 * S);
            bodyPivot.add(stirrup);
            stirrupGeo.dispose();
        }
    }

    if (hasFullScout) {
        buildSaddleBedroll('scout_bedroll', torsoSpec, {
            cloth: matCloth,
            strap: matLeather,
            buckle: matBrass
        }, {
            scale: S,
            placement: 'flank_longitudinal',
            side: 'r',
            zCenter: -L.halfThorax * 0.36,
            angRad: -62 * Math.PI / 180,
            radius: 0.054 * S,
            length: 0.28 * S,
            strapCount: 2,
            parent: bodyPivot
        });

        const satchelPt = torsoSpec.evalSurfaceAt(-L.halfThorax * 0.34, 66 * Math.PI / 180, 0.042 * S);
        const satchelGeo = makeRoundedBox(0.095 * S, 0.145 * S, 0.175 * S, 0.022 * S, 2, 2.3);
        const satchelMesh = markNamedPart(makeMesh('scout_satchel_l', satchelGeo, matLeather));
        satchelMesh.position.set(satchelPt[0], satchelPt[1], satchelPt[2]);
        satchelMesh.rotation.z = -0.32;
        bodyPivot.add(satchelMesh);
        satchelGeo.dispose();

        const claspGeo = makeRoundedBox(0.018 * S, 0.036 * S, 0.042 * S, 0.006 * S, 2, 2.1);
        const clasp = makeMesh('scout_satchel_buckle_l', claspGeo, matBrass);
        clasp.position.set(0.048 * S, -0.01 * S, 0);
        satchelMesh.add(clasp);
        claspGeo.dispose();

        mountSurfaceDecal('scout_guild_crest_decal', satchelMesh, matScoutCrest, [0.105 * S, 0.105 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, offsetUV: [0, 0.012 * S]
        });

        const lanternAnchor = [0.135 * S, sFront.topY + 0.065 * S, L.halfThorax * 0.42];
        const lanternGroup = makeGroup('scout_lantern_assembly');
        lanternGroup.position.set(lanternAnchor[0], lanternAnchor[1], lanternAnchor[2]);
        bodyPivot.add(lanternGroup);

        makeStrutBetween('lantern_arm_bracket', [0.06 * S, sFront.topY + 0.045 * S, L.halfThorax * 0.35], lanternAnchor, 0.010 * S, matBrass, {
            embed: 0.014 * S, parent: bodyPivot
        });

        const rLantern = 0.046 * S;
        const lanternCapGeo = makeLatheProfile([
            [0, -0.055 * S], [rLantern * 0.85, -0.055 * S], [rLantern, -0.038 * S],
            [rLantern * 0.68, -0.038 * S], [rLantern * 0.68, 0.038 * S],
            [rLantern * 1.12, 0.038 * S], [rLantern * 0.45, 0.072 * S], [0, 0.078 * S]
        ], 10);
        const lanternFrame = makeMesh('scout_lantern_frame', lanternCapGeo, matBrass);
        lanternFrame.position.set(0, -0.055 * S, 0);
        lanternGroup.add(lanternFrame);
        lanternCapGeo.dispose();

        const lanternCore = makeMesh('scout_lantern_core', makeFaceted(new THREE.OctahedronGeometry(rLantern * 0.66, 0)), matGlow, false);
        lanternCore.position.set(0, -0.055 * S, 0);
        lanternGroup.add(lanternCore);

        const spyGeo = makeLatheProfile([
            [0, -0.10 * S], [0.022 * S, -0.10 * S], [0.026 * S, 0.02 * S], [0.032 * S, 0.11 * S], [0, 0.11 * S]
        ], 10);
        const spyglass = makeMesh('scout_spyglass_tube', spyGeo, matBrass);
        spyglass.rotation.x = Math.PI * 0.5;
        spyglass.position.set(-0.115 * S, sFront.topY + 0.035 * S, L.halfThorax * 0.28);
        bodyPivot.add(spyglass);
        spyGeo.dispose();
    }

    addSocket('rider_seat', bodyPivot, [0, saddleSeatY, -0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headPivot, [0, 0.145 * S, L.headLen * 0.30], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.05 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddlebag_l', bodyPivot, [sMid.rx + 0.06 * S, sMid.cy, -L.halfThorax * 0.34], [0, Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('reins_anchor', bodyPivot, [0, sFront.topY + 0.085 * S, L.halfThorax * 0.36], [0, 0, 0], { accepts: ['reins_anchor'] });

    addAutoCollider(thoraxMesh, { name: 'col_dragonfly_thorax', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addCollider({
        name: 'col_dragonfly_abdomen',
        type: 'capsule',
        parentNode: tailRes.tailPivot,
        center: [0, -0.02 * S, -L.abdomenLen * 0.5],
        radius: 0.095 * S,
        height: L.abdomenLen,
        axis: 'z',
        layer: 'creature'
    });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        addCollider({
            name: `col_wing_${side}`,
            type: 'box',
            parentNode: wingPivots[`fore_${side}`],
            center: [sgn * L.foreWingLen * 0.50, 0.01 * S, -0.04 * S],
            halfExtents: [L.foreWingLen * 0.48, 0.03 * S, L.foreWingChord * 0.55],
            rot: [0, 0, sgn * 0.12],
            layer: 'creature'
        });
    }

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
            legLength: Number((L.legUpperLen + L.legLowerLen).toFixed(4)),
            hipHeight: Number(L.hipHeight.toFixed(4)),
            stridePhaseCount: 3
        }
    });
}