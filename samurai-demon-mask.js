// Asset: samurai_demon_mask | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (face_wear) | Rig: hinge_mechanism | Pivot: attach-point
// Samurai Oni/Menpo War Mask with articulated jaw, foldable temples, curved horns & silk tassels.

export const meta = {
    id: 'samurai_demon_mask',
    name: 'Samurai Demon Mask',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.24,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_face', 'articulated_jaw', 'foldable_temples'],
    sceneTags: ['mask', 'samurai', 'oni', 'demon', 'wearable', 'face_wear', 'feudal_japan'],
    region: ['feudal_japan'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_oni', options: ['crimson_oni', 'obsidian_shogun', 'ivory_hannya'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasHorns: { type: 'boolean', group: 'structure', default: true },
        hasTasselCords: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crimson Oni War Mask',
            values: { colorway: 'crimson_oni', fitClearance: 1.0, scale: 1.0, openAmount: 0.0, hasHorns: true, hasTasselCords: true, nightMode: false }
        },
        compact_min: {
            label: 'Stealth Shinobi Half-Visage',
            values: { colorway: 'obsidian_shogun', fitClearance: 0.95, scale: 0.9, openAmount: 0.0, hasHorns: false, hasTasselCords: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Shogun Roar',
            values: { colorway: 'crimson_oni', fitClearance: 1.1, scale: 1.15, openAmount: 0.4, hasHorns: true, hasTasselCords: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Demon Awakening',
            values: { colorway: 'obsidian_shogun', fitClearance: 1.0, scale: 1.05, openAmount: 0.8, hasHorns: true, hasTasselCords: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Ivory Hannya Spirit',
            values: { colorway: 'ivory_hannya', fitClearance: 1.05, scale: 1.0, openAmount: 0.2, hasHorns: true, hasTasselCords: false, nightMode: false }
        }
    },
    relatedAssets: ['samurai_kabuto_helm', 'oni_kanabo_club', 'feudal_katana_blade', 'shogun_war_cape'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, registerJoint,
        makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeFaceted, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_oni', 'obsidian_shogun', 'ivory_hannya'], 'crimson_oni');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const S = clamp(options.scale, 0.9, 1.15, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasHorns = options.hasHorns !== undefined ? Boolean(options.hasHorns) : true;
    const hasTasselCords = options.hasTasselCords !== undefined ? Boolean(options.hasTasselCords) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, fitClearance, scale: S, openAmount, hasHorns, hasTasselCords, nightMode });

    const PALETTES = {
        crimson_oni: {
            lacquer: '#B8292F',
            iron: '#343A42',
            brass: '#D4A24C',
            bone: '#F2E6D0',
            silk: '#8E2028',
            leather: '#4E3121',
            glow: '#FF9E2C'
        },
        obsidian_shogun: {
            lacquer: '#2A2F38',
            iron: '#4C5563',
            brass: '#D4A24C',
            bone: '#E2D7C3',
            silk: '#2C4270',
            leather: '#382B24',
            glow: '#00E5FF'
        },
        ivory_hannya: {
            lacquer: '#EFE6D5',
            iron: '#4A2636',
            brass: '#D89C62',
            bone: '#DFCFB2',
            silk: '#C93B4B',
            leather: '#5A3A28',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_oni;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', { fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const templeHalfWBase = Math.max(0.145, Number(clr.templeHalfW) || 0.155);
    const bridgeZBase = Math.max(0.026, Number(clr.bridgeZ) || 0.032);
    const templeLenBase = Math.max(0.155, Number(clr.templeLen) || 0.165);

    const L = strictLayout({
        S,
        templeHalfW: templeHalfWBase * S,
        templeLen: templeLenBase * S,
        bridgeZ: bridgeZBase * S,
        maskW: templeHalfWBase * 2.08 * S,
        upperH: 0.205 * S,
        upperY: 0.038 * S,
        shellThick: 0.022 * S,
        jawPivotY: -0.048 * S,
        jawPivotZ: (bridgeZBase - 0.038) * S,
        jawW: templeHalfWBase * 1.56 * S,
        jawH: 0.118 * S,
        jawOpenRad: openAmount * (26 * Math.PI / 180),
        templeY: 0.022 * S,
        templeZ: (bridgeZBase - 0.044) * S,
        rEye: 0.024 * S,
        rHornBase: 0.022 * S,
        rHornTip: 0.005 * S,
        rFangBase: 0.0085 * S,
        rRivet: 0.009 * S
    });

    const matLacquer = makeMat('mat_mask_lacquer', 'primary_surface', {
        color: pal.lacquer, roughness: 0.36, metalness: 0.08,
        clearcoat: 0.48, clearcoatRoughness: 0.18, surfaceFinish: 'glossy'
    });
    const matIron = makeMat('mat_mask_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.48, metalness: 0.44, hdrMetalness: 0.78
    });
    const matBrass = makeMat('mat_mask_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBone = makeMat('mat_mask_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.54, metalness: 0.02, microKind: 'horn_bone'
    });
    const matSilk = makeMat('mat_mask_silk', 'cloth_accent', {
        color: pal.silk, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_mask_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matGlow = makeMat('mat_mask_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.10, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_mask_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
            bgColor: pal.iron,
            primaryColor: pal.brass,
            accentColor: pal.lacquer,
            transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_oni;
        if (matByName.mat_mask_lacquer) matByName.mat_mask_lacquer.color.set(p.lacquer);
        if (matByName.mat_mask_iron) matByName.mat_mask_iron.color.set(p.iron);
        if (matByName.mat_mask_brass) matByName.mat_mask_brass.color.set(p.brass);
        if (matByName.mat_mask_bone) matByName.mat_mask_bone.color.set(p.bone);
        if (matByName.mat_mask_silk) matByName.mat_mask_silk.color.set(p.silk);
        if (matByName.mat_mask_leather) matByName.mat_mask_leather.color.set(p.leather);
        if (matByName.mat_mask_glow) {
            matByName.mat_mask_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_mask_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_mask_glow, p.glow, 1.55);
        }
    });

    // Primary Upper Oni Faceplate
    const upperShell = markNamedPart(makeMesh(
        'oni_upper_shell',
        makeCurvedPatch(L.maskW, L.upperH, L.shellThick, 0.068 * S, 0.018 * S, { segX: 16, segY: 12, oval: 0.26 }),
        matLacquer
    ));
    upperShell.position.set(0, L.upperY, L.bridgeZ);
    animGroup.add(upperShell);

    const innerLiner = makeMesh(
        'oni_inner_liner',
        makeCurvedPatch(L.maskW * 0.90, L.upperH * 0.86, 0.012 * S, 0.062 * S, 0.014 * S, { segX: 12, segY: 8, oval: 0.28 }),
        matLeather
    );
    innerLiner.position.set(0, L.upperY, L.bridgeZ - 0.014 * S);
    animGroup.add(innerLiner);

    const nosePad = makeMesh(
        'nose_bridge_pad',
        makeRoundedBox(0.052 * S, 0.044 * S, 0.020 * S, 0.008 * S, 2, 2.4),
        matSilk
    );
    nosePad.position.set(0, 0.004 * S, L.bridgeZ - 0.012 * S);
    animGroup.add(nosePad);

    // Sculpted Oni Nose & Flared Nostrils
    const noseBridge = markNamedPart(makeMesh(
        'oni_nose_bridge',
        makeRoundedBox(0.046 * S, 0.072 * S, 0.044 * S, 0.014 * S, { segments: 2, smoothness: 2.3, taper: 0.64, taperAnchor: 'bottom' }),
        matLacquer
    ));
    noseBridge.position.set(0, -0.004 * S, L.bridgeZ + 0.022 * S);
    noseBridge.rotation.x = -0.18;
    animGroup.add(noseBridge);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const nostril = makeMesh(
            `oni_nostril_${tag}`,
            makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05, seed: 11 + idx }),
            matLacquer
        );
        nostril.position.set(sgn * 0.024 * S, -0.024 * S, L.bridgeZ + 0.024 * S);
        animGroup.add(nostril);

        // Furrowed Demon Brow Ridge + Brass Filigree Trim
        const browPts = [
            [sgn * 0.014 * S, 0.044 * S, L.bridgeZ + 0.024 * S],
            [sgn * 0.058 * S, 0.068 * S, L.bridgeZ + 0.016 * S],
            [sgn * 0.104 * S, 0.088 * S, L.bridgeZ - 0.010 * S],
            [sgn * 0.132 * S, 0.078 * S, L.bridgeZ - 0.036 * S]
        ];
        const browRidge = markNamedPart(makeMesh(
            `oni_brow_${tag}`,
            makeTaperedTube(browPts, [0.014 * S, 0.018 * S, 0.015 * S, 0.008 * S], 12, 8),
            matLacquer
        ));
        const browTrimPts = browPts.map(([x, y, z]) => [x, y + 0.011 * S, z + 0.006 * S]);
        const browTrim = makeMesh(
            `brow_trim_${tag}`,
            makeTaperedTube(browTrimPts, [0.0055 * S, 0.0075 * S, 0.0065 * S, 0.0035 * S], 10, 6),
            matBrass
        );
        animGroup.add(browRidge, browTrim);

        // Raised Cheekbone Armor Plate & Rivet
        const cheekPlate = makeMesh(
            `oni_cheek_${tag}`,
            makeRoundedBox(0.078 * S, 0.044 * S, 0.024 * S, 0.010 * S, 2, 2.4),
            matLacquer
        );
        cheekPlate.position.set(sgn * 0.088 * S, -0.012 * S, L.bridgeZ - 0.004 * S);
        cheekPlate.rotation.set(0.08, -sgn * 0.42, sgn * 0.18);
        const cheekRivet = makeMesh(
            `cheek_rivet_${tag}`,
            makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet * 0.85, 0.008 * S], [0, 0.011 * S]], 10),
            matBrass
        );
        cheekRivet.position.set(sgn * 0.118 * S, -0.008 * S, L.bridgeZ - 0.018 * S);
        cheekRivet.rotation.set(Math.PI * 0.5, 0, -sgn * 0.52);
        animGroup.add(cheekPlate, cheekRivet);

        // Recessed Almond Demon Eye Socket, Brass Rim & Glowing Slanted Lens
        const eyeSocket = makeMesh(
            `eye_socket_${tag}`,
            makeRoundedBox(L.rEye * 2.35, L.rEye * 1.15, 0.018 * S, 0.006 * S, 2, 2.2),
            matIron
        );
        eyeSocket.position.set(sgn * 0.064 * S, 0.032 * S, L.bridgeZ + 0.004 * S);
        eyeSocket.rotation.set(0.04, -sgn * 0.24, sgn * 0.26);

        const eyeRim = makeMesh(
            `eye_rim_${tag}`,
            makeRoundedBox(L.rEye * 2.55, L.rEye * 1.32, 0.012 * S, 0.005 * S, 2, 2.2),
            matBrass
        );
        eyeRim.position.set(sgn * 0.064 * S, 0.032 * S, L.bridgeZ + 0.001 * S);
        eyeRim.rotation.set(0.04, -sgn * 0.24, sgn * 0.26);

        const eyeGlow = markNamedPart(makeMesh(
            `eye_glow_${tag}`,
            makeSmoothBlob(L.rEye * 0.72, { wSeg: 10, hSeg: 8, scaleX: 1.45, scaleY: 0.62, scaleZ: 0.55, seed: 21 + idx }),
            matGlow,
            false
        ));
        eyeGlow.position.set(sgn * 0.064 * S, 0.032 * S, L.bridgeZ + 0.012 * S);
        eyeGlow.rotation.set(0.04, -sgn * 0.24, sgn * 0.26);
        animGroup.add(eyeRim, eyeSocket, eyeGlow);
    }

    // Forehead Maedate Crest, Clan Medallion Decal & Third-Eye Core Pivot
    const crestPlate = markNamedPart(makeMesh(
        'forehead_crest_plate',
        makeLatheProfile([[0, 0], [0.036 * S, 0], [0.038 * S, 0.008 * S], [0.030 * S, 0.014 * S], [0, 0.014 * S]], 16),
        matBrass
    ));
    crestPlate.position.set(0, 0.112 * S, L.bridgeZ - 0.006 * S);
    crestPlate.rotation.x = Math.PI * 0.5 - 0.16;
    animGroup.add(crestPlate);

    mountSurfaceDecal('forehead_mon_decal', crestPlate, matCrestDecal, [0.052 * S, 0.052 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0.064 * S, L.bridgeZ + 0.018 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const thirdEyeGem = makeMesh('third_eye_gem', makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), matGlow, false);
    thirdEyeGem.scale.set(0.72, 1.25, 0.58);
    corePivot.add(thirdEyeGem);

    // Optional Curved Oni Horns (Structure Knob + Asymmetric Gold Ward Ring on Left Horn)
    if (hasHorns) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const collar = makeMesh(
                `horn_collar_${tag}`,
                makeLatheProfile([
                    [0, 0], [L.rHornBase * 1.28, 0], [L.rHornBase * 1.35, 0.012 * S],
                    [L.rHornBase * 1.12, 0.024 * S], [0, 0.024 * S]
                ], 8),
                matBrass
            );
            collar.position.set(sgn * 0.062 * S, 0.112 * S, L.bridgeZ - 0.010 * S);
            collar.rotation.set(0.32, 0, -sgn * 0.34);
            animGroup.add(collar);

            const tipScale = sgn > 0 ? 1.0 : 0.88;
            const hornPts = [
                [sgn * 0.060 * S, 0.110 * S, L.bridgeZ - 0.012 * S],
                [sgn * 0.092 * S, 0.168 * S, L.bridgeZ + 0.018 * S],
                [sgn * 0.116 * S, 0.228 * S * tipScale, L.bridgeZ + 0.032 * S],
                [sgn * 0.102 * S, 0.278 * S * tipScale, L.bridgeZ + 0.056 * S]
            ];
            const hornMesh = markNamedPart(makeMesh(
                `oni_horn_${tag}`,
                makeTaperedTube(hornPts, [L.rHornBase, L.rHornBase * 0.78, L.rHornBase * 0.45, L.rHornTip], 14, 10),
                matBone
            ));
            animGroup.add(hornMesh);
        }

        // Hero Asymmetry: Gold Spirit-Ward Ring wrapped around Left Horn
        const hornWardRing = makeMesh(
            'horn_ward_ring_l',
            makeLatheProfile([
                [0.014 * S, 0], [0.023 * S, 0], [0.024 * S, 0.014 * S], [0.014 * S, 0.014 * S]
            ], 12),
            matBrass
        );
        hornWardRing.position.set(0.095 * S, 0.178 * S, L.bridgeZ + 0.020 * S);
        hornWardRing.rotation.set(0.28, 0, -0.36);
        animGroup.add(hornWardRing);
    }

    // Articulated Menpo Demon Jaw (mask_jaw_pivot -> mask_jaw_offset)
    const jawPivot = markNamedPart(mountPivotAtLocal('mask_jaw_pivot', animGroup, [0, L.jawPivotY, L.jawPivotZ], {
        role: 'mask_jaw', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] },
        defaultOpenRatio: openAmount
    }));
    const jawHost = makeOffsetGroup(jawPivot, 'mask_jaw_offset', { rot: [L.jawOpenRad, 0, 0] });

    const jawShell = markNamedPart(makeMesh(
        'menpo_jaw_shell',
        makeCurvedPatch(L.jawW, L.jawH, 0.020 * S, 0.056 * S, 0.018 * S, { segX: 14, segY: 8, oval: 0.30 }),
        matLacquer
    ));
    jawShell.position.set(0, -0.044 * S, 0.042 * S);
    jawHost.add(jawShell);

    const mouthCavity = makeMesh(
        'menpo_mouth_cavity',
        makeRoundedBox(0.118 * S, 0.036 * S, 0.024 * S, 0.008 * S, 2, 2.2),
        matIron
    );
    mouthCavity.position.set(0, -0.006 * S, 0.038 * S);
    jawHost.add(mouthCavity);

    const lowerLip = makeMesh(
        'menpo_lower_lip',
        makeTaperedTube([
            [-0.062 * S, -0.018 * S, 0.038 * S],
            [-0.028 * S, -0.028 * S, 0.056 * S],
            [0, -0.030 * S, 0.060 * S],
            [0.028 * S, -0.028 * S, 0.056 * S],
            [0.062 * S, -0.018 * S, 0.038 * S]
        ], [0.008 * S, 0.011 * S, 0.012 * S, 0.011 * S, 0.008 * S], 12, 8),
        matLacquer
    );
    jawHost.add(lowerLip);

    // Sculpted Oni Fangs & Grimacing Central Teeth
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lowerFang = markNamedPart(makeMesh(
            `fang_lower_${tag}`,
            makeTaperedTube([
                [sgn * 0.042 * S, -0.022 * S, 0.046 * S],
                [sgn * 0.046 * S, 0.006 * S, 0.056 * S],
                [sgn * 0.040 * S, 0.026 * S, 0.052 * S]
            ], [L.rFangBase, L.rFangBase * 0.65, 0.002 * S], 10, 8),
            matBone
        ));
        jawHost.add(lowerFang);

        const upperFang = makeMesh(
            `fang_upper_${tag}`,
            makeTaperedTube([
                [sgn * 0.032 * S, -0.036 * S, L.bridgeZ + 0.012 * S],
                [sgn * 0.034 * S, -0.056 * S, L.bridgeZ + 0.018 * S],
                [sgn * 0.030 * S, -0.072 * S, L.bridgeZ + 0.014 * S]
            ], [L.rFangBase * 0.9, L.rFangBase * 0.58, 0.002 * S], 8, 8),
            matBone
        );
        animGroup.add(upperFang);

        const jawHinge = makeMesh(
            `jaw_hinge_${tag}`,
            makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.012 * S], [0.010 * S, 0.016 * S], [0, 0.016 * S]], 12),
            matBrass
        );
        jawHinge.position.set(sgn * (L.jawW * 0.46), 0.002 * S, 0.002 * S);
        jawHinge.rotation.z = -sgn * Math.PI * 0.5;
        jawHost.add(jawHinge);
    }

    for (const [idx, tx] of [-0.022 * S, 0, 0.022 * S].entries()) {
        const tooth = makeMesh(
            `menpo_tooth_${idx + 1}`,
            makeRoundedBox(0.016 * S, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.2),
            matBone
        );
        tooth.position.set(tx, -0.012 * S, 0.052 * S);
        jawHost.add(tooth);
    }

    const chinMedallion = makeMesh(
        'chin_medallion',
        makeRoundedBox(0.044 * S, 0.032 * S, 0.016 * S, 0.007 * S, 2, 2.4),
        matBrass
    );
    chinMedallion.position.set(0, -0.072 * S, 0.056 * S);
    chinMedallion.rotation.x = 0.24;
    jawHost.add(chinMedallion);

    // Optional Layered Throat Guard (Yodarekake) & Skinned Silk Tassels
    if (hasTasselCords) {
        for (let tier = 0; tier < 2; tier++) {
            const plateW = (0.145 + tier * 0.022) * S;
            const plateY = (-0.114 - tier * 0.034) * S;
            const plateZ = (0.042 + tier * 0.010) * S;
            const gorgetPlate = markNamedPart(makeMesh(
                `gorget_plate_${tier + 1}`,
                makeCurvedPatch(plateW, 0.032 * S, 0.010 * S, 0.032 * S, 0.004 * S, { segX: 10, segY: 4 }),
                tier === 0 ? matIron : matLacquer
            ));
            gorgetPlate.position.set(0, plateY, plateZ);
            gorgetPlate.rotation.x = 0.18;
            jawHost.add(gorgetPlate);

            for (const sgn of [-1, 1]) {
                const tie = makeMesh(
                    `gorget_lace_${tier + 1}_${sgn > 0 ? 'l' : 'r'}`,
                    makeRoundedBox(0.012 * S, 0.024 * S, 0.014 * S, 0.004 * S, 2, 2.2),
                    matSilk
                );
                tie.position.set(sgn * (plateW * 0.28), plateY + 0.014 * S, plateZ + 0.004 * S);
                jawHost.add(tie);
            }
        }

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ringPos = [sgn * (L.templeHalfW * 0.92), -0.026 * S, L.templeZ + 0.014 * S];
            const cordRing = makeMesh(
                `cord_ring_${tag}`,
                makeLatheProfile([[0.008 * S, 0], [0.015 * S, 0], [0.015 * S, 0.006 * S], [0.008 * S, 0.006 * S]], 10),
                matBrass
            );
            cordRing.position.set(ringPos[0], ringPos[1], ringPos[2]);
            cordRing.rotation.x = Math.PI * 0.5;
            animGroup.add(cordRing);

            const tasselPivot = markNamedPart(mountPivotAtLocal(`tassel_${tag}_pivot`, animGroup, ringPos, {
                role: 'tassel_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-24, 24], z: [-24, 24] }
            }));
            const tasselRig = makeSkinnedTube(
                `silk_tassel_${tag}`,
                [[0, 0, 0], [sgn * 0.012 * S, -0.055 * S, -0.006 * S], [sgn * 0.018 * S, -0.115 * S, -0.010 * S]],
                [0.0075 * S, 0.009 * S, 0.014 * S],
                matSilk,
                { boneCount: 2, bonePrefix: `tassel_${tag}`, parent: tasselPivot, pinRoot: true, tubularSeg: 10, radialSeg: 8 }
            );
            for (const bone of tasselRig.bones) {
                registerJoint(bone, {
                    role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
                    axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-20, 20] }
                });
            }
            const endBell = makeMesh(
                `tassel_bell_${tag}`,
                makeLatheProfile([[0, 0], [0.011 * S, 0], [0.009 * S, 0.014 * S], [0, 0.018 * S]], 10),
                matBrass
            );
            endBell.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1] + 0.012 * S, tasselRig.tipLocalPos[2]);
            tasselRig.tipBone.add(endBell);
        }
    }

    // Foldable Temple Arms & Rear Ear Hooks (temple_l_pivot, temple_r_pivot)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const templePivot = markNamedPart(mountPivotAtLocal(
            `temple_${tag}_pivot`,
            animGroup,
            [sgn * L.templeHalfW, L.templeY, L.templeZ],
            {
                role: 'temple_fold',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: { y: sgn > 0 ? [0, 90] : [-90, 0] }
            }
        ));

        const hingeKnuckle = makeMesh(
            `temple_hinge_${tag}`,
            makeRoundedBox(0.022 * S, 0.032 * S, 0.024 * S, 0.007 * S, 2, 2.3),
            matBrass
        );
        hingeKnuckle.position.set(-sgn * 0.006 * S, 0, 0);
        templePivot.add(hingeKnuckle);

        const armPts = [
            [0, 0, 0.008 * S],
            [sgn * 0.004 * S, 0.004 * S, -L.templeLen * 0.45],
            [0, 0.002 * S, -L.templeLen * 0.85],
            [-sgn * 0.016 * S, -0.028 * S, -L.templeLen]
        ];
        const templeArm = markNamedPart(makeMesh(
            `temple_arm_${tag}`,
            makeTaperedTube(armPts, [0.010 * S, 0.009 * S, 0.008 * S, 0.007 * S], 12, 8, { profile: 'strap', aspect: 1.55 }),
            matIron
        ));
        templePivot.add(templeArm);

        const earPad = makeMesh(
            `temple_pad_${tag}`,
            makeRoundedBox(0.016 * S, 0.034 * S, 0.028 * S, 0.006 * S, 2, 2.3),
            matLeather
        );
        earPad.position.set(-sgn * 0.016 * S, -0.026 * S, -L.templeLen + 0.004 * S);
        templePivot.add(earPad);
    }

    // Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });
    addSocket('crest_fx', corePivot, [0, 0, 0.018 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addCollider({
        name: 'col_mask_face',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.upperY, L.bridgeZ - 0.045 * S],
        halfExtents: [L.templeHalfW * 1.06, L.upperH * 0.56, 0.095 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_mask_jaw',
        type: 'box',
        parentNode: jawPivot,
        center: [0, -0.046 * S, 0.036 * S],
        halfExtents: [L.jawW * 0.50, L.jawH * 0.54, 0.048 * S],
        layer: 'equipment'
    });
    if (hasHorns) {
        addCollider({
            name: 'col_mask_horns',
            type: 'box',
            parentNode: animGroup,
            center: [0, 0.195 * S, L.bridgeZ + 0.022 * S],
            halfExtents: [0.125 * S, 0.090 * S, 0.055 * S],
            layer: 'equipment'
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
        rigMetrics: {}
    });
}