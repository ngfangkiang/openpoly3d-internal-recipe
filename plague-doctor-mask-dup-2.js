// Asset: plague_doctor_mask | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi articulated plague doctor face_wear with lofted crow beak, brass goggles, foldable temple straps, hinged herb-filter hatch & optional alchemist flip-loupe.

export const meta = {
    id: 'plague_doctor_mask',
    name: 'Plague Doctor Mask',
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
    affordances: ['equippable_face', 'foldable_straps', 'openable_filter_vent'],
    sceneTags: ['mask', 'plague_doctor', 'face_wear', 'wearable', 'victorian_gothic', 'steampunk', 'alchemy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_leather', options: ['obsidian_leather', 'ivory_apothecary', 'crimson_inquisitor'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.16, step: 0.04 },
        beakLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasAlchemistLoupe: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Apothecary',
            values: { colorway: 'obsidian_leather', fitClearance: 1.0, beakLength: 1.0, openAmount: 0.0, hasAlchemistLoupe: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Ivory Mask',
            values: { colorway: 'ivory_apothecary', fitClearance: 0.92, beakLength: 0.75, openAmount: 0.6, hasAlchemistLoupe: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Inquisitor Beak',
            values: { colorway: 'crimson_inquisitor', fitClearance: 1.12, beakLength: 1.35, openAmount: 0.2, hasAlchemistLoupe: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Filter Open',
            values: { colorway: 'obsidian_leather', fitClearance: 1.04, beakLength: 1.15, openAmount: 0.8, hasAlchemistLoupe: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sleek Raven Ivory',
            values: { colorway: 'ivory_apothecary', fitClearance: 1.0, beakLength: 1.25, openAmount: 0.0, hasAlchemistLoupe: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['alchemist_apothecary_pack', 'victorian_top_hat', 'brass_lantern_staff', 'gothic_doctor_cape'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, lodSeg, strictLayout,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCurvedPatch, makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_leather', 'ivory_apothecary', 'crimson_inquisitor'], 'obsidian_leather');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.16, 1.0);
    const beakLength = clamp(options.beakLength, 0.75, 1.35, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasAlchemistLoupe = options.hasAlchemistLoupe !== undefined ? Boolean(options.hasAlchemistLoupe) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, beakLength, openAmount, hasAlchemistLoupe, nightMode, scale: S });

    const PALETTES = {
        obsidian_leather: { leather: '#2E3138', trim: '#1F2126', brass: '#D4A24C', steel: '#4A525E', glass: '#7CE3C4', loupe: '#FF9E2C', glow: '#38F2B0', emblem: '#F4D58D' },
        ivory_apothecary: { leather: '#E8DEC8', trim: '#5A3A22', brass: '#C9963E', steel: '#525964', glass: '#8FD3F4', loupe: '#68D8A8', glow: '#00E5FF', emblem: '#5A3A22' },
        crimson_inquisitor: { leather: '#6E232E', trim: '#2A1D22', brass: '#DFAA4E', steel: '#3A414A', glass: '#F4B88F', loupe: '#FF4B6E', glow: '#FF9E2C', emblem: '#FFE2A8' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_leather;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        templeHalfW: (clr.templeHalfW || 0.145) * S,
        templeLen: (clr.templeLen || 0.215) * S,
        bridgeZ: Math.max(0.014 * S, (clr.bridgeZ || 0.018) * S),
        faceW: (clr.templeHalfW || 0.145) * 2.02 * S,
        faceH: 0.155 * S,
        beakLen: 0.245 * S * beakLength,
        beakDropY: 0.088 * S * beakLength,
        eyeX: 0.058 * S * fitClearance,
        eyeY: 0.022 * S,
        eyeZ: 0.028 * S,
        rLens: 0.036 * S,
        rBezel: 0.044 * S,
        templeY: 0.016 * S,
        templeZ: -0.022 * S,
        rVent: 0.018 * S,
        rMedallion: 0.024 * S,
        rRivet: 0.0065 * S
    });

    const sBeakRoot = [
        [0.0, 0.068], [0.046, 0.058], [0.072, 0.026], [0.068, -0.022],
        [0.042, -0.056], [0.0, -0.064], [-0.042, -0.056], [-0.068, -0.022],
        [-0.072, 0.026], [-0.046, 0.058]
    ];
    const sBeakMid = [
        [0.0, 0.054], [0.032, 0.042], [0.048, 0.012], [0.044, -0.024],
        [0.026, -0.044], [0.0, -0.048], [-0.026, -0.044], [-0.044, -0.024],
        [-0.048, 0.012], [-0.032, 0.042]
    ];
    const sBeakTip = [
        [0.0, 0.018], [0.010, 0.012], [0.014, 0.0], [0.010, -0.011],
        [0.005, -0.016], [0.0, -0.018], [-0.005, -0.016], [-0.010, -0.011],
        [-0.014, 0.0], [-0.010, 0.012]
    ];

    const matLeather = makeMat('mat_mask_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_mask_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_steel_accent', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCork = makeMat('mat_cork_stopper', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.88, metalness: 0.02, microKind: 'cork'
    });
    const matLensBacking = makeMat('mat_lens_backing', 'secondary_trim', {
        color: '#19222B', roughness: 0.18, metalness: 0.35
    });
    const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.50, depthWrite: false, side: THREE.FrontSide
    });
    const matLoupeGlass = makeMat('mat_loupe_glass', 'glass_clear', {
        color: pal.loupe, roughness: 0.09, metalness: 0.16,
        transparent: true, opacity: 0.60, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_core_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matEmblemDecal = makeCanvasDecal('mat_emblem_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.emblem;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.28);
        ctx.lineTo(cx, cy + h * 0.28);
        ctx.moveTo(cx - w * 0.20, cy - h * 0.08);
        ctx.lineTo(cx + w * 0.20, cy - h * 0.08);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.18, w * 0.075, 0, Math.PI * 2);
        ctx.fillStyle = pal.emblem;
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.16, cy + h * 0.06);
        ctx.quadraticCurveTo(cx, cy + h * 0.22, cx + w * 0.16, cy + h * 0.06);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_leather;
        if (matByName.mat_mask_leather) matByName.mat_mask_leather.color.set(p.leather);
        if (matByName.mat_mask_trim) matByName.mat_mask_trim.color.set(p.trim);
        if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
        if (matByName.mat_steel_accent) matByName.mat_steel_accent.color.set(p.steel);
        if (matByName.mat_lens_glass) matByName.mat_lens_glass.color.set(p.glass);
        if (matByName.mat_loupe_glass) matByName.mat_loupe_glass.color.set(p.loupe);
        if (matByName.mat_core_glow) {
            matByName.mat_core_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_core_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_core_glow, p.glow, 1.45);
        }
    });

    const maskFaceGroup = markNamedPart(makeGroup('mask_face_group'));
    animGroup.add(maskFaceGroup);

    // 1. Primary Hero Silhouette: Contoured Brow/Cheek Cowl + Lofted Crow Beak
    const browPatch = markNamedPart(makeMesh(
        'mask_brow_cowl',
        makeCurvedPatch(L.faceW * 0.96, L.faceH * 0.88, 0.016 * S, 3.6 / S, 1.2 / S, { segX: lodSeg(14, 8), segY: lodSeg(10, 6), oval: 0.45 }),
        matLeather
    ));
    browPatch.position.set(0, 0.016 * S, L.bridgeZ + 0.008 * S);
    maskFaceGroup.add(browPatch);

    const innerLiner = makeMesh(
        'mask_inner_liner',
        makeCurvedPatch(L.faceW * 0.86, L.faceH * 0.76, 0.010 * S, 3.5 / S, 1.1 / S, { segX: lodSeg(12, 8), segY: lodSeg(8, 6), oval: 0.48 }),
        matTrim
    );
    innerLiner.position.set(0, 0.016 * S, L.bridgeZ - 0.002 * S);
    maskFaceGroup.add(innerLiner);

    const beakPath = [
        [0, 0.004 * S, L.bridgeZ - 0.006 * S],
        [0, -0.006 * S, L.bridgeZ + L.beakLen * 0.28],
        [0, -0.028 * S * beakLength, L.bridgeZ + L.beakLen * 0.62],
        [0, -0.062 * S * beakLength, L.bridgeZ + L.beakLen * 0.88],
        [0, -L.beakDropY, L.bridgeZ + L.beakLen]
    ];
    const beakShell = markNamedPart(makeMesh(
        'mask_beak_shell',
        makeLoftSurface(beakPath, [
            { t: 0.0, profile: sBeakRoot, scale: S * 1.04 },
            { t: 0.30, profile: sBeakMid, scale: S * 0.98 },
            { t: 0.68, profile: sBeakMid, scale: S * 0.66 },
            { t: 0.90, profile: sBeakTip, scale: S * 1.08 },
            { t: 1.0, profile: sBeakTip, scale: S * 0.24 }
        ], { tubularSeg: lodSeg(20, 12), radialSeg: lodSeg(14, 10), normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }),
        matLeather
    ));
    maskFaceGroup.add(beakShell);

    const beakRidgePath = [
        [0, 0.072 * S, L.bridgeZ + 0.004 * S],
        [0, 0.056 * S, L.bridgeZ + L.beakLen * 0.26],
        [0, 0.022 * S, L.bridgeZ + L.beakLen * 0.58],
        [0, -0.026 * S * beakLength, L.bridgeZ + L.beakLen * 0.86],
        [0, -L.beakDropY + 0.008 * S, L.bridgeZ + L.beakLen - 0.002 * S]
    ];
    const beakSeamRidge = markNamedPart(makeMesh(
        'beak_dorsal_seam',
        makeTaperedTube(beakRidgePath, [0.012 * S, 0.011 * S, 0.009 * S, 0.007 * S, 0.004 * S], lodSeg(16, 10), lodSeg(8, 6), { profile: 'd_trim', aspect: 0.85, normalHint: [0, 1, 0] }),
        matTrim
    ));
    maskFaceGroup.add(beakSeamRidge);

    const beakTipCap = makeMesh(
        'beak_brass_tip',
        makeLatheProfile([
            [0, -0.022 * S],
            [0.016 * S, -0.020 * S],
            [0.012 * S, 0.002 * S],
            [0.004 * S, 0.018 * S],
            [0, 0.022 * S]
        ], lodSeg(12, 8)),
        matBrass
    );
    beakTipCap.position.set(0, -L.beakDropY + 0.002 * S, L.bridgeZ + L.beakLen - 0.004 * S);
    beakTipCap.rotation.x = Math.PI * 0.5 + 0.42;
    maskFaceGroup.add(beakTipCap);

    // 2. Forehead Brass Medallion & Apothecary Crest Decal
    const foreheadMedallion = markNamedPart(makeMesh(
        'forehead_brass_medallion',
        makeLatheProfile([
            [0, -0.008 * S],
            [L.rMedallion, -0.008 * S],
            [L.rMedallion, 0.004 * S],
            [L.rMedallion * 0.86, 0.008 * S],
            [0, 0.008 * S]
        ], lodSeg(18, 12)),
        matBrass
    ));
    foreheadMedallion.position.set(0, 0.068 * S, L.bridgeZ + 0.014 * S);
    foreheadMedallion.rotation.x = Math.PI * 0.5 - 0.16;
    maskFaceGroup.add(foreheadMedallion);

    mountSurfaceDecal('forehead_emblem_decal', foreheadMedallion, matEmblemDecal, [L.rMedallion * 1.56, L.rMedallion * 1.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: foreheadMedallion
    });

    const bridgeClasp = makeMesh(
        'nose_bridge_clasp',
        makeRoundedBox(0.036 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.4),
        matBrass
    );
    bridgeClasp.position.set(0, 0.026 * S, L.bridgeZ + 0.036 * S);
    maskFaceGroup.add(bridgeClasp);

    // 3. Secondary Hardware: Twin Flanged Brass Goggles + Domed Glass Lenses + Night Rim Glow
    const bezelGeo = makeLatheProfile([
        [0, -0.016 * S],
        [L.rBezel * 0.96, -0.016 * S],
        [L.rBezel * 1.06, -0.008 * S],
        [L.rBezel * 1.06, 0.012 * S],
        [L.rBezel * 0.94, 0.018 * S],
        [L.rLens * 0.92, 0.018 * S],
        [L.rLens * 0.92, 0.004 * S],
        [0, 0.004 * S]
    ], lodSeg(20, 12));

    const lensDomeGeo = makeLatheProfile([
        [0, 0.004 * S],
        [L.rLens * 0.95, 0.004 * S],
        [L.rLens * 0.85, 0.014 * S],
        [L.rLens * 0.50, 0.022 * S],
        [0, 0.025 * S]
    ], lodSeg(18, 12));

    const backingGeo = makeLatheProfile([
        [0, 0.0],
        [L.rLens * 0.90, 0.0],
        [L.rLens * 0.90, 0.006 * S],
        [0, 0.006 * S]
    ], lodSeg(16, 10));

    const glowRingGeo = new THREE.TorusGeometry(L.rLens * 0.82, 0.0028 * S, 6, lodSeg(18, 12));

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const goggleHost = markNamedPart(makeGroup(`goggle_assembly_${tag}`));
        goggleHost.position.set(sgn * L.eyeX, L.eyeY, L.eyeZ);
        goggleHost.rotation.set(0.08, sgn * 0.26, 0);
        maskFaceGroup.add(goggleHost);

        const bezel = makeMesh(`goggle_bezel_${tag}`, bezelGeo, matBrass);
        bezel.rotation.x = Math.PI * 0.5;
        goggleHost.add(bezel);

        const backing = makeMesh(`goggle_backing_${tag}`, backingGeo, matLensBacking);
        backing.rotation.x = Math.PI * 0.5;
        backing.position.z = 0.004 * S;
        goggleHost.add(backing);

        const glowRing = makeMesh(`goggle_glow_ring_${tag}`, glowRingGeo, matGlow, false);
        glowRing.position.z = 0.011 * S;
        goggleHost.add(glowRing);

        const lens = makeMesh(`goggle_lens_${tag}`, lensDomeGeo, matGlass, false);
        lens.rotation.x = Math.PI * 0.5;
        lens.position.z = 0.006 * S;
        goggleHost.add(lens);

        for (let rIdx = 0; rIdx < 4; rIdx++) {
            const ang = (rIdx * Math.PI * 0.5) + Math.PI * 0.25;
            const rivet = makeMesh(
                `goggle_rivet_${tag}_${rIdx + 1}`,
                makeRoundedBox(L.rRivet * 1.4, L.rRivet * 1.4, L.rRivet * 1.1, L.rRivet * 0.4, 2, 2.4),
                matSteel
            );
            rivet.position.set(Math.cos(ang) * L.rBezel * 0.96, Math.sin(ang) * L.rBezel * 0.96, 0.012 * S);
            goggleHost.add(rivet);
        }

        // Cheek breather vent pod on each side of the beak
        const ventPod = markNamedPart(makeMesh(
            `cheek_breather_vent_${tag}`,
            makeLatheProfile([
                [0, -0.014 * S],
                [L.rVent * 1.15, -0.014 * S],
                [L.rVent * 1.15, 0.006 * S],
                [L.rVent * 0.88, 0.014 * S],
                [0, 0.014 * S]
            ], lodSeg(14, 10)),
            matBrass
        ));
        ventPod.position.set(sgn * 0.046 * S, -0.022 * S, L.bridgeZ + L.beakLen * 0.34);
        ventPod.rotation.set(0.18, sgn * 0.55, -sgn * Math.PI * 0.5);
        maskFaceGroup.add(ventPod);

        const ventCore = makeMesh(
            `cheek_vent_grill_${tag}`,
            makeLatheProfile([
                [0, 0.011 * S],
                [L.rVent * 0.68, 0.011 * S],
                [L.rVent * 0.68, 0.016 * S],
                [0, 0.016 * S]
            ], lodSeg(12, 8)),
            matSteel
        );
        ventPod.add(ventCore);
    }

    // 4. Articulated Herb-Filter Vent Hatch on Beak Underside (Hinged via filter_hatch_pivot)
    const hatchPivot = markNamedPart(mountPivotAtLocal('filter_hatch_pivot', animGroup, [0, -0.056 * S * beakLength, L.bridgeZ + L.beakLen * 0.44], {
        role: 'lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [0, 58] },
        defaultOpenRatio: openAmount
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'filter_hatch_offset', {
        rot: [openAmount * 0.88, 0, 0],
        pos: [0, 0, 0]
    });

    const hatchFrame = markNamedPart(makeMesh(
        'beak_filter_hatch_frame',
        makeRecessedPanel(0.054 * S, 0.020 * S, 0.072 * S, 0.008 * S, 0.008 * S, 0.004 * S, { upAxis: '-y' }),
        matBrass
    ));
    hatchFrame.position.set(0, -0.008 * S, 0.036 * S);
    hatchFrame.rotation.x = 0.24;
    hatchOffset.add(hatchFrame);

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(
            `filter_louver_${i + 1}`,
            makeRoundedBox(0.036 * S, 0.006 * S, 0.010 * S, 0.002 * S, 2, 2.2),
            matSteel
        );
        louver.position.set(0, -0.014 * S - i * 0.004 * S, 0.022 * S + i * 0.016 * S);
        hatchOffset.add(louver);
    }

    // Recessed glowing herb-incense core inside the beak chamber
    const herbChamber = makeMesh(
        'beak_herb_chamber',
        makeRoundedBox(0.040 * S, 0.024 * S, 0.054 * S, 0.008 * S, 2, 2.3),
        matGlow,
        false
    );
    herbChamber.position.set(0, -0.046 * S * beakLength, L.bridgeZ + L.beakLen * 0.54);
    maskFaceGroup.add(herbChamber);

    // 5. Articulated Foldable Temple Straps & Rear Buckles (Zeroed Rest Pose + makeOffsetGroup)
    const foldRad = openAmount * 0.42;
    const templeColNodes = [];
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const templePivot = markNamedPart(mountPivotAtLocal(`temple_${tag}_pivot`, animGroup, [sgn * L.templeHalfW, L.templeY, L.templeZ], {
            role: 'temple_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: idx === 0 ? [0, 90] : [-90, 0] },
            defaultOpenRatio: openAmount
        }));
        const templeOffset = makeOffsetGroup(templePivot, `temple_${tag}_offset`, {
            rot: [0, sgn * foldRad, 0],
            pos: [0, 0, 0]
        });

        const hingeKnuckle = makeMesh(
            `temple_hinge_${tag}`,
            makeRoundedBox(0.020 * S, 0.032 * S, 0.024 * S, 0.006 * S, 2, 2.4),
            matBrass
        );
        templeOffset.add(hingeKnuckle);

        const strapPts = [
            [0, 0, 0.006 * S],
            [sgn * 0.006 * S, 0.004 * S, -L.templeLen * 0.34],
            [sgn * 0.002 * S, 0.002 * S, -L.templeLen * 0.72],
            [-sgn * 0.026 * S, -0.016 * S, -L.templeLen]
        ];
        const strapArm = markNamedPart(makeMesh(
            `temple_strap_${tag}`,
            makeTaperedTube(strapPts, [0.014 * S, 0.013 * S, 0.012 * S, 0.010 * S], lodSeg(14, 8), lodSeg(8, 6), { profile: 'strap', aspect: 0.36, normalHint: [sgn, 0, 0] }),
            matLeather
        ));
        templeOffset.add(strapArm);

        const buckleFrame = makeMesh(
            `temple_buckle_${tag}`,
            makeRecessedPanel(0.014 * S, 0.034 * S, 0.032 * S, 0.005 * S, 0.005 * S, 0.003 * S, { upAxis: idx === 0 ? '+x' : '-x' }),
            matBrass
        );
        buckleFrame.position.set(sgn * 0.006 * S, 0.003 * S, -L.templeLen * 0.52);
        templeOffset.add(buckleFrame);

        const earPad = makeMesh(
            `temple_ear_hook_${tag}`,
            makeRoundedBox(0.014 * S, 0.036 * S, 0.028 * S, 0.005 * S, 2, 2.5),
            matTrim
        );
        earPad.position.set(-sgn * 0.026 * S, -0.018 * S, -L.templeLen + 0.004 * S);
        earPad.rotation.y = sgn * 0.35;
        templeOffset.add(earPad);

        templeColNodes.push({ pivot: templePivot, offset: templeOffset, tag });
    }

    // 6. Asymmetric Hero Accents (Toggleable via hasAlchemistLoupe structure knob)
    if (hasAlchemistLoupe) {
        const loupePivot = markNamedPart(mountPivotAtLocal('frame_flip_pivot', animGroup, [L.eyeX + 0.036 * S, L.eyeY + 0.030 * S, L.eyeZ + 0.022 * S], {
            role: 'flip_loupe',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-95, 0] },
            defaultOpenRatio: openAmount
        }));
        const loupeOffset = makeOffsetGroup(loupePivot, 'frame_flip_offset', {
            rot: [-openAmount * 1.15, 0, 0],
            pos: [0, 0, 0]
        });

        const loupeHinge = makeMesh(
            'loupe_hinge_drum',
            makeLatheProfile([
                [0, -0.010 * S],
                [0.011 * S, -0.010 * S],
                [0.011 * S, 0.010 * S],
                [0, 0.010 * S]
            ], lodSeg(12, 8)),
            matBrass
        );
        loupeHinge.rotation.z = Math.PI * 0.5;
        loupeOffset.add(loupeHinge);

        const loupeArm = makeMesh(
            'loupe_swing_arm',
            makeRoundedBox(0.010 * S, 0.034 * S, 0.010 * S, 0.003 * S, 2, 2.3),
            matBrass
        );
        loupeArm.position.set(-0.012 * S, -0.016 * S, 0.010 * S);
        loupeArm.rotation.z = -0.35;
        loupeOffset.add(loupeArm);

        const rLoupe = 0.026 * S;
        const loupeRing = markNamedPart(makeMesh(
            'loupe_brass_ring',
            makeLatheProfile([
                [0, -0.007 * S],
                [rLoupe * 1.18, -0.007 * S],
                [rLoupe * 1.18, 0.007 * S],
                [rLoupe * 0.90, 0.007 * S],
                [rLoupe * 0.90, -0.002 * S],
                [0, -0.002 * S]
            ], lodSeg(16, 10)),
            matBrass
        ));
        loupeRing.position.set(-0.034 * S, -0.030 * S, 0.016 * S);
        loupeRing.rotation.set(Math.PI * 0.5 + 0.08, 0.24, 0);
        loupeOffset.add(loupeRing);

        const loupeLens = makeMesh(
            'loupe_tinted_lens',
            makeLatheProfile([
                [0, 0.002 * S],
                [rLoupe * 0.88, 0.002 * S],
                [rLoupe * 0.65, 0.009 * S],
                [0, 0.012 * S]
            ], lodSeg(14, 10)),
            matLoupeGlass,
            false
        );
        loupeLens.position.copy(loupeRing.position);
        loupeLens.rotation.copy(loupeRing.rotation);
        loupeOffset.add(loupeLens);

        // Balancing asymmetric herb tonic vial clipped on the right (-X) flank of the beak
        const vialGroup = markNamedPart(makeGroup('alchemist_vial_group'));
        vialGroup.position.set(-0.056 * S, -0.008 * S, L.bridgeZ + L.beakLen * 0.54);
        vialGroup.rotation.set(0.32, -0.36, 0.14);
        maskFaceGroup.add(vialGroup);

        const rVial = 0.012 * S;
        const vialBracket = makeMesh(
            'alchemist_vial_bracket',
            makeRoundedBox(0.028 * S, 0.014 * S, 0.026 * S, 0.004 * S, 2, 2.4),
            matBrass
        );
        vialBracket.position.set(0.008 * S, 0, 0);
        vialGroup.add(vialBracket);

        const vialTonic = makeMesh(
            'alchemist_vial_tonic',
            makeLatheProfile([
                [0, -0.024 * S],
                [rVial * 0.78, -0.024 * S],
                [rVial * 0.78, 0.008 * S],
                [0, 0.008 * S]
            ], lodSeg(12, 8)),
            matGlow,
            false
        );
        vialGroup.add(vialTonic);

        const vialGlass = makeMesh(
            'alchemist_vial_glass',
            makeLatheProfile([
                [0, -0.028 * S],
                [rVial, -0.026 * S],
                [rVial, 0.018 * S],
                [rVial * 0.68, 0.024 * S],
                [rVial * 0.68, 0.030 * S],
                [0, 0.030 * S]
            ], lodSeg(14, 8)),
            matGlass,
            false
        );
        vialGroup.add(vialGlass);

        const vialCork = makeMesh(
            'alchemist_vial_cork',
            makeLatheProfile([
                [0, 0.024 * S],
                [rVial * 0.58, 0.024 * S],
                [rVial * 0.72, 0.038 * S],
                [0, 0.038 * S]
            ], lodSeg(10, 8)),
            matCork
        );
        vialGroup.add(vialCork);
    }

    // 7. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear', hairOcclusion: 'none' });
    addSocket('vfx_status', hatchOffset, [0, -0.024 * S, 0.036 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([maskFaceGroup], { name: 'col_mask_face', type: 'box', layer: 'equipment', pad: 0.008 * S });
    addCollider({
        name: 'col_mask_beak',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, -0.036 * S * beakLength, L.bridgeZ + L.beakLen * 0.54],
        rot: [Math.PI * 0.5 + 0.28, 0, 0],
        radius: 0.052 * S,
        height: L.beakLen * 0.78,
        axis: 'y',
        layer: 'equipment'
    });
    for (const tc of templeColNodes) {
        addAutoCollider([tc.offset], { name: `col_temple_${tc.tag}`, type: 'box', parentNode: tc.pivot, layer: 'equipment', pad: 0.005 * S });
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