// Asset: buoy_vest | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Maritime Rescue Buoyancy Vest (PFD) with Host-Envelope Conformed Straps & Articulated Gear Pouch
// Blueprint: Vinyl-chibi Coast Guard PFD · Dorsal flotation pack + horseshoe collar + wrap-around chest pads + strobe beacon

export const meta = {
    id: 'buoy_vest',
    name: 'Buoy Vest',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_pouch', 'flotation_gear'],
    sceneTags: ['buoy_vest', 'life_jacket', 'pfd', 'rescue', 'maritime', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coast_guard_orange', options: ['coast_guard_orange', 'marine_yellow', 'tactical_navy'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasRescueBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coast Guard Hero', values: { colorway: 'coast_guard_orange', pauldronsTier: 1, strapMode: 'worn', openAmount: 0.0, hasRescueBeacon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tucked Pack', values: { colorway: 'coast_guard_orange', pauldronsTier: 1, strapMode: 'tucked', openAmount: 0.0, hasRescueBeacon: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Rescue PFD', values: { colorway: 'marine_yellow', pauldronsTier: 3, strapMode: 'worn', openAmount: 0.6, hasRescueBeacon: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Strobe Search', values: { colorway: 'coast_guard_orange', pauldronsTier: 2, strapMode: 'worn', openAmount: 0.2, hasRescueBeacon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tactical Open Pouch', values: { colorway: 'tactical_navy', pauldronsTier: 2, strapMode: 'tucked', openAmount: 0.8, hasRescueBeacon: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['lifebuoy_ring', 'rescue_flare_gun', 'maritime_radio_pack', 'coast_guard_helmet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coast_guard_orange', 'marine_yellow', 'tactical_navy'], 'coast_guard_orange');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasRescueBeacon = options.hasRescueBeacon !== undefined ? Boolean(options.hasRescueBeacon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, strapMode, openAmount, hasRescueBeacon, nightMode, scale: S });

    const PALETTES = {
        coast_guard_orange: {
            shell: '#F05A28',
            shellDark: '#C93E18',
            webbing: '#2C343E',
            neoprene: '#3D4652',
            steel: '#B8C4D0',
            brass: '#D4A24C',
            solas: '#EEF5FB',
            strobe: '#FF9E2C',
            pullTab: '#D92B3A'
        },
        marine_yellow: {
            shell: '#F2B830',
            shellDark: '#CC9218',
            webbing: '#23334A',
            neoprene: '#334863',
            steel: '#C0CCD8',
            brass: '#D4A24C',
            solas: '#F4F8FC',
            strobe: '#00E5FF',
            pullTab: '#E03C31'
        },
        tactical_navy: {
            shell: '#284B7A',
            shellDark: '#1C3559',
            webbing: '#262B33',
            neoprene: '#363E4A',
            steel: '#8B97A6',
            brass: '#C99A49',
            solas: '#D8E4EE',
            strobe: '#00E5FF',
            pullTab: '#F05A28'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.coast_guard_orange;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const torsoHalfW = (clr.torsoHalfW || 0.21) * S;
    const torsoDepth = (clr.torsoDepth || 0.28) * S;
    const shoulderBridgeY = (clr.shoulderBridgeY || 0.23) * S;
    const strapClr = (clr.strapClearance || 0.022) * S;
    const backClearZ = Math.max(0.018 * S, (clr.backClearZ || 0.020) * S);

    const L = strictLayout({
        S,
        torsoHalfW,
        torsoDepth,
        shoulderBridgeY,
        strapClr,
        backClearZ,
        swayY: 0.10 * S,
        packW: Math.max(0.32 * S, torsoHalfW * 1.56),
        upperH: 0.19 * S,
        lowerH: 0.18 * S,
        packD: 0.098 * S,
        collarY: 0.125 * S,
        pouchW: 0.195 * S,
        pouchH: 0.128 * S,
        pouchD: 0.056 * S,
        pouchY: -0.205 * S,
        pouchZ: 0.118 * S,
        frontPadZ: -(torsoDepth + strapClr + 0.044 * S),
        frontPadW: Math.max(0.145 * S, torsoHalfW * 0.78),
        frontPadH: 0.33 * S,
        frontPadD: 0.068 * S
    });

    const matShell = makeMat('mat_vest_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.56, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matShellDark = makeMat('mat_vest_shell_dark', 'primary_surface', {
        color: pal.shellDark, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matWebbing = makeMat('mat_vest_webbing', 'secondary_trim', {
        color: pal.webbing, roughness: 0.84, metalness: 0.02, microKind: 'cloth'
    });
    const matNeoprene = makeMat('mat_vest_neoprene', 'cloth_accent', {
        color: pal.neoprene, roughness: 0.74, metalness: 0.03, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_hardware_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPullTab = makeMat('mat_pull_tab', 'cloth_accent', {
        color: pal.pullTab, roughness: 0.44, metalness: 0.04
    });
    const matSolas = makeMat('mat_solas_tape', 'cloth_accent', {
        color: pal.solas, roughness: 0.28, metalness: 0.18,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.42 : 0.0,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.0,
        nightEmissive: '#E6F4FF', nightEmissiveIntensity: 0.42
    });
    const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
        color: pal.strobe, roughness: 0.12, metalness: 0.10,
        emissive: pal.strobe, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.strobe, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.strobe, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPouchDecal = makeCanvasDecal('mat_pouch_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E252D';
        ctx.fillRect(10, 14, w - 20, h - 28);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 22, w - 36, h - 44);
        ctx.fillStyle = '#F2B830';
        ctx.fillRect(28, 34, w - 56, 12);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PFD 150N', w * 0.5, h * 0.52, w - 64);
        ctx.fillStyle = '#A8B8C8';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('RESCUE BUOYANCY', w * 0.5, h * 0.76, w - 64);
    }, { width: 256, height: 160, roughness: 0.48, metalness: 0.06, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coast_guard_orange;
        if (matByName.mat_vest_shell) matByName.mat_vest_shell.color.set(p.shell);
        if (matByName.mat_vest_shell_dark) matByName.mat_vest_shell_dark.color.set(p.shellDark);
        if (matByName.mat_vest_webbing) matByName.mat_vest_webbing.color.set(p.webbing);
        if (matByName.mat_vest_neoprene) matByName.mat_vest_neoprene.color.set(p.neoprene);
        if (matByName.mat_hardware_steel) matByName.mat_hardware_steel.color.set(p.steel);
        if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
        if (matByName.mat_pull_tab) matByName.mat_pull_tab.color.set(p.pullTab);
        if (matByName.mat_solas_tape) {
            matByName.mat_solas_tape.color.set(p.solas);
            setDayEmissive(matByName.mat_solas_tape, '#FFFFFF', 0.0);
            setNightEmissive(matByName.mat_solas_tape, '#E6F4FF', 0.42);
        }
        if (matByName.mat_beacon_core) {
            matByName.mat_beacon_core.color.set(p.strobe);
            setDayEmissive(matByName.mat_beacon_core, p.strobe, 0.22);
            setNightEmissive(matByName.mat_beacon_core, p.strobe, 1.55);
        }
    });

    // ---- 1. Back-Mount Base Plate & Spine Anchor (animGroup) ----
    const mountPad = markNamedPart(makeMesh(
        'vest_mount_backplate',
        makeRoundedBox(L.packW * 0.72, 0.32 * S, 0.026 * S, 0.010 * S, 2, 2.4),
        matNeoprene
    ));
    mountPad.position.set(0, -0.02 * S, 0.013 * S);
    animGroup.add(mountPad);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const anchorTab = makeMesh(
            `vest_mount_clasp_${tag}`,
            makeRoundedBox(0.044 * S, 0.048 * S, 0.030 * S, 0.008 * S, 2, 2.3),
            matWebbing
        );
        anchorTab.position.set(sgn * L.packW * 0.28, L.swayY, 0.016 * S);
        animGroup.add(anchorTab);
    }

    // ---- 2. Dorsal Buoyancy Pack & Collar (pack_sway_pivot) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.backClearZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    // Spine backing bridge unifying upper & lower chambers
    const spinePlate = makeMesh(
        'dorsal_spine_core',
        makeRoundedBox(L.packW * 0.86, 0.36 * S, 0.056 * S, 0.016 * S, 2, 2.5),
        matNeoprene
    );
    spinePlate.position.set(0, -0.11 * S, 0.028 * S);
    packSwayPivot.add(spinePlate);

    // Upper & lower chunky flotation foam chambers (left/right sculpted cells)
    const upperChamberL = markNamedPart(makeMesh(
        'dorsal_upper_cell_l',
        makeRoundedBox(L.packW * 0.46, L.upperH, L.packD, 0.026 * S, 3, 2.6),
        matShell
    ));
    upperChamberL.position.set(-L.packW * 0.24, -0.015 * S, 0.054 * S);

    const upperChamberR = markNamedPart(makeMesh(
        'dorsal_upper_cell_r',
        makeRoundedBox(L.packW * 0.46, L.upperH, L.packD, 0.026 * S, 3, 2.6),
        matShell
    ));
    upperChamberR.position.set(L.packW * 0.24, -0.015 * S, 0.054 * S);

    const lowerChamber = markNamedPart(makeMesh(
        'dorsal_lower_cell',
        makeRoundedBox(L.packW * 0.92, L.lowerH, L.packD * 0.94, 0.026 * S, 3, 2.55, 0.94),
        matShell
    ));
    lowerChamber.position.set(0, -0.205 * S, 0.050 * S);
    packSwayPivot.add(upperChamberL, upperChamberR, lowerChamber);

    // Horizontal compression webbing bands & SOLAS reflective strips across dorsal pack
    const midBelt = makeMesh(
        'dorsal_compression_belt',
        makeRoundedBox(L.packW * 0.96, 0.036 * S, L.packD * 0.98, 0.008 * S, 2, 2.3),
        matWebbing
    );
    midBelt.position.set(0, -0.112 * S, 0.054 * S);
    packSwayPivot.add(midBelt);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const solasBand = makeMesh(
            `dorsal_solas_band_${tag}`,
            makeRoundedBox(L.packW * 0.34, 0.032 * S, 0.014 * S, 0.004 * S, 2, 2.2),
            matSolas
        );
        solasBand.position.set(sgn * L.packW * 0.24, 0.025 * S, 0.054 * S + L.packD * 0.5 + 0.002 * S);

        const buckleClip = makeMesh(
            `dorsal_side_buckle_${tag}`,
            makeRoundedBox(0.038 * S, 0.044 * S, 0.026 * S, 0.007 * S, 2, 2.3),
            matSteel
        );
        buckleClip.position.set(sgn * (L.packW * 0.48), -0.112 * S, 0.054 * S);
        packSwayPivot.add(solasBand, buckleClip);
    }

    // ---- 3. Horseshoe Neck Flotation Collar & Rescue Grab Handle ----
    const collarCenter = markNamedPart(makeMesh(
        'neck_collar_pillow',
        makeRoundedBox(L.packW * 0.62, 0.095 * S, 0.092 * S, 0.028 * S, 3, 2.6),
        matShell
    ));
    collarCenter.position.set(0, L.collarY, 0.044 * S);
    packSwayPivot.add(collarCenter);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const collarWing = makeMesh(
            `neck_collar_bolster_${tag}`,
            makeRoundedBox(0.088 * S, 0.086 * S, 0.135 * S, 0.026 * S, 3, 2.55),
            matShellDark
        );
        collarWing.position.set(sgn * (L.packW * 0.32), L.collarY - 0.008 * S, 0.016 * S);
        collarWing.rotation.y = -sgn * 0.24;

        const collarSolas = makeMesh(
            `collar_solas_patch_${tag}`,
            makeRoundedBox(0.058 * S, 0.024 * S, 0.056 * S, 0.005 * S, 2, 2.2),
            matSolas
        );
        collarSolas.position.set(sgn * (L.packW * 0.22), L.collarY + 0.045 * S, 0.048 * S);
        packSwayPivot.add(collarWing, collarSolas);
    }

    // Heavy-duty overhead Rescue Drag Handle Loop
    const grabHandle = markNamedPart(makeMesh(
        'rescue_grab_handle',
        makeTaperedTube([
            [-0.068 * S, L.collarY + 0.025 * S, 0.045 * S],
            [-0.062 * S, L.collarY + 0.088 * S, 0.052 * S],
            [0, L.collarY + 0.102 * S, 0.056 * S],
            [0.062 * S, L.collarY + 0.088 * S, 0.052 * S],
            [0.068 * S, L.collarY + 0.025 * S, 0.045 * S]
        ], 0.014 * S, 16, 8, { profile: 'strap', aspect: 0.65 }),
        matWebbing
    ));
    const grabGrip = makeMesh(
        'rescue_grab_sleeve',
        makeRoundedBox(0.072 * S, 0.024 * S, 0.026 * S, 0.008 * S, 2, 2.4),
        matPullTab
    );
    grabGrip.position.set(0, L.collarY + 0.100 * S, 0.056 * S);
    packSwayPivot.add(grabHandle, grabGrip);

    // ---- 4. Articulated Waterproof Dorsal Rescue Pouch (flap_lid_pivot) ----
    const pouchBody = markNamedPart(makeMesh(
        'rescue_pouch_body',
        makeRecessedPanel(L.pouchW, L.pouchH, L.pouchD, 0.016 * S, L.pouchD * 0.64, 0.008 * S, { upAxis: '+z' }),
        matShellDark
    ));
    pouchBody.position.set(0, L.pouchY, L.pouchZ);
    packSwayPivot.add(pouchBody);

    // Stored emergency signal flare tube inside the recessed pouch bay
    const innerFlare = makeMesh(
        'pouch_signal_flare',
        makeLatheProfile([
            [0, -0.058 * S], [0.014 * S, -0.058 * S], [0.015 * S, 0.042 * S],
            [0.012 * S, 0.058 * S], [0, 0.058 * S]
        ], 10),
        matPullTab
    );
    innerFlare.rotation.z = Math.PI * 0.5;
    innerFlare.position.set(0, L.pouchY - 0.014 * S, L.pouchZ + 0.006 * S);
    packSwayPivot.add(innerFlare);

    const flapLidPivot = markNamedPart(mountPivotAtLocal(
        'flap_lid_pivot',
        packSwayPivot,
        [0, L.pouchY + L.pouchH * 0.5, L.pouchZ - 0.008 * S],
        {
            role: 'pouch_flap',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-110, 0] },
            defaultOpenRatio: openAmount
        }
    ));
    const flapOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', {
        rot: [-openAmount * (100 * Math.PI / 180), 0, 0]
    });

    const flapTop = makeMesh(
        'pouch_flap_cap',
        makeRoundedBox(L.pouchW + 0.010 * S, 0.022 * S, L.pouchD + 0.012 * S, 0.007 * S, 2, 2.4),
        matShell
    );
    flapTop.position.set(0, 0.004 * S, (L.pouchD + 0.010 * S) * 0.42);

    const flapFront = markNamedPart(makeMesh(
        'pouch_flap_front',
        makeRoundedBox(L.pouchW + 0.008 * S, 0.088 * S, 0.018 * S, 0.006 * S, 2, 2.4),
        matShell
    ));
    flapFront.position.set(0, -0.036 * S, L.pouchD * 0.78 + 0.006 * S);

    const flapClasp = makeMesh(
        'pouch_flap_clasp',
        makeRoundedBox(0.036 * S, 0.034 * S, 0.018 * S, 0.005 * S, 2, 2.3),
        matWebbing
    );
    flapClasp.position.set(0, -0.074 * S, L.pouchD * 0.78 + 0.012 * S);
    flapOffset.add(flapTop, flapFront, flapClasp);

    mountSurfaceDecal('pouch_stencil_decal', flapFront, matPouchDecal, [L.pouchW * 0.80, 0.064 * S], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        offsetUV: [0, 0.006 * S],
        parent: flapOffset
    });

    // ---- 5. Asymmetric Rescue Beacon & CO2 Inflator (hasRescueBeacon) ----
    if (hasRescueBeacon) {
        const beaconBaseX = L.packW * 0.34;
        const beaconBaseY = L.collarY + 0.038 * S;
        const beaconBaseZ = 0.056 * S;

        const beaconMount = makeMesh(
            'rescue_beacon_mount',
            makeRoundedBox(0.044 * S, 0.036 * S, 0.044 * S, 0.009 * S, 2, 2.3),
            matWebbing
        );
        beaconMount.position.set(beaconBaseX, beaconBaseY, beaconBaseZ);
        packSwayPivot.add(beaconMount);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', packSwayPivot, [beaconBaseX, beaconBaseY + 0.032 * S, beaconBaseZ], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const rBeacon = 0.019 * S;
        const beaconCore = makeMesh(
            'rescue_beacon_emitter',
            makeLatheProfile([
                [0, -0.014 * S], [rBeacon * 0.65, -0.014 * S], [rBeacon * 0.72, 0.014 * S],
                [rBeacon * 0.42, 0.024 * S], [0, 0.024 * S]
            ], 12),
            matBeaconCore,
            false
        );
        const beaconDome = makeMesh(
            'rescue_beacon_dome',
            makeLatheProfile([
                [0, -0.016 * S], [rBeacon, -0.016 * S], [rBeacon * 1.04, 0.016 * S],
                [rBeacon * 0.72, 0.034 * S], [0, 0.038 * S]
            ], 14),
            matBeaconGlass,
            false
        );
        const beaconGuard = makeMesh(
            'rescue_beacon_collar_ring',
            makeLatheProfile([
                [0, -0.018 * S], [rBeacon * 1.18, -0.018 * S], [rBeacon * 1.18, -0.004 * S], [0, -0.004 * S]
            ], 12),
            matSteel
        );
        corePivot.add(beaconCore, beaconDome, beaconGuard);

        // Asymmetric CO2 inflation cartridge + manual pull-cord on opposite lower-left flank (-X)
        const rCanister = 0.017 * S;
        const co2Canister = markNamedPart(makeMesh(
            'co2_inflator_canister',
            makeLatheProfile([
                [0, -0.056 * S], [rCanister, -0.056 * S], [rCanister, 0.032 * S],
                [rCanister * 0.48, 0.052 * S], [rCanister * 0.48, 0.064 * S], [0, 0.064 * S]
            ], 12),
            matSteel
        ));
        co2Canister.position.set(-L.packW * 0.48, -0.195 * S, 0.056 * S);
        co2Canister.rotation.z = 0.12;

        const co2Clamp = makeMesh(
            'co2_inflator_clamp',
            makeRoundedBox(0.044 * S, 0.030 * S, 0.042 * S, 0.008 * S, 2, 2.3),
            matWebbing
        );
        co2Clamp.position.set(-L.packW * 0.46, -0.185 * S, 0.056 * S);

        const pullCord = makeMesh(
            'co2_pull_cord',
            makeTaperedTube([
                [-L.packW * 0.47, -0.245 * S, 0.056 * S],
                [-L.packW * 0.45, -0.295 * S, 0.068 * S],
                [-L.packW * 0.41, -0.325 * S, 0.072 * S]
            ], 0.005 * S, 10, 6),
            matWebbing
        );
        const pullToggle = makeMesh(
            'co2_pull_toggle',
            makeRoundedBox(0.046 * S, 0.022 * S, 0.020 * S, 0.007 * S, 2, 2.4),
            matPullTab
        );
        pullToggle.position.set(-L.packW * 0.40, -0.332 * S, 0.072 * S);
        pullToggle.rotation.z = 0.35;
        packSwayPivot.add(co2Canister, co2Clamp, pullCord, pullToggle);
    }

    // ---- 6. Wrap-Around Worn Harness & Front Chest Flotation Pads (strapMode === 'worn') ----
    const scaledEnv = {
        ...clr,
        torsoHalfW: L.torsoHalfW,
        torsoDepth: L.torsoDepth,
        shoulderBridgeY: L.shoulderBridgeY,
        strapClearance: L.strapClr
    };

    if (strapMode === 'worn') {
        const chestPadX = L.torsoHalfW * 0.56;
        const chestPadY = -0.035 * S;

        for (const [idx, sgn] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';

            // Over-shoulder strap from upper dorsal pack over shoulder bridge to front chest pad
            const shoulderStrap = markNamedPart(makeMesh(
                `vest_shoulder_strap_${tag}`,
                makeTorsoConformedStrap(
                    scaledEnv,
                    [sgn * L.packW * 0.30, L.swayY + 0.06 * S, L.backClearZ + 0.035 * S],
                    [sgn * chestPadX, chestPadY + L.frontPadH * 0.36, L.frontPadZ + 0.015 * S],
                    { mode: 'over_shoulder', strapWidth: 0.048 * S, strapThick: 0.014 * S, clearance: L.strapClr, inBackMountSpace: true, zeroOrigin: false }
                ),
                matWebbing
            ));

            // Lower waist cinch belt wrapping around flank from dorsal lower pack to front chest pad
            const waistStrap = makeMesh(
                `vest_waist_strap_${tag}`,
                makeTorsoConformedStrap(
                    scaledEnv,
                    [sgn * L.packW * 0.42, -0.105 * S, L.backClearZ + 0.045 * S],
                    [sgn * chestPadX, chestPadY - L.frontPadH * 0.24, L.frontPadZ],
                    { mode: 'cross_chest', strapWidth: 0.040 * S, strapThick: 0.012 * S, clearance: L.strapClr, inBackMountSpace: true, zeroOrigin: false }
                ),
                matWebbing
            );

            // Sculpted front chest buoyancy pad (upper + lower segmented foam pillows)
            const chestUpper = markNamedPart(makeMesh(
                `front_chest_pad_upper_${tag}`,
                makeRoundedBox(L.frontPadW, L.frontPadH * 0.52, L.frontPadD, 0.022 * S, 3, 2.55),
                matShell
            ));
            chestUpper.position.set(sgn * chestPadX, chestPadY + L.frontPadH * 0.24, L.frontPadZ);

            const chestLower = makeMesh(
                `front_chest_pad_lower_${tag}`,
                makeRoundedBox(L.frontPadW * 0.96, L.frontPadH * 0.44, L.frontPadD * 0.94, 0.020 * S, 3, 2.55),
                matShell
            );
            chestLower.position.set(sgn * chestPadX, chestPadY - L.frontPadH * 0.25, L.frontPadZ + 0.002 * S);

            // SOLAS reflective patch on front upper chest
            const frontSolas = makeMesh(
                `front_solas_patch_${tag}`,
                makeRoundedBox(L.frontPadW * 0.68, 0.028 * S, 0.012 * S, 0.004 * S, 2, 2.2),
                matSolas
            );
            frontSolas.position.set(sgn * chestPadX, chestPadY + L.frontPadH * 0.34, L.frontPadZ - L.frontPadD * 0.5 - 0.002 * S);

            // Front horizontal buckle webbing strip
            const frontBelt = makeMesh(
                `front_chest_belt_${tag}`,
                makeRoundedBox(L.frontPadW * 1.04, 0.032 * S, L.frontPadD * 1.06, 0.007 * S, 2, 2.3),
                matWebbing
            );
            frontBelt.position.set(sgn * chestPadX, chestPadY - L.frontPadH * 0.02, L.frontPadZ);

            animGroup.add(shoulderStrap, waistStrap, chestUpper, chestLower, frontSolas, frontBelt);
        }

        // Twin chunky front quick-release center buckles bridging left & right chest pads
        for (const [bIdx, bY] of [chestPadY + 0.055 * S, chestPadY - 0.095 * S].entries()) {
            const buckleBridge = makeStrutBetween(
                `front_buckle_bridge_${bIdx + 1}`,
                [-chestPadX * 0.55, bY, L.frontPadZ - 0.014 * S],
                [chestPadX * 0.55, bY, L.frontPadZ - 0.014 * S],
                0.012 * S,
                matWebbing,
                { embed: 0.018 * S, parent: animGroup }
            );
            const buckleBody = markNamedPart(makeMesh(
                `front_quick_buckle_${bIdx + 1}`,
                makeRoundedBox(0.056 * S, 0.038 * S, 0.026 * S, 0.007 * S, 2, 2.3),
                matWebbing
            ));
            buckleBody.position.set(0, bY, L.frontPadZ - 0.022 * S);

            const bucklePin = makeMesh(
                `front_buckle_clasp_${bIdx + 1}`,
                makeRoundedBox(0.024 * S, 0.028 * S, 0.030 * S, 0.005 * S, 2, 2.2),
                matSteel
            );
            bucklePin.position.set(0, bY, L.frontPadZ - 0.024 * S);
            animGroup.add(buckleBridge, buckleBody, bucklePin);
        }

        // Asymmetric brass rescue signal whistle clipped to anatomical left chest (-X)
        if (hasRescueBeacon) {
            const rWhistle = 0.012 * S;
            const whistleLanyard = makeMesh(
                'rescue_whistle_lanyard',
                makeTaperedTube([
                    [-chestPadX * 0.92, chestPadY + L.frontPadH * 0.24, L.frontPadZ - L.frontPadD * 0.42],
                    [-chestPadX * 0.88, chestPadY + L.frontPadH * 0.14, L.frontPadZ - L.frontPadD * 0.56],
                    [-chestPadX * 0.82, chestPadY + L.frontPadH * 0.06, L.frontPadZ - L.frontPadD * 0.58]
                ], 0.0045 * S, 10, 6),
                matPullTab
            );
            const whistleBody = markNamedPart(makeMesh(
                'rescue_signal_whistle',
                makeLatheProfile([
                    [0, -0.024 * S], [rWhistle, -0.024 * S], [rWhistle * 1.15, 0.008 * S],
                    [rWhistle * 0.65, 0.028 * S], [0, 0.028 * S]
                ], 10),
                matBrass
            ));
            whistleBody.position.set(-chestPadX * 0.80, chestPadY + L.frontPadH * 0.04, L.frontPadZ - L.frontPadD * 0.58);
            whistleBody.rotation.z = -0.35;
            animGroup.add(whistleLanyard, whistleBody);
        }
    } else {
        // Tucked mode: compact coiled side-cinch webbing loops stowed cleanly against dorsal pack flanks
        for (const [idx, sgn] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const stowedLoop = makeMesh(
                `tucked_strap_loop_${tag}`,
                makeRoundedBox(0.032 * S, 0.11 * S, 0.046 * S, 0.010 * S, 2, 2.4),
                matWebbing
            );
            stowedLoop.position.set(sgn * (L.packW * 0.46), -0.04 * S, 0.042 * S);
            packSwayPivot.add(stowedLoop);
        }
    }

    // ---- 7. Sockets & Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', packSwayPivot, [0, L.pouchY, L.pouchZ + 0.012 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', packSwayPivot, [0, L.collarY + 0.11 * S, 0.056 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([upperChamberL, upperChamberR, lowerChamber, pouchBody], {
        name: 'col_dorsal_pack',
        type: 'box',
        parentNode: packSwayPivot,
        pad: 0.010 * S,
        layer: 'equipment'
    });
    addCollider({
        name: 'col_neck_collar',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, L.collarY, 0.038 * S],
        halfExtents: [L.packW * 0.42, 0.060 * S, 0.068 * S],
        layer: 'equipment'
    });
    if (strapMode === 'worn') {
        addCollider({
            name: 'col_chest_pads',
            type: 'box',
            parentNode: animGroup,
            center: [0, -0.035 * S, L.frontPadZ],
            halfExtents: [L.torsoHalfW * 0.98, L.frontPadH * 0.52, L.frontPadD * 0.58],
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