// Asset: skeleton_anatomy_model | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Anatomical teaching skeleton on 5-star rolling stand with articulated skull, jaw, arms, and telemetry plaque.
// Archetype: web3d_showcase | RigClass: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'skeleton_anatomy_model',
    name: 'Anatomical Skeleton Model',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'educational_display', 'articulated_anatomy'],
    sceneTags: ['science', 'edu', 'anatomy', 'skeleton', 'medical', 'classroom', 'clinical_lab', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_ivory', options: ['clinical_ivory', 'museum_aged', 'xray_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        postureWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.86, max: 1.16, step: 0.06 },
        hasMuscleHighlight: { type: 'boolean', group: 'structure', default: true },
        hasLabelStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.18, step: 0.06 }
    },
    presets: {
        default_hero: {
            label: 'Clinical Teaching Model',
            values: { colorway: 'clinical_ivory', accentColor: '', postureWidth: 1.0, hasMuscleHighlight: true, hasLabelStand: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Study Skeleton',
            values: { colorway: 'clinical_ivory', accentColor: '', postureWidth: 0.88, hasMuscleHighlight: false, hasLabelStand: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Museum Specimen',
            values: { colorway: 'museum_aged', accentColor: '', postureWidth: 1.14, hasMuscleHighlight: true, hasLabelStand: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'X-Ray Telemetry Mode',
            values: { colorway: 'xray_cobalt', accentColor: '#00E5FF', postureWidth: 1.04, hasMuscleHighlight: true, hasLabelStand: true, nightMode: true, scale: 1.04 }
        },
        alt_silhouette: {
            label: 'Pure Osteology Stand',
            values: { colorway: 'museum_aged', accentColor: '#FF9E2C', postureWidth: 0.96, hasMuscleHighlight: false, hasLabelStand: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['dna_double_helix_stand', 'human_heart_anatomy_model', 'compound_lab_microscope', 'planetary_orrery_display'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_ivory', 'museum_aged', 'xray_cobalt'], 'clinical_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const postureWidth = clamp(options.postureWidth, 0.86, 1.16, 1.0);
    const hasMuscleHighlight = options.hasMuscleHighlight !== undefined ? Boolean(options.hasMuscleHighlight) : true;
    const hasLabelStand = options.hasLabelStand !== undefined ? Boolean(options.hasLabelStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.82, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, postureWidth, hasMuscleHighlight, hasLabelStand, nightMode, scale: S });

    const PALETTES = {
        clinical_ivory: { bone: '#EDE4D3', cartilage: '#C6D4E0', metal: '#B8C4D0', base: '#2C333E', muscle: '#C93B4B', cavity: '#1E232B', glow: '#00E5FF' },
        museum_aged: { bone: '#D9C39E', cartilage: '#A88E68', metal: '#D4A24C', base: '#3F2D1E', muscle: '#B03A3A', cavity: '#261D16', glow: '#FF9E2C' },
        xray_cobalt: { bone: '#DCEAF6', cartilage: '#4B82D4', metal: '#46505E', base: '#1E242E', muscle: '#2F6FD6', cavity: '#121822', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        pw: postureWidth,
        rWheel: 0.024 * S,
        hubY: 0.088 * S,
        rHub: 0.088 * S,
        legRadius: 0.25 * S,
        poleTopY: 0.69 * S,
        pelvisY: 0.67 * S,
        pelvisHalfW: 0.105 * S * postureWidth,
        spineBotY: 0.70 * S,
        spineTopY: 1.15 * S,
        chestY: 0.96 * S,
        ribHalfW: 0.125 * S * postureWidth,
        ribDepth: 0.095 * S,
        shoulderX: 0.165 * S * postureWidth,
        shoulderY: 1.08 * S,
        humerusLen: 0.22 * S,
        forearmLen: 0.19 * S,
        handLen: 0.085 * S,
        hipX: 0.082 * S * postureWidth,
        hipY: 0.635 * S,
        femurLen: 0.245 * S,
        tibiaLen: 0.225 * S,
        skullY: 1.155 * S,
        rSkull: 0.092 * S,
        skullTopY: 1.35 * S,
        rRing: 0.245 * S * postureWidth
    });

    const matBone = makeMat('mat_bone_primary', 'primary_surface', {
        color: pal.bone, roughness: 0.50, metalness: 0.02,
        microKind: 'horn_bone', aoMode: 'warm', hdrClearcoat: 0.20, hdrClearcoatRoughness: 0.35
    });
    const matCartilage = makeMat('mat_cartilage_trim', 'secondary_trim', {
        color: pal.cartilage, roughness: 0.68, metalness: 0.02, microKind: 'cork', aoMode: 'cool'
    });
    const matMetal = makeMat('mat_stand_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBase = makeMat('mat_base_rubber', 'stone_mineral', {
        color: pal.base, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matMuscle = makeMat('mat_muscle_origin', 'cloth_accent', {
        color: pal.muscle, roughness: 0.58, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCavity = makeMat('mat_cavity_dark', 'secondary_trim', {
        color: pal.cavity, roughness: 0.90, metalness: 0.02
    });
    const matGlow = makeMat('mat_telemetry_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bone_primary) matByName.mat_bone_primary.color.set(p.bone);
        if (matByName.mat_cartilage_trim) matByName.mat_cartilage_trim.color.set(p.cartilage);
        if (matByName.mat_stand_metal) matByName.mat_stand_metal.color.set(p.metal);
        if (matByName.mat_base_rubber) matByName.mat_base_rubber.color.set(p.base);
        if (matByName.mat_muscle_origin) matByName.mat_muscle_origin.color.set(p.muscle);
        if (matByName.mat_cavity_dark) matByName.mat_cavity_dark.color.set(p.cavity);
        if (matByName.mat_telemetry_glow) {
            matByName.mat_telemetry_glow.color.set(g);
            setDayEmissive(matByName.mat_telemetry_glow, g, 0.32);
            setNightEmissive(matByName.mat_telemetry_glow, g, 1.55);
        }
    });

    // ---- 1. Rolling 5-Star Clinical Stand ----
    const standGroup = makeGroup('stand_assembly');
    animGroup.add(standGroup);

    const hubGeo = makeLatheProfile([
        [0, 0],
        [L.rHub * 0.96, 0],
        [L.rHub, 0.012 * S],
        [L.rHub * 0.92, 0.052 * S],
        [L.rHub * 0.52, 0.068 * S],
        [L.rHub * 0.44, 0.086 * S],
        [0, 0.086 * S]
    ], lodSeg(20, 12));
    const standHub = markNamedPart(makeMesh('stand_center_hub', hubGeo, matBase));
    standHub.position.set(0, L.hubY - 0.028 * S, 0);
    standGroup.add(standHub);

    const wheelGeo = makeLatheProfile([
        [0, -0.014 * S],
        [L.rWheel * 0.72, -0.014 * S],
        [L.rWheel, -0.009 * S],
        [L.rWheel, 0.009 * S],
        [L.rWheel * 0.72, 0.014 * S],
        [0, 0.014 * S]
    ], lodSeg(14, 10));
    wheelGeo.rotateZ(Math.PI * 0.5);

    const forkGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.036 * S, 0.006 * S, 2, 2.4);
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + Math.PI * 0.2;
        const dx = Math.sin(ang);
        const dz = Math.cos(ang);
        const tipX = dx * L.legRadius;
        const tipZ = dz * L.legRadius;
        const legMesh = makeStrutBetween(
            `stand_leg_${i + 1}`,
            [dx * (L.rHub * 0.45), L.hubY + 0.008 * S, dz * (L.rHub * 0.45)],
            [tipX, L.rWheel * 2 + 0.012 * S, tipZ],
            [0.016 * S, 0.013 * S],
            matMetal,
            { embed: 0.016 * S, radialSeg: lodSeg(10, 8), parent: standGroup }
        );
        void legMesh;

        const fork = makeMesh(`stand_caster_fork_${i + 1}`, forkGeo, matMetal);
        fork.position.set(tipX, L.rWheel + 0.022 * S, tipZ);
        fork.rotation.y = ang;
        standGroup.add(fork);

        const wheel = makeMesh(`stand_caster_wheel_${i + 1}`, wheelGeo, matBase);
        wheel.position.set(tipX, L.rWheel, tipZ);
        wheel.rotation.y = ang;
        standGroup.add(wheel);
    }
    wheelGeo.dispose();
    forkGeo.dispose();

    const poleMesh = markNamedPart(makeMesh(
        'stand_support_pole',
        makeTaperedTube([[0, L.hubY + 0.02 * S, -0.025 * S], [0, L.poleTopY, -0.055 * S]], [0.017 * S, 0.012 * S], lodSeg(10, 6), lodSeg(12, 8)),
        matMetal
    ));
    standGroup.add(poleMesh);

    const lockCollarGeo = makeLatheProfile([
        [0, 0],
        [0.024 * S, 0],
        [0.027 * S, 0.010 * S],
        [0.027 * S, 0.036 * S],
        [0.022 * S, 0.044 * S],
        [0, 0.044 * S]
    ], lodSeg(14, 10));
    const lockCollar = makeMesh('stand_height_collar', lockCollarGeo, matBase);
    lockCollar.position.set(0, 0.34 * S, -0.038 * S);
    standGroup.add(lockCollar);

    const knobScrew = makeMesh('stand_lock_knob', makeRoundedBox(0.022 * S, 0.022 * S, 0.034 * S, 0.006 * S, 2, 2.5), matMetal);
    knobScrew.position.set(0, 0.362 * S, -0.062 * S);
    standGroup.add(knobScrew);

    const sacralClamp = markNamedPart(makeMesh('stand_sacral_clamp', makeRoundedBox(0.052 * S, 0.055 * S, 0.068 * S, 0.010 * S, 2, 2.5), matMetal));
    sacralClamp.position.set(0, L.pelvisY + 0.012 * S, -0.038 * S);
    standGroup.add(sacralClamp);

    // ---- 2. Educational Spec Plaque (Mounted on Stand Hub Front) ----
    if (hasLabelStand) {
        const plaqueBezel = markNamedPart(makeMesh(
            'anatomy_plaque_bezel',
            makeRoundedBox(0.24 * S, 0.115 * S, 0.034 * S, 0.010 * S, 2, roleProfile.smoothness),
            matBase
        ));
        mountOnBounds(plaqueBezel, standHub, '+z', 0.010 * S, [0, 0.012 * S, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_anatomy_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121822';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);

            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(28, 30, 10, h - 60);

            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('HUMAN SKELETON', 54, 72, w - 80);

            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 22px monospace';
            ctx2d.fillText('206 BONES  |  AXIAL + APPENDICULAR', 54, 114, w - 80);

            ctx2d.fillStyle = '#7E8FA6';
            ctx2d.fillRect(54, 144, w - 90, 10);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(54, 144, (w - 90) * 0.68, 10);

            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = '18px monospace';
            ctx2d.fillText('SCALE 1:1.2   EDU LAB SPECIMEN', 54, 188, w - 80);
        }, {
            width: 512, height: 224, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('anatomy_plaque_face', plaqueBezel, matPlaque, [0.208 * S, 0.090 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // ---- 3. Pelvis & Sacrum ----
    const skeletonGroup = makeGroup('skeleton_body');
    animGroup.add(skeletonGroup);

    const sacrumGeo = makeRoundedBox(0.072 * S * L.pw, 0.095 * S, 0.044 * S, 0.014 * S, 2, 2.3, 1.35);
    const sacrum = markNamedPart(makeMesh('pelvis_sacrum', sacrumGeo, matBone));
    sacrum.position.set(0, L.pelvisY + 0.005 * S, -0.018 * S);
    sacrum.rotation.x = 0.14;
    skeletonGroup.add(sacrum);

    const iliumPts = [
        [-0.010 * S, -0.045 * S],
        [0.055 * S * L.pw, -0.032 * S],
        [0.088 * S * L.pw, 0.018 * S],
        [0.068 * S * L.pw, 0.064 * S],
        [0.012 * S, 0.056 * S],
        [-0.018 * S, 0.012 * S]
    ];
    const iliumGeo = makeBeveledExtrude(iliumPts, 0.022 * S, 0.006 * S, {
        cornerRadius: 0.012 * S, bevelSegments: 2, smoothBevel: true
    });
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const wing = makeMesh(`pelvis_ilium_${tag}`, iliumGeo, matBone);
        wing.position.set(sx * 0.032 * S * L.pw, L.pelvisY + 0.018 * S, -0.006 * S);
        wing.rotation.set(0.18, sx > 0 ? -0.42 : Math.PI + 0.42, sx * -0.14);
        skeletonGroup.add(wing);

        const ischium = makeMesh(
            `pelvis_ischium_${tag}`,
            makeTaperedTube([
                [sx * 0.026 * S * L.pw, L.pelvisY - 0.048 * S, 0.028 * S],
                [sx * 0.078 * S * L.pw, L.pelvisY - 0.062 * S, -0.002 * S],
                [sx * L.hipX, L.hipY, 0.002 * S]
            ], [0.011 * S, 0.013 * S, 0.018 * S], lodSeg(8, 6), lodSeg(8, 6)),
            matBone
        );
        skeletonGroup.add(ischium);

        if (hasMuscleHighlight) {
            const crestBand = makeMesh(
                `muscle_iliac_crest_${tag}`,
                makeRoundedBox(0.058 * S * L.pw, 0.016 * S, 0.028 * S, 0.005 * S, 2, 2.3),
                matMuscle
            );
            crestBand.position.set(sx * 0.088 * S * L.pw, L.pelvisY + 0.064 * S, 0.006 * S);
            crestBand.rotation.set(0.12, sx * -0.35, sx * -0.22);
            skeletonGroup.add(crestBand);
        }
    }
    iliumGeo.dispose();

    const pubisBridge = makeMesh('pelvis_pubis_symphysis', makeRoundedBox(0.068 * S * L.pw, 0.032 * S, 0.026 * S, 0.008 * S, 2, 2.4), matCartilage);
    pubisBridge.position.set(0, L.pelvisY - 0.044 * S, 0.034 * S);
    skeletonGroup.add(pubisBridge);

    // ---- 4. Vertebral Column (S-Curved Spine + Dorsal Spinous Processes) ----
    const spinePts = [
        [0, L.spineBotY, -0.018 * S],
        [0, L.spineBotY + 0.11 * S, -0.004 * S],
        [0, L.chestY, -0.034 * S],
        [0, L.shoulderY, -0.026 * S],
        [0, L.spineTopY, -0.008 * S]
    ];
    const spineCore = markNamedPart(makeMesh(
        'spine_central_column',
        makeTaperedTube(spinePts, [0.022 * S, 0.020 * S, 0.019 * S, 0.016 * S, 0.014 * S], lodSeg(16, 10), lodSeg(10, 8)),
        matBone
    ));
    skeletonGroup.add(spineCore);

    const vertCount = 10;
    const vertGeo = makeRoundedBox(0.042 * S, 0.024 * S, 0.038 * S, 0.008 * S, 2, 2.3);
    const discGeo = makeRoundedBox(0.038 * S, 0.011 * S, 0.034 * S, 0.004 * S, 2, 2.3);
    const spinousGeo = makeRoundedBox(0.012 * S, 0.016 * S, 0.034 * S, 0.004 * S, 2, 2.3);
    const spineCurve = new THREE.CatmullRomCurve3(spinePts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));

    for (let i = 0; i < vertCount; i++) {
        const t = (i + 0.5) / vertCount;
        const pt = spineCurve.getPoint(t);
        const sFactor = 1.0 - t * 0.28;

        const vert = makeMesh(`spine_vertebra_${i + 1}`, vertGeo, matBone);
        vert.position.set(pt.x, pt.y, pt.z);
        vert.scale.set(sFactor, 1, sFactor);
        skeletonGroup.add(vert);

        if (i < vertCount - 1) {
            const ptNext = spineCurve.getPoint((i + 1.0) / vertCount);
            const disc = makeMesh(`spine_disc_${i + 1}`, discGeo, matCartilage);
            disc.position.set(ptNext.x, ptNext.y, ptNext.z);
            disc.scale.set(sFactor, 1, sFactor);
            skeletonGroup.add(disc);
        }

        const spinous = makeMesh(`spine_process_${i + 1}`, spinousGeo, matBone);
        spinous.position.set(pt.x, pt.y - 0.006 * S, pt.z - 0.024 * S * sFactor);
        spinous.rotation.x = 0.42;
        skeletonGroup.add(spinous);
    }
    vertGeo.dispose();
    discGeo.dispose();
    spinousGeo.dispose();

    // ---- 5. Thoracic Ribcage, Sternum, Clavicles & Scapulae ----
    const ribLevels = [
        { y: 1.055 * S, w: 0.78, d: 0.78, frontDrop: 0.020 * S, joinSternum: true },
        { y: 1.015 * S, w: 0.94, d: 0.92, frontDrop: 0.026 * S, joinSternum: true },
        { y: 0.972 * S, w: 1.02, d: 1.00, frontDrop: 0.030 * S, joinSternum: true },
        { y: 0.928 * S, w: 1.00, d: 0.98, frontDrop: 0.032 * S, joinSternum: true },
        { y: 0.884 * S, w: 0.92, d: 0.88, frontDrop: 0.030 * S, joinSternum: true },
        { y: 0.842 * S, w: 0.80, d: 0.72, frontDrop: 0.018 * S, joinSternum: false }
    ];

    for (let r = 0; r < ribLevels.length; r++) {
        const cfg = ribLevels[r];
        const rw = L.ribHalfW * cfg.w;
        const rd = L.ribDepth * cfg.d;
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const ribPts = [
                [sx * 0.012 * S, cfg.y, -0.032 * S],
                [sx * (rw * 0.72), cfg.y - 0.006 * S, -0.044 * S],
                [sx * rw, cfg.y - cfg.frontDrop * 0.55, 0.008 * S],
                [sx * (rw * 0.68), cfg.y - cfg.frontDrop * 0.92, rd * 0.72]
            ];
            if (cfg.joinSternum) {
                ribPts.push([sx * 0.018 * S, cfg.y - cfg.frontDrop, rd * 0.84]);
            }
            const ribMesh = makeMesh(
                `rib_${r + 1}_${tag}`,
                makeTaperedTube(ribPts, [0.009 * S, 0.010 * S, 0.011 * S, 0.009 * S], lodSeg(12, 8), lodSeg(8, 6), { profile: 'ribbon', aspect: 1.35, normalHint: [0, 1, 0] }),
                matBone
            );
            skeletonGroup.add(ribMesh);

            if (cfg.joinSternum) {
                const cartBridge = makeStrutBetween(
                    `rib_cartilage_${r + 1}_${tag}`,
                    [sx * (rw * 0.52), cfg.y - cfg.frontDrop * 0.95, rd * 0.78],
                    [sx * 0.014 * S, cfg.y - cfg.frontDrop, rd * 0.84],
                    [0.0075 * S, 0.0075 * S],
                    matCartilage,
                    { embed: 0.008 * S, radialSeg: 6, parent: skeletonGroup }
                );
                void cartBridge;
            }
        }
    }

    const sternumPts = [
        [0, -0.095 * S],
        [0.014 * S, -0.068 * S],
        [0.020 * S, 0.038 * S],
        [0.034 * S, 0.072 * S],
        [0.020 * S, 0.092 * S],
        [-0.020 * S, 0.092 * S],
        [-0.034 * S, 0.072 * S],
        [-0.020 * S, 0.038 * S],
        [-0.014 * S, -0.068 * S]
    ];
    const sternum = markNamedPart(makeMesh(
        'thorax_sternum',
        makeBeveledExtrude(sternumPts, 0.018 * S, 0.005 * S, { cornerRadius: 0.006 * S, bevelSegments: 2, smoothBevel: true }),
        matBone
    ));
    sternum.position.set(0, 0.968 * S, L.ribDepth * 0.84);
    sternum.rotation.x = -0.08;
    skeletonGroup.add(sternum);

    const scapulaPts = [
        [0, -0.075 * S],
        [0.052 * S * L.pw, 0.048 * S],
        [0.018 * S * L.pw, 0.062 * S],
        [-0.024 * S, 0.038 * S]
    ];
    const scapulaGeo = makeBeveledExtrude(scapulaPts, 0.014 * S, 0.004 * S, { cornerRadius: 0.008 * S, bevelSegments: 2, smoothBevel: true });
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const clavicle = makeMesh(
            `thorax_clavicle_${tag}`,
            makeTaperedTube([
                [sx * 0.016 * S, 1.062 * S, L.ribDepth * 0.78],
                [sx * (L.shoulderX * 0.54), 1.084 * S, L.ribDepth * 0.42],
                [sx * (L.shoulderX - 0.008 * S), L.shoulderY + 0.010 * S, -0.006 * S]
            ], [0.010 * S, 0.009 * S, 0.012 * S], lodSeg(10, 6), lodSeg(8, 6)),
            matBone
        );
        skeletonGroup.add(clavicle);

        const scapula = makeMesh(`thorax_scapula_${tag}`, scapulaGeo, matBone);
        scapula.position.set(sx * (0.062 * S * L.pw), 1.005 * S, -0.068 * S);
        scapula.rotation.set(0.10, sx > 0 ? 0.22 : Math.PI - 0.22, sx * -0.10);
        skeletonGroup.add(scapula);

        const acromion = makeMesh(`shoulder_socket_${tag}`, makeRoundedBox(0.032 * S, 0.034 * S, 0.034 * S, 0.010 * S, 2, 2.4), matMetal);
        acromion.position.set(sx * L.shoulderX, L.shoulderY, -0.006 * S);
        skeletonGroup.add(acromion);
    }
    scapulaGeo.dispose();

    // ---- 6. Energy / Teaching Heart Core inside Ribcage ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chestY + 0.012 * S, 0.016 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
    }));
    const coreRadius = hasMuscleHighlight ? 0.044 * S : 0.028 * S;
    const coreMesh = makeMesh(
        'anatomy_heart_core',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(coreRadius, 0))),
        matGlow,
        false
    );
    coreMesh.scale.set(0.92, 1.24, 0.88);
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);

    if (hasLabelStand) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.chestY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0065 * S, 8, lodSeg(28, 18));
        const ringMesh = makeMesh('telemetry_scan_ring', ringGeo, matMetal, false);
        ringMesh.rotation.set(Math.PI * 0.5 + 0.16, 0, 0.10);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const pipGeo = new THREE.OctahedronGeometry(0.013 * S, 0);
        for (let k = 0; k < 4; k++) {
            const a = (k / 4) * Math.PI * 2;
            const pip = makeMesh(`telemetry_ring_pip_${k + 1}`, pipGeo, matGlow, false);
            pip.position.set(Math.cos(a) * L.rRing, Math.sin(a) * L.rRing * 0.16, Math.sin(a) * L.rRing);
            pip.userData.allowFloat = true;
            ringPivot.add(pip);
        }
        pipGeo.dispose();
    }

    // ---- 7. Articulated Skull & Mandible ----
    const skullPivot = markNamedPart(mountPivotAtLocal('skull_pivot', animGroup, [0, L.skullY, -0.004 * S], {
        role: 'head_look', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 24], y: [-55, 55], z: [-18, 18] }
    }));

    const cranium = markNamedPart(makeMesh(
        'skull_cranium',
        makeSmoothBlob(L.rSkull, { wSeg: lodSeg(18, 12), hSeg: lodSeg(14, 10), amp: 0.04, freq: 2.2, scaleX: 0.92, scaleY: 1.02, scaleZ: 1.08, seed: 42 }),
        matBone
    ));
    cranium.position.set(0, 0.095 * S, -0.004 * S);
    skullPivot.add(cranium);

    const sutureBand = makeMesh('skull_sagittal_suture', makeRoundedBox(0.012 * S, 0.014 * S, 0.115 * S, 0.004 * S, 2, 2.3), matCartilage);
    sutureBand.position.set(0, 0.186 * S, -0.008 * S);
    skullPivot.add(sutureBand);

    const browRidge = makeMesh('skull_brow_ridge', makeRoundedBox(0.118 * S, 0.024 * S, 0.044 * S, 0.009 * S, 2, 2.4), matBone);
    browRidge.position.set(0, 0.092 * S, 0.072 * S);
    skullPivot.add(browRidge);

    const maxilla = makeMesh('skull_maxilla', makeRoundedBox(0.088 * S, 0.056 * S, 0.068 * S, 0.014 * S, 2, 2.4), matBone);
    maxilla.position.set(0, 0.036 * S, 0.054 * S);
    skullPivot.add(maxilla);

    const upperTeeth = makeMesh('skull_upper_teeth', makeRoundedBox(0.062 * S, 0.018 * S, 0.022 * S, 0.005 * S, 2, 2.5), matCartilage);
    upperTeeth.position.set(0, 0.008 * S, 0.082 * S);
    skullPivot.add(upperTeeth);

    const nasalSocket = makeMesh('skull_nasal_cavity', makeRoundedBox(0.022 * S, 0.030 * S, 0.018 * S, 0.006 * S, 2, 2.3, 0.55), matCavity);
    nasalSocket.position.set(0, 0.046 * S, 0.084 * S);
    skullPivot.add(nasalSocket);

    const orbitGeo = makeRoundedBox(0.038 * S, 0.034 * S, 0.024 * S, 0.011 * S, 2, 2.4);
    const cheekGeo = makeRoundedBox(0.034 * S, 0.026 * S, 0.048 * S, 0.009 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const orbit = makeMesh(`skull_orbit_${tag}`, orbitGeo, matCavity);
        orbit.position.set(sx * 0.034 * S, 0.074 * S, 0.078 * S);
        orbit.rotation.y = sx * 0.16;
        skullPivot.add(orbit);

        const cheek = makeMesh(`skull_zygomatic_${tag}`, cheekGeo, matBone);
        cheek.position.set(sx * 0.062 * S, 0.050 * S, 0.050 * S);
        cheek.rotation.y = sx * 0.28;
        skullPivot.add(cheek);
    }
    orbitGeo.dispose();
    cheekGeo.dispose();

    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', skullPivot, [0, 0.038 * S, 0.018 * S], {
        role: 'jaw_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const jawOffset = makeOffsetGroup(jawPivot, 'jaw_rest_offset', { rot: [0.06, 0, 0] });
    const mandibleMesh = makeMesh(
        'skull_mandible',
        makeTaperedTube([
            [-0.054 * S, 0.004 * S, 0.002 * S],
            [-0.044 * S, -0.042 * S, 0.036 * S],
            [0, -0.050 * S, 0.068 * S],
            [0.044 * S, -0.042 * S, 0.036 * S],
            [0.054 * S, 0.004 * S, 0.002 * S]
        ], [0.011 * S, 0.013 * S, 0.015 * S, 0.013 * S, 0.011 * S], lodSeg(14, 10), lodSeg(8, 6)),
        matBone
    );
    const lowerTeeth = makeMesh('skull_lower_teeth', makeRoundedBox(0.056 * S, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.5), matCartilage);
    lowerTeeth.position.set(0, -0.032 * S, 0.064 * S);
    jawOffset.add(mandibleMesh, lowerTeeth);

    // ---- 8. Articulated Upper Limbs (Humerus + Twin Radius/Ulna + Sculpted Hand) ----
    const humerusGeo = makeLatheProfile([
        [0, 0],
        [0.016 * S, 0.006 * S],
        [0.020 * S, 0.020 * S],
        [0.011 * S, 0.042 * S],
        [0.010 * S, L.humerusLen * 0.55],
        [0.012 * S, L.humerusLen - 0.028 * S],
        [0.018 * S, L.humerusLen - 0.010 * S],
        [0.014 * S, L.humerusLen],
        [0, L.humerusLen]
    ], lodSeg(12, 8));
    humerusGeo.translate(0, -L.humerusLen, 0);

    const handPts = [
        [-0.014 * S, 0],
        [0.016 * S, 0],
        [0.024 * S, -0.038 * S],
        [0.018 * S, -L.handLen],
        [-0.016 * S, -L.handLen],
        [-0.024 * S, -0.038 * S]
    ];
    const handGeo = makeBeveledExtrude(handPts, 0.014 * S, 0.004 * S, { cornerRadius: 0.006 * S, bevelSegments: 2, smoothBevel: true });
    const pinGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);

    let armRHost = null;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const armPivot = markNamedPart(mountPivotAtLocal(`arm_${tag}_pivot`, animGroup, [sx * L.shoulderX, L.shoulderY, -0.006 * S], {
            role: 'arm_swing', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-120, 45], z: sx > 0 ? [-15, 95] : [-95, 15] }
        }));
        const armHost = makeOffsetGroup(armPivot, `arm_${tag}_offset`, { rot: [-0.05, 0, sx * 0.14] });
        if (tag === 'r') armRHost = armHost;

        const humerus = makeMesh(`arm_humerus_${tag}`, humerusGeo, matBone);
        armHost.add(humerus);

        if (hasMuscleHighlight) {
            const deltoidBand = makeMesh(`muscle_deltoid_${tag}`, makeRoundedBox(0.030 * S, 0.044 * S, 0.030 * S, 0.008 * S, 2, 2.4), matMuscle);
            deltoidBand.position.set(sx * 0.004 * S, -0.056 * S, 0);
            armHost.add(deltoidBand);
        }

        const elbowPin = makeMesh(`arm_elbow_joint_${tag}`, pinGeo, matMetal);
        elbowPin.position.set(0, -L.humerusLen, 0);
        armHost.add(elbowPin);

        const yElbow = -L.humerusLen;
        const yWrist = yElbow - L.forearmLen;
        const radiusBone = makeStrutBetween(
            `arm_radius_${tag}`,
            [sx * 0.008 * S, yElbow, 0.004 * S],
            [sx * 0.011 * S, yWrist, 0.012 * S],
            [0.008 * S, 0.009 * S],
            matBone,
            { embed: 0.010 * S, radialSeg: 8, parent: armHost }
        );
        const ulnaBone = makeStrutBetween(
            `arm_ulna_${tag}`,
            [sx * -0.008 * S, yElbow, -0.004 * S],
            [sx * -0.007 * S, yWrist, 0.006 * S],
            [0.0085 * S, 0.007 * S],
            matBone,
            { embed: 0.010 * S, radialSeg: 8, parent: armHost }
        );
        void radiusBone;
        void ulnaBone;

        const wristBlock = makeMesh(`arm_wrist_${tag}`, makeRoundedBox(0.028 * S, 0.020 * S, 0.018 * S, 0.006 * S, 2, 2.4), matCartilage);
        wristBlock.position.set(0, yWrist, 0.010 * S);
        armHost.add(wristBlock);

        const handMesh = makeMesh(`arm_hand_${tag}`, handGeo, matBone);
        handMesh.position.set(0, yWrist - 0.006 * S, 0.010 * S);
        handMesh.rotation.y = sx * 0.35;
        armHost.add(handMesh);

        const thumb = makeMesh(`arm_thumb_${tag}`, makeRoundedBox(0.011 * S, 0.036 * S, 0.011 * S, 0.004 * S, 2, 2.4), matBone);
        thumb.position.set(sx * -0.016 * S, yWrist - 0.026 * S, 0.024 * S);
        thumb.rotation.set(0.32, 0, sx * -0.45);
        armHost.add(thumb);
    }
    humerusGeo.dispose();
    handGeo.dispose();

    // ---- 9. Lower Limbs (Femur + Patella + Twin Tibia/Fibula + Arched Feet) ----
    const femurGeo = makeLatheProfile([
        [0, 0],
        [0.018 * S, 0.008 * S],
        [0.022 * S, 0.022 * S],
        [0.013 * S, 0.048 * S],
        [0.012 * S, L.femurLen * 0.55],
        [0.015 * S, L.femurLen - 0.032 * S],
        [0.022 * S, L.femurLen - 0.012 * S],
        [0.017 * S, L.femurLen],
        [0, L.femurLen]
    ], lodSeg(12, 8));
    femurGeo.translate(0, -L.femurLen, 0);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const legGroup = makeGroup(`leg_${tag}_assembly`);
        legGroup.position.set(sx * L.hipX, L.hipY, 0.004 * S);
        skeletonGroup.add(legGroup);

        const hipBall = makeMesh(`leg_hip_joint_${tag}`, pinGeo, matMetal);
        legGroup.add(hipBall);

        const femur = makeMesh(`leg_femur_${tag}`, femurGeo, matBone);
        femur.rotation.z = sx * -0.04;
        legGroup.add(femur);

        if (hasMuscleHighlight) {
            const trochanterBand = makeMesh(`muscle_trochanter_${tag}`, makeRoundedBox(0.034 * S, 0.046 * S, 0.034 * S, 0.008 * S, 2, 2.4), matMuscle);
            trochanterBand.position.set(sx * 0.006 * S, -0.052 * S, 0);
            legGroup.add(trochanterBand);
        }

        const kneeX = sx * -0.010 * S;
        const kneeY = -L.femurLen;
        const kneePin = makeMesh(`leg_knee_joint_${tag}`, pinGeo, matMetal);
        kneePin.position.set(kneeX, kneeY, 0);
        legGroup.add(kneePin);

        const patella = makeMesh(`leg_patella_${tag}`, makeRoundedBox(0.028 * S, 0.032 * S, 0.016 * S, 0.008 * S, 2, 2.4), matBone);
        patella.position.set(kneeX, kneeY + 0.004 * S, 0.020 * S);
        legGroup.add(patella);

        const ankleY = kneeY - L.tibiaLen;
        const tibia = makeStrutBetween(
            `leg_tibia_${tag}`,
            [kneeX + sx * -0.006 * S, kneeY, 0.002 * S],
            [kneeX + sx * -0.006 * S, ankleY, -0.004 * S],
            [0.013 * S, 0.011 * S],
            matBone,
            { embed: 0.012 * S, radialSeg: 8, parent: legGroup }
        );
        const fibula = makeStrutBetween(
            `leg_fibula_${tag}`,
            [kneeX + sx * 0.014 * S, kneeY - 0.010 * S, -0.004 * S],
            [kneeX + sx * 0.012 * S, ankleY + 0.006 * S, -0.006 * S],
            [0.0065 * S, 0.0065 * S],
            matBone,
            { embed: 0.010 * S, radialSeg: 8, parent: legGroup }
        );
        void tibia;
        void fibula;

        const ankleBlock = makeMesh(`leg_ankle_${tag}`, makeRoundedBox(0.034 * S, 0.026 * S, 0.038 * S, 0.008 * S, 2, 2.4), matCartilage);
        ankleBlock.position.set(kneeX, ankleY - 0.006 * S, -0.004 * S);
        legGroup.add(ankleBlock);

        const footMesh = makeMesh(`leg_foot_${tag}`, makeRoundedBox(0.044 * S, 0.022 * S, 0.098 * S, 0.008 * S, 2, 2.4), matBone);
        footMesh.position.set(kneeX + sx * 0.004 * S, ankleY - 0.018 * S, 0.028 * S);
        footMesh.rotation.y = sx * 0.12;
        legGroup.add(footMesh);
    }
    femurGeo.dispose();
    pinGeo.dispose();

    // ---- 10. Standard Sockets & Analytical Colliders ----
    addSocket('label_anchor', animGroup, [0, L.skullTopY + 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    if (armRHost) {
        addSocket('hand_r', armRHost, [0, -(L.humerusLen + L.forearmLen + L.handLen * 0.5), 0.016 * S], [0, 0, 0], { accepts: ['tool', 'prop_small'] });
    }

    addAutoCollider(standGroup, { name: 'col_stand_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(skeletonGroup, { name: 'col_skeleton_body', type: 'capsule', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}