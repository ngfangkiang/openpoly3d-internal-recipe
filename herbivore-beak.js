// Asset: herbivore_beak | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted articulated herbivore beak (face_wear) with keratinous upper rhamphotheca, hinged lower mandible,
// foldable leather temple straps, optional ceratopsian nasal crest, and asymmetric cropped leaf sprig.
export const meta = {
    id: 'herbivore_beak',
    name: 'Herbivore Beak',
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
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_face', 'articulated_jaw', 'foldable_straps'],
    sceneTags: ['beak', 'herbivore', 'dinosaur', 'creature_part', 'face_wear', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'ivory_ceratops',
            options: ['ivory_ceratops', 'amber_toucan', 'jade_chelonian']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.2, step: 0.05 },
        beakLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        crestStyle: {
            type: 'select',
            group: 'structure',
            default: 'both',
            options: ['both', 'horned_crest', 'leaf_sprig', 'smooth']
        },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ceratops Grazer',
            values: {
                colorway: 'ivory_ceratops',
                fitClearance: 1.0,
                beakLength: 1.0,
                crestStyle: 'both',
                openAmount: 0.2,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Smooth Hatchling',
            values: {
                colorway: 'ivory_ceratops',
                fitClearance: 0.95,
                beakLength: 0.85,
                crestStyle: 'smooth',
                openAmount: 0.0,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Grand Horned Toucan',
            values: {
                colorway: 'amber_toucan',
                fitClearance: 1.15,
                beakLength: 1.25,
                crestStyle: 'horned_crest',
                openAmount: 0.6,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Night Jade Snapper',
            values: {
                colorway: 'jade_chelonian',
                fitClearance: 1.05,
                beakLength: 1.05,
                crestStyle: 'both',
                openAmount: 0.8,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Forager Sprig',
            values: {
                colorway: 'amber_toucan',
                fitClearance: 1.0,
                beakLength: 1.15,
                crestStyle: 'leaf_sprig',
                openAmount: 0.4,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: ['carnivore_jaw_mask', 'triceratops_frill_crown', 'feathered_crest_plume', 'dino_tail_belt'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeCurvedPatch, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_ceratops', 'amber_toucan', 'jade_chelonian'], 'ivory_ceratops');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.2, 1.0);
    const beakLength = clamp(options.beakLength, 0.85, 1.25, 1.0);
    const crestStyle = pick(options.crestStyle, ['both', 'horned_crest', 'leaf_sprig', 'smooth'], 'both');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, beakLength, crestStyle, openAmount, nightMode, scale: S });

    const PALETTES = {
        ivory_ceratops: {
            keratin: '#E8D8B8',
            keratinTrim: '#B5986A',
            cere: '#7C8F66',
            leather: '#5A3A22',
            hardware: '#D4A24C',
            tongue: '#D97B73',
            leaf: '#56A846',
            gem: '#FF9E2C'
        },
        amber_toucan: {
            keratin: '#E69A3A',
            keratinTrim: '#3A3430',
            cere: '#4A6FA5',
            leather: '#4E311C',
            hardware: '#D4A24C',
            tongue: '#E07A7A',
            leaf: '#3B8C5A',
            gem: '#00E5FF'
        },
        jade_chelonian: {
            keratin: '#6FA382',
            keratinTrim: '#3D5E4C',
            cere: '#526B5C',
            leather: '#3E2D20',
            hardware: '#B8C4D0',
            tongue: '#CF727A',
            leaf: '#84C35B',
            gem: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory_ceratops;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const hasCrest = crestStyle === 'horned_crest' || crestStyle === 'both';
    const hasLeaf = crestStyle === 'leaf_sprig' || crestStyle === 'both';

    const L = strictLayout({
        S,
        templeHalfW: Math.max(0.115 * S, (clr.templeHalfW || 0.125) * S * fitClearance),
        templeLen: Math.max(0.14 * S, (clr.templeLen || 0.165) * S),
        beakLen: 0.165 * S * beakLength,
        jawLen: 0.126 * S * beakLength,
        beakHalfW: 0.068 * S * fitClearance,
        beakUpperH: 0.056 * S,
        jawHalfW: 0.054 * S * fitClearance,
        jawLowerH: 0.036 * S,
        cheekHalfW: 0.082 * S * fitClearance,
        jawPivotY: -0.028 * S,
        jawPivotZ: 0.012 * S,
        openRad: openAmount * (28 * Math.PI / 180),
        rHinge: 0.016 * S,
        rRivet: 0.006 * S,
        rGem: 0.012 * S,
        rNostril: 0.009 * S
    });

    const matKeratin = makeMat('mat_beak_keratin', 'primary_surface', {
        color: pal.keratin,
        roughness: 0.44,
        metalness: 0.04,
        microKind: 'horn_bone',
        weathering: 'subtle'
    });
    const matKeratinTrim = makeMat('mat_beak_trim', 'secondary_trim', {
        color: pal.keratinTrim,
        roughness: 0.52,
        metalness: 0.05,
        microKind: 'horn_bone'
    });
    const matCere = makeMat('mat_beak_cere', 'organic_skin', {
        color: pal.cere,
        roughness: 0.62,
        metalness: 0.02,
        microKind: 'hide_wrinkle'
    });
    const matLeather = makeMat('mat_beak_leather', 'secondary_trim', {
        color: pal.leather,
        roughness: 0.78,
        metalness: 0.03,
        microKind: 'leather'
    });
    const matHardware = makeMat('mat_beak_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matTongue = makeMat('mat_beak_tongue', 'organic_skin', {
        color: pal.tongue,
        roughness: 0.30,
        metalness: 0.02
    });
    const matCavity = makeMat('mat_beak_cavity', 'organic_skin', {
        color: '#4A2528',
        roughness: 0.48,
        metalness: 0.02
    });
    const matLeaf = makeMat('mat_beak_leaf', 'cloth_accent', {
        color: pal.leaf,
        roughness: 0.56,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_beak_gem', 'emissive_core', {
        color: pal.gem,
        roughness: 0.12,
        metalness: 0.15,
        emissive: pal.gem,
        emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: pal.gem,
        dayEmissiveIntensity: 0.18,
        nightEmissive: pal.gem,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalCereMat = makeCanvasDecal('decal_cere_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#3B2B1E';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#56A846';
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.24);
        ctx.quadraticCurveTo(cx + w * 0.22, cy - h * 0.02, cx, cy + h * 0.22);
        ctx.quadraticCurveTo(cx - w * 0.22, cy - h * 0.02, cx, cy - h * 0.24);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.16);
        ctx.lineTo(cx, cy + h * 0.22);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.20 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_ceratops;
        if (matByName.mat_beak_keratin) matByName.mat_beak_keratin.color.set(p.keratin);
        if (matByName.mat_beak_trim) matByName.mat_beak_trim.color.set(p.keratinTrim);
        if (matByName.mat_beak_cere) matByName.mat_beak_cere.color.set(p.cere);
        if (matByName.mat_beak_leather) matByName.mat_beak_leather.color.set(p.leather);
        if (matByName.mat_beak_hardware) matByName.mat_beak_hardware.color.set(p.hardware);
        if (matByName.mat_beak_tongue) matByName.mat_beak_tongue.color.set(p.tongue);
        if (matByName.mat_beak_leaf) matByName.mat_beak_leaf.color.set(p.leaf);
        if (matByName.mat_beak_gem) {
            matByName.mat_beak_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_beak_gem, p.gem, 0.18);
            setNightEmissive(matByName.mat_beak_gem, p.gem, 1.45);
        }
    });

    const upperBeakProfile = [
        [-1.0, -0.22],
        [-0.92, 0.36],
        [-0.54, 0.88],
        [0.0, 1.0],
        [0.54, 0.88],
        [0.92, 0.36],
        [1.0, -0.22],
        [0.0, -0.04]
    ];
    const upperBeakPath = [
        [0, 0.008 * S, -0.014 * S],
        [0, 0.015 * S, L.beakLen * 0.28],
        [0, 0.006 * S, L.beakLen * 0.62],
        [0, -0.016 * S, L.beakLen * 0.88],
        [0, -0.036 * S, L.beakLen]
    ];
    const upperBeakGeo = makeLoftSurface(upperBeakPath, [
        { t: 0.0, profile: upperBeakProfile, scaleX: L.beakHalfW, scaleY: L.beakUpperH },
        { t: 0.32, profile: upperBeakProfile, scaleX: L.beakHalfW * 0.90, scaleY: L.beakUpperH * 0.88 },
        { t: 0.68, profile: upperBeakProfile, scaleX: L.beakHalfW * 0.66, scaleY: L.beakUpperH * 0.62 },
        { t: 0.92, profile: upperBeakProfile, scaleX: L.beakHalfW * 0.36, scaleY: L.beakUpperH * 0.32 },
        { t: 1.0, profile: upperBeakProfile, scaleX: L.beakHalfW * 0.16, scaleY: L.beakUpperH * 0.14 }
    ], { tubularSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const upperBeakMesh = markNamedPart(makeMesh('beak_upper_shell', upperBeakGeo, matKeratin));
    animGroup.add(upperBeakMesh);

    const palateGeo = makeLoftSurface([
        [0, -0.002 * S, 0.002 * S],
        [0, 0.001 * S, L.beakLen * 0.42],
        [0, -0.014 * S, L.beakLen * 0.78]
    ], [
        { t: 0.0, profile: upperBeakProfile, scaleX: L.beakHalfW * 0.78, scaleY: L.beakUpperH * 0.36 },
        { t: 0.5, profile: upperBeakProfile, scaleX: L.beakHalfW * 0.64, scaleY: L.beakUpperH * 0.28 },
        { t: 1.0, profile: upperBeakProfile, scaleX: L.beakHalfW * 0.32, scaleY: L.beakUpperH * 0.14 }
    ], { tubularSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    animGroup.add(makeMesh('beak_upper_palate', palateGeo, matCavity));

    const cereGeo = makeLoftSurface([
        [0, 0.016 * S, -0.022 * S],
        [0, 0.020 * S, 0.008 * S],
        [0, 0.016 * S, 0.036 * S]
    ], [
        { t: 0.0, profile: upperBeakProfile, scaleX: L.beakHalfW * 1.12, scaleY: L.beakUpperH * 0.96 },
        { t: 0.5, profile: upperBeakProfile, scaleX: L.beakHalfW * 1.15, scaleY: L.beakUpperH * 1.04 },
        { t: 1.0, profile: upperBeakProfile, scaleX: L.beakHalfW * 0.96, scaleY: L.beakUpperH * 0.88 }
    ], { tubularSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const cereMesh = markNamedPart(makeMesh('beak_cere_collar', cereGeo, matCere));
    animGroup.add(cereMesh);

    const cereMedallionGeo = makeLatheProfile([
        [0, 0],
        [0.019 * S, 0],
        [0.021 * S, 0.005 * S],
        [0.018 * S, 0.010 * S],
        [0, 0.010 * S]
    ], 16);
    const cereMedallion = markNamedPart(makeMesh('cere_emblem_plate', cereMedallionGeo, matHardware));
    cereMedallion.position.set(0, 0.068 * S, 0.006 * S);
    cereMedallion.rotation.x = 0.16;
    animGroup.add(cereMedallion);
    mountSurfaceDecal('decal_cere_crest', cereMedallion, decalCereMat, [0.030 * S, 0.030 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const nosePadGeo = makeRoundedBox(L.beakHalfW * 1.35, 0.038 * S, 0.022 * S, 0.009 * S, 2, 2.5);
    const nosePad = makeMesh('face_bridge_cushion', nosePadGeo, matLeather);
    nosePad.position.set(0, 0.006 * S, -0.020 * S);
    animGroup.add(nosePad);

    for (const [idx, sgn] of [1, -1].entries()) {
        const side = idx === 0 ? 'l' : 'r';

        const tomiaPts = [
            [sgn * L.beakHalfW * 0.94, -0.008 * S, 0.004 * S],
            [sgn * L.beakHalfW * 0.85, -0.004 * S, L.beakLen * 0.34],
            [sgn * L.beakHalfW * 0.62, -0.010 * S, L.beakLen * 0.68],
            [sgn * L.beakHalfW * 0.24, -0.030 * S, L.beakLen * 0.95]
        ];
        animGroup.add(makeMesh(`beak_tomia_ridge_${side}`, makeTaperedTube(tomiaPts, [0.009 * S, 0.008 * S, 0.007 * S, 0.005 * S], 12, 8), matKeratinTrim));

        const nostrilRimGeo = makeLatheProfile([
            [0, 0],
            [L.rNostril * 1.35, 0],
            [L.rNostril * 1.25, 0.007 * S],
            [L.rNostril * 0.65, 0.009 * S],
            [0, 0.005 * S]
        ], 12, [1.0, 1.0, 1.45]);
        const nostrilRim = makeMesh(`nostril_rim_${side}`, nostrilRimGeo, matKeratinTrim);
        nostrilRim.position.set(sgn * L.beakHalfW * 0.56, 0.028 * S, L.beakLen * 0.36);
        nostrilRim.rotation.set(0.18, sgn * 0.32, -sgn * 1.05);
        animGroup.add(nostrilRim);

        const nostrilHoleGeo = makeLatheProfile([
            [0, 0],
            [L.rNostril * 0.72, 0],
            [L.rNostril * 0.65, 0.006 * S],
            [0, 0.006 * S]
        ], 10, [1.0, 1.0, 1.4]);
        const nostrilHole = makeMesh(`nostril_cavity_${side}`, nostrilHoleGeo, matCavity);
        nostrilHole.position.set(sgn * L.beakHalfW * 0.58, 0.029 * S, L.beakLen * 0.36);
        nostrilHole.rotation.set(0.18, sgn * 0.32, -sgn * 1.05);
        animGroup.add(nostrilHole);

        const cheekFlangeGeo = makeCurvedPatch(0.068 * S, 0.056 * S, 0.014 * S, 0.65, 0.35, { segX: 8, segY: 6, oval: 0.72 });
        const cheekFlange = markNamedPart(makeMesh(`cheek_flange_${side}`, cheekFlangeGeo, matLeather));
        cheekFlange.position.set(sgn * (L.cheekHalfW * 0.96), -0.004 * S, -0.006 * S);
        cheekFlange.rotation.set(0.08, sgn * 1.22, -sgn * 0.12);
        animGroup.add(cheekFlange);

        const hingeCapGeo = makeLatheProfile([
            [0, -0.012 * S],
            [L.rHinge * 1.12, -0.012 * S],
            [L.rHinge * 1.05, 0.006 * S],
            [L.rHinge * 0.72, 0.012 * S],
            [0, 0.012 * S]
        ], 14);
        const hingeCap = makeMesh(`jaw_hinge_cap_${side}`, hingeCapGeo, matHardware);
        hingeCap.position.set(sgn * L.cheekHalfW, L.jawPivotY, L.jawPivotZ);
        hingeCap.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(hingeCap);

        const cheekGem = makeMesh(`cheek_gem_${side}`, makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matGem, false);
        cheekGem.position.set(sgn * (L.cheekHalfW + 0.011 * S), L.jawPivotY, L.jawPivotZ);
        cheekGem.scale.set(0.65, 1.0, 1.0);
        animGroup.add(cheekGem);

        const browRivet = makeMesh(`cere_rivet_${side}`, makeLatheProfile([
            [0, 0],
            [L.rRivet, 0],
            [L.rRivet * 0.85, 0.005 * S],
            [0, 0.006 * S]
        ], 8), matHardware);
        browRivet.position.set(sgn * L.beakHalfW * 0.96, 0.022 * S, 0.004 * S);
        browRivet.rotation.z = -sgn * 1.15;
        animGroup.add(browRivet);
    }

    if (hasCrest) {
        const crestPts = [
            [0, 0.036 * S, L.beakLen * 0.44],
            [0, 0.068 * S, L.beakLen * 0.34],
            [0, 0.094 * S, L.beakLen * 0.18],
            [0, 0.106 * S, L.beakLen * 0.04]
        ];
        const crestGeo = makeTaperedTube(crestPts, [0.022 * S, 0.018 * S, 0.012 * S, 0.005 * S], 14, 10, {
            profile: 'd_trim',
            aspect: 1.35,
            normalHint: [0, 0, -1]
        });
        animGroup.add(markNamedPart(makeMesh('nasal_horn_crest', crestGeo, matKeratinTrim)));

        const crestCollarGeo = makeRoundedBox(0.046 * S, 0.022 * S, 0.056 * S, 0.008 * S, 2, 2.4);
        const crestCollar = makeMesh('nasal_crest_collar', crestCollarGeo, matCere);
        crestCollar.position.set(0, 0.048 * S, L.beakLen * 0.36);
        crestCollar.rotation.x = 0.24;
        animGroup.add(crestCollar);

        for (const [idx, sgn] of [1, -1].entries()) {
            const side = idx === 0 ? 'l' : 'r';
            const browHornPts = [
                [sgn * L.beakHalfW * 0.72, 0.046 * S, 0.002 * S],
                [sgn * L.beakHalfW * 0.95, 0.068 * S, -0.016 * S],
                [sgn * L.beakHalfW * 1.08, 0.082 * S, -0.032 * S]
            ];
            animGroup.add(makeMesh(`brow_horn_stud_${side}`, makeTaperedTube(browHornPts, [0.012 * S, 0.009 * S, 0.004 * S], 10, 8), matKeratin));
        }
    }

    const jawPivot = markNamedPart(mountPivotAtLocal('mask_jaw_pivot', animGroup, [0, L.jawPivotY, L.jawPivotZ], {
        role: 'jaw_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [0, 28] },
        defaultOpenRatio: openAmount
    }));
    const jawOffset = makeOffsetGroup(jawPivot, 'mask_jaw_offset', { rot: [L.openRad, 0, 0] });

    const lowerJawProfile = [
        [-0.96, 0.20],
        [-0.88, -0.38],
        [-0.50, -0.88],
        [0.0, -1.0],
        [0.50, -0.88],
        [0.88, -0.38],
        [0.96, 0.20],
        [0.0, 0.02]
    ];
    const lowerJawGeo = makeLoftSurface([
        [0, 0.004 * S, -0.016 * S],
        [0, -0.003 * S, L.jawLen * 0.34],
        [0, -0.006 * S, L.jawLen * 0.72],
        [0, 0.004 * S, L.jawLen]
    ], [
        { t: 0.0, profile: lowerJawProfile, scaleX: L.jawHalfW * 1.08, scaleY: L.jawLowerH * 1.02 },
        { t: 0.36, profile: lowerJawProfile, scaleX: L.jawHalfW * 0.94, scaleY: L.jawLowerH * 0.92 },
        { t: 0.74, profile: lowerJawProfile, scaleX: L.jawHalfW * 0.68, scaleY: L.jawLowerH * 0.68 },
        { t: 1.0, profile: lowerJawProfile, scaleX: L.jawHalfW * 0.34, scaleY: L.jawLowerH * 0.34 }
    ], { tubularSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    jawOffset.add(markNamedPart(makeMesh('mask_jaw_lower_shell', lowerJawGeo, matKeratin)));

    const jawRimGeo = makeTaperedTube([
        [-L.jawHalfW * 0.88, 0.008 * S, 0.004 * S],
        [-L.jawHalfW * 0.64, 0.005 * S, L.jawLen * 0.65],
        [0, 0.010 * S, L.jawLen * 0.96],
        [L.jawHalfW * 0.64, 0.005 * S, L.jawLen * 0.65],
        [L.jawHalfW * 0.88, 0.008 * S, 0.004 * S]
    ], [0.006 * S, 0.007 * S, 0.008 * S, 0.007 * S, 0.006 * S], 16, 8);
    jawOffset.add(makeMesh('mask_jaw_tomia_rim', jawRimGeo, matKeratinTrim));

    const tongueGeo = makeTaperedTube([
        [0, -0.004 * S, 0.006 * S],
        [0, 0.004 * S, L.jawLen * 0.38],
        [0, 0.001 * S, L.jawLen * 0.72]
    ], [0.020 * S, 0.018 * S, 0.011 * S], 10, 8, { profile: 'ribbon', aspect: 0.55, normalHint: [0, 1, 0] });
    jawOffset.add(markNamedPart(makeMesh('mask_jaw_tongue', tongueGeo, matTongue)));

    const chinPadGeo = makeRoundedBox(L.jawHalfW * 1.12, 0.016 * S, 0.044 * S, 0.006 * S, 2, 2.4);
    const chinPad = makeMesh('mask_jaw_chin_pad', chinPadGeo, matLeather);
    chinPad.position.set(0, -L.jawLowerH * 0.85, 0.016 * S);
    jawOffset.add(chinPad);

    for (const [idx, sgn] of [1, -1].entries()) {
        const side = idx === 0 ? 'l' : 'r';
        const jawLinkGeo = makeTaperedTube([
            [sgn * L.cheekHalfW, 0, 0],
            [sgn * L.jawHalfW * 0.96, -0.006 * S, 0.010 * S]
        ], [0.011 * S, 0.010 * S], 6, 8);
        jawOffset.add(makeMesh(`jaw_hinge_bridge_${side}`, jawLinkGeo, matHardware));
    }

    if (hasLeaf) {
        const stemPts = [
            [L.jawHalfW * 0.44, 0.008 * S, L.jawLen * 0.58],
            [L.jawHalfW * 0.98, 0.014 * S, L.jawLen * 0.76],
            [L.jawHalfW * 1.56, 0.004 * S, L.jawLen * 0.88],
            [L.jawHalfW * 1.98, -0.014 * S, L.jawLen * 0.94]
        ];
        jawOffset.add(markNamedPart(makeMesh('herb_leaf_stem', makeTaperedTube(stemPts, [0.0045 * S, 0.004 * S, 0.0035 * S, 0.0025 * S], 10, 6), matLeaf)));

        const leafSpecs = [
            { pos: [L.jawHalfW * 1.35, 0.014 * S, L.jawLen * 0.86], rot: [0.35 + (rand() - 0.5) * 0.12, 0.42, -0.48], w: 0.036 * S, h: 0.056 * S },
            { pos: [L.jawHalfW * 1.78, -0.004 * S, L.jawLen * 0.95], rot: [0.55 + (rand() - 0.5) * 0.12, 0.65, -0.78], w: 0.032 * S, h: 0.052 * S },
            { pos: [L.jawHalfW * 1.52, -0.010 * S, L.jawLen * 0.72], rot: [-0.28 + (rand() - 0.5) * 0.12, 0.25, -0.95], w: 0.028 * S, h: 0.044 * S }
        ];
        for (const [lIdx, lf] of leafSpecs.entries()) {
            const lfGeo = makeCurvedPatch(lf.w, lf.h, 0.004 * S, 0.45, 0.55, { segX: 6, segY: 6, oval: 0.82 });
            const lfMesh = makeMesh(`herb_sprig_leaf_${lIdx + 1}`, lfGeo, matLeaf);
            lfMesh.position.set(lf.pos[0], lf.pos[1], lf.pos[2]);
            lfMesh.rotation.set(lf.rot[0], lf.rot[1], lf.rot[2]);
            jawOffset.add(lfMesh);
        }
    }

    const templePivots = {};
    for (const [idx, sgn] of [1, -1].entries()) {
        const side = idx === 0 ? 'l' : 'r';
        const tPivot = markNamedPart(mountPivotAtLocal(`temple_${side}_pivot`, animGroup, [sgn * L.cheekHalfW, 0.006 * S, -0.014 * S], {
            role: 'temple_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: side === 'l' ? { y: [0, 90] } : { y: [-90, 0] }
        }));
        templePivots[side] = tPivot;

        const outDx = sgn * Math.max(0.012 * S, L.templeHalfW - L.cheekHalfW);
        const strapPts = [
            [0, 0, 0.004 * S],
            [outDx * 0.65, 0.004 * S, -L.templeLen * 0.28],
            [outDx, 0.005 * S, -L.templeLen * 0.72],
            [outDx * 0.92, -0.018 * S, -L.templeLen],
            [outDx * 0.72, -0.044 * S, -L.templeLen * 1.04]
        ];
        tPivot.add(markNamedPart(makeMesh(`temple_strap_${side}`, makeTaperedTube(strapPts, [0.012 * S, 0.011 * S, 0.010 * S, 0.009 * S, 0.007 * S], 14, 8, {
            profile: 'strap',
            aspect: 1.45,
            normalHint: [0, 1, 0]
        }), matLeather)));

        const pinGeo = makeLatheProfile([
            [0, -0.014 * S],
            [0.007 * S, -0.014 * S],
            [0.007 * S, 0.014 * S],
            [0, 0.014 * S]
        ], 10);
        tPivot.add(makeMesh(`temple_hinge_pin_${side}`, pinGeo, matHardware));

        const buckle = makeMesh(`temple_buckle_${side}`, makeRoundedBox(0.010 * S, 0.024 * S, 0.022 * S, 0.003 * S, 2, 2.4), matHardware);
        buckle.position.set(outDx * 0.86, 0.004 * S, -L.templeLen * 0.45);
        tPivot.add(buckle);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear', hairOcclusion: 'none' });
    addSocket('mouth_fx', jawOffset, [0, 0.006 * S, L.jawLen * 0.75], [0, 0, 0], { accepts: ['vfx_breath', 'prop_small'] });

    addAutoCollider([upperBeakMesh, cereMesh], { name: 'col_beak_upper', type: 'box', parentNode: animGroup, pad: 0.005 * S, layer: 'equipment' });
    addAutoCollider([jawOffset], { name: 'col_beak_jaw', type: 'box', parentNode: jawOffset, pad: 0.004 * S, layer: 'equipment' });
    addAutoCollider([templePivots.l], { name: 'col_temple_l', type: 'box', parentNode: templePivots.l, pad: 0.004 * S, layer: 'equipment' });
    addAutoCollider([templePivots.r], { name: 'col_temple_r', type: 'box', parentNode: templePivots.r, pad: 0.004 * S, layer: 'equipment' });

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