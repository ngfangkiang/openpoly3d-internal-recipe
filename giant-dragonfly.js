// Asset: giant_dragonfly | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 2C aquatic_flyer | Rig: aquatic_flyer | Pivot: center (locked)
// Features: 4 articulated airfoil wings, segmented bioluminescent abdomen, 6 jointed raptorial legs, optional rider harness

export const meta = {
    id: 'giant_dragonfly',
    name: 'Giant Dragonfly',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'hover_mount', 'bioluminescent_abdomen'],
    sceneTags: ['insect', 'dragonfly', 'flyer', 'creature', 'nature', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_darner', options: ['emerald_darner', 'amber_skimmer', 'sapphire_emperor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 2.10, min: 1.70, max: 2.50, step: 0.20 },
        abdomenLength: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.55, step: 0.15 },
        hasRiderHarness: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Darner', values: { colorway: 'emerald_darner', accentColor: '', wingSpan: 2.10, abdomenLength: 1.25, hasRiderHarness: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Marsh Skimmer', values: { colorway: 'amber_skimmer', accentColor: '', wingSpan: 1.70, abdomenLength: 0.95, hasRiderHarness: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Emperor Sky-Mount', values: { colorway: 'sapphire_emperor', accentColor: '', wingSpan: 2.50, abdomenLength: 1.55, hasRiderHarness: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Biolume', values: { colorway: 'emerald_darner', accentColor: '#00E5FF', wingSpan: 2.10, abdomenLength: 1.40, hasRiderHarness: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Courier Harness', values: { colorway: 'amber_skimmer', accentColor: '#FF9E2C', wingSpan: 2.30, abdomenLength: 1.10, hasRiderHarness: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['giant_stag_beetle', 'giant_honeybee', 'glowing_lotus_lilypad', 'forest_sprite_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureTail, makeConformedSaddlePad, buildSaddleBedroll,
        makeLoftSurface, makeTaperedTube, makeLatheProfile, makeRoundedBox,
        makeCurvedPatch, makeSmoothBlob, makeFaceted,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_darner', 'amber_skimmer', 'sapphire_emperor'], 'emerald_darner');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanVal = clamp(options.wingSpan, 1.70, 2.50, 2.10);
    const abdomenLenVal = clamp(options.abdomenLength, 0.95, 1.55, 1.25);
    const hasRiderHarness = Boolean(options.hasRiderHarness);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        wingSpan: wingSpanVal,
        abdomenLength: abdomenLenVal,
        hasRiderHarness,
        nightMode,
        scale: S
    });

    const PALETTES = {
        emerald_darner: {
            chitin: '#1F7A6E',
            dark: '#16353B',
            belly: '#7FB5A4',
            wing: '#B8F2E6',
            eye: '#1BA89C',
            brass: '#D4A24C',
            leather: '#5A3A22',
            glow: '#00E5FF'
        },
        amber_skimmer: {
            chitin: '#C96A2B',
            dark: '#4A2516',
            belly: '#E8B87D',
            wing: '#FFE6B3',
            eye: '#D97B29',
            brass: '#D4A24C',
            leather: '#4E2F1B',
            glow: '#FF9E2C'
        },
        sapphire_emperor: {
            chitin: '#2656A8',
            dark: '#192547',
            belly: '#7FA2D9',
            wing: '#C7E2FF',
            eye: '#387BE0',
            brass: '#D9B15F',
            leather: '#4A3123',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_darner;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        thoraxLen: 0.64 * S,
        halfThorax: 0.32 * S,
        thoraxRx: 0.19 * S,
        thoraxRy: 0.21 * S,
        headLen: 0.34 * S,
        wingSpan: wingSpanVal * S,
        halfWingSpan: wingSpanVal * 0.5 * S,
        foreChord: 0.23 * S,
        hindChord: 0.27 * S,
        abdomenLen: abdomenLenVal * S,
        femurLen: 0.20 * S,
        tibiaLen: 0.24 * S,
        legLength: 0.44 * S,
        hipHeight: 0.36 * S
    });

    const matChitin = makeMat('mat_chitin_primary', 'primary_surface', {
        color: pal.chitin, roughness: 0.34, metalness: 0.46, hdrMetalness: 0.72, hdrClearcoat: 0.60, microKind: 'scales'
    });
    const matDark = makeMat('mat_chitin_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.48, metalness: 0.24, microKind: 'horn_bone'
    });
    const matBelly = makeMat('mat_chitin_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.68, metalness: 0.05, microKind: 'hide_wrinkle'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86
    });
    const matLeather = makeMat('mat_leather_harness', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matEye = makeMat('mat_compound_eye', 'glass_clear', {
        color: pal.eye, roughness: 0.10, metalness: 0.32, hdrClearcoat: 1.0
    });
    const matWing = makeMat('mat_wing_membrane', 'glass_clear', {
        color: pal.wing, roughness: 0.12, metalness: 0.16,
        transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bio_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_darner;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chitin_primary) matByName.mat_chitin_primary.color.set(p.chitin);
        if (matByName.mat_chitin_dark) matByName.mat_chitin_dark.color.set(p.dark);
        if (matByName.mat_chitin_belly) matByName.mat_chitin_belly.color.set(p.belly);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_leather_harness) matByName.mat_leather_harness.color.set(p.leather);
        if (matByName.mat_compound_eye) matByName.mat_compound_eye.color.set(p.eye);
        if (matByName.mat_wing_membrane) matByName.mat_wing_membrane.color.set(p.wing);
        if (matByName.mat_bio_glow) {
            matByName.mat_bio_glow.color.set(g);
            setDayEmissive(matByName.mat_bio_glow, g, 0.38);
            setNightEmissive(matByName.mat_bio_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-28, 28] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.thoraxLen, L.thoraxRx, L.thoraxRy, 0.82, 0.68, 0.024 * S, {
        dorsalRidge: 0.14, sternalKeel: 0.16, bellyFlat: 0.12
    });
    const torsoMesh = markNamedPart(makeMesh('dragonfly_thorax', torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 14 }), matChitin));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.24, L.thoraxLen * 0.60, 0.010 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const bellyMesh = makeMesh('dragonfly_sternum', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const pronotumGeo = makeLatheProfile([
        [0, -0.055 * S], [0.125 * S, -0.055 * S], [0.145 * S, -0.015 * S],
        [0.132 * S, 0.035 * S], [0.105 * S, 0.055 * S], [0, 0.055 * S]
    ], 12);
    const pronotumMesh = makeMesh('dragonfly_pronotum_collar', pronotumGeo, matDark);
    pronotumMesh.rotation.x = Math.PI * 0.5;
    pronotumMesh.position.set(0, 0.015 * S, L.halfThorax * 0.78);
    bodyPivot.add(pronotumMesh);
    pronotumGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const zPlate = (0.14 - i * 0.15) * S;
        const sl = torsoSpec.evalAtZ(zPlate);
        const plateGeo = makeRoundedBox(sl.rx * 1.32, 0.038 * S, 0.115 * S, 0.012 * S, { segments: 2, smoothness: 2.3 });
        const plateMesh = makeMesh(`thorax_tergite_${i + 1}`, plateGeo, i === 1 ? matDark : matChitin);
        plateMesh.position.set(0, sl.topY - 0.008 * S, zPlate);
        plateMesh.rotation.x = 0.08 - i * 0.06;
        bodyPivot.add(plateMesh);
        plateGeo.dispose();
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let r = 0; r < 2; r++) {
            const zRib = (0.09 - r * 0.18) * S;
            const pt = torsoSpec.evalSurfaceAt(zRib, sgn * (92 * Math.PI / 180), 0.004 * S);
            const ribGeo = makeTaperedTube(
                [[0, 0.068 * S, 0.025 * S], [sgn * 0.014 * S, 0, 0], [0, -0.068 * S, -0.025 * S]],
                [0.009 * S, 0.015 * S, 0.009 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
            );
            const ribMesh = makeMesh(`thorax_pleurite_${tag}_${r + 1}`, ribGeo, matBrass);
            ribMesh.position.set(pt[0], pt[1], pt[2]);
            bodyPivot.add(ribMesh);
            ribGeo.dispose();
        }
    }

    const amberPt = torsoSpec.evalSurfaceAt(-L.halfThorax * 0.25, 62 * Math.PI / 180, 0.008 * S);
    const amberGeo = makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0));
    const amberMesh = makeMesh('asymmetric_dew_amber_l', amberGeo, matGlow, false);
    amberMesh.position.set(amberPt[0], amberPt[1], amberPt[2]);
    amberMesh.rotation.set(0.35, 0.4, -0.25);
    bodyPivot.add(amberMesh);

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.025 * S, L.halfThorax - 0.025 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-40, 40], z: [-18, 18] }
    }));

    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: 0.34 * S,
        craniumH: 0.27 * S,
        snoutW: 0.18 * S,
        snoutH: 0.14 * S,
        snoutDrop: 0.04 * S
    };
    const headMesh = markNamedPart(makeMesh('dragonfly_head', makeCreatureHeadLoft(headSpec), matChitin));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matChitin, trim: matDark, horn: matBrass
    }, { archetypeRole: 'arthropod_insect', irisColor: glowHex, jawOpenRatio: 0.10 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeDomeGeo = makeSmoothBlob(0.118 * S, { wSeg: 12, hSeg: 10, amp: 0.015, scaleX: 0.82, scaleY: 1.08, scaleZ: 1.02 });
        const eyeDome = makeMesh(`compound_eye_dome_${tag}`, eyeDomeGeo, matEye);
        eyeDome.position.set(sgn * 0.115 * S, 0.032 * S, 0.095 * S);
        eyeDome.rotation.y = sgn * 0.24;
        headPivot.add(eyeDome);
        eyeDomeGeo.dispose();

        const rimGeo = makeTaperedTube(
            [[sgn * 0.04 * S, 0.128 * S, 0.06 * S], [sgn * 0.135 * S, 0.118 * S, 0.125 * S], [sgn * 0.168 * S, 0.015 * S, 0.155 * S]],
            [0.011 * S, 0.014 * S, 0.010 * S], 8, 6
        );
        headPivot.add(makeMesh(`eye_brow_rim_${tag}`, rimGeo, matDark));
        rimGeo.dispose();

        const antTilt = sgn > 0 ? 0.03 * S : -0.015 * S;
        const antGeo = makeTaperedTube(
            [
                [sgn * 0.048 * S, 0.068 * S, 0.175 * S],
                [sgn * 0.098 * S, 0.115 * S + antTilt, 0.265 * S],
                [sgn * 0.155 * S, 0.092 * S + antTilt, 0.345 * S]
            ],
            [0.010 * S, 0.007 * S, 0.004 * S], 8, 6
        );
        headPivot.add(makeMesh(`dragonfly_antenna_${tag}`, antGeo, matDark));
        antGeo.dispose();
    }

    for (let o = -1; o <= 1; o++) {
        const ocellusGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
        const ocellus = makeMesh(`head_ocellus_${o + 2}`, ocellusGeo, matGlow, false);
        ocellus.position.set(o * 0.036 * S, 0.122 * S, 0.145 * S + (o === 0 ? 0.018 * S : 0));
        headPivot.add(ocellus);
    }

    const wingConfigs = [
        { pair: 'fore', zRoot: 0.10 * S, yRoot: L.thoraxRy * 0.68, span: L.halfWingSpan, chord: L.foreChord, sweepY: 0.08, dihedralZ: 0.14, pitchX: -0.08 },
        { pair: 'hind', zRoot: -0.09 * S, yRoot: L.thoraxRy * 0.60, span: L.halfWingSpan * 0.94, chord: L.hindChord, sweepY: -0.16, dihedralZ: 0.06, pitchX: -0.04 }
    ];

    const wingPivots = {};
    for (const cfg of wingConfigs) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pivotName = cfg.pair === 'fore' ? `wing_${side}_pivot` : `wing_hind_${side}_pivot`;
            const wPivot = markNamedPart(mountPivotAtLocal(
                pivotName,
                bodyPivot,
                [sgn * L.thoraxRx * 0.72, cfg.yRoot, cfg.zRoot],
                {
                    role: 'insect_wing',
                    order: 'XYZ',
                    axes: ['x', 'y', 'z'],
                    limitsDeg: { x: [-35, 35], y: [-20, 20], z: [-50, 50] }
                }
            ));
            wingPivots[pivotName] = wPivot;

            const wOffset = makeOffsetGroup(wPivot, `${pivotName}_offset`, {
                rot: [cfg.pitchX, sgn * cfg.sweepY, sgn * cfg.dihedralZ],
                pos: [0, 0, 0]
            });

            const socketGeo = new THREE.SphereGeometry(0.032 * S, 8, 6);
            const socketMesh = makeMesh(`${cfg.pair}_wing_socket_${side}`, socketGeo, matDark);
            socketMesh.position.set(-sgn * 0.012 * S, 0, 0);
            wOffset.add(socketMesh);

            const sp = cfg.span;
            const ch = cfg.chord;
            const wingPath = [
                [-sgn * 0.02 * S, 0, 0],
                [sgn * sp * 0.25, 0.012 * S, 0.015 * S],
                [sgn * sp * 0.58, 0.018 * S, 0.008 * S],
                [sgn * sp * 0.86, 0.010 * S, -0.012 * S],
                [sgn * sp, 0, -0.028 * S]
            ];
            const wingStations = [
                { t: 0.0, profile: 'airfoil', thickness: 0.016 * S, chord: ch * 0.42 },
                { t: 0.25, profile: 'airfoil', thickness: 0.014 * S, chord: ch * 0.96 },
                { t: 0.58, profile: 'airfoil', thickness: 0.011 * S, chord: ch * 1.04 },
                { t: 0.86, profile: 'airfoil', thickness: 0.008 * S, chord: ch * 0.72 },
                { t: 1.0, profile: 'airfoil', thickness: 0.005 * S, chord: ch * 0.20 }
            ];
            const wingGeo = makeLoftSurface(wingPath, wingStations, {
                tubularSeg: 14, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
            });
            const wingMesh = makeMesh(`${cfg.pair}_wing_membrane_${side}`, wingGeo, matWing, false);
            wingMesh.receiveShadow = false;
            wOffset.add(wingMesh);
            wingGeo.dispose();

            const costaGeo = makeTaperedTube(
                [
                    [-sgn * 0.02 * S, 0.004 * S, ch * 0.16],
                    [sgn * sp * 0.30, 0.016 * S, ch * 0.36],
                    [sgn * sp * 0.65, 0.020 * S, ch * 0.34],
                    [sgn * sp * 0.96, 0.006 * S, ch * 0.08]
                ],
                [0.012 * S, 0.010 * S, 0.008 * S, 0.005 * S], 10, 6
            );
            wOffset.add(makeMesh(`${cfg.pair}_wing_costa_${side}`, costaGeo, matDark));
            costaGeo.dispose();

            const veinMidGeo = makeTaperedTube(
                [
                    [0, 0.002 * S, 0],
                    [sgn * sp * 0.45, 0.014 * S, -ch * 0.04],
                    [sgn * sp * 0.84, 0.008 * S, -ch * 0.14]
                ],
                [0.008 * S, 0.006 * S, 0.004 * S], 8, 5
            );
            wOffset.add(makeMesh(`${cfg.pair}_wing_vein_${side}`, veinMidGeo, matBrass));
            veinMidGeo.dispose();

            const stigmaGeo = makeRoundedBox(sp * 0.14, 0.014 * S, ch * 0.22, 0.004 * S, { segments: 1 });
            const stigmaMesh = makeMesh(`${cfg.pair}_wing_stigma_${side}`, stigmaGeo, matGlow, false);
            stigmaMesh.position.set(sgn * sp * 0.78, 0.013 * S, ch * 0.24);
            stigmaMesh.rotation.y = -sgn * 0.14;
            wOffset.add(stigmaMesh);
            stigmaGeo.dispose();
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matChitin, {
        scale: S,
        style: 'terrestrial',
        name: 'dragonfly_abdomen',
        zAttach: -L.halfThorax * 0.78,
        length: L.abdomenLen,
        droopY: -0.055 * S,
        rBase: 0.092 * S,
        rMid: 0.068 * S,
        rTip: 0.052 * S,
        boneCount: 4,
        bonePrefix: 'tail',
        tubularSeg: 16,
        radialSeg: 10
    });
    markNamedPart(tailRes.tailPivot);

    const segRadii = [0.094 * S, 0.080 * S, 0.070 * S, 0.060 * S];
    for (let i = 0; i < tailRes.bones.length; i++) {
        const b = tailRes.bones[i];
        registerJoint(b, {
            role: 'abdomen_flex', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-24, 24], y: [-28, 28] }
        });
        const rSeg = segRadii[i] || 0.062 * S;
        const ringGeo = makeLatheProfile([
            [0, -0.032 * S], [rSeg * 0.96, -0.032 * S], [rSeg * 1.12, 0],
            [rSeg * 0.98, 0.032 * S], [0, 0.032 * S]
        ], 10);
        const ringMesh = makeMesh(`abdomen_tergite_${i + 1}`, ringGeo, i % 2 === 0 ? matDark : matBrass);
        ringMesh.rotation.x = Math.PI * 0.5;
        ringMesh.position.set(0, 0, -0.06 * S);
        b.add(ringMesh);
        ringGeo.dispose();

        if (i >= 1) {
            const bandGeo = makeLatheProfile([
                [0, -0.016 * S], [rSeg * 1.04, -0.016 * S], [rSeg * 1.08, 0],
                [rSeg * 1.04, 0.016 * S], [0, 0.016 * S]
            ], 10);
            const bandMesh = makeMesh(`abdomen_biolume_band_${i}`, bandGeo, matGlow, false);
            bandMesh.rotation.x = Math.PI * 0.5;
            bandMesh.position.set(0, 0.004 * S, -0.14 * S);
            b.add(bandMesh);
            bandGeo.dispose();
        }
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cercusGeo = makeTaperedTube(
            [[sgn * 0.018 * S, 0.008 * S, 0.02 * S], [sgn * 0.048 * S, 0.018 * S, -0.095 * S], [sgn * 0.028 * S, 0.004 * S, -0.195 * S]],
            [0.018 * S, 0.014 * S, 0.006 * S], 8, 6
        );
        tailRes.tipBone.add(makeMesh(`abdomen_cercus_${tag}`, cercusGeo, matDark));
        cercusGeo.dispose();
    }
    const epiproctGeo = makeRoundedBox(0.034 * S, 0.022 * S, 0.11 * S, 0.008 * S, { segments: 1 });
    const epiproct = makeMesh('abdomen_epiproct', epiproctGeo, matBrass);
    epiproct.position.set(0, -0.012 * S, -0.045 * S);
    tailRes.tipBone.add(epiproct);
    epiproctGeo.dispose();

    const legSpecs = [
        { idx: 1, z: 0.15 * S, femurYaw: 0.42, femurPitch: 0.45, kneeBend: -1.15, scaleLen: 0.86 },
        { idx: 2, z: 0.01 * S, femurYaw: 0.06, femurPitch: 0.35, kneeBend: -1.05, scaleLen: 1.00 },
        { idx: 3, z: -0.13 * S, femurYaw: -0.34, femurPitch: 0.26, kneeBend: -0.95, scaleLen: 1.14 }
    ];

    for (const ls of legSpecs) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const coxaPos = [sgn * L.thoraxRx * 0.56, -L.thoraxRy * 0.66, ls.z];
            const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}${ls.idx}_pivot`, bodyPivot, coxaPos, {
                role: 'insect_leg_coxa',
                order: 'XYZ',
                axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-35, 35], y: [-30, 30], z: [-40, 40] }
            }));

            const femurL = L.femurLen * ls.scaleLen;
            const tibiaL = L.tibiaLen * ls.scaleLen;
            const legOffset = makeOffsetGroup(legPivot, `leg_${side}${ls.idx}_offset`, {
                rot: [ls.femurPitch, sgn * ls.femurYaw, sgn * 0.55],
                pos: [0, 0, 0]
            });

            const coxaGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
            legOffset.add(makeMesh(`leg_coxa_${side}${ls.idx}`, coxaGeo, matDark));

            const femurGeo = makeTaperedTube(
                [[0, 0.015 * S, 0], [sgn * 0.025 * S, -femurL * 0.52, 0.012 * S], [0, -femurL, 0]],
                [0.022 * S, 0.018 * S, 0.014 * S], 6, 6
            );
            legOffset.add(makeMesh(`leg_femur_${side}${ls.idx}`, femurGeo, matChitin));
            femurGeo.dispose();

            const kneePivot = mountPivotAtLocal(`leg_${side}${ls.idx}_knee_pivot`, legOffset, [0, -femurL, 0], {
                role: 'insect_leg_knee',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-90, 25], z: [-35, 35] }
            });
            const kneeOffset = makeOffsetGroup(kneePivot, `leg_${side}${ls.idx}_knee_offset`, {
                rot: [ls.kneeBend, 0, -sgn * 0.48],
                pos: [0, 0, 0]
            });

            const tibiaGeo = makeTaperedTube(
                [[0, 0.010 * S, 0], [-sgn * 0.015 * S, -tibiaL * 0.55, 0.020 * S], [-sgn * 0.022 * S, -tibiaL, 0.055 * S]],
                [0.013 * S, 0.010 * S, 0.005 * S], 6, 6
            );
            kneeOffset.add(makeMesh(`leg_tibia_${side}${ls.idx}`, tibiaGeo, matDark));
            tibiaGeo.dispose();
        }
    }

    if (hasRiderHarness) {
        const padGeo = makeConformedSaddlePad(torsoSpec, -L.halfThorax * 0.44, L.halfThorax * 0.34, {
            segZ: 10, segA: 12, spanAngleDeg: 145, thickness: 0.022 * S, clearance: 0.008 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('dragonfly_saddle_pad', padGeo, matLeather)));
        padGeo.dispose();

        const sCantle = torsoSpec.evalAtZ(-L.halfThorax * 0.36);
        const cantleGeo = makeRoundedBox(0.20 * S, 0.09 * S, 0.055 * S, 0.016 * S, { segments: 2 });
        const cantle = makeMesh('saddle_cantle', cantleGeo, matLeather);
        cantle.position.set(0, sCantle.topY + 0.042 * S, -L.halfThorax * 0.36);
        cantle.rotation.x = -0.28;
        bodyPivot.add(cantle);
        cantleGeo.dispose();

        const sPommel = torsoSpec.evalAtZ(L.halfThorax * 0.28);
        const pommelGeo = makeRoundedBox(0.15 * S, 0.075 * S, 0.050 * S, 0.015 * S, { segments: 2 });
        const pommel = makeMesh('saddle_pommel', pommelGeo, matBrass);
        pommel.position.set(0, sPommel.topY + 0.036 * S, L.halfThorax * 0.28);
        pommel.rotation.x = 0.22;
        bodyPivot.add(pommel);
        pommelGeo.dispose();

        buildSaddleBedroll('dragonfly_saddle_roll', torsoSpec, {
            cloth: matDark, strap: matLeather, buckle: matBrass
        }, {
            scale: S, placement: 'flank_longitudinal', side: 'r', zCenter: -L.halfThorax * 0.30, parent: bodyPivot
        });
    }

    addSocket('head_top', headPivot, [0, 0.145 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.03 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, [0, L.thoraxRy + 0.045 * S, -0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'backpack'] });

    addAutoCollider(torsoMesh, { name: 'col_dragonfly_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    if (wingPivots.wing_l_pivot) addAutoCollider(wingPivots.wing_l_pivot, { name: 'col_wing_l', type: 'box', parentNode: wingPivots.wing_l_pivot, layer: 'creature' });
    if (wingPivots.wing_r_pivot) addAutoCollider(wingPivots.wing_r_pivot, { name: 'col_wing_r', type: 'box', parentNode: wingPivots.wing_r_pivot, layer: 'creature' });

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
            legLength: Number(L.legLength.toFixed(4)),
            hipHeight: Number(L.hipHeight.toFixed(4)),
            stridePhaseCount: 3
        }
    });
}