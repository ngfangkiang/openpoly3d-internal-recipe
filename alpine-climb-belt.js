// Asset: alpine_climb_belt | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Alpine climbing harness & utility belt with quick-release cam buckle, lumbar chalk bag,
// articulated gear carabiners, optional sit-harness leg loops, and coiled rope accent.

export const meta = {
    id: 'alpine_climb_belt',
    name: 'Alpine Climb Belt',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.42,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_waist', 'quick_release_buckle', 'openable_chalk_bag', 'gear_loops'],
    sceneTags: ['climbing', 'belt', 'harness', 'wearable', 'outdoor', 'adventure'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'alpine_orange',
            options: ['alpine_orange', 'glacier_cobalt', 'summit_olive']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasLegLoops: { type: 'boolean', group: 'structure', default: true },
        hasRopeCoil: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Alpine Summit Harness',
            values: { colorway: 'alpine_orange', fitClearance: 1.0, openAmount: 0.0, hasLegLoops: true, hasRopeCoil: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Boulder Waist Belt',
            values: { colorway: 'alpine_orange', fitClearance: 0.9, openAmount: 0.0, hasLegLoops: false, hasRopeCoil: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Expedition Rig',
            values: { colorway: 'glacier_cobalt', fitClearance: 1.15, openAmount: 0.5, hasLegLoops: true, hasRopeCoil: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ascent Open',
            values: { colorway: 'glacier_cobalt', fitClearance: 1.05, openAmount: 1.0, hasLegLoops: true, hasRopeCoil: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Via Ferrata Olive',
            values: { colorway: 'summit_olive', fitClearance: 1.0, openAmount: 0.25, hasLegLoops: false, hasRopeCoil: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['alpine_ice_axe', 'climbing_helmet_lamp', 'expedition_pack', 'grappling_hook_launcher'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLoftSurface, makeTaperedTube, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_orange', 'glacier_cobalt', 'summit_olive'], 'alpine_orange');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasLegLoops = options.hasLegLoops !== undefined ? Boolean(options.hasLegLoops) : true;
    const hasRopeCoil = options.hasRopeCoil !== undefined ? Boolean(options.hasRopeCoil) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasLegLoops, hasRopeCoil, nightMode, scale: S });

    const PALETTES = {
        alpine_orange: {
            belt: '#343B46',
            webbing: '#D95D2B',
            trim: '#5A3A22',
            metal: '#B8C4D0',
            anodized: '#E28A2B',
            rope: '#E6D6B8',
            beacon: '#FF9E2C'
        },
        glacier_cobalt: {
            belt: '#2E3644',
            webbing: '#2F6FD6',
            trim: '#3D4859',
            metal: '#C4D0DC',
            anodized: '#38B6FF',
            rope: '#F0E6D2',
            beacon: '#00E5FF'
        },
        summit_olive: {
            belt: '#3B4236',
            webbing: '#4D7C52',
            trim: '#6B482B',
            metal: '#A6B0B8',
            anodized: '#D4A24C',
            rope: '#DFC79C',
            beacon: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_orange;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const baseHalfW = Math.max(0.165, (clr.torsoHalfW || 0.175) * 0.96);
    const baseHalfD = Math.max(0.135, (clr.torsoDepth || 0.28) * 0.52);

    const L = strictLayout({
        S,
        waistRx: baseHalfW * fitClearance * S,
        waistRz: baseHalfD * fitClearance * S,
        beltFrontH: 0.082 * S,
        beltLumbarH: 0.118 * S,
        beltThick: 0.032 * S,
        webbingH: 0.044 * S,
        webbingThick: 0.012 * S,
        buckleW: 0.088 * S,
        buckleH: 0.064 * S,
        buckleD: 0.026 * S,
        rBagTop: 0.062 * S,
        rBagBot: 0.050 * S,
        bagH: 0.148 * S,
        legOffsetX: baseHalfW * fitClearance * 0.56 * S,
        legLoopY: -0.215 * S,
        legRx: 0.086 * fitClearance * S,
        legRz: 0.092 * fitClearance * S,
        legBandH: 0.058 * S,
        legBandThick: 0.022 * S,
        rCarabinerWire: 0.0075 * S,
        rRopeWire: 0.011 * S
    });

    const matBelt = makeMat('mat_belt_pad', 'primary_surface', {
        color: pal.belt, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWebbing = makeMat('mat_webbing', 'cloth_accent', {
        color: pal.webbing, roughness: 0.68, metalness: 0.03, microKind: 'cloth'
    });
    const matTrim = makeMat('mat_belt_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_buckle_alloy', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAnodized = makeMat('mat_anodized_gear', 'metal_hardware', {
        color: pal.anodized, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRope = makeMat('mat_climb_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.86, metalness: 0.01, microKind: 'woven_basket'
    });
    const matChalk = makeMat('mat_chalk_powder', 'stone_mineral', {
        color: '#F4F7FA', roughness: 0.90, metalness: 0.0
    });
    const matBeacon = makeMat('mat_safety_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.10,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matBuckleBadge = makeCanvasDecal('mat_buckle_badge', (ctx, w, h) => {
        ctx.fillStyle = '#232830';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.anodized;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#EEF4FA';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('22kN · EN12277', w * 0.5, h * 0.42, w - 36);
        ctx.fillStyle = pal.anodized;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('ALPINE LOCK', w * 0.5, h * 0.74, w - 40);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.25, transparent: false });

    const matChalkPatch = makeCanvasDecal('mat_chalk_patch', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#262C36';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.webbing;
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = '#F2F6FA';
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.68);
        ctx.lineTo(w * 0.44, h * 0.30);
        ctx.lineTo(w * 0.58, h * 0.54);
        ctx.lineTo(w * 0.67, h * 0.40);
        ctx.lineTo(w * 0.78, h * 0.68);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.anodized;
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SUMMIT', w * 0.5, h * 0.79, w * 0.68);
    }, { size: 256, roughness: 0.74, metalness: 0.02, clipCircle: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_orange;
        if (matByName.mat_belt_pad) matByName.mat_belt_pad.color.set(p.belt);
        if (matByName.mat_webbing) matByName.mat_webbing.color.set(p.webbing);
        if (matByName.mat_belt_trim) matByName.mat_belt_trim.color.set(p.trim);
        if (matByName.mat_buckle_alloy) matByName.mat_buckle_alloy.color.set(p.metal);
        if (matByName.mat_anodized_gear) matByName.mat_anodized_gear.color.set(p.anodized);
        if (matByName.mat_climb_rope) matByName.mat_climb_rope.color.set(p.rope);
        if (matByName.mat_safety_beacon) {
            matByName.mat_safety_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_safety_beacon, p.beacon, 0.22);
            setNightEmissive(matByName.mat_safety_beacon, p.beacon, 1.45);
        }
    });

    const beltRoot = markNamedPart(makeGroup('climb_belt_body'));
    animGroup.add(beltRoot);

    const roundedRectProfile = [
        [-0.46, -0.34], [-0.34, -0.48], [0.34, -0.48], [0.46, -0.34],
        [0.48, 0.34], [0.34, 0.48], [-0.34, 0.48], [-0.46, 0.34]
    ];

    const ringCount = 24;
    const beltPath = [];
    const beltStations = [];
    const webPath = [];
    const webStations = [];
    const topPipePath = [];
    const botPipePath = [];

    for (let i = 0; i < ringCount; i++) {
        const t = i / ringCount;
        const a = t * Math.PI * 2;
        const cosA = Math.cos(a);
        const sinA = Math.sin(a);
        const lumbarWeight = Math.max(0, -sinA);
        const hHere = L.beltFrontH + (L.beltLumbarH - L.beltFrontH) * lumbarWeight * lumbarWeight;
        const thickHere = L.beltThick * (1.0 + 0.22 * lumbarWeight);

        beltPath.push([L.waistRx * cosA, 0.008 * S * lumbarWeight, L.waistRz * sinA]);
        beltStations.push({ t, profile: roundedRectProfile, scaleX: hHere, scaleY: thickHere });

        const webOut = thickHere * 0.5 + L.webbingThick * 0.42;
        webPath.push([(L.waistRx + webOut) * cosA, 0.004 * S * lumbarWeight, (L.waistRz + webOut) * sinA]);
        webStations.push({ t, profile: roundedRectProfile, scaleX: L.webbingH, scaleY: L.webbingThick });

        const pipeOut = thickHere * 0.34;
        topPipePath.push([(L.waistRx + pipeOut) * cosA, hHere * 0.48 + 0.008 * S * lumbarWeight, (L.waistRz + pipeOut) * sinA]);
        botPipePath.push([(L.waistRx + pipeOut) * cosA, -hHere * 0.48 + 0.008 * S * lumbarWeight, (L.waistRz + pipeOut) * sinA]);
    }

    const waistPadMesh = markNamedPart(makeMesh('waist_belt_pad', makeLoftSurface(beltPath, beltStations, {
        tubularSeg: 32, radialSeg: 8, closed: true, normalHint: [0, 1, 0]
    }), matBelt));
    const waistWebMesh = markNamedPart(makeMesh('waist_webbing_strap', makeLoftSurface(webPath, webStations, {
        tubularSeg: 32, radialSeg: 8, closed: true, normalHint: [0, 1, 0]
    }), matWebbing));
    const topPipeMesh = makeMesh('waist_piping_top', makeTaperedTube(topPipePath, 0.0075 * S, 32, 6, { closed: true }), matTrim);
    const botPipeMesh = makeMesh('waist_piping_bot', makeTaperedTube(botPipePath, 0.0075 * S, 32, 6, { closed: true }), matTrim);
    beltRoot.add(waistPadMesh, waistWebMesh, topPipeMesh, botPipeMesh);

    const frontZ = L.waistRz + L.beltThick * 0.5 + L.webbingThick * 0.85;
    const buckleFrame = markNamedPart(makeMesh(
        'front_buckle_frame',
        makeRecessedPanel(L.buckleW, L.buckleH, L.buckleD, 0.012 * S, 0.008 * S, 0.005 * S, { upAxis: '+z' }),
        matMetal
    ));
    buckleFrame.position.set(0, 0.004 * S, frontZ + L.buckleD * 0.28);
    beltRoot.add(buckleFrame);

    mountSurfaceDecal('buckle_spec_decal', buckleFrame, matBuckleBadge, [L.buckleW * 0.72, L.buckleH * 0.46], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, offsetUV: [0, 0.004 * S], conformToSurface: 'auto', parent: beltRoot
    });

    for (const sgn of [-1, 1]) {
        const keeper = makeMesh(
            `buckle_strap_keeper_${sgn < 0 ? 'r' : 'l'}`,
            makeRoundedBox(0.020 * S, L.webbingH * 1.18, 0.024 * S, 0.005 * S, 2, 2.4),
            matTrim
        );
        keeper.position.set(sgn * (L.buckleW * 0.62), 0.002 * S, frontZ + 0.004 * S);
        beltRoot.add(keeper);
    }

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', beltRoot, [0, -L.buckleH * 0.24, frontZ + L.buckleD * 0.55], {
        role: 'buckle_cam_lever',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-48, 0] },
        defaultOpenRatio: openAmount
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.72, 0, 0] });
    const leverTab = markNamedPart(makeMesh(
        'buckle_cam_tab',
        makeRoundedBox(L.buckleW * 0.62, L.buckleH * 0.44, 0.014 * S, 0.004 * S, 2, 2.4),
        matAnodized
    ));
    leverTab.position.set(0, L.buckleH * 0.16, 0.005 * S);
    const leverPin = makeMesh(
        'buckle_cam_pin',
        makeRoundedBox(L.buckleW * 0.78, 0.010 * S, 0.010 * S, 0.003 * S, 2, 2.3),
        matMetal
    );
    leverOffset.add(leverTab, leverPin);

    const belayPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        belayPts.push([0, -0.052 * S + Math.cos(a) * 0.056 * S, frontZ + 0.010 * S + Math.sin(a) * 0.024 * S]);
    }
    const belayLoop = markNamedPart(makeMesh(
        'front_belay_loop',
        makeTaperedTube(belayPts, 0.011 * S, 20, 8, { closed: true, profile: 'strap', aspect: 0.65 }),
        matAnodized
    ));
    const tieInBridge = makeMesh(
        'front_tie_in_bridge',
        makeRoundedBox(0.036 * S, 0.034 * S, 0.026 * S, 0.007 * S, 2, 2.4),
        matBelt
    );
    tieInBridge.position.set(0, -0.022 * S, frontZ - 0.002 * S);
    beltRoot.add(belayLoop, tieInBridge);

    const bagCenterZ = -(L.waistRz + L.beltThick * 0.65 + L.rBagTop * 0.72);
    const bagCenterY = -0.028 * S;
    const chalkBagGroup = markNamedPart(makeGroup('rear_chalk_bag_group'));
    chalkBagGroup.position.set(0, bagCenterY, bagCenterZ);
    beltRoot.add(chalkBagGroup);

    const bagProfile = [
        [0, -L.bagH * 0.5],
        [L.rBagBot * 0.76, -L.bagH * 0.5],
        [L.rBagBot, -L.bagH * 0.34],
        [L.rBagTop * 0.96, L.bagH * 0.20],
        [L.rBagTop, L.bagH * 0.44],
        [L.rBagTop * 0.86, L.bagH * 0.5],
        [0, L.bagH * 0.5]
    ];
    const chalkBagMesh = markNamedPart(makeMesh(
        'chalk_bag_body',
        makeLatheProfile(bagProfile, 20, [1.06, 1.0, 0.92]),
        matBelt
    ));
    const chalkBagBand = makeMesh(
        'chalk_bag_trim_band',
        makeLatheProfile([
            [0, L.bagH * 0.24],
            [L.rBagTop * 1.04, L.bagH * 0.24],
            [L.rBagTop * 1.06, L.bagH * 0.45],
            [0, L.bagH * 0.45]
        ], 20, [1.06, 1.0, 0.92]),
        matWebbing
    );
    const chalkMound = makeMesh(
        'chalk_powder_core',
        makeLatheProfile([
            [0, L.bagH * 0.36],
            [L.rBagTop * 0.74, L.bagH * 0.38],
            [L.rBagTop * 0.42, L.bagH * 0.49],
            [0, L.bagH * 0.52]
        ], 14, [1.0, 1.0, 0.88]),
        matChalk
    );
    chalkBagGroup.add(chalkBagMesh, chalkBagBand, chalkMound);

    mountSurfaceDecal('chalk_bag_emblem', chalkBagMesh, matChalkPatch, [L.rBagTop * 1.12, L.rBagTop * 1.12], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -0.012 * S], conformToSurface: 'auto', parent: chalkBagGroup
    });

    for (const sgn of [-1, 1]) {
        const bagStrap = makeStrutBetween(
            `chalk_bag_strap_${sgn < 0 ? 'r' : 'l'}`,
            [sgn * 0.036 * S, 0.032 * S, -L.waistRz - 0.006 * S],
            [sgn * 0.034 * S, bagCenterY + L.bagH * 0.34, bagCenterZ + L.rBagTop * 0.62],
            [0.011 * S, 0.010 * S],
            matTrim,
            { embed: 0.014 * S, parent: beltRoot }
        );
        const bagRivet = makeMesh(
            `chalk_bag_clip_${sgn < 0 ? 'r' : 'l'}`,
            makeRoundedBox(0.018 * S, 0.022 * S, 0.016 * S, 0.004 * S, 2, 2.3),
            matMetal
        );
        bagRivet.position.set(sgn * 0.035 * S, 0.030 * S, -L.waistRz - L.beltThick * 0.52);
        beltRoot.add(bagStrap, bagRivet);
    }

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', chalkBagGroup, [0, L.bagH * 0.48, -L.rBagTop * 0.84], {
        role: 'chalk_bag_flap',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-95, 0] },
        defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });
    const lidCap = markNamedPart(makeMesh(
        'chalk_bag_lid',
        makeRoundedBox(L.rBagTop * 2.10, 0.022 * S, L.rBagTop * 1.88, 0.009 * S, 2, 2.5),
        matTrim
    ));
    lidCap.position.set(0, 0.010 * S, L.rBagTop * 0.86);
    const lidTab = makeMesh(
        'chalk_bag_lid_pull',
        makeRoundedBox(0.030 * S, 0.012 * S, 0.026 * S, 0.004 * S, 2, 2.4),
        matAnodized
    );
    lidTab.position.set(0, 0.008 * S, L.rBagTop * 1.78);
    lidOffset.add(lidCap, lidTab);

    const beaconPod = markNamedPart(makeMesh(
        'lumbar_beacon_housing',
        makeRoundedBox(0.034 * S, 0.026 * S, 0.018 * S, 0.006 * S, 2, 2.4),
        matMetal
    ));
    beaconPod.position.set(0.072 * S, 0.036 * S, -(L.waistRz + L.beltThick * 0.58));
    const beaconLed = makeMesh(
        'lumbar_beacon_led',
        makeRoundedBox(0.020 * S, 0.012 * S, 0.010 * S, 0.004 * S, 2, 2.5),
        matBeacon,
        false
    );
    beaconLed.position.set(0.072 * S, 0.036 * S, -(L.waistRz + L.beltThick * 0.58 + 0.008 * S));
    beltRoot.add(beaconPod, beaconLed);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const loopPts = [];
        for (let i = 0; i <= 10; i++) {
            const u = i / 10;
            const ang = -0.34 + u * 0.68;
            const archOut = Math.sin(u * Math.PI) * 0.056 * S;
            const dropY = -Math.sin(u * Math.PI) * 0.022 * S;
            loopPts.push([
                sgn * (L.waistRx * Math.cos(ang) + L.beltThick * 0.42 + archOut),
                -0.012 * S + dropY,
                L.waistRz * Math.sin(ang)
            ]);
        }
        const gearLoop = markNamedPart(makeMesh(
            `gear_loop_${side}`,
            makeTaperedTube(loopPts, 0.0085 * S, 16, 7),
            matWebbing
        ));
        beltRoot.add(gearLoop);

        for (const zEnd of [-0.34, 0.34]) {
            const anchor = makeMesh(
                `gear_loop_anchor_${side}_${zEnd < 0 ? 'b' : 'f'}`,
                makeRoundedBox(0.022 * S, 0.028 * S, 0.022 * S, 0.005 * S, 2, 2.4),
                matTrim
            );
            anchor.position.set(
                sgn * (L.waistRx * Math.cos(zEnd) + L.beltThick * 0.42),
                -0.010 * S,
                L.waistRz * Math.sin(zEnd)
            );
            beltRoot.add(anchor);
        }

        const cHost = makeGroup(`carabiner_group_${side}`);
        cHost.position.set(sgn * (L.waistRx + L.beltThick * 0.42 + 0.052 * S), -0.036 * S, 0.012 * S);
        cHost.rotation.set(0.08, sgn * 0.14, sgn * 0.16);
        beltRoot.add(cHost);

        const cPts = [
            [0, 0.006 * S, -0.018 * S],
            [0, 0.012 * S, 0.016 * S],
            [0, -0.044 * S, 0.024 * S],
            [0, -0.072 * S, 0.006 * S],
            [0, -0.068 * S, -0.016 * S],
            [0, -0.028 * S, -0.022 * S],
            [0, 0.006 * S, -0.018 * S]
        ];
        const carabinerBody = markNamedPart(makeMesh(
            `carabiner_body_${side}`,
            makeTaperedTube(cPts, L.rCarabinerWire, 20, 7, { closed: true }),
            matAnodized
        ));
        const carabinerSleeve = makeMesh(
            `carabiner_screwlock_${side}`,
            makeRoundedBox(0.019 * S, 0.028 * S, 0.019 * S, 0.005 * S, 2, 2.4),
            matMetal
        );
        carabinerSleeve.position.set(0, -0.024 * S, 0.021 * S);
        cHost.add(carabinerBody, carabinerSleeve);
    }

    const descHost = makeGroup('figure_eight_descender_group');
    descHost.position.set(-(L.waistRx + L.beltThick * 0.42 + 0.046 * S), -0.042 * S, -0.046 * S);
    descHost.rotation.set(-0.12, -0.22, -0.20);
    beltRoot.add(descHost);

    const upperRingPts = [];
    const lowerRingPts = [];
    for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        upperRingPts.push([0, -0.018 * S + Math.cos(a) * 0.024 * S, Math.sin(a) * 0.024 * S]);
        lowerRingPts.push([0, -0.064 * S + Math.cos(a) * 0.032 * S, Math.sin(a) * 0.032 * S]);
    }
    const descUpper = markNamedPart(makeMesh('descender_upper_ring', makeTaperedTube(upperRingPts, 0.007 * S, 16, 6, { closed: true }), matMetal));
    const descLower = makeMesh('descender_lower_ring', makeTaperedTube(lowerRingPts, 0.008 * S, 18, 6, { closed: true }), matMetal);
    descHost.add(descUpper, descLower);

    if (hasRopeCoil) {
        const ropeGroup = markNamedPart(makeGroup('hip_rope_coil_group'));
        ropeGroup.position.set(L.waistRx + L.beltThick * 0.46 + 0.048 * S, -0.088 * S, -0.032 * S);
        ropeGroup.rotation.set(0.06, 0.18, 0.14);
        beltRoot.add(ropeGroup);

        for (let tIdx = 0; tIdx < 3; tIdx++) {
            const rPts = [];
            const xOff = (tIdx - 1) * 0.016 * S;
            for (let i = 0; i < 18; i++) {
                const a = (i / 18) * Math.PI * 2;
                rPts.push([xOff, Math.cos(a) * 0.072 * S, Math.sin(a) * 0.044 * S]);
            }
            const coilTurn = makeMesh(
                `rope_coil_turn_${tIdx + 1}`,
                makeTaperedTube(rPts, L.rRopeWire, 20, 7, { closed: true }),
                matRope
            );
            ropeGroup.add(coilTurn);
        }
        const ropeCinch = makeMesh(
            'rope_coil_cinch',
            makeRoundedBox(0.056 * S, 0.028 * S, 0.026 * S, 0.006 * S, 2, 2.4),
            matWebbing
        );
        ropeCinch.position.set(0, 0.064 * S, 0);
        ropeGroup.add(ropeCinch);
    }

    if (hasLegLoops) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const legPath = [];
            const legStations = [];
            for (let i = 0; i < 18; i++) {
                const t = i / 18;
                const a = t * Math.PI * 2;
                legPath.push([
                    sgn * L.legOffsetX + L.legRx * Math.cos(a),
                    L.legLoopY - 0.010 * S * Math.sin(a),
                    0.010 * S + L.legRz * Math.sin(a)
                ]);
                legStations.push({ t, profile: roundedRectProfile, scaleX: L.legBandH, scaleY: L.legBandThick });
            }
            const legLoopMesh = markNamedPart(makeMesh(
                `leg_loop_${side}`,
                makeLoftSurface(legPath, legStations, { tubularSeg: 24, radialSeg: 8, closed: true, normalHint: [0, 1, 0] }),
                matBelt
            ));
            const legBuckle = makeMesh(
                `leg_loop_buckle_${side}`,
                makeRoundedBox(0.028 * S, 0.036 * S, 0.018 * S, 0.005 * S, 2, 2.4),
                matMetal
            );
            legBuckle.position.set(sgn * (L.legOffsetX + L.legRx * 0.72), L.legLoopY, 0.010 * S + L.legRz * 0.68);
            legBuckle.rotation.y = sgn * 0.75;

            const frontRiser = makeStrutBetween(
                `leg_riser_front_${side}`,
                [sgn * 0.016 * S, -0.072 * S, frontZ + 0.004 * S],
                [sgn * (L.legOffsetX * 0.78), L.legLoopY + L.legBandH * 0.36, 0.010 * S + L.legRz * 0.88],
                [0.013 * S, 0.012 * S],
                matWebbing,
                { embed: 0.015 * S, parent: beltRoot }
            );
            const rearRiser = makeStrutBetween(
                `leg_riser_rear_${side}`,
                [sgn * (L.legOffsetX * 0.92), -0.020 * S, -L.waistRz * 0.92],
                [sgn * (L.legOffsetX * 0.96), L.legLoopY + L.legBandH * 0.36, 0.010 * S - L.legRz * 0.88],
                [0.011 * S, 0.010 * S],
                matTrim,
                { embed: 0.015 * S, parent: beltRoot }
            );
            beltRoot.add(legLoopMesh, legBuckle, frontRiser, rearRiser);
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('belt_pouch_l', beltRoot, [L.waistRx + L.beltThick * 0.5 + 0.055 * S, -0.036 * S, 0.012 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tool', 'prop_small']
    });
    addSocket('hip_holster_r', beltRoot, [-(L.waistRx + L.beltThick * 0.5 + 0.055 * S), -0.036 * S, 0.012 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['tool', 'prop_small']
    });
    addSocket('interior_socket', chalkBagGroup, [0, L.bagH * 0.32, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addCollider({
        name: 'col_waist_belt',
        type: 'box',
        parentNode: beltRoot,
        center: [0, 0, 0],
        halfExtents: [L.waistRx + L.beltThick + 0.04 * S, L.beltLumbarH * 0.58, L.waistRz + L.beltThick + 0.04 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_chalk_bag',
        type: 'capsule',
        parentNode: chalkBagGroup,
        center: [0, 0, 0],
        radius: L.rBagTop * 1.12,
        height: L.bagH * 1.10,
        axis: 'y',
        layer: 'equipment'
    });
    if (hasLegLoops) {
        addCollider({
            name: 'col_leg_loops',
            type: 'box',
            parentNode: beltRoot,
            center: [0, L.legLoopY, 0.010 * S],
            halfExtents: [L.legOffsetX + L.legRx + 0.02 * S, L.legBandH * 0.65, L.legRz + 0.02 * S],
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