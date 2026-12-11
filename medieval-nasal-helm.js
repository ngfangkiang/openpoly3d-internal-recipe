// Asset: medieval_nasal_helm | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Conical Norman/Medieval Spangenhelm nasal helm with forged brow & nasal guard,
// articulated hinged cheekplates, optional skinned horsehair plume, and rear nape aventail.

export const meta = {
    id: 'medieval_nasal_helm',
    name: 'Medieval Nasal Helm',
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
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'articulated_cheek_guards'],
    sceneTags: ['helmet', 'nasal_helm', 'medieval', 'knight', 'armor', 'wearable'],
    region: ['europe_medieval'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'norman_steel', options: ['norman_steel', 'royal_gilded', 'iron_vanguard'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.15, step: 0.05 },
        hasPlume: { type: 'boolean', group: 'structure', default: true },
        hasAventail: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Norman Knight',
            values: { colorway: 'norman_steel', fitClearance: 1.0, hasPlume: true, hasAventail: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Infantry',
            values: { colorway: 'iron_vanguard', fitClearance: 0.95, hasPlume: false, hasAventail: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Royal Champion',
            values: { colorway: 'royal_gilded', fitClearance: 1.1, hasPlume: true, hasAventail: true, openAmount: 0.2, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Watch',
            values: { colorway: 'iron_vanguard', fitClearance: 1.05, hasPlume: true, hasAventail: false, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Guard',
            values: { colorway: 'royal_gilded', fitClearance: 1.0, hasPlume: false, hasAventail: true, openAmount: 0.8, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['knight_kite_shield', 'medieval_arming_sword', 'heraldic_paladin_cape', 'norman_chainmail_coif'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, lodSeg, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeHelmetShell, evalVinylHeadPoint, makeLatheProfile, makeTaperedTube,
        makeRoundedBox, makeCurvedPatch, makeFaceted, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['norman_steel', 'royal_gilded', 'iron_vanguard'], 'norman_steel');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.15, 1.0);
    const hasPlume = options.hasPlume !== undefined ? Boolean(options.hasPlume) : true;
    const hasAventail = options.hasAventail !== undefined ? Boolean(options.hasAventail) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, hasPlume, hasAventail, openAmount, nightMode, scale: S });

    const PALETTES = {
        norman_steel: {
            steel: '#B4C0CC',
            brass: '#D4A24C',
            mail: '#6E7782',
            leather: '#5A3A22',
            plume: '#C93B4B',
            core: '#FF9E2C',
            heraldBg: '#7A2330'
        },
        royal_gilded: {
            steel: '#CED7E0',
            brass: '#E0B254',
            mail: '#7E8894',
            leather: '#6A3F24',
            plume: '#2F6FD6',
            core: '#00E5FF',
            heraldBg: '#234C96'
        },
        iron_vanguard: {
            steel: '#49525E',
            brass: '#A88246',
            mail: '#3A414A',
            leather: '#432B1A',
            plume: '#3B8C5A',
            core: '#FF9E2C',
            heraldBg: '#2A5B3E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.norman_steel;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('helmet', {
        headH: 0.42 * S,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const headH = 0.42 * S;
    const expand = Math.max(1.12, 1.12 * fitClearance);
    const wallThick = 0.016 * S;
    const L = strictLayout({
        S,
        headH,
        headCenterY: -headH * 0.48,
        expand,
        crownExpand: expand * 1.13,
        sideExpand: expand * 1.03,
        backExpand: expand * 1.05,
        wallThick,
        surfOff: headH * 0.46 * (expand - 1.0) + wallThick,
        crownSurfOff: headH * 0.50 * (expand * 1.13 - 1.0) + wallThick,
        innerRx: Math.max(0.205 * S, (clr.innerRx || 0.205) * S),
        innerRz: Math.max(0.205 * S, (clr.innerRz || 0.205) * S),
        cheekW: 0.088 * S,
        cheekH: 0.138 * S,
        cheekThick: 0.014 * S,
        rRivet: 0.0085 * S,
        rGem: 0.017 * S
    });

    const matSteel = makeMat('mat_helm_steel', 'primary_surface', {
        color: pal.steel,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matBrass = makeMat('mat_helm_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matMail = makeMat('mat_helm_mail', 'secondary_trim', {
        color: pal.mail,
        roughness: 0.44,
        metalness: 0.46,
        hdrMetalness: 0.78,
        microKind: 'scales'
    });
    const matLeather = makeMat('mat_helm_leather', 'secondary_trim', {
        color: pal.leather,
        roughness: 0.74,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matPlume = makeMat('mat_helm_plume', 'cloth_accent', {
        color: pal.plume,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_helm_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.14,
        metalness: 0.12,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.15,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matHeraldry = makeCanvasDecal('mat_helm_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.heraldBg,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5'
        });
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.48,
        metalness: 0.18
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.norman_steel;
        if (matByName.mat_helm_steel) matByName.mat_helm_steel.color.set(p.steel);
        if (matByName.mat_helm_brass) matByName.mat_helm_brass.color.set(p.brass);
        if (matByName.mat_helm_mail) matByName.mat_helm_mail.color.set(p.mail);
        if (matByName.mat_helm_leather) matByName.mat_helm_leather.color.set(p.leather);
        if (matByName.mat_helm_plume) matByName.mat_helm_plume.color.set(p.plume);
        if (matByName.mat_helm_core) {
            matByName.mat_helm_core.color.set(p.core);
            setDayEmissive(matByName.mat_helm_core, p.core, 0.15);
            setNightEmissive(matByName.mat_helm_core, p.core, 1.45);
        }
    });

    const evalHelmPt = (azDeg, elDeg, extraOff = 0) => {
        const tCrown = Math.max(0, Math.min(1, elDeg / 90));
        const baseOff = L.surfOff + (L.crownSurfOff - L.surfOff) * (tCrown * tCrown);
        const p = evalVinylHeadPoint(L.headH, azDeg, elDeg, baseOff + extraOff);
        return [p[0], p[1] + L.headCenterY, p[2]];
    };

    const helmRoot = markNamedPart(makeGroup('helm_body_group'));
    animGroup.add(helmRoot);

    const helmCfg = {
        style: 'dome_helm',
        expand: L.expand,
        crownExpand: L.crownExpand,
        sideExpand: L.sideExpand,
        backExpand: L.backExpand,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 60,
        faceTopElevDeg: 18,
        crownRidge: 0.024 * S,
        browPeak: 0.016 * S,
        browOverhang: 0.014 * S,
        napeFlare: 0.016 * S,
        cheekDropDeg: 10,
        napeDropDeg: 22,
        rimBevel: 0.006 * S,
        segA: lodSeg(28, 16),
        segR: lodSeg(16, 10)
    };
    const domeMesh = markNamedPart(makeMesh('helm_dome_shell', makeHelmetShell(L.headH, helmCfg), matSteel));
    domeMesh.position.set(0, L.headCenterY, 0);
    helmRoot.add(domeMesh);

    const linerMesh = makeMesh('helm_inner_liner', makeHelmetShell(L.headH, {
        ...helmCfg,
        expand: L.expand * 0.955,
        crownExpand: L.crownExpand * 0.94,
        sideExpand: L.sideExpand * 0.955,
        backExpand: L.backExpand * 0.955,
        wallThick: 0.008 * S,
        crownRidge: 0,
        browPeak: 0.004 * S,
        browOverhang: 0,
        napeFlare: 0.004 * S,
        segA: lodSeg(20, 12),
        segR: lodSeg(12, 8)
    }), matLeather);
    linerMesh.position.set(0, L.headCenterY, 0);
    helmRoot.add(linerMesh);

    const crownTop = evalHelmPt(0, 90, -0.004 * S);
    const apexProfile = [
        [0, -0.012 * S],
        [0.088 * S, -0.008 * S],
        [0.078 * S, 0.012 * S],
        [0.048 * S, 0.036 * S],
        [0.024 * S, 0.056 * S],
        [0, 0.064 * S]
    ];
    const apexMesh = markNamedPart(makeMesh('helm_conical_apex', makeLatheProfile(apexProfile, lodSeg(20, 12)), matBrass));
    apexMesh.position.set(crownTop[0], crownTop[1], crownTop[2]);
    helmRoot.add(apexMesh);

    const browPts = [];
    const browSegs = 28;
    for (let i = 0; i < browSegs; i++) {
        const az = (i / browSegs) * 360;
        const backDip = Math.cos((az * Math.PI) / 180) < 0 ? Math.cos((az * Math.PI) / 180) * 8 : 0;
        browPts.push(evalHelmPt(az, 15 + backDip, 0.002 * S));
    }
    const browBand = markNamedPart(makeMesh(
        'helm_brow_band',
        makeTaperedTube(browPts, 0.014 * S, lodSeg(32, 20), 8, {
            closed: true,
            profile: 'd_trim',
            aspect: 1.55,
            normalHint: [0, 1, 0]
        }),
        matBrass
    ));
    helmRoot.add(browBand);

    const sagPts = [];
    const sagSteps = 14;
    for (let i = 0; i <= sagSteps; i++) {
        const t = i / sagSteps;
        const el = 16 + t * 156;
        if (el <= 90) {
            sagPts.push(evalHelmPt(0, el, 0.004 * S));
        } else {
            sagPts.push(evalHelmPt(180, 180 - el, 0.004 * S));
        }
    }
    helmRoot.add(markNamedPart(makeMesh(
        'helm_sagittal_band',
        makeTaperedTube(sagPts, 0.013 * S, lodSeg(22, 14), 8, {
            profile: 'd_trim',
            aspect: 1.4,
            normalHint: [1, 0, 0]
        }),
        matBrass
    )));

    for (const side of ['l', 'r']) {
        const az = side === 'l' ? 90 : -90;
        const corPts = [];
        for (let i = 0; i <= 7; i++) {
            const el = 14 + (i / 7) * 73;
            corPts.push(evalHelmPt(az, el, 0.003 * S));
        }
        helmRoot.add(makeMesh(
            `helm_coronal_band_${side}`,
            makeTaperedTube(corPts, [0.012 * S, 0.010 * S], lodSeg(14, 8), 8, {
                profile: 'd_trim',
                aspect: 1.35,
                normalHint: [0, 0, 1]
            }),
            matBrass
        ));
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeArcPts = [];
        for (let i = 0; i <= 6; i++) {
            const u = i / 6;
            const az = sgn * (10 + u * 36);
            const el = 16 + Math.sin(u * Math.PI) * 9;
            eyeArcPts.push(evalHelmPt(az, el, 0.008 * S));
        }
        helmRoot.add(makeMesh(
            `helm_eyebrow_arc_${side}`,
            makeTaperedTube(eyeArcPts, [0.009 * S, 0.011 * S, 0.007 * S], 10, 6, {
                profile: 'd_trim',
                aspect: 1.3,
                normalHint: [0, 1, 0]
            }),
            matBrass
        ));
    }

    const browFront = evalHelmPt(0, 17, 0.008 * S);
    const nasalPts = [
        [0, browFront[1] + 0.018 * S, browFront[2] - 0.006 * S],
        [0, browFront[1] - 0.018 * S, browFront[2] + 0.012 * S],
        [0, browFront[1] - 0.068 * S, browFront[2] + 0.022 * S],
        [0, browFront[1] - 0.118 * S, browFront[2] + 0.026 * S],
        [0, browFront[1] - 0.152 * S, browFront[2] + 0.020 * S]
    ];
    const nasalRadii = [0.017 * S, 0.016 * S, 0.015 * S, 0.018 * S, 0.014 * S];
    const nasalBar = markNamedPart(makeMesh(
        'helm_nasal_guard',
        makeTaperedTube(nasalPts, nasalRadii, lodSeg(14, 10), 8, {
            profile: 'rect',
            aspect: 0.45,
            normalHint: [0, 0, 1]
        }),
        matSteel
    ));
    helmRoot.add(nasalBar);

    const nasalRidgePts = nasalPts.map((pt, idx) => [pt[0], pt[1], pt[2] + (idx === 0 ? 0.004 * S : 0.009 * S)]);
    helmRoot.add(makeMesh(
        'helm_nasal_ridge',
        makeTaperedTube(nasalRidgePts, [0.006 * S, 0.007 * S, 0.006 * S, 0.007 * S, 0.004 * S], 10, 6, {
            profile: 'd_trim',
            aspect: 1.2,
            normalHint: [0, 0, 1]
        }),
        matBrass
    ));

    const browClasp = markNamedPart(makeMesh(
        'helm_brow_clasp',
        makeRoundedBox(0.056 * S, 0.044 * S, 0.024 * S, 0.008 * S, 2, 2.4),
        matBrass
    ));
    browClasp.position.set(0, browFront[1] + 0.008 * S, browFront[2] + 0.006 * S);
    helmRoot.add(browClasp);

    const browGem = markNamedPart(makeMesh(
        'helm_brow_gem',
        makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)),
        matCore,
        false
    ));
    browGem.scale.set(0.85, 1.15, 0.55);
    browGem.position.set(0, browFront[1] + 0.008 * S, browFront[2] + 0.018 * S);
    helmRoot.add(browGem);

    const rRivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const browRivetAngles = [-145, -110, -58, -28, 28, 58, 110, 145];
    for (let i = 0; i < browRivetAngles.length; i++) {
        const az = browRivetAngles[i];
        const backDip = Math.cos((az * Math.PI) / 180) < 0 ? Math.cos((az * Math.PI) / 180) * 8 : 0;
        const p = evalHelmPt(az, 15 + backDip, 0.011 * S);
        const rv = makeMesh(`helm_brow_rivet_${i}`, rRivetGeo, matBrass);
        rv.position.set(p[0], p[1], p[2]);
        helmRoot.add(rv);
    }

    const sagRivetElevs = [42, 66, 116, 142];
    for (let i = 0; i < sagRivetElevs.length; i++) {
        const el = sagRivetElevs[i];
        const p = el <= 90 ? evalHelmPt(0, el, 0.012 * S) : evalHelmPt(180, 180 - el, 0.012 * S);
        const rv = makeMesh(`helm_sagittal_rivet_${i}`, rRivetGeo, matBrass);
        rv.position.set(p[0], p[1], p[2]);
        helmRoot.add(rv);
    }

    const badgeAnchor = evalHelmPt(52, 32, 0.005 * S);
    const badgeGroup = makeGroup('helm_campaign_badge_l');
    badgeGroup.position.set(badgeAnchor[0], badgeAnchor[1], badgeAnchor[2]);
    badgeGroup.rotation.set(-0.42, 0.88, 0.08);
    const badgeDisc = makeMesh(
        'helm_campaign_medallion_l',
        makeLatheProfile([
            [0, -0.006 * S],
            [0.032 * S, -0.006 * S],
            [0.034 * S, 0.002 * S],
            [0.029 * S, 0.009 * S],
            [0, 0.009 * S]
        ], 16),
        matBrass
    );
    badgeDisc.rotation.x = Math.PI * 0.5;
    badgeGroup.add(badgeDisc);
    mountSurfaceDecal('helm_heraldry_decal', badgeDisc, matHeraldry, [0.050 * S, 0.050 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: badgeGroup
    });
    helmRoot.add(badgeGroup);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingePos = evalHelmPt(sgn * 80, 11, 0.002 * S);
        const earflapPivot = markNamedPart(mountPivotAtLocal(`earflap_${side}_pivot`, helmRoot, hingePos, {
            role: 'cheek_guard_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: side === 'l' ? { z: [-5, 35] } : { z: [-35, 5] },
            defaultOpenRatio: openAmount
        }));

        const openRad = sgn * openAmount * 0.52;
        const earflapOffset = makeOffsetGroup(earflapPivot, `earflap_${side}_offset`, { rot: [0, 0, openRad] });

        const hingeKnuckle = makeMesh(
            `cheek_hinge_knuckle_${side}`,
            makeLatheProfile([
                [0, -0.026 * S],
                [0.013 * S, -0.026 * S],
                [0.015 * S, -0.018 * S],
                [0.015 * S, 0.018 * S],
                [0.013 * S, 0.026 * S],
                [0, 0.026 * S]
            ], 12),
            matBrass
        );
        hingeKnuckle.rotation.x = Math.PI * 0.5;
        earflapOffset.add(hingeKnuckle);

        const cheekPlate = markNamedPart(makeMesh(
            `cheek_plate_${side}`,
            makeCurvedPatch(L.cheekW, L.cheekH, L.cheekThick, 0.016 * S, 0.010 * S, { segX: 8, segY: 8, oval: 0.55 }),
            matSteel
        ));
        cheekPlate.rotation.y = sgn * Math.PI * 0.44;
        cheekPlate.rotation.z = -sgn * 0.08;
        cheekPlate.position.set(sgn * 0.006 * S, -L.cheekH * 0.50, 0.016 * S);
        earflapOffset.add(cheekPlate);

        const cheekLiner = makeMesh(
            `cheek_liner_${side}`,
            makeCurvedPatch(L.cheekW * 0.88, L.cheekH * 0.90, 0.007 * S, 0.014 * S, 0.008 * S, { segX: 6, segY: 6, oval: 0.55 }),
            matLeather
        );
        cheekLiner.rotation.y = sgn * Math.PI * 0.44;
        cheekLiner.rotation.z = -sgn * 0.08;
        cheekLiner.position.set(-sgn * 0.003 * S, -L.cheekH * 0.50, 0.015 * S);
        earflapOffset.add(cheekLiner);

        const cheekTrimPts = [
            [sgn * 0.012 * S, -0.018 * S, 0.048 * S],
            [sgn * 0.014 * S, -L.cheekH * 0.55, 0.056 * S],
            [sgn * 0.008 * S, -L.cheekH * 0.94, 0.026 * S],
            [sgn * 0.008 * S, -L.cheekH * 0.92, -0.016 * S]
        ];
        earflapOffset.add(makeMesh(
            `cheek_trim_${side}`,
            makeTaperedTube(cheekTrimPts, 0.007 * S, 10, 6, {
                profile: 'd_trim',
                aspect: 1.2,
                normalHint: [sgn, 0, 0]
            }),
            matBrass
        ));

        const cheekRivet = makeMesh(`cheek_rivet_${side}`, rRivetGeo, matBrass);
        cheekRivet.position.set(sgn * 0.016 * S, -L.cheekH * 0.32, 0.020 * S);
        earflapOffset.add(cheekRivet);

        const strapTab = makeMesh(
            `chin_strap_tab_${side}`,
            makeRoundedBox(0.012 * S, 0.046 * S, 0.024 * S, 0.004 * S, 2, 2.3),
            matLeather
        );
        strapTab.position.set(-sgn * 0.002 * S, -L.cheekH - 0.012 * S, 0.024 * S);
        strapTab.rotation.z = -sgn * 0.24;
        earflapOffset.add(strapTab);

        const strapBuckle = makeMesh(
            `chin_strap_buckle_${side}`,
            makeRoundedBox(0.015 * S, 0.018 * S, 0.028 * S, 0.004 * S, 2, 2.4),
            matBrass
        );
        strapBuckle.position.set(-sgn * 0.006 * S, -L.cheekH - 0.028 * S, 0.026 * S);
        strapBuckle.rotation.z = -sgn * 0.24;
        earflapOffset.add(strapBuckle);

        addCollider({
            name: `col_cheek_${side}`,
            type: 'box',
            parentNode: earflapPivot,
            center: [sgn * 0.006 * S, -L.cheekH * 0.52, 0.016 * S],
            halfExtents: [0.026 * S, L.cheekH * 0.56, L.cheekW * 0.52],
            layer: 'equipment'
        });
    }

    if (hasPlume) {
        const finialBaseY = crownTop[1] + 0.052 * S;
        const finialSocket = markNamedPart(makeMesh(
            'helm_finial_socket',
            makeLatheProfile([
                [0, -0.010 * S],
                [0.026 * S, -0.006 * S],
                [0.018 * S, 0.014 * S],
                [0.028 * S, 0.036 * S],
                [0.022 * S, 0.048 * S],
                [0, 0.048 * S]
            ], 14),
            matBrass
        ));
        finialSocket.position.set(0, finialBaseY, 0);
        helmRoot.add(finialSocket);

        const finialGlowRing = makeMesh(
            'helm_finial_glow_ring',
            makeLatheProfile([
                [0, 0.012 * S],
                [0.023 * S, 0.014 * S],
                [0.024 * S, 0.022 * S],
                [0, 0.024 * S]
            ], 14),
            matCore,
            false
        );
        finialGlowRing.position.set(0, finialBaseY, 0);
        helmRoot.add(finialGlowRing);

        const crestPlumePivot = markNamedPart(mountPivotAtLocal('crest_plume_pivot', helmRoot, [0, finialBaseY + 0.040 * S, 0], {
            role: 'plume_sway',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-28, 28], z: [-22, 22] }
        }));

        const plumePts = [
            [0, -0.010 * S, 0],
            [0, 0.056 * S, -0.022 * S],
            [0, 0.088 * S, -0.095 * S],
            [0, 0.042 * S, -0.185 * S],
            [0, -0.058 * S, -0.242 * S],
            [0, -0.155 * S, -0.258 * S]
        ];
        const plumeRadii = [0.015 * S, 0.034 * S, 0.042 * S, 0.038 * S, 0.028 * S, 0.010 * S];
        makeSkinnedTube('helm_plume_mesh', plumePts, plumeRadii, matPlume, {
            boneCount: 3,
            bonePrefix: 'plume',
            parent: crestPlumePivot,
            pinRoot: true,
            ignoreGroundAlign: true,
            tubularSeg: lodSeg(18, 12),
            radialSeg: 8,
            profile: 'ribbon',
            aspect: 1.45,
            normalHint: [0, 1, 0]
        });
    }

    if (hasAventail) {
        const barPts = [];
        for (let i = 0; i <= 8; i++) {
            const az = 122 + (i / 8) * 116;
            barPts.push(evalHelmPt(az, 4, 0.006 * S));
        }
        helmRoot.add(markNamedPart(makeMesh(
            'aventail_vervelle_bar',
            makeTaperedTube(barPts, 0.009 * S, 14, 6, {
                profile: 'd_trim',
                aspect: 1.3,
                normalHint: [0, 1, 0]
            }),
            matBrass
        )));

        const lameAngles = [132, 156, 180, 204, 228];
        for (let i = 0; i < lameAngles.length; i++) {
            const az = lameAngles[i];
            const azRad = (az * Math.PI) / 180;
            const anchor = evalHelmPt(az, 2, 0.005 * S);
            const lameGroup = makeGroup(`aventail_lame_grp_${i}`);
            lameGroup.position.set(anchor[0], anchor[1], anchor[2]);
            lameGroup.rotation.y = azRad;

            const lameMail = makeMesh(
                `aventail_lame_${i}`,
                makeCurvedPatch(0.082 * S, 0.125 * S, 0.013 * S, 0.012 * S, 0.008 * S, { segX: 6, segY: 6, oval: 0.25 }),
                matMail
            );
            lameMail.position.set(0, -0.058 * S, 0.008 * S);
            lameMail.rotation.x = -0.14;
            lameGroup.add(lameMail);

            const lameLeather = makeMesh(
                `aventail_liner_${i}`,
                makeCurvedPatch(0.072 * S, 0.115 * S, 0.007 * S, 0.010 * S, 0.006 * S, { segX: 4, segY: 4, oval: 0.25 }),
                matLeather
            );
            lameLeather.position.set(0, -0.056 * S, -0.002 * S);
            lameLeather.rotation.x = -0.14;
            lameGroup.add(lameLeather);

            const vervelle = makeMesh(`aventail_vervelle_${i}`, rRivetGeo, matBrass);
            vervelle.position.set(0, 0.002 * S, 0.014 * S);
            lameGroup.add(vervelle);

            helmRoot.add(lameGroup);
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'flatten_crown'
    });

    addCollider({
        name: 'col_helm_dome',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.headCenterY + 0.08 * S, 0],
        radius: Math.max(L.innerRx, L.innerRz) * 1.18,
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