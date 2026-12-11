// Asset: bascinet_visor_helm | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (#5) | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Medieval 14th-century houndskull bascinet with articulated visor, optional skinned plume & mail aventail.

export const meta = {
    id: 'bascinet_visor_helm',
    name: 'Bascinet Visor Helm',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.30,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'hide_hair'
    },
    affordances: ['equippable_head', 'flip_visor', 'plume_sway'],
    sceneTags: ['helmet', 'medieval', 'knight', 'paladin', 'bascinet', 'visor', 'wearable'],
    region: ['europe_medieval'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'royal_steel',
            options: ['royal_steel', 'dark_templar', 'gilded_tournament']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.12, step: 0.04 },
        visorOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasPlume: { type: 'boolean', group: 'structure', default: true },
        hasAventail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Bascinet Closed',
            values: { colorway: 'royal_steel', fitClearance: 1.0, visorOpen: 0.0, hasPlume: true, hasAventail: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Field Bascinet Bare',
            values: { colorway: 'dark_templar', fitClearance: 0.92, visorOpen: 0.0, hasPlume: false, hasAventail: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Tournament Helm',
            values: { colorway: 'gilded_tournament', fitClearance: 1.12, visorOpen: 0.25, hasPlume: true, hasAventail: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Templar Night Watch',
            values: { colorway: 'dark_templar', fitClearance: 1.04, visorOpen: 0.75, hasPlume: true, hasAventail: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Raised Visor Parade',
            values: { colorway: 'gilded_tournament', fitClearance: 0.96, visorOpen: 1.0, hasPlume: false, hasAventail: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['paladin_kite_shield', 'knight_plate_pauldrons', 'heraldic_war_cape', 'chivalric_arming_sword'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeLoftSurface,
        makeHelmetShell, makeHelmetVisor, makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_steel', 'dark_templar', 'gilded_tournament'], 'royal_steel');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.12, 1.0);
    const visorOpen = clamp(options.visorOpen, 0.0, 1.0, 0.0);
    const hasPlume = options.hasPlume !== undefined ? Boolean(options.hasPlume) : true;
    const hasAventail = options.hasAventail !== undefined ? Boolean(options.hasAventail) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, visorOpen, hasPlume, hasAventail, nightMode, scale: S });

    const PALETTES = {
        royal_steel: {
            steel: '#B8C4D0',
            trim: '#D4A24C',
            leather: '#5A3A22',
            mail: '#525964',
            plume: '#C93B4B',
            heraldBg: '#2F6FD6',
            slitGlow: '#FF9E2C'
        },
        dark_templar: {
            steel: '#3A414A',
            trim: '#B89B5E',
            leather: '#3B271A',
            mail: '#2E333B',
            plume: '#FFF6E5',
            heraldBg: '#3A414A',
            slitGlow: '#00E5FF'
        },
        gilded_tournament: {
            steel: '#CED6DE',
            trim: '#E0B24C',
            leather: '#6E4726',
            mail: '#666E7A',
            plume: '#2F6FD6',
            heraldBg: '#C93B4B',
            slitGlow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_steel;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags
    });
    const baseHeadH = 0.42 * S;
    const clr = evalWearableClearance('helmet', {
        headH: baseHeadH,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const shellExpand = Math.max(1.10 * fitClearance, ((clr.innerRx || 0.21 * S) / (baseHeadH * 0.46)) * 1.04);
    const crownExpand = 1.24 * fitClearance;
    const sideExpand = shellExpand;
    const backExpand = shellExpand * 1.05;

    const L = strictLayout({
        S,
        headH: baseHeadH,
        headCenterY: -baseHeadH * 0.48,
        shellExpand,
        crownExpand,
        sideExpand,
        backExpand,
        wallThick: 0.014 * S,
        trunnionX: baseHeadH * 0.47 * sideExpand,
        trunnionY: baseHeadH * 0.055,
        trunnionZ: baseHeadH * 0.025,
        visorFrontZ: baseHeadH * 0.44 * shellExpand,
        crownApexY: -baseHeadH * 0.48 + baseHeadH * 0.49 * crownExpand,
        crestMountY: -baseHeadH * 0.48 + baseHeadH * 0.44 * crownExpand,
        crestMountZ: -baseHeadH * 0.18 * backExpand,
        rimBottomY: -baseHeadH * 0.48 - baseHeadH * 0.30,
        rBoss: 0.032 * S,
        rFinial: 0.044 * S,
        rStud: 0.0085 * S,
        rPin: 0.009 * S,
        visorOpenRad: visorOpen * (Math.PI * 76 / 180),
        hasPlume,
        hasAventail
    });

    const sSnout = [
        [0.0, 1.0],
        [0.72, 0.36],
        [0.98, -0.18],
        [0.58, -0.88],
        [0.0, -1.0],
        [-0.58, -0.88],
        [-0.98, -0.18],
        [-0.72, 0.36]
    ];

    const helmCfg = {
        style: 'combat_helm',
        expand: L.shellExpand,
        crownExpand: L.crownExpand,
        sideExpand: L.sideExpand,
        backExpand: L.backExpand,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 54,
        faceTopElevDeg: 26,
        faceBotElevDeg: -38,
        aperturePower: 2.2,
        chinGuard: false,
        crownRidge: 0.034 * S,
        browPeak: 0.018 * S,
        napeFlare: 0.024 * S,
        cheekDropDeg: 18,
        napeDropDeg: 22,
        rimBevel: 0.005 * S
    };

    const matSteel = makeMat('mat_helm_steel', 'primary_surface', {
        color: pal.steel,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microTexture: true,
        microKind: 'metal',
        normalScale: 0.22,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_helm_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        microTexture: true,
        microKind: 'metal',
        normalScale: 0.16
    });
    const matLeather = makeMat('mat_helm_leather', 'secondary_trim', {
        color: pal.leather,
        roughness: 0.74,
        metalness: 0.04,
        microTexture: true,
        microKind: 'leather',
        normalScale: 0.38
    });
    const matMail = makeMat('mat_helm_aventail', 'secondary_trim', {
        color: pal.mail,
        roughness: 0.44,
        metalness: 0.50,
        hdrMetalness: 0.78,
        microTexture: true,
        microKind: 'carbon_weave',
        normalScale: 0.55
    });
    const matPlume = makeMat('mat_helm_plume', 'cloth_accent', {
        color: pal.plume,
        roughness: 0.84,
        metalness: 0.02,
        microTexture: true,
        microKind: 'cloth_fold',
        normalScale: 0.42
    });
    const matSlit = makeMat('mat_helm_visor_slit', 'emissive_core', {
        color: '#181C22',
        roughness: 0.14,
        metalness: 0.12,
        emissive: pal.slitGlow,
        emissiveIntensity: nightMode ? 1.35 : 0.04,
        dayEmissive: pal.slitGlow,
        dayEmissiveIntensity: 0.04,
        nightEmissive: pal.slitGlow,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matHeraldry = makeCanvasDecal('mat_helm_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.heraldBg,
            primaryColor: pal.trim,
            accentColor: '#FFF6E5',
            transparentBg: false
        });
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.36,
        metalness: 0.25
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_steel;
        if (matByName.mat_helm_steel) matByName.mat_helm_steel.color.set(p.steel);
        if (matByName.mat_helm_trim) matByName.mat_helm_trim.color.set(p.trim);
        if (matByName.mat_helm_leather) matByName.mat_helm_leather.color.set(p.leather);
        if (matByName.mat_helm_aventail) matByName.mat_helm_aventail.color.set(p.mail);
        if (matByName.mat_helm_plume) matByName.mat_helm_plume.color.set(p.plume);
        if (matByName.mat_helm_visor_slit) {
            setDayEmissive(matByName.mat_helm_visor_slit, p.slitGlow, 0.04);
            setNightEmissive(matByName.mat_helm_visor_slit, p.slitGlow, 1.35);
        }
    });

    // Primary Skull Shell
    const skullMesh = markNamedPart(makeMesh('helm_skull_shell', makeHelmetShell(L.headH, helmCfg), matSteel));
    skullMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(skullMesh);

    // Ogival Bascinet Crown Finial
    const finialMesh = markNamedPart(makeMesh('helm_crown_finial', makeLatheProfile([
        [0, -0.022 * S],
        [L.rFinial * 1.15, -0.018 * S],
        [L.rFinial * 0.92, 0.008 * S],
        [L.rFinial * 0.52, 0.042 * S],
        [L.rFinial * 0.22, 0.070 * S],
        [0, 0.086 * S]
    ], 14), matSteel));
    finialMesh.position.set(0, L.crownApexY - 0.012 * S, -0.016 * S);
    finialMesh.rotation.x = -0.14;
    animGroup.add(finialMesh);

    // Dorsal Keel Crest Ridge
    const keelPts = [
        [0, L.headCenterY + L.headH * 0.27 * L.crownExpand, L.headH * 0.36 * L.shellExpand],
        [0, L.crownApexY + 0.005 * S, 0.055 * S],
        [0, L.crownApexY + 0.012 * S, -0.025 * S],
        [0, L.headCenterY + L.headH * 0.34 * L.crownExpand, -L.headH * 0.38 * L.backExpand],
        [0, L.headCenterY - L.headH * 0.06, -L.headH * 0.45 * L.backExpand]
    ];
    const dorsalKeel = markNamedPart(makeMesh('helm_dorsal_keel', makeTaperedTube(keelPts, [0.009 * S, 0.015 * S, 0.017 * S, 0.013 * S, 0.008 * S], 16, 8, {
        profile: 'd_trim',
        normalHint: [0, 1, 0]
    }), matTrim));
    animGroup.add(dorsalKeel);

    // Reinforced Brow Fillet & Nape Rim Trim
    const browPts = [];
    for (let i = -3; i <= 3; i++) {
        const ang = (i / 3) * (Math.PI * 0.34);
        browPts.push([
            Math.sin(ang) * L.headH * 0.45 * L.sideExpand,
            L.headCenterY + L.headH * (0.21 + 0.03 * Math.cos(ang * 1.5)) * L.crownExpand,
            Math.cos(ang) * L.headH * 0.44 * L.shellExpand
        ]);
    }
    const browBand = markNamedPart(makeMesh('helm_brow_band', makeTaperedTube(browPts, 0.010 * S, 14, 8, {
        profile: 'd_trim',
        normalHint: [0, 0, 1]
    }), matTrim));
    animGroup.add(browBand);

    const napePts = [];
    for (let i = -3; i <= 3; i++) {
        const ang = Math.PI + (i / 3) * (Math.PI * 0.44);
        napePts.push([
            Math.sin(ang) * L.headH * 0.47 * L.sideExpand,
            L.rimBottomY + 0.012 * S - 0.014 * S * Math.cos((i / 3) * Math.PI * 0.5),
            Math.cos(ang) * L.headH * 0.48 * L.backExpand
        ]);
    }
    const napeTrim = markNamedPart(makeMesh('helm_nape_guard_rib', makeTaperedTube(napePts, 0.011 * S, 14, 8, {
        profile: 'd_trim',
        normalHint: [0, -1, 0]
    }), matTrim));
    animGroup.add(napeTrim);

    // Recessed Padded Leather Inner Liner Ring
    const innerLiner = markNamedPart(makeMesh('helm_inner_liner', makeLatheProfile([
        [0, -0.025 * S],
        [L.headH * 0.36 * L.sideExpand, -0.025 * S],
        [L.headH * 0.41 * L.sideExpand, -0.008 * S],
        [L.headH * 0.40 * L.sideExpand, 0.026 * S],
        [L.headH * 0.34 * L.sideExpand, 0.032 * S],
        [0, 0.032 * S]
    ], 16), matLeather));
    innerLiner.position.set(0, L.rimBottomY + 0.038 * S, -0.010 * S);
    animGroup.add(innerLiner);

    // Twin Temple Trunnion Rosette Bosses (L/R) + Heraldry Medallion on Left (+X) Boss
    let leftBossMesh = null;
    for (const [idx, sgn] of [1, -1].entries()) {
        const side = idx === 0 ? 'l' : 'r';
        const bossGeo = makeLatheProfile([
            [0, -0.018 * S],
            [L.rBoss * 1.05, -0.016 * S],
            [L.rBoss * 1.12, 0.004 * S],
            [L.rBoss * 0.94, 0.018 * S],
            [L.rBoss * 0.86, 0.022 * S],
            [0, 0.022 * S]
        ], 14);
        const bossMesh = markNamedPart(makeMesh(`helm_hinge_boss_${side}`, bossGeo, matTrim));
        bossMesh.position.set(sgn * (L.trunnionX - 0.004 * S), L.headCenterY + L.trunnionY, L.trunnionZ);
        bossMesh.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(bossMesh);
        if (side === 'l') leftBossMesh = bossMesh;
    }

    if (leftBossMesh) {
        const decalDiam = L.rBoss * 1.48;
        mountSurfaceDecal('helm_heraldry_decal', leftBossMesh, matHeraldry, [decalDiam, decalDiam], {
            face: '+x',
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });
    }

    // Articulated Visor Hinge Pivot (Zeroed Rest Pose) + Preview Offset
    const visorPivot = markNamedPart(mountPivotAtLocal(
        'visor_pivot',
        animGroup,
        [0, L.headCenterY + L.trunnionY, L.trunnionZ],
        {
            role: 'visor_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-85, 0] },
            defaultOpenRatio: visorOpen
        }
    ));
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', [-L.visorOpenRad, 0, 0]);

    // Conformal Base Visor Shell
    const visorShell = markNamedPart(makeMesh('visor_shell', makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'tactical_armored',
        visorThick: 0.013 * S,
        domeBulge: 0.032 * S,
        keelRidge: 0.036 * S,
        browStep: 0.014 * S,
        noseNotch: 0.0,
        pivotOrigin: [0, L.trunnionY, L.trunnionZ]
    }), matSteel));
    visorOffset.add(visorShell);

    // Pointed Houndskull Beak Snout
    const snoutY0 = -L.trunnionY - 0.020 * S;
    const snoutZ0 = L.visorFrontZ - L.trunnionZ - 0.032 * S;
    const snoutZTip = L.visorFrontZ - L.trunnionZ + 0.098 * S;
    const snoutGeo = makeLoftSurface([
        [0, snoutY0 + 0.012 * S, snoutZ0],
        [0, snoutY0 + 0.004 * S, snoutZ0 + 0.055 * S],
        [0, snoutY0 - 0.010 * S, snoutZ0 + 0.105 * S],
        [0, snoutY0 - 0.018 * S, snoutZTip]
    ], [
        { t: 0.0, profile: sSnout, scaleX: 0.118 * S, scaleY: 0.096 * S },
        { t: 0.42, profile: sSnout, scaleX: 0.088 * S, scaleY: 0.072 * S },
        { t: 0.80, profile: sSnout, scaleX: 0.044 * S, scaleY: 0.038 * S },
        { t: 1.0, profile: sSnout, scaleX: 0.012 * S, scaleY: 0.011 * S }
    ], {
        tubularSeg: 12,
        radialSeg: 12,
        normalHint: [1, 0, 0],
        binormalHint: [0, 1, 0],
        smoothCapNormals: true
    });
    const houndskullSnout = markNamedPart(makeMesh('visor_houndskull_snout', snoutGeo, matSteel));
    visorOffset.add(houndskullSnout);

    // Centerline Brass Visor Keel Trim
    const visorKeel = markNamedPart(makeMesh('visor_keel_trim', makeTaperedTube([
        [0, snoutY0 + 0.095 * S, snoutZ0 + 0.012 * S],
        [0, snoutY0 + 0.048 * S, snoutZ0 + 0.068 * S],
        [0, snoutY0 - 0.014 * S, snoutZTip + 0.003 * S],
        [0, snoutY0 - 0.088 * S, snoutZ0 + 0.032 * S]
    ], [0.008 * S, 0.010 * S, 0.009 * S, 0.007 * S], 14, 8, {
        profile: 'd_trim',
        normalHint: [0, 0, 1]
    }), matTrim));
    visorOffset.add(visorKeel);

    // Twin Eye-Slit Brow Flanges & Recessed Sight Backing (Localized Night Glint)
    const sightY = -L.trunnionY + 0.042 * S;
    const sightZ = L.visorFrontZ - L.trunnionZ + 0.018 * S;
    const sightSlit = markNamedPart(makeMesh('visor_sight_slit', makeRoundedBox(0.165 * S, 0.016 * S, 0.022 * S, 0.004 * S, 2, 2.2), matSlit, false));
    sightSlit.position.set(0, sightY, sightZ - 0.004 * S);
    visorOffset.add(sightSlit);

    for (const [idx, sgn] of [1, -1].entries()) {
        const side = idx === 0 ? 'l' : 'r';
        const browGuard = markNamedPart(makeMesh(`visor_brow_guard_${side}`, makeRoundedBox(0.084 * S, 0.018 * S, 0.032 * S, 0.005 * S, 2, 2.4), matTrim));
        browGuard.position.set(sgn * 0.050 * S, sightY + 0.014 * S, sightZ + 0.004 * S);
        browGuard.rotation.y = -sgn * 0.24;
        browGuard.rotation.z = -sgn * 0.08;
        visorOffset.add(browGuard);

        // Side Visor Hinge Arm connecting visor cheek to temple trunnion
        const hingeArm = markNamedPart(makeMesh(`visor_hinge_arm_${side}`, makeTaperedTube([
            [sgn * (L.trunnionX - 0.004 * S), 0, 0],
            [sgn * (L.trunnionX - 0.012 * S), -0.010 * S, 0.068 * S],
            [sgn * (L.trunnionX - 0.032 * S), -0.022 * S, 0.125 * S]
        ], [0.013 * S, 0.012 * S, 0.010 * S], 10, 8, {
            profile: 'strap',
            normalHint: [sgn, 0, 0]
        }), matTrim));
        visorOffset.add(hingeArm);
    }

    // Hero Asymmetry: Right-Cheek (-X) Breather Louver Ribs + Lifting Pin vs. Left-Cheek (+X) Lance Deflector
    for (let i = 0; i < 3; i++) {
        const rib = markNamedPart(makeMesh(`visor_breather_rib_${i + 1}`, makeRoundedBox(0.014 * S, 0.011 * S, 0.044 * S, 0.003 * S, 2, 2.2), matTrim));
        rib.position.set(-0.056 * S - i * 0.006 * S, snoutY0 - 0.008 * S - i * 0.016 * S, snoutZ0 + 0.068 * S - i * 0.012 * S);
        rib.rotation.y = 0.42;
        rib.rotation.x = 0.14;
        visorOffset.add(rib);
    }

    const liftPin = markNamedPart(makeMesh('visor_lift_pin_r', makeLatheProfile([
        [0, -0.012 * S],
        [L.rPin * 1.1, -0.010 * S],
        [L.rPin * 0.65, 0.008 * S],
        [L.rPin * 1.35, 0.022 * S],
        [L.rPin * 0.9, 0.032 * S],
        [0, 0.034 * S]
    ], 10), matTrim));
    liftPin.position.set(-0.088 * S, snoutY0 - 0.046 * S, snoutZ0 + 0.036 * S);
    liftPin.rotation.z = Math.PI * 0.46;
    liftPin.rotation.y = -0.35;
    visorOffset.add(liftPin);

    const lanceDeflector = markNamedPart(makeMesh('visor_cheek_plate_l', makeRoundedBox(0.024 * S, 0.066 * S, 0.072 * S, 0.008 * S, 2, 2.4), matSteel));
    lanceDeflector.position.set(0.076 * S, snoutY0 - 0.016 * S, snoutZ0 + 0.044 * S);
    lanceDeflector.rotation.y = -0.44;
    lanceDeflector.rotation.z = 0.12;
    visorOffset.add(lanceDeflector);

    // Optional Skinned Horsehair Crest Plume (Mounted aft of crown so raised visor clears cleanly)
    if (L.hasPlume) {
        const plumeSocketBase = markNamedPart(makeMesh('plume_socket_base', makeLatheProfile([
            [0, -0.024 * S],
            [0.028 * S, -0.020 * S],
            [0.022 * S, 0.018 * S],
            [0.026 * S, 0.036 * S],
            [0.018 * S, 0.044 * S],
            [0, 0.044 * S]
        ], 12), matTrim));
        plumeSocketBase.position.set(0, L.crestMountY - 0.008 * S, L.crestMountZ);
        plumeSocketBase.rotation.x = -0.42;
        animGroup.add(plumeSocketBase);

        const plumeCollar = makeMesh('plume_socket_collar', makeRoundedBox(0.044 * S, 0.020 * S, 0.044 * S, 0.006 * S, 2, 2.4), matLeather);
        plumeCollar.position.set(0, L.crestMountY + 0.018 * S, L.crestMountZ - 0.010 * S);
        plumeCollar.rotation.x = -0.42;
        animGroup.add(plumeCollar);

        const crestPlumePivot = markNamedPart(makeBonePivot('crest_plume_pivot', animGroup, [0, L.crestMountY + 0.022 * S, L.crestMountZ - 0.012 * S], {
            role: 'plume_base',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-28, 35], z: [-25, 25] }
        }));

        const plumePts = [
            [0, -0.008 * S, 0.0],
            [0, 0.068 * S, -0.048 * S],
            [0, 0.095 * S, -0.145 * S],
            [0, 0.025 * S, -0.235 * S],
            [0, -0.115 * S, -0.275 * S]
        ];
        const plumeRadii = [0.018 * S, 0.042 * S, 0.052 * S, 0.038 * S, 0.012 * S];
        makeSkinnedTube('helm_plume_hair', plumePts, plumeRadii, matPlume, {
            boneCount: 3,
            bonePrefix: 'plume',
            parent: crestPlumePivot,
            pinRoot: true,
            profile: 'ribbon',
            aspect: 1.55,
            normalHint: [0, 1, 0],
            tubularSeg: 14,
            radialSeg: 8
        });

        const plumeTuft = makeMesh('plume_inner_tuft', makeTaperedTube([
            [0, 0.0, 0.0],
            [0, 0.088 * S, -0.028 * S],
            [0, 0.122 * S, -0.095 * S]
        ], [0.015 * S, 0.028 * S, 0.009 * S], 10, 8, {
            profile: 'ribbon',
            aspect: 1.3,
            normalHint: [0, 1, 0]
        }), matPlume);
        crestPlumePivot.add(plumeTuft);
    }

    // Optional Medieval Mail Aventail & Vervelles Studs
    if (L.hasAventail) {
        const bandPts = [];
        for (let i = -4; i <= 4; i++) {
            const ang = Math.PI + (i / 4) * (Math.PI * 0.64);
            bandPts.push([
                Math.sin(ang) * L.headH * 0.475 * L.sideExpand,
                L.rimBottomY + 0.010 * S,
                Math.cos(ang) * L.headH * 0.475 * L.backExpand
            ]);
        }
        const leatherBand = markNamedPart(makeMesh('aventail_leather_band', makeTaperedTube(bandPts, 0.014 * S, 18, 8, {
            profile: 'strap',
            normalHint: [0, 1, 0]
        }), matLeather));
        animGroup.add(leatherBand);

        for (let i = 0; i < 7; i++) {
            const frac = (i / 6) * 2 - 1;
            const ang = Math.PI + frac * (Math.PI * 0.58);
            const stud = makeMesh(`vervelle_stud_${i + 1}`, makeLatheProfile([
                [0, -0.008 * S],
                [L.rStud * 1.15, -0.006 * S],
                [L.rStud, 0.008 * S],
                [0, 0.011 * S]
            ], 8), matTrim);
            stud.position.set(
                Math.sin(ang) * L.headH * 0.482 * L.sideExpand,
                L.rimBottomY + 0.010 * S,
                Math.cos(ang) * L.headH * 0.482 * L.backExpand
            );
            stud.rotation.x = Math.cos(ang) * Math.PI * 0.5;
            stud.rotation.z = -Math.sin(ang) * Math.PI * 0.5;
            animGroup.add(stud);
        }

        const rTopMail = L.headH * 0.465 * L.sideExpand;
        const rBotMail = L.headH * 0.61 * L.sideExpand;
        const mailSkirt = markNamedPart(makeMesh('aventail_mail_skirt', makeLatheProfile([
            [rTopMail * 0.88, 0.016 * S],
            [rTopMail, 0.012 * S],
            [rTopMail * 1.07, -0.036 * S],
            [rBotMail * 0.96, -0.092 * S],
            [rBotMail, -0.132 * S],
            [rBotMail * 0.92, -0.138 * S],
            [rTopMail * 0.90, -0.025 * S],
            [rTopMail * 0.88, 0.016 * S]
        ], 20, [1.0, 1.0, 1.04]), matMail));
        mailSkirt.position.set(0, L.rimBottomY + 0.006 * S, -0.012 * S);
        animGroup.add(mailSkirt);

        const hemTrimPts = [];
        for (let i = 0; i <= 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            hemTrimPts.push([
                Math.sin(ang) * rBotMail * 0.99,
                L.rimBottomY - 0.128 * S + Math.sin(ang * 8) * 0.005 * S,
                -0.012 * S + Math.cos(ang) * rBotMail * 1.03
            ]);
        }
        const hemTrim = markNamedPart(makeMesh('aventail_hem_trim', makeTaperedTube(hemTrimPts, 0.0085 * S, 24, 6, {
            closed: true,
            profile: 'd_trim',
            normalHint: [0, -1, 0]
        }), matTrim));
        animGroup.add(hemTrim);
    }

    // Standard Sockets
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'hide_hair'
    });
    addSocket('crest_mount', animGroup, [0, L.crestMountY + 0.02 * S, L.crestMountZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    // Analytical Physics Colliders (1–6 total)
    addCollider({
        name: 'col_helm_skull',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.headCenterY + 0.02 * S, -0.01 * S],
        radius: L.headH * 0.52 * L.shellExpand,
        layer: 'equipment'
    });
    addCollider({
        name: 'col_helm_visor',
        type: 'box',
        parentNode: visorOffset,
        center: [0, snoutY0 + 0.01 * S, snoutZ0 + 0.055 * S],
        halfExtents: [0.14 * S, 0.11 * S, 0.085 * S],
        layer: 'equipment'
    });
    if (L.hasAventail) {
        addCollider({
            name: 'col_helm_aventail',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.rimBottomY - 0.062 * S, -0.012 * S],
            halfExtents: [L.headH * 0.58 * L.sideExpand, 0.072 * S, L.headH * 0.58 * L.backExpand],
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