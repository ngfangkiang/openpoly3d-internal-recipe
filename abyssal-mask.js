// Asset: abyssal_mask | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (face_wear) | Rig: hinge_mechanism | Pivot: attach-point
// Articulated abyssal deep-sea relic mask with hinged mandible jaw, foldable temple arms, and bioluminescent third-eye core.

export const meta = {
    id: 'abyssal_mask',
    name: 'Abyssal Mask',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.28,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_face', 'hinged_jaw', 'foldable_temples'],
    sceneTags: ['mask', 'abyssal', 'underwater', 'wearable', 'face_wear', 'relic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'deep_trench', options: ['deep_trench', 'sunken_brass', 'void_coral'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasCrownCrest: { type: 'boolean', group: 'structure', default: true },
        hasGillFins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Deep Trench Hero',
            values: { colorway: 'deep_trench', fitClearance: 1.0, openAmount: 0.0, hasCrownCrest: true, hasGillFins: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stripped Diver Mask',
            values: { colorway: 'sunken_brass', fitClearance: 0.95, openAmount: 0.0, hasCrownCrest: false, hasGillFins: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Void Sovereign',
            values: { colorway: 'void_coral', fitClearance: 1.1, openAmount: 0.25, hasCrownCrest: true, hasGillFins: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Bioluminescent Roar',
            values: { colorway: 'deep_trench', fitClearance: 1.05, openAmount: 0.75, hasCrownCrest: true, hasGillFins: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sunken Gill Visor',
            values: { colorway: 'sunken_brass', fitClearance: 1.0, openAmount: 0.5, hasCrownCrest: false, hasGillFins: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['abyssal_trident', 'deep_trench_pauldrons', 'kraken_crest_cape', 'leviathan_diving_helm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, makeRecessedPanel,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['deep_trench', 'sunken_brass', 'void_coral'], 'deep_trench');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
    const hasGillFins = options.hasGillFins !== undefined ? Boolean(options.hasGillFins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasCrownCrest, hasGillFins, nightMode, scale: S });

    const PALETTES = {
        deep_trench: {
            shell: '#1E3142',
            brass: '#C99A4E',
            liner: '#2B2421',
            bone: '#C7D3D4',
            glass: '#64D8E8',
            glow: '#00E5FF'
        },
        sunken_brass: {
            shell: '#354A47',
            brass: '#D4A24C',
            liner: '#3B281E',
            bone: '#E2C89D',
            glass: '#F4C67A',
            glow: '#FF9E2C'
        },
        void_coral: {
            shell: '#2B1F3A',
            brass: '#A9B6C4',
            liner: '#221C26',
            bone: '#D98C9E',
            glass: '#D678B8',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.deep_trench;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const baseTempleW = Math.max(0.168, clr.templeHalfW ?? 0.195);
    const baseTempleLen = Math.max(0.165, clr.templeLen ?? 0.185);
    const baseBridgeZ = clr.bridgeZ ?? 0.024;

    const L = strictLayout({
        S,
        fitClearance,
        hasCrownCrest,
        hasGillFins,
        bridgeZ: baseBridgeZ * S,
        templeHalfW: baseTempleW * S,
        templeLen: baseTempleLen * S,
        maskW: baseTempleW * 1.94 * S,
        upperH: 0.156 * S,
        jawW: baseTempleW * 1.50 * S,
        jawH: 0.104 * S,
        shellThick: 0.016 * S,
        eyeSepX: 0.068 * S,
        eyeY: 0.018 * S,
        jawPivotY: -0.054 * S,
        jawPivotZ: -0.018 * S,
        templePivotY: 0.016 * S,
        templePivotZ: -0.024 * S,
        rEye: 0.026 * S,
        rRivet: 0.008 * S,
        rPearl: 0.015 * S
    });

    const matShell = makeMat('mat_abyssal_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.44, metalness: 0.08, microKind: 'scales', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_abyssal_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matLiner = makeMat('mat_abyssal_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.82, metalness: 0.02, microKind: 'leather'
    });
    const matBone = makeMat('mat_abyssal_bone', 'secondary_trim', {
        color: pal.bone, roughness: 0.68, metalness: 0.04, microKind: 'horn_bone'
    });
    const matGlass = makeMat('mat_abyssal_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_abyssal_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSigil = makeCanvasDecal('mat_abyssal_sigil', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#14202B';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E5C37A';
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#7CEEFF';
        ctx2d.lineWidth = w * 0.036;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.22);
        ctx2d.lineTo(cx, h * 0.78);
        ctx2d.moveTo(cx - w * 0.18, h * 0.36);
        ctx2d.quadraticCurveTo(cx, h * 0.52, cx + w * 0.18, h * 0.36);
        ctx2d.stroke();
        ctx2d.fillStyle = '#7CEEFF';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.16,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.deep_trench;
        if (matByName.mat_abyssal_shell) matByName.mat_abyssal_shell.color.set(p.shell);
        if (matByName.mat_abyssal_brass) matByName.mat_abyssal_brass.color.set(p.brass);
        if (matByName.mat_abyssal_liner) matByName.mat_abyssal_liner.color.set(p.liner);
        if (matByName.mat_abyssal_bone) matByName.mat_abyssal_bone.color.set(p.bone);
        if (matByName.mat_abyssal_glass) matByName.mat_abyssal_glass.color.set(p.glass);
        if (matByName.mat_abyssal_glow) {
            matByName.mat_abyssal_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_abyssal_glow, p.glow, 0.30);
            setNightEmissive(matByName.mat_abyssal_glow, p.glow, 1.45);
        }
        if (matByName.mat_abyssal_sigil) {
            setDayEmissive(matByName.mat_abyssal_sigil, p.glow, 0.16);
            setNightEmissive(matByName.mat_abyssal_sigil, p.glow, 1.15);
        }
    });

    const upperShell = markNamedPart(makeMesh(
        'mask_upper_shell',
        makeCurvedPatch(L.maskW, L.upperH, L.shellThick, 0.078 * S, 0.024 * S, { segX: 16, segY: 10, oval: 0.34 }),
        matShell
    ));
    upperShell.position.set(0, 0.018 * S, L.bridgeZ + 0.028 * S);
    animGroup.add(upperShell);

    const innerLiner = makeMesh(
        'mask_inner_liner',
        makeCurvedPatch(L.maskW * 0.88, L.upperH * 0.84, 0.010 * S, 0.068 * S, 0.018 * S, { segX: 12, segY: 8, oval: 0.34 }),
        matLiner
    );
    innerLiner.position.set(0, 0.018 * S, L.bridgeZ + 0.012 * S);
    animGroup.add(innerLiner);

    const noseBridgePad = makeMesh(
        'mask_nose_bridge_pad',
        makeRoundedBox(0.036 * S, 0.044 * S, 0.024 * S, 0.009 * S, 2, 2.4),
        matLiner
    );
    noseBridgePad.position.set(0, -0.006 * S, L.bridgeZ + 0.004 * S);
    animGroup.add(noseBridgePad);

    const browPts = [
        [-L.maskW * 0.45, 0.056 * S, L.bridgeZ - 0.026 * S],
        [-L.maskW * 0.24, 0.078 * S, L.bridgeZ + 0.018 * S],
        [0, 0.090 * S, L.bridgeZ + 0.034 * S],
        [L.maskW * 0.24, 0.078 * S, L.bridgeZ + 0.018 * S],
        [L.maskW * 0.45, 0.056 * S, L.bridgeZ - 0.026 * S]
    ];
    const browArch = markNamedPart(makeMesh(
        'mask_brow_arch',
        makeTaperedTube(browPts, [0.011 * S, 0.015 * S, 0.018 * S, 0.015 * S, 0.011 * S], 18, 8, { profile: 'd_trim', aspect: 1.25 }),
        matBrass
    ));
    animGroup.add(browArch);

    const noseKeel = makeMesh(
        'mask_nose_keel',
        makeRoundedBox(0.024 * S, 0.072 * S, 0.020 * S, 0.008 * S, 2, 2.4, 0.78),
        matBrass
    );
    noseKeel.position.set(0, 0.006 * S, L.bridgeZ + 0.034 * S);
    animGroup.add(noseKeel);

    const eyeBezelPts = [
        [-0.030 * S, 0.000 * S],
        [-0.018 * S, 0.020 * S],
        [0.016 * S, 0.022 * S],
        [0.032 * S, 0.004 * S],
        [0.018 * S, -0.018 * S],
        [-0.016 * S, -0.018 * S]
    ];
    const cheekPlatePts = [
        [-0.044 * S, -0.012 * S],
        [0.036 * S, -0.024 * S],
        [0.048 * S, 0.010 * S],
        [0.010 * S, 0.024 * S],
        [-0.038 * S, 0.012 * S]
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeGrp = makeGroup(`mask_eye_unit_${side}`);
        eyeGrp.position.set(sgn * L.eyeSepX, L.eyeY, L.bridgeZ + 0.022 * S);
        eyeGrp.rotation.set(-0.06, sgn * 0.28, sgn * -0.10);

        const bezel = markNamedPart(makeMesh(
            `mask_eye_bezel_${side}`,
            makeBeveledExtrude(eyeBezelPts, 0.018 * S, 0.004 * S, { cornerRadius: 0.006 * S, bevelSegments: 2 }),
            matBrass
        ));
        const irisGlow = makeMesh(
            `mask_eye_glow_${side}`,
            makeRoundedBox(L.rEye * 1.55, L.rEye * 0.96, 0.012 * S, 0.005 * S, 2, 2.3),
            matGlow,
            false
        );
        irisGlow.position.set(0, 0, 0.006 * S);

        const lensGeo = new THREE.SphereGeometry(L.rEye * 0.96, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5);
        lensGeo.rotateX(Math.PI * 0.5);
        lensGeo.scale(1.15, 0.78, 0.44);
        const eyeLens = makeMesh(`mask_eye_lens_${side}`, lensGeo, matGlass, false);
        eyeLens.position.set(0, 0, 0.010 * S);

        eyeGrp.add(bezel, irisGlow, eyeLens);
        animGroup.add(eyeGrp);

        const cheekPlate = makeMesh(
            `mask_cheek_plate_${side}`,
            makeBeveledExtrude(cheekPlatePts, 0.014 * S, 0.004 * S, { cornerRadius: 0.006 * S, bevelSegments: 2 }),
            matBrass
        );
        cheekPlate.position.set(sgn * (L.maskW * 0.34), -0.028 * S, L.bridgeZ + 0.002 * S);
        cheekPlate.rotation.set(0.08, sgn * 0.56, sgn * 0.14);
        animGroup.add(cheekPlate);

        const browRivet = makeMesh(`mask_brow_rivet_${side}`, new THREE.SphereGeometry(L.rRivet, 8, 6), matBrass);
        browRivet.position.set(sgn * (L.maskW * 0.32), 0.068 * S, L.bridgeZ + 0.012 * S);
        animGroup.add(browRivet);
    }

    const maskJawPivot = markNamedPart(mountPivotAtLocal('mask_jaw_pivot', animGroup, [0, L.jawPivotY, L.jawPivotZ], {
        role: 'mask_jaw', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] },
        defaultOpenRatio: openAmount
    }));
    const jawOffset = makeOffsetGroup(maskJawPivot, 'mask_jaw_offset', {
        rot: [openAmount * THREE.MathUtils.degToRad(26), 0, 0]
    });

    const jawShell = markNamedPart(makeMesh(
        'mask_jaw_shell',
        makeCurvedPatch(L.jawW, L.jawH, 0.015 * S, 0.064 * S, 0.020 * S, { segX: 14, segY: 8, oval: 0.40 }),
        matShell
    ));
    jawShell.position.set(0, -0.026 * S, L.bridgeZ + 0.044 * S);
    jawOffset.add(jawShell);

    const jawLiner = makeMesh(
        'mask_jaw_liner',
        makeCurvedPatch(L.jawW * 0.86, L.jawH * 0.80, 0.010 * S, 0.056 * S, 0.016 * S, { segX: 10, segY: 6, oval: 0.40 }),
        matLiner
    );
    jawLiner.position.set(0, -0.026 * S, L.bridgeZ + 0.030 * S);
    jawOffset.add(jawLiner);

    const jawVent = markNamedPart(makeMesh(
        'mask_jaw_vent',
        makeRecessedPanel(0.088 * S, 0.044 * S, 0.018 * S, 0.010 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' }),
        matBrass
    ));
    jawVent.position.set(0, -0.016 * S, L.bridgeZ + 0.054 * S);
    jawOffset.add(jawVent);

    const chinBadge = makeMesh(
        'mask_chin_badge',
        makeRoundedBox(0.046 * S, 0.046 * S, 0.014 * S, 0.018 * S, 2, 2.5),
        matBrass
    );
    chinBadge.position.set(0, -0.058 * S, L.bridgeZ + 0.048 * S);
    jawOffset.add(chinBadge);
    mountSurfaceDecal('mask_sigil_decal', chinBadge, matSigil, [0.036 * S, 0.036 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: jawOffset
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const jawHinge = makeMesh(
            `mask_jaw_hinge_${side}`,
            makeRoundedBox(0.022 * S, 0.026 * S, 0.024 * S, 0.008 * S, 2, 2.4),
            matBrass
        );
        jawHinge.position.set(sgn * (L.jawW * 0.48), 0, 0.004 * S);
        jawOffset.add(jawHinge);

        const fangPts = [
            [sgn * 0.046 * S, -0.056 * S, L.bridgeZ + 0.044 * S],
            [sgn * 0.068 * S, -0.024 * S, L.bridgeZ + 0.042 * S],
            [sgn * 0.076 * S, 0.014 * S, L.bridgeZ + 0.032 * S]
        ];
        const fangMesh = makeMesh(
            `mask_fang_${side}`,
            makeTaperedTube(fangPts, [0.012 * S, 0.009 * S, 0.003 * S], 10, 6),
            matBone
        );
        jawOffset.add(fangMesh);

        const templePivot = markNamedPart(mountPivotAtLocal(
            `temple_${side}_pivot`,
            animGroup,
            [sgn * L.templeHalfW, L.templePivotY, L.templePivotZ],
            {
                role: 'temple_fold',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: side === 'l' ? { y: [0, 90] } : { y: [-90, 0] }
            }
        ));
        const templeOffset = makeOffsetGroup(templePivot, `temple_${side}_offset`, { rot: [0, 0, 0] });

        const hingeKnuckle = makeMesh(
            `temple_hinge_${side}`,
            makeRoundedBox(0.026 * S, 0.032 * S, 0.028 * S, 0.008 * S, 2, 2.4),
            matBrass
        );
        hingeKnuckle.position.set(-sgn * 0.008 * S, 0, 0.004 * S);
        templeOffset.add(hingeKnuckle);

        const armPts = [
            [0, 0, 0.006 * S],
            [sgn * 0.004 * S, 0.002 * S, -L.templeLen * 0.42],
            [sgn * 0.002 * S, -0.006 * S, -L.templeLen * 0.80],
            [-sgn * 0.008 * S, -0.046 * S, -L.templeLen]
        ];
        const templeArm = markNamedPart(makeMesh(
            `temple_arm_${side}`,
            makeTaperedTube(armPts, [0.012 * S, 0.011 * S, 0.009 * S, 0.007 * S], 14, 6, {
                profile: 'strap', aspect: 2.1, normalHint: [0, 1, 0]
            }),
            matLiner
        ));
        templeOffset.add(templeArm);

        const templeClasp = makeMesh(
            `temple_clasp_${side}`,
            makeRoundedBox(0.018 * S, 0.026 * S, 0.038 * S, 0.006 * S, 2, 2.4),
            matBrass
        );
        templeClasp.position.set(sgn * 0.003 * S, 0.001 * S, -L.templeLen * 0.40);
        templeOffset.add(templeClasp);
    }

    if (hasCrownCrest) {
        const finPts = [
            [-0.022 * S, 0.000 * S],
            [0.034 * S, 0.006 * S],
            [0.018 * S, 0.072 * S],
            [-0.016 * S, 0.104 * S],
            [-0.056 * S, 0.076 * S],
            [-0.042 * S, 0.022 * S]
        ];
        const crownFin = markNamedPart(makeMesh(
            'mask_crown_fin',
            makeBeveledExtrude(finPts, 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }),
            matShell
        ));
        crownFin.position.set(0, 0.078 * S, L.bridgeZ + 0.014 * S);
        animGroup.add(crownFin);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0.078 * S, L.bridgeZ + 0.044 * S], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const gemBezel = makeMesh(
            'mask_third_eye_bezel',
            makeRoundedBox(0.042 * S, 0.048 * S, 0.016 * S, 0.014 * S, 2, 2.5),
            matBrass
        );
        gemBezel.position.set(0, 0, -0.006 * S);
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)), 1.25);
        gemGeo.scale(0.85, 1.18, 0.65);
        const thirdEyeGem = markNamedPart(makeMesh('mask_third_eye_gem', gemGeo, matGlow, false));
        thirdEyeGem.position.set(0, 0, 0.006 * S);
        corePivot.add(gemBezel, thirdEyeGem);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hornCollar = makeMesh(
                `mask_horn_collar_${side}`,
                makeRoundedBox(0.032 * S, 0.026 * S, 0.030 * S, 0.009 * S, 2, 2.4),
                matBrass
            );
            hornCollar.position.set(sgn * 0.078 * S, 0.074 * S, L.bridgeZ + 0.008 * S);
            hornCollar.rotation.set(-0.20, 0, -sgn * 0.45);
            animGroup.add(hornCollar);

            const hornPts = [
                [sgn * 0.076 * S, 0.070 * S, L.bridgeZ + 0.008 * S],
                [sgn * 0.118 * S, 0.118 * S, L.bridgeZ - 0.008 * S],
                [sgn * 0.146 * S, 0.172 * S, L.bridgeZ - 0.032 * S],
                [sgn * 0.132 * S, 0.206 * S, L.bridgeZ - 0.018 * S]
            ];
            const hornMesh = markNamedPart(makeMesh(
                `mask_horn_${side}`,
                makeTaperedTube(hornPts, [0.017 * S, 0.013 * S, 0.008 * S, 0.003 * S], 14, 8),
                matBone
            ));
            animGroup.add(hornMesh);
        }
    }

    if (hasGillFins) {
        const gillPts = [
            [0.000 * S, -0.024 * S],
            [0.056 * S, -0.012 * S],
            [0.074 * S, 0.022 * S],
            [0.042 * S, 0.042 * S],
            [-0.006 * S, 0.026 * S]
        ];
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const gillFin = markNamedPart(makeMesh(
                `mask_gill_fin_${side}`,
                makeBeveledExtrude(gillPts, 0.012 * S, 0.004 * S, { cornerRadius: 0.005 * S, bevelSegments: 2 }),
                matBone
            ));
            gillFin.position.set(sgn * (L.maskW * 0.44), -0.002 * S, L.bridgeZ - 0.026 * S);
            gillFin.rotation.set(0.08, sgn * (side === 'l' ? -0.45 : Math.PI + 0.45), sgn * 0.14);
            animGroup.add(gillFin);
        }

        const charmRing = makeMesh(
            'mask_charm_ring_l',
            new THREE.TorusGeometry(0.012 * S, 0.0035 * S, 6, 12),
            matBrass
        );
        charmRing.position.set(L.maskW * 0.46, -0.042 * S, L.bridgeZ - 0.020 * S);
        charmRing.rotation.set(0, Math.PI * 0.35, 0);
        const charmPearl = makeMesh(
            'mask_charm_pearl_l',
            new THREE.SphereGeometry(L.rPearl, 12, 10),
            matGlow,
            false
        );
        charmPearl.position.set(L.maskW * 0.46, -0.062 * S, L.bridgeZ - 0.020 * S);
        animGroup.add(charmRing, charmPearl);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'face_wear',
        hairOcclusion: 'none'
    });

    addCollider({
        name: 'col_mask_upper',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0.024 * S, L.bridgeZ - 0.010 * S],
        halfExtents: [L.templeHalfW * 1.04, 0.095 * S, 0.085 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_mask_jaw',
        type: 'box',
        parentNode: maskJawPivot,
        center: [0, -0.032 * S, L.bridgeZ + 0.032 * S],
        halfExtents: [L.jawW * 0.50, 0.056 * S, 0.042 * S],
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