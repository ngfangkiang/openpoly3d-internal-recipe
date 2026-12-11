// Asset: sallet_gothic_helmet | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Gothic Sallet Helmet (15th-century Schaller): double-walled cranial bowl, hinged visor_pivot,
// 3-lame swept lobster tail, Gothic crown fluting, heraldic medallion & 3-bone skinned plume.

export const meta = {
    id: 'sallet_gothic_helmet',
    name: 'Gothic Sallet Helmet',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.32,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'hide_hair'
    },
    affordances: ['equippable_head', 'flip_visor'],
    sceneTags: ['helmet', 'gothic', 'sallet', 'medieval', 'knight', 'armor', 'wearable'],
    region: ['europe_medieval'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'imperial_steel',
            options: ['imperial_steel', 'blackened_gothic', 'gilded_tournament']
        },
        fitClearance: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.92,
            max: 1.14,
            step: 0.02
        },
        tailLengthRatio: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.75,
            max: 1.35,
            step: 0.1
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.2
        },
        hasPlumeCrest: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.2,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Imperial Gothic Sallet',
            values: {
                colorway: 'imperial_steel',
                fitClearance: 1.0,
                tailLengthRatio: 1.0,
                openAmount: 0.0,
                hasPlumeCrest: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Field Footman Sallet',
            values: {
                colorway: 'blackened_gothic',
                fitClearance: 0.94,
                tailLengthRatio: 0.75,
                openAmount: 0.0,
                hasPlumeCrest: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Grand Tournament Joust',
            values: {
                colorway: 'gilded_tournament',
                fitClearance: 1.08,
                tailLengthRatio: 1.35,
                openAmount: 0.2,
                hasPlumeCrest: true,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Night Watch Visor Raised',
            values: {
                colorway: 'blackened_gothic',
                fitClearance: 1.02,
                tailLengthRatio: 1.1,
                openAmount: 0.8,
                hasPlumeCrest: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Sleek Swept Lancer',
            values: {
                colorway: 'imperial_steel',
                fitClearance: 1.04,
                tailLengthRatio: 1.25,
                openAmount: 0.4,
                hasPlumeCrest: false,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'gothic_bevor_gorget',
        'gothic_plate_pauldron',
        'knight_arming_sword',
        'heraldic_war_cape'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
        makeRoundedBox, makeTaperedTube, makeLoftSurface, makeLatheProfile, makeFaceted,
        makeHelmetShell, makeHelmetVisor, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_steel', 'blackened_gothic', 'gilded_tournament'], 'imperial_steel');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.14, 1.0);
    const tailLengthRatio = clamp(options.tailLengthRatio, 0.75, 1.35, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasPlumeCrest = options.hasPlumeCrest !== undefined ? Boolean(options.hasPlumeCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({
        colorway,
        fitClearance,
        tailLengthRatio,
        openAmount,
        hasPlumeCrest,
        nightMode,
        scale: S
    });

    const PALETTES = {
        imperial_steel: {
            steel: '#B8C4D0',
            trim: '#D4A24C',
            dark: '#3A414A',
            leather: '#5A3A22',
            liner: '#3E2A20',
            plume: '#C93B4B',
            plumeTip: '#FFF6E5',
            glow: '#FF9E2C'
        },
        blackened_gothic: {
            steel: '#444C56',
            trim: '#B4BEC8',
            dark: '#232830',
            leather: '#3B281E',
            liner: '#261D22',
            plume: '#9E2A3F',
            plumeTip: '#D86C7E',
            glow: '#FF3B6B'
        },
        gilded_tournament: {
            steel: '#CCD6E0',
            trim: '#E0B44C',
            dark: '#343C47',
            leather: '#6E4726',
            liner: '#3A2A1E',
            plume: '#2F6FD6',
            plumeTip: '#EEF5FB',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_steel;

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
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const headH = 0.42 * S;
    const headCenterY = -headH * 0.48;
    const helmExpand = 1.12 * fitClearance;
    const shellRx = Math.max(clr.innerRx ? clr.innerRx * S * 1.06 : 0.215 * S, 0.215 * S * fitClearance);
    const shellRz = Math.max(clr.innerRz ? clr.innerRz * S * 1.06 : 0.228 * S, 0.228 * S * fitClearance);
    const tailLen = 0.175 * S * tailLengthRatio;

    const L = strictLayout({
        S,
        headH,
        headCenterY,
        helmExpand,
        shellRx,
        shellRz,
        wallThick: 0.014 * S,
        visorPivotY: headCenterY + headH * 0.03,
        visorPivotZ: headH * 0.045,
        visorOpenRad: openAmount * (72 * Math.PI / 180),
        tailLen,
        tailBaseY: headCenterY - headH * 0.18,
        tailBaseZ: -shellRz * 0.86,
        plumeSocketY: headCenterY + headH * 0.44,
        plumeSocketZ: -shellRz * 0.56,
        rTrunnion: 0.024 * S,
        rRivet: 0.0085 * S,
        rMedallion: 0.030 * S
    });

    const matSteel = makeMat('mat_sallet_steel', 'primary_surface', {
        color: pal.steel,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal',
        weathering: 'subtle',
        aoMode: 'warm'
    });
    const matTrim = makeMat('mat_sallet_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matDark = makeMat('mat_sallet_dark', 'secondary_trim', {
        color: pal.dark,
        roughness: 0.44,
        metalness: 0.42,
        hdrMetalness: 0.72,
        microKind: 'metal'
    });
    const matLeather = makeMat('mat_sallet_leather', 'secondary_trim', {
        color: pal.leather,
        roughness: 0.74,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matLiner = makeMat('mat_sallet_liner', 'cloth_accent', {
        color: pal.liner,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matPlume = makeMat('mat_sallet_plume', 'cloth_accent', {
        color: pal.plume,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matPlumeTip = makeMat('mat_sallet_plume_tip', 'cloth_accent', {
        color: pal.plumeTip,
        roughness: 0.80,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_sallet_glow', 'emissive_core', {
        color: pal.glow,
        roughness: 0.14,
        metalness: 0.12,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.15,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matHeraldryDecal = makeCanvasDecal('mat_sallet_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.dark,
            primaryColor: pal.trim,
            accentColor: pal.plume,
            transparentBg: false
        });
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.38
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_steel;
        if (matByName.mat_sallet_steel) matByName.mat_sallet_steel.color.set(p.steel);
        if (matByName.mat_sallet_trim) matByName.mat_sallet_trim.color.set(p.trim);
        if (matByName.mat_sallet_dark) matByName.mat_sallet_dark.color.set(p.dark);
        if (matByName.mat_sallet_leather) matByName.mat_sallet_leather.color.set(p.leather);
        if (matByName.mat_sallet_liner) matByName.mat_sallet_liner.color.set(p.liner);
        if (matByName.mat_sallet_plume) matByName.mat_sallet_plume.color.set(p.plume);
        if (matByName.mat_sallet_plume_tip) matByName.mat_sallet_plume_tip.color.set(p.plumeTip);
        if (matByName.mat_sallet_glow) {
            matByName.mat_sallet_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_sallet_glow, p.glow, 0.15);
            setNightEmissive(matByName.mat_sallet_glow, p.glow, 1.45);
        }
    });

    // ---- 1. PRIMARY: CRANIAL SKULL BOWL (makeHelmetShell) ----
    const helmCfg = {
        style: 'combat_helm',
        expand: L.helmExpand,
        crownExpand: L.helmExpand * 1.03,
        sideExpand: L.helmExpand * 1.02,
        backExpand: L.helmExpand * 1.08,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 22,
        faceBotElevDeg: -34,
        aperturePower: 2.8,
        chinGuard: false,
        crownRidge: 0.024 * S,
        browPeak: 0.015 * S,
        browOverhang: 0.016 * S,
        cheekDropDeg: 18,
        napeDropDeg: 24,
        napeFlare: 0.030 * S,
        rimBevel: 0.008 * S
    };

    const skullGroup = markNamedPart(makeGroup('sallet_skull_group'));
    animGroup.add(skullGroup);

    const skullMesh = markNamedPart(makeMesh('sallet_skull_shell', makeHelmetShell(L.headH, helmCfg), matSteel));
    skullMesh.position.set(0, L.headCenterY, 0);
    skullGroup.add(skullMesh);

    // Recessed quilted dark inner skull liner cap (visible from below & when visor opens)
    const linerGeo = makeLatheProfile([
        [0, 0.045 * S],
        [L.shellRx * 0.72, 0.036 * S],
        [L.shellRx * 0.88, -0.020 * S],
        [L.shellRx * 0.91, -0.105 * S],
        [L.shellRx * 0.85, -0.125 * S],
        [0, -0.055 * S]
    ], lodSeg(20, 14), [1.0, 1.0, L.shellRz / L.shellRx]);
    const linerMesh = makeMesh('sallet_inner_liner', linerGeo, matLiner);
    linerMesh.position.set(0, L.headCenterY + L.headH * 0.24, -0.006 * S);
    skullGroup.add(linerMesh);

    // ---- 2. SECONDARY: GOTHIC CROWN COMB, FLUTING RIBS & BROW DIADEM ----
    const combPoints = [
        [0, L.headCenterY + L.headH * 0.24, L.shellRz * 0.94],
        [0, L.headCenterY + L.headH * 0.45, L.shellRz * 0.62],
        [0, L.headCenterY + L.headH * 0.56, 0.02 * S],
        [0, L.headCenterY + L.headH * 0.51, -L.shellRz * 0.54],
        [0, L.headCenterY + L.headH * 0.28, -L.shellRz * 0.94],
        [0, L.headCenterY - L.headH * 0.06, -L.shellRz * 1.06]
    ];
    const crownComb = markNamedPart(makeMesh(
        'sallet_crown_comb',
        makeTaperedTube(combPoints, [0.007 * S, 0.015 * S, 0.021 * S, 0.019 * S, 0.015 * S, 0.010 * S], lodSeg(24, 16), lodSeg(8, 6), {
            profile: 'd_trim',
            aspect: 1.55,
            normalHint: [0, 1, 0]
        }),
        matTrim
    ));
    skullGroup.add(crownComb);

    // Embossed Gothic radiating fluting ribs sweeping from temples over the back crown
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fluteUpperPts = [
            [sgn * L.shellRx * 0.78, L.headCenterY + L.headH * 0.22, L.shellRz * 0.56],
            [sgn * L.shellRx * 0.72, L.headCenterY + L.headH * 0.39, 0.02 * S],
            [sgn * L.shellRx * 0.52, L.headCenterY + L.headH * 0.35, -L.shellRz * 0.66],
            [sgn * L.shellRx * 0.32, L.headCenterY + L.headH * 0.08, -L.shellRz * 0.98]
        ];
        skullGroup.add(makeMesh(
            `sallet_flute_upper_${side}`,
            makeTaperedTube(fluteUpperPts, [0.006 * S, 0.010 * S, 0.009 * S, 0.006 * S], lodSeg(16, 12), 6, {
                profile: 'd_trim',
                aspect: 1.25
            }),
            matSteel
        ));

        const fluteLowerPts = [
            [sgn * L.shellRx * 0.96, L.headCenterY + L.headH * 0.06, L.shellRz * 0.34],
            [sgn * L.shellRx * 0.98, L.headCenterY + L.headH * 0.14, -L.shellRz * 0.22],
            [sgn * L.shellRx * 0.76, L.headCenterY + L.headH * 0.06, -L.shellRz * 0.78],
            [sgn * L.shellRx * 0.48, L.headCenterY - L.headH * 0.12, -L.shellRz * 0.98]
        ];
        skullGroup.add(makeMesh(
            `sallet_flute_lower_${side}`,
            makeTaperedTube(fluteLowerPts, [0.006 * S, 0.009 * S, 0.009 * S, 0.006 * S], lodSeg(16, 12), 6, {
                profile: 'd_trim',
                aspect: 1.25
            }),
            matSteel
        ));
    }

    // Brass Gothic brow diadem trim arc across forehead above visor
    const browPts = [];
    const browSteps = 9;
    for (let i = 0; i <= browSteps; i++) {
        const u = (i / browSteps) * 2 - 1;
        const ang = u * (68 * Math.PI / 180);
        const bx = Math.sin(ang) * L.shellRx * 1.03;
        const bz = Math.cos(ang) * L.shellRz * 1.01;
        const by = L.headCenterY + L.headH * 0.215 + (1 - Math.abs(u)) * 0.018 * S;
        browPts.push([bx, by, bz]);
    }
    skullGroup.add(makeMesh(
        'sallet_brow_diadem',
        makeTaperedTube(browPts, [0.006 * S, 0.009 * S, 0.011 * S, 0.013 * S, 0.015 * S, 0.013 * S, 0.011 * S, 0.009 * S, 0.006 * S], lodSeg(20, 14), 6, {
            profile: 'd_trim',
            aspect: 1.35,
            normalHint: [0, 0, 1]
        }),
        matTrim
    ));

    // Heraldic circular brow medallion with crisp canvas motif decal
    const medallionGeo = new THREE.CylinderGeometry(L.rMedallion, L.rMedallion * 1.12, 0.012 * S, lodSeg(16, 12));
    medallionGeo.rotateX(Math.PI * 0.5);
    const browMedallion = markNamedPart(makeMesh('sallet_brow_medallion', medallionGeo, matTrim));
    browMedallion.position.set(0, L.headCenterY + L.headH * 0.255, L.shellRz * 0.99);
    browMedallion.rotation.x = -0.32;
    skullGroup.add(browMedallion);

    mountSurfaceDecal('sallet_brow_heraldry_decal', browMedallion, matHeraldryDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: browMedallion
    });

    // ---- 3. SIGNATURE GOTHIC ARTICULATED LOBSTER TAIL (3 Stepped Overlapping Lames) ----
    const tailGroup = markNamedPart(makeGroup('sallet_lobster_tail_group'));
    skullGroup.add(tailGroup);

    const buildTailLame = (idx, zStart, zEnd, yStart, yEnd, halfWStart, halfWEnd, archH, thick) => {
        const zMid = (zStart + zEnd) * 0.5;
        const yMid = (yStart + yEnd) * 0.5 + 0.008 * S;
        const makeArchProfile = (hw, ah, t) => [
            [-hw, -ah * 0.35],
            [-hw * 0.62, ah * 0.42],
            [0, ah],
            [hw * 0.62, ah * 0.42],
            [hw, -ah * 0.35],
            [hw * 0.92, -ah * 0.35 - t],
            [hw * 0.56, ah * 0.42 - t],
            [0, ah - t * 1.15],
            [-hw * 0.56, ah * 0.42 - t],
            [-hw * 0.92, -ah * 0.35 - t]
        ];
        const path = [
            [0, yStart, zStart],
            [0, yMid, zMid],
            [0, yEnd, zEnd]
        ];
        const stations = [
            { t: 0.0, profile: makeArchProfile(halfWStart, archH, thick), scale: 1.0 },
            { t: 0.55, profile: makeArchProfile((halfWStart + halfWEnd) * 0.52, archH * 0.92, thick), scale: 1.0 },
            { t: 1.0, profile: makeArchProfile(halfWEnd, archH * 0.72, thick * 0.9), scale: 1.0 }
        ];
        return makeMesh(`sallet_tail_lame_${idx}`, makeLoftSurface(path, stations, {
            tubularSeg: lodSeg(10, 8),
            radialSeg: 10,
            normalHint: [1, 0, 0],
            binormalHint: [0, 1, 0]
        }), matSteel);
    };

    const lame1Z0 = L.tailBaseZ + 0.030 * S;
    const lame1Z1 = L.tailBaseZ - L.tailLen * 0.38;
    const lame1Y0 = L.tailBaseY + 0.036 * S;
    const lame1Y1 = L.tailBaseY - 0.018 * S;

    const lame2Z0 = lame1Z1 + 0.016 * S;
    const lame2Z1 = L.tailBaseZ - L.tailLen * 0.72;
    const lame2Y0 = lame1Y1 - 0.012 * S;
    const lame2Y1 = L.tailBaseY - 0.056 * S;

    const lame3Z0 = lame2Z1 + 0.014 * S;
    const lame3Z1 = L.tailBaseZ - L.tailLen * 1.06;
    const lame3Y0 = lame2Y1 - 0.012 * S;
    const lame3Y1 = L.tailBaseY - 0.094 * S;

    tailGroup.add(
        markNamedPart(buildTailLame(1, lame1Z0, lame1Z1, lame1Y0, lame1Y1, L.shellRx * 0.96, L.shellRx * 0.88, 0.056 * S, 0.012 * S)),
        markNamedPart(buildTailLame(2, lame2Z0, lame2Z1, lame2Y0, lame2Y1, L.shellRx * 0.86, L.shellRx * 0.70, 0.050 * S, 0.011 * S)),
        markNamedPart(buildTailLame(3, lame3Z0, lame3Z1, lame3Y0, lame3Y1, L.shellRx * 0.68, L.shellRx * 0.24, 0.044 * S, 0.010 * S))
    );

    // Central brass Gothic dorsal spine running down the lobster tail
    const tailSpinePts = [
        [0, lame1Y0 + 0.056 * S, lame1Z0 - 0.008 * S],
        [0, lame1Y1 + 0.050 * S, lame1Z1],
        [0, lame2Y1 + 0.044 * S, lame2Z1],
        [0, lame3Y1 + 0.032 * S, lame3Z1 - 0.006 * S]
    ];
    tailGroup.add(makeMesh(
        'sallet_tail_spine',
        makeTaperedTube(tailSpinePts, [0.010 * S, 0.011 * S, 0.010 * S, 0.006 * S], lodSeg(14, 10), 6, {
            profile: 'd_trim',
            aspect: 1.45,
            normalHint: [0, 1, 0]
        }),
        matTrim
    ));

    // Brass articulation rivets along lobster tail flanks
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const tailRivetAnchors = [
        [L.shellRx * 0.82, lame1Y1 + 0.016 * S, (lame1Z0 + lame1Z1) * 0.5],
        [L.shellRx * 0.70, lame2Y1 + 0.014 * S, (lame2Z0 + lame2Z1) * 0.5],
        [L.shellRx * 0.44, lame3Y1 + 0.012 * S, (lame3Z0 + lame3Z1) * 0.5]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        tailRivetAnchors.forEach(([rx, ry, rz], idx) => {
            const rv = makeMesh(`sallet_tail_rivet_${idx + 1}_${side}`, rivetGeo, matTrim);
            rv.position.set(sgn * rx, ry, rz);
            tailGroup.add(rv);
        });
    }

    // Perimeter leather lining rivets & asymmetric buckled chinstrap tabs
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (let i = 0; i < 3; i++) {
            const angDeg = 68 + i * 26;
            const rad = angDeg * Math.PI / 180;
            const rv = makeMesh(`sallet_rim_rivet_${i + 1}_${side}`, rivetGeo, matTrim);
            rv.position.set(
                sgn * Math.sin(rad) * L.shellRx * 1.01,
                L.headCenterY - L.headH * 0.16 - i * 0.010 * S,
                Math.cos(rad) * L.shellRz * 0.96
            );
            skullGroup.add(rv);
        }

        // Internal leather chinstrap anchor tab hanging cleanly beneath cheek rim
        const tabPts = [
            [sgn * L.shellRx * 0.84, L.headCenterY - L.headH * 0.14, 0.01 * S],
            [sgn * L.shellRx * 0.78, L.headCenterY - L.headH * 0.30, 0.025 * S],
            [sgn * L.shellRx * 0.62, L.headCenterY - L.headH * 0.38, 0.040 * S]
        ];
        skullGroup.add(makeMesh(
            `sallet_chinstrap_${side}`,
            makeTaperedTube(tabPts, [0.013 * S, 0.012 * S, 0.010 * S], 10, 6, {
                profile: 'strap',
                aspect: 0.35
            }),
            matLeather
        ));
    }

    // Asymmetric brass buckle clasp on the left chinstrap tab
    const chinBuckle = makeMesh('sallet_chinstrap_buckle_l', makeRoundedBox(0.020 * S, 0.026 * S, 0.012 * S, 0.004 * S, 2, 2.3), matTrim);
    chinBuckle.position.set(L.shellRx * 0.72, L.headCenterY - L.headH * 0.34, 0.036 * S);
    chinBuckle.rotation.z = 0.42;
    skullGroup.add(chinBuckle);

    // ---- 4. HINGED GOTHIC VISOR (visor_pivot -> visor_open_offset) ----
    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
        role: 'visor_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));

    // Temple brass rosette pivot trunnions (embedded >= 0.014m into skull & visor temples)
    const trunnionGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rTrunnion * 0.72, -0.018 * S],
        [L.rTrunnion * 0.96, 0.002 * S],
        [L.rTrunnion, 0.012 * S],
        [L.rTrunnion * 0.68, 0.020 * S],
        [0, 0.022 * S]
    ], lodSeg(12, 8));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trun = markNamedPart(makeMesh(`visor_trunnion_${side}`, trunnionGeo, matTrim));
        trun.position.set(sgn * (L.shellRx * 1.01), 0, 0);
        trun.rotation.z = sgn === 1 ? -Math.PI * 0.5 : Math.PI * 0.5;
        visorPivot.add(trun);
    }

    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', {
        rot: [-L.visorOpenRad, 0, 0]
    });

    const visorPivotOriginRelHead = [0, L.visorPivotY - L.headCenterY, L.visorPivotZ];
    const visorGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'tactical_armored',
        visorThick: 0.014 * S,
        domeBulge: 0.026 * S,
        keelRidge: 0.028 * S,
        browStep: 0.010 * S,
        noseNotch: 0.006 * S,
        pivotOrigin: visorPivotOriginRelHead
    });
    const visorMesh = markNamedPart(makeMesh('sallet_visor_plate', visorGeo, matSteel));
    visorOffset.add(visorMesh);

    // Visor local coordinates relative to visor_pivot
    const visorFwdZ = L.shellRz * 1.07 - L.visorPivotZ;
    const sightY = 0.008 * S;

    // Gothic horizontal ocularium sight slit (dark recessed strip + upper armored brow lip)
    const sightSlitPts = [];
    const sightLipPts = [];
    const visorRimPts = [];
    for (let i = 0; i <= 8; i++) {
        const u = (i / 8) * 2 - 1;
        const ang = u * (46 * Math.PI / 180);
        const sx = Math.sin(ang) * L.shellRx * 0.96;
        const sz = Math.cos(ang) * L.shellRz * 1.13 - L.visorPivotZ;
        const keelZ = (1 - Math.abs(u)) * 0.022 * S;
        sightSlitPts.push([sx, sightY, sz + keelZ]);
        sightLipPts.push([sx * 1.03, sightY + 0.017 * S, sz + keelZ + 0.011 * S]);
        visorRimPts.push([
            Math.sin(ang * 1.12) * L.shellRx * 1.01,
            -0.095 * S + Math.abs(u) * 0.026 * S,
            Math.cos(ang * 1.12) * L.shellRz * 1.09 - L.visorPivotZ + keelZ * 0.85
        ]);
    }
    visorOffset.add(
        makeMesh('visor_sight_slit', makeTaperedTube(sightSlitPts, 0.009 * S, lodSeg(18, 12), 6, {
            profile: 'rect',
            aspect: 1.3
        }), matDark),
        makeMesh('visor_sight_brow_lip', makeTaperedTube(sightLipPts, [0.007 * S, 0.010 * S, 0.012 * S, 0.013 * S, 0.014 * S, 0.013 * S, 0.012 * S, 0.010 * S, 0.007 * S], lodSeg(18, 12), 6, {
            profile: 'd_trim',
            aspect: 1.35,
            normalHint: [0, 0, 1]
        }), matTrim),
        makeMesh('visor_lower_rim', makeTaperedTube(visorRimPts, 0.0085 * S, lodSeg(18, 12), 6, {
            profile: 'd_trim',
            aspect: 1.2,
            normalHint: [0, 0, 1]
        }), matTrim)
    );

    // Central vertical Gothic visor keel ridge & cheek locking latches
    const visorKeelPts = [
        [0, sightY + 0.030 * S, visorFwdZ + 0.032 * S],
        [0, sightY - 0.015 * S, visorFwdZ + 0.044 * S],
        [0, -0.092 * S, visorFwdZ + 0.026 * S]
    ];
    visorOffset.add(makeMesh(
        'visor_keel_ridge',
        makeTaperedTube(visorKeelPts, [0.008 * S, 0.012 * S, 0.009 * S], 10, 6, {
            profile: 'd_trim',
            aspect: 1.4,
            normalHint: [0, 0, 1]
        }),
        matTrim
    ));

    // Subtle localized ocular glow accents inside the sight slit (nightMode <= 10% surface area)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeGlow = makeMesh(
            `visor_ocular_glow_${side}`,
            makeRoundedBox(0.042 * S, 0.009 * S, 0.009 * S, 0.003 * S, 2, 2.2),
            matGlow,
            false
        );
        eyeGlow.position.set(sgn * 0.056 * S, sightY, visorFwdZ + 0.021 * S);
        eyeGlow.rotation.y = sgn * 0.28;
        visorOffset.add(eyeGlow);

        const latch = makeMesh(
            `visor_spring_latch_${side}`,
            makeRoundedBox(0.018 * S, 0.026 * S, 0.030 * S, 0.005 * S, 2, 2.3),
            matTrim
        );
        latch.position.set(sgn * L.shellRx * 0.98, -0.048 * S, 0.046 * S);
        latch.rotation.y = sgn * 0.35;
        visorOffset.add(latch);
    }

    // ---- 5. OPTIONAL STRUCTURE: TOURNAMENT PLUME HOLDER & 3-BONE SKINNED PLUME ----
    if (hasPlumeCrest) {
        const holderGeo = makeLatheProfile([
            [0, 0],
            [0.022 * S, 0],
            [0.024 * S, 0.014 * S],
            [0.016 * S, 0.024 * S],
            [0.020 * S, 0.054 * S],
            [0.026 * S, 0.064 * S],
            [0, 0.066 * S]
        ], lodSeg(12, 8));
        const plumeHolder = markNamedPart(makeMesh('sallet_plume_holder', holderGeo, matTrim));
        plumeHolder.position.set(0, L.plumeSocketY - 0.016 * S, L.plumeSocketZ);
        plumeHolder.rotation.x = -0.62;
        skullGroup.add(plumeHolder);

        const plumePivot = markNamedPart(makeBonePivot('crest_plume_pivot', animGroup, [0, L.plumeSocketY + 0.032 * S, L.plumeSocketZ - 0.024 * S], {
            role: 'plume_sway',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-22, 22] }
        }));

        const mainPlumePts = [
            [0, -0.010 * S, 0.010 * S],
            [0.008 * S, 0.095 * S, -0.055 * S],
            [0.018 * S, 0.145 * S, -0.175 * S],
            [0.022 * S, 0.080 * S, -0.295 * S],
            [0.016 * S, -0.065 * S, -0.355 * S]
        ];
        const plumeRig = makeSkinnedTube(
            'sallet_plume_main',
            mainPlumePts,
            [0.014 * S, 0.032 * S, 0.042 * S, 0.034 * S, 0.012 * S],
            matPlume,
            {
                boneCount: 3,
                bonePrefix: 'plume',
                parent: plumePivot,
                pinRoot: true,
                tubularSeg: lodSeg(20, 14),
                radialSeg: lodSeg(8, 6),
                profile: 'ribbon',
                aspect: 0.52,
                normalHint: [0, 1, 0]
            }
        );

        // Secondary curling highlight plume attached to bone 1 for layered tournament volume
        const accentFeatherPts = [
            [0, 0, 0],
            [-0.028 * S, 0.062 * S, -0.068 * S],
            [-0.044 * S, 0.048 * S, -0.165 * S],
            [-0.036 * S, -0.035 * S, -0.225 * S]
        ];
        const accentFeather = makeMesh(
            'sallet_plume_accent',
            makeTaperedTube(accentFeatherPts, [0.010 * S, 0.024 * S, 0.026 * S, 0.008 * S], lodSeg(14, 10), 6, {
                profile: 'ribbon',
                aspect: 0.48,
                normalHint: [0, 1, 0]
            }),
            matPlumeTip
        );
        if (plumeRig && plumeRig.bones && plumeRig.bones[0]) {
            plumeRig.bones[0].add(accentFeather);
        } else {
            plumePivot.add(accentFeather);
        }

        // Faceted gem clasp on the plume socket collar
        const plumeGem = makeMesh('sallet_plume_gem', makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), matGlow, false);
        plumeGem.position.set(0, L.plumeSocketY + 0.018 * S, L.plumeSocketZ - 0.032 * S);
        skullGroup.add(plumeGem);
    }

    // ---- 6. SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'hide_hair'
    });

    addCollider({
        name: 'col_sallet_skull',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.headCenterY + 0.02 * S, 0.01 * S],
        radius: Math.max(L.shellRx, L.shellRz) * 1.12,
        layer: 'equipment'
    });

    addCollider({
        name: 'col_sallet_tail',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.tailBaseY - 0.032 * S, L.tailBaseZ - L.tailLen * 0.52],
        rot: [0.34, 0, 0],
        halfExtents: [L.shellRx * 0.85, 0.055 * S, L.tailLen * 0.58],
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