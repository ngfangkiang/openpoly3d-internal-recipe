// Asset: plague_doctor_mask | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory | Rig Class: hinge_mechanism | Pivot: attach-point
// Style: Victorian Gothic / Pop Mart Stylized plague doctor leather mask with stitching.

export const meta = {
    id: 'plague_doctor_mask',
    name: 'Plague Doctor Mask',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_head', 'face_wear', 'articulated_jaw'],
    sceneTags: ['mask', 'wearable', 'gothic', 'headgear', 'plague_doctor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'charcoal_leather', options: ['charcoal_leather', 'aged_parchment', 'crimson_alchemist'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        beakLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        jawOpenAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasStitchedRib: { type: 'boolean', group: 'structure', default: true },
        goggleGlow: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Inquisitor Black', values: { colorway: 'charcoal_leather', fitClearance: 1.0, beakLength: 1.0, jawOpenAmount: 0.0, hasStitchedRib: true, goggleGlow: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cover', values: { colorway: 'aged_parchment', fitClearance: 0.95, beakLength: 0.8, jawOpenAmount: 0.0, hasStitchedRib: false, goggleGlow: false, scale: 0.9 } },
        grand_max: { label: 'Overdose Beak', values: { colorway: 'crimson_alchemist', fitClearance: 1.1, beakLength: 1.3, jawOpenAmount: 0.4, hasStitchedRib: true, goggleGlow: true, scale: 1.1 } },
        night_or_state: { label: 'Spectral Glow', values: { colorway: 'charcoal_leather', fitClearance: 1.0, beakLength: 1.1, jawOpenAmount: 0.2, hasStitchedRib: true, goggleGlow: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heretic Alchemist', values: { colorway: 'crimson_alchemist', fitClearance: 1.05, beakLength: 0.9, jawOpenAmount: 0.0, hasStitchedRib: false, goggleGlow: false, scale: 1.0 } }
    },
    relatedAssets: ['victorian_gothic_cowl', 'steampunk_goggles', 'alchemist_pouch', 'heretic_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeOffsetGroup, makeRoundedBox, makeTaperedTube, makeLatheProfile, makeFaceted,
        inferEquipmentRoleProfile, evalWearableClearance, makeHelmetShell, makeHelmetVisor,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['charcoal_leather', 'aged_parchment', 'crimson_alchemist'], 'charcoal_leather');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const beakLength = clamp(options.beakLength, 0.8, 1.3, 1.0);
    const jawOpenAmount = clamp(options.jawOpenAmount, 0.0, 1.0, 0.0);
    const hasStitchedRib = options.hasStitchedRib !== undefined ? Boolean(options.hasStitchedRib) : true;
    const goggleGlow = Boolean(options.goggleGlow);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, fitClearance, beakLength, jawOpenAmount, hasStitchedRib, goggleGlow, scale: S });

    const PALETTES = {
        charcoal_leather: { primary: '#24282F', accent: '#3E4450', hardware: '#A17B3C', lens: '#610F17' },
        aged_parchment: { primary: '#D8C3A5', accent: '#8E8D8A', hardware: '#5B4F47', lens: '#1C3A27' },
        crimson_alchemist: { primary: '#7A1C24', accent: '#4E0E14', hardware: '#D4A24C', lens: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.charcoal_leather;
    const lensHex = pal.lens;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('helmet', { headH: 0.42, fitClearance, buildWidth: roleProfile.hostBuildWidth });
    const L = strictLayout({
        S, headH: 0.42 * S,
        beakL: 0.28 * S * beakLength,
        beakBaseW: 0.12 * S,
        beakBaseH: 0.11 * S,
        goggleRad: 0.046 * S,
        clearanceZ: clr.innerRz * S
    });

    const matPrimary = makeMat('mat_doctor_primary', 'primary_surface', { color: pal.primary, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matAccent = makeMat('mat_doctor_accent', 'secondary_trim', { color: pal.accent, roughness: 0.65, metalness: 0.04, microKind: 'leather' });
    const matHardware = makeMat('mat_doctor_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.92 });
    const matLens = makeMat('mat_doctor_lens', 'emissive_core', {
        color: lensHex, roughness: 0.08, metalness: 0.42,
        emissive: lensHex, emissiveIntensity: goggleGlow ? 1.6 : 0.15,
        dayEmissive: lensHex, dayEmissiveIntensity: 0.15, nightEmissive: lensHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.charcoal_leather;
        const l = p.lens;
        if (matByName.mat_doctor_primary) matByName.mat_doctor_primary.color.set(p.primary);
        if (matByName.mat_doctor_accent) matByName.mat_doctor_accent.color.set(p.accent);
        if (matByName.mat_doctor_hardware) matByName.mat_doctor_hardware.color.set(p.hardware);
        if (matByName.mat_doctor_lens) {
            matByName.mat_doctor_lens.color.set(l);
            setDayEmissive(matByName.mat_doctor_lens, l, 0.15);
            setNightEmissive(matByName.mat_doctor_lens, l, 1.6);
        }
    });

    // Mount on skull root center with exact neck height offset (head center = headH * 0.46)
    const headPivot = markNamedPart(makeBonePivot('socket_head_top', animGroup, [0, L.headH * 0.46, 0], {
        role: 'helmet_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-35, 45], y: [-50, 50] }
    }));

    // Generate conformed double-walled cranial helmet base cap wrapping back & crown securely
    const skullCapGeo = makeHelmetShell(L.headH, {
        style: 'open_face', expand: 1.01 * fitClearance,
        faceOpenHalfWDeg: 58, faceTopElevDeg: 28, faceBotElevDeg: -32,
        bottomCutRatio: 0.2, frontCutRatio: 0.45, sideCutRatio: 0.35, backCutRatio: 0.2
    });
    const skullCap = makeMesh('doctor_skull_cap', skullCapGeo, matPrimary);
    headPivot.add(skullCap);

    // Decorative rear buckled strap harness securing the leather cowl
    const rearStrapH = makeMesh('doctor_rear_strap_h', makeRoundedBox(0.23 * S, 0.024 * S, 0.23 * S, 0.006 * S, 2, 2.5), matAccent);
    rearStrapH.position.set(0, -0.02 * S, -0.04 * S);
    const rearStrapV = makeMesh('doctor_rear_strap_v', makeRoundedBox(0.026 * S, 0.21 * S, 0.22 * S, 0.006 * S, 2, 2.5), matAccent);
    rearStrapV.position.set(0, 0.08 * S, -0.08 * S);
    const rearStrapBuckle = makeMesh('doctor_strap_buckle', makeRoundedBox(0.038 * S, 0.032 * S, 0.012 * S, 0.004 * S, 2, 2.5), matHardware);
    rearStrapBuckle.position.set(0, -0.02 * S, -0.158 * S);
    headPivot.add(rearStrapH, rearStrapV, rearStrapBuckle);

    // Upper Mask frame anchoring bird's beak and eyepieces
    const faceShield = makeOffsetGroup(headPivot, 'upper_mask_offset', { rot: [10, 0, 0], pos: [0, -0.015 * S, 0.082 * S] });
    
    // Smooth avian beak loft extending downwards & forwards
    const beakSlices = [
        [0, L.beakBaseH * 0.4, 0],
        [0, L.beakBaseH * 0.2, L.beakL * 0.24],
        [0, -L.beakBaseH * 0.1, L.beakL * 0.55],
        [0, -L.beakBaseH * 0.42, L.beakL * 0.82],
        [0, -L.beakBaseH * 0.72, L.beakL * 0.98],
        [0, -L.beakBaseH * 0.76, L.beakL]
    ];
    const beakRadii = [
        [L.beakBaseW * 0.48, L.beakBaseH * 0.48],
        [L.beakBaseW * 0.38, L.beakBaseH * 0.42],
        [L.beakBaseW * 0.24, L.beakBaseH * 0.28],
        [L.beakBaseW * 0.11, L.beakBaseH * 0.15],
        [L.beakBaseW * 0.04, L.beakBaseH * 0.05],
        [0.001 * S, 0.001 * S]
    ];

    const beakGeo = makeTaperedTube(beakSlices, beakRadii.map(r => r[0]), 12, 8, {
        profile: 'd_trim', aspect: 1.15, twistDeg: 0, capEnds: true
    });
    const beakMesh = makeMesh('doctor_beak_upper', beakGeo, matPrimary);
    faceShield.add(beakMesh);

    // Downward curved decorative steel rivet ribs outlining structural stitching
    if (hasStitchedRib) {
        const seamSlices = [
            [0, L.beakBaseH * 0.41, 0.002 * S],
            [0, L.beakBaseH * 0.21, L.beakL * 0.24 + 0.002 * S],
            [0, -L.beakBaseH * 0.09, L.beakL * 0.55 + 0.002 * S],
            [0, -L.beakBaseH * 0.41, L.beakL * 0.82 + 0.001 * S],
            [0, -L.beakBaseH * 0.71, L.beakL * 0.98]
        ];
        const seamGeo = makeTaperedTube(seamSlices, [0.006 * S, 0.005 * S, 0.004 * S, 0.003 * S, 0.002 * S], 10, 6, {
            profile: 'round', capEnds: true
        });
        faceShield.add(makeMesh('doctor_beak_stitch_rib', seamGeo, matAccent));
    }

    // Circular brass ocular eyepiece rings with deep recessed glass visors
    const eyeOffset = 0.065 * S;
    const eyeY = L.headH * 0.05;
    const eyeZ = 0.118 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gGroup = makeOffsetGroup(headPivot, `goggle_gGroup_${side}`, {
            rot: [0, sgn * 24, 0], pos: [sgn * eyeOffset, eyeY, eyeZ]
        });

        // Eyepiece metal housing frame cylinder
        const eyeRingGeo = makeLatheProfile([
            [L.goggleRad * 0.84, -0.016 * S],
            [L.goggleRad, -0.016 * S],
            [L.goggleRad, 0.014 * S],
            [L.goggleRad * 0.90, 0.016 * S],
            [L.goggleRad * 0.82, 0.010 * S],
            [L.goggleRad * 0.82, -0.008 * S]
        ], 16);
        const eyeRing = makeMesh(`goggle_housing_${side}`, eyeRingGeo, matHardware);
        eyeRing.rotation.x = Math.PI / 2;

        // Dark red circular tinted glass visor lens
        const lensGeo = makeLatheProfile([
            [0, 0],
            [L.goggleRad * 0.84, 0],
            [L.goggleRad * 0.84, 0.004 * S],
            [0, 0.004 * S]
        ], 16);
        const lensMesh = makeMesh(`goggle_lens_${side}`, lensGeo, matLens, false);
        lensMesh.position.set(0, 0, 0.004 * S);
        lensMesh.rotation.x = Math.PI / 2;

        gGroup.add(eyeRing, lensMesh);
    }

    // Hinged lower ventilation beak plate with automatic jaw attachment
    const jawPivotY = -L.beakBaseH * 0.2;
    const jawPivotZ = L.beakL * 0.15;
    const jawPivot = makeBonePivot('mask_jaw_pivot', faceShield, [0, jawPivotY, jawPivotZ], {
        role: 'mask_jaw', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 22] }
    });

    const jawSlices = [
        [0, 0, 0],
        [0, -L.beakBaseH * 0.14, L.beakL * 0.32 - jawPivotZ],
        [0, -L.beakBaseH * 0.35, L.beakL * 0.64 - jawPivotZ],
        [0, -L.beakBaseH * 0.44, L.beakL * 0.88 - jawPivotZ]
    ];
    const jawRadii = [
        L.beakBaseW * 0.44,
        L.beakBaseW * 0.28,
        L.beakBaseW * 0.12,
        L.beakBaseW * 0.03
    ];
    const jawGeo = makeTaperedTube(jawSlices, jawRadii.map(r => r * S), 10, 8, {
        profile: 'd_trim', aspect: 1.05, capEnds: true
    });
    const jawMesh = makeMesh('doctor_beak_lower', jawGeo, matPrimary);
    jawPivot.add(jawMesh);

    // Apply rotation limit to animate state with openAmount knob
    if (jawOpenAmount > 0) {
        jawPivot.rotation.x = (jawOpenAmount * 20 * Math.PI) / 180;
    }

    // Vent metal respirator cap beneath the lower beak jaw
    const ventCap = makeMesh('doctor_vent_cap', makeRoundedBox(0.046 * S, 0.046 * S, 0.016 * S, 0.012 * S, 2, 2.5), matHardware);
    ventCap.position.set(0, -L.beakBaseH * 0.12, L.beakL * 0.18 - jawPivotZ);
    jawPivot.add(ventCap);

    // Rigging accessories metadata & sockets
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear', hairOcclusion: 'flatten_crown' });
    addCollider({ name: 'col_mask_head', type: 'sphere', parentNode: headPivot, center: [0, 0, 0], radius: 0.12 * S, layer: 'equipment' });
    addCollider({ name: 'col_mask_beak', type: 'capsule', parentNode: faceShield, center: [0, -0.06 * S, L.beakL * 0.5], radius: 0.07 * S, height: L.beakL, axis: 'z', layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            headClearance: Number((clr.innerRx * S).toFixed(4)),
            beakLength: Number((L.beakL).toFixed(4)),
            maskWidth: Number((L.beakBaseW * 2).toFixed(4)),
            weightGrams: 340
        }
    });
}