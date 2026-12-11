// Asset: neck_bandana | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (face_wear / neck cowl bandana with articulated jaw fold & trailing knot tails)

export const meta = {
    id: 'neck_bandana',
    name: 'Outlaw Neck Bandana',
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
    affordances: ['equippable_face', 'articulated_drape', 'cloth_knot_tails'],
    sceneTags: ['wearable', 'face_wear', 'bandana', 'ranger', 'outlaw', 'wild_west'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_outlaw', options: ['crimson_outlaw', 'midnight_shinobi', 'desert_nomad', 'ranger_forest'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        drapeDropRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        hasKnotTails: { type: 'boolean', group: 'structure', default: true },
        hasCollarBrooch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Outlaw Hero',
            values: { colorway: 'crimson_outlaw', fitClearance: 1.0, drapeDropRatio: 1.0, openAmount: 0.0, hasKnotTails: true, hasCollarBrooch: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tucked Neckerchief',
            values: { colorway: 'ranger_forest', fitClearance: 0.9, drapeDropRatio: 0.8, openAmount: 0.0, hasKnotTails: false, hasCollarBrooch: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Nomad Cowl',
            values: { colorway: 'desert_nomad', fitClearance: 1.15, drapeDropRatio: 1.25, openAmount: 0.2, hasKnotTails: true, hasCollarBrooch: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Shinobi Glow',
            values: { colorway: 'midnight_shinobi', fitClearance: 1.0, drapeDropRatio: 1.05, openAmount: 0.5, hasKnotTails: true, hasCollarBrooch: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Lowered Trail Bandana',
            values: { colorway: 'crimson_outlaw', fitClearance: 1.05, drapeDropRatio: 1.15, openAmount: 0.8, hasKnotTails: true, hasCollarBrooch: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cowboy_slouch_hat', 'tactical_half_mask', 'nomad_hood_cowl', 'ranger_leather_quiver'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSubdividedSheet, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_outlaw', 'midnight_shinobi', 'desert_nomad', 'ranger_forest'], 'crimson_outlaw');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const drapeDropRatio = clamp(options.drapeDropRatio, 0.8, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasKnotTails = options.hasKnotTails !== undefined ? Boolean(options.hasKnotTails) : true;
    const hasCollarBrooch = options.hasCollarBrooch !== undefined ? Boolean(options.hasCollarBrooch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, drapeDropRatio, openAmount, hasKnotTails, hasCollarBrooch, nightMode, scale: S });

    const PALETTES = {
        crimson_outlaw: { cloth: '#C93B4B', trim: '#FFF6E5', leather: '#5A3A22', metal: '#D4A24C', core: '#FF9E2C' },
        midnight_shinobi: { cloth: '#2E333B', trim: '#C93B4B', leather: '#3A414A', metal: '#B8C4D0', core: '#00E5FF' },
        desert_nomad: { cloth: '#E2C285', trim: '#2F6FD6', leather: '#6E4726', metal: '#D4A24C', core: '#FF9E2C' },
        ranger_forest: { cloth: '#2E6F40', trim: '#E2C285', leather: '#5A3A22', metal: '#D4A24C', core: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_outlaw;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        fitClearance,
        drapeDropRatio,
        openAmount,
        hasKnotTails,
        hasCollarBrooch,
        templeHalfW: Math.max(0.115, clr.templeHalfW || 0.125) * S,
        templeLen: Math.max(0.145, clr.templeLen || 0.155) * S,
        bridgeZ: (clr.bridgeZ || 0.0) * S,
        rNeckInner: Math.max(0.088, (clr.templeHalfW || 0.12) * 0.78) * S * fitClearance,
        rNeckOuter: Math.max(0.118, (clr.templeHalfW || 0.12) * 1.02) * S * fitClearance,
        cowlTopY: -0.008 * S,
        cowlBotY: -0.115 * S,
        drapeW: 0.235 * S * fitClearance,
        drapeH: 0.185 * S * drapeDropRatio,
        drapeThick: 0.018 * S,
        knotZ: -0.148 * S * fitClearance,
        knotY: -0.052 * S,
        tailLen: 0.195 * S * drapeDropRatio
    });

    const matCloth = makeMat('mat_bandana_cloth', 'primary_surface', {
        color: pal.cloth, roughness: 0.78, metalness: 0.03,
        microKind: 'cloth_fold', normalScale: 0.42, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bandana_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.72, metalness: 0.04,
        microKind: 'cloth', normalScale: 0.30
    });
    const matLeather = makeMat('mat_bandana_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04,
        microKind: 'leather', normalScale: 0.38
    });
    const matMetal = makeMat('mat_bandana_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLiner = makeMat('mat_bandana_liner', 'organic_skin', {
        color: '#23272E', roughness: 0.88, metalness: 0.02,
        microKind: 'cloth'
    });
    const matCore = makeMat('mat_bandana_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.15,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matDecalPaisley = makeCanvasDecal('mat_bandana_paisley_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.fillStyle = pal.trim;
        ctx.lineWidth = 8;

        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.18);
        ctx.lineTo(w * 0.50, h * 0.84);
        ctx.lineTo(w * 0.86, h * 0.18);
        ctx.closePath();
        ctx.stroke();

        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.24);
        ctx.lineTo(w * 0.50, h * 0.74);
        ctx.lineTo(w * 0.78, h * 0.24);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.42, w * 0.11, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.42, w * 0.045, 0, Math.PI * 2);
        ctx.fill();

        for (let i = 0; i < 5; i++) {
            const u = (i + 1) / 6;
            const lx = w * (0.18 + u * 0.30);
            const rx = w * (0.82 - u * 0.30);
            const py = h * (0.22 + u * 0.56);
            ctx.beginPath();
            ctx.arc(lx, py, 5, 0, Math.PI * 2);
            ctx.arc(rx, py, 5, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        width: 256, height: 256, roughness: 0.72, metalness: 0.04,
        emissive: pal.core, emissiveIntensity: nightMode ? 0.55 : 0.0,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.0,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.55
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_outlaw;
        if (matByName.mat_bandana_cloth) matByName.mat_bandana_cloth.color.set(p.cloth);
        if (matByName.mat_bandana_trim) matByName.mat_bandana_trim.color.set(p.trim);
        if (matByName.mat_bandana_leather) matByName.mat_bandana_leather.color.set(p.leather);
        if (matByName.mat_bandana_metal) matByName.mat_bandana_metal.color.set(p.metal);
        if (matByName.mat_bandana_core) {
            matByName.mat_bandana_core.color.set(p.core);
            setDayEmissive(matByName.mat_bandana_core, p.core, 0.22);
            setNightEmissive(matByName.mat_bandana_core, p.core, 1.45);
        }
    });

    // 1. Primary Neck Cowl Ring & Inner Liner (watertight lathe profile around neck)
    const cowlRoot = markNamedPart(makeGroup('cowl_collar_group'));
    cowlRoot.position.set(0, 0, -0.068 * S * fitClearance);
    animGroup.add(cowlRoot);

    const cowlGeo = makeLatheProfile([
        [0, L.cowlBotY],
        [L.rNeckInner * 0.96, L.cowlBotY],
        [L.rNeckOuter * 1.08, L.cowlBotY + 0.012 * S],
        [L.rNeckOuter * 1.14, (L.cowlBotY + L.cowlTopY) * 0.52],
        [L.rNeckOuter * 1.04, L.cowlTopY - 0.010 * S],
        [L.rNeckInner * 0.94, L.cowlTopY],
        [0, L.cowlTopY]
    ], 24, [1.0, 1.0, 1.08], 42);
    const cowlRingMesh = markNamedPart(makeMesh('neck_cowl_ring', cowlGeo, matCloth));
    cowlRoot.add(cowlRingMesh);

    const linerGeo = makeLatheProfile([
        [0, L.cowlBotY + 0.008 * S],
        [L.rNeckInner * 0.90, L.cowlBotY + 0.008 * S],
        [L.rNeckInner * 0.93, L.cowlTopY - 0.006 * S],
        [0, L.cowlTopY - 0.006 * S]
    ], 20, [0.96, 1.0, 1.02], 38);
    const innerLinerMesh = makeMesh('neck_inner_liner', linerGeo, matLiner);
    cowlRoot.add(innerLinerMesh);

    // 2. Sculpted Pleat Ridges wrapping the neck collar (Big-Medium-Small fabric folds)
    const pleatYs = [-0.026 * S, -0.056 * S, -0.086 * S];
    for (const [idx, py] of pleatYs.entries()) {
        const pleatScale = 1.0 + idx * 0.045;
        const rx = L.rNeckOuter * 1.11 * pleatScale;
        const rz = L.rNeckOuter * 1.18 * pleatScale;
        const pts = [];
        const steps = 12;
        for (let i = 0; i <= steps; i++) {
            const ang = -Math.PI * 0.82 + (i / steps) * Math.PI * 1.64;
            const sag = Math.cos(ang * 0.85) * (-0.012 * S * (idx + 1) * 0.45);
            pts.push([Math.sin(ang) * rx, py + sag, Math.cos(ang) * rz]);
        }
        const pleatMesh = makeMesh(
            `cowl_pleat_fold_${idx + 1}`,
            makeTaperedTube(pts, [0.011 * S, 0.017 * S, 0.011 * S], 16, 8, { profile: 'd_trim', aspect: 1.35 }),
            idx === 1 ? matTrim : matCloth
        );
        cowlRoot.add(pleatMesh);
    }

    // 3. Articulated Front Mask / Jaw Fold Assembly (`mask_jaw_pivot`)
    const maskJawPivot = markNamedPart(mountPivotAtLocal('mask_jaw_pivot', animGroup, [0, -0.012 * S, L.bridgeZ + 0.018 * S], {
        role: 'mask_jaw_fold',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [0, 28] },
        defaultOpenRatio: openAmount
    }));
    const maskJawHost = makeOffsetGroup(maskJawPivot, 'mask_jaw_offset', {
        rot: [(openAmount * 26 * Math.PI) / 180, 0, 0],
        pos: [0, -openAmount * 0.014 * S, 0]
    });

    // Nose Bridge Rim & Cheek Seal Pads
    const noseBridgeArch = makeMesh(
        'nose_bridge_arch',
        makeTaperedTube([
            [-0.088 * S * fitClearance, -0.014 * S, -0.036 * S],
            [-0.046 * S * fitClearance, 0.006 * S, -0.004 * S],
            [0, 0.016 * S, 0.010 * S],
            [0.046 * S * fitClearance, 0.006 * S, -0.004 * S],
            [0.088 * S * fitClearance, -0.014 * S, -0.036 * S]
        ], [0.012 * S, 0.016 * S, 0.012 * S], 14, 8, { profile: 'strap', aspect: 1.4 }),
        matTrim
    );
    maskJawHost.add(noseBridgeArch);

    const nosePinchClip = makeMesh(
        'nose_bridge_metal_clip',
        makeRoundedBox(0.052 * S, 0.016 * S, 0.018 * S, 0.005 * S, 2, 2.4),
        matMetal
    );
    nosePinchClip.position.set(0, 0.015 * S, 0.014 * S);
    maskJawHost.add(nosePinchClip);

    for (const [sIdx, sgn] of [-1, 1].entries()) {
        const tag = sIdx === 0 ? 'r' : 'l';
        const cheekPleat = makeMesh(
            `cheek_pleat_wing_${tag}`,
            makeCurvedPatch(0.068 * S, 0.088 * S, 0.015 * S, 0.018 * S, 0.010 * S, { segX: 8, segY: 8, oval: 0.35 }),
            matCloth
        );
        cheekPleat.position.set(sgn * 0.078 * S * fitClearance, -0.042 * S, -0.022 * S);
        cheekPleat.rotation.set(0.12, sgn * 0.58, -sgn * 0.14);
        maskJawHost.add(cheekPleat);

        const cheekRivet = makeMesh(
            `cheek_cinch_rivet_${tag}`,
            makeRoundedBox(0.016 * S, 0.016 * S, 0.014 * S, 0.005 * S, 2, 2.4),
            matMetal
        );
        cheekRivet.position.set(sgn * 0.048 * S, 0.006 * S, 0.004 * S);
        maskJawHost.add(cheekRivet);
    }

    // 4. Triangular Front Bandana Bib (Skinned Drape Chain `bib_drape_pivot -> bib_1..3_bone`)
    const bibDrapePivot = markNamedPart(mountPivotAtLocal('bib_drape_pivot', maskJawHost, [0, -0.018 * S, 0.006 * S], {
        role: 'cloth_chain',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-8, 32], z: [-12, 12] }
    }));

    const bibSheetGeo = makeSubdividedSheet(L.drapeW, L.drapeH, L.drapeThick, {
        segX: 12,
        segY: 14,
        topWidthRatio: 1.0,
        bottomWidthRatio: 0.16,
        curveZ: -0.028 * S,
        wrapCurvX: 1.65,
        pleatAmp: 0.0065 * S,
        pleatCount: 3,
        centered: false
    });
    const bibRig = bindAutoSkinByAxis('bandana_front_bib', bibSheetGeo, matCloth, {
        boneCount: 3,
        bonePrefix: 'bib',
        axis: 'y',
        invert: true,
        pinRoot: true,
        parent: bibDrapePivot
    });
    if (bibRig && bibRig.mesh) {
        markNamedPart(bibRig.mesh);
    }

    // Rigid outer centerpiece shield plate on upper bib for clean paisley decal & border piping
    const bibCrestPlate = markNamedPart(makeMesh(
        'bandana_front_crest_plate',
        makeCurvedPatch(L.drapeW * 0.68, L.drapeH * 0.64, 0.014 * S, 0.022 * S, 0.012 * S, { segX: 10, segY: 10, oval: 0.28 }),
        matCloth
    ));
    bibCrestPlate.position.set(0, -L.drapeH * 0.36, 0.008 * S);
    bibCrestPlate.rotation.x = 0.08;
    bibDrapePivot.add(bibCrestPlate);

    mountSurfaceDecal('bandana_paisley_motif', bibCrestPlate, matDecalPaisley, [L.drapeW * 0.52, L.drapeH * 0.48], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // V-Hem Piping Borders & Weighted Brass Point Aglet at Triangle Tip
    for (const [sIdx, sgn] of [-1, 1].entries()) {
        const tag = sIdx === 0 ? 'r' : 'l';
        const hemPipe = makeMesh(
            `bib_hem_piping_${tag}`,
            makeTaperedTube([
                [sgn * L.drapeW * 0.46, -0.012 * S, -0.016 * S],
                [sgn * L.drapeW * 0.26, -L.drapeH * 0.52, 0.006 * S],
                [0, -L.drapeH * 0.96, -0.008 * S]
            ], [0.009 * S, 0.010 * S, 0.008 * S], 12, 8, { profile: 'd_trim', aspect: 1.25 }),
            matTrim
        );
        bibDrapePivot.add(hemPipe);
    }

    const tipAgletMesh = makeMesh(
        'bib_tip_weight_aglet',
        makeLatheProfile([
            [0, -0.024 * S],
            [0.012 * S, -0.014 * S],
            [0.016 * S, 0.004 * S],
            [0.013 * S, 0.016 * S],
            [0, 0.016 * S]
        ], 12),
        matMetal
    );
    tipAgletMesh.position.set(0, -L.drapeH * 0.96, -0.008 * S);
    bibDrapePivot.add(tipAgletMesh);

    // 5. Foldable Side Ear/Neck Straps (`temple_l_pivot` / `temple_r_pivot` per #5 `face_wear` contract)
    for (const [sIdx, sgn] of [1, -1].entries()) {
        const isLeft = sgn > 0;
        const tag = isLeft ? 'l' : 'r';
        const templePivot = markNamedPart(mountPivotAtLocal(
            `temple_${tag}_pivot`,
            animGroup,
            [sgn * L.templeHalfW * 0.78, -0.016 * S, -0.018 * S],
            {
                role: 'ear_strap_fold',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: isLeft ? { y: [0, 90] } : { y: [-90, 0] }
            }
        ));
        const templeHost = makeOffsetGroup(templePivot, `temple_${tag}_offset`, {
            rot: [0, sgn * openAmount * 0.32, 0],
            pos: [0, 0, 0]
        });

        const strapMesh = makeMesh(
            `side_cinch_strap_${tag}`,
            makeTaperedTube([
                [0, 0, 0.008 * S],
                [sgn * 0.014 * S, -0.012 * S, -L.templeLen * 0.48],
                [-sgn * 0.028 * S, -0.028 * S, -L.templeLen * 0.92]
            ], [0.013 * S, 0.015 * S, 0.012 * S], 12, 8, { profile: 'strap', aspect: 1.5 }),
            matLeather
        );
        templeHost.add(strapMesh);

        const buckleFrame = makeMesh(
            `side_cinch_buckle_${tag}`,
            makeRoundedBox(0.022 * S, 0.032 * S, 0.028 * S, 0.006 * S, 2, 2.4),
            matMetal
        );
        buckleFrame.position.set(sgn * 0.012 * S, -0.010 * S, -L.templeLen * 0.36);
        templeHost.add(buckleFrame);
    }

    // 6. Optional Front Asymmetric Outlaw Woggle / Brooch & Energy Core (`hasCollarBrooch`)
    if (hasCollarBrooch) {
        const broochGroup = markNamedPart(makeGroup('collar_woggle_brooch_group'));
        broochGroup.position.set(0.042 * S * fitClearance, -0.044 * S, 0.032 * S);
        broochGroup.rotation.set(0.10, 0.34, -0.12);
        maskJawHost.add(broochGroup);

        const woggleSlide = makeMesh(
            'woggle_leather_slide',
            makeRoundedBox(0.048 * S, 0.042 * S, 0.026 * S, 0.010 * S, 2, 2.5),
            matLeather
        );
        const bezelRing = makeMesh(
            'woggle_brass_bezel',
            makeRoundedBox(0.038 * S, 0.034 * S, 0.022 * S, 0.008 * S, 2, 2.5),
            matMetal
        );
        bezelRing.position.set(0, 0, 0.008 * S);
        broochGroup.add(woggleSlide, bezelRing);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', broochGroup, [0, 0, 0.018 * S], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const coreGem = makeMesh(
            'woggle_core_gem',
            makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)),
            matCore,
            false
        );
        corePivot.add(coreGem);
    }

    // 7. Rear Knot Assembly & Skinned Swaying Bandana Tails (`hasKnotTails` — back_34 focal interest)
    const knotBaseGroup = markNamedPart(makeGroup('rear_knot_hub_group'));
    knotBaseGroup.position.set(0, L.knotY, L.knotZ);
    animGroup.add(knotBaseGroup);

    const knotCenterBulb = makeMesh(
        'rear_bandana_knot_bulb',
        makeRoundedBox(0.068 * S, 0.056 * S, 0.048 * S, 0.018 * S, 2, 2.55),
        matCloth
    );
    const knotCinchBand = makeMesh(
        'rear_knot_cinch_ring',
        makeRoundedBox(0.036 * S, 0.062 * S, 0.054 * S, 0.012 * S, 2, 2.5),
        matTrim
    );
    const knotStud = makeMesh(
        'rear_knot_brass_stud',
        makeRoundedBox(0.020 * S, 0.020 * S, 0.018 * S, 0.006 * S, 2, 2.4),
        matMetal
    );
    knotStud.position.set(0, 0, -0.026 * S);
    knotBaseGroup.add(knotCenterBulb, knotCinchBand, knotStud);

    if (hasKnotTails) {
        const knotTailPivot = markNamedPart(mountPivotAtLocal('knot_tail_pivot', knotBaseGroup, [0, -0.012 * S, -0.018 * S], {
            role: 'cloth_chain',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-12, 48], y: [-24, 24], z: [-22, 22] }
        }));

        // Asymmetric Hero Left/Right Knot Tails (left longer, right shorter & briskly flared)
        const tailSpecs = [
            {
                tag: 'l',
                pts: [
                    [0.016 * S, 0.006 * S, 0.006 * S],
                    [0.048 * S, -L.tailLen * 0.34, -0.024 * S],
                    [0.076 * S, -L.tailLen * 0.72, -0.042 * S],
                    [0.092 * S, -L.tailLen * 1.05, -0.054 * S]
                ],
                radii: [0.018 * S, 0.026 * S, 0.020 * S, 0.007 * S]
            },
            {
                tag: 'r',
                pts: [
                    [-0.016 * S, 0.004 * S, 0.006 * S],
                    [-0.044 * S, -L.tailLen * 0.28, -0.020 * S],
                    [-0.068 * S, -L.tailLen * 0.58, -0.034 * S],
                    [-0.082 * S, -L.tailLen * 0.82, -0.044 * S]
                ],
                radii: [0.017 * S, 0.024 * S, 0.018 * S, 0.006 * S]
            }
        ];

        for (const tSpec of tailSpecs) {
            const tailRes = makeSkinnedTube(
                `bandana_knot_tail_${tSpec.tag}`,
                tSpec.pts,
                tSpec.radii,
                matCloth,
                {
                    boneCount: 3,
                    bonePrefix: `tail_${tSpec.tag}`,
                    parent: knotTailPivot,
                    pinRoot: true,
                    tubularSeg: 14,
                    radialSeg: 8,
                    profile: 'ribbon',
                    aspect: 1.55,
                    normalHint: [0, 0, 1]
                }
            );
            if (tailRes && tailRes.tipBone) {
                const ferrule = makeMesh(
                    `tail_tip_ferrule_${tSpec.tag}`,
                    makeRoundedBox(0.018 * S, 0.022 * S, 0.014 * S, 0.005 * S, 2, 2.4),
                    matMetal
                );
                ferrule.position.set(0, -0.008 * S, 0);
                tailRes.tipBone.add(ferrule);
            }
        }
    }

    // 8. Hardware Interface Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'face_wear',
        hairOcclusion: 'none'
    });

    addCollider({
        name: 'col_bandana_cowl',
        type: 'box',
        parentNode: animGroup,
        center: [0, -0.062 * S, -0.055 * S * fitClearance],
        halfExtents: [L.rNeckOuter * 1.15, 0.068 * S, L.rNeckOuter * 1.18],
        layer: 'equipment'
    });

    addCollider({
        name: 'col_bandana_bib',
        type: 'box',
        parentNode: maskJawPivot,
        center: [0, -L.drapeH * 0.48, -0.006 * S],
        rot: [(openAmount * 26 * Math.PI) / 180, 0, 0],
        halfExtents: [L.drapeW * 0.46, L.drapeH * 0.48, 0.028 * S],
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
        rigMetrics: {
            neckInnerRadius: Number(L.rNeckInner.toFixed(4)),
            drapeLength: Number(L.drapeH.toFixed(4)),
            tailLength: Number((hasKnotTails ? L.tailLen : 0).toFixed(4))
        }
    });
}