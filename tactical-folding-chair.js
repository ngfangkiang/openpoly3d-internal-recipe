// Asset: tactical_folding_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Tactical X-frame folding field chair with contoured Cordura cushions, articulated seat & armrests,
// rear MOLLE webbing panel + morale patch decal, side utility pouch, and fold-out canteen holder.

export const meta = {
    id: 'tactical_folding_chair',
    name: 'Tactical Folding Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'folding_mechanism', 'tactical_gear_mount'],
    sceneTags: ['chair', 'folding_chair', 'tactical', 'industrial', 'seating', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'coyote_tan', 'stealth_black'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.52, min: 0.44, max: 0.62, step: 0.02 },
        hasTacticalRig: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Drab Field Chair', values: { colorway: 'olive_drab', accentColor: '', seatWidth: 0.52, hasTacticalRig: true, foldAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Recon Stool', values: { colorway: 'coyote_tan', accentColor: '', seatWidth: 0.44, hasTacticalRig: false, foldAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Heavy Ops Command Chair', values: { colorway: 'stealth_black', accentColor: '', seatWidth: 0.62, hasTacticalRig: true, foldAmount: 0.0, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night FOB Strobe Active', values: { colorway: 'olive_drab', accentColor: '#00E5FF', seatWidth: 0.54, hasTacticalRig: true, foldAmount: 0.3, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Half-Folded Desert Frame', values: { colorway: 'coyote_tan', accentColor: '#FF9E2C', seatWidth: 0.56, hasTacticalRig: false, foldAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_field_table', 'ammo_crate_storage', 'portable_comms_rack', 'camp_lantern_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'coyote_tan', 'stealth_black'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.44, 0.62, 0.52);
    const hasTacticalRig = options.hasTacticalRig !== undefined ? Boolean(options.hasTacticalRig) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasTacticalRig, foldAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { fabric: '#4B5942', webbing: '#363F30', frame: '#2E343B', rubber: '#22262B', hardware: '#C89B4B', patchBg: '#2B3326', glow: '#39FF88' },
        coyote_tan: { fabric: '#9C825D', webbing: '#6E583D', frame: '#3A3632', rubber: '#262422', hardware: '#B8C4D0', patchBg: '#4A3C2C', glow: '#FF9E2C' },
        stealth_black: { fabric: '#343A42', webbing: '#23272E', frame: '#1F2329', rubber: '#181B20', hardware: '#9AA8B8', patchBg: '#1B1F26', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.45 * S,
        seatY: 0.45 * S,
        seatThick: 0.056 * S,
        backTopY: 0.89 * S,
        backBotY: 0.48 * S,
        armY: 0.65 * S,
        frameHalfW: (seatWidth * 0.5 + 0.020) * S,
        innerHalfW: (seatWidth * 0.5 - 0.004) * S,
        footZFront: 0.23 * S,
        footZRear: -0.25 * S,
        hingeY: 0.415 * S,
        hingeZ: -0.155 * S,
        backTopZ: -0.255 * S,
        rTube: 0.015 * S,
        rStrut: 0.012 * S,
        rFoot: 0.024 * S,
        rBolt: 0.012 * S,
        rCup: 0.048 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matFabric = makeMat('mat_chair_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matWebbing = makeMat('mat_chair_webbing', 'secondary_trim', {
        color: pal.webbing, roughness: 0.78, metalness: 0.03, microKind: 'leather', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_chair_rubber', 'primary_surface', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matFrame = makeMat('mat_chair_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, weathering: 'subtle'
    });
    const matHardware = makeMat('mat_chair_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_tactical_patch', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.hardware;
        ctx.beginPath();
        ctx.moveTo(46, h * 0.62); ctx.lineTo(84, h * 0.34); ctx.lineTo(122, h * 0.62);
        ctx.lineTo(106, h * 0.62); ctx.lineTo(84, h * 0.46); ctx.lineTo(62, h * 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EFE9D8';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAC-04', 148, h * 0.42, w - 180);
        ctx.fillStyle = pal.hardware;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('FIELD OPS // SPEC', 150, h * 0.72, w - 180);
    }, { width: 512, height: 256, roughness: 0.74, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_fabric) matByName.mat_chair_fabric.color.set(p.fabric);
        if (matByName.mat_chair_webbing) matByName.mat_chair_webbing.color.set(p.webbing);
        if (matByName.mat_chair_frame) matByName.mat_chair_frame.color.set(p.frame);
        if (matByName.mat_chair_rubber) matByName.mat_chair_rubber.color.set(p.rubber);
        if (matByName.mat_chair_hardware) matByName.mat_chair_hardware.color.set(p.hardware);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.20);
            setNightEmissive(matByName.mat_chair_glow, g, 1.65);
        }
    });

    // ---- 1. X-Frame Tubular Steel Chassis & Non-Slip Feet ----
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, 0.016 * S],
        [L.rTube * 1.25, 0.042 * S], [L.rTube * 1.15, 0.056 * S], [0, 0.056 * S]
    ], 10);
    const boltGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rBolt, -0.022 * S], [L.rBolt, 0.022 * S], [0, 0.022 * S]
    ], 8);

    const crossY = 0.23 * S;
    const crossZ = -0.015 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ox = sgn * L.frameHalfW;
        const ix = sgn * L.innerHalfW;

        const mainLegPts = [
            [ox, 0.020 * S, L.footZFront],
            [ox, crossY, crossZ + 0.01 * S],
            [ox, L.hingeY, L.hingeZ],
            [ox, L.backTopY - 0.03 * S, L.backTopZ]
        ];
        const mainLeg = markNamedPart(makeMesh(
            `frame_main_leg_${tag}`,
            makeTaperedTube(mainLegPts, L.rTube, 18, 10, { capEnds: true }),
            matFrame
        ));
        animGroup.add(mainLeg);

        const rearLegPts = [
            [ix, 0.020 * S, L.footZRear],
            [ix, crossY, crossZ - 0.006 * S],
            [ix, L.seatY - 0.042 * S, 0.18 * S]
        ];
        const rearLeg = markNamedPart(makeMesh(
            `frame_rear_leg_${tag}`,
            makeTaperedTube(rearLegPts, L.rTube * 0.94, 14, 10, { capEnds: true }),
            matFrame
        ));
        animGroup.add(rearLeg);

        const footF = makeMesh(`foot_pad_f_${tag}`, footGeo, matRubber);
        footF.position.set(ox, 0, L.footZFront);
        const footB = makeMesh(`foot_pad_b_${tag}`, footGeo, matRubber);
        footB.position.set(ix, 0, L.footZRear);
        animGroup.add(footF, footB);

        const xGusset = makeMesh(
            `x_hinge_gusset_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.068 * S, 0.068 * S, 0.012 * S, 2, L.smooth)),
            matFrame
        );
        xGusset.position.set((ox + ix) * 0.5, crossY, crossZ);
        const xBolt = makeMesh(`x_hinge_bolt_${tag}`, boltGeo, matHardware);
        xBolt.rotation.z = Math.PI * 0.5;
        xBolt.position.set(ox + sgn * 0.008 * S, crossY, crossZ);
        animGroup.add(xGusset, xBolt);

        const seatBracket = makeMesh(
            `seat_hinge_bracket_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.062 * S, 0.010 * S, 2, L.smooth)),
            matFrame
        );
        seatBracket.position.set(ox, L.hingeY, L.hingeZ);
        const seatBolt = makeMesh(`seat_hinge_bolt_${tag}`, boltGeo, matHardware);
        seatBolt.rotation.z = Math.PI * 0.5;
        seatBolt.position.set(ox + sgn * 0.008 * S, L.hingeY, L.hingeZ);
        animGroup.add(seatBracket, seatBolt);

        const stopCap = makeMesh(
            `front_seat_rest_${tag}`,
            makeRoundedBox(0.036 * S, 0.032 * S, 0.044 * S, 0.008 * S, 1, 2.5),
            matRubber
        );
        stopCap.position.set(ix, L.seatY - 0.034 * S, 0.18 * S);
        animGroup.add(stopCap);
    }

    // Horizontal Cross-Stretchers & Top Backrest Arch
    makeStrutBetween('stretcher_front_low', [-L.frameHalfW, 0.125 * S, 0.12 * S], [L.frameHalfW, 0.125 * S, 0.12 * S], L.rStrut, matFrame, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('stretcher_rear_low', [-L.innerHalfW, 0.135 * S, -0.14 * S], [L.innerHalfW, 0.135 * S, -0.14 * S], L.rStrut, matFrame, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('stretcher_front_support', [-L.innerHalfW, L.seatY - 0.048 * S, 0.175 * S], [L.innerHalfW, L.seatY - 0.048 * S, 0.175 * S], L.rStrut, matFrame, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('hinge_axle_bar', [-L.frameHalfW, L.hingeY, L.hingeZ], [L.frameHalfW, L.hingeY, L.hingeZ], L.rStrut * 0.95, matHardware, { parent: animGroup, embed: 0.012 * S });

    const topRailPts = [
        [-L.frameHalfW, L.backTopY - 0.03 * S, L.backTopZ],
        [-L.frameHalfW * 0.85, L.backTopY + 0.015 * S, L.backTopZ - 0.008 * S],
        [0, L.backTopY + 0.024 * S, L.backTopZ - 0.012 * S],
        [L.frameHalfW * 0.85, L.backTopY + 0.015 * S, L.backTopZ - 0.008 * S],
        [L.frameHalfW, L.backTopY - 0.03 * S, L.backTopZ]
    ];
    const topRail = markNamedPart(makeMesh('frame_top_arch', makeTaperedTube(topRailPts, L.rTube, 18, 10, { capEnds: true }), matFrame));
    animGroup.add(topRail);

    const handlePts = [
        [-0.085 * S, L.backTopY + 0.018 * S, L.backTopZ - 0.010 * S],
        [-0.055 * S, L.backTopY + 0.058 * S, L.backTopZ - 0.018 * S],
        [0.055 * S, L.backTopY + 0.058 * S, L.backTopZ - 0.018 * S],
        [0.085 * S, L.backTopY + 0.018 * S, L.backTopZ - 0.010 * S]
    ];
    const carryHandle = makeMesh('back_carry_handle', makeTaperedTube(handlePts, 0.010 * S, 12, 8, { profile: 'strap', aspect: 0.65, normalHint: [0, 0, 1] }), matWebbing);
    animGroup.add(carryHandle);

    // ---- 2. Contoured Tactical Backrest + Rear MOLLE Panel & Patch Decal ----
    const backTilt = -0.205;
    const backMidY = (L.backBotY + L.backTopY) * 0.5;
    const backMidZ = L.hingeZ + (backMidY - L.hingeY) * Math.sin(backTilt);
    const backH = (L.backTopY - L.backBotY) * 0.94;
    const backW = L.seatW - 0.012 * S;

    const backGroup = makeOffsetGroup(animGroup, 'backrest_tilt_group', { rot: [backTilt, 0, 0], pos: [0, backMidY, backMidZ] });

    const backMain = markNamedPart(makeMesh(
        'backrest_cushion_main',
        makeRoundedBox(backW, backH, 0.052 * S, 0.022 * S, 3, 2.25),
        matFabric
    ));
    backGroup.add(backMain);

    for (let i = 0; i < 3; i++) {
        const by = (i - 1) * (backH * 0.27);
        const bolster = makeMesh(
            `backrest_bolster_${i + 1}`,
            makeRoundedBox(backW * 0.84, backH * 0.21, 0.028 * S, 0.012 * S, 2, 2.2),
            matFabric
        );
        bolster.position.set(0, by, 0.022 * S);
        backGroup.add(bolster);
    }

    for (const sgn of [-1, 1]) {
        const sleeve = makeMesh(
            `backrest_frame_sleeve_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.044 * S, backH * 0.88, 0.058 * S, 0.014 * S, 2, 2.4),
            matWebbing
        );
        sleeve.position.set(sgn * (L.frameHalfW - 0.004 * S), 0, -0.002 * S);
        backGroup.add(sleeve);
    }

    const rearPanel = markNamedPart(makeMesh(
        'backrest_rear_panel',
        makeRecessedPanel(backW * 0.86, backH * 0.86, 0.022 * S, 0.022 * S, 0.012 * S, 0.005 * S, { face: '-z' }),
        matWebbing
    ));
    rearPanel.position.set(0, 0, -0.024 * S);
    backGroup.add(rearPanel);

    for (let i = 0; i < 3; i++) {
        const my = -backH * 0.26 + i * (0.048 * S);
        const molle = makeMesh(
            `rear_molle_strap_${i + 1}`,
            makeRoundedBox(backW * 0.74, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.6),
            matFabric
        );
        molle.position.set(0, my, -0.036 * S);
        backGroup.add(molle);
    }

    const patchPad = makeMesh(
        'rear_velcro_patch_pad',
        makeRoundedBox(0.165 * S, 0.082 * S, 0.012 * S, 0.004 * S, 1, 2.6),
        matRubber
    );
    patchPad.position.set(-0.04 * S, backH * 0.24, -0.035 * S);
    backGroup.add(patchPad);
    mountSurfaceDecal('decal_rear_morale_patch', patchPad, matPatchDecal, [0.152 * S, 0.074 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const beaconBody = makeMesh('rear_beacon_clip', makeRoundedBox(0.032 * S, 0.056 * S, 0.022 * S, 0.006 * S, 1, 2.5), matRubber);
    beaconBody.position.set(backW * 0.27, backH * 0.23, -0.040 * S);
    const beaconLed = makeMesh('rear_beacon_led', makeRoundedBox(0.020 * S, 0.028 * S, 0.012 * S, 0.005 * S, 1, 2.4), matGlow, false);
    beaconLed.position.set(backW * 0.27, backH * 0.23, -0.050 * S);
    backGroup.add(beaconBody, beaconLed);

    // ---- 3. Articulated Folding Seat (seat_pivot -> seat_fold_offset) ----
    const seatPivot = markNamedPart(mountPivotAtLocal('seat_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'seat_fold', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-82, 0] }, defaultOpenRatio: foldAmount
    }));
    const seatOff = makeOffsetGroup(seatPivot, 'seat_fold_offset', { rot: [-foldAmount * 1.25, 0, 0] });

    const seatCenterZ = 0.195 * S;
    const seatLocalY = L.seatY - L.hingeY;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.innerHalfW - 0.014 * S);
        makeStrutBetween(`seat_frame_rail_${tag}`, [sx, -0.004 * S, 0], [sx, -0.004 * S, L.seatD - 0.06 * S], L.rStrut, matFrame, { parent: seatOff, embed: 0.010 * S });
    }
    makeStrutBetween('seat_frame_front_bar', [-(L.innerHalfW - 0.014 * S), -0.004 * S, L.seatD - 0.06 * S], [L.innerHalfW - 0.014 * S, -0.004 * S, L.seatD - 0.06 * S], L.rStrut, matFrame, { parent: seatOff, embed: 0.010 * S });

    const lockLatch = makeMesh('seat_under_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.036 * S, 0.006 * S, 1, 2.5)), matHardware);
    lockLatch.position.set(0, -0.018 * S, L.seatD - 0.08 * S);
    seatOff.add(lockLatch);

    const seatCushion = markNamedPart(makeMesh(
        'seat_cushion_main',
        makeRoundedBox(L.seatW - 0.036 * S, L.seatThick, L.seatD, 0.024 * S, 3, 2.2),
        matFabric
    ));
    seatCushion.position.set(0, seatLocalY - L.seatThick * 0.5, seatCenterZ);
    seatOff.add(seatCushion);

    for (const sgn of [-1, 1]) {
        const thighBolster = makeMesh(
            `seat_thigh_bolster_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.068 * S, 0.034 * S, L.seatD * 0.84, 0.015 * S, 2, 2.2),
            matWebbing
        );
        thighBolster.position.set(sgn * (L.seatW * 0.5 - 0.044 * S), seatLocalY - 0.008 * S, seatCenterZ);
        seatOff.add(thighBolster);
    }

    const frontLip = makeMesh(
        'seat_front_waterfall',
        makeRoundedBox(L.seatW - 0.056 * S, 0.044 * S, 0.046 * S, 0.018 * S, 2, 2.2),
        matWebbing
    );
    frontLip.position.set(0, seatLocalY - 0.026 * S, seatCenterZ + L.seatD * 0.5 - 0.012 * S);
    seatOff.add(frontLip);

    // ---- 4. Optional Tactical Rig: Armrests, MOLLE Pouch, Canteen Holder & Rear Gear Roll ----
    if (hasTacticalRig) {
        const armZAnchor = L.hingeZ + (L.armY - L.hingeY) * Math.sin(backTilt);
        const armLen = 0.36 * S;
        const armFoldRad = -foldAmount * 1.15;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ax = sgn * L.frameHalfW;
            const armPivot = markNamedPart(mountPivotAtLocal(`armrest_${tag}_pivot`, animGroup, [ax, L.armY, armZAnchor], {
                role: 'armrest_fold', kind: 'rigid_pivot', axes: ['x'],
                limitsDeg: { x: [-75, 0] }, defaultOpenRatio: foldAmount
            }));
            const armOff = makeOffsetGroup(armPivot, `armrest_${tag}_offset`, { rot: [armFoldRad, 0, 0] });

            const armClamp = makeMesh(`armrest_clamp_${tag}`, makeRoundedBox(0.042 * S, 0.046 * S, 0.046 * S, 0.010 * S, 1, 2.5), matFrame);
            const armRail = makeMesh(`armrest_rail_${tag}`, makeRoundedBox(0.026 * S, 0.022 * S, armLen, 0.008 * S, 1, 2.5), matFrame);
            armRail.position.set(0, -0.006 * S, armLen * 0.5);
            const armPad = markNamedPart(makeMesh(
                `armrest_pad_${tag}`,
                makeRoundedBox(0.062 * S, 0.032 * S, armLen * 0.92, 0.013 * S, 2, 2.25),
                matRubber
            ));
            armPad.position.set(0, 0.014 * S, armLen * 0.50);
            armOff.add(armClamp, armRail, armPad);

            if (sgn > 0) {
                // Left (+X) front fold-out canteen / cup holder
                const holderBracket = makeMesh('canteen_holder_bracket', makeRoundedBox(0.038 * S, 0.024 * S, 0.056 * S, 0.006 * S, 1, 2.5), matFrame);
                holderBracket.position.set(0.024 * S, -0.006 * S, armLen - 0.04 * S);
                const cupGeo = makeLatheProfile([
                    [0, -0.095 * S], [L.rCup * 0.82, -0.095 * S], [L.rCup, -0.012 * S],
                    [L.rCup * 1.06, 0.008 * S], [L.rCup * 0.90, 0.008 * S],
                    [L.rCup * 0.86, -0.080 * S], [0, -0.080 * S]
                ], 14);
                const cupCage = markNamedPart(makeMesh('canteen_cup_holder', cupGeo, matWebbing));
                cupCage.position.set(0.054 * S, 0.004 * S, armLen - 0.04 * S);
                const cupRim = makeMesh('canteen_holder_rim', new THREE.TorusGeometry(L.rCup * 0.98, 0.007 * S, 8, 16), matHardware);
                cupRim.rotation.x = Math.PI * 0.5;
                cupRim.position.set(0.054 * S, 0.008 * S, armLen - 0.04 * S);
                armOff.add(holderBracket, cupCage, cupRim);
                cupGeo.dispose();

                addSocket('cup_slot', armOff, [0.054 * S, -0.078 * S, armLen - 0.04 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
            } else {
                // Right (-X) MOLLE tactical side utility pouch (Hero Asymmetry)
                const pouchBody = markNamedPart(makeMesh(
                    'tactical_side_pouch',
                    makeRoundedBox(0.072 * S, 0.165 * S, 0.195 * S, 0.018 * S, 2, 2.2),
                    matWebbing
                ));
                pouchBody.position.set(-0.048 * S, -0.092 * S, armLen * 0.52);
                const pouchFlap = makeMesh(
                    'tactical_pouch_flap',
                    makeRoundedBox(0.080 * S, 0.054 * S, 0.204 * S, 0.014 * S, 2, 2.2),
                    matFabric
                );
                pouchFlap.position.set(-0.050 * S, -0.028 * S, armLen * 0.52);
                const pouchBuckle = makeMesh(
                    'tactical_pouch_buckle',
                    bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.036 * S, 0.032 * S, 0.005 * S, 1, 2.5)),
                    matHardware
                );
                pouchBuckle.position.set(-0.088 * S, -0.068 * S, armLen * 0.52);
                const pouchLed = makeMesh('tactical_pouch_marker', makeRoundedBox(0.012 * S, 0.018 * S, 0.024 * S, 0.004 * S, 1, 2.5), matGlow, false);
                pouchLed.position.set(-0.088 * S, -0.030 * S, armLen * 0.52 + 0.055 * S);
                armOff.add(pouchBody, pouchFlap, pouchBuckle, pouchLed);

                addSocket('interior_socket', armOff, [-0.048 * S, -0.045 * S, armLen * 0.52], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
            }
        }

        // Rear compression gear roll slung under the backrest
        const rollGeo = makeLatheProfile([
            [0, -L.seatW * 0.38], [0.054 * S, -L.seatW * 0.36], [0.058 * S, -L.seatW * 0.26],
            [0.058 * S, L.seatW * 0.26], [0.054 * S, L.seatW * 0.36], [0, L.seatW * 0.38]
        ], 12);
        const gearRoll = markNamedPart(makeMesh('rear_tactical_gear_roll', rollGeo, matFabric));
        gearRoll.rotation.z = Math.PI * 0.5;
        gearRoll.position.set(0, -backH * 0.34, -0.082 * S);
        backGroup.add(gearRoll);
        rollGeo.dispose();

        for (const sgn of [-1, 1]) {
            const strap = makeMesh(
                `rear_roll_strap_${sgn > 0 ? 'l' : 'r'}`,
                new THREE.TorusGeometry(0.061 * S, 0.008 * S, 8, 16),
                matWebbing
            );
            strap.rotation.y = Math.PI * 0.5;
            strap.position.set(sgn * (L.seatW * 0.20), -backH * 0.34, -0.082 * S);
            const buckle = makeMesh(
                `rear_roll_buckle_${sgn > 0 ? 'l' : 'r'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.5)),
                matHardware
            );
            buckle.position.set(sgn * (L.seatW * 0.20), -backH * 0.34, -0.144 * S);
            backGroup.add(strap, buckle);
        }
    }

    footGeo.dispose();
    boltGeo.dispose();

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('seat_point', seatOff, [0, seatLocalY, seatCenterZ], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('top_stack', animGroup, [0, L.backTopY + 0.026 * S, L.backTopZ - 0.012 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_chair_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(seatOff, { name: 'col_chair_seat', type: 'box', parentNode: seatOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}