// Asset: life_vest_flotation | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted high-visibility marine personal flotation device (PFD) with articulated neck collar,
// deployable water-activated strobe beacon, SOLAS reflective bands, and torso-conformed harness.

export const meta = {
    id: 'life_vest_flotation',
    name: 'Life Vest Flotation',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_lid', 'buoyancy_safety'],
    sceneTags: ['life_vest', 'flotation', 'pfd', 'rescue', 'marine', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coast_guard_orange', options: ['coast_guard_orange', 'marine_yellow', 'tactical_navy'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        hasStrobeAndGear: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Coast Guard Worn',
            values: { colorway: 'coast_guard_orange', pauldronsTier: 1, scale: 1.0, strapMode: 'worn', hasStrobeAndGear: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Stowed Compact',
            values: { colorway: 'coast_guard_orange', pauldronsTier: 1, scale: 0.85, strapMode: 'tucked', hasStrobeAndGear: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Marine Yellow',
            values: { colorway: 'marine_yellow', pauldronsTier: 3, scale: 1.15, strapMode: 'worn', hasStrobeAndGear: true, openAmount: 0.4, nightMode: false }
        },
        night_or_state: {
            label: 'Night Rescue Strobe',
            values: { colorway: 'coast_guard_orange', pauldronsTier: 2, scale: 1.0, strapMode: 'worn', hasStrobeAndGear: true, openAmount: 0.8, nightMode: true }
        },
        alt_silhouette: {
            label: 'Tactical Stowed Pack',
            values: { colorway: 'tactical_navy', pauldronsTier: 2, scale: 0.95, strapMode: 'tucked', hasStrobeAndGear: true, openAmount: 0.2, nightMode: false }
        }
    },
    relatedAssets: ['rescue_life_ring', 'waterproof_dry_bag', 'marine_flare_gun', 'coast_guard_helmet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coast_guard_orange', 'marine_yellow', 'tactical_navy'], 'coast_guard_orange');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const hasStrobeAndGear = options.hasStrobeAndGear !== undefined ? Boolean(options.hasStrobeAndGear) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, pauldronsTier, scale: S, strapMode, hasStrobeAndGear, openAmount, nightMode });

    const PALETTES = {
        coast_guard_orange: {
            shell: '#F25C2A',
            shellAccent: '#D9431A',
            webbing: '#262B33',
            solas: '#E2EBF2',
            hardware: '#B8C4D0',
            toggle: '#F2C12E',
            strobe: '#00E5FF'
        },
        marine_yellow: {
            shell: '#F2C12E',
            shellAccent: '#D49A1A',
            webbing: '#1E2733',
            solas: '#EEF5FB',
            hardware: '#D4A24C',
            toggle: '#E03C31',
            strobe: '#FF9E2C'
        },
        tactical_navy: {
            shell: '#2B4263',
            shellAccent: '#1E304A',
            webbing: '#232830',
            solas: '#C8D6E5',
            hardware: '#8A96A6',
            toggle: '#F25C2A',
            strobe: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.coast_guard_orange;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.04
    });

    const torsoHalfW = (clr.torsoHalfW || 0.21) * S;
    const torsoDepth = (clr.torsoDepth || 0.24) * S;
    const backClearZ = Math.max(0.026 * S, (clr.backClearZ || 0.028) * S);
    const shoulderBridgeY = (clr.shoulderBridgeY || 0.22) * S;

    const L = strictLayout({
        S,
        torsoHalfW,
        torsoDepth,
        backClearZ,
        shoulderBridgeY,
        packPivotY: 0.14 * S,
        backW: Math.max(0.32 * S, torsoHalfW * 1.48),
        upperH: 0.185 * S,
        lowerH: 0.155 * S,
        packD: 0.088 * S,
        collarW: Math.max(0.27 * S, torsoHalfW * 1.24),
        collarH: 0.064 * S,
        collarD: 0.092 * S,
        chestZ: -(torsoDepth + 0.068 * S),
        chestLobeW: 0.132 * S,
        chestLobeH: 0.148 * S,
        chestLobeD: 0.070 * S,
        chestLobeX: Math.max(0.092 * S, torsoHalfW * 0.48),
        chestUpperY: 0.055 * S,
        chestLowerY: -0.105 * S,
        strapX: Math.max(0.115 * S, torsoHalfW * 0.56),
        rHandle: 0.011 * S,
        rStrobe: 0.018 * S,
        rCo2: 0.017 * S,
        rCord: 0.0045 * S
    });

    const matShell = makeMat('mat_vest_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matShellAccent = makeMat('mat_vest_accent', 'secondary_trim', {
        color: pal.shellAccent, roughness: 0.56, metalness: 0.05, microKind: 'cloth_fold'
    });
    const matWebbing = makeMat('mat_vest_webbing', 'cloth_accent', {
        color: pal.webbing, roughness: 0.86, metalness: 0.02, microKind: 'cloth'
    });
    const matSolas = makeMat('mat_reflective_solas', 'secondary_trim', {
        color: pal.solas, roughness: 0.30, metalness: 0.44, hdrMetalness: 0.72,
        dayEmissive: pal.solas, dayEmissiveIntensity: 0.0,
        nightEmissive: pal.solas, nightEmissiveIntensity: 0.42
    });
    const matHardware = makeMat('mat_vest_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBuckle = makeMat('mat_vest_buckle', 'secondary_trim', {
        color: '#2E333B', roughness: 0.46, metalness: 0.08
    });
    const matToggle = makeMat('mat_vest_toggle', 'secondary_trim', {
        color: pal.toggle, roughness: 0.42, metalness: 0.06
    });
    const matGlass = makeMat('mat_strobe_glass', 'glass_clear', {
        color: '#EEF5FB', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matStrobeLed = makeMat('mat_strobe_led', 'emissive_core', {
        color: pal.strobe, roughness: 0.12, metalness: 0.10,
        emissive: pal.strobe, emissiveIntensity: nightMode ? 1.8 : 0.25,
        dayEmissive: pal.strobe, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.strobe, nightEmissiveIntensity: 1.8,
        nightUseAccent: true
    });

    const matSpecDecal = makeCanvasDecal('mat_vest_spec_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(24, 30, 38, 0.88)';
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 6;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = '#F2C12E';
        ctx.fillRect(36, 36, w - 72, 34);
        ctx.fillStyle = '#181E26';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SOLAS PFD-150N', w * 0.5, 54, w - 90);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('RESCUE BUOYANCY', w * 0.5, h * 0.56, w - 80);
        ctx.fillStyle = '#C8D6E5';
        ctx.font = '600 18px sans-serif';
        ctx.fillText('AUTO-INFLATE · MARINE SPEC', w * 0.5, h * 0.78, w - 80);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coast_guard_orange;
        if (matByName.mat_vest_shell) matByName.mat_vest_shell.color.set(p.shell);
        if (matByName.mat_vest_accent) matByName.mat_vest_accent.color.set(p.shellAccent);
        if (matByName.mat_vest_webbing) matByName.mat_vest_webbing.color.set(p.webbing);
        if (matByName.mat_vest_hardware) matByName.mat_vest_hardware.color.set(p.hardware);
        if (matByName.mat_vest_toggle) matByName.mat_vest_toggle.color.set(p.toggle);
        if (matByName.mat_reflective_solas) {
            matByName.mat_reflective_solas.color.set(p.solas);
            setDayEmissive(matByName.mat_reflective_solas, p.solas, 0.0);
            setNightEmissive(matByName.mat_reflective_solas, p.solas, 0.42);
        }
        if (matByName.mat_strobe_led) {
            matByName.mat_strobe_led.color.set(p.strobe);
            setDayEmissive(matByName.mat_strobe_led, p.strobe, 0.25);
            setNightEmissive(matByName.mat_strobe_led, p.strobe, 1.8);
        }
    });

    // 1. Stationary Back-Mount Lumbar Pad & Spine Cushions (on animGroup)
    const mountPad = markNamedPart(makeMesh(
        'vest_mount_pad',
        makeRoundedBox(L.backW * 0.84, 0.31 * S, 0.028 * S, 0.010 * S, 2, 2.4),
        matWebbing
    ));
    mountPad.position.set(0, -0.01 * S, 0.014 * S);
    animGroup.add(mountPad);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const spinePad = makeMesh(
            `vest_spine_cushion_${tag}`,
            makeRoundedBox(0.075 * S, 0.25 * S, 0.022 * S, 0.008 * S, 2, 2.4),
            matShellAccent
        );
        spinePad.position.set(sgn * 0.072 * S, -0.01 * S, 0.024 * S);
        animGroup.add(spinePad);
    }

    const topDRing = makeMesh(
        'vest_top_d_ring',
        makeTaperedTube(
            [[-0.022 * S, 0.145 * S, 0.018 * S], [-0.022 * S, 0.172 * S, 0.018 * S], [0.022 * S, 0.172 * S, 0.018 * S], [0.022 * S, 0.145 * S, 0.018 * S]],
            0.0055 * S, 12, 8, { closed: true }
        ),
        matHardware
    );
    animGroup.add(topDRing);

    // 2. Main Dorsal Buoyancy Assembly (pack_sway_pivot with strict -4 deg negative X cap)
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.packPivotY, L.backClearZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const backUpper = markNamedPart(makeMesh(
        'vest_back_chamber_upper',
        makeRoundedBox(L.backW, L.upperH, L.packD, 0.026 * S, { segments: 3, smoothness: 2.5, taper: 0.94 }),
        matShell
    ));
    backUpper.position.set(0, -0.055 * S, L.packD * 0.5);
    packSwayPivot.add(backUpper);

    const backLower = markNamedPart(makeMesh(
        'vest_back_chamber_lower',
        makeRoundedBox(L.backW * 0.94, L.lowerH, L.packD * 0.94, 0.024 * S, { segments: 3, smoothness: 2.5, taper: 1.04 }),
        matShell
    ));
    backLower.position.set(0, -0.225 * S, L.packD * 0.48);
    packSwayPivot.add(backLower);

    // Curved Side Buoyancy Bolsters
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const bolster = markNamedPart(makeMesh(
            `vest_side_bolster_${tag}`,
            makeRoundedBox(0.068 * S, 0.28 * S, 0.082 * S, 0.022 * S, 2, 2.4),
            matShellAccent
        ));
        bolster.position.set(sgn * (L.backW * 0.48 + 0.012 * S), -0.145 * S, L.packD * 0.24);
        bolster.rotation.y = -sgn * 0.28;
        packSwayPivot.add(bolster);
    }

    // Horizontal Webbing Cinch Belts & SOLAS Reflective Strips
    const beltMid = makeMesh(
        'vest_back_belt_mid',
        makeRoundedBox(L.backW + 0.022 * S, 0.032 * S, L.packD + 0.014 * S, 0.008 * S, 2, 2.3),
        matWebbing
    );
    beltMid.position.set(0, -0.145 * S, L.packD * 0.49);
    packSwayPivot.add(beltMid);

    const beltBot = makeMesh(
        'vest_back_belt_bot',
        makeRoundedBox(L.backW * 0.95 + 0.020 * S, 0.030 * S, L.packD * 0.94 + 0.014 * S, 0.008 * S, 2, 2.3),
        matWebbing
    );
    beltBot.position.set(0, -0.268 * S, L.packD * 0.48);
    packSwayPivot.add(beltBot);

    const solasTop = makeMesh(
        'vest_solas_strip_top',
        makeRoundedBox(L.backW * 0.78, 0.026 * S, 0.010 * S, 0.003 * S, 2, 2.2),
        matSolas
    );
    solasTop.position.set(0, 0.002 * S, L.packD + 0.002 * S);
    packSwayPivot.add(solasTop);

    const solasBot = makeMesh(
        'vest_solas_strip_bot',
        makeRoundedBox(L.backW * 0.74, 0.026 * S, 0.010 * S, 0.003 * S, 2, 2.2),
        matSolas
    );
    solasBot.position.set(0, -0.205 * S, L.packD * 0.94 + 0.002 * S);
    packSwayPivot.add(solasBot);

    // Rescue Drag Handle & Bar-Tack Clamps
    const grabHandle = markNamedPart(makeMesh(
        'vest_rescue_grab_handle',
        makeTaperedTube(
            [
                [-0.068 * S, -0.022 * S, L.packD - 0.008 * S],
                [-0.062 * S, -0.022 * S, L.packD + 0.034 * S],
                [0.062 * S, -0.022 * S, L.packD + 0.034 * S],
                [0.068 * S, -0.022 * S, L.packD - 0.008 * S]
            ],
            L.rHandle, 16, 8, { profile: 'strap', aspect: 0.48, normalHint: [0, 1, 0] }
        ),
        matWebbing
    ));
    packSwayPivot.add(grabHandle);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const clampBox = makeMesh(
            `vest_handle_clamp_${tag}`,
            makeRoundedBox(0.024 * S, 0.034 * S, 0.016 * S, 0.004 * S, 2, 2.2),
            matBuckle
        );
        clampBox.position.set(sgn * 0.066 * S, -0.022 * S, L.packD - 0.002 * S);
        packSwayPivot.add(clampBox);
    }

    // Recessed Top Emergency Kit Bay (revealed when collar lid flips open)
    const kitBay = makeMesh(
        'vest_top_kit_recess',
        makeRecessedPanel(L.collarW * 0.82, 0.028 * S, L.collarD * 0.72, 0.014 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }),
        matWebbing
    );
    kitBay.position.set(0, 0.036 * S, L.packD * 0.5);
    packSwayPivot.add(kitBay);

    // Mounted Marine Spec Decal on Lower Dorsal Panel
    mountSurfaceDecal('vest_spec_label_decal', backUpper, matSpecDecal, [0.16 * S, 0.072 * S], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        offsetUV: [0, -0.032 * S],
        conformToSurface: 'auto',
        parent: packSwayPivot
    });

    // 3. Hinged Inflatable Neck-Support Collar / Emergency Kit Lid (flap_lid_pivot)
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, 0.044 * S, 0.012 * S], {
        role: 'collar_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-110, 0] },
        defaultOpenRatio: openAmount
    }));
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', {
        rot: [-openAmount * (Math.PI * 0.52), 0, 0]
    });

    const collarPillow = markNamedPart(makeMesh(
        'vest_collar_pillow',
        makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.024 * S, { segments: 3, smoothness: 2.5, taper: 0.90 }),
        matShell
    ));
    collarPillow.position.set(0, L.collarH * 0.45, L.collarD * 0.44);
    flapLidOffset.add(collarPillow);

    const collarTrim = makeMesh(
        'vest_collar_rim_trim',
        makeRoundedBox(L.collarW + 0.012 * S, 0.018 * S, L.collarD + 0.010 * S, 0.006 * S, 2, 2.2),
        matWebbing
    );
    collarTrim.position.set(0, 0.008 * S, L.collarD * 0.44);
    flapLidOffset.add(collarTrim);

    const collarSolas = makeMesh(
        'vest_collar_solas_patch',
        makeRoundedBox(L.collarW * 0.68, 0.010 * S, 0.028 * S, 0.003 * S, 2, 2.2),
        matSolas
    );
    collarSolas.position.set(0, L.collarH * 0.90, L.collarD * 0.44);
    flapLidOffset.add(collarSolas);

    const collarPullTab = makeMesh(
        'vest_collar_pull_tab',
        makeRoundedBox(0.048 * S, 0.016 * S, 0.028 * S, 0.005 * S, 2, 2.2),
        matToggle
    );
    collarPullTab.position.set(0, 0.016 * S, L.collarD * 0.94);
    flapLidOffset.add(collarPullTab);

    // 4. Torso-Conformed Worn Harness + Front Chest Buoyancy Lobes vs. Tucked Stowed Straps
    if (strapMode === 'worn') {
        const wornGroup = makeGroup('vest_worn_harness_group');
        animGroup.add(wornGroup);

        for (const [idx, sgn] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';

            // Over-shoulder torso-conformed webbing strap
            const shoulderStrap = markNamedPart(makeMesh(
                `vest_shoulder_strap_${tag}`,
                makeTorsoConformedStrap(
                    clr,
                    [sgn * L.strapX, L.packPivotY + 0.02 * S, L.backClearZ + 0.032 * S],
                    [sgn * L.chestLobeX, L.chestUpperY + L.chestLobeH * 0.44, L.chestZ + 0.022 * S],
                    { mode: 'over_shoulder', strapWidth: 0.044 * S, strapThick: 0.014 * S, inBackMountSpace: true }
                ),
                matWebbing
            ));
            wornGroup.add(shoulderStrap);

            // Padded shoulder buoyancy arch guard + SOLAS strip
            const shPad = makeMesh(
                `vest_shoulder_pad_${tag}`,
                makeRoundedBox(0.068 * S, 0.028 * S, 0.135 * S, 0.010 * S, 2, 2.4),
                matShell
            );
            shPad.position.set(sgn * L.strapX, L.shoulderBridgeY + 0.018 * S, -L.torsoDepth * 0.44);
            wornGroup.add(shPad);

            const shSolas = makeMesh(
                `vest_shoulder_solas_${tag}`,
                makeRoundedBox(0.052 * S, 0.008 * S, 0.065 * S, 0.002 * S, 2, 2.2),
                matSolas
            );
            shSolas.position.set(sgn * L.strapX, L.shoulderBridgeY + 0.033 * S, -L.torsoDepth * 0.44);
            wornGroup.add(shSolas);

            // Front Chest Segmented Buoyancy Lobes (Upper & Lower)
            const chestUpper = markNamedPart(makeMesh(
                `vest_chest_lobe_upper_${tag}`,
                makeRoundedBox(L.chestLobeW, L.chestLobeH, L.chestLobeD, 0.022 * S, { segments: 3, smoothness: 2.5, taper: 0.92 }),
                matShell
            ));
            chestUpper.position.set(sgn * L.chestLobeX, L.chestUpperY, L.chestZ);
            wornGroup.add(chestUpper);

            const chestLower = markNamedPart(makeMesh(
                `vest_chest_lobe_lower_${tag}`,
                makeRoundedBox(L.chestLobeW * 1.04, L.chestLobeH * 0.94, L.chestLobeD * 0.96, 0.022 * S, { segments: 3, smoothness: 2.5, taper: 1.04 }),
                matShell
            ));
            chestLower.position.set(sgn * L.chestLobeX, L.chestLowerY, L.chestZ);
            wornGroup.add(chestLower);

            const chestSolas = makeMesh(
                `vest_chest_solas_${tag}`,
                makeRoundedBox(L.chestLobeW * 0.72, 0.024 * S, 0.008 * S, 0.002 * S, 2, 2.2),
                matSolas
            );
            chestSolas.position.set(sgn * L.chestLobeX, L.chestUpperY + 0.028 * S, L.chestZ - L.chestLobeD * 0.5 - 0.002 * S);
            wornGroup.add(chestSolas);

            // Side-Wrap Waist Webbing Straps (Upper & Lower Rib Cinch)
            for (const [bIdx, bY] of [-0.01 * S, -0.125 * S].entries()) {
                const sideStrap = makeMesh(
                    `vest_waist_strap_${bIdx + 1}_${tag}`,
                    makeTaperedTube(
                        [
                            [sgn * (L.backW * 0.46), bY, L.backClearZ + 0.032 * S],
                            [sgn * (L.torsoHalfW + 0.048 * S), bY, -L.torsoDepth * 0.46],
                            [sgn * (L.chestLobeX + L.chestLobeW * 0.44), bY, L.chestZ + 0.006 * S]
                        ],
                        0.015 * S, 14, 8, { profile: 'strap', aspect: 0.34, normalHint: [sgn, 0, 0] }
                    ),
                    matWebbing
                );
                wornGroup.add(sideStrap);
            }
        }

        // 3 Front Center Quick-Release Side-Squeeze Buckles bridging Left & Right Chest Lobes
        for (const [bIdx, buckleY] of [0.065 * S, -0.045 * S, -0.135 * S].entries()) {
            const bridgeStrap = makeMesh(
                `vest_front_cinch_${bIdx + 1}`,
                makeRoundedBox(L.chestLobeX * 2.0 + L.chestLobeW * 0.85, 0.026 * S, 0.014 * S, 0.004 * S, 2, 2.2),
                matWebbing
            );
            bridgeStrap.position.set(0, buckleY, L.chestZ - L.chestLobeD * 0.48);
            wornGroup.add(bridgeStrap);

            const buckleHousing = markNamedPart(makeMesh(
                `vest_buckle_housing_${bIdx + 1}`,
                makeRoundedBox(0.056 * S, 0.038 * S, 0.024 * S, 0.006 * S, 2, 2.3),
                matBuckle
            ));
            buckleHousing.position.set(0, buckleY, L.chestZ - L.chestLobeD * 0.54);
            wornGroup.add(buckleHousing);

            const buckleClip = makeMesh(
                `vest_buckle_clip_${bIdx + 1}`,
                makeRoundedBox(0.020 * S, 0.042 * S, 0.016 * S, 0.004 * S, 2, 2.2),
                matToggle
            );
            buckleClip.position.set(0, buckleY, L.chestZ - L.chestLobeD * 0.58);
            wornGroup.add(buckleClip);
        }
    } else {
        // Tucked / Stowed Compact Side Straps & Clips
        for (const [idx, sgn] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const tuckedLoop = makeMesh(
                `vest_tucked_strap_${tag}`,
                makeTaperedTube(
                    [
                        [sgn * (L.backW * 0.46), -0.06 * S, L.packD * 0.42],
                        [sgn * (L.backW * 0.56), -0.145 * S, L.packD * 0.42],
                        [sgn * (L.backW * 0.46), -0.23 * S, L.packD * 0.42]
                    ],
                    0.014 * S, 12, 8, { profile: 'strap', aspect: 0.35, normalHint: [sgn, 0, 0] }
                ),
                matWebbing
            );
            packSwayPivot.add(tuckedLoop);

            const tuckedClip = makeMesh(
                `vest_tucked_buckle_${tag}`,
                makeRoundedBox(0.030 * S, 0.044 * S, 0.022 * S, 0.005 * S, 2, 2.2),
                matBuckle
            );
            tuckedClip.position.set(sgn * (L.backW * 0.54), -0.145 * S, L.packD * 0.44);
            packSwayPivot.add(tuckedClip);
        }
    }

    // 5. Asymmetric Emergency Gear: Deployable LED Strobe (-X Left) & CO2 Inflator + Whistle (+X Right)
    if (hasStrobeAndGear) {
        const strobeArmPivot = markNamedPart(mountPivotAtLocal(
            'strobe_arm_pivot',
            packSwayPivot,
            [-(L.backW * 0.42), 0.018 * S, L.packD * 0.58],
            {
                role: 'strobe_mast',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['x'],
                limitsDeg: { x: [-60, 15] },
                defaultOpenRatio: openAmount
            }
        ));
        const strobeOffset = makeOffsetGroup(strobeArmPivot, 'strobe_arm_offset', {
            rot: [-openAmount * 0.55, 0, 0]
        });

        const strobeMount = makeMesh(
            'vest_strobe_mount',
            makeRoundedBox(0.036 * S, 0.028 * S, 0.034 * S, 0.006 * S, 2, 2.3),
            matBuckle
        );
        strobeMount.position.set(0, 0.010 * S, 0);
        strobeOffset.add(strobeMount);

        const strobeBody = markNamedPart(makeMesh(
            'vest_strobe_housing',
            makeLatheProfile([
                [0, 0],
                [L.rStrobe * 0.95, 0],
                [L.rStrobe, 0.012 * S],
                [L.rStrobe * 0.92, 0.048 * S],
                [L.rStrobe * 0.78, 0.054 * S],
                [0, 0.054 * S]
            ], 14),
            matToggle
        ));
        strobeBody.position.set(0, 0.018 * S, 0);
        strobeOffset.add(strobeBody);

        const strobeLed = makeMesh(
            'vest_strobe_led',
            makeLatheProfile([
                [0, 0],
                [L.rStrobe * 0.48, 0],
                [L.rStrobe * 0.45, 0.018 * S],
                [L.rStrobe * 0.25, 0.026 * S],
                [0, 0.028 * S]
            ], 12),
            matStrobeLed,
            false
        );
        strobeLed.position.set(0, 0.070 * S, 0);
        strobeOffset.add(strobeLed);

        const strobeDome = makeMesh(
            'vest_strobe_dome',
            makeLatheProfile([
                [0, 0],
                [L.rStrobe * 0.80, 0],
                [L.rStrobe * 0.78, 0.018 * S],
                [L.rStrobe * 0.62, 0.034 * S],
                [L.rStrobe * 0.34, 0.042 * S],
                [0, 0.044 * S]
            ], 14),
            matGlass,
            false
        );
        strobeDome.position.set(0, 0.068 * S, 0);
        strobeOffset.add(strobeDome);

        // Right-side (+X) CO2 Manual Inflation Cartridge, Pull Cord & Toggle
        const co2X = L.backW * 0.44;
        const co2Cyl = markNamedPart(makeMesh(
            'vest_co2_cylinder',
            makeLatheProfile([
                [0, 0],
                [L.rCo2 * 0.86, 0],
                [L.rCo2, 0.012 * S],
                [L.rCo2, 0.088 * S],
                [L.rCo2 * 0.55, 0.106 * S],
                [L.rCo2 * 0.45, 0.118 * S],
                [0, 0.118 * S]
            ], 14),
            matHardware
        ));
        co2Cyl.position.set(co2X, -0.255 * S, L.packD * 0.72);
        packSwayPivot.add(co2Cyl);

        const co2Clamp = makeMesh(
            'vest_co2_clamp',
            makeRoundedBox(0.044 * S, 0.036 * S, 0.042 * S, 0.008 * S, 2, 2.2),
            matWebbing
        );
        co2Clamp.position.set(co2X, -0.205 * S, L.packD * 0.68);
        packSwayPivot.add(co2Clamp);

        const pullCord = makeMesh(
            'vest_pull_cord',
            makeTaperedTube(
                [
                    [co2X, -0.252 * S, L.packD * 0.72],
                    [co2X + 0.018 * S, -0.295 * S, L.packD * 0.80],
                    [co2X + 0.008 * S, -0.335 * S, L.packD * 0.78]
                ],
                L.rCord, 10, 6
            ),
            matWebbing
        );
        packSwayPivot.add(pullCord);

        const pullToggle = markNamedPart(makeMesh(
            'vest_pull_toggle',
            makeRoundedBox(0.042 * S, 0.018 * S, 0.018 * S, 0.006 * S, 2, 2.4),
            matToggle
        ));
        pullToggle.position.set(co2X + 0.008 * S, -0.340 * S, L.packD * 0.78);
        packSwayPivot.add(pullToggle);

        // Pealess Marine Rescue Whistle clipped to Upper Right Bolster
        const whistle = markNamedPart(makeMesh(
            'vest_rescue_whistle',
            makeRoundedBox(0.022 * S, 0.056 * S, 0.020 * S, 0.006 * S, 2, 2.3),
            matToggle
        ));
        whistle.position.set(L.backW * 0.46, -0.048 * S, L.packD * 0.82);
        whistle.rotation.z = -0.18;
        packSwayPivot.add(whistle);
    }

    // 6. Standard Hardware Sockets & Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('top_stack', flapLidOffset, [0, L.collarH * 0.92, L.collarD * 0.44], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([backUpper, backLower], { name: 'col_vest_back', type: 'box', parentNode: packSwayPivot, pad: 0.01 * S, layer: 'equipment' });
    addAutoCollider([collarPillow], { name: 'col_vest_collar', type: 'box', parentNode: flapLidOffset, pad: 0.008 * S, layer: 'equipment' });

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