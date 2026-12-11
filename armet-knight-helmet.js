// Asset: armet_knight_helmet | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Iconic late-15th-century hinged-visor Armet helmet with rear rondel, sagittal comb, gorget lames & skinned horsehair plume.

export const meta = {
    id: 'armet_knight_helmet',
    name: 'Armet Knight Helmet',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.34,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'hide_hair'
    },
    affordances: ['equippable_head', 'hinged_visor', 'plumed_crest'],
    sceneTags: ['helmet', 'knight', 'armet', 'medieval', 'paladin', 'wearable', 'armor'],
    region: ['europe'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'royal_steel',
            options: ['royal_steel', 'obsidian_templar', 'gilded_tournament']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasPlume: { type: 'boolean', group: 'structure', default: true },
        hasGorget: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Steel Closed',
            values: { colorway: 'royal_steel', fitClearance: 1.0, openAmount: 0.0, hasPlume: true, hasGorget: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Field Compact',
            values: { colorway: 'royal_steel', fitClearance: 0.95, openAmount: 0.0, hasPlume: false, hasGorget: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Tournament',
            values: { colorway: 'gilded_tournament', fitClearance: 1.1, openAmount: 0.25, hasPlume: true, hasGorget: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Obsidian Vigil',
            values: { colorway: 'obsidian_templar', fitClearance: 1.05, openAmount: 0.5, hasPlume: true, hasGorget: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Raised Visor',
            values: { colorway: 'gilded_tournament', fitClearance: 1.0, openAmount: 0.75, hasPlume: false, hasGorget: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['knight_kite_shield', 'paladin_plate_pauldrons', 'medieval_longsword', 'heraldic_war_cape'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeBonePivot, makeStrutBetween,
        makeHelmetShell, makeHelmetVisor, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeBeveledExtrude, makeFeatherGeo, makeFaceted, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_steel', 'obsidian_templar', 'gilded_tournament'], 'royal_steel');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasPlume = options.hasPlume !== undefined ? Boolean(options.hasPlume) : true;
    const hasGorget = options.hasGorget !== undefined ? Boolean(options.hasGorget) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasPlume, hasGorget, nightMode, scale: S });

    const PALETTES = {
        royal_steel: {
            steel: '#B8C4D0',
            brass: '#D4A24C',
            dark: '#3A414A',
            leather: '#5A3A22',
            plume: '#C93B4B',
            glow: '#FF9E2C'
        },
        obsidian_templar: {
            steel: '#3E4552',
            brass: '#C49A45',
            dark: '#232830',
            leather: '#3B281B',
            plume: '#2F6FD6',
            glow: '#00E5FF'
        },
        gilded_tournament: {
            steel: '#D5DCE4',
            brass: '#E2B454',
            dark: '#464E59',
            leather: '#6B4226',
            plume: '#FFF6E5',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_steel;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'paladin_knight'
    });
    const clr = evalWearableClearance('helmet', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        hairVolume: 1.0
    });

    const headH = 0.42 * S;
    const shellExpand = Math.max(1.16 * fitClearance, ((clr.innerRx || 0.20) / 0.182) * 1.06);
    const headCenterY = -headH * 0.48;
    const shellHalfW = headH * 0.44 * shellExpand;
    const shellHalfD = headH * 0.46 * shellExpand;

    const L = strictLayout({
        S,
        headH,
        shellExpand,
        headCenterY,
        shellHalfW,
        shellHalfD,
        visorPivotY: headCenterY + headH * 0.02,
        visorPivotZ: headH * 0.055 * shellExpand,
        trunnionX: shellHalfW + 0.008 * S,
        rTrunnion: 0.026 * S,
        rRivet: 0.009 * S,
        rondelZ: -(shellHalfD + 0.044 * S),
        rondelY: headCenterY - headH * 0.14,
        rRondel: 0.056 * S,
        plumeSocketY: headCenterY + headH * 0.56 * shellExpand,
        plumeSocketZ: -headH * 0.22 * shellExpand,
        gorgetTopY: headCenterY - headH * 0.42,
        rGorgetTop: shellHalfW * 0.88,
        rGorgetBot: shellHalfW * 1.18,
        openRad: openAmount * (72 * Math.PI / 180)
    });

    const matSteel = makeMat('mat_armet_steel', 'primary_surface', {
        color: pal.steel,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBrass = makeMat('mat_armet_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matDark = makeMat('mat_armet_dark', 'secondary_trim', {
        color: pal.dark,
        roughness: 0.44,
        metalness: 0.48,
        hdrMetalness: 0.78
    });
    const matLeather = makeMat('mat_armet_leather', 'wood_natural', {
        color: pal.leather,
        roughness: 0.76,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matPlume = makeMat('mat_armet_plume', 'cloth_accent', {
        color: pal.plume,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_armet_glow', 'emissive_core', {
        color: pal.glow,
        roughness: 0.12,
        metalness: 0.15,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matRondelDecal = makeCanvasDecal('mat_armet_rondel_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.dark,
            primaryColor: pal.brass,
            accentColor: pal.plume,
            transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.40, metalness: 0.28 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_steel;
        if (matByName.mat_armet_steel) matByName.mat_armet_steel.color.set(p.steel);
        if (matByName.mat_armet_brass) matByName.mat_armet_brass.color.set(p.brass);
        if (matByName.mat_armet_dark) matByName.mat_armet_dark.color.set(p.dark);
        if (matByName.mat_armet_leather) matByName.mat_armet_leather.color.set(p.leather);
        if (matByName.mat_armet_plume) matByName.mat_armet_plume.color.set(p.plume);
        if (matByName.mat_armet_glow) {
            matByName.mat_armet_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_armet_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_armet_glow, p.glow, 1.45);
        }
    });

    // 1. Primary Armet Skull Bowl (Timbre) + Recessed Inner Padded Liner
    const helmCfg = {
        style: 'combat_helm',
        expand: L.shellExpand,
        crownExpand: L.shellExpand * 1.04,
        sideExpand: L.shellExpand * 1.01,
        backExpand: L.shellExpand * 1.04,
        wallThick: 0.015 * S,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 30,
        faceBotElevDeg: -34,
        chinGuard: true,
        crownRidge: 0.024 * S,
        browPeak: 0.014 * S,
        browOverhang: 0.012 * S,
        napeFlare: 0.018 * S,
        rimBevel: 0.006 * S
    };

    const skullMesh = markNamedPart(makeMesh('armet_skull_shell', makeHelmetShell(L.headH, helmCfg), matSteel));
    skullMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(skullMesh);

    const innerLinerGeo = makeLatheProfile([
        [L.shellHalfW * 0.78, -0.055 * S],
        [L.shellHalfW * 0.88, -0.055 * S],
        [L.shellHalfW * 0.90, 0.035 * S],
        [L.shellHalfW * 0.80, 0.035 * S],
        [L.shellHalfW * 0.78, -0.055 * S]
    ], 24);
    const innerLiner = makeMesh('armet_inner_liner', innerLinerGeo, matLeather);
    innerLiner.position.set(0, L.headCenterY - 0.05 * S, -0.008 * S);
    animGroup.add(innerLiner);

    // 2. Sagittal Roped Crown Comb + Forehead Brass Coronet Fillet
    const combPts = [
        [0, L.headCenterY + L.headH * 0.34 * L.shellExpand, L.shellHalfD * 0.74],
        [0, L.headCenterY + L.headH * 0.54 * L.shellExpand, L.shellHalfD * 0.36],
        [0, L.headCenterY + L.headH * 0.61 * L.shellExpand, -L.shellHalfD * 0.08],
        [0, L.headCenterY + L.headH * 0.50 * L.shellExpand, -L.shellHalfD * 0.58],
        [0, L.headCenterY + L.headH * 0.18 * L.shellExpand, -L.shellHalfD * 0.94]
    ];
    const crownComb = markNamedPart(makeMesh(
        'armet_sagittal_comb',
        makeTaperedTube(combPts, [0.012 * S, 0.024 * S, 0.028 * S, 0.022 * S, 0.012 * S], 20, 8, {
            profile: 'd_trim', aspect: 1.55, normalHint: [0, 1, 0], capEnds: true
        }),
        matBrass
    ));
    animGroup.add(crownComb);

    const browFilletPts = [];
    for (let i = 0; i <= 12; i++) {
        const ang = (-66 + (132 * i) / 12) * (Math.PI / 180);
        const rx = L.shellHalfW + 0.008 * S;
        const rz = L.shellHalfD + 0.010 * S;
        browFilletPts.push([
            Math.sin(ang) * rx,
            L.headCenterY + L.headH * 0.25 * L.shellExpand + Math.cos(ang) * 0.018 * S,
            Math.cos(ang) * rz
        ]);
    }
    const browFillet = makeMesh('armet_brow_fillet', makeTaperedTube(browFilletPts, 0.011 * S, 18, 8, { profile: 'strap', aspect: 1.6 }), matBrass);
    animGroup.add(browFillet);

    const browGem = makeMesh('armet_brow_gem', makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)), matGlow, false);
    browGem.scale.set(0.85, 1.25, 0.65);
    browGem.position.set(0, L.headCenterY + L.headH * 0.28 * L.shellExpand, L.shellHalfD + 0.016 * S);
    animGroup.add(browGem);

    for (const angDeg of [-48, -24, 24, 48]) {
        const a = angDeg * (Math.PI / 180);
        const rMesh = makeMesh(
            `armet_brow_rivet_${angDeg < 0 ? 'r' : 'l'}_${Math.abs(angDeg)}`,
            makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet * 0.72, 0.007 * S], [0, 0.010 * S]], 8),
            matBrass
        );
        rMesh.position.set(
            Math.sin(a) * (L.shellHalfW + 0.011 * S),
            L.headCenterY + L.headH * 0.25 * L.shellExpand + Math.cos(a) * 0.018 * S,
            Math.cos(a) * (L.shellHalfD + 0.013 * S)
        );
        rMesh.rotation.set(Math.PI * 0.5, 0, -a);
        animGroup.add(rMesh);
    }

    // 3. Articulated Cheekpiece Wrapper Rim & Chin Clasp
    const chinClasp = makeMesh('armet_chin_clasp', makeRoundedBox(0.056 * S, 0.036 * S, 0.028 * S, 0.008 * S, 2, 2.4), matBrass);
    chinClasp.position.set(0, L.headCenterY - L.headH * 0.36 * L.shellExpand, L.shellHalfD * 0.78);
    animGroup.add(chinClasp);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekTrimPts = [
            [sgn * L.shellHalfW * 0.98, L.visorPivotY - 0.02 * S, L.visorPivotZ],
            [sgn * L.shellHalfW * 0.92, L.headCenterY - L.headH * 0.26 * L.shellExpand, L.shellHalfD * 0.44],
            [sgn * 0.025 * S, L.headCenterY - L.headH * 0.36 * L.shellExpand, L.shellHalfD * 0.76]
        ];
        animGroup.add(makeMesh(`armet_cheek_trim_${side}`, makeTaperedTube(cheekTrimPts, [0.009 * S, 0.010 * S, 0.008 * S], 12, 6, { profile: 'strap' }), matBrass));

        const trunnionBoss = markNamedPart(makeMesh(
            `armet_trunnion_boss_${side}`,
            makeLatheProfile([
                [0, -0.022 * S],
                [L.rTrunnion * 0.82, -0.022 * S],
                [L.rTrunnion, -0.004 * S],
                [L.rTrunnion, 0.012 * S],
                [L.rTrunnion * 0.55, 0.018 * S],
                [0, 0.018 * S]
            ], 14),
            matBrass
        ));
        trunnionBoss.position.set(sgn * L.trunnionX, L.visorPivotY, L.visorPivotZ);
        trunnionBoss.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(trunnionBoss);
    }

    // 4. Iconic Armet Rear Rondel (Back-3/4 Signature Detail + Circular Heraldic Decal)
    const rondelStem = makeStrutBetween(
        'armet_rondel_stem',
        [0, L.rondelY, -(L.shellHalfD - 0.016 * S)],
        [0, L.rondelY, L.rondelZ + 0.006 * S],
        [0.014 * S, 0.011 * S],
        matDark,
        { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(rondelStem);

    const rondelDisc = markNamedPart(makeMesh(
        'armet_rear_rondel',
        makeLatheProfile([
            [0, -0.011 * S],
            [L.rRondel * 0.86, -0.011 * S],
            [L.rRondel, -0.004 * S],
            [L.rRondel, 0.008 * S],
            [L.rRondel * 0.88, 0.012 * S],
            [0, 0.012 * S]
        ], 20),
        matSteel
    ));
    rondelDisc.position.set(0, L.rondelY, L.rondelZ);
    rondelDisc.rotation.x = Math.PI * 0.5;
    animGroup.add(rondelDisc);

    const rondelRim = makeMesh(
        'armet_rondel_rim',
        makeLatheProfile([
            [L.rRondel * 0.84, -0.013 * S],
            [L.rRondel * 1.04, -0.013 * S],
            [L.rRondel * 1.04, 0.006 * S],
            [L.rRondel * 0.84, 0.006 * S],
            [L.rRondel * 0.84, -0.013 * S]
        ], 20),
        matBrass
    );
    rondelRim.position.set(0, L.rondelY, L.rondelZ);
    rondelRim.rotation.x = Math.PI * 0.5;
    animGroup.add(rondelRim);

    mountSurfaceDecal('armet_rondel_emblem', rondelDisc, matRondelDecal, [L.rRondel * 1.56, L.rRondel * 1.56], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // 5. Hinged Sparrow-Beak Armet Visor (Zeroed Rest Pose `visor_pivot` + `visor_open_offset`)
    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
        role: 'helmet_visor',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-80, 0] },
        defaultOpenRatio: openAmount
    }));

    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-L.openRad, 0, 0] });

    const visorGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'tactical_armored',
        visorThick: 0.012 * S,
        domeBulge: 0.056 * S,
        keelRidge: 0.032 * S,
        browStep: 0.015 * S,
        noseNotch: 0.006 * S,
        pivotOrigin: [0, L.visorPivotY - L.headCenterY, L.visorPivotZ]
    });
    const visorShell = markNamedPart(makeMesh('armet_visor_shell', visorGeo, matSteel));
    visorOffset.add(visorShell);

    const visorRelZ = L.shellHalfD - L.visorPivotZ;
    const prowShape = [
        [0, 0.055 * S],
        [0.048 * S, 0.005 * S],
        [0.016 * S, -0.072 * S],
        [-0.016 * S, -0.072 * S],
        [-0.016 * S, 0.055 * S]
    ];
    const visorProw = makeMesh('armet_visor_prow', makeBeveledExtrude(prowShape, 0.022 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 }), matBrass);
    visorProw.position.set(0, -0.018 * S, visorRelZ + 0.034 * S);
    visorOffset.add(visorProw);

    const sightBar = makeMesh('armet_visor_sight_recess', makeRoundedBox(0.175 * S, 0.022 * S, 0.024 * S, 0.005 * S, 2, 2.3), matDark);
    sightBar.position.set(0, 0.034 * S, visorRelZ + 0.022 * S);
    visorOffset.add(sightBar);

    const ocularGlow = makeMesh('armet_visor_ocular_glint', makeRoundedBox(0.145 * S, 0.008 * S, 0.010 * S, 0.002 * S, 2, 2.2), matGlow, false);
    ocularGlow.position.set(0, 0.034 * S, visorRelZ + 0.032 * S);
    visorOffset.add(ocularGlow);

    const visorBrowTrimPts = [
        [-L.shellHalfW * 0.72, 0.044 * S, visorRelZ - 0.045 * S],
        [-L.shellHalfW * 0.36, 0.052 * S, visorRelZ + 0.026 * S],
        [0, 0.044 * S, visorRelZ + 0.052 * S],
        [L.shellHalfW * 0.36, 0.052 * S, visorRelZ + 0.026 * S],
        [L.shellHalfW * 0.72, 0.044 * S, visorRelZ - 0.045 * S]
    ];
    visorOffset.add(makeMesh('armet_visor_brow_guard', makeTaperedTube(visorBrowTrimPts, 0.009 * S, 16, 6, { profile: 'strap' }), matBrass));

    // Asymmetric Historical Details: Right-side (-X) Breather Louvers & Visor Lifting Peg, Left-side (+X) Reinforced Lance Rosette
    for (let i = 0; i < 4; i++) {
        const ventSlot = makeMesh(`armet_breather_vent_${i + 1}`, makeRoundedBox(0.036 * S, 0.008 * S, 0.014 * S, 0.002 * S, 2, 2.2), matDark);
        ventSlot.position.set(-(0.044 + i * 0.018) * S, -(0.016 + i * 0.013) * S, visorRelZ + (0.036 - i * 0.016) * S);
        ventSlot.rotation.set(0.12, -0.46 - i * 0.08, -0.22);
        visorOffset.add(ventSlot);
    }

    const liftPeg = markNamedPart(makeMesh(
        'armet_visor_lift_peg_r',
        makeLatheProfile([
            [0, 0],
            [0.010 * S, 0],
            [0.008 * S, 0.024 * S],
            [0.015 * S, 0.030 * S],
            [0.013 * S, 0.042 * S],
            [0, 0.044 * S]
        ], 10),
        matBrass
    ));
    liftPeg.position.set(-L.shellHalfW * 0.62, -0.024 * S, visorRelZ - 0.008 * S);
    liftPeg.rotation.set(0.15, 0, Math.PI * 0.46);
    visorOffset.add(liftPeg);

    const lanceRosette = makeMesh(
        'armet_lance_rosette_l',
        makeLatheProfile([
            [0, 0],
            [0.020 * S, 0],
            [0.022 * S, 0.007 * S],
            [0.012 * S, 0.013 * S],
            [0, 0.014 * S]
        ], 10),
        matBrass
    );
    lanceRosette.position.set(L.shellHalfW * 0.56, -0.022 * S, visorRelZ + 0.004 * S);
    lanceRosette.rotation.set(0.1, 0.55, -Math.PI * 0.5);
    visorOffset.add(lanceRosette);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(
            `armet_visor_arm_${side}`,
            [sgn * (L.trunnionX - 0.012 * S), 0, 0],
            [sgn * (L.shellHalfW * 0.86), 0.008 * S, visorRelZ * 0.52],
            [0.011 * S, 0.010 * S],
            matDark,
            { embed: 0.012 * S, radialSeg: 8, parent: visorOffset }
        );
    }

    // 6. Optional Articulated Neck Gorget Lames (`hasGorget` structure knob)
    if (hasGorget) {
        const gorgetLames = [
            { yTop: L.gorgetTopY + 0.026 * S, yBot: L.gorgetTopY - 0.024 * S, rIn: L.rGorgetTop * 0.90, rOut: L.rGorgetTop * 1.04, rOutBot: L.rGorgetBot * 0.90 },
            { yTop: L.gorgetTopY - 0.014 * S, yBot: L.gorgetTopY - 0.068 * S, rIn: L.rGorgetBot * 0.84, rOut: L.rGorgetBot * 0.94, rOutBot: L.rGorgetBot * 1.08 }
        ];
        gorgetLames.forEach((lame, idx) => {
            const lameGeo = makeLatheProfile([
                [lame.rIn, lame.yTop],
                [lame.rOut, lame.yTop],
                [lame.rOutBot, lame.yBot],
                [lame.rOutBot - 0.014 * S, lame.yBot],
                [lame.rIn, lame.yTop]
            ], 24);
            const lameMesh = markNamedPart(makeMesh(`armet_gorget_lame_${idx + 1}`, lameGeo, idx === 0 ? matSteel : matDark));
            animGroup.add(lameMesh);
        });

        const gorgetTrimGeo = makeLatheProfile([
            [L.rGorgetBot * 1.04, L.gorgetTopY - 0.072 * S],
            [L.rGorgetBot * 1.12, L.gorgetTopY - 0.072 * S],
            [L.rGorgetBot * 1.12, L.gorgetTopY - 0.058 * S],
            [L.rGorgetBot * 1.04, L.gorgetTopY - 0.058 * S],
            [L.rGorgetBot * 1.04, L.gorgetTopY - 0.072 * S]
        ], 24);
        animGroup.add(makeMesh('armet_gorget_brass_rim', gorgetTrimGeo, matBrass));

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const strap = makeMesh(`armet_gorget_strap_${side}`, makeRoundedBox(0.026 * S, 0.064 * S, 0.018 * S, 0.005 * S, 2, 2.4), matLeather);
            strap.position.set(sgn * L.rGorgetBot * 0.96, L.gorgetTopY - 0.022 * S, 0.012 * S);
            strap.rotation.z = sgn * 0.24;
            animGroup.add(strap);

            const buckle = makeMesh(`armet_gorget_buckle_${side}`, makeRoundedBox(0.032 * S, 0.022 * S, 0.022 * S, 0.004 * S, 2, 2.3), matBrass);
            buckle.position.set(sgn * L.rGorgetBot * 0.99, L.gorgetTopY - 0.022 * S, 0.014 * S);
            buckle.rotation.z = sgn * 0.24;
            animGroup.add(buckle);
        }

        addCollider({
            name: 'col_helm_gorget',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.gorgetTopY - 0.032 * S, 0],
            halfExtents: [L.rGorgetBot * 1.06, 0.048 * S, L.rGorgetBot * 1.06],
            layer: 'equipment'
        });
    }

    // 7. Optional Ornate Plume Holder & Skinned Horsehair Crest (`hasPlume` structure knob)
    if (hasPlume) {
        const pipeSocket = markNamedPart(makeMesh(
            'armet_plume_socket',
            makeLatheProfile([
                [0, -0.020 * S],
                [0.022 * S, -0.020 * S],
                [0.026 * S, 0.016 * S],
                [0.032 * S, 0.038 * S],
                [0.020 * S, 0.042 * S],
                [0, 0.042 * S]
            ], 12),
            matBrass
        ));
        pipeSocket.position.set(0, L.plumeSocketY, L.plumeSocketZ);
        pipeSocket.rotation.x = -0.55;
        animGroup.add(pipeSocket);

        const plumePivot = markNamedPart(makeBonePivot('crest_plume_pivot', animGroup, [0, L.plumeSocketY + 0.026 * S, L.plumeSocketZ - 0.016 * S], {
            role: 'crest_plume',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: [-25, 25] }
        }));

        const plumePts = [
            [0, 0, 0],
            [0, 0.075 * S, -0.075 * S],
            [0, 0.068 * S, -0.175 * S],
            [0, -0.035 * S, -0.255 * S],
            [0, -0.175 * S, -0.295 * S]
        ];
        makeSkinnedTube('armet_horsehair_plume', plumePts, [0.020 * S, 0.044 * S, 0.052 * S, 0.038 * S, 0.012 * S], matPlume, {
            boneCount: 3,
            bonePrefix: 'plume',
            parent: plumePivot,
            pinRoot: true,
            profile: 'ribbon',
            aspect: 1.45,
            normalHint: [0, 1, 0],
            tubularSeg: 18,
            radialSeg: 8
        });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const sideFeather = makeMesh(
                `armet_plume_tuft_${side}`,
                makeFeatherGeo(0.17 * S, 0.042 * S, 0.012 * S, { side, droop: 0.05 * S, curveX: sgn * 0.02 * S, style: 'plume_phoenix' }),
                matPlume
            );
            sideFeather.position.set(sgn * 0.016 * S, 0.018 * S, -0.010 * S);
            sideFeather.rotation.set(0.38, Math.PI + sgn * 0.24, sgn * 0.18);
            plumePivot.add(sideFeather);
        }
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'hide_hair'
    });
    addSocket('crest_mount', animGroup, [0, L.plumeSocketY + 0.02 * S, L.plumeSocketZ], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addCollider({
        name: 'col_helm_skull',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.headCenterY + 0.01 * S, -0.005 * S],
        radius: L.shellHalfW * 1.08,
        layer: 'equipment'
    });
    addCollider({
        name: 'col_helm_visor',
        type: 'box',
        parentNode: visorOffset,
        center: [0, 0.004 * S, visorRelZ * 0.85],
        halfExtents: [L.shellHalfW * 0.92, L.headH * 0.28, 0.095 * S],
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