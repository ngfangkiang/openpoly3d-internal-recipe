// Asset: sallet_visor_helmet | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Gothic Late-Medieval Sallet Helmet with Hinged Pointed Visor, Lobster-Tail Nape & Optional Plume/Bevor
// Archetype: #5 wearable_accessory | Rig: hinge_mechanism | Pivot: attach-point (locked)

export const meta = {
    id: 'sallet_visor_helmet',
    name: 'Sallet Visor Helmet',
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
    affordances: ['equippable_head', 'hinged_visor', 'medieval_armor'],
    sceneTags: ['helmet', 'sallet', 'visor', 'knight', 'medieval', 'paladin', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gothic_steel', options: ['gothic_steel', 'royal_gilded', 'blackened_iron'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.12, step: 0.04 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasPlume: { type: 'boolean', group: 'structure', default: true },
        hasBevor: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Gothic Steel Hero',
            values: { colorway: 'gothic_steel', fitClearance: 1.0, openAmount: 0.0, hasPlume: true, hasBevor: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Infantry Sallet',
            values: { colorway: 'gothic_steel', fitClearance: 0.92, openAmount: 0.0, hasPlume: false, hasBevor: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Royal Jousting Full Plate',
            values: { colorway: 'royal_gilded', fitClearance: 1.08, openAmount: 0.0, hasPlume: true, hasBevor: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Watch Visor Raised',
            values: { colorway: 'blackened_iron', fitClearance: 1.0, openAmount: 0.75, hasPlume: true, hasBevor: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Parade Bevor',
            values: { colorway: 'royal_gilded', fitClearance: 1.04, openAmount: 1.0, hasPlume: false, hasBevor: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['paladin_kite_shield', 'gothic_plate_pauldron', 'knight_heraldic_cape', 'longsword_steel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gothic_steel', 'royal_gilded', 'blackened_iron'], 'gothic_steel');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.12, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasPlume = options.hasPlume !== undefined ? Boolean(options.hasPlume) : true;
    const hasBevor = options.hasBevor !== undefined ? Boolean(options.hasBevor) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasPlume, hasBevor, nightMode, scale: S });

    const PALETTES = {
        gothic_steel: {
            steel: '#B8C4D0',
            trim: '#D4A24C',
            darkIron: '#3A414A',
            leather: '#5A3A22',
            plume: '#C93B4B',
            glow: '#FF9E2C'
        },
        royal_gilded: {
            steel: '#CFD7E0',
            trim: '#E3B448',
            darkIron: '#454C56',
            leather: '#6E4726',
            plume: '#2F6FD6',
            glow: '#00E5FF'
        },
        blackened_iron: {
            steel: '#4B525E',
            trim: '#C9963B',
            darkIron: '#2A2F37',
            leather: '#432A18',
            plume: '#8E2938',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gothic_steel;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const headHVal = 0.42 * S;
    const clr = evalWearableClearance('helmet', {
        headH: headHVal,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const headCenterYVal = -headHVal * 0.48;
    const baseExpand = Math.max(1.12, (clr.innerRx || headHVal * 0.46) / (headHVal * 0.41)) * fitClearance;
    const trunnionXVal = (clr.innerRx || headHVal * 0.48) * 1.06;
    const trunnionYRel = 0.015 * headHVal;
    const trunnionZRel = 0.055 * headHVal;

    const L = strictLayout({
        S,
        headH: headHVal,
        headCenterY: headCenterYVal,
        expand: clamp(baseExpand, 1.10, 1.26, 1.14),
        wallThick: 0.018 * S,
        trunnionX: trunnionXVal,
        trunnionYRel,
        trunnionZRel,
        trunnionYWorld: headCenterYVal + trunnionYRel,
        rTrunnion: 0.022 * S,
        rRivet: 0.0075 * S,
        rMedallion: 0.024 * S,
        rPlumeBase: 0.018 * S,
        plumeBaseY: headCenterYVal + headHVal * 0.56,
        plumeBaseZ: -headHVal * 0.24,
        openAngleRad: openAmount * (74 * Math.PI / 180)
    });

    const matSteel = makeMat('mat_sallet_steel', 'primary_surface', {
        color: pal.steel,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microTexture: true,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_sallet_brass', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matDarkIron = makeMat('mat_sallet_iron', 'secondary_trim', {
        color: pal.darkIron,
        roughness: 0.44,
        metalness: 0.50,
        hdrMetalness: 0.84
    });
    const matLeather = makeMat('mat_sallet_leather', 'wood_natural', {
        color: pal.leather,
        roughness: 0.76,
        metalness: 0.03,
        microTexture: true,
        microKind: 'leather'
    });
    const matPlume = makeMat('mat_sallet_plume', 'cloth_accent', {
        color: pal.plume,
        roughness: 0.78,
        metalness: 0.02,
        microTexture: true,
        microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_sallet_glow', 'emissive_core', {
        color: pal.glow,
        roughness: 0.12,
        metalness: 0.12,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matBrowDecal = makeCanvasDecal('mat_sallet_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.darkIron,
            primaryColor: pal.trim,
            accentColor: pal.plume,
            transparentBg: false
        });
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.42
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gothic_steel;
        if (matByName.mat_sallet_steel) matByName.mat_sallet_steel.color.set(p.steel);
        if (matByName.mat_sallet_brass) matByName.mat_sallet_brass.color.set(p.trim);
        if (matByName.mat_sallet_iron) matByName.mat_sallet_iron.color.set(p.darkIron);
        if (matByName.mat_sallet_leather) matByName.mat_sallet_leather.color.set(p.leather);
        if (matByName.mat_sallet_plume) matByName.mat_sallet_plume.color.set(p.plume);
        if (matByName.mat_sallet_glow) {
            matByName.mat_sallet_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_sallet_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_sallet_glow, p.glow, 1.45);
        }
    });

    const helmCfg = {
        style: 'combat_helm',
        expand: L.expand,
        crownExpand: L.expand * 1.03,
        sideExpand: L.expand * 1.01,
        backExpand: L.expand * 1.05,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 26,
        faceBotElevDeg: -28,
        aperturePower: 2.2,
        chinGuard: false,
        crownRidge: 0.026 * S,
        cheekDropDeg: 24,
        napeDropDeg: 38,
        browPeak: 0.016 * S,
        browOverhang: 0.020 * S,
        napeFlare: 0.068 * S
    };

    const skullGroup = makeGroup('sallet_skull_group');
    skullGroup.position.set(0, L.headCenterY, 0);
    animGroup.add(skullGroup);

    const skullShell = markNamedPart(makeMesh('sallet_skull_shell', makeHelmetShell(L.headH, helmCfg), matSteel));
    skullGroup.add(skullShell);

    const combPts = [];
    const combRadii = [];
    const combElevs = [34, 52, 72, 90, 68, 42, 16];
    const combAzs = [0, 0, 0, 0, 180, 180, 180];
    for (let i = 0; i < combElevs.length; i++) {
        const pt = evalVinylHeadPoint(L.headH, combAzs[i], combElevs[i], L.headH * 0.072 * fitClearance);
        combPts.push(pt);
        const midWeight = Math.sin((i / (combElevs.length - 1)) * Math.PI);
        combRadii.push((0.012 + 0.014 * midWeight) * S);
    }
    const combMesh = markNamedPart(makeMesh('sallet_comb_crest', makeTaperedTube(combPts, combRadii, 16, 8, {
        profile: 'd_trim', aspect: 1.55, normalHint: [0, 1, 0]
    }), matSteel));
    skullGroup.add(combMesh);

    const combTrimPts = combPts.map((p, idx) => [p[0], p[1] + (idx === 3 ? 0.016 * S : 0.010 * S), p[2] + (idx < 3 ? 0.008 * S : -0.008 * S)]);
    const combTrimMesh = makeMesh('sallet_comb_trim', makeTaperedTube(combTrimPts, 0.0065 * S, 16, 6), matTrim);
    skullGroup.add(combTrimMesh);

    const browBandPts = [];
    for (let i = -4; i <= 4; i++) {
        const az = i * 15;
        const el = 29 + (1 - Math.abs(i) / 4) * 5;
        browBandPts.push(evalVinylHeadPoint(L.headH, az, el, L.headH * 0.075 * fitClearance));
    }
    const browBand = markNamedPart(makeMesh('sallet_brow_band', makeTaperedTube(browBandPts, 0.0095 * S, 14, 8, {
        profile: 'strap', aspect: 0.65, normalHint: [0, 1, 0]
    }), matTrim));
    skullGroup.add(browBand);

    const browMountPt = evalVinylHeadPoint(L.headH, 0, 36, L.headH * 0.082 * fitClearance);
    const browMedallionGeo = makeLatheProfile([
        [0, -0.006 * S],
        [L.rMedallion, -0.006 * S],
        [L.rMedallion * 1.04, 0.002 * S],
        [L.rMedallion * 0.88, 0.008 * S],
        [0, 0.008 * S]
    ], 14);
    browMedallionGeo.rotateX(Math.PI * 0.5);
    const browMedallion = markNamedPart(makeMesh('sallet_brow_medallion', browMedallionGeo, matTrim));
    browMedallion.position.set(browMountPt[0], browMountPt[1], browMountPt[2]);
    browMedallion.rotation.x = -0.32;
    skullGroup.add(browMedallion);

    mountSurfaceDecal('sallet_heraldry_decal', browMedallion, matBrowDecal, [L.rMedallion * 1.65, L.rMedallion * 1.65], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    const tailLameCfg = [
        { yOff: -0.045 * S, zOff: -0.175 * S, w: 0.255 * S, h: 0.072 * S, tilt: 0.42, thick: 0.014 * S },
        { yOff: -0.095 * S, zOff: -0.215 * S, w: 0.275 * S, h: 0.078 * S, tilt: 0.56, thick: 0.013 * S },
        { yOff: -0.145 * S, zOff: -0.262 * S, w: 0.290 * S, h: 0.086 * S, tilt: 0.72, thick: 0.012 * S }
    ];
    for (let i = 0; i < tailLameCfg.length; i++) {
        const cfg = tailLameCfg[i];
        const lameGeo = makeCurvedPatch(cfg.w, cfg.h, cfg.thick, -1.65, -0.35, { segX: 12, segY: 4, oval: 0.32 });
        const lameMesh = markNamedPart(makeMesh(`sallet_tail_lame_${i + 1}`, lameGeo, matSteel));
        lameMesh.position.set(0, cfg.yOff, cfg.zOff);
        lameMesh.rotation.x = cfg.tilt;
        skullGroup.add(lameMesh);

        for (const sideSgn of [-1, 1]) {
            const rv = makeMesh(`sallet_tail_rivet_${i + 1}_${sideSgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(L.rRivet, 8, 6), matTrim);
            rv.position.set(sideSgn * cfg.w * 0.34, cfg.yOff + 0.008 * S, cfg.zOff - 0.008 * S);
            skullGroup.add(rv);
        }
    }

    const tailSpine = makeMesh('sallet_tail_spine', makeTaperedTube([
        [0, -0.015 * S, -0.168 * S],
        [0, -0.092 * S, -0.224 * S],
        [0, -0.172 * S, -0.292 * S]
    ], [0.013 * S, 0.011 * S, 0.007 * S], 10, 8, { profile: 'd_trim', aspect: 1.2 }), matTrim);
    skullGroup.add(tailSpine);

    const linerPts = [];
    for (let i = 0; i <= 16; i++) {
        const ang = (i / 16) * Math.PI * 2;
        const rx = (clr.innerRx || L.headH * 0.45) * 0.96;
        const rz = (clr.innerRz || L.headH * 0.45) * 0.96;
        linerPts.push([Math.sin(ang) * rx, -L.headH * 0.16, Math.cos(ang) * rz]);
    }
    const innerLiner = markNamedPart(makeMesh('sallet_inner_liner', makeTaperedTube(linerPts, 0.014 * S, 20, 8, { closed: true }), matLeather));
    skullGroup.add(innerLiner);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bossGeo = makeLatheProfile([
            [0, -0.014 * S],
            [L.rTrunnion * 1.15, -0.014 * S],
            [L.rTrunnion * 1.15, 0.004 * S],
            [L.rTrunnion * 0.82, 0.012 * S],
            [L.rTrunnion * 0.42, 0.016 * S],
            [0, 0.016 * S]
        ], 12);
        bossGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        const boss = markNamedPart(makeMesh(`trunnion_boss_${tag}`, bossGeo, matTrim));
        boss.position.set(sgn * L.trunnionX, L.trunnionYRel, L.trunnionZRel);
        skullGroup.add(boss);

        const strap = makeMesh(`chin_strap_loop_${tag}`, makeRoundedBox(0.016 * S, 0.055 * S, 0.026 * S, 0.005 * S, 2, 2.2), matLeather);
        strap.position.set(sgn * (L.trunnionX - 0.024 * S), -L.headH * 0.25, 0.025 * S);
        strap.rotation.z = sgn * (0.14 + idx * 0.01);
        skullGroup.add(strap);
    }

    const latchPin = markNamedPart(makeMesh('visor_latch_r', makeRoundedBox(0.022 * S, 0.044 * S, 0.024 * S, 0.006 * S, 2, 2.4), matTrim));
    latchPin.position.set(-L.trunnionX * 0.96, -L.headH * 0.10, L.headH * 0.22);
    latchPin.rotation.y = 0.24;
    skullGroup.add(latchPin);

    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.trunnionYWorld, L.trunnionZRel], {
        role: 'visor_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));

    const visorOpenOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-L.openAngleRad, 0, 0] });

    const visorGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'tactical_armored',
        visorThick: 0.016 * S,
        domeBulge: 0.042 * S,
        keelRidge: 0.026 * S,
        browStep: 0.012 * S,
        noseNotch: 0.008 * S,
        visorBotElevDeg: -34,
        pivotOrigin: [0, L.trunnionYRel, L.trunnionZRel]
    });
    const visorPlate = markNamedPart(makeMesh('sallet_visor_plate', visorGeo, matSteel));
    visorOpenOffset.add(visorPlate);

    const slitPts = [];
    for (let i = -4; i <= 4; i++) {
        const az = i * 11;
        const pHead = evalVinylHeadPoint(L.headH, az, 4, L.headH * 0.125 * fitClearance);
        slitPts.push([pHead[0], pHead[1] - L.trunnionYRel, pHead[2] - L.trunnionZRel + (1 - Math.abs(i) / 4) * 0.016 * S]);
    }
    const ocularFrame = markNamedPart(makeMesh('visor_ocular_frame', makeTaperedTube(slitPts, 0.012 * S, 14, 8, {
        profile: 'strap', aspect: 0.58, normalHint: [0, 1, 0]
    }), matDarkIron));
    visorOpenOffset.add(ocularFrame);

    const glowPts = slitPts.map((p) => [p[0], p[1], p[2] + 0.005 * S]);
    const ocularGlow = markNamedPart(makeMesh('visor_ocular_glow', makeTaperedTube(glowPts, 0.0045 * S, 12, 6), matGlow, false));
    visorOpenOffset.add(ocularGlow);

    const visorRimPts = [];
    for (let i = -4; i <= 4; i++) {
        const az = i * 13;
        const pHead = evalVinylHeadPoint(L.headH, az, -29, L.headH * 0.118 * fitClearance);
        visorRimPts.push([pHead[0], pHead[1] - L.trunnionYRel, pHead[2] - L.trunnionZRel + (1 - Math.abs(i) / 4) * 0.014 * S]);
    }
    const visorBrassTrim = makeMesh('visor_brass_trim', makeTaperedTube(visorRimPts, 0.0085 * S, 14, 6), matTrim);
    visorOpenOffset.add(visorBrassTrim);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armEnd = [sgn * L.trunnionX * 0.96, 0, 0];
        const armStart = [sgn * L.trunnionX * 0.86, -0.02 * S, 0.11 * S];
        const visorArm = makeMesh(`visor_hinge_arm_${tag}`, makeTaperedTube([armEnd, armStart], [0.013 * S, 0.011 * S], 6, 8, {
            profile: 'strap', aspect: 0.55
        }), matSteel);
        visorOpenOffset.add(visorArm);

        for (let b = 0; b < 3; b++) {
            const pBreath = evalVinylHeadPoint(L.headH, sgn * (28 + b * 9), -14 - b * 2, L.headH * 0.118 * fitClearance);
            const vent = makeMesh(`visor_vent_${tag}_${b + 1}`, makeRoundedBox(0.009 * S, 0.020 * S, 0.010 * S, 0.003 * S, 2, 2.2), matDarkIron);
            vent.position.set(pBreath[0], pBreath[1] - L.trunnionYRel, pBreath[2] - L.trunnionZRel);
            vent.rotation.y = sgn * (0.45 + b * 0.12);
            visorOpenOffset.add(vent);
        }
    }

    const rPeg = 0.009 * S;
    const pegGeo = makeLatheProfile([
        [0, 0],
        [rPeg * 0.75, 0],
        [rPeg * 0.65, 0.018 * S],
        [rPeg * 1.15, 0.024 * S],
        [rPeg * 0.95, 0.032 * S],
        [0, 0.032 * S]
    ], 10);
    pegGeo.rotateZ(Math.PI * 0.5);
    const liftPeg = markNamedPart(makeMesh('visor_lift_peg_r', pegGeo, matTrim));
    const pegAnchor = evalVinylHeadPoint(L.headH, -44, -18, L.headH * 0.112 * fitClearance);
    liftPeg.position.set(pegAnchor[0], pegAnchor[1] - L.trunnionYRel, pegAnchor[2] - L.trunnionZRel);
    visorOpenOffset.add(liftPeg);

    if (hasPlume) {
        const cupGeo = makeLatheProfile([
            [0, -0.012 * S],
            [L.rPlumeBase * 1.15, -0.012 * S],
            [L.rPlumeBase * 0.95, 0.016 * S],
            [L.rPlumeBase * 1.35, 0.036 * S],
            [L.rPlumeBase * 1.10, 0.042 * S],
            [0, 0.042 * S]
        ], 12);
        const plumeCup = markNamedPart(makeMesh('plume_holder_cup', cupGeo, matTrim));
        plumeCup.position.set(0, L.plumeBaseY - 0.012 * S, L.plumeBaseZ);
        plumeCup.rotation.x = -0.36;
        animGroup.add(plumeCup);

        const plumePivot = markNamedPart(makeBonePivot('crest_plume_pivot', animGroup, [0, L.plumeBaseY + 0.016 * S, L.plumeBaseZ - 0.006 * S], {
            role: 'plume_sway',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-35, 35], z: [-30, 30] }
        }));

        const plumePts = [
            [0, -0.012 * S, 0],
            [0, 0.085 * S, -0.055 * S],
            [0, 0.125 * S, -0.155 * S],
            [0, 0.065 * S, -0.255 * S],
            [0, -0.045 * S, -0.325 * S]
        ];
        const plumeRadii = [0.014 * S, 0.036 * S, 0.042 * S, 0.030 * S, 0.010 * S];
        const plumeRig = makeSkinnedTube('sallet_crest_plume', plumePts, plumeRadii, matPlume, {
            boneCount: 3,
            bonePrefix: 'plume',
            parent: plumePivot,
            pinRoot: true,
            tubularSeg: 18,
            radialSeg: 10,
            profile: 'ribbon',
            aspect: 1.55,
            normalHint: [0, 1, 0]
        });
        markNamedPart(plumeRig.mesh);
    }

    if (hasBevor) {
        const bevorGroup = makeGroup('sallet_bevor_group');
        bevorGroup.position.set(0, L.headCenterY - L.headH * 0.44, L.headH * 0.24);
        animGroup.add(bevorGroup);

        const bevorPlate = markNamedPart(makeMesh('sallet_bevor_plate', makeCurvedPatch(0.24 * S, 0.115 * S, 0.016 * S, 1.85, 0.45, {
            segX: 12, segY: 5, oval: 0.28
        }), matSteel));
        bevorPlate.rotation.x = 0.24;
        bevorGroup.add(bevorPlate);

        const bevorRim = makeMesh('sallet_bevor_rim', makeTaperedTube([
            [-0.112 * S, 0.038 * S, -0.038 * S],
            [-0.062 * S, 0.050 * S, 0.008 * S],
            [0, 0.055 * S, 0.022 * S],
            [0.062 * S, 0.050 * S, 0.008 * S],
            [0.112 * S, 0.038 * S, -0.038 * S]
        ], 0.008 * S, 12, 6), matTrim);
        bevorGroup.add(bevorRim);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bStrap = makeMesh(`bevor_strap_${tag}`, makeTaperedTube([
                [sgn * 0.112 * S, 0.025 * S, -0.040 * S],
                [sgn * (L.trunnionX * 0.88), 0.055 * S, -0.145 * S]
            ], 0.011 * S, 8, 6, { profile: 'strap', aspect: 0.5 }), matLeather);
            bevorGroup.add(bStrap);
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'hide_hair'
    });
    addSocket('plume_mount', animGroup, [0, L.plumeBaseY + 0.028 * S, L.plumeBaseZ], [-0.36, 0, 0], {
        accepts: ['vfx_status']
    });

    addCollider({
        name: 'col_sallet_dome',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.headCenterY + 0.02 * S, -0.04 * S],
        halfExtents: [0.22 * S, 0.22 * S, 0.28 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_sallet_visor',
        type: 'box',
        parentNode: visorPivot,
        center: [0, -0.02 * S, 0.14 * S],
        halfExtents: [0.19 * S, 0.11 * S, 0.12 * S],
        layer: 'equipment'
    });
    if (hasBevor) {
        addCollider({
            name: 'col_sallet_bevor',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.headCenterY - L.headH * 0.44, L.headH * 0.22],
            halfExtents: [0.14 * S, 0.07 * S, 0.09 * S],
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