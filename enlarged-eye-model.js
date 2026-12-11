// Asset: enlarged_eye_model | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Enlarged anatomical human eye teaching model on a clinical laboratory pedestal with sagittal cutaway, iris chamber, optic nerve, extraocular muscles, and orbiting meridian telemetry ring.

export const meta = {
    id: 'enlarged_eye_model',
    name: 'Enlarged Anatomical Eye Model',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'educational_model', 'anatomical_cutaway'],
    sceneTags: ['science', 'education', 'anatomy', 'eye', 'biology', 'lab', 'clinical', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_lab', options: ['clinical_lab', 'emerald_iris', 'amber_classroom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        standHeight: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.02 },
        hasMuscles: { type: 'boolean', group: 'structure', default: true },
        hasTelemetryRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Lab Cutaway', values: { colorway: 'clinical_lab', accentColor: '', standHeight: 0.24, hasMuscles: true, hasTelemetryRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Desk Globe', values: { colorway: 'emerald_iris', accentColor: '', standHeight: 0.16, hasMuscles: false, hasTelemetryRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Lecture Hall', values: { colorway: 'amber_classroom', accentColor: '', standHeight: 0.34, hasMuscles: true, hasTelemetryRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Darkroom Optics Mode', values: { colorway: 'clinical_lab', accentColor: '#00E5FF', standHeight: 0.26, hasMuscles: true, hasTelemetryRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pure Globe & Meridian', values: { colorway: 'emerald_iris', accentColor: '#FF9E2C', standHeight: 0.28, hasMuscles: false, hasTelemetryRing: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['anatomical_heart_model', 'dna_double_helix_stand', 'compound_lab_microscope', 'solar_system_orrery'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_lab', 'emerald_iris', 'amber_classroom'], 'clinical_lab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const standHeight = clamp(options.standHeight, 0.16, 0.34, 0.24);
    const hasMuscles = options.hasMuscles !== undefined ? Boolean(options.hasMuscles) : true;
    const hasTelemetryRing = options.hasTelemetryRing !== undefined ? Boolean(options.hasTelemetryRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, standHeight, hasMuscles, hasTelemetryRing, nightMode, scale: S });

    const PALETTES = {
        clinical_lab: {
            sclera: '#F5F2EB', plinth: '#262C36', metal: '#B8C4D0', brass: '#D4A24C',
            iris: '#2F6FD6', irisInner: '#5FA8E8', muscle: '#C94A52', tendon: '#EAE3D2',
            choroid: '#6B2232', retina: '#E09242', glow: '#00E5FF'
        },
        emerald_iris: {
            sclera: '#F6F4EE', plinth: '#232B2A', metal: '#AEBCC8', brass: '#CFA052',
            iris: '#2E8B63', irisInner: '#63C795', muscle: '#C44B58', tendon: '#EDE6D6',
            choroid: '#632135', retina: '#D98B3E', glow: '#38E8A8'
        },
        amber_classroom: {
            sclera: '#F8F1E4', plinth: '#332822', metal: '#C49A52', brass: '#D9AE5A',
            iris: '#A66328', irisInner: '#DF9B48', muscle: '#B84248', tendon: '#EFE5CE',
            choroid: '#5C1E2B', retina: '#E39A3B', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_lab;
    const glowHex = resolveHex(accentColor, pal.glow);
    const irisHex = resolveHex(accentColor, pal.iris);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rEye = 0.33 * S;
    const plinthH = 0.13 * S;
    const stemH = standHeight * S;
    const eyeY = plinthH + stemH + rEye * 0.96;

    const L = strictLayout({
        S,
        plinthW: 0.66 * S,
        plinthH,
        plinthD: 0.54 * S,
        stemH,
        rStem: 0.044 * S,
        rEye,
        eyeY,
        rCornea: 0.165 * S,
        rIris: 0.145 * S,
        rPupil: 0.056 * S,
        rCutaway: 0.195 * S,
        rRing: 0.45 * S,
        hasMuscles,
        hasTelemetryRing
    });

    const matPlinth = makeMat('mat_eye_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_eye_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_eye_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSclera = makeMat('mat_eye_sclera', 'primary_surface', {
        color: pal.sclera, roughness: 0.36, metalness: 0.04, hdrClearcoat: 0.55
    });
    const matIris = makeMat('mat_eye_iris', 'primary_surface', {
        color: irisHex, roughness: 0.28, metalness: 0.08, hdrClearcoat: 0.45
    });
    const matIrisInner = makeMat('mat_eye_iris_inner', 'secondary_trim', {
        color: pal.irisInner, roughness: 0.30, metalness: 0.06
    });
    const matPupil = makeMat('mat_eye_pupil', 'secondary_trim', {
        color: '#10141A', roughness: 0.12, metalness: 0.10
    });
    const matCornea = makeMat('mat_eye_cornea', 'glass_clear', {
        color: '#C8ECFF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matMuscle = makeMat('mat_eye_muscle', 'organic_skin', {
        color: pal.muscle, roughness: 0.64, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTendon = makeMat('mat_eye_tendon', 'cloth_accent', {
        color: pal.tendon, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matChoroid = makeMat('mat_eye_choroid', 'secondary_trim', {
        color: pal.choroid, roughness: 0.52, metalness: 0.04
    });
    const matRetina = makeMat('mat_eye_retina', 'organic_skin', {
        color: pal.retina, roughness: 0.48, metalness: 0.04
    });
    const matArtery = makeMat('mat_eye_artery', 'cloth_accent', {
        color: '#D63844', roughness: 0.42, metalness: 0.04
    });
    const matVein = makeMat('mat_eye_vein', 'cloth_accent', {
        color: '#2C64B8', roughness: 0.42, metalness: 0.04
    });
    const matGlow = makeMat('mat_eye_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_lab;
        const g = rHex(applied.accentColor, p.glow);
        const ir = rHex(applied.accentColor, p.iris);
        if (matByName.mat_eye_sclera) matByName.mat_eye_sclera.color.set(p.sclera);
        if (matByName.mat_eye_plinth) matByName.mat_eye_plinth.color.set(p.plinth);
        if (matByName.mat_eye_metal) matByName.mat_eye_metal.color.set(p.metal);
        if (matByName.mat_eye_brass) matByName.mat_eye_brass.color.set(p.brass);
        if (matByName.mat_eye_iris) matByName.mat_eye_iris.color.set(ir);
        if (matByName.mat_eye_iris_inner) matByName.mat_eye_iris_inner.color.set(p.irisInner);
        if (matByName.mat_eye_muscle) matByName.mat_eye_muscle.color.set(p.muscle);
        if (matByName.mat_eye_tendon) matByName.mat_eye_tendon.color.set(p.tendon);
        if (matByName.mat_eye_choroid) matByName.mat_eye_choroid.color.set(p.choroid);
        if (matByName.mat_eye_retina) matByName.mat_eye_retina.color.set(p.retina);
        if (matByName.mat_eye_glow) {
            matByName.mat_eye_glow.color.set(g);
            setDayEmissive(matByName.mat_eye_glow, g, 0.35);
            setNightEmissive(matByName.mat_eye_glow, g, 1.55);
        }
    });

    // ---- 1. Clinical Pedestal Plinth & Telemetry Plaque ----
    const plinth = markNamedPart(makeMesh(
        'eye_pedestal_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5 + 0.016 * S, 0);
    animGroup.add(plinth);

    const plinthDeck = makeMesh(
        'eye_plinth_deck_plate',
        makeRoundedBox(L.plinthW * 0.86, 0.024 * S, L.plinthD * 0.84, 0.012 * S, 2, roleProfile.smoothness),
        matMetal
    );
    plinthDeck.position.set(0, L.plinthH + 0.018 * S, 0);
    animGroup.add(plinthDeck);

    const footGeo = makeRoundedBox(0.095 * S, 0.028 * S, 0.095 * S, 0.010 * S, 2, 2.5);
    const boltGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.014 * S, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`eye_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matPlinth);
            foot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, sz * (L.plinthD * 0.38));
            const bolt = makeMesh(`eye_deck_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.plinthW * 0.36), L.plinthH + 0.032 * S, sz * (L.plinthD * 0.34));
            animGroup.add(foot, bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'eye_spec_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.102 * S, 0.036 * S, 0.010 * S, 2, 2.55),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_eye_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F0F5FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('HUMAN EYE · 6X', 34, 66, w - 160);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = '600 22px monospace';
        ctx2d.fillText('CORNEA · IRIS · RETINA', 34, 114, w - 160);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(w - 72, h * 0.5, 34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = irisHex;
        ctx2d.beginPath();
        ctx2d.arc(w - 72, h * 0.5, 16, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('eye_spec_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.078 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearTag = makeMesh(
        'eye_rear_calibration_bay',
        makeRecessedPanel(0.28 * S, 0.082 * S, 0.032 * S, 0.018 * S, 0.016 * S, 0.005 * S),
        matMetal
    );
    rearTag.rotation.y = Math.PI;
    mountOnBounds(rearTag, plinth, '-z', 0.010 * S, [0, 0, 0], animGroup);

    // ---- 2. Telescoping Steel Stem & Meridian Cradle Arm ----
    const stemBaseY = L.plinthH + 0.022 * S;
    const stemProfile = [
        [0, 0],
        [L.rStem * 2.1, 0],
        [L.rStem * 2.1, 0.028 * S],
        [L.rStem * 1.45, 0.044 * S],
        [L.rStem * 1.15, 0.056 * S],
        [L.rStem * 1.05, L.stemH * 0.52],
        [L.rStem * 1.48, L.stemH * 0.56],
        [L.rStem * 1.48, L.stemH * 0.68],
        [L.rStem * 0.92, L.stemH * 0.72],
        [L.rStem * 0.92, L.stemH + 0.032 * S],
        [0, L.stemH + 0.032 * S]
    ];
    const stemMesh = markNamedPart(makeMesh('eye_pedestal_stem', makeLatheProfile(stemProfile, 16), matMetal));
    stemMesh.position.set(0, stemBaseY, 0);
    animGroup.add(stemMesh);

    const cradleCupProfile = [
        [0, -0.028 * S],
        [0.055 * S, -0.028 * S],
        [0.095 * S, 0.008 * S],
        [0.105 * S, 0.036 * S],
        [0.085 * S, 0.042 * S],
        [0, 0.022 * S]
    ];
    const cradleCup = makeMesh('eye_bottom_cradle_cup', makeLatheProfile(cradleCupProfile, 18), matBrass);
    cradleCup.position.set(0, L.eyeY - L.rEye - 0.006 * S, 0);
    animGroup.add(cradleCup);

    const arcPts = [];
    const rArm = L.rEye + 0.055 * S;
    for (let i = 0; i <= 10; i++) {
        const ang = -Math.PI * 0.5 + (i / 10) * Math.PI;
        arcPts.push([
            -Math.cos(ang) * rArm,
            L.eyeY + Math.sin(ang) * rArm,
            0
        ]);
    }
    const meridianArm = markNamedPart(makeMesh(
        'eye_meridian_cradle_arm',
        makeTaperedTube(arcPts, 0.019 * S, 20, 10, { profile: 'strap', aspect: 0.55, widthHint: [0, 0, 1] }),
        matMetal
    ));
    animGroup.add(meridianArm);

    const topKnob = makeMesh(
        'eye_meridian_top_clamp',
        makeLatheProfile([
            [0, -0.028 * S], [0.032 * S, -0.028 * S], [0.036 * S, 0.010 * S],
            [0.024 * S, 0.018 * S], [0.038 * S, 0.036 * S], [0.032 * S, 0.052 * S], [0, 0.052 * S]
        ], 14),
        matBrass
    );
    topKnob.position.set(0, L.eyeY + L.rEye + 0.038 * S, 0);
    animGroup.add(topKnob);

    // ---- 3. Primary Eyeball Sclera, Anterior Chamber, Iris & Cornea ----
    const scleraPts = [];
    const segLat = 20;
    for (let i = 0; i <= segLat; i++) {
        const t = i / segLat;
        const phi = -Math.PI * 0.5 + t * Math.PI * 0.88;
        const rx = i === 0 ? 0 : Math.cos(phi) * L.rEye;
        const ry = Math.sin(phi) * L.rEye;
        scleraPts.push([rx, ry]);
    }
    const limbusY = Math.sin(-Math.PI * 0.5 + Math.PI * 0.88) * L.rEye;
    scleraPts.push([L.rCornea * 0.90, limbusY - 0.012 * S]);
    scleraPts.push([0, limbusY - 0.018 * S]);
    const scleraMesh = markNamedPart(makeMesh('eye_sclera_globe', makeLatheProfile(scleraPts, 28), matSclera));
    scleraMesh.rotation.x = Math.PI * 0.5;
    scleraMesh.position.set(0, L.eyeY, 0);
    animGroup.add(scleraMesh);

    const limbusRing = makeMesh(
        'eye_limbus_collar',
        new THREE.TorusGeometry(L.rCornea * 0.96, 0.014 * S, 10, 28),
        matSclera
    );
    limbusRing.position.set(0, L.eyeY, L.rEye * 0.86);
    animGroup.add(limbusRing);

    const irisDisc = markNamedPart(makeMesh(
        'eye_iris_stroma',
        makeLatheProfile([
            [0, -0.014 * S],
            [L.rIris, -0.014 * S],
            [L.rIris, 0.008 * S],
            [L.rIris * 0.72, 0.014 * S],
            [L.rPupil * 1.10, 0.008 * S],
            [0, 0.004 * S]
        ], 26),
        matIris
    ));
    irisDisc.rotation.x = Math.PI * 0.5;
    irisDisc.position.set(0, L.eyeY, L.rEye * 0.875);
    animGroup.add(irisDisc);

    const collaretteRing = makeMesh(
        'eye_iris_collarette',
        new THREE.TorusGeometry(L.rIris * 0.56, 0.009 * S, 8, 22),
        matIrisInner
    );
    collaretteRing.position.set(0, L.eyeY, L.rEye * 0.892);
    animGroup.add(collaretteRing);

    const ridgeGeo = makeRoundedBox(0.010 * S, L.rIris * 0.44, 0.008 * S, 0.003 * S, 1, 2.3);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const rMid = L.rIris * 0.68;
        const ridge = makeMesh(`eye_iris_fiber_${i}`, ridgeGeo, i % 2 === 0 ? matIrisInner : matIris);
        ridge.position.set(Math.cos(ang) * rMid, L.eyeY + Math.sin(ang) * rMid, L.rEye * 0.890);
        ridge.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(ridge);
    }
    ridgeGeo.dispose();

    const pupilMesh = markNamedPart(makeMesh(
        'eye_pupil_aperture',
        makeLatheProfile([
            [0, -0.006 * S], [L.rPupil, -0.006 * S], [L.rPupil * 0.94, 0.010 * S], [0, 0.014 * S]
        ], 18),
        matPupil
    ));
    pupilMesh.rotation.x = Math.PI * 0.5;
    pupilMesh.position.set(0, L.eyeY, L.rEye * 0.895);
    animGroup.add(pupilMesh);

    const corneaPts = [[0, 0]];
    for (let i = 0; i <= 10; i++) {
        const a = (i / 10) * Math.PI * 0.5;
        corneaPts.push([Math.cos(a) * L.rCornea, Math.sin(a) * (L.rCornea * 0.68)]);
    }
    const corneaMesh = markNamedPart(makeMesh('eye_cornea_dome', makeLatheProfile(corneaPts, 24), matCornea, false));
    corneaMesh.rotation.x = Math.PI * 0.5;
    corneaMesh.position.set(0, L.eyeY, L.rEye * 0.855);
    animGroup.add(corneaMesh);

    // ---- 4. Anatomical Lateral Cutaway Bay (+X Side: Choroid, Retina, Lens & Focal Core) ----
    const cutX = L.rEye * 0.82;
    const cutZ = 0.02 * S;
    const cutBezel = markNamedPart(makeMesh(
        'eye_cutaway_sclera_rim',
        new THREE.TorusGeometry(L.rCutaway, 0.018 * S, 10, 26),
        matBrass
    ));
    cutBezel.rotation.y = Math.PI * 0.5;
    cutBezel.position.set(cutX + 0.014 * S, L.eyeY, cutZ);
    animGroup.add(cutBezel);

    const choroidCup = markNamedPart(makeMesh(
        'eye_cutaway_choroid_layer',
        makeLatheProfile([
            [0, -0.024 * S], [L.rCutaway * 0.96, -0.024 * S],
            [L.rCutaway * 0.96, 0.010 * S], [L.rCutaway * 0.82, 0.010 * S],
            [L.rCutaway * 0.78, -0.010 * S], [0, -0.010 * S]
        ], 24),
        matChoroid
    ));
    choroidCup.rotation.z = -Math.PI * 0.5;
    choroidCup.position.set(cutX + 0.008 * S, L.eyeY, cutZ);
    animGroup.add(choroidCup);

    const retinaCup = markNamedPart(makeMesh(
        'eye_cutaway_retina_layer',
        makeLatheProfile([
            [0, -0.014 * S], [L.rCutaway * 0.78, -0.014 * S],
            [L.rCutaway * 0.78, 0.006 * S], [L.rCutaway * 0.64, 0.006 * S],
            [L.rCutaway * 0.58, -0.008 * S], [0, -0.008 * S]
        ], 22),
        matRetina
    ));
    retinaCup.rotation.z = -Math.PI * 0.5;
    retinaCup.position.set(cutX + 0.016 * S, L.eyeY, cutZ);
    animGroup.add(retinaCup);

    const lensCutaway = markNamedPart(makeMesh(
        'eye_crystalline_lens_cutaway',
        makeLatheProfile([
            [0, -0.032 * S], [0.056 * S, -0.014 * S], [0.068 * S, 0],
            [0.056 * S, 0.014 * S], [0, 0.032 * S]
        ], 18),
        matCornea, false
    ));
    lensCutaway.rotation.x = Math.PI * 0.5;
    lensCutaway.position.set(cutX + 0.028 * S, L.eyeY, cutZ + 0.072 * S);
    animGroup.add(lensCutaway);

    const foveaRing = makeMesh(
        'eye_retina_macula_ring',
        new THREE.TorusGeometry(0.034 * S, 0.006 * S, 8, 16),
        matGlow, false
    );
    foveaRing.rotation.y = Math.PI * 0.5;
    foveaRing.position.set(cutX + 0.022 * S, L.eyeY, cutZ - 0.052 * S);
    animGroup.add(foveaRing);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [cutX + 0.042 * S, L.eyeY, cutZ], {
        role: 'energy_core', order: 'XYZ', axes: ['x', 'y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.8 }
    }));
    const focalPrism = makeMesh(
        'eye_optical_focal_core',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0))),
        matGlow, false
    );
    corePivot.add(focalPrism);

    const vesselPaths = [
        [[cutX + 0.018 * S, L.eyeY, cutZ - 0.05 * S], [cutX + 0.024 * S, L.eyeY + 0.055 * S, cutZ - 0.01 * S], [cutX + 0.020 * S, L.eyeY + 0.105 * S, cutZ + 0.04 * S]],
        [[cutX + 0.018 * S, L.eyeY, cutZ - 0.05 * S], [cutX + 0.024 * S, L.eyeY - 0.058 * S, cutZ - 0.005 * S], [cutX + 0.020 * S, L.eyeY - 0.102 * S, cutZ + 0.038 * S]]
    ];
    vesselPaths.forEach((pts, idx) => {
        const vMesh = makeMesh(`eye_retinal_vessel_${idx}`, makeTaperedTube(pts, [0.007 * S, 0.005 * S, 0.0025 * S], 10, 6), idx === 0 ? matArtery : matVein);
        animGroup.add(vMesh);
    });

    // ---- 5. Posterior Optic Nerve & Central Retinal Vessels (-Z Back Detail) ----
    const opticPts = [
        [-0.03 * S, L.eyeY - 0.01 * S, -L.rEye * 0.86],
        [-0.05 * S, L.eyeY - 0.025 * S, -L.rEye * 1.15],
        [-0.08 * S, L.eyeY - 0.055 * S, -L.rEye * 1.44],
        [-0.10 * S, L.eyeY - 0.085 * S, -L.rEye * 1.66]
    ];
    const opticNerve = markNamedPart(makeMesh(
        'eye_optic_nerve_stalk',
        makeTaperedTube(opticPts, [0.058 * S, 0.048 * S, 0.044 * S, 0.042 * S], 14, 12),
        matTendon
    ));
    animGroup.add(opticNerve);

    const opticCollar = makeMesh(
        'eye_optic_disc_collar',
        new THREE.TorusGeometry(0.062 * S, 0.012 * S, 8, 18),
        matSclera
    );
    opticCollar.position.set(-0.032 * S, L.eyeY - 0.012 * S, -L.rEye * 0.96);
    animGroup.add(opticCollar);

    const nerveCap = makeMesh(
        'eye_optic_nerve_cap',
        makeLatheProfile([[0, -0.010 * S], [0.044 * S, -0.010 * S], [0.044 * S, 0.008 * S], [0, 0.008 * S]], 14),
        matRetina
    );
    nerveCap.rotation.set(Math.PI * 0.5 + 0.22, -0.18, 0);
    nerveCap.position.set(-0.10 * S, L.eyeY - 0.085 * S, -L.rEye * 1.66);
    animGroup.add(nerveCap);

    const postArtPts = opticPts.map(([x, y, z]) => [x + 0.038 * S, y + 0.022 * S, z + 0.015 * S]);
    const postVeinPts = opticPts.map(([x, y, z]) => [x - 0.036 * S, y - 0.022 * S, z + 0.015 * S]);
    animGroup.add(
        makeMesh('eye_posterior_artery', makeTaperedTube(postArtPts, 0.010 * S, 12, 8), matArtery),
        makeMesh('eye_posterior_vein', makeTaperedTube(postVeinPts, 0.010 * S, 12, 8), matVein)
    );

    // ---- 6. Extraocular Muscles & Tendon Insertions (Structure Knob: hasMuscles) ----
    if (hasMuscles) {
        const rM = L.rEye + 0.011 * S;
        const buildRectus = (mName, axisAngleRad, widthHint, zFrontRatio = 0.56) => {
            const pts = [];
            for (let i = 0; i <= 8; i++) {
                const u = i / 8;
                const theta = -0.78 + u * (0.78 + zFrontRatio);
                const z = Math.sin(theta) * rM;
                const rad = Math.cos(theta) * rM;
                const x = Math.cos(axisAngleRad) * rad;
                const y = L.eyeY + Math.sin(axisAngleRad) * rad;
                pts.push([x, y, z]);
            }
            const muscleMesh = makeMesh(
                `eye_muscle_${mName}`,
                makeTaperedTube(pts, [0.020 * S, 0.034 * S, 0.036 * S, 0.028 * S], 14, 8, { profile: 'strap', aspect: 0.34, widthHint }),
                matMuscle
            );
            const tip = pts[pts.length - 1];
            const prev = pts[pts.length - 2];
            const tendonMesh = makeMesh(
                `eye_tendon_${mName}`,
                makeTaperedTube([prev, tip], [0.026 * S, 0.028 * S], 6, 8, { profile: 'strap', aspect: 0.28, widthHint }),
                matTendon
            );
            animGroup.add(muscleMesh, tendonMesh);
        };

        buildRectus('superior_rectus', Math.PI * 0.5, [1, 0, 0], 0.54);
        buildRectus('inferior_rectus', -Math.PI * 0.5, [1, 0, 0], 0.54);
        buildRectus('medial_rectus', Math.PI, [0, 1, 0], 0.54);
        buildRectus('lateral_rectus', 0, [0, 1, 0], -0.18);

        const supObliquePts = [
            [-rM * 0.55, L.eyeY + rM * 0.65, -rM * 0.52],
            [-rM * 0.42, L.eyeY + rM * 0.88, 0.02 * S],
            [-rM * 0.14, L.eyeY + rM * 0.96, 0.16 * S],
            [rM * 0.22, L.eyeY + rM * 0.94, 0.08 * S]
        ];
        animGroup.add(makeMesh(
            'eye_muscle_superior_oblique',
            makeTaperedTube(supObliquePts, [0.018 * S, 0.026 * S, 0.022 * S, 0.020 * S], 12, 8, { profile: 'strap', aspect: 0.36, widthHint: [0, 0, 1] }),
            matMuscle
        ));

        const trochlea = makeMesh('eye_trochlea_pulley', new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 16), matBrass);
        trochlea.position.set(-rM * 0.36, L.eyeY + rM * 0.90, 0.08 * S);
        trochlea.rotation.set(0.3, 0.6, 0.2);
        animGroup.add(trochlea);

        const infObliquePts = [
            [-rM * 0.45, L.eyeY - rM * 0.78, 0.18 * S],
            [0, L.eyeY - rM * 0.98, 0.06 * S],
            [rM * 0.42, L.eyeY - rM * 0.86, -0.14 * S],
            [rM * 0.65, L.eyeY - rM * 0.64, -0.32 * S]
        ];
        animGroup.add(makeMesh(
            'eye_muscle_inferior_oblique',
            makeTaperedTube(infObliquePts, [0.020 * S, 0.028 * S, 0.026 * S, 0.018 * S], 12, 8, { profile: 'strap', aspect: 0.34, widthHint: [0, 0, 1] }),
            matMuscle
        ));
    }

    // ---- 7. Orbiting Meridian Telemetry Ring (Structure Knob: hasTelemetryRing) ----
    if (hasTelemetryRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.eyeY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.014 * S, 10, 32);
        const ringMesh = makeMesh('eye_telemetry_meridian_ring', ringGeo, matBrass);
        ringMesh.rotation.set(0.32, 0, 0.18);
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const tickGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.052 * S, 0.006 * S, 1, 2.4);
        const nodeGeo = new THREE.OctahedronGeometry(0.022 * S, 0);
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2;
            const px = Math.cos(ang) * L.rRing;
            const py = Math.sin(ang) * L.rRing;
            const tick = makeMesh(`eye_ring_caliper_${i}`, tickGeo, matMetal);
            tick.position.set(px, py, 0);
            tick.rotation.z = ang;
            ringMesh.add(tick);
            if (i % 2 === 0) {
                const sensor = makeMesh(`eye_ring_sensor_${i}`, bakeConvexEdgeHighlight(makeFaceted(nodeGeo.clone())), matGlow, false);
                sensor.position.set(px * 1.07, py * 1.07, 0);
                ringMesh.add(sensor);
            }
        }
        tickGeo.dispose();
        nodeGeo.dispose();
    }

    // ---- 8. Sockets, Colliders & Finalize ----
    addSocket('label_anchor', animGroup, [0, L.eyeY + L.rEye + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(plinth, { name: 'col_eye_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(scleraMesh, { name: 'col_eye_globe', type: 'sphere', parentNode: animGroup, layer: 'prop' });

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