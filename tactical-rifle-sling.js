// Asset: tactical_rifle_sling | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Cross-body tactical rifle sling with Cordura shoulder pad, quick-adjust cam slider, QD swivels & optional MOLLE pouch
// Rig: hinge_mechanism | Pivot: attach-point (locked) | 4-view studio polish

export const meta = {
    id: 'tactical_rifle_sling',
    name: 'Tactical Rifle Sling',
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
    affordances: ['equippable_back', 'quick_adjust_sling', 'weapon_carry'],
    sceneTags: ['tactical', 'military', 'sling', 'wearable', 'scifi_trooper', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_od', options: ['ranger_od', 'coyote_tan', 'night_ops'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        slingMode: { type: 'select', group: 'structure', default: 'two_point', options: ['two_point', 'single_point'] },
        hasUtilityPouch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ranger Two-Point',
            values: { colorway: 'ranger_od', pauldronsTier: 2, slingMode: 'two_point', hasUtilityPouch: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Single-Point',
            values: { colorway: 'coyote_tan', pauldronsTier: 1, slingMode: 'single_point', hasUtilityPouch: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Rig Deployed',
            values: { colorway: 'coyote_tan', pauldronsTier: 3, slingMode: 'two_point', hasUtilityPouch: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Strobe',
            values: { colorway: 'night_ops', pauldronsTier: 2, slingMode: 'two_point', hasUtilityPouch: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'CQB Single-Point',
            values: { colorway: 'night_ops', pauldronsTier: 2, slingMode: 'single_point', hasUtilityPouch: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_plate_carrier', 'modular_assault_rifle', 'tactical_ballistic_helmet', 'tactical_drop_leg_holster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_od', 'coyote_tan', 'night_ops'], 'ranger_od');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const slingMode = pick(options.slingMode, ['two_point', 'single_point'], 'two_point');
    const hasUtilityPouch = options.hasUtilityPouch !== undefined ? Boolean(options.hasUtilityPouch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, slingMode, hasUtilityPouch, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_od: { cordura: '#3F523C', webbing: '#2B362A', polymer: '#2E333B', hardware: '#48505A', brass: '#D4A24C', beacon: '#56E372' },
        coyote_tan: { cordura: '#9A7D56', webbing: '#6E563B', polymer: '#4A3E32', hardware: '#525964', brass: '#D4A24C', beacon: '#FF9E2C' },
        night_ops: { cordura: '#2B313B', webbing: '#1E232B', polymer: '#3A414A', hardware: '#6C7684', brass: '#B8C4D0', beacon: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_od;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        torsoHalfW: (clr.torsoHalfW || 0.21) * S,
        torsoDepth: (clr.torsoDepth || 0.24) * S,
        shoulderY: (clr.shoulderBridgeY || 0.16) * S,
        backPadW: 0.135 * S,
        backPadH: 0.155 * S,
        backPadD: 0.022 * S,
        backPadY: 0.035 * S,
        backPadZ: Math.max(0.014 * S, (clr.mountZ || 0.012) * S),
        chestZ: -((clr.torsoDepth || 0.24) * S + 0.022 * S),
        strapW: 0.042 * S,
        strapT: 0.010 * S,
        padW: 0.068 * S,
        padT: 0.022 * S,
        adjX: 0.015 * S,
        adjY: -0.055 * S,
        pouchX: 0.088 * S,
        pouchY: 0.018 * S,
        frontSwivelX: slingMode === 'single_point' ? 0.0 : -0.088 * S,
        frontSwivelY: slingMode === 'single_point' ? -0.195 * S : -0.175 * S,
        rearSwivelX: 0.118 * S,
        rearSwivelY: -0.135 * S,
        rSwivelBody: 0.015 * S,
        rButton: 0.008 * S,
        rChemLight: 0.009 * S
    });

    const matCordura = makeMat('mat_sling_cordura', 'primary_surface', {
        color: pal.cordura, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWebbing = makeMat('mat_sling_webbing', 'secondary_trim', {
        color: pal.webbing, roughness: 0.72, metalness: 0.03, microKind: 'cloth'
    });
    const matPolymer = makeMat('mat_sling_polymer', 'cloth_accent', {
        color: pal.polymer, roughness: 0.46, metalness: 0.06, microKind: 'knurled_grip'
    });
    const matHardware = makeMat('mat_sling_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_sling_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBeacon = makeMat('mat_sling_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.10,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.5 : 0.22,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const decalPatch = makeCanvasDecal('decal_tactical_patch', (ctx, w, h) => {
        ctx.fillStyle = '#252B24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C9B27C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#C9B27C';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAC-02', w * 0.5, h * 0.36, w - 48);
        ctx.fillStyle = '#E6D8B5';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('QD-SLING', w * 0.5, h * 0.66, w - 48);
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.02 });

    const decalPouch = makeCanvasDecal('decal_pouch_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D9CBA8';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#D9CBA8';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('5.56', w * 0.5, h * 0.38, w - 52);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('MOD-KIT', w * 0.5, h * 0.68, w - 52);
    }, { width: 256, height: 256, roughness: 0.80, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_od;
        if (matByName.mat_sling_cordura) matByName.mat_sling_cordura.color.set(p.cordura);
        if (matByName.mat_sling_webbing) matByName.mat_sling_webbing.color.set(p.webbing);
        if (matByName.mat_sling_polymer) matByName.mat_sling_polymer.color.set(p.polymer);
        if (matByName.mat_sling_hardware) matByName.mat_sling_hardware.color.set(p.hardware);
        if (matByName.mat_sling_brass) matByName.mat_sling_brass.color.set(p.brass);
        if (matByName.mat_sling_beacon) {
            matByName.mat_sling_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_sling_beacon, p.beacon, 0.22);
            setNightEmissive(matByName.mat_sling_beacon, p.beacon, 1.5);
        }
    });

    // ---- 1. Dorsal Back-Mount Stabilizer Hub (z >= 0 facing +Z) ----
    const hubGroup = markNamedPart(makeGroup('dorsal_anchor_hub'));
    hubGroup.position.set(0, L.backPadY, L.backPadZ);
    animGroup.add(hubGroup);

    const backPad = markNamedPart(makeMesh(
        'back_dorsal_pad',
        makeRoundedBox(L.backPadW, L.backPadH, L.backPadD, 0.008 * S, 2, 2.3),
        matCordura
    ));
    hubGroup.add(backPad);

    const backBorder = makeMesh(
        'back_dorsal_trim',
        makeRecessedPanel(L.backPadW * 0.86, L.backPadH * 0.84, 0.012 * S, 0.012 * S, 0.006 * S, 0.003 * S, { face: '+z' }),
        matWebbing
    );
    backBorder.position.set(0, 0, L.backPadD * 0.5 + 0.002 * S);
    hubGroup.add(backBorder);

    for (let i = 0; i < 3; i++) {
        const yOff = (-0.042 + i * 0.042) * S;
        const molleBar = makeMesh(
            `back_molle_bar_${i + 1}`,
            makeRoundedBox(L.backPadW * 0.78, 0.018 * S, 0.010 * S, 0.003 * S, 2, 2.2),
            matWebbing
        );
        molleBar.position.set(0, yOff, L.backPadD * 0.5 + 0.010 * S);
        hubGroup.add(molleBar);
    }

    const rivetOffsets = [
        [-L.backPadW * 0.36, L.backPadH * 0.36],
        [L.backPadW * 0.36, L.backPadH * 0.36],
        [-L.backPadW * 0.36, -L.backPadH * 0.36],
        [L.backPadW * 0.36, -L.backPadH * 0.36]
    ];
    for (let i = 0; i < rivetOffsets.length; i++) {
        const [rx, ry] = rivetOffsets[i];
        const rivet = makeMesh(
            `back_rivet_${i + 1}`,
            new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.008 * S, 8),
            matBrass
        );
        rivet.rotation.x = Math.PI * 0.5;
        rivet.position.set(rx, ry, L.backPadD * 0.5 + 0.004 * S);
        hubGroup.add(rivet);
    }

    mountSurfaceDecal('back_morale_patch', backPad, decalPatch, [L.backPadW * 0.52, L.backPadH * 0.36], {
        face: '+z',
        surfaceOffset: 0.014 * S,
        offsetUV: [0, 0.02 * S],
        conformToSurface: 'auto',
        parent: hubGroup
    });

    // Upper-left & lower-right dorsal tri-glide brackets
    const upperBracket = makeMesh(
        'dorsal_triglide_upper',
        makeRoundedBox(0.056 * S, 0.030 * S, 0.016 * S, 0.005 * S, 2, 2.3),
        matHardware
    );
    upperBracket.position.set(-L.backPadW * 0.34, L.backPadH * 0.48, 0.004 * S);
    upperBracket.rotation.z = 0.35;
    hubGroup.add(upperBracket);

    const lowerBracket = makeMesh(
        'dorsal_triglide_lower',
        makeRoundedBox(0.056 * S, 0.030 * S, 0.016 * S, 0.005 * S, 2, 2.3),
        matHardware
    );
    lowerBracket.position.set(L.backPadW * 0.36, -L.backPadH * 0.44, 0.004 * S);
    lowerBracket.rotation.z = -0.35;
    hubGroup.add(lowerBracket);

    // Dorsal IR Strobe Beacon on upper-left hub corner (visible from back_34 & top_down)
    const strobeHousing = markNamedPart(makeMesh(
        'ir_strobe_housing',
        makeRoundedBox(0.034 * S, 0.044 * S, 0.018 * S, 0.006 * S, 2, 2.3),
        matPolymer
    ));
    strobeHousing.position.set(L.backPadW * 0.32, L.backPadH * 0.46, L.backPadD * 0.5 + 0.006 * S);
    hubGroup.add(strobeHousing);

    const strobeLens = makeMesh(
        'ir_strobe_lens',
        makeLatheProfile([
            [0, 0],
            [0.010 * S, 0],
            [0.011 * S, 0.006 * S],
            [0.007 * S, 0.012 * S],
            [0, 0.014 * S]
        ], 10),
        matBeacon,
        false
    );
    strobeLens.rotation.x = Math.PI * 0.5;
    strobeLens.position.set(L.backPadW * 0.32, L.backPadH * 0.46, L.backPadD * 0.5 + 0.012 * S);
    hubGroup.add(strobeLens);

    // ---- 2. Torso-Conformed Main Cross-Body Sling & Padded Shoulder Sleeve ----
    const envScaled = {
        torsoHalfW: L.torsoHalfW,
        torsoDepth: L.torsoDepth,
        shoulderBridgeY: L.shoulderY,
        strapClearance: (clr.strapClearance || 0.018) * S,
        backClearZ: L.backPadZ
    };

    const startShoulder = [-L.backPadW * 0.34, L.backPadY + L.backPadH * 0.44, L.backPadZ];
    const endHipRight = [L.backPadW * 0.36, L.backPadY - L.backPadH * 0.42, L.backPadZ];

    const mainStrapGeo = makeTorsoConformedStrap(envScaled, startShoulder, endHipRight, {
        mode: 'cross_chest',
        inBackMountSpace: true,
        zeroOrigin: false,
        strapWidth: L.strapW,
        strapThick: L.strapT,
        clearance: 0.016 * S,
        samples: 28,
        tubularSeg: 32
    });
    const mainStrap = markNamedPart(makeMesh('sling_main_strap', mainStrapGeo, matWebbing));
    animGroup.add(mainStrap);

    // Ergonomic padded Cordura shoulder sleeve spanning the upper-left shoulder arch
    const padStart = [-L.backPadW * 0.36, L.backPadY + L.backPadH * 0.36, L.backPadZ + 0.004 * S];
    const padEnd = [-L.torsoHalfW * 0.48, L.adjY + 0.085 * S, L.chestZ];
    const shoulderPadGeo = makeTorsoConformedStrap(envScaled, padStart, padEnd, {
        mode: 'over_shoulder',
        inBackMountSpace: true,
        zeroOrigin: false,
        strapWidth: L.padW,
        strapThick: L.padT,
        clearance: 0.018 * S,
        samples: 20,
        tubularSeg: 24
    });
    const shoulderPad = markNamedPart(makeMesh('sling_shoulder_pad', shoulderPadGeo, matCordura));
    animGroup.add(shoulderPad);

    // Three elastic keeper bands & top shoulder D-ring along the shoulder arch
    const keeperPts = [
        [-L.torsoHalfW * 0.62, L.shoulderY + 0.012 * S, -L.torsoDepth * 0.25],
        [-L.torsoHalfW * 0.68, L.shoulderY + 0.020 * S, -L.torsoDepth * 0.52],
        [-L.torsoHalfW * 0.62, L.shoulderY + 0.005 * S, -L.torsoDepth * 0.78]
    ];
    for (let i = 0; i < keeperPts.length; i++) {
        const kp = makeMesh(
            `shoulder_keeper_${i + 1}`,
            makeRoundedBox(L.padW * 1.06, 0.026 * S, 0.018 * S, 0.004 * S, 2, 2.2),
            matPolymer
        );
        kp.position.set(keeperPts[i][0], keeperPts[i][1], keeperPts[i][2]);
        kp.rotation.set(0.32 * (i - 1), 0.18, -0.22);
        animGroup.add(kp);
    }

    // Secondary flank stabilizer strap (two_point structural detail)
    if (slingMode === 'two_point') {
        const stabStart = [-L.backPadW * 0.36, L.backPadY - L.backPadH * 0.38, L.backPadZ];
        const stabEnd = [L.frontSwivelX, L.frontSwivelY + 0.045 * S, L.chestZ + 0.012 * S];
        const stabGeo = makeTorsoConformedStrap(envScaled, stabStart, stabEnd, {
            mode: 'cross_chest',
            inBackMountSpace: true,
            zeroOrigin: false,
            strapWidth: L.strapW * 0.68,
            strapThick: L.strapT * 0.85,
            clearance: 0.014 * S,
            samples: 22,
            tubularSeg: 24
        });
        animGroup.add(markNamedPart(makeMesh('sling_stabilizer_strap', stabGeo, matWebbing)));
    }

    // ---- 3. Quick-Adjust Cam Slider & Pull-Tab Assembly (prismatic_slide) ----
    const adjusterPivot = markNamedPart(mountPivotAtLocal('adjuster_slide_pivot', animGroup, [L.adjX, L.adjY, L.chestZ - 0.006 * S], {
        role: 'sling_adjuster',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.07 * S, 0.07 * S] },
        defaultOpenRatio: openAmount
    }));
    const adjusterOffset = makeOffsetGroup(adjusterPivot, 'adjuster_slide_offset', [0, 0, 0], [0, openAmount * 0.065 * S, 0]);

    const camBody = markNamedPart(makeMesh(
        'quick_adjust_cam_body',
        makeRoundedBox(0.056 * S, 0.046 * S, 0.022 * S, 0.006 * S, 2, 2.3),
        matHardware
    ));
    camBody.rotation.z = -0.32;
    adjusterOffset.add(camBody);

    const camRoller = makeMesh(
        'quick_adjust_roller',
        new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.048 * S, 8),
        matBrass
    );
    camRoller.rotation.z = Math.PI * 0.5 - 0.32;
    camRoller.position.set(0, 0.004 * S, -0.009 * S);
    adjusterOffset.add(camRoller);

    const pullLoop = markNamedPart(makeMesh(
        'quick_adjust_pull_loop',
        makeTaperedTube([
            [-0.010 * S, -0.016 * S, -0.004 * S],
            [-0.018 * S, -0.068 * S, -0.018 * S],
            [0.004 * S, -0.092 * S, -0.022 * S],
            [0.018 * S, -0.064 * S, -0.016 * S],
            [0.010 * S, -0.016 * S, -0.004 * S]
        ], 0.0055 * S, 16, 8, { profile: 'strap', aspect: 1.4 }),
        matPolymer
    ));
    adjusterOffset.add(pullLoop);

    const pullBead = makeMesh(
        'quick_adjust_pull_bead',
        makeLatheProfile([
            [0, -0.014 * S],
            [0.009 * S, -0.012 * S],
            [0.012 * S, -0.004 * S],
            [0.010 * S, 0.004 * S],
            [0.012 * S, 0.010 * S],
            [0.008 * S, 0.014 * S],
            [0, 0.015 * S]
        ], 10),
        matBrass
    );
    pullBead.position.set(0.003 * S, -0.090 * S, -0.022 * S);
    adjusterOffset.add(pullBead);

    // ---- 4. Articulated Weapon Swivel Hardware (2-Point vs 1-Point Mode) ----
    const swivelFrontPivot = markNamedPart(mountPivotAtLocal('swivel_front_pivot', animGroup, [L.frontSwivelX, L.frontSwivelY, L.chestZ - 0.008 * S], {
        role: 'weapon_swivel',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-48, 48], z: [-42, 42] }
    }));
    const swivelFrontOffset = makeOffsetGroup(swivelFrontPivot, 'swivel_front_offset', [openAmount * 0.34, 0, openAmount * 0.22], [0, 0, 0]);

    // Connect front swivel cleanly to main strap
    animGroup.add(makeStrutBetween(
        'front_swivel_lead_strap',
        [L.adjX - 0.015 * S, L.adjY - 0.015 * S, L.chestZ - 0.002 * S],
        [L.frontSwivelX, L.frontSwivelY + 0.010 * S, L.chestZ - 0.008 * S],
        [0.014 * S, 0.012 * S],
        matWebbing,
        { embed: 0.014 * S, radialSeg: 8 }
    ));

    if (slingMode === 'two_point') {
        const fTri = makeMesh('front_triglide', makeRoundedBox(0.044 * S, 0.026 * S, 0.014 * S, 0.004 * S, 2, 2.3), matPolymer);
        fTri.position.set(0, 0.010 * S, 0);
        const fHousing = markNamedPart(makeMesh(
            'front_qd_housing',
            makeLatheProfile([
                [0, 0.004 * S],
                [L.rSwivelBody, 0.004 * S],
                [L.rSwivelBody * 1.08, -0.012 * S],
                [L.rSwivelBody * 0.85, -0.028 * S],
                [0, -0.030 * S]
            ], 12),
            matHardware
        ));
        const fButton = makeMesh(
            'front_qd_button',
            new THREE.CylinderGeometry(L.rButton, L.rButton, 0.008 * S, 10),
            matBrass
        );
        fButton.rotation.x = Math.PI * 0.5;
        fButton.position.set(0, -0.014 * S, -L.rSwivelBody * 0.92);
        const fBail = makeMesh(
            'front_qd_bail',
            makeTaperedTube([
                [-0.014 * S, -0.024 * S, 0],
                [-0.020 * S, -0.056 * S, 0],
                [0, -0.066 * S, 0],
                [0.020 * S, -0.056 * S, 0],
                [0.014 * S, -0.024 * S, 0]
            ], 0.0048 * S, 14, 8),
            matHardware
        );
        swivelFrontOffset.add(fTri, fHousing, fButton, fBail);

        // Rear QD Swivel Assembly
        const swivelRearPivot = markNamedPart(mountPivotAtLocal('swivel_rear_pivot', animGroup, [L.rearSwivelX, L.rearSwivelY, L.chestZ + 0.030 * S], {
            role: 'weapon_swivel_rear',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-40, 40] }
        }));
        const swivelRearOffset = makeOffsetGroup(swivelRearPivot, 'swivel_rear_offset', [openAmount * 0.28, 0, -openAmount * 0.24], [0, 0, 0]);

        animGroup.add(makeStrutBetween(
            'rear_swivel_lead_strap',
            [L.backPadW * 0.36, L.backPadY - L.backPadH * 0.42, L.backPadZ],
            [L.rearSwivelX, L.rearSwivelY + 0.012 * S, L.chestZ + 0.030 * S],
            [0.013 * S, 0.012 * S],
            matWebbing,
            { embed: 0.014 * S, radialSeg: 8 }
        ));

        const rBungee = makeMesh(
            'rear_bungee_sleeve',
            makeLatheProfile([
                [0, 0.038 * S],
                [0.014 * S, 0.036 * S],
                [0.017 * S, 0.024 * S],
                [0.014 * S, 0.012 * S],
                [0.016 * S, 0.0],
                [0, -0.002 * S]
            ], 12),
            matCordura
        );
        const rHousing = markNamedPart(makeMesh(
            'rear_qd_housing',
            makeLatheProfile([
                [0, 0.002 * S],
                [L.rSwivelBody, 0.002 * S],
                [L.rSwivelBody * 1.05, -0.014 * S],
                [L.rSwivelBody * 0.84, -0.028 * S],
                [0, -0.030 * S]
            ], 12),
            matHardware
        ));
        const rButton = makeMesh(
            'rear_qd_button',
            new THREE.CylinderGeometry(L.rButton, L.rButton, 0.008 * S, 10),
            matBrass
        );
        rButton.rotation.x = Math.PI * 0.5;
        rButton.position.set(0, -0.014 * S, -L.rSwivelBody * 0.90);
        const rBail = makeMesh(
            'rear_qd_bail',
            makeTaperedTube([
                [-0.014 * S, -0.024 * S, 0],
                [-0.019 * S, -0.054 * S, 0],
                [0, -0.064 * S, 0],
                [0.019 * S, -0.054 * S, 0],
                [0.014 * S, -0.024 * S, 0]
            ], 0.0048 * S, 14, 8),
            matHardware
        );
        swivelRearOffset.add(rBungee, rHousing, rButton, rBail);
    } else {
        // Single-Point CQB Fastex Buckle + Accordion Bungee + Forged HK Clash Hook
        const fastex = markNamedPart(makeMesh(
            'cqb_fastex_buckle',
            makeRoundedBox(0.052 * S, 0.048 * S, 0.020 * S, 0.006 * S, 2, 2.3),
            matPolymer
        ));
        fastex.position.set(0, 0.026 * S, 0);

        const cqbBungee = makeMesh(
            'cqb_bungee_sleeve',
            makeLatheProfile([
                [0, 0.008 * S],
                [0.018 * S, 0.006 * S],
                [0.022 * S, -0.008 * S],
                [0.017 * S, -0.022 * S],
                [0.022 * S, -0.036 * S],
                [0.016 * S, -0.048 * S],
                [0, -0.050 * S]
            ], 12),
            matCordura
        );
        const hkRing = makeMesh(
            'cqb_steel_ring',
            makeTaperedTube([
                [-0.016 * S, -0.046 * S, 0],
                [-0.018 * S, -0.066 * S, 0],
                [0.018 * S, -0.066 * S, 0],
                [0.016 * S, -0.046 * S, 0]
            ], 0.0055 * S, 12, 8, { closed: true }),
            matHardware
        );
        const hkHookPts = [
            [-0.012 * S, -0.062 * S],
            [0.012 * S, -0.062 * S],
            [0.016 * S, -0.088 * S],
            [0.010 * S, -0.118 * S],
            [-0.008 * S, -0.118 * S],
            [-0.016 * S, -0.098 * S],
            [-0.006 * S, -0.094 * S],
            [0.004 * S, -0.104 * S],
            [0.006 * S, -0.086 * S],
            [-0.012 * S, -0.080 * S]
        ];
        const hkHook = markNamedPart(makeMesh(
            'cqb_hk_clash_hook',
            makeBeveledExtrude(hkHookPts, 0.012 * S, 0.0025 * S, { axis: 'z', bevelSegments: 2 }),
            matHardware
        ));
        const hkGate = makeMesh(
            'cqb_hk_spring_gate',
            makeRoundedBox(0.008 * S, 0.024 * S, 0.014 * S, 0.002 * S, 2, 2.2),
            matBrass
        );
        hkGate.position.set(-0.010 * S, -0.090 * S, 0);
        hkGate.rotation.z = 0.25;
        swivelFrontOffset.add(fastex, cqbBungee, hkRing, hkHook, hkGate);
    }

    // ---- 5. Optional Chest MOLLE Utility / Mag Pouch + Chem-Light ----
    if (hasUtilityPouch) {
        const pouchGroup = markNamedPart(makeGroup('chest_utility_pouch'));
        pouchGroup.position.set(L.pouchX, L.pouchY, L.chestZ - 0.016 * S);
        pouchGroup.rotation.y = -0.24;
        animGroup.add(pouchGroup);

        const pW = 0.078 * S;
        const pH = 0.118 * S;
        const pD = 0.044 * S;

        const pouchBody = markNamedPart(makeMesh(
            'pouch_main_body',
            makeRoundedBox(pW, pH, pD, 0.009 * S, 2, 2.3),
            matCordura
        ));
        pouchGroup.add(pouchBody);

        const pouchFrontRecess = makeMesh(
            'pouch_front_recess',
            makeRecessedPanel(pW * 0.84, pH * 0.64, 0.012 * S, 0.008 * S, 0.006 * S, 0.003 * S, { face: '-z' }),
            matWebbing
        );
        pouchFrontRecess.position.set(0, -0.012 * S, -pD * 0.5 - 0.002 * S);
        pouchGroup.add(pouchFrontRecess);

        for (let i = 0; i < 2; i++) {
            const band = makeMesh(
                `pouch_molle_band_${i + 1}`,
                makeRoundedBox(pW * 0.86, 0.016 * S, 0.008 * S, 0.0025 * S, 2, 2.2),
                matWebbing
            );
            band.position.set(0, (-0.032 + i * 0.034) * S, -pD * 0.5 - 0.008 * S);
            pouchGroup.add(band);
        }

        // Hinged Velcro Top Flap
        const flapPivot = markNamedPart(mountPivotAtLocal('pouch_flap_pivot', pouchGroup, [0, pH * 0.46, pD * 0.42], {
            role: 'pouch_lid',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-105, 0] }
        }));
        const flapOffset = makeOffsetGroup(flapPivot, 'pouch_flap_offset', [-openAmount * 1.15, 0, 0], [0, 0, 0]);

        const flapTop = makeMesh(
            'pouch_flap_top',
            makeRoundedBox(pW * 1.04, 0.016 * S, pD * 1.08, 0.005 * S, 2, 2.3),
            matCordura
        );
        flapTop.position.set(0, 0.006 * S, -pD * 0.46);
        const flapFront = markNamedPart(makeMesh(
            'pouch_flap_front',
            makeRoundedBox(pW * 1.02, 0.056 * S, 0.014 * S, 0.004 * S, 2, 2.3),
            matCordura
        ));
        flapFront.position.set(0, -0.022 * S, -pD * 0.96);
        const flapTab = makeMesh(
            'pouch_flap_pull_tab',
            makeRoundedBox(0.024 * S, 0.028 * S, 0.008 * S, 0.003 * S, 2, 2.2),
            matPolymer
        );
        flapTab.position.set(0, -0.056 * S, -pD * 0.98);
        flapOffset.add(flapTop, flapFront, flapTab);

        mountSurfaceDecal('pouch_stencil_decal', flapFront, decalPouch, [pW * 0.72, 0.042 * S], {
            face: '-z',
            surfaceOffset: 0.0045 * S,
            conformToSurface: 'auto',
            parent: flapOffset
        });

        // Elastic Side Loop + Glowing Tactical Chem-Light Stick
        const chemLoop = makeMesh(
            'chem_light_loop',
            makeRoundedBox(0.018 * S, 0.032 * S, 0.024 * S, 0.004 * S, 2, 2.2),
            matWebbing
        );
        chemLoop.position.set(pW * 0.54, 0.0, 0);
        pouchGroup.add(chemLoop);

        const chemStick = markNamedPart(makeMesh(
            'chem_light_stick',
            makeLatheProfile([
                [0, -0.052 * S],
                [L.rChemLight * 0.85, -0.050 * S],
                [L.rChemLight, -0.038 * S],
                [L.rChemLight, 0.044 * S],
                [L.rChemLight * 0.75, 0.052 * S],
                [0, 0.054 * S]
            ], 10),
            matBeacon,
            false
        ));
        chemStick.position.set(pW * 0.58, 0.004 * S, 0);
        pouchGroup.add(chemStick);

        const chemCap = makeMesh(
            'chem_light_cap',
            makeRoundedBox(0.020 * S, 0.018 * S, 0.020 * S, 0.004 * S, 2, 2.2),
            matPolymer
        );
        chemCap.position.set(pW * 0.58, 0.054 * S, 0);
        pouchGroup.add(chemCap);
    }

    // ---- 6. Sockets & Analytical Physics Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('custom_weapon_swivel', swivelFrontOffset, [0, -0.058 * S, 0], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addCollider({
        name: 'col_dorsal_hub',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.backPadY, L.backPadZ],
        halfExtents: [L.backPadW * 0.55, L.backPadH * 0.55, 0.024 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_shoulder_pad',
        type: 'box',
        parentNode: animGroup,
        center: [-L.torsoHalfW * 0.62, L.shoulderY + 0.012 * S, -L.torsoDepth * 0.48],
        halfExtents: [0.055 * S, 0.045 * S, L.torsoDepth * 0.42],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_chest_rig',
        type: 'box',
        parentNode: animGroup,
        center: [L.adjX, L.adjY + 0.03 * S, L.chestZ - 0.014 * S],
        halfExtents: [0.13 * S, 0.14 * S, 0.038 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_front_swivel',
        type: 'sphere',
        parentNode: swivelFrontPivot,
        center: [0, -0.035 * S, 0],
        radius: 0.045 * S,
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