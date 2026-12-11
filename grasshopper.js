// Asset: grasshopper | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi Meadow Grasshopper with 6 articulated insect legs,
// pronotum shield, segmented abdomen, skinned antennae, and spreadable veined wings.

export const meta = {
    id: 'grasshopper',
    name: 'Meadow Grasshopper',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ambient_critter', 'jumping_insect'],
    sceneTags: ['insect', 'grasshopper', 'locust', 'meadow', 'arthropod', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_emerald', options: ['meadow_emerald', 'autumn_locust', 'jade_dew'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.36, max: 0.50, step: 0.02 },
        wingSpread: { type: 'number', group: 'structure', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        hasDewdropCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Meadow Hopper', values: { colorway: 'meadow_emerald', accentColor: '', bodyLength: 0.42, wingSpread: 0.0, hasDewdropCrown: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Nymph Sprout', values: { colorway: 'jade_dew', accentColor: '', bodyLength: 0.36, wingSpread: 0.0, hasDewdropCrown: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Giant Locust', values: { colorway: 'autumn_locust', accentColor: '', bodyLength: 0.50, wingSpread: 0.3, hasDewdropCrown: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Firefly Meadow', values: { colorway: 'jade_dew', accentColor: '#00E5FF', bodyLength: 0.44, wingSpread: 0.5, hasDewdropCrown: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gliding Hopper', values: { colorway: 'autumn_locust', accentColor: '#FF9E2C', bodyLength: 0.42, wingSpread: 0.9, hasDewdropCrown: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['spotted_ladybug', 'monarch_butterfly', 'clover_leaf_cluster', 'dewdrop_mushroom_stump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeConformedSaddlePad, makeCreatureHeadLoft,
        makeCurvedPatch, makeLoftSurface, makeTaperedTube, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeRoundedBox, makeStrutBetween,
        makeSkinnedTube, buildMechanicalLeg, snapToSurface,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_emerald', 'autumn_locust', 'jade_dew'], 'meadow_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.36, 0.50, 0.42);
    const wingSpread = clamp(options.wingSpread, 0.0, 1.0, 0.0);
    const hasDewdropCrown = options.hasDewdropCrown !== undefined ? Boolean(options.hasDewdropCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpread, hasDewdropCrown, nightMode, scale: S });

    const PALETTES = {
        meadow_emerald: {
            primary: '#56A846',
            dark: '#2E6F40',
            belly: '#D8E8A8',
            tegmina: '#68B852',
            membrane: '#B7F0B1',
            eye: '#261C14',
            horn: '#5A3A22',
            leaf: '#3B8C5A',
            pollen: '#E8B84B',
            glow: '#B8FF4D'
        },
        autumn_locust: {
            primary: '#C48A3E',
            dark: '#6E4726',
            belly: '#F2DCA6',
            tegmina: '#B37A34',
            membrane: '#F7D28B',
            eye: '#241812',
            horn: '#4A2E1A',
            leaf: '#8C6232',
            pollen: '#E69F3B',
            glow: '#FF9E2C'
        },
        jade_dew: {
            primary: '#3DA885',
            dark: '#1E5E4E',
            belly: '#D4F5E9',
            tegmina: '#4EC29B',
            membrane: '#A6F4EC',
            eye: '#18242A',
            horn: '#3A4A44',
            leaf: '#2A7A68',
            pollen: '#F2D06B',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyLen: bodyLength * S,
        thoraxLen: bodyLength * 0.42 * S,
        thoraxHalf: bodyLength * 0.21 * S,
        thoraxRx: 0.056 * S,
        thoraxRy: 0.054 * S,
        abdomenLen: bodyLength * 0.62 * S,
        headLen: 0.095 * S,
        craniumW: 0.088 * S,
        craniumH: 0.104 * S,
        hipY: 0.155 * S,
        footPadH: 0.014 * S,
        wingLen: bodyLength * 0.68 * S,
        wingW: 0.052 * S,
        wingSpread,
        hasDewdropCrown
    });

    const matPrimary = makeMat('mat_chitin_primary', 'organic_skin', {
        color: pal.primary, roughness: 0.36, metalness: 0.06,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.08, microKind: 'scales'
    });
    const matDark = makeMat('mat_chitin_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.44, metalness: 0.08, microKind: 'hide_wrinkle'
    });
    const matBelly = makeMat('mat_belly_cream', 'organic_skin', {
        color: pal.belly, roughness: 0.52, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matTegmina = makeMat('mat_wing_tegmina', 'cloth_accent', {
        color: pal.tegmina, roughness: 0.40, metalness: 0.05, microKind: 'cloth_fold'
    });
    const matMembrane = makeMat('mat_wing_membrane', 'glass_clear', {
        color: pal.membrane, roughness: 0.14, metalness: 0.12,
        transparent: true, opacity: 0.58, depthWrite: false
    });
    const matEye = makeMat('mat_compound_eye', 'glass_clear', {
        color: pal.eye, roughness: 0.08, metalness: 0.16
    });
    const matCatchlight = makeMat('mat_eye_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matHorn = makeMat('mat_claw_horn', 'wood_natural', {
        color: pal.horn, roughness: 0.68, metalness: 0.04, microKind: 'horn_bone'
    });
    const matLeafCharm = makeMat('mat_leaf_charm', 'cloth_accent', {
        color: pal.leaf, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPollen = makeMat('mat_pollen_bag', 'secondary_trim', {
        color: pal.pollen, roughness: 0.62, metalness: 0.04, microKind: 'woven_basket'
    });
    const matDewdrop = makeMat('mat_dewdrop_glass', 'glass_clear', {
        color: '#D8F8FF', roughness: 0.07, metalness: 0.12,
        transparent: true, opacity: 0.72, depthWrite: false
    });
    const matBioGlow = makeMat('mat_bio_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matWingVeinDecal = makeCanvasDecal('mat_wing_vein_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(30, 62, 34, 0.55)';
        ctx.lineWidth = Math.max(2, w * 0.012);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.50);
        ctx.quadraticCurveTo(w * 0.50, h * 0.36, w * 0.92, h * 0.50);
        ctx.stroke();

        ctx.lineWidth = Math.max(1.5, w * 0.007);
        for (let i = 1; i <= 7; i++) {
            const u = 0.14 + i * 0.095;
            const yMid = h * (0.44 + Math.sin(u * Math.PI) * -0.05);
            ctx.beginPath();
            ctx.moveTo(w * u, yMid);
            ctx.lineTo(w * (u + 0.06), h * 0.18);
            ctx.moveTo(w * u, yMid);
            ctx.lineTo(w * (u + 0.07), h * 0.80);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(255, 246, 229, 0.38)';
        for (let i = 0; i < 4; i++) {
            ctx.beginPath();
            ctx.ellipse(w * (0.28 + i * 0.15), h * 0.32, w * 0.025, h * 0.045, 0.35, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chitin_primary) matByName.mat_chitin_primary.color.set(p.primary);
        if (matByName.mat_chitin_dark) matByName.mat_chitin_dark.color.set(p.dark);
        if (matByName.mat_belly_cream) matByName.mat_belly_cream.color.set(p.belly);
        if (matByName.mat_wing_tegmina) matByName.mat_wing_tegmina.color.set(p.tegmina);
        if (matByName.mat_wing_membrane) matByName.mat_wing_membrane.color.set(p.membrane);
        if (matByName.mat_compound_eye) matByName.mat_compound_eye.color.set(p.eye);
        if (matByName.mat_claw_horn) matByName.mat_claw_horn.color.set(p.horn);
        if (matByName.mat_leaf_charm) matByName.mat_leaf_charm.color.set(p.leaf);
        if (matByName.mat_pollen_bag) matByName.mat_pollen_bag.color.set(p.pollen);
        if (matByName.mat_bio_glow) {
            matByName.mat_bio_glow.color.set(g);
            setDayEmissive(matByName.mat_bio_glow, g, 0.15);
            setNightEmissive(matByName.mat_bio_glow, g, 1.45);
        }
    });

    // 1. Root & Sculpted Thorax + Pronotum Shield
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.thoraxLen, L.thoraxRx, L.thoraxRy, 0.94, 0.92, 0.010 * S, {
        dorsalRidge: 0.008 * S, sternalKeel: 0.004 * S, bellyFlat: 0.08
    });
    const thoraxMesh = markNamedPart(makeMesh('grasshopper_thorax', torsoSpec.makeTorsoGeo({ tubularSeg: 16, radialSeg: 14 }), matPrimary));
    bodyPivot.add(thoraxMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.thoraxHalf * 0.78);
    const sRear = torsoSpec.evalAtZ(-L.thoraxHalf * 0.76);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.28, L.thoraxLen * 0.68, 0.006 * S, 1 / (sMid.rx * 1.06), 0, { segX: 6, segY: 4, oval: 0.85 });
    const bellyPatch = makeMesh('thorax_sternum_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const pronotumGeo = makeConformedSaddlePad(torsoSpec, -L.thoraxHalf * 0.68, L.thoraxHalf * 0.84, {
        segZ: 10, segA: 12, spanAngleDeg: 132, thickness: 0.013 * S, clearance: 0.006 * S
    });
    const pronotumMesh = markNamedPart(makeMesh('pronotum_shield', pronotumGeo, matDark));
    bodyPivot.add(pronotumMesh);
    pronotumGeo.dispose();

    const keelPts = [];
    for (let i = 0; i <= 5; i++) {
        const zK = -L.thoraxHalf * 0.62 + (i / 5) * (L.thoraxHalf * 1.40);
        const sk = torsoSpec.evalAtZ(zK);
        keelPts.push([0, sk.topY + 0.018 * S, zK]);
    }
    const keelGeo = makeTaperedTube(keelPts, [0.006 * S, 0.009 * S, 0.010 * S, 0.009 * S, 0.007 * S, 0.005 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
    bodyPivot.add(makeMesh('pronotum_dorsal_keel', keelGeo, matPrimary));
    keelGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stripePts = [];
        for (let i = 0; i <= 4; i++) {
            const zS = -L.thoraxHalf * 0.58 + (i / 4) * (L.thoraxHalf * 1.32);
            const pSurf = torsoSpec.evalSurfaceAt(zS, sgn * 1.05, 0.016 * S);
            stripePts.push(pSurf);
        }
        const stripeGeo = makeTaperedTube(stripePts, 0.005 * S, 8, 6);
        bodyPivot.add(makeMesh(`pronotum_stripe_${side}`, stripeGeo, matBelly));
        stripeGeo.dispose();
    }

    // 2. Segmented Articulated Abdomen
    const abdomenPivot = markNamedPart(mountPivotAtLocal('abdomen_pivot', bodyPivot, [0, sRear.cy + 0.004 * S, -L.thoraxHalf * 0.72], {
        role: 'tail_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-15, 20], y: [-20, 20] }
    }));

    const abdPath = [
        [0, 0.006 * S, 0.022 * S],
        [0, 0.008 * S, -L.abdomenLen * 0.18],
        [0, 0.002 * S, -L.abdomenLen * 0.44],
        [0, -0.008 * S, -L.abdomenLen * 0.72],
        [0, -0.012 * S, -L.abdomenLen * 0.94],
        [0, -0.006 * S, -L.abdomenLen * 1.04]
    ];
    const abdStations = [
        { t: 0.00, profile: 'circle', scaleX: 0.044 * S, scaleY: 0.042 * S },
        { t: 0.22, profile: 'circle', scaleX: 0.048 * S, scaleY: 0.046 * S },
        { t: 0.50, profile: 'circle', scaleX: 0.043 * S, scaleY: 0.040 * S },
        { t: 0.76, profile: 'circle', scaleX: 0.032 * S, scaleY: 0.030 * S },
        { t: 0.92, profile: 'circle', scaleX: 0.019 * S, scaleY: 0.018 * S },
        { t: 1.00, profile: 'circle', scaleX: 0.007 * S, scaleY: 0.007 * S }
    ];
    const abdGeo = makeLoftSurface(abdPath, abdStations, { tubularSeg: 18, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    abdomenPivot.add(markNamedPart(makeMesh('abdomen_core', abdGeo, matPrimary)));
    abdGeo.dispose();

    const segCount = 6;
    for (let i = 0; i < segCount; i++) {
        const u = (i + 0.5) / segCount;
        const zRing = -L.abdomenLen * (0.12 + u * 0.74);
        const yRing = (0.008 - u * 0.018) * S;
        const rxRing = (0.050 - u * 0.025) * S;
        const ryRing = (0.048 - u * 0.024) * S;
        const ringPts = [];
        for (let k = 0; k <= 8; k++) {
            const ang = -Math.PI * 0.62 + (k / 8) * (Math.PI * 1.24);
            ringPts.push([Math.sin(ang) * (rxRing + 0.003 * S), yRing + Math.cos(ang) * (ryRing + 0.003 * S), zRing]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.0065 * S, 10, 6, { profile: 'strap' });
        abdomenPivot.add(makeMesh(`abdomen_tergite_${i + 1}`, ringGeo, i % 2 === 0 ? matDark : matPrimary));
        ringGeo.dispose();

        const sternGeo = makeRoundedBox(rxRing * 1.15, 0.011 * S, L.abdomenLen * 0.11, 0.004 * S, 2, 2.2);
        const sternMesh = makeMesh(`abdomen_sternite_${i + 1}`, sternGeo, matBelly);
        sternMesh.position.set(0, yRing - ryRing * 0.88, zRing);
        abdomenPivot.add(sternMesh);
        sternGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cercusGeo = makeTaperedTube([
            [sgn * 0.008 * S, -0.006 * S, -L.abdomenLen * 0.94],
            [sgn * 0.018 * S, 0.004 * S, -L.abdomenLen * 1.07]
        ], [0.005 * S, 0.0018 * S], 6, 6);
        abdomenPivot.add(makeMesh(`abdomen_cercus_${side}`, cercusGeo, matHorn));
        cercusGeo.dispose();
    }

    // 3. Neck, Arthropod Head, Compound Eyes, Mandibles & Skinned Antennae
    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + 0.008 * S, L.thoraxHalf * 0.78], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 22], y: [-30, 30], z: [-15, 15] }
    });
    const neckCollarGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.05, scaleY: 0.95, scaleZ: 1.15 });
    const neckCollar = makeMesh('neck_collar', neckCollarGeo, matDark);
    neckCollar.position.set(0, 0.004 * S, 0.016 * S);
    neckPivot.add(neckCollar);
    neckCollarGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.014 * S, 0.044 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-40, 40], z: [-18, 18] }
    }));

    const headGeo = makeCreatureHeadLoft({
        headProfile: 'arthropod_insect',
        headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: L.craniumW * 0.70, snoutH: L.craniumH * 0.62, snoutDrop: -0.024 * S, browRidge: 0.006 * S
    });
    const headMesh = markNamedPart(makeMesh('grasshopper_head', headGeo, matPrimary));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.026 * S;
    const eyeGeo = makeSmoothBlob(rEye, { wSeg: 12, hSeg: 10, amp: 0.01, scaleX: 0.68, scaleY: 1.32, scaleZ: 0.88 });
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.24, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeMesh = markNamedPart(makeMesh(`compound_eye_${side}`, eyeGeo, matEye, false));
        eyeMesh.userData.aoOccluder = false;
        eyeMesh.userData.aoReceiver = false;

        const clA = makeMesh(`eye_catchlight_a_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(sgn * rEye * 0.22, rEye * 0.42, rEye * 0.62);
        const clB = makeMesh(`eye_catchlight_b_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(-sgn * rEye * 0.10, -rEye * 0.25, rEye * 0.68);
        eyeMesh.add(clA, clB);

        snapToSurface(eyeMesh, headMesh, {
            parent: headPivot, azimuthDeg: sgn * 50, elevationDeg: 18, normalOffset: -rEye * 0.22
        });
    }
    eyeGeo.dispose();
    clBigGeo.dispose();
    clSmallGeo.dispose();

    const rOcellus = 0.0055 * S;
    const ocellusGeo = new THREE.SphereGeometry(rOcellus, 8, 6);
    for (const [tag, az, el] of [['c', 0, 14], ['l', 18, 30], ['r', -18, 30]]) {
        const oc = makeMesh(`head_ocellus_${tag}`, ocellusGeo, matBioGlow, false);
        snapToSurface(oc, headMesh, { parent: headPivot, azimuthDeg: az, elevationDeg: el, normalOffset: 0.001 * S });
    }
    ocellusGeo.dispose();

    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', headPivot, [0, -L.craniumH * 0.36, L.headLen * 0.44], {
        role: 'jaw_open', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const mandibleShape = [
        [0, 0], [0.018 * S, -0.004 * S], [0.014 * S, -0.026 * S], [0.002 * S, -0.032 * S], [-0.004 * S, -0.016 * S]
    ];
    const mandibleGeo = makeBeveledExtrude(mandibleShape, 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mand = makeMesh(`mandible_${side}`, mandibleGeo, matHorn);
        mand.position.set(sgn * 0.011 * S, 0.004 * S, 0.002 * S);
        mand.rotation.y = sgn * -0.28;
        jawPivot.add(mand);

        const palpGeo = makeTaperedTube([
            [sgn * 0.018 * S, -0.004 * S, 0.004 * S],
            [sgn * 0.025 * S, -0.018 * S, 0.020 * S],
            [sgn * 0.016 * S, -0.028 * S, 0.028 * S]
        ], [0.0045 * S, 0.0035 * S, 0.0025 * S], 8, 6);
        jawPivot.add(makeMesh(`maxillary_palp_${side}`, palpGeo, matBelly));
        palpGeo.dispose();
    }
    mandibleGeo.dispose();

    const scapeGeo = makeSmoothBlob(0.009 * S, { wSeg: 8, hSeg: 6, amp: 0.02 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antPivot = markNamedPart(makeBonePivot(`antenna_${side}_pivot`, headPivot, [sgn * 0.020 * S, L.craniumH * 0.36, L.headLen * 0.44], {
            role: 'antenna_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-30, 30], y: [-35, 35], z: [-25, 25] }
        }));
        const scape = makeMesh(`antenna_scape_${side}`, scapeGeo, matDark);
        antPivot.add(scape);

        // Hero asymmetry: left antenna arches gracefully higher, right sweeps slightly wider
        const antPts = side === 'l'
            ? [[0, 0, 0], [0.018 * S, 0.048 * S, 0.062 * S], [0.048 * S, 0.072 * S, 0.135 * S], [0.074 * S, 0.058 * S, 0.195 * S]]
            : [[0, 0, 0], [-0.026 * S, 0.036 * S, 0.064 * S], [-0.064 * S, 0.046 * S, 0.132 * S], [-0.092 * S, 0.024 * S, 0.184 * S]];
        const antRes = makeSkinnedTube(`antenna_${side}`, antPts, [0.006 * S, 0.0046 * S, 0.0034 * S, 0.0022 * S], matHorn, {
            boneCount: 3, bonePrefix: `antenna_${side}`, parent: antPivot
        });
        for (const b of antRes.bones) {
            registerJoint(b, { role: 'antenna_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-30, 30] } });
        }
    }
    scapeGeo.dispose();

    // 4. Folded / Spreadable Tegmina Forewings & Iridescent Hindwings
    const sWing = torsoSpec.evalAtZ(-L.thoraxHalf * 0.25);
    const tegminaShape = [
        [0, 0],
        [L.wingW * 0.72, -L.wingLen * 0.12],
        [L.wingW * 1.0, -L.wingLen * 0.48],
        [L.wingW * 0.76, -L.wingLen * 0.86],
        [L.wingW * 0.18, -L.wingLen * 1.0],
        [-L.wingW * 0.12, -L.wingLen * 0.82],
        [-L.wingW * 0.10, -L.wingLen * 0.22]
    ];
    const tegminaGeo = makeBeveledExtrude(tegminaShape, 0.007 * S, 0.0025 * S, { axis: 'y', cornerRadius: 0.008 * S });
    const hindWingShape = [
        [0, 0],
        [L.wingW * 1.15, -L.wingLen * 0.18],
        [L.wingW * 1.35, -L.wingLen * 0.56],
        [L.wingW * 0.82, -L.wingLen * 0.88],
        [L.wingW * 0.10, -L.wingLen * 0.90]
    ];
    const hindWingGeo = makeBeveledExtrude(hindWingShape, 0.004 * S, 0.0015 * S, { axis: 'y', cornerRadius: 0.006 * S });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, bodyPivot, [sgn * (L.thoraxRx * 0.68), sWing.topY - 0.004 * S, -L.thoraxHalf * 0.22], {
            role: 'wing_flap', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-15, 35], y: [-65, 65], z: [-25, 55] }
        }));

        const foldYaw = sgn * (0.08 + L.wingSpread * 0.92);
        const foldLiftX = 0.06 + L.wingSpread * 0.28;
        const foldRollZ = sgn * (-0.52 + L.wingSpread * 0.72);
        const wingOff = makeOffsetGroup(wingPivot, `wing_${side}_offset`, { rot: [foldLiftX, foldYaw, foldRollZ] });

        const tegMesh = makeMesh(`wing_tegmina_${side}`, tegminaGeo, matTegmina);
        if (side === 'r') {
            tegMesh.rotation.z = Math.PI;
            tegMesh.position.set(0, 0.007 * S, 0);
        }
        wingOff.add(tegMesh);

        mountSurfaceDecal(`wing_vein_decal_${side}`, tegMesh, matWingVeinDecal, [L.wingW * 0.82, L.wingLen * 0.78], {
            face: side === 'l' ? '+y' : '-y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: tegMesh
        });

        const hindOff = makeOffsetGroup(wingOff, `wing_hind_${side}_offset`, {
            rot: [0.02, sgn * (0.04 + L.wingSpread * 0.34), 0],
            pos: [0, -0.008 * S, -0.008 * S]
        });
        const hindMesh = makeMesh(`wing_hind_${side}`, hindWingGeo, matMembrane, false);
        if (side === 'r') {
            hindMesh.rotation.z = Math.PI;
            hindMesh.position.set(0, 0.004 * S, 0);
        }
        hindOff.add(hindMesh);

        const veinRibGeo = makeTaperedTube([
            [0, 0.004 * S, -0.01 * S],
            [sgn * L.wingW * 0.58, 0.004 * S, -L.wingLen * 0.55]
        ], [0.003 * S, 0.0014 * S], 6, 5);
        hindOff.add(makeMesh(`wing_bio_vein_${side}`, veinRibGeo, matBioGlow, false));
        veinRibGeo.dispose();
    }
    tegminaGeo.dispose();
    hindWingGeo.dispose();

    // 5. Six Articulated Insect Legs (buildMechanicalLeg: leg_l1..3, leg_r1..3)
    const footY = -L.hipY + L.footPadH;
    const kneeCapGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.02 });
    const hindKneeCapGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 0.9, scaleY: 1.15, scaleZ: 1.1 });
    const footPadGeo = makeRoundedBox(0.020 * S, L.footPadH * 1.4, 0.036 * S, 0.005 * S, 2, 2.2);
    const hindFootPadGeo = makeRoundedBox(0.026 * S, L.footPadH * 1.6, 0.052 * S, 0.006 * S, 2, 2.2);
    const spurGeo = makeLatheProfile([[0, 0], [0.0045 * S, 0.002 * S], [0.0028 * S, 0.010 * S], [0, 0.016 * S]], 6);

    const legConfigs = [
        {
            idx: 1,
            coxaX: L.thoraxRx * 0.78, coxaY: -0.022 * S, coxaZ: L.thoraxHalf * 0.56,
            kneeX: L.thoraxRx * 1.68, kneeY: -0.048 * S, kneeZ: L.thoraxHalf * 1.15,
            footX: L.thoraxRx * 1.92, footZ: L.thoraxHalf * 1.52,
            rFemur: 0.011 * S, rTibia: 0.0085 * S, isHind: false
        },
        {
            idx: 2,
            coxaX: L.thoraxRx * 0.86, coxaY: -0.024 * S, coxaZ: L.thoraxHalf * 0.02,
            kneeX: L.thoraxRx * 1.98, kneeY: -0.038 * S, kneeZ: -L.thoraxHalf * 0.08,
            footX: L.thoraxRx * 2.24, footZ: -L.thoraxHalf * 0.22,
            rFemur: 0.012 * S, rTibia: 0.009 * S, isHind: false
        },
        {
            idx: 3,
            coxaX: L.thoraxRx * 0.88, coxaY: -0.014 * S, coxaZ: -L.thoraxHalf * 0.50,
            kneeX: L.thoraxRx * 1.62, kneeY: 0.165 * S, kneeZ: -L.thoraxHalf * 1.48,
            footX: L.thoraxRx * 1.44, footZ: -L.thoraxHalf * 2.28,
            rFemur: 0.025 * S, rTibia: 0.011 * S, isHind: true
        }
    ];

    let frontLegLen = 0;
    let rearLegLen = 0;

    for (const cfg of legConfigs) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const prefix = `leg_${side}${cfg.idx}`;
            const leg = buildMechanicalLeg(prefix, bodyPivot, {
                coxaPos: [sgn * cfg.coxaX, cfg.coxaY, cfg.coxaZ],
                kneePos: [sgn * cfg.kneeX, cfg.kneeY, cfg.kneeZ],
                footPos: [sgn * cfg.footX, footY, cfg.footZ],
                includeFemurPivot: true,
                includeAnklePivot: true,
                coxaLimitsDeg: { y: [-28, 28] },
                femurLimitsDeg: { x: cfg.isHind ? [-45, 55] : [-35, 35] },
                kneeLimitsDeg: { x: cfg.isHind ? [-20, 75] : [-40, 40] }
            });

            if (side === 'l' && cfg.idx === 1) frontLegLen = leg.legLength;
            if (side === 'l' && cfg.idx === 3) rearLegLen = leg.legLength;

            const coxaSocket = makeMesh(`${prefix}_coxa_joint`, cfg.isHind ? hindKneeCapGeo : kneeCapGeo, matDark);
            leg.coxaPivot.add(coxaSocket);

            if (cfg.isHind) {
                const fEnd = leg.femurEndLocal;
                const fMid = [fEnd[0] * 0.42, fEnd[1] * 0.42, fEnd[2] * 0.42];
                const fUpper = [fEnd[0] * 0.78, fEnd[1] * 0.78, fEnd[2] * 0.78];
                const hindFemurGeo = makeTaperedTube(
                    [[0, 0, 0], fMid, fUpper, fEnd],
                    [cfg.rFemur * 0.85, cfg.rFemur * 1.38, cfg.rFemur * 0.92, cfg.rFemur * 0.62],
                    12, 10, { profile: 'd_trim', aspect: 1.32, normalHint: [0, 1, 0] }
                );
                leg.femurHost.add(markNamedPart(makeMesh(`${prefix}_femur`, hindFemurGeo, matPrimary)));
                hindFemurGeo.dispose();

                for (let c = 1; c <= 4; c++) {
                    const u = 0.22 + c * 0.14;
                    const ribGeo = makeRoundedBox(cfg.rFemur * 1.85, 0.007 * S, 0.011 * S, 0.002 * S, 2, 2.2);
                    const rib = makeMesh(`${prefix}_chevron_${c}`, ribGeo, matDark);
                    rib.position.set(fEnd[0] * u, fEnd[1] * u, fEnd[2] * u);
                    rib.rotation.x = 0.45;
                    leg.femurHost.add(rib);
                    ribGeo.dispose();
                }

                const hKnee = makeMesh(`${prefix}_knee_cap`, hindKneeCapGeo, matHorn);
                leg.kneePivot.add(hKnee);

                makeStrutBetween(`${prefix}_tibia`, [0, 0, 0], leg.footEndLocal, [cfg.rTibia * 1.15, cfg.rTibia * 0.78], matPrimary, {
                    embed: 0.012 * S, radialSeg: 8, parent: leg.kneePivot
                });

                const tEnd = leg.footEndLocal;
                for (let sp = 1; sp <= 4; sp++) {
                    const u = 0.22 + sp * 0.16;
                    for (const spSide of [-1, 1]) {
                        const spur = makeMesh(`${prefix}_spur_${sp}_${spSide > 0 ? 'a' : 'b'}`, spurGeo, matHorn);
                        spur.position.set(
                            tEnd[0] * u + spSide * cfg.rTibia * 0.65,
                            tEnd[1] * u,
                            tEnd[2] * u - cfg.rTibia * 0.45
                        );
                        spur.rotation.x = -Math.PI * 0.58;
                        spur.rotation.z = spSide * -0.35;
                        leg.kneePivot.add(spur);
                    }
                }
            } else {
                makeStrutBetween(`${prefix}_femur`, [0, 0, 0], leg.femurEndLocal, [cfg.rFemur * 1.12, cfg.rFemur * 0.88], matPrimary, {
                    embed: 0.010 * S, radialSeg: 8, parent: leg.femurHost
                });
                const kCap = makeMesh(`${prefix}_knee_cap`, kneeCapGeo, matDark);
                leg.kneePivot.add(kCap);

                makeStrutBetween(`${prefix}_tibia`, [0, 0, 0], leg.footEndLocal, [cfg.rTibia * 1.05, cfg.rTibia * 0.76], matDark, {
                    embed: 0.010 * S, radialSeg: 8, parent: leg.kneePivot
                });
            }

            const footHost = leg.anklePivot || leg.kneePivot;
            const footPad = makeMesh(`${prefix}_tarsus`, cfg.isHind ? hindFootPadGeo : footPadGeo, matHorn);
            footPad.position.set(0, -L.footPadH * 0.25, cfg.isHind ? 0.010 * S : 0.008 * S);
            footHost.add(footPad);
        }
    }
    kneeCapGeo.dispose();
    hindKneeCapGeo.dispose();
    footPadGeo.dispose();
    hindFootPadGeo.dispose();
    spurGeo.dispose();

    // 6. Hero Asymmetric Accents (Morning Dewdrop Gem + Clover Leaf Saddle Charm + Flank Pollen Satchel)
    if (L.hasDewdropCrown) {
        const sCharm = torsoSpec.evalSurfaceFrameAt(L.thoraxHalf * 0.25, 0.55, 0.015 * S);
        const leafShape = [
            [0, 0], [0.018 * S, 0.010 * S], [0.022 * S, 0.028 * S],
            [0.004 * S, 0.036 * S], [-0.014 * S, 0.026 * S], [-0.012 * S, 0.008 * S]
        ];
        const leafGeo = makeBeveledExtrude(leafShape, 0.005 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.005 * S });
        const leafCharm = markNamedPart(makeMesh('pronotum_leaf_charm', leafGeo, matLeafCharm));
        leafCharm.position.set(sCharm.pos[0], sCharm.pos[1], sCharm.pos[2]);
        leafCharm.rotation.set(0.18, 0.35, -0.42);
        bodyPivot.add(leafCharm);
        leafGeo.dispose();

        const dewGeo = makeSmoothBlob(0.015 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.05, scaleY: 0.85, scaleZ: 1.05 });
        const dewMesh = markNamedPart(makeMesh('morning_dewdrop', dewGeo, matDewdrop, false));
        dewMesh.position.set(sCharm.pos[0] + 0.004 * S, sCharm.pos[1] + 0.011 * S, sCharm.pos[2] + 0.012 * S);
        bodyPivot.add(dewMesh);
        dewGeo.dispose();

        const dewCoreGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
        const dewCore = makeMesh('dewdrop_bio_core', dewCoreGeo, matBioGlow, false);
        dewMesh.add(dewCore);
        dewCoreGeo.dispose();

        const sSatchel = torsoSpec.evalSurfaceFrameAt(-L.thoraxHalf * 0.12, -1.18, 0.012 * S);
        const satchelGeo = makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.82, scaleY: 0.96, scaleZ: 1.12 });
        const satchel = markNamedPart(makeMesh('flank_pollen_satchel', satchelGeo, matPollen));
        satchel.position.set(sSatchel.pos[0], sSatchel.pos[1], sSatchel.pos[2]);
        bodyPivot.add(satchel);
        satchelGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0.01 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.018 * S, 0.024 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, [0, sMid.topY + 0.022 * S, 0.01 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(animGroup, { name: 'col_grasshopper_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_grasshopper_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    const axleSpan = (legConfigs[0].footZ - legConfigs[2].footZ);

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number(axleSpan.toFixed(4)),
            stridePhaseCount: 6
        }
    });
}