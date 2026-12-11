// Asset: plague_beak_mask | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (face_wear) | Rig: hinge_mechanism | Pivot: attach-point
// Articulated gothic apothecary beak mask with hinged herb-chamber jaw, foldable temple arms, and flip-up loupe.

export const meta = {
    id: 'plague_beak_mask',
    name: 'Plague Beak Mask',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_face', 'articulated_jaw', 'foldable_temples'],
    sceneTags: ['mask', 'wearable', 'gothic', 'apothecary', 'face_wear', 'victorian'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'raven_brass', options: ['raven_brass', 'ivory_plague', 'crimson_alchemist'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        beakLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasApothecaryLoupe: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Raven Apothecary', values: { colorway: 'raven_brass', fitClearance: 1.0, beakLength: 1.0, hasApothecaryLoupe: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Courier Mask', values: { colorway: 'raven_brass', fitClearance: 0.95, beakLength: 0.75, hasApothecaryLoupe: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Alchemist', values: { colorway: 'crimson_alchemist', fitClearance: 1.1, beakLength: 1.35, hasApothecaryLoupe: true, openAmount: 0.4, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Herb Purge', values: { colorway: 'raven_brass', fitClearance: 1.0, beakLength: 1.15, hasApothecaryLoupe: true, openAmount: 0.8, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ivory Masquerade', values: { colorway: 'ivory_plague', fitClearance: 1.05, beakLength: 1.25, hasApothecaryLoupe: false, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['plague_doctor_hat', 'apothecary_satchel', 'brass_incense_censer', 'victorian_lantern_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['raven_brass', 'ivory_plague', 'crimson_alchemist'], 'raven_brass');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.15, 1.0);
    const beakLength = clamp(options.beakLength, 0.75, 1.35, 1.0);
    const hasApothecaryLoupe = options.hasApothecaryLoupe !== undefined ? Boolean(options.hasApothecaryLoupe) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, beakLength, hasApothecaryLoupe, openAmount, nightMode, scale: S });

    const PALETTES = {
        raven_brass: {
            leather: '#2E333B',
            trim: '#4A3423',
            lining: '#23262C',
            brass: '#D4A24C',
            glass: '#7FD1AE',
            core: '#FF9E2C'
        },
        ivory_plague: {
            leather: '#E8DEC8',
            trim: '#6E4726',
            lining: '#3A312A',
            brass: '#C9973E',
            glass: '#8FD3F4',
            core: '#00E5FF'
        },
        crimson_alchemist: {
            leather: '#6B242E',
            trim: '#36231C',
            lining: '#26181A',
            brass: '#DFAF58',
            glass: '#F4A261',
            core: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.raven_brass;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        headH: 0.42
    });

    const L = strictLayout({
        S,
        bridgeZ: Math.max(0.018, clr.bridgeZ || 0.022) * S,
        templeX: Math.max(0.148, clr.templeHalfW || 0.152) * S * fitClearance,
        templeY: 0.016 * S,
        templeZ: -0.028 * S,
        templeLen: Math.max(0.19, clr.templeLen || 0.21) * S,
        beakLen: 0.24 * S * beakLength,
        beakDrop: 0.068 * S * beakLength,
        eyeX: 0.062 * S * (0.94 + 0.06 * fitClearance),
        eyeY: 0.024 * S,
        eyeZ: 0.026 * S,
        rEyeOuter: 0.044 * S,
        rEyeInner: 0.032 * S,
        rRivet: 0.0055 * S,
        jawPivotY: -0.042 * S,
        jawPivotZ: 0.048 * S,
        jawOpenRad: THREE.MathUtils.degToRad(26 * openAmount),
        loupeFlipRad: THREE.MathUtils.degToRad(-68 * openAmount)
    });

    const matLeather = makeMat('mat_mask_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_mask_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.66, metalness: 0.05, microKind: 'leather'
    });
    const matLining = makeMat('mat_mask_lining', 'cloth_accent', {
        color: pal.lining, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_mask_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matGlass = makeMat('mat_mask_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_mask_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('mat_mask_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#25211E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E5B85B';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx, cy + r * 0.62);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.26, r * 0.18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.44, cy - r * 0.10);
        ctx.quadraticCurveTo(cx, cy - r * 0.45, cx + r * 0.44, cy - r * 0.10);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.30, cy + r * 0.28);
        ctx.quadraticCurveTo(cx, cy + r * 0.05, cx + r * 0.30, cy + r * 0.28);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.raven_brass;
        if (matByName.mat_mask_leather) matByName.mat_mask_leather.color.set(p.leather);
        if (matByName.mat_mask_trim) matByName.mat_mask_trim.color.set(p.trim);
        if (matByName.mat_mask_lining) matByName.mat_mask_lining.color.set(p.lining);
        if (matByName.mat_mask_brass) matByName.mat_mask_brass.color.set(p.brass);
        if (matByName.mat_mask_glass) matByName.mat_mask_glass.color.set(p.glass);
        if (matByName.mat_mask_core) {
            matByName.mat_mask_core.color.set(p.core);
            setDayEmissive(matByName.mat_mask_core, p.core, 0.25);
            setNightEmissive(matByName.mat_mask_core, p.core, 1.45);
        }
    });

    // Shared cross-section profiles for lofts
    const sFaceShell = [
        [1.0, -0.55], [0.88, 0.45], [0.35, 0.65], [-0.35, 0.65],
        [-0.88, 0.45], [-1.0, -0.55], [-0.45, -0.70], [0.45, -0.70]
    ];
    const sUpperBeak = [
        [0.0, 1.08], [-0.66, 0.62], [-1.0, 0.02], [-0.84, -0.44],
        [0.0, -0.48], [0.84, -0.44], [1.0, 0.02], [0.66, 0.62]
    ];
    const sLowerJaw = [
        [0.0, 0.24], [-0.82, 0.16], [-0.90, -0.22], [-0.52, -0.80],
        [0.0, -0.96], [0.52, -0.80], [0.90, -0.22], [0.82, 0.16]
    ];

    // 1. Primary Sculpted Faceplate Shell (hugs host brow/cheeks with full clearance)
    const facePath = [
        [-L.templeX, L.templeY, L.templeZ],
        [-L.templeX * 0.84, 0.012 * S, 0.002 * S],
        [-L.eyeX, 0.018 * S, L.bridgeZ + 0.006 * S],
        [0, 0.026 * S, L.bridgeZ + 0.016 * S],
        [L.eyeX, 0.018 * S, L.bridgeZ + 0.006 * S],
        [L.templeX * 0.84, 0.012 * S, 0.002 * S],
        [L.templeX, L.templeY, L.templeZ]
    ];
    const faceStations = [
        { t: 0.0, profile: sFaceShell, scaleX: 0.044 * S, scaleY: 0.012 * S },
        { t: 0.18, profile: sFaceShell, scaleX: 0.068 * S, scaleY: 0.015 * S },
        { t: 0.36, profile: sFaceShell, scaleX: 0.082 * S, scaleY: 0.017 * S },
        { t: 0.50, profile: sFaceShell, scaleX: 0.092 * S, scaleY: 0.018 * S },
        { t: 0.64, profile: sFaceShell, scaleX: 0.082 * S, scaleY: 0.017 * S },
        { t: 0.82, profile: sFaceShell, scaleX: 0.068 * S, scaleY: 0.015 * S },
        { t: 1.0, profile: sFaceShell, scaleX: 0.044 * S, scaleY: 0.012 * S }
    ];
    const faceShell = markNamedPart(makeMesh(
        'mask_faceplate_shell',
        makeLoftSurface(facePath, faceStations, { tubularSeg: 20, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }),
        matLeather
    ));
    animGroup.add(faceShell);

    // Inner suede comfort lining cushion (back-3/4 craftsmanship)
    const liningPath = facePath.map((pt) => [pt[0] * 0.96, pt[1], pt[2] - 0.010 * S]);
    const liningStations = faceStations.map((st) => ({
        t: st.t, profile: sFaceShell, scaleX: st.scaleX * 0.86, scaleY: st.scaleY * 0.55
    }));
    animGroup.add(makeMesh(
        'mask_inner_lining',
        makeLoftSurface(liningPath, liningStations, { tubularSeg: 16, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }),
        matLining
    ));

    // Upper brow leather trim piping & lower cheek piping
    const browPipingPts = facePath.map((pt, i) => {
        const lift = [0.044, 0.068, 0.082, 0.094, 0.082, 0.068, 0.044][i] * S;
        return [pt[0], pt[1] + lift, pt[2] + 0.005 * S];
    });
    animGroup.add(makeMesh('mask_brow_piping', makeTaperedTube(browPipingPts, 0.009 * S, 18, 8, { profile: 'd_trim', normalHint: [0, 0, 1] }), matTrim));

    const cheekPipingPts = facePath.map((pt, i) => {
        const drop = [0.042, 0.066, 0.078, 0.082, 0.078, 0.066, 0.042][i] * S;
        return [pt[0], pt[1] - drop, pt[2] + 0.005 * S];
    });
    animGroup.add(makeMesh('mask_cheek_piping', makeTaperedTube(cheekPipingPts, 0.008 * S, 18, 8, { profile: 'd_trim', normalHint: [0, 0, 1] }), matTrim));

    // Forehead sculpted crest plate + gilded apothecary decal
    const browPlate = makeMesh('mask_brow_crest_plate', makeRoundedBox(0.056 * S, 0.054 * S, 0.018 * S, 0.009 * S, 2, 2.4), matBrass);
    browPlate.position.set(0, 0.076 * S, L.bridgeZ + 0.025 * S);
    browPlate.rotation.x = -0.18;
    animGroup.add(browPlate);
    mountSurfaceDecal('mask_brow_emblem_decal', browPlate, matCrest, [0.040 * S, 0.040 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 2. Iconic Curved Upper Beak Loft + Brass Tip Cap + Dorsal Stitched Ridge
    const beakPath = [
        [0, 0.008 * S, L.bridgeZ + 0.004 * S],
        [0, 0.002 * S, L.bridgeZ + L.beakLen * 0.28],
        [0, -L.beakDrop * 0.24, L.bridgeZ + L.beakLen * 0.58],
        [0, -L.beakDrop * 0.62, L.bridgeZ + L.beakLen * 0.84],
        [0, -L.beakDrop, L.bridgeZ + L.beakLen]
    ];
    const beakStations = [
        { t: 0.0, profile: sUpperBeak, scaleX: 0.064 * S, scaleY: 0.056 * S },
        { t: 0.28, profile: sUpperBeak, scaleX: 0.054 * S, scaleY: 0.048 * S },
        { t: 0.58, profile: sUpperBeak, scaleX: 0.038 * S, scaleY: 0.036 * S },
        { t: 0.84, profile: sUpperBeak, scaleX: 0.022 * S, scaleY: 0.022 * S },
        { t: 1.0, profile: sUpperBeak, scaleX: 0.007 * S, scaleY: 0.008 * S }
    ];
    const upperBeakMesh = markNamedPart(makeMesh(
        'mask_upper_beak',
        makeLoftSurface(beakPath, beakStations, { tubularSeg: 18, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }),
        matLeather
    ));
    animGroup.add(upperBeakMesh);

    // Brass armored beak-tip ferrule cap (last 22% of beak)
    const tipPath = [
        [0, -L.beakDrop * 0.58, L.bridgeZ + L.beakLen * 0.80],
        [0, -L.beakDrop * 0.82, L.bridgeZ + L.beakLen * 0.92],
        [0, -L.beakDrop * 1.04, L.bridgeZ + L.beakLen * 1.02]
    ];
    const tipStations = [
        { t: 0.0, profile: sUpperBeak, scaleX: 0.026 * S, scaleY: 0.026 * S },
        { t: 0.55, profile: sUpperBeak, scaleX: 0.017 * S, scaleY: 0.018 * S },
        { t: 1.0, profile: sUpperBeak, scaleX: 0.005 * S, scaleY: 0.006 * S }
    ];
    animGroup.add(makeMesh(
        'mask_beak_brass_tip',
        makeLoftSurface(tipPath, tipStations, { tubularSeg: 8, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }),
        matBrass
    ));

    // Dorsal brass spine strip + chunky rivets along top of beak
    const spinePts = beakPath.slice(0, 4).map((pt, i) => {
        const rY = [0.058, 0.049, 0.037, 0.023][i] * S;
        return [0, pt[1] + rY, pt[2]];
    });
    animGroup.add(makeMesh('mask_beak_dorsal_seam', makeTaperedTube(spinePts, [0.009 * S, 0.006 * S], 12, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }), matTrim));

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let i = 0; i < 4; i++) {
        const pt = spinePts[i];
        const rv = makeMesh(`beak_spine_rivet_${i + 1}`, rivetGeo, matBrass);
        rv.position.set(0, pt[1] + 0.004 * S, pt[2]);
        animGroup.add(rv);
    }

    // Side brass breather filter pods on upper beak flanks
    const ventProfile = [
        [0, 0], [0.020 * S, 0], [0.022 * S, 0.008 * S], [0.018 * S, 0.014 * S],
        [0.013 * S, 0.014 * S], [0.011 * S, 0.009 * S], [0, 0.009 * S]
    ];
    const ventGeo = makeLatheProfile(ventProfile, 12);
    const ventGlowGeo = makeFaceted(new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.006 * S, 8));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ventPod = makeMesh(`beak_vent_pod_${side}`, ventGeo, matBrass);
        ventPod.position.set(sgn * 0.044 * S, -0.006 * S, L.bridgeZ + L.beakLen * 0.34);
        ventPod.rotation.z = -sgn * Math.PI * 0.5;
        ventPod.rotation.y = sgn * 0.24;
        animGroup.add(ventPod);

        const ventCore = makeMesh(`beak_vent_ember_${side}`, ventGlowGeo, matCore, false);
        ventCore.position.set(sgn * 0.052 * S, -0.006 * S, L.bridgeZ + L.beakLen * 0.34);
        ventCore.rotation.z = -sgn * Math.PI * 0.5;
        ventCore.rotation.y = sgn * 0.24;
        animGroup.add(ventCore);
    }

    // 3. Articulated Lower Beak / Herb-Chamber Jaw (`mask_jaw_pivot`)
    const jawPivot = markNamedPart(mountPivotAtLocal('mask_jaw_pivot', animGroup, [0, L.jawPivotY, L.jawPivotZ], {
        role: 'mask_jaw', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    }));
    const jawHost = makeOffsetGroup(jawPivot, 'mask_jaw_offset', { rot: [L.jawOpenRad, 0, 0] });

    const jawLen = L.beakLen * 0.68;
    const jawPath = [
        [0, 0.0, -0.012 * S],
        [0, -0.010 * S, jawLen * 0.42],
        [0, -0.024 * S, jawLen * 0.82],
        [0, -0.032 * S, jawLen]
    ];
    const jawStations = [
        { t: 0.0, profile: sLowerJaw, scaleX: 0.050 * S, scaleY: 0.030 * S },
        { t: 0.42, profile: sLowerJaw, scaleX: 0.038 * S, scaleY: 0.024 * S },
        { t: 0.82, profile: sLowerJaw, scaleX: 0.020 * S, scaleY: 0.015 * S },
        { t: 1.0, profile: sLowerJaw, scaleX: 0.008 * S, scaleY: 0.007 * S }
    ];
    jawHost.add(markNamedPart(makeMesh(
        'mask_lower_beak_jaw',
        makeLoftSurface(jawPath, jawStations, { tubularSeg: 12, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }),
        matTrim
    )));

    // Brass chin hinge plate + aromatic herb-incense capsule inside jaw chamber
    const chinClasp = makeMesh('mask_jaw_chin_clasp', makeRoundedBox(0.052 * S, 0.024 * S, 0.026 * S, 0.007 * S, 2, 2.4), matBrass);
    chinClasp.position.set(0, -0.020 * S, 0.006 * S);
    jawHost.add(chinClasp);

    const herbCore = makeMesh('mask_herb_incense_core', makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matCore, false);
    herbCore.position.set(0, -0.002 * S, jawLen * 0.42);
    jawHost.add(herbCore);

    const herbGrate = makeMesh('mask_herb_grate_bar', makeRoundedBox(0.044 * S, 0.007 * S, 0.048 * S, 0.002 * S, 2, 2.2), matBrass);
    herbGrate.position.set(0, 0.004 * S, jawLen * 0.42);
    jawHost.add(herbGrate);

    // 4. Twin Chunky Brass Goggle Eye-Bezels + Domed Lenses
    const bezelProfile = [
        [0, 0], [L.rEyeOuter, 0], [L.rEyeOuter * 1.04, 0.014 * S], [L.rEyeOuter * 0.96, 0.026 * S],
        [L.rEyeInner, 0.026 * S], [L.rEyeInner, 0.008 * S], [0, 0.008 * S]
    ];
    const bezelGeo = makeLatheProfile(bezelProfile, 18);
    const lensProfile = [
        [0, 0.024 * S], [L.rEyeInner * 0.55, 0.022 * S], [L.rEyeInner * 0.96, 0.014 * S],
        [L.rEyeInner * 0.96, 0.010 * S], [0, 0.010 * S]
    ];
    const lensGeo = makeLatheProfile(lensProfile, 16);
    const backingGeo = new THREE.CylinderGeometry(L.rEyeInner * 0.92, L.rEyeInner * 0.92, 0.006 * S, 12);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const goggleGroup = new THREE.Group();
        goggleGroup.name = `eye_goggle_group_${side}`;
        goggleGroup.position.set(sgn * L.eyeX, L.eyeY, L.eyeZ);
        goggleGroup.rotation.y = sgn * 0.22;

        const bezel = markNamedPart(makeMesh(`eye_bezel_${side}`, bezelGeo, matBrass));
        bezel.rotation.x = Math.PI * 0.5;
        goggleGroup.add(bezel);

        const backing = makeMesh(`eye_recess_backing_${side}`, backingGeo, matLining);
        backing.rotation.x = Math.PI * 0.5;
        backing.position.z = 0.006 * S;
        goggleGroup.add(backing);

        const lens = makeMesh(`eye_glass_lens_${side}`, lensGeo, matGlass, false);
        lens.rotation.x = Math.PI * 0.5;
        goggleGroup.add(lens);

        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI * 0.5) + Math.PI * 0.25;
            const bolt = makeMesh(`eye_bolt_${side}_${b + 1}`, rivetGeo, matBrass);
            bolt.scale.setScalar(0.72);
            bolt.position.set(Math.cos(ang) * L.rEyeOuter * 0.88, Math.sin(ang) * L.rEyeOuter * 0.88, 0.025 * S);
            goggleGroup.add(bolt);
        }
        animGroup.add(goggleGroup);
    }

    // 5. Optional Asymmetric Apothecary Flip-Up Loupe (`frame_flip_pivot`) & Right-Side Herb Vial
    if (hasApothecaryLoupe) {
        const flipPivot = markNamedPart(mountPivotAtLocal(
            'frame_flip_pivot', animGroup,
            [L.eyeX, L.eyeY + L.rEyeOuter + 0.008 * S, L.eyeZ + 0.032 * S],
            { role: 'loupe_flip', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] } }
        ));
        const flipHost = makeOffsetGroup(flipPivot, 'frame_flip_offset', { rot: [L.loupeFlipRad, 0, 0] });

        const hingeBar = makeMesh('loupe_hinge_knuckle', makeRoundedBox(0.028 * S, 0.014 * S, 0.016 * S, 0.004 * S, 2, 2.3), matBrass);
        flipHost.add(hingeBar);

        const loupeArm = makeMesh('loupe_swing_arm', makeRoundedBox(0.012 * S, L.rEyeOuter + 0.012 * S, 0.008 * S, 0.003 * S, 2, 2.2), matBrass);
        loupeArm.position.set(0, -(L.rEyeOuter + 0.008 * S) * 0.5, 0.006 * S);
        flipHost.add(loupeArm);

        const rLoupeOuter = L.rEyeOuter * 0.82;
        const rLoupeInner = L.rEyeInner * 0.78;
        const loupeRingGeo = makeLatheProfile([
            [0, 0], [rLoupeOuter, 0], [rLoupeOuter, 0.014 * S], [rLoupeInner, 0.014 * S], [rLoupeInner, 0.004 * S], [0, 0.004 * S]
        ], 16);
        const loupeRing = makeMesh('loupe_brass_ring', loupeRingGeo, matBrass);
        loupeRing.position.set(0, -(L.rEyeOuter + 0.008 * S), 0.006 * S);
        loupeRing.rotation.x = Math.PI * 0.5;
        flipHost.add(loupeRing);

        const loupeGlass = makeMesh('loupe_glass_lens', makeLatheProfile([
            [0, 0.013 * S], [rLoupeInner * 0.94, 0.009 * S], [rLoupeInner * 0.94, 0.006 * S], [0, 0.006 * S]
        ], 14), matGlass, false);
        loupeGlass.position.set(0, -(L.rEyeOuter + 0.008 * S), 0.006 * S);
        loupeGlass.rotation.x = Math.PI * 0.5;
        flipHost.add(loupeGlass);

        // Asymmetric alchemical herb-tonic vial clipped to the right cheek/temple rim
        const vialGroup = new THREE.Group();
        vialGroup.name = 'apothecary_vial_r';
        vialGroup.position.set(-L.templeX * 0.92, -0.022 * S, 0.008 * S);
        vialGroup.rotation.z = 0.22;
        vialGroup.rotation.x = 0.14;

        const vialClip = makeMesh('vial_brass_clamp', makeRoundedBox(0.028 * S, 0.018 * S, 0.024 * S, 0.005 * S, 2, 2.3), matBrass);
        vialClip.position.set(0.010 * S, 0.006 * S, 0);
        const vialBody = makeMesh('vial_glass_tube', makeLatheProfile([
            [0, -0.032 * S], [0.013 * S, -0.028 * S], [0.014 * S, 0.018 * S], [0.009 * S, 0.026 * S], [0, 0.026 * S]
        ], 12), matGlass, false);
        const vialLiquid = makeMesh('vial_tonic_core', makeLatheProfile([
            [0, -0.026 * S], [0.010 * S, -0.022 * S], [0.010 * S, 0.008 * S], [0, 0.008 * S]
        ], 10), matCore, false);
        const vialCap = makeMesh('vial_brass_cap', makeLatheProfile([
            [0, 0.022 * S], [0.012 * S, 0.022 * S], [0.012 * S, 0.034 * S], [0, 0.036 * S]
        ], 10), matBrass);
        vialGroup.add(vialClip, vialBody, vialLiquid, vialCap);
        animGroup.add(vialGroup);
    }

    // 6. Articulated Foldable Leather & Brass Temple Arms (`temple_l_pivot`, `temple_r_pivot`)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const templePivot = markNamedPart(mountPivotAtLocal(
            `temple_${side}_pivot`, animGroup,
            [sgn * L.templeX, L.templeY, L.templeZ],
            {
                role: 'temple_fold', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
                limitsDeg: side === 'l' ? { y: [0, 90] } : { y: [-90, 0] }
            }
        ));

        const hingeBoss = makeMesh(`temple_hinge_boss_${side}`, makeRoundedBox(0.018 * S, 0.036 * S, 0.024 * S, 0.006 * S, 2, 2.3), matBrass);
        templePivot.add(hingeBoss);

        const strapPts = [
            [0, 0, 0],
            [sgn * 0.004 * S, 0.004 * S, -L.templeLen * 0.35],
            [sgn * 0.003 * S, 0.002 * S, -L.templeLen * 0.72],
            [-sgn * 0.016 * S, -0.024 * S, -L.templeLen]
        ];
        templePivot.add(makeMesh(
            `temple_strap_${side}`,
            makeTaperedTube(strapPts, [0.014 * S, 0.012 * S, 0.011 * S, 0.009 * S], 14, 8, {
                profile: 'strap', aspect: 1.85, normalHint: [0, 1, 0]
            }),
            matTrim
        ));

        const buckle = makeMesh(`temple_buckle_${side}`, makeRoundedBox(0.014 * S, 0.036 * S, 0.028 * S, 0.005 * S, 2, 2.3), matBrass);
        buckle.position.set(sgn * 0.005 * S, 0.003 * S, -L.templeLen * 0.42);
        templePivot.add(buckle);

        const earHookCap = makeMesh(`temple_tip_cap_${side}`, makeRoundedBox(0.012 * S, 0.020 * S, 0.018 * S, 0.004 * S, 2, 2.3), matBrass);
        earHookCap.position.set(-sgn * 0.016 * S, -0.024 * S, -L.templeLen);
        templePivot.add(earHookCap);
    }

    // Standard blind-plug socket & analytical colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });
    addAutoCollider([faceShell, upperBeakMesh], { name: 'col_mask_main', type: 'box', parentNode: animGroup, layer: 'equipment', pad: 0.005 * S });
    addAutoCollider(jawHost, { name: 'col_mask_jaw', type: 'box', parentNode: jawPivot, layer: 'equipment', pad: 0.004 * S });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}