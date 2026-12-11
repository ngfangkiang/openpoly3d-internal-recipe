// Asset: plague_doctor_mask | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (face_wear) | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Features: Lofted curved raven beak, hinged herb-infuser hatch, flip-up brass loupe, foldable temple straps, optional apothecary vial

export const meta = {
    id: 'plague_doctor_mask',
    name: 'Alchemist Plague Mask',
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
    affordances: ['equippable_face', 'hinged_hatch', 'flip_loupe', 'foldable_temples'],
    sceneTags: ['plague_mask', 'apothecary', 'victorian_gothic', 'face_wear', 'wearable', 'alchemist'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'obsidian_brass',
            options: ['obsidian_brass', 'ivory_crimson', 'verdigris_copper']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.05, min: 0.95, max: 1.25, step: 0.05 },
        beakLengthRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasHerbVial: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Alchemist',
            values: { colorway: 'obsidian_brass', fitClearance: 1.05, beakLengthRatio: 1.0, hasHerbVial: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Ivory Mask',
            values: { colorway: 'ivory_crimson', fitClearance: 0.95, beakLengthRatio: 0.75, hasHerbVial: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Raven Apothecary',
            values: { colorway: 'obsidian_brass', fitClearance: 1.2, beakLengthRatio: 1.35, hasHerbVial: true, openAmount: 0.2, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Plague Watch',
            values: { colorway: 'verdigris_copper', fitClearance: 1.05, beakLengthRatio: 1.1, hasHerbVial: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Masquerade',
            values: { colorway: 'ivory_crimson', fitClearance: 1.1, beakLengthRatio: 1.25, hasHerbVial: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['alchemist_satchel_pack', 'gothic_top_hat', 'apothecary_lantern_staff', 'plague_vial_elixir'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeCurvedPatch, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_brass', 'ivory_crimson', 'verdigris_copper'], 'obsidian_brass');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.25, 1.05);
    const beakLengthRatio = clamp(options.beakLengthRatio, 0.75, 1.35, 1.0);
    const hasHerbVial = options.hasHerbVial !== undefined ? Boolean(options.hasHerbVial) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, beakLengthRatio, hasHerbVial, openAmount, nightMode, scale: S });

    const PALETTES = {
        obsidian_brass: {
            leather: '#352C29',
            suede: '#211A18',
            strap: '#5A3A22',
            brass: '#D4A24C',
            iron: '#3A414A',
            glass: '#8FD3F4',
            glow: '#3BF5A4',
            crestBg: '#27201E'
        },
        ivory_crimson: {
            leather: '#E8DFD1',
            suede: '#4A2128',
            strap: '#7E2835',
            brass: '#C9973E',
            iron: '#453F44',
            glass: '#F2C97D',
            glow: '#FF9E2C',
            crestBg: '#6A1F2B'
        },
        verdigris_copper: {
            leather: '#2D3C3A',
            suede: '#1C2625',
            strap: '#4A3628',
            brass: '#C47B52',
            iron: '#344042',
            glass: '#7FE6D2',
            glow: '#00E5FF',
            crestBg: '#20312F'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_brass;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const L = strictLayout({
        S,
        templeHalfW: (clr.templeHalfW || 0.145) * S,
        templeLen: (clr.templeLen || 0.165) * S,
        bridgeZ: (clr.bridgeZ || 0.018) * S,
        beakLen: 0.235 * S * beakLengthRatio,
        beakDrop: 0.072 * S * beakLengthRatio,
        eyeX: 0.068 * S * Math.min(1.12, fitClearance),
        eyeY: 0.022 * S,
        eyeZ: 0.018 * S,
        rEye: 0.036 * S,
        browW: 0.255 * S * fitClearance,
        browH: 0.078 * S,
        cheekW: 0.105 * S * fitClearance,
        cheekH: 0.118 * S,
        templeZ: -0.028 * S,
        hatchZ: 0.078 * S * beakLengthRatio,
        hatchY: 0.008 * S - 0.008 * S * beakLengthRatio,
        rEmblem: 0.024 * S,
        rVial: 0.018 * S,
        rVent: 0.015 * S,
        rRivet: 0.0055 * S
    });

    const matLeather = makeMat('mat_mask_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matSuede = makeMat('mat_inner_suede', 'secondary_trim', {
        color: pal.suede, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matStrap = makeMat('mat_strap_leather', 'cloth_accent', {
        color: pal.strap, roughness: 0.68, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCork = makeMat('mat_vial_cork', 'wood_natural', {
        color: '#A67B51', roughness: 0.84, metalness: 0.02, microKind: 'cork'
    });
    const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_serum_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.5 : 0.30,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_apothecary_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.fillStyle = pal.crestBg;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx, cy + r * 0.62);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.42, cy - r * 0.22);
        ctx.quadraticCurveTo(cx, cy - r * 0.48, cx + r * 0.42, cy - r * 0.22);
        ctx.stroke();
        ctx.fillStyle = pal.glow;
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.22, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.28, cy + r * 0.18);
        ctx.lineTo(cx, cy + r * 0.44);
        ctx.lineTo(cx + r * 0.28, cy + r * 0.18);
        ctx.stroke();
    }, {
        size: 512, clipCircle: true, roughness: 0.35, metalness: 0.30,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.glow, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_brass;
        if (matByName.mat_mask_leather) matByName.mat_mask_leather.color.set(p.leather);
        if (matByName.mat_inner_suede) matByName.mat_inner_suede.color.set(p.suede);
        if (matByName.mat_strap_leather) matByName.mat_strap_leather.color.set(p.strap);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
        if (matByName.mat_lens_glass) matByName.mat_lens_glass.color.set(p.glass);
        if (matByName.mat_serum_glow) {
            matByName.mat_serum_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_serum_glow, p.glow, 0.30);
            setNightEmissive(matByName.mat_serum_glow, p.glow, 1.5);
        }
    });

    const maskCore = markNamedPart(makeGroup('mask_body_group'));
    animGroup.add(maskCore);

    // 1. Primary Sculpted Raven Beak (Lofted Multi-Station Avian Profile)
    const beakProfile = [
        [0, 1.0], [0.58, 0.62], [0.96, 0.08], [0.82, -0.54],
        [0.34, -0.92], [0, -1.0], [-0.34, -0.92], [-0.82, -0.54],
        [-0.96, 0.08], [-0.58, 0.62]
    ];
    const beakPath = [
        [0, 0.004 * S, -0.008 * S],
        [0, 0.002 * S, L.beakLen * 0.24],
        [0, -L.beakDrop * 0.16, L.beakLen * 0.52],
        [0, -L.beakDrop * 0.52, L.beakLen * 0.80],
        [0, -L.beakDrop, L.beakLen]
    ];
    const beakStations = [
        { t: 0.0, profile: beakProfile, scaleX: 0.064 * S, scaleY: 0.056 * S },
        { t: 0.22, profile: beakProfile, scaleX: 0.050 * S, scaleY: 0.044 * S },
        { t: 0.50, profile: beakProfile, scaleX: 0.036 * S, scaleY: 0.032 * S },
        { t: 0.78, profile: beakProfile, scaleX: 0.022 * S, scaleY: 0.020 * S },
        { t: 1.0, profile: beakProfile, scaleX: 0.008 * S, scaleY: 0.009 * S }
    ];
    const beakShell = markNamedPart(makeMesh('beak_shell', makeLoftSurface(beakPath, beakStations, {
        tubularSeg: lodSeg(20, 12), radialSeg: lodSeg(14, 10),
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    }), matLeather));
    maskCore.add(beakShell);

    // Dorsal leather-and-brass seam ridge along top of beak
    const dorsalPts = [
        [0, 0.052 * S, 0.002 * S],
        [0, 0.042 * S, L.beakLen * 0.24],
        [0, 0.028 * S - L.beakDrop * 0.16, L.beakLen * 0.52],
        [0, 0.016 * S - L.beakDrop * 0.52, L.beakLen * 0.80],
        [0, 0.004 * S - L.beakDrop, L.beakLen * 0.98]
    ];
    maskCore.add(makeMesh('beak_dorsal_seam', makeTaperedTube(dorsalPts, [0.009 * S, 0.008 * S, 0.007 * S, 0.0055 * S, 0.004 * S], lodSeg(16, 10), 8, {
        profile: 'd_trim', normalHint: [0, 1, 0]
    }), matBrass));

    // Ventral beak stitch keel
    const ventralPts = [
        [0, -0.048 * S, 0.004 * S],
        [0, -0.038 * S, L.beakLen * 0.28],
        [0, -0.026 * S - L.beakDrop * 0.22, L.beakLen * 0.58],
        [0, -0.012 * S - L.beakDrop * 0.65, L.beakLen * 0.88]
    ];
    maskCore.add(makeMesh('beak_ventral_seam', makeTaperedTube(ventralPts, [0.007 * S, 0.006 * S, 0.005 * S, 0.0035 * S], lodSeg(14, 8), 8, {
        profile: 'd_trim', normalHint: [0, -1, 0]
    }), matStrap));

    // Brass beak-tip ferrule cap (watertight lathe aligned to beak tip)
    const tipCapGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0.002 * S], [0.013 * S, 0.012 * S],
        [0.008 * S, 0.028 * S], [0.003 * S, 0.038 * S], [0, 0.040 * S]
    ], lodSeg(12, 8));
    const beakTipCap = markNamedPart(makeMesh('beak_tip_cap', tipCapGeo, matBrass));
    beakTipCap.position.set(0, -L.beakDrop * 0.86, L.beakLen * 0.90);
    beakTipCap.rotation.x = Math.PI * 0.5 + 0.44;
    maskCore.add(beakTipCap);

    // 2. Sculpted Forehead Brow, Cheek Cowl, Chin Guard & Inner Suede Liner
    const browPlate = markNamedPart(makeMesh('mask_brow_plate', makeCurvedPatch(L.browW, L.browH, 0.014 * S, 0.048 * S, 0.012 * S, {
        segX: lodSeg(14, 8), segY: 6, oval: 0.35
    }), matLeather));
    browPlate.position.set(0, 0.072 * S, 0.004 * S);
    browPlate.rotation.x = -0.18;
    maskCore.add(browPlate);

    const browTrimBand = makeMesh('mask_brow_trim', makeCurvedPatch(L.browW * 0.96, 0.016 * S, 0.016 * S, 0.046 * S, 0.004 * S, {
        segX: lodSeg(12, 8), segY: 4, oval: 0.15
    }), matBrass);
    browTrimBand.position.set(0, 0.104 * S, 0.002 * S);
    browTrimBand.rotation.x = -0.22;
    maskCore.add(browTrimBand);

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`mask_cheek_${tag}`, makeCurvedPatch(L.cheekW, L.cheekH, 0.014 * S, 0.032 * S, 0.016 * S, {
            segX: 10, segY: 8, oval: 0.45
        }), matLeather));
        cheek.position.set(sgn * (L.templeHalfW * 0.62), -0.004 * S, -0.006 * S);
        cheek.rotation.set(0.08, sgn * 0.48, -sgn * 0.08);
        maskCore.add(cheek);

        const cheekTrim = makeMesh(`mask_cheek_trim_${tag}`, makeTaperedTube([
            [sgn * 0.056 * S, -0.042 * S, 0.018 * S],
            [sgn * (L.templeHalfW * 0.80), -0.052 * S, -0.010 * S],
            [sgn * (L.templeHalfW * 0.96), -0.014 * S, L.templeZ]
        ], [0.007 * S, 0.0065 * S, 0.006 * S], 10, 8, { profile: 'strap' }), matStrap);
        maskCore.add(cheekTrim);
    }

    const chinGuard = markNamedPart(makeMesh('mask_chin_guard', makeCurvedPatch(0.145 * S * fitClearance, 0.068 * S, 0.013 * S, 0.036 * S, 0.018 * S, {
        segX: 10, segY: 6, oval: 0.55
    }), matLeather));
    chinGuard.position.set(0, -0.058 * S, 0.004 * S);
    chinGuard.rotation.x = 0.36;
    maskCore.add(chinGuard);

    // Dark matte inner comfort suede liner (ensures clean back-3/4 craftsmanship)
    const innerLiner = makeMesh('mask_inner_liner', makeCurvedPatch(L.browW * 0.88, 0.145 * S, 0.010 * S, 0.042 * S, 0.014 * S, {
        segX: 10, segY: 8, oval: 0.48
    }), matSuede);
    innerLiner.position.set(0, 0.016 * S, -0.008 * S);
    maskCore.add(innerLiner);

    // Forehead apothecary brass medallion + 512px alchemical crest decal
    const emblemGeo = makeLatheProfile([
        [0, 0], [L.rEmblem, 0], [L.rEmblem * 1.06, 0.005 * S],
        [L.rEmblem * 0.96, 0.011 * S], [0, 0.011 * S]
    ], lodSeg(16, 10));
    const browEmblem = markNamedPart(makeMesh('brow_emblem_plate', emblemGeo, matBrass));
    browEmblem.position.set(0, 0.072 * S, 0.012 * S);
    browEmblem.rotation.x = Math.PI * 0.5 - 0.18;
    maskCore.add(browEmblem);

    mountSurfaceDecal('apothecary_crest_decal', browEmblem, matCrestDecal, [L.rEmblem * 1.78, L.rEmblem * 1.78], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: maskCore
    });

    // 3. Twin Round Brass Goggle Eyepieces + Optical Lenses
    const cupGeo = makeLatheProfile([
        [0, 0], [L.rEye * 1.10, 0], [L.rEye * 1.14, 0.008 * S],
        [L.rEye * 1.04, 0.022 * S], [L.rEye * 1.12, 0.028 * S],
        [L.rEye * 0.92, 0.032 * S], [L.rEye * 0.84, 0.026 * S],
        [L.rEye * 0.84, 0.008 * S], [0, 0.008 * S]
    ], lodSeg(18, 12));
    const lensGeo = makeLatheProfile([
        [0, 0], [L.rEye * 0.88, 0], [L.rEye * 0.86, 0.004 * S],
        [L.rEye * 0.52, 0.011 * S], [0, 0.013 * S]
    ], lodSeg(16, 10));
    const glowRingGeo = makeLatheProfile([
        [L.rEye * 0.68, 0], [L.rEye * 0.82, 0], [L.rEye * 0.82, 0.004 * S],
        [L.rEye * 0.68, 0.004 * S], [L.rEye * 0.68, 0]
    ], lodSeg(16, 10));

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const eyeHolder = makeGroup(`goggle_unit_${tag}`);
        eyeHolder.position.set(sgn * L.eyeX, L.eyeY, L.eyeZ);
        eyeHolder.rotation.set(0.04, sgn * 0.24, 0);
        maskCore.add(eyeHolder);

        const bezel = markNamedPart(makeMesh(`goggle_bezel_${tag}`, cupGeo, matBrass));
        bezel.rotation.x = Math.PI * 0.5;
        eyeHolder.add(bezel);

        const backing = makeMesh(`goggle_backing_${tag}`, makeLatheProfile([
            [0, 0], [L.rEye * 0.84, 0], [L.rEye * 0.84, 0.005 * S], [0, 0.005 * S]
        ], lodSeg(14, 10)), matIron);
        backing.rotation.x = Math.PI * 0.5;
        backing.position.z = 0.010 * S;
        eyeHolder.add(backing);

        const irisRing = makeMesh(`goggle_glow_ring_${tag}`, glowRingGeo, matGlow, false);
        irisRing.rotation.x = Math.PI * 0.5;
        irisRing.position.z = 0.015 * S;
        eyeHolder.add(irisRing);

        const lens = markNamedPart(makeMesh(`goggle_lens_${tag}`, lensGeo, matGlass, false));
        lens.rotation.x = Math.PI * 0.5;
        lens.position.z = 0.024 * S;
        eyeHolder.add(lens);
    }

    // Brass nose-bridge clamp linking left & right goggles
    const bridgeBar = makeMesh('goggle_bridge_bar', makeTaperedTube([
        [-L.eyeX * 0.72, L.eyeY, L.eyeZ + 0.018 * S],
        [0, L.eyeY + 0.006 * S, L.eyeZ + 0.026 * S],
        [L.eyeX * 0.72, L.eyeY, L.eyeZ + 0.018 * S]
    ], [0.007 * S, 0.0085 * S, 0.007 * S], 10, 8), matBrass);
    maskCore.add(bridgeBar);

    // 4. Flip-Up Brass Apothecary Magnifying Loupe Frame (`frame_flip_pivot`)
    const frameFlipPivot = markNamedPart(mountPivotAtLocal('frame_flip_pivot', animGroup, [0, L.eyeY + L.rEye * 0.94, L.eyeZ + 0.024 * S], {
        role: 'visor_flip', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const frameFlipOffset = makeOffsetGroup(frameFlipPivot, 'frame_flip_offset', {
        rot: [-openAmount * (Math.PI * 0.44), 0, 0]
    });

    const flipBar = makeMesh('loupe_hinge_bar', makeRoundedBox(L.eyeX * 1.95, 0.012 * S, 0.012 * S, 0.004 * S, 2, 2.4), matBrass);
    frameFlipOffset.add(flipBar);

    const flipTab = makeMesh('loupe_flip_tab', makeRoundedBox(0.024 * S, 0.016 * S, 0.022 * S, 0.004 * S, 2, 2.4), matIron);
    flipTab.position.set(0, 0.008 * S, 0.012 * S);
    frameFlipOffset.add(flipTab);

    // Left eye: precision magnifying brass loupe with secondary amber lens (asymmetric focal)
    const loupeDropY = -L.rEye * 0.94;
    const loupeArmL = makeMesh('loupe_arm_l', makeRoundedBox(0.010 * S, L.rEye * 0.85, 0.010 * S, 0.003 * S, 2, 2.4), matBrass);
    loupeArmL.position.set(L.eyeX * 0.92, loupeDropY * 0.48, 0.016 * S);
    frameFlipOffset.add(loupeArmL);

    const loupeRingL = makeMesh('loupe_ring_l', makeLatheProfile([
        [L.rEye * 0.56, 0], [L.rEye * 0.78, 0], [L.rEye * 0.80, 0.010 * S],
        [L.rEye * 0.58, 0.010 * S], [L.rEye * 0.56, 0]
    ], lodSeg(16, 10)), matBrass);
    loupeRingL.position.set(L.eyeX * 0.96, loupeDropY, 0.016 * S);
    loupeRingL.rotation.set(Math.PI * 0.5, 0, -0.22);
    frameFlipOffset.add(loupeRingL);

    const loupeGlassL = makeMesh('loupe_glass_l', makeLatheProfile([
        [0, 0], [L.rEye * 0.58, 0], [L.rEye * 0.56, 0.004 * S], [0, 0.009 * S]
    ], lodSeg(14, 8)), matGlass, false);
    loupeGlassL.position.set(L.eyeX * 0.96, loupeDropY, 0.020 * S);
    loupeGlassL.rotation.set(Math.PI * 0.5, 0, -0.22);
    frameFlipOffset.add(loupeGlassL);

    // Right eye: brass calibration reticle hood (complements left loupe)
    const loupeArmR = makeMesh('loupe_arm_r', makeRoundedBox(0.010 * S, L.rEye * 0.65, 0.010 * S, 0.003 * S, 2, 2.4), matBrass);
    loupeArmR.position.set(-L.eyeX * 0.92, loupeDropY * 0.36, 0.014 * S);
    frameFlipOffset.add(loupeArmR);

    const browShadeR = makeMesh('loupe_shade_r', makeCurvedPatch(L.rEye * 1.4, 0.018 * S, 0.006 * S, 0.018 * S, 0.004 * S, {
        segX: 8, segY: 4, oval: 0.25
    }), matIron);
    browShadeR.position.set(-L.eyeX * 0.96, loupeDropY * 0.62, 0.022 * S);
    browShadeR.rotation.set(0.35, -0.22, 0);
    frameFlipOffset.add(browShadeR);

    // 5. Hinged Brass Herb-Infuser Chamber & Hatch (`lid_pivot` on dorsal beak)
    const herbCradle = makeMesh('beak_herb_cradle', makeRecessedPanel(0.044 * S, 0.016 * S, 0.056 * S, 0.006 * S, 0.010 * S, 0.003 * S, {
        upAxis: '+y'
    }), matIron);
    herbCradle.position.set(0, L.hatchY + 0.016 * S, L.hatchZ + 0.026 * S);
    herbCradle.rotation.x = 0.28;
    maskCore.add(herbCradle);

    const incenseCore = makeMesh('herb_incense_core', makeRoundedBox(0.026 * S, 0.010 * S, 0.036 * S, 0.004 * S, 2, 2.4), matGlow, false);
    incenseCore.position.set(0, L.hatchY + 0.019 * S, L.hatchZ + 0.026 * S);
    incenseCore.rotation.x = 0.28;
    maskCore.add(incenseCore);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hatchY + 0.030 * S, L.hatchZ], {
        role: 'herb_hatch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
        rot: [-openAmount * (Math.PI * 0.38), 0, 0]
    });

    const hatchKnuckle = makeMesh('herb_hatch_knuckle', makeRoundedBox(0.038 * S, 0.010 * S, 0.010 * S, 0.003 * S, 2, 2.4), matBrass);
    lidOffset.add(hatchKnuckle);

    const hatchPlate = markNamedPart(makeMesh('herb_hatch_lid', makeRoundedBox(0.048 * S, 0.009 * S, 0.060 * S, 0.004 * S, 2, 2.4), matBrass));
    hatchPlate.position.set(0, -0.007 * S, 0.028 * S);
    hatchPlate.rotation.x = 0.28;
    lidOffset.add(hatchPlate);

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`herb_hatch_louver_${i + 1}`, makeRoundedBox(0.032 * S, 0.004 * S, 0.006 * S, 0.0015 * S, 2, 2.2), matIron);
        louver.position.set(0, -0.001 * S - i * 0.004 * S, 0.015 * S + i * 0.014 * S);
        louver.rotation.x = 0.28;
        lidOffset.add(louver);
    }

    // 6. Foldable Temple Harness Arms & Rear Buckles (`temple_l_pivot` / `temple_r_pivot`)
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const tPivot = markNamedPart(mountPivotAtLocal(`temple_${tag}_pivot`, animGroup, [sgn * L.templeHalfW, L.eyeY, L.templeZ], {
            role: `temple_arm_${tag}`, kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: idx === 0 ? [0, 90] : [-90, 0] }
        }));

        const knuckle = makeMesh(`temple_hinge_${tag}`, makeRoundedBox(0.016 * S, 0.028 * S, 0.018 * S, 0.005 * S, 2, 2.4), matBrass);
        tPivot.add(knuckle);

        const strapPts = [
            [0, 0, 0],
            [sgn * 0.004 * S, 0.002 * S, -L.templeLen * 0.35],
            [sgn * 0.002 * S, -0.004 * S, -L.templeLen * 0.72],
            [-sgn * 0.026 * S, -0.012 * S, -L.templeLen]
        ];
        tPivot.add(makeMesh(`temple_strap_${tag}`, makeTaperedTube(strapPts, [0.012 * S, 0.012 * S, 0.011 * S, 0.010 * S], 12, 8, {
            profile: 'strap', aspect: 0.36
        }), matStrap));

        const buckle = makeMesh(`temple_buckle_${tag}`, makeRoundedBox(0.010 * S, 0.030 * S, 0.022 * S, 0.003 * S, 2, 2.4), matBrass);
        buckle.position.set(sgn * 0.003 * S, 0.001 * S, -L.templeLen * 0.42);
        tPivot.add(buckle);

        const earLoop = makeMesh(`temple_ear_hook_${tag}`, makeRoundedBox(0.010 * S, 0.024 * S, 0.018 * S, 0.004 * S, 2, 2.4), matIron);
        earLoop.position.set(-sgn * 0.018 * S, -0.010 * S, -L.templeLen * 0.94);
        earLoop.rotation.y = sgn * 0.38;
        tPivot.add(earLoop);
    }

    // 7. Twin Side Breather Ports on Beak Flanks
    const ventGeo = makeLatheProfile([
        [0, 0], [L.rVent, 0], [L.rVent * 1.08, 0.005 * S],
        [L.rVent * 0.88, 0.011 * S], [0, 0.011 * S]
    ], lodSeg(12, 8));
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const vent = makeMesh(`beak_vent_port_${tag}`, ventGeo, matBrass);
        vent.position.set(sgn * 0.042 * S, -0.010 * S, L.beakLen * 0.36);
        vent.rotation.z = -sgn * Math.PI * 0.5;
        vent.rotation.y = sgn * 0.24;
        maskCore.add(vent);

        const ventCore = makeMesh(`beak_vent_grille_${tag}`, makeLatheProfile([
            [0, 0], [L.rVent * 0.65, 0], [L.rVent * 0.65, 0.005 * S], [0, 0.005 * S]
        ], 10), matIron);
        ventCore.position.set(sgn * 0.048 * S, -0.010 * S, L.beakLen * 0.36);
        ventCore.rotation.z = -sgn * Math.PI * 0.5;
        ventCore.rotation.y = sgn * 0.24;
        maskCore.add(ventCore);
    }

    // 8. Tertiary Brow & Cheek Brass Rivets (Chunky 1.5x Vinyl Hardware)
    const rivetGeo = makeLatheProfile([
        [0, 0], [L.rRivet, 0], [L.rRivet * 0.9, 0.003 * S], [0, 0.005 * S]
    ], 8);
    const rivetCoords = [
        [0.085 * S, 0.076 * S, 0.006 * S], [-0.085 * S, 0.076 * S, 0.006 * S],
        [0.045 * S, 0.082 * S, 0.014 * S], [-0.045 * S, 0.082 * S, 0.014 * S],
        [0.082 * S, -0.036 * S, 0.010 * S], [-0.082 * S, -0.036 * S, 0.010 * S]
    ];
    for (let i = 0; i < rivetCoords.length; i++) {
        const [rx, ry, rz] = rivetCoords[i];
        const rv = makeMesh(`mask_rivet_${i + 1}`, rivetGeo, matBrass);
        rv.position.set(rx, ry, rz);
        rv.rotation.x = Math.PI * 0.5;
        maskCore.add(rv);
    }

    // 9. Structure Knob: Asymmetric Right-Side Apothecary Herb Vial + Breather Tube
    if (hasHerbVial) {
        const vialGroup = markNamedPart(makeGroup('apothecary_vial_assembly'));
        vialGroup.position.set(-0.078 * S, -0.022 * S, L.beakLen * 0.26);
        vialGroup.rotation.set(0.28, -0.22, -0.18);
        maskCore.add(vialGroup);

        const vialGlass = makeMesh('herb_vial_glass', makeLatheProfile([
            [0, 0], [L.rVial * 0.85, 0.003 * S], [L.rVial, 0.014 * S],
            [L.rVial, 0.056 * S], [L.rVial * 0.56, 0.068 * S],
            [L.rVial * 0.64, 0.078 * S], [0, 0.078 * S]
        ], lodSeg(14, 10)), matGlass, false);
        vialGroup.add(vialGlass);

        const vialLiquid = makeMesh('herb_vial_liquid', makeLatheProfile([
            [0, 0.006 * S], [L.rVial * 0.78, 0.008 * S], [L.rVial * 0.82, 0.044 * S], [0, 0.044 * S]
        ], lodSeg(12, 8)), matGlow, false);
        vialGroup.add(vialLiquid);

        const vialCork = makeMesh('herb_vial_cork', makeLatheProfile([
            [0, 0.068 * S], [L.rVial * 0.46, 0.068 * S], [L.rVial * 0.54, 0.088 * S], [0, 0.090 * S]
        ], 10), matCork);
        vialGroup.add(vialCork);

        for (const [bIdx, by] of [0.016 * S, 0.048 * S].entries()) {
            const band = makeMesh(`vial_cradle_band_${bIdx + 1}`, makeLatheProfile([
                [L.rVial * 0.96, by], [L.rVial * 1.18, by],
                [L.rVial * 1.18, by + 0.008 * S], [L.rVial * 0.96, by + 0.008 * S], [L.rVial * 0.96, by]
            ], 12), matBrass);
            vialGroup.add(band);
        }

        const bracket = makeMesh('vial_mount_bracket', makeRoundedBox(0.024 * S, 0.044 * S, 0.014 * S, 0.004 * S, 2, 2.4), matBrass);
        bracket.position.set(L.rVial * 1.15, 0.034 * S, 0);
        vialGroup.add(bracket);

        const tubePts = [
            [-0.078 * S, 0.046 * S, L.beakLen * 0.34],
            [-0.082 * S, 0.034 * S, L.beakLen * 0.44],
            [-0.046 * S, -0.008 * S, L.beakLen * 0.36]
        ];
        maskCore.add(makeMesh('vial_breather_tube', makeTaperedTube(tubePts, [0.0045 * S, 0.0045 * S, 0.005 * S], 12, 8), matBrass));
    }

    // Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear', hairOcclusion: 'none' });
    addSocket('vfx_vent', animGroup, [0, -L.beakDrop, L.beakLen], [0.35, 0, 0], { accepts: ['vfx_breath', 'vfx_status'] });

    addCollider({
        name: 'col_mask_face', type: 'box', parentNode: animGroup,
        center: [0, 0.018 * S, -0.035 * S],
        halfExtents: [L.templeHalfW + 0.015 * S, 0.095 * S, 0.095 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_mask_beak', type: 'box', parentNode: animGroup,
        center: [0, -L.beakDrop * 0.42, L.beakLen * 0.52],
        rot: [0.28, 0, 0],
        halfExtents: [0.068 * S, 0.058 * S, L.beakLen * 0.54],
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