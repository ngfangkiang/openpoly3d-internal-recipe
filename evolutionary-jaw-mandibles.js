// Asset: evolutionary_jaw_mandibles | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (face_wear) | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Articulated bio-chitin predator jaw mask with hinged lower cradle, flaring serrated mandibles, and foldable temple clasps.

export const meta = {
    id: 'evolutionary_jaw_mandibles',
    name: 'Evolutionary Jaw Mandibles',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_face', 'articulated_mandibles', 'hinged_jaw'],
    sceneTags: ['face_wear', 'wearable', 'mandibles', 'evolutionary', 'chitin', 'bio_armor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'chitin_amber', options: ['chitin_amber', 'abyssal_scarab', 'crimson_mantis'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        mandibleReach: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.35, step: 0.05 },
        fangCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasVenomGlands: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Amber Predator',
            values: { colorway: 'chitin_amber', fitClearance: 1.0, mandibleReach: 1.0, fangCount: 3, hasVenomGlands: true, openAmount: 0.15, nightMode: false }
        },
        compact_min: {
            label: 'Compact Clasp',
            values: { colorway: 'chitin_amber', fitClearance: 0.95, mandibleReach: 0.8, fangCount: 2, hasVenomGlands: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Apex Mantis',
            values: { colorway: 'crimson_mantis', fitClearance: 1.1, mandibleReach: 1.35, fangCount: 4, hasVenomGlands: true, openAmount: 0.5, nightMode: false }
        },
        night_or_state: {
            label: 'Abyssal Venom Flare',
            values: { colorway: 'abyssal_scarab', fitClearance: 1.0, mandibleReach: 1.15, fangCount: 3, hasVenomGlands: true, openAmount: 0.75, nightMode: true }
        },
        alt_silhouette: {
            label: 'Serrated Scarab',
            values: { colorway: 'abyssal_scarab', fitClearance: 1.05, mandibleReach: 1.2, fangCount: 4, hasVenomGlands: false, openAmount: 0.25, nightMode: false }
        }
    },
    relatedAssets: ['chitin_carapace_backpack', 'apex_predator_helm', 'venom_fang_dagger', 'bio_luminescent_wings'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, rand,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeTaperedTube, makeRecessedPanel, makeCurvedPatch, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['chitin_amber', 'abyssal_scarab', 'crimson_mantis'], 'chitin_amber');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const mandibleReach = clamp(options.mandibleReach, 0.8, 1.35, 1.0);
    const fangCount = clampInt(options.fangCount, 2, 4, 3);
    const hasVenomGlands = options.hasVenomGlands !== undefined ? Boolean(options.hasVenomGlands) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, fitClearance, mandibleReach, fangCount, hasVenomGlands, openAmount, nightMode });

    const PALETTES = {
        chitin_amber: { primary: '#B85A28', trim: '#3D3136', bone: '#EFE5CF', metal: '#D4A24C', glow: '#FF9E2C', glass: '#8FD3F4' },
        abyssal_scarab: { primary: '#245B6E', trim: '#2E2B42', bone: '#E4EFF2', metal: '#3A414A', glow: '#00E5FF', glass: '#7CE8FF' },
        crimson_mantis: { primary: '#A82E3E', trim: '#2F333B', bone: '#F4EBDC', metal: '#B8C4D0', glow: '#FF3B6B', glass: '#FFA6BE' }
    };
    const pal = PALETTES[colorway] || PALETTES.chitin_amber;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const S = 1.0;
    const templeHalfW = Math.max(0.185 * fitClearance, clr.templeHalfW || 0.205 * fitClearance);
    const templeLen = Math.max(0.185 * fitClearance, clr.templeLen || 0.215 * fitClearance);
    const bridgeFwdZ = Math.max(0.014, (clr.bridgeZ ? Math.min(0.032, clr.bridgeZ * 0.14) : 0.018));

    const L = strictLayout({
        S,
        fitClearance,
        mandibleReach,
        fangCount,
        templeHalfW,
        templeLen,
        bridgeFwdZ,
        cheekSpanX: templeHalfW * 0.96,
        cheekRearZ: -0.058 * fitClearance,
        jawPivotY: -0.062 * fitClearance,
        jawPivotZ: -0.026 * fitClearance,
        chinFwdZ: 0.064 * fitClearance,
        condyleX: templeHalfW * 0.56,
        condyleY: -0.012,
        condyleZ: 0.056 * fitClearance,
        mandibleLen: 0.155 * mandibleReach,
        mandibleBowX: 0.062 * (0.85 + 0.15 * mandibleReach),
        rMandibleBase: 0.022,
        rMandibleTip: 0.0045,
        rFangBase: 0.0085,
        rFangTip: 0.0018,
        rGland: 0.017,
        rCore: 0.020,
        rRivet: 0.0065
    });

    const matChitin = makeMat('mat_chitin_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.08,
        microTexture: true, microKind: 'scales', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_chitin_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.04,
        microTexture: true, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBone = makeMat('mat_bone_fang', 'organic_skin', {
        color: pal.bone, roughness: 0.54, metalness: 0.02,
        microTexture: true, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matMetal = makeMat('mat_bio_clasp', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_venom_gland', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.24,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matLens = makeMat('mat_optic_lens', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide
    });

    const matCrestDecal = makeCanvasDecal('decal_chitin_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.bone;
        ctx.fillStyle = pal.glow;
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.12);
        ctx.lineTo(w * 0.78, h * 0.52);
        ctx.lineTo(w * 0.5, h * 0.88);
        ctx.lineTo(w * 0.22, h * 0.52);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.50, w * 0.11, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.30);
        ctx.lineTo(w * 0.14, h * 0.42);
        ctx.moveTo(w * 0.74, h * 0.30);
        ctx.lineTo(w * 0.86, h * 0.42);
        ctx.stroke();
    }, { size: 256, roughness: 0.46, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.chitin_amber;
        if (matByName.mat_chitin_primary) matByName.mat_chitin_primary.color.set(p.primary);
        if (matByName.mat_chitin_trim) matByName.mat_chitin_trim.color.set(p.trim);
        if (matByName.mat_bone_fang) matByName.mat_bone_fang.color.set(p.bone);
        if (matByName.mat_bio_clasp) matByName.mat_bio_clasp.color.set(p.metal);
        if (matByName.mat_optic_lens) matByName.mat_optic_lens.color.set(p.glass);
        if (matByName.mat_venom_gland) {
            matByName.mat_venom_gland.color.set(p.glow);
            setDayEmissive(matByName.mat_venom_gland, p.glow, 0.24);
            setNightEmissive(matByName.mat_venom_gland, p.glow, 1.45);
        }
    });

    // 1. Upper Nasal & Zygomatic Carapace (Anchored at nose-bridge origin [0, 0, 0])
    const nasalShield = markNamedPart(makeMesh(
        'nasal_bridge_carapace',
        makeRoundedBox(0.088 * L.fitClearance, 0.068, 0.036, 0.012, 2, 2.4, 0.86),
        matChitin
    ));
    nasalShield.position.set(0, 0.008, L.bridgeFwdZ + 0.014);
    animGroup.add(nasalShield);

    mountSurfaceDecal('nasal_crest_decal', nasalShield, matCrestDecal, [0.048, 0.042], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const nasalInnerPad = makeMesh(
        'nasal_inner_liner',
        makeRoundedBox(0.070 * L.fitClearance, 0.052, 0.016, 0.006, 2, 2.2),
        matTrim
    );
    nasalInnerPad.position.set(0, 0.006, L.bridgeFwdZ - 0.004);
    animGroup.add(nasalInnerPad);

    const nasalOpticBezel = makeMesh(
        'nasal_sensor_bezel',
        makeRoundedBox(0.032, 0.022, 0.016, 0.005, 2, 2.4),
        matMetal
    );
    nasalOpticBezel.position.set(0, 0.034, L.bridgeFwdZ + 0.024);
    const nasalOpticLens = makeMesh(
        'nasal_sensor_lens',
        makeRoundedBox(0.022, 0.013, 0.010, 0.004, 2, 2.5),
        matLens,
        false
    );
    nasalOpticLens.position.set(0, 0.034, L.bridgeFwdZ + 0.030);
    animGroup.add(nasalOpticBezel, nasalOpticLens);

    for (let i = 0; i < 3; i++) {
        const yOff = 0.018 - i * 0.018;
        const zOff = L.bridgeFwdZ + 0.029 + (i === 1 ? 0.004 : 0);
        const ridgeSpike = makeMesh(
            `nasal_osteoderm_${i + 1}`,
            makeTaperedTube([[0, yOff, zOff - 0.010], [0, yOff + 0.006, zOff + 0.016]], [0.0085, 0.0022], 8, 6),
            matBone
        );
        animGroup.add(ridgeSpike);
    }

    // Zygomatic cheek plates, recessed respiratory vents & hinge knuckles
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekArcPts = [
            [sgn * 0.034 * L.fitClearance, 0.004, L.bridgeFwdZ + 0.018],
            [sgn * L.cheekSpanX * 0.58, -0.008, L.bridgeFwdZ + 0.008],
            [sgn * L.cheekSpanX * 0.90, -0.004, -0.020 * L.fitClearance],
            [sgn * L.templeHalfW, 0.004, L.cheekRearZ]
        ];
        const cheekPlate = markNamedPart(makeMesh(
            `cheek_carapace_${side}`,
            makeTaperedTube(cheekArcPts, [0.026, 0.030, 0.026, 0.020], 14, 8, { profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0] }),
            matChitin
        ));
        animGroup.add(cheekPlate);

        const cheekUnderTrim = makeMesh(
            `cheek_under_trim_${side}`,
            makeTaperedTube(
                cheekArcPts.map(([x, y, z]) => [x * 0.96, y - 0.022, z - 0.004]),
                [0.014, 0.016, 0.015, 0.012],
                12, 8,
                { profile: 'round' }
            ),
            matTrim
        );
        animGroup.add(cheekUnderTrim);

        const cheekVent = makeMesh(
            `cheek_vent_recess_${side}`,
            makeRecessedPanel(0.014, 0.026, 0.044, 0.005, 0.007, 0.003, { upAxis: side === 'l' ? '+x' : '-x' }),
            matTrim
        );
        cheekVent.position.set(sgn * (L.cheekSpanX * 0.86 + 0.008), -0.006, -0.010 * L.fitClearance);
        cheekVent.rotation.y = sgn * 0.34;
        animGroup.add(cheekVent);

        const cheekRivet = makeMesh(
            `cheek_clasp_rivet_${side}`,
            makeRoundedBox(0.018, 0.018, 0.018, 0.006, 2, 2.5),
            matMetal
        );
        cheekRivet.position.set(sgn * L.cheekSpanX * 0.62, 0.006, L.bridgeFwdZ + 0.018);
        animGroup.add(cheekRivet);

        // Foldable temple arms along -Z ear planes
        const templePivot = markNamedPart(mountPivotAtLocal(
            `temple_${side}_pivot`,
            animGroup,
            [sgn * L.templeHalfW, 0.004, L.cheekRearZ],
            {
                role: 'temple_hinge',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: { y: side === 'l' ? [0, 90] : [-90, 0] }
            }
        ));

        const hingeKnuckle = makeMesh(
            `temple_hinge_knuckle_${side}`,
            makeRoundedBox(0.022, 0.030, 0.026, 0.008, 2, 2.5),
            matMetal
        );
        templePivot.add(hingeKnuckle);

        const armPts = [
            [0, 0, 0.004],
            [sgn * 0.006, 0.004, -L.templeLen * 0.42],
            [sgn * 0.004, -0.002, -L.templeLen * 0.78],
            [-sgn * 0.008, -0.036, -L.templeLen]
        ];
        const templeArm = markNamedPart(makeMesh(
            `temple_arm_${side}`,
            makeTaperedTube(armPts, [0.012, 0.014, 0.012, 0.008], 12, 8, { profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0] }),
            matChitin
        ));
        const earTipPad = makeMesh(
            `temple_ear_hook_${side}`,
            makeRoundedBox(0.016, 0.026, 0.020, 0.006, 2, 2.4),
            matTrim
        );
        earTipPad.position.set(-sgn * 0.008, -0.040, -L.templeLen);
        templePivot.add(templeArm, earTipPad);
    }

    // Asymmetric hero sensory feeler / pheromone crest on anatomical left (+X) cheek
    const feelerPts = [
        [L.cheekSpanX * 0.74, 0.014, -0.004],
        [L.cheekSpanX * 0.94, 0.044, -0.018],
        [L.cheekSpanX * 1.06, 0.072, -0.048]
    ];
    const sensoryFeeler = markNamedPart(makeMesh(
        'asymmetric_sensory_antenna_l',
        makeTaperedTube(feelerPts, [0.009, 0.006, 0.0025], 10, 6),
        matBone
    ));
    const feelerBulb = makeMesh(
        'asymmetric_sensory_bulb_l',
        makeFaceted(new THREE.OctahedronGeometry(0.009, 0)),
        matGlow,
        false
    );
    feelerBulb.position.set(L.cheekSpanX * 1.06, 0.072, -0.048);
    animGroup.add(sensoryFeeler, feelerBulb);

    // 2. Articulated Lower Jaw Cradle (mask_jaw_pivot -> mask_jaw_offset)
    const jawPivot = markNamedPart(mountPivotAtLocal(
        'mask_jaw_pivot',
        animGroup,
        [0, L.jawPivotY, L.jawPivotZ],
        {
            role: 'jaw_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [0, 28] }
        }
    ));

    const jawOpenRad = THREE.MathUtils.degToRad(openAmount * 22);
    const jawOffset = makeOffsetGroup(jawPivot, 'mask_jaw_offset', { rot: [jawOpenRad, 0, 0] });

    const jawArcPts = [
        [-L.templeHalfW * 0.88, 0.024, -0.014],
        [-L.condyleX, -0.008, L.condyleZ * 0.72],
        [0, -0.024, L.chinFwdZ + 0.016],
        [L.condyleX, -0.008, L.condyleZ * 0.72],
        [L.templeHalfW * 0.88, 0.024, -0.014]
    ];
    const lowerJawCradle = markNamedPart(makeMesh(
        'lower_jaw_cradle',
        makeTaperedTube(jawArcPts, [0.018, 0.026, 0.030, 0.026, 0.018], 18, 8, { profile: 'd_trim', aspect: 1.2, normalHint: [0, 1, 0] }),
        matChitin
    ));
    jawOffset.add(lowerJawCradle);

    const chinPlate = markNamedPart(makeMesh(
        'chin_armor_plate',
        makeCurvedPatch(0.092 * L.fitClearance, 0.056, 0.018, 1.4, 0.6, { segX: 8, segY: 6, oval: 0.35 }),
        matChitin
    ));
    chinPlate.position.set(0, -0.022, L.chinFwdZ + 0.024);
    jawOffset.add(chinPlate);

    const chinVentGrille = makeMesh(
        'chin_respirator_grille',
        makeRecessedPanel(0.062, 0.032, 0.020, 0.007, 0.009, 0.004, { upAxis: '+z' }),
        matTrim
    );
    chinVentGrille.position.set(0, -0.020, L.chinFwdZ + 0.022);
    jawOffset.add(chinVentGrille);

    // Central bio-energy core nested inside chin bezel
    const corePivot = markNamedPart(mountPivotAtLocal(
        'core_pivot',
        jawOffset,
        [0, -0.020, L.chinFwdZ + 0.032],
        {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }
    ));
    const coreGem = makeMesh('chin_bio_core_gem', makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.72, 0)), matGlow, false);
    corePivot.add(coreGem);

    for (const sgn of [-1, 1]) {
        const tag = sgn === 1 ? 'l' : 'r';
        const chinFang = makeMesh(
            `chin_guard_spur_${tag}`,
            makeTaperedTube([[sgn * 0.032, -0.032, L.chinFwdZ + 0.014], [sgn * 0.044, -0.054, L.chinFwdZ + 0.032]], [0.010, 0.003], 8, 6),
            matBone
        );
        jawOffset.add(chinFang);
    }

    // 3. Articulated Evolutionary Pincer Mandibles (mandible_l_pivot / mandible_r_pivot)
    const flareRad = THREE.MathUtils.degToRad(openAmount * 34);
    const rollRad = THREE.MathUtils.degToRad(openAmount * 8);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const condyleSocket = makeMesh(
            `mandible_condyle_socket_${side}`,
            makeRoundedBox(0.036, 0.036, 0.038, 0.012, 2, 2.5),
            matMetal
        );
        condyleSocket.position.set(sgn * L.condyleX, L.condyleY, L.condyleZ);
        jawOffset.add(condyleSocket);

        const mandiblePivot = markNamedPart(mountPivotAtLocal(
            `mandible_${side}_pivot`,
            jawOffset,
            [sgn * L.condyleX, L.condyleY, L.condyleZ + 0.008],
            {
                role: 'mandible_pincer',
                kind: 'rigid_pivot',
                order: 'YXZ',
                axes: ['y', 'z'],
                limitsDeg: side === 'l'
                    ? { y: [-12, 42], z: [-15, 18] }
                    : { y: [-42, 12], z: [-18, 15] }
            }
        ));

        const mandibleOffset = makeOffsetGroup(mandiblePivot, `mandible_offset_${side}`, {
            rot: [0, sgn * flareRad, sgn * rollRad]
        });

        // Curved evolutionary pincer arm sweeping +Z, bowing outward, then hooking inward
        const p0 = [0, 0, -0.012];
        const p1 = [sgn * L.mandibleBowX * 0.72, -0.004, L.mandibleLen * 0.34];
        const p2 = [sgn * L.mandibleBowX, 0.002, L.mandibleLen * 0.72];
        const p3 = [sgn * L.mandibleBowX * 0.24, 0.010, L.mandibleLen];

        const pincerArm = markNamedPart(makeMesh(
            `mandible_pincer_${side}`,
            makeTaperedTube([p0, p1, p2, p3], [L.rMandibleBase, L.rMandibleBase * 0.92, L.rMandibleBase * 0.64, L.rMandibleTip], 16, 10, {
                profile: 'd_trim', aspect: 1.3, normalHint: [0, 1, 0]
            }),
            matChitin
        ));
        mandibleOffset.add(pincerArm);

        // Layered outer dorsal carapace ridge plate
        const ridgePts = [
            [sgn * 0.006, 0.010, 0.002],
            [sgn * (L.mandibleBowX * 0.78 + 0.006), 0.012, L.mandibleLen * 0.36],
            [sgn * (L.mandibleBowX + 0.005), 0.014, L.mandibleLen * 0.68]
        ];
        const dorsalRidge = makeMesh(
            `mandible_dorsal_ridge_${side}`,
            makeTaperedTube(ridgePts, [0.011, 0.013, 0.006], 12, 8, { profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0] }),
            matTrim
        );
        mandibleOffset.add(dorsalRidge);

        // Joint clasp collar & rivets at mandible root
        const rootCollar = makeMesh(
            `mandible_root_collar_${side}`,
            makeRoundedBox(0.032, 0.032, 0.024, 0.008, 2, 2.4),
            matMetal
        );
        rootCollar.position.set(sgn * 0.006, 0, 0.010);
        const rootRivet = makeMesh(
            `mandible_root_rivet_${side}`,
            makeRoundedBox(L.rRivet * 2, L.rRivet * 2, L.rRivet * 2, L.rRivet * 0.6, 2, 2.4),
            matBone
        );
        rootRivet.position.set(sgn * 0.020, 0.008, 0.014);
        mandibleOffset.add(rootCollar, rootRivet);

        // Serrated inner evolutionary fangs (structure knob: 2..4 pairs)
        for (let fi = 0; fi < L.fangCount; fi++) {
            const t = 0.28 + (fi / Math.max(1, L.fangCount - 1)) * 0.50;
            const bx = sgn * (L.mandibleBowX * Math.sin(t * Math.PI * 0.88));
            const by = -0.003 + t * 0.010;
            const bz = L.mandibleLen * t;
            const fangLen = (0.026 - fi * 0.003) * (0.85 + 0.15 * L.mandibleReach);
            const tiltJitter = (rand() - 0.5) * 0.004;
            const fangPts = [
                [bx + sgn * 0.006, by, bz],
                [bx - sgn * fangLen * 0.58, by + 0.004 + tiltJitter, bz + fangLen * 0.22],
                [bx - sgn * fangLen, by + 0.009 + tiltJitter, bz + fangLen * 0.44]
            ];
            const fangMesh = makeMesh(
                `mandible_fang_${fi + 1}_${side}`,
                makeTaperedTube(fangPts, [L.rFangBase * (1 - fi * 0.10), L.rFangBase * 0.58, L.rFangTip], 8, 6),
                matBone
            );
            mandibleOffset.add(fangMesh);
        }

        // Optional bioluminescent venom glands & lateral evolutionary spurs
        if (hasVenomGlands) {
            const glandPod = makeMesh(
                `mandible_venom_gland_${side}`,
                makeFaceted(new THREE.OctahedronGeometry(L.rGland, 1)),
                matGlow,
                false
            );
            glandPod.scale.set(0.85, 0.72, 1.35);
            glandPod.position.set(sgn * (L.mandibleBowX * 0.56 + 0.014), -0.006, L.mandibleLen * 0.24);
            mandibleOffset.add(glandPod);

            const lateralSpur = makeMesh(
                `mandible_venom_spur_${side}`,
                makeTaperedTube([
                    [sgn * (L.mandibleBowX * 0.86), -0.002, L.mandibleLen * 0.48],
                    [sgn * (L.mandibleBowX * 1.18), -0.010, L.mandibleLen * 0.34]
                ], [0.0095, 0.0022], 8, 6),
                matBone
            );
            mandibleOffset.add(lateralSpur);
        }
    }

    // 4. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });
    addSocket('mouth_fx', jawOffset, [0, -0.008, L.chinFwdZ + 0.055], [0, 0, 0], { accepts: ['vfx_breath', 'vfx_status'] });

    addCollider({
        name: 'col_mask_upper',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0.002, -L.templeLen * 0.32],
        halfExtents: [L.templeHalfW * 1.05, 0.055, L.templeLen * 0.58],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_jaw_mandibles',
        type: 'box',
        parentNode: jawPivot,
        center: [0, -0.012, L.condyleZ + L.mandibleLen * 0.46],
        halfExtents: [L.condyleX + L.mandibleBowX * 0.95, 0.048, L.mandibleLen * 0.58],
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