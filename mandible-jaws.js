// Asset: mandible_jaws | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Articulated insectoid-cyber mandible jaw mask (face_wear) with hinged pincers, foldable temples & recessed respirator.
// Strict host-envelope clearance via evalWearableClearance('face_wear'), zeroed pivots & 5-tier PBR roughness ladder.

export const meta = {
    id: 'mandible_jaws',
    name: 'Mandible Jaws',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y', hairOcclusion: 'none' },
    affordances: ['equippable_face', 'articulated_mandibles', 'foldable_temples'],
    sceneTags: ['face_wear', 'mask', 'mandible', 'wearable', 'insectoid', 'cyber_chitin'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'chitin_obsidian', options: ['chitin_obsidian', 'amber_hornet', 'cyber_mantis'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.2, step: 0.05 },
        jawLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        hasVenomFangs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Stalker', values: { colorway: 'chitin_obsidian', fitClearance: 1.0, jawLength: 1.0, openAmount: 0.2, hasVenomFangs: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Hornet', values: { colorway: 'amber_hornet', fitClearance: 0.95, jawLength: 0.8, openAmount: 0.0, hasVenomFangs: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Apex Mantis', values: { colorway: 'cyber_mantis', fitClearance: 1.15, jawLength: 1.3, openAmount: 0.8, hasVenomFangs: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Venom Glow', values: { colorway: 'chitin_obsidian', fitClearance: 1.05, jawLength: 1.1, openAmount: 0.6, hasVenomFangs: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Long Pincer Scout', values: { colorway: 'amber_hornet', fitClearance: 1.1, jawLength: 1.2, openAmount: 0.4, hasVenomFangs: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['chitin_visor_helm', 'insectoid_wing_pack', 'venom_fang_dagger', 'cyber_scout_goggles'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube,
        makeLoftSurface, makeLatheProfile, makeCurvedPatch, makeFaceted, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['chitin_obsidian', 'amber_hornet', 'cyber_mantis'], 'chitin_obsidian');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.2, 1.0);
    const jawLength = clamp(options.jawLength, 0.8, 1.3, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const hasVenomFangs = options.hasVenomFangs !== undefined ? Boolean(options.hasVenomFangs) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, jawLength, openAmount, hasVenomFangs, nightMode, scale: S });

    const PALETTES = {
        chitin_obsidian: { chitin: '#3A414A', trim: '#2E333B', metal: '#D4A24C', fang: '#E2C285', core: '#00E5FF', glass: '#8FD3F4' },
        amber_hornet: { chitin: '#C96F28', trim: '#3D2B1F', metal: '#B8C4D0', fang: '#FFF6E5', core: '#FF9E2C', glass: '#FFE082' },
        cyber_mantis: { chitin: '#2E6F40', trim: '#2B333B', metal: '#B8C4D0', fang: '#DCE6DF', core: '#39FF88', glass: '#80F5C4' }
    };
    const pal = PALETTES[colorway] || PALETTES.chitin_obsidian;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', { headH: 0.42, fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const L = strictLayout({
        S,
        fitClearance,
        jawLength,
        bridgeZ: Math.max(0.030 * S, (clr.bridgeZ || 0.032) * S),
        templeHalfW: Math.max(0.114 * S * fitClearance, (clr.templeHalfW || 0.118) * S),
        templeLen: Math.max(0.145 * S, (clr.templeLen || 0.150) * S),
        hingeY: -0.008 * S,
        hingeZ: -0.022 * S,
        jawPivotY: -0.052 * S,
        jawPivotZ: 0.022 * S,
        muzzleW: 0.118 * S * fitClearance,
        muzzleH: 0.072 * S,
        muzzleD: 0.062 * S,
        mandibleX: 0.068 * S * fitClearance,
        mandibleY: -0.020 * S,
        mandibleZ: 0.036 * S,
        pincerLen: 0.132 * S * jawLength,
        rTrunnion: 0.020 * S,
        rOptic: 0.015 * S
    });

    const matChitin = makeMat('mat_chitin_primary', 'primary_surface', {
        color: pal.chitin, roughness: 0.44, metalness: 0.08, microKind: 'scales', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_armor_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_metal_hinge', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFang = makeMat('mat_fang_ivory', 'organic_skin', {
        color: pal.fang, roughness: 0.36, metalness: 0.04, microKind: 'horn_bone'
    });
    const matGlass = makeMat('mat_optic_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.74, depthWrite: false
    });
    const matCore = makeMat('mat_venom_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.26,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDecal = makeCanvasDecal('mat_mandible_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(w * 0.16, h * 0.26);
        ctx.lineTo(w * 0.50, h * 0.62);
        ctx.lineTo(w * 0.84, h * 0.26);
        ctx.stroke();
        ctx.fillStyle = pal.core;
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.28, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.fang;
        ctx.font = `bold ${Math.round(h * 0.16)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MND-09', w * 0.50, h * 0.82, w * 0.76);
    }, {
        size: 256, roughness: 0.42, metalness: 0.12,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.chitin_obsidian;
        if (matByName.mat_chitin_primary) matByName.mat_chitin_primary.color.set(p.chitin);
        if (matByName.mat_armor_trim) matByName.mat_armor_trim.color.set(p.trim);
        if (matByName.mat_metal_hinge) matByName.mat_metal_hinge.color.set(p.metal);
        if (matByName.mat_fang_ivory) matByName.mat_fang_ivory.color.set(p.fang);
        if (matByName.mat_optic_glass) matByName.mat_optic_glass.color.set(p.glass);
        if (matByName.mat_venom_core) {
            matByName.mat_venom_core.color.set(p.core);
            setDayEmissive(matByName.mat_venom_core, p.core, 0.26);
            setNightEmissive(matByName.mat_venom_core, p.core, 1.45);
        }
        if (matByName.mat_mandible_crest) {
            setDayEmissive(matByName.mat_mandible_crest, p.core, 0.12);
            setNightEmissive(matByName.mat_mandible_crest, p.core, 0.65);
        }
    });

    // ---- 1. Nose Bridge Anchor & Cheek Harness (animGroup) ----
    const noseBridge = markNamedPart(makeMesh('nose_bridge_saddle', makeRoundedBox(0.056 * S, 0.032 * S, 0.026 * S, 0.008 * S, 2, 2.5), matChitin));
    noseBridge.position.set(0, 0.004 * S, L.bridgeZ);
    animGroup.add(noseBridge);

    const browCrestPts = [
        [-0.034 * S, -0.008 * S],
        [0, 0.024 * S],
        [0.034 * S, -0.008 * S],
        [0.018 * S, -0.016 * S],
        [0, 0.004 * S],
        [-0.018 * S, -0.016 * S]
    ];
    const browCrest = makeMesh('nose_bridge_crest', makeBeveledExtrude(browCrestPts, 0.014 * S, 0.003 * S, { cornerRadius: 0.003 * S }), matMetal);
    browCrest.position.set(0, 0.010 * S, L.bridgeZ + 0.014 * S);
    animGroup.add(browCrest);

    const nosePad = makeMesh('nose_inner_pad', makeRoundedBox(0.038 * S, 0.020 * S, 0.012 * S, 0.004 * S, 2, 2.3), matTrim);
    nosePad.position.set(0, 0.002 * S, L.bridgeZ - 0.012 * S);
    animGroup.add(nosePad);

    for (const [idx, side] of ['l', 'r'].entries()) {
        const sgn = idx === 0 ? 1 : -1;
        const cheekUpperPath = [
            [sgn * 0.020 * S, 0.002 * S, L.bridgeZ],
            [sgn * L.templeHalfW * 0.62, -0.010 * S, L.bridgeZ * 0.72],
            [sgn * (L.templeHalfW + 0.008 * S), L.hingeY, L.hingeZ + 0.012 * S],
            [sgn * (L.templeHalfW + 0.004 * S), L.hingeY, L.hingeZ - 0.006 * S]
        ];
        animGroup.add(makeMesh(`cheek_arch_upper_${side}`, makeTaperedTube(cheekUpperPath, [0.011 * S, 0.013 * S, 0.014 * S, 0.012 * S], 14, 8), matChitin));

        const cheekLowerPath = [
            [sgn * (L.templeHalfW + 0.006 * S), L.hingeY - 0.006 * S, L.hingeZ],
            [sgn * (L.templeHalfW * 0.96), -0.044 * S, 0.006 * S],
            [sgn * (L.muzzleW * 0.48), L.jawPivotY + 0.004 * S, L.jawPivotZ + 0.004 * S]
        ];
        animGroup.add(makeMesh(`cheek_arch_lower_${side}`, makeTaperedTube(cheekLowerPath, [0.013 * S, 0.015 * S, 0.014 * S], 12, 8), matTrim));

        const cheekPlate = makeMesh(`cheek_carapace_${side}`, makeCurvedPatch(0.064 * S, 0.044 * S, 0.011 * S, 0.014 * S, 0.008 * S, { oval: 0.35 }), matChitin);
        cheekPlate.position.set(sgn * (L.templeHalfW * 0.88), -0.032 * S, 0.014 * S);
        cheekPlate.rotation.set(0.14, sgn * 0.88, -sgn * 0.16);
        animGroup.add(cheekPlate);

        const hingeKnuckle = makeMesh(`temple_hinge_knuckle_${side}`, makeRoundedBox(0.022 * S, 0.028 * S, 0.024 * S, 0.006 * S, 2, 2.4), matMetal);
        hingeKnuckle.position.set(sgn * (L.templeHalfW + 0.006 * S), L.hingeY, L.hingeZ);
        animGroup.add(hingeKnuckle);

        // Foldable temple arms
        const templePivot = markNamedPart(mountPivotAtLocal(`temple_${side}_pivot`, animGroup, [sgn * (L.templeHalfW + 0.006 * S), L.hingeY, L.hingeZ], {
            role: 'temple_fold', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [0, 90] : [-90, 0] }
        }));
        const templeArmPts = [
            [0, 0, 0.004 * S],
            [sgn * 0.006 * S, 0.004 * S, -L.templeLen * 0.45],
            [sgn * 0.002 * S, -0.002 * S, -L.templeLen * 0.82],
            [-sgn * 0.014 * S, -0.024 * S, -L.templeLen]
        ];
        templePivot.add(makeMesh(`temple_arm_${side}`, makeTaperedTube(templeArmPts, [0.011 * S, 0.009 * S, 0.008 * S, 0.006 * S], 14, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }), matChitin));

        const earPad = makeMesh(`temple_ear_pad_${side}`, makeRoundedBox(0.014 * S, 0.026 * S, 0.036 * S, 0.005 * S, 2, 2.3), matTrim);
        earPad.position.set(-sgn * 0.008 * S, -0.014 * S, -L.templeLen * 0.88);
        templePivot.add(earPad);

        const templeRivet = makeMesh(`temple_rivet_${side}`, makeLatheProfile([[0, -0.004 * S], [0.007 * S, -0.004 * S], [0.007 * S, 0.003 * S], [0.004 * S, 0.006 * S], [0, 0.006 * S]], 10), matMetal);
        templeRivet.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        templeRivet.position.set(sgn * 0.008 * S, 0, -0.014 * S);
        templePivot.add(templeRivet);
    }

    // Asymmetric hero focal accents: Right-cheek optical sensor pod (-X) & Left-cheek intake louvre (+X)
    const sensorHousing = markNamedPart(makeMesh('cheek_sensor_pod_r', makeRoundedBox(0.028 * S, 0.034 * S, 0.044 * S, 0.008 * S, 2, 2.4), matMetal));
    sensorHousing.position.set(-(L.templeHalfW + 0.016 * S), -0.004 * S, -0.002 * S);
    animGroup.add(sensorHousing);

    const opticBarrelGeo = makeLatheProfile([
        [0, 0], [L.rOptic, 0], [L.rOptic, 0.016 * S], [L.rOptic * 0.82, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const opticBarrel = makeMesh('cheek_sensor_barrel_r', opticBarrelGeo, matTrim);
    opticBarrel.rotation.x = Math.PI * 0.5;
    opticBarrel.position.set(-(L.templeHalfW + 0.016 * S), -0.004 * S, 0.016 * S);
    animGroup.add(opticBarrel);

    const opticLens = makeMesh('cheek_sensor_lens_r', makeLatheProfile([
        [0, 0], [L.rOptic * 0.78, 0], [L.rOptic * 0.74, 0.006 * S], [0, 0.009 * S]
    ], 14), matGlass);
    opticLens.rotation.x = Math.PI * 0.5;
    opticLens.position.set(-(L.templeHalfW + 0.016 * S), -0.004 * S, 0.034 * S);
    animGroup.add(opticLens);

    const opticGlowRing = makeMesh('cheek_sensor_glow_r', makeTaperedTube([
        [-(L.templeHalfW + 0.028 * S), 0.010 * S, -0.014 * S],
        [-(L.templeHalfW + 0.028 * S), 0.010 * S, 0.014 * S]
    ], 0.0032 * S, 6, 6), matCore, false);
    animGroup.add(opticGlowRing);

    const leftIntake = markNamedPart(makeMesh('cheek_intake_louvre_l', makeRecessedPanel(0.020 * S, 0.032 * S, 0.044 * S, 0.005 * S, 0.008 * S, 0.002 * S, { upAxis: '+x' }), matMetal));
    leftIntake.position.set(L.templeHalfW + 0.012 * S, -0.010 * S, -0.004 * S);
    animGroup.add(leftIntake);

    // ---- 2. Articulated Lower Respirator / Chin Carriage (mask_jaw_pivot -> mask_jaw_offset) ----
    const jawPivot = markNamedPart(mountPivotAtLocal('mask_jaw_pivot', animGroup, [0, L.jawPivotY, L.jawPivotZ], {
        role: 'mask_jaw', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }, defaultOpenRatio: openAmount
    }));
    const jawHost = makeOffsetGroup(jawPivot, 'mask_jaw_offset', { rot: [openAmount * 0.32, 0, 0] });

    const muzzleBody = markNamedPart(makeMesh('respirator_chassis', makeRoundedBox(L.muzzleW, L.muzzleH, L.muzzleD, 0.014 * S, 2, 2.5, 0.84), matChitin));
    muzzleBody.position.set(0, -0.022 * S, 0.032 * S);
    jawHost.add(muzzleBody);

    const muzzleRecess = makeMesh('respirator_grille_bay', makeRecessedPanel(L.muzzleW * 0.62, L.muzzleH * 0.56, 0.016 * S, 0.006 * S, 0.009 * S, 0.002 * S, { face: '+z' }), matTrim);
    muzzleRecess.position.set(0, -0.026 * S, 0.032 * S + L.muzzleD * 0.5 + 0.004 * S);
    jawHost.add(muzzleRecess);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`respirator_slat_${i + 1}`, makeRoundedBox(L.muzzleW * 0.48, 0.005 * S, 0.008 * S, 0.0015 * S, 2, 2.2), matMetal);
        slat.position.set(0, (-0.015 - i * 0.011) * S, 0.032 * S + L.muzzleD * 0.5 + 0.006 * S);
        jawHost.add(slat);
    }

    const chinKeelPts = [
        [-0.036 * S, 0.012 * S],
        [0.036 * S, 0.012 * S],
        [0.024 * S, -0.022 * S],
        [0, -0.030 * S],
        [-0.024 * S, -0.022 * S]
    ];
    const chinKeel = makeMesh('chin_carapace_keel', makeBeveledExtrude(chinKeelPts, 0.044 * S, 0.004 * S, { cornerRadius: 0.004 * S }), matTrim);
    chinKeel.position.set(0, -0.056 * S, 0.024 * S);
    chinKeel.rotation.x = 0.24;
    jawHost.add(chinKeel);

    mountSurfaceDecal('respirator_crest_decal', muzzleBody, matDecal, [0.042 * S, 0.022 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', offsetUV: [0, -0.004 * S], parent: jawHost
    });

    // Standard core_pivot on front chin bezel
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', jawHost, [0, -0.056 * S, 0.054 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreBezel = makeMesh('chin_core_bezel', makeLatheProfile([
        [0, -0.006 * S], [0.013 * S, -0.006 * S], [0.013 * S, 0.004 * S], [0.009 * S, 0.007 * S], [0, 0.007 * S]
    ], 12), matMetal);
    coreBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBezel);
    const coreGem = makeMesh('chin_core_gem', makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)), matCore, false);
    coreGem.position.set(0, 0, 0.006 * S);
    corePivot.add(coreGem);

    // ---- 3. Hero Articulated Mandible Jaws (mandible_l_pivot / mandible_r_pivot) ----
    const bladeProfile = [
        [0.015 * S, 0.004 * S],
        [0.006 * S, 0.018 * S],
        [-0.014 * S, 0.010 * S],
        [-0.018 * S, 0.000 * S],
        [-0.012 * S, -0.014 * S],
        [0.010 * S, -0.012 * S]
    ];

    for (const [idx, side] of ['l', 'r'].entries()) {
        const sgn = idx === 0 ? 1 : -1;

        // Trunnion drum seated into chin carriage corner
        const trunnion = makeMesh(`jaw_trunnion_${side}`, makeLatheProfile([
            [0, -0.022 * S], [L.rTrunnion, -0.022 * S], [L.rTrunnion * 1.08, -0.012 * S],
            [L.rTrunnion * 1.08, 0.012 * S], [L.rTrunnion, 0.022 * S], [0, 0.022 * S]
        ], 14), matMetal);
        trunnion.position.set(sgn * L.mandibleX, L.mandibleY, L.mandibleZ);
        jawHost.add(trunnion);

        const mandiblePivot = markNamedPart(mountPivotAtLocal(`mandible_${side}_pivot`, jawHost, [sgn * L.mandibleX, L.mandibleY, L.mandibleZ], {
            role: 'mandible_pincer', kind: 'rigid_pivot', order: 'YXZ', axes: ['y', 'z'],
            limitsDeg: sgn > 0 ? { y: [-8, 42], z: [-10, 12] } : { y: [-42, 8], z: [-12, 10] },
            defaultOpenRatio: openAmount
        }));
        const mandibleHost = makeOffsetGroup(mandiblePivot, `mandible_${side}_offset`, { rot: [0, sgn * openAmount * 0.56, 0] });

        const rootCollar = makeMesh(`mandible_root_collar_${side}`, makeRoundedBox(0.036 * S, 0.044 * S, 0.040 * S, 0.010 * S, 2, 2.5), matChitin);
        rootCollar.position.set(sgn * 0.008 * S, 0, 0.006 * S);
        mandibleHost.add(rootCollar);

        // Sweeping lofted pincer blade
        const pincerPath = [
            [0, 0, -0.006 * S],
            [sgn * 0.032 * S, -0.003 * S, L.pincerLen * 0.28],
            [sgn * 0.042 * S, -0.002 * S, L.pincerLen * 0.58],
            [sgn * 0.024 * S, 0.003 * S, L.pincerLen * 0.84],
            [-sgn * 0.024 * S, 0.008 * S, L.pincerLen]
        ];
        const sideProfile = sgn > 0 ? bladeProfile : bladeProfile.map(([px, py]) => [-px, py]);
        const pincerGeo = makeLoftSurface(pincerPath, [
            { t: 0.0, profile: sideProfile, scaleX: 1.15, scaleY: 1.15 },
            { t: 0.30, profile: sideProfile, scaleX: 1.05, scaleY: 1.00 },
            { t: 0.62, profile: sideProfile, scaleX: 0.85, scaleY: 0.82 },
            { t: 0.86, profile: sideProfile, scaleX: 0.48, scaleY: 0.50 },
            { t: 1.0, profile: sideProfile, scaleX: 0.14, scaleY: 0.14 }
        ], { tubularSeg: 20, radialSeg: 8, normalHint: [0, 1, 0], smoothCapNormals: true });
        mandibleHost.add(markNamedPart(makeMesh(`mandible_blade_${side}`, pincerGeo, matChitin)));

        // Layered outer dorsal carapace ridge
        const ridgePath = [
            [sgn * 0.016 * S, 0.014 * S, 0.008 * S],
            [sgn * 0.042 * S, 0.014 * S, L.pincerLen * 0.34],
            [sgn * 0.048 * S, 0.012 * S, L.pincerLen * 0.62],
            [sgn * 0.024 * S, 0.012 * S, L.pincerLen * 0.84]
        ];
        mandibleHost.add(makeMesh(`mandible_dorsal_ridge_${side}`, makeTaperedTube(ridgePath, [0.011 * S, 0.010 * S, 0.008 * S, 0.004 * S], 14, 7, { profile: 'd_trim', normalHint: [0, 1, 0] }), matMetal));

        // Glowing bio-energy seam along outer flank
        const seamPath = [
            [sgn * 0.034 * S, 0.000 * S, L.pincerLen * 0.22],
            [sgn * 0.049 * S, 0.000 * S, L.pincerLen * 0.48],
            [sgn * 0.040 * S, 0.002 * S, L.pincerLen * 0.72]
        ];
        mandibleHost.add(makeMesh(`mandible_glow_seam_${side}`, makeTaperedTube(seamPath, [0.0036 * S, 0.0042 * S, 0.0026 * S], 10, 6), matCore, false));

        // Mechanical actuator tendon linking root collar to mid-jaw ridge
        makeStrutBetween(
            `mandible_actuator_${side}`,
            [sgn * 0.020 * S, -0.012 * S, 0.002 * S],
            [sgn * 0.042 * S, -0.006 * S, L.pincerLen * 0.46],
            [0.0055 * S, 0.0045 * S],
            matMetal,
            { embed: 0.008 * S, radialSeg: 8, parent: mandibleHost }
        );

        // 3 sculpted inner serrated cutting teeth
        const teethCfg = [
            { zFrac: 0.34, xBase: 0.024 * S, len: 0.024 * S, rBase: 0.0075 * S },
            { zFrac: 0.56, xBase: 0.032 * S, len: 0.028 * S, rBase: 0.0080 * S },
            { zFrac: 0.76, xBase: 0.020 * S, len: 0.020 * S, rBase: 0.0062 * S }
        ];
        for (const [tIdx, t] of teethCfg.entries()) {
            const z0 = L.pincerLen * t.zFrac;
            const toothPts = [
                [sgn * (t.xBase + 0.006 * S), -0.001 * S, z0],
                [sgn * (t.xBase - t.len * 0.55), 0.000 * S, z0 + 0.006 * S],
                [sgn * (t.xBase - t.len), 0.002 * S, z0 + 0.012 * S]
            ];
            mandibleHost.add(makeMesh(`mandible_tooth_${tIdx + 1}_${side}`, makeTaperedTube(toothPts, [t.rBase, t.rBase * 0.58, 0.0018 * S], 8, 6), matFang));
        }

        // Optional Venom Fangs + Glowing Gland Conduit + Cheek Spur (structure knob)
        if (hasVenomFangs) {
            const fangPts = [
                [sgn * 0.014 * S, -0.010 * S, 0.012 * S],
                [sgn * 0.006 * S, -0.016 * S, L.pincerLen * 0.36],
                [-sgn * 0.010 * S, -0.012 * S, L.pincerLen * 0.62]
            ];
            mandibleHost.add(makeMesh(`mandible_venom_fang_${side}`, makeTaperedTube(fangPts, [0.0085 * S, 0.0065 * S, 0.0020 * S], 12, 7), matFang));

            const conduitPts = [
                [sgn * 0.018 * S, -0.014 * S, 0.004 * S],
                [sgn * 0.012 * S, -0.020 * S, L.pincerLen * 0.24],
                [sgn * 0.004 * S, -0.018 * S, L.pincerLen * 0.42]
            ];
            mandibleHost.add(makeMesh(`mandible_venom_conduit_${side}`, makeTaperedTube(conduitPts, [0.0038 * S, 0.0036 * S, 0.0024 * S], 10, 6), matCore, false));

            const barbPts = [
                [sgn * 0.030 * S, 0.004 * S, L.pincerLen * 0.24],
                [sgn * 0.056 * S, 0.012 * S, L.pincerLen * 0.14],
                [sgn * 0.068 * S, 0.018 * S, L.pincerLen * 0.02]
            ];
            mandibleHost.add(makeMesh(`mandible_cheek_barb_${side}`, makeTaperedTube(barbPts, [0.0075 * S, 0.0052 * S, 0.0020 * S], 8, 6), matMetal));
        }

        addCollider({
            name: `col_mandible_${side}`, type: 'box', parentNode: mandiblePivot,
            center: [sgn * 0.020 * S, 0, L.pincerLen * 0.50],
            halfExtents: [0.038 * S, 0.026 * S, L.pincerLen * 0.52],
            layer: 'equipment'
        });
    }

    // ---- 4. Sockets & Primary Collider ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear', hairOcclusion: 'none' });
    addSocket('mouth_fx', jawHost, [0, -0.024 * S, 0.072 * S], [0, 0, 0], { accepts: ['vfx_breath', 'vfx_status'] });
    addCollider({
        name: 'col_mask_body', type: 'box', parentNode: animGroup,
        center: [0, -0.036 * S, 0.010 * S],
        halfExtents: [L.templeHalfW + 0.022 * S, 0.062 * S, 0.088 * S],
        layer: 'equipment'
    });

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