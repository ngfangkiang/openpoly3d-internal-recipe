// Asset: spartan_crest_helmet | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Corinthian Spartan Crest Helmet with articulated T-visor, sculpted horsehair comb, skinned rear plume & laurel wreath.
// Zeroed Rest Pose | Host-Envelope Clearance | 5 Presets | Stylized Vinyl PBR

export const meta = {
    id: 'spartan_crest_helmet',
    name: 'Spartan Crest Helmet',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.36,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'hide_hair'
    },
    affordances: ['equippable_head', 'articulated_visor', 'plume_physics'],
    sceneTags: ['helmet', 'spartan', 'greco_roman', 'wearable', 'armor', 'knight'],
    region: ['greco_roman'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'spartan_bronze',
            options: ['spartan_bronze', 'obsidian_ares', 'olympian_gold']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        crestHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasLaurelWreath: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spartan Bronze',
            values: { colorway: 'spartan_bronze', fitClearance: 1.0, crestHeight: 1.0, openAmount: 0.0, hasLaurelWreath: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Hoplite',
            values: { colorway: 'spartan_bronze', fitClearance: 0.95, crestHeight: 0.75, openAmount: 0.0, hasLaurelWreath: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Olympian Strategos',
            values: { colorway: 'olympian_gold', fitClearance: 1.1, crestHeight: 1.35, openAmount: 0.2, hasLaurelWreath: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Ares Night Visor Up',
            values: { colorway: 'obsidian_ares', fitClearance: 1.05, crestHeight: 1.15, openAmount: 0.8, hasLaurelWreath: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Obsidian Tall Crest',
            values: { colorway: 'obsidian_ares', fitClearance: 1.0, crestHeight: 1.25, openAmount: 0.4, hasLaurelWreath: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['spartan_hoplite_shield', 'spartan_dory_spear', 'spartan_crimson_cape', 'greco_roman_warrior'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeBonePivot, registerJoint,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeHelmetShell, makeHelmetVisor, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spartan_bronze', 'obsidian_ares', 'olympian_gold'], 'spartan_bronze');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const crestHeight = clamp(options.crestHeight, 0.75, 1.35, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasLaurelWreath = options.hasLaurelWreath !== undefined ? Boolean(options.hasLaurelWreath) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, crestHeight, openAmount, hasLaurelWreath, nightMode, scale: S });

    const PALETTES = {
        spartan_bronze: { bronze: '#B9833E', trim: '#D4A24C', iron: '#3A414A', plume: '#B82936', leather: '#5A3A22', glow: '#FF9E2C' },
        obsidian_ares: { bronze: '#383E48', trim: '#C98E3E', iron: '#252A32', plume: '#9E1E2B', leather: '#3B261A', glow: '#FF3B6B' },
        olympian_gold: { bronze: '#D8A94B', trim: '#F0CF7A', iron: '#4B5360', plume: '#2F6FD6', leather: '#6B4428', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.spartan_bronze;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const headHBase = 0.42 * S;
    const clr = evalWearableClearance('helmet', {
        headH: headHBase,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        headH: headHBase,
        headCenterY: -headHBase * 0.48,
        innerRx: (clr.innerRx || 0.21) * S,
        innerRz: (clr.innerRz || 0.22) * S,
        shellExpand: 0.13 * fitClearance,
        crownExpand: 0.15 * fitClearance,
        sideExpand: 0.12 * fitClearance,
        backExpand: 0.14 * fitClearance,
        wallThick: 0.022 * S,
        crownTopY: -headHBase * 0.48 + headHBase * (0.50 + 0.13 * fitClearance) + 0.008 * S,
        crestH: 0.17 * S * crestHeight,
        crestThick: 0.046 * S,
        visorPivotY: -headHBase * 0.48 + headHBase * 0.11,
        visorPivotZ: headHBase * 0.05,
        templeX: (clr.innerRx || 0.21) * S * 1.07 + 0.012 * S,
        browZ: (clr.innerRz || 0.22) * S * 1.08 + 0.018 * S,
        napeZ: -(clr.innerRz || 0.22) * S * 1.12 - 0.015 * S,
        plumeAnchorY: -headHBase * 0.48 + headHBase * (0.50 + 0.13 * fitClearance) + 0.055 * S * crestHeight,
        plumeAnchorZ: -0.205 * S
    });

    const matBronze = makeMat('mat_helm_bronze', 'primary_surface', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_helm_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        microTexture: true, microKind: 'metal'
    });
    const matIron = makeMat('mat_helm_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matPlume = makeMat('mat_helm_plume', 'cloth_accent', {
        color: pal.plume, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_helm_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'leather'
    });
    const matGlow = makeMat('mat_helm_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matMedallion = makeCanvasDecal('mat_spartan_medallion', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#3E2B18';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8BE63';
        ctx.lineWidth = w * 0.07;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF3CC';
        ctx.lineWidth = w * 0.10;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - rad * 0.42, cy + rad * 0.46);
        ctx.lineTo(cx, cy - rad * 0.48);
        ctx.lineTo(cx + rad * 0.42, cy + rad * 0.46);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.26, metalness: 0.50 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spartan_bronze;
        if (matByName.mat_helm_bronze) matByName.mat_helm_bronze.color.set(p.bronze);
        if (matByName.mat_helm_trim) matByName.mat_helm_trim.color.set(p.trim);
        if (matByName.mat_helm_iron) matByName.mat_helm_iron.color.set(p.iron);
        if (matByName.mat_helm_plume) matByName.mat_helm_plume.color.set(p.plume);
        if (matByName.mat_helm_leather) matByName.mat_helm_leather.color.set(p.leather);
        if (matByName.mat_helm_glow) {
            matByName.mat_helm_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_helm_glow, p.glow, 0.20);
            setNightEmissive(matByName.mat_helm_glow, p.glow, 1.45);
        }
    });

    const helmCfg = {
        style: 'combat_helm',
        expand: L.shellExpand,
        crownExpand: L.crownExpand,
        sideExpand: L.sideExpand,
        backExpand: L.backExpand,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 52,
        faceTopElevDeg: 28,
        faceBotElevDeg: -36,
        aperturePower: 2.35,
        chinGuard: false,
        browPeak: 0.018 * S,
        browOverhang: 0.018 * S,
        crownRidge: 0.016 * S,
        cheekDropDeg: 24,
        napeDropDeg: 28,
        napeFlare: 0.032 * S,
        rimBevel: 0.008 * S
    };

    const shellMesh = markNamedPart(makeMesh('helmet_bowl_shell', makeHelmetShell(L.headH, helmCfg), matBronze));
    shellMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(shellMesh);

    const browBand = markNamedPart(makeMesh('helmet_brow_diadem', makeTaperedTube([
        [-L.templeX * 0.96, L.visorPivotY + 0.048 * S, 0.04 * S],
        [-L.templeX * 0.72, L.visorPivotY + 0.072 * S, L.browZ * 0.84],
        [0, L.visorPivotY + 0.088 * S, L.browZ * 1.03],
        [L.templeX * 0.72, L.visorPivotY + 0.072 * S, L.browZ * 0.84],
        [L.templeX * 0.96, L.visorPivotY + 0.048 * S, 0.04 * S]
    ], [0.014 * S, 0.018 * S, 0.022 * S, 0.018 * S, 0.014 * S], 18, 8, { profile: 'd_trim', aspect: 1.25 }), matTrim));
    animGroup.add(browBand);

    const napeTrimBand = markNamedPart(makeMesh('helmet_nape_trim', makeTaperedTube([
        [-L.templeX * 0.88, L.headCenterY - 0.135 * S, -0.05 * S],
        [-L.templeX * 0.62, L.headCenterY - 0.155 * S, L.napeZ * 0.86],
        [0, L.headCenterY - 0.165 * S, L.napeZ * 1.02],
        [L.templeX * 0.62, L.headCenterY - 0.155 * S, L.napeZ * 0.86],
        [L.templeX * 0.88, L.headCenterY - 0.135 * S, -0.05 * S]
    ], [0.012 * S, 0.015 * S, 0.016 * S, 0.015 * S, 0.012 * S], 16, 8, { profile: 'd_trim', aspect: 1.15 }), matTrim));
    animGroup.add(napeTrimBand);

    const innerLinerPad = makeMesh('helmet_inner_nape_liner', makeRoundedBox(0.18 * S, 0.065 * S, 0.032 * S, 0.012 * S, 2, 2.3), matLeather);
    innerLinerPad.position.set(0, L.headCenterY - 0.115 * S, L.napeZ * 0.78);
    animGroup.add(innerLinerPad);

    const browBossGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.045 * S, 0.008 * S], [0.036 * S, 0.018 * S], [0, 0.020 * S]
    ], 16);
    const browBoss = markNamedPart(makeMesh('helmet_forehead_boss', browBossGeo, matTrim));
    browBoss.rotation.x = Math.PI * 0.5;
    browBoss.position.set(0, L.visorPivotY + 0.095 * S, L.browZ * 1.01);
    animGroup.add(browBoss);

    mountSurfaceDecal('helmet_lambda_decal', browBoss, matMedallion, [0.064 * S, 0.064 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: browBoss
    });

    const browGem = makeMesh('helmet_brow_rune_gem', makeRoundedBox(0.026 * S, 0.038 * S, 0.016 * S, 0.006 * S, 2, 2.4), matGlow, false);
    browGem.position.set(0, L.visorPivotY + 0.155 * S, L.browZ * 0.90);
    browGem.rotation.x = -0.38;
    animGroup.add(browGem);

    const pedestalPts = [
        [-0.215 * S, -0.025 * S],
        [0.195 * S, -0.025 * S],
        [0.180 * S, 0.034 * S],
        [0.060 * S, 0.062 * S],
        [-0.085 * S, 0.060 * S],
        [-0.205 * S, 0.032 * S]
    ];
    const crestPedestal = markNamedPart(makeMesh('crest_holder_pedestal', makeBeveledExtrude(pedestalPts, 0.056 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), matTrim));
    crestPedestal.position.set(0, L.crownTopY - 0.005 * S, -0.010 * S);
    animGroup.add(crestPedestal);

    const crestFrontClasp = makeMesh('crest_clasp_front', makeRoundedBox(0.072 * S, 0.044 * S, 0.044 * S, 0.010 * S, 2, 2.4), matIron);
    crestFrontClasp.position.set(0, L.crownTopY + 0.014 * S, 0.165 * S);
    crestFrontClasp.rotation.x = 0.25;
    const crestRearClasp = makeMesh('crest_clasp_rear', makeRoundedBox(0.072 * S, 0.044 * S, 0.046 * S, 0.010 * S, 2, 2.4), matIron);
    crestRearClasp.position.set(0, L.crownTopY + 0.010 * S, -0.195 * S);
    crestRearClasp.rotation.x = -0.28;
    animGroup.add(crestFrontClasp, crestRearClasp);

    const crestArchPts = [
        [-0.225 * S, 0.015 * S],
        [0.185 * S, 0.018 * S],
        [0.245 * S, 0.085 * S * crestHeight],
        [0.175 * S, L.crestH * 0.94],
        [0.030 * S, L.crestH * 1.12],
        [-0.125 * S, L.crestH * 1.04],
        [-0.250 * S, L.crestH * 0.66],
        [-0.275 * S, 0.055 * S * crestHeight]
    ];
    const crestArch = markNamedPart(makeMesh('crest_horsehair_arch', makeBeveledExtrude(crestArchPts, L.crestThick, 0.010 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2 }), matPlume));
    crestArch.position.set(0, L.crownTopY + 0.015 * S, -0.010 * S);
    animGroup.add(crestArch);

    const crestSpineStrip = makeMesh('crest_spine_trim', makeTaperedTube([
        [0, L.crownTopY + 0.042 * S, 0.180 * S],
        [0, L.crownTopY + 0.068 * S, 0.055 * S],
        [0, L.crownTopY + 0.066 * S, -0.085 * S],
        [0, L.crownTopY + 0.036 * S, -0.200 * S]
    ], [0.014 * S, 0.018 * S, 0.018 * S, 0.014 * S], 14, 8, { profile: 'd_trim', aspect: 1.3 }), matBronze);
    animGroup.add(crestSpineStrip);

    const crestPlumePivot = markNamedPart(makeBonePivot('crest_plume_pivot', animGroup, [0, L.plumeAnchorY, L.plumeAnchorZ], {
        role: 'crest_plume', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-18, 28], z: [-22, 22] }
    }));
    const plumeRig = makeSkinnedTube('crest_plume_tail', [
        [0, 0.015 * S, 0.025 * S],
        [0, -0.055 * S, -0.075 * S],
        [0, -0.175 * S, -0.135 * S],
        [0, -0.310 * S, -0.145 * S]
    ], [0.034 * S, 0.030 * S, 0.022 * S, 0.008 * S], matPlume, {
        boneCount: 3, bonePrefix: 'plume', parent: crestPlumePivot, pinRoot: true,
        tubularSeg: 14, radialSeg: 8, profile: 'ribbon', aspect: 1.45, normalHint: [0, 1, 0]
    });
    for (const b of plumeRig.bones) {
        registerJoint(b, { role: 'crest_plume', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 28], z: [-22, 22] } });
    }

    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
        role: 'helmet_visor', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [-openAmount * (75 * Math.PI / 180), 0, 0] });

    const visorGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'tactical_armored',
        visorThick: 0.018 * S,
        keelRidge: 0.015 * S,
        browStep: 0.012 * S,
        noseNotch: 0.014 * S,
        pivotOrigin: [0, L.visorPivotY - L.headCenterY, L.visorPivotZ]
    });
    const visorMesh = markNamedPart(makeMesh('visor_corinthian_faceplate', visorGeo, matBronze));
    visorOffset.add(visorMesh);

    const nasalGuard = markNamedPart(makeMesh('visor_nasal_bar', makeRoundedBox(0.034 * S, 0.135 * S, 0.026 * S, 0.008 * S, 2, 2.4, 0.82), matTrim));
    nasalGuard.position.set(0, -0.055 * S, L.browZ - L.visorPivotZ + 0.004 * S);
    visorOffset.add(nasalGuard);

    const browRidgeBar = makeMesh('visor_brow_ridge', makeRoundedBox(0.215 * S, 0.026 * S, 0.032 * S, 0.008 * S, 2, 2.4), matTrim);
    browRidgeBar.position.set(0, 0.020 * S, L.browZ - L.visorPivotZ - 0.005 * S);
    visorOffset.add(browRidgeBar);

    const scarPatchL = makeMesh('helmet_battle_notch_l', makeRoundedBox(0.036 * S, 0.014 * S, 0.022 * S, 0.004 * S, 2, 2.2), matIron);
    scarPatchL.position.set(0.095 * S, L.visorPivotY + 0.098 * S, L.browZ * 0.84);
    scarPatchL.rotation.set(0.18, 0.48, -0.32);
    animGroup.add(scarPatchL);

    const warCordR = makeMesh('helmet_war_cord_r', makeTaperedTube([
        [-L.templeX * 1.02, L.visorPivotY - 0.015 * S, L.visorPivotZ - 0.012 * S],
        [-L.templeX * 1.05, L.visorPivotY - 0.095 * S, L.visorPivotZ - 0.030 * S],
        [-L.templeX * 0.96, L.visorPivotY - 0.165 * S, L.visorPivotZ - 0.022 * S]
    ], [0.009 * S, 0.010 * S, 0.013 * S], 10, 6), matPlume);
    animGroup.add(warCordR);

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';

        const trunnionBase = markNamedPart(makeMesh(`temple_trunnion_${tag}`, makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.030 * S, 0.014 * S], [0.022 * S, 0.026 * S], [0, 0.026 * S]
        ], 12), matIron));
        trunnionBase.rotation.z = sgn * -Math.PI * 0.5;
        trunnionBase.position.set(sgn * (L.templeX - 0.014 * S), L.visorPivotY, L.visorPivotZ);
        animGroup.add(trunnionBase);

        const hingeKnuckle = makeMesh(`visor_hinge_knuckle_${tag}`, makeRoundedBox(0.026 * S, 0.044 * S, 0.044 * S, 0.009 * S, 2, 2.4), matTrim);
        hingeKnuckle.position.set(sgn * (L.templeX - 0.002 * S), 0, 0);
        visorOffset.add(hingeKnuckle);

        const eyeSlitGlow = makeMesh(`visor_eye_slit_${tag}`, makeRoundedBox(0.062 * S, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.2), matGlow, false);
        eyeSlitGlow.position.set(sgn * 0.056 * S, -0.016 * S, L.browZ - L.visorPivotZ - 0.006 * S);
        eyeSlitGlow.rotation.y = sgn * 0.34;
        visorOffset.add(eyeSlitGlow);

        const cheekFlange = makeMesh(`visor_cheek_trim_${tag}`, makeRoundedBox(0.022 * S, 0.095 * S, 0.068 * S, 0.007 * S, 2, 2.3), matTrim);
        cheekFlange.position.set(sgn * (L.templeX * 0.72), -0.095 * S, L.browZ - L.visorPivotZ - 0.045 * S);
        cheekFlange.rotation.set(0.16, sgn * 0.42, sgn * -0.14);
        visorOffset.add(cheekFlange);

        const napeRivet = makeMesh(`nape_rivet_${tag}`, makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.012 * S, 0.007 * S], [0, 0.012 * S]
        ], 10), matIron);
        napeRivet.rotation.x = -Math.PI * 0.5;
        napeRivet.position.set(sgn * 0.085 * S, L.headCenterY - 0.145 * S, L.napeZ * 0.94);
        animGroup.add(napeRivet);

        const chinTie = makeMesh(`chin_strap_loop_${tag}`, makeRoundedBox(0.020 * S, 0.058 * S, 0.024 * S, 0.006 * S, 2, 2.2), matLeather);
        chinTie.position.set(sgn * (L.templeX * 0.88), L.headCenterY - 0.145 * S, 0.015 * S);
        animGroup.add(chinTie);

        if (hasLaurelWreath) {
            const branch = markNamedPart(makeMesh(`laurel_branch_${tag}`, makeTaperedTube([
                [sgn * 0.048 * S, L.visorPivotY + 0.112 * S, L.browZ * 0.96],
                [sgn * (L.templeX * 0.82), L.visorPivotY + 0.092 * S, L.browZ * 0.56],
                [sgn * (L.templeX * 1.03), L.visorPivotY + 0.062 * S, -0.025 * S],
                [sgn * (L.templeX * 0.86), L.visorPivotY + 0.035 * S, L.napeZ * 0.72]
            ], [0.008 * S, 0.010 * S, 0.010 * S, 0.007 * S], 14, 6), matTrim));
            animGroup.add(branch);

            for (let k = 0; k < 3; k++) {
                const t = (k + 1) / 4;
                const leaf = makeMesh(`laurel_leaf_${tag}_${k + 1}`, makeRoundedBox(0.014 * S, 0.036 * S, 0.024 * S, 0.005 * S, 2, 2.4, 0.65), matTrim);
                leaf.position.set(
                    sgn * (L.templeX * (0.58 + t * 0.44)),
                    L.visorPivotY + (0.118 - t * 0.052) * S,
                    (L.browZ * 0.82) * (1 - t * 1.45)
                );
                leaf.rotation.set(0.32, sgn * (0.45 + t * 0.65), sgn * -0.42);
                animGroup.add(leaf);
            }
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'hide_hair'
    });

    addCollider({
        name: 'col_helmet_shell',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.headCenterY + 0.02 * S, 0],
        radius: Math.max(L.innerRx, L.innerRz) * 1.15,
        layer: 'equipment'
    });
    addCollider({
        name: 'col_helmet_crest',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.crownTopY + L.crestH * 0.52, -0.02 * S],
        halfExtents: [0.042 * S, L.crestH * 0.55, 0.25 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_helmet_visor',
        type: 'box',
        parentNode: visorPivot,
        center: [0, -0.05 * S, (L.browZ - L.visorPivotZ) * 0.72],
        halfExtents: [L.templeX * 0.82, 0.11 * S, 0.08 * S],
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