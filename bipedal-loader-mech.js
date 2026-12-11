// Asset: bipedal_loader_mech | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Blueprint: Industrial bipedal cargo loader mech (16B_combat_walker_mech, biped_humanoid)
// Features: Tiered rig trunk, articulated cockpit hatch, knee/elbow telescoping pistons, loader claws, 512px hazard decals

export const meta = {
    id: 'bipedal_loader_mech',
    name: 'Bipedal Loader Mech',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.35,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['cargo_loader', 'articulated_mech', 'cockpit_hatch', 'hydraulic_claws'],
    sceneTags: ['mech', 'loader', 'bipedal', 'industrial', 'cargo', 'scifi', 'exosuit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'dock_orange', 'orbital_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasCargoRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0, min: 0, max: 1, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yard Loader',
            values: { colorway: 'hazard_yellow', accentColor: '', armorBulk: 1.0, hasCargoRack: true, openAmount: 0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Dock Unit',
            values: { colorway: 'dock_orange', accentColor: '', armorBulk: 0.85, hasCargoRack: false, openAmount: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Freight Titan',
            values: { colorway: 'hazard_yellow', accentColor: '', armorBulk: 1.2, hasCargoRack: true, openAmount: 0, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Shift Open Hatch',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', armorBulk: 1.05, hasCargoRack: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Bay Hauler',
            values: { colorway: 'dock_orange', accentColor: '#FF9E2C', armorBulk: 1.15, hasCargoRack: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['industrial_cargo_crate', 'hydraulic_gantry_crane', 'dock_charging_bay', 'scifi_energy_cell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, registerJoint,
        inferHeroMechVehicleRoleProfile, buildHumanoidRigTrunk, makeSkinnedLimb,
        buildVinylMittenHand, buildTelescopingPiston, makeHelmetShell, makeHelmetVisor,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'dock_orange', 'orbital_white'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorBulk = clamp(options.armorBulk, 0.85, 1.2, 1.0);
    const hasCargoRack = options.hasCargoRack !== undefined ? Boolean(options.hasCargoRack) : true;
    const openAmount = clamp(options.openAmount, 0, 1, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armorBulk, hasCargoRack, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hazard_yellow: { armor: '#E8AE28', trim: '#2E343D', frame: '#3A414A', chrome: '#C4D0DC', glow: '#FF9E2C', glass: '#6EC8E8' },
        dock_orange: { armor: '#D95D2B', trim: '#29303A', frame: '#373F49', chrome: '#B8C4D0', glow: '#FF9E2C', glass: '#7BD4F0' },
        orbital_white: { armor: '#DCE4EC', trim: '#343D4B', frame: '#2E3540', chrome: '#CFDCE8', glow: '#00E5FF', glass: '#8FD3F4' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const soleH = 0.14 * S;
    const lowerLegLen = 0.44 * S;
    const upperLegLen = 0.44 * S;
    const hipY = soleH + lowerLegLen + upperLegLen;
    const torsoH = 0.72 * S;

    const L = strictLayout({
        S,
        armorBulk,
        soleH,
        lowerLegLen,
        upperLegLen,
        hipY,
        torsoLocalY: 0.14 * S,
        chestLocalY: 0.34 * S,
        torsoH,
        neckLocalY: torsoH + 0.02 * S,
        headH: 0.56 * S,
        hipHalfW: 0.25 * S,
        shoulderHalfW: (0.48 + 0.06 * armorBulk) * S,
        upperArmLen: 0.44 * S,
        lowerArmLen: 0.44 * S,
        chestW: 0.76 * armorBulk * S,
        chestD: 0.58 * armorBulk * S,
        pelvisW: 0.62 * armorBulk * S,
        pelvisH: 0.24 * S,
        pelvisD: 0.44 * armorBulk * S,
        rLegTop: 0.115 * S,
        rLegJoint: 0.095 * S,
        rLegEnd: 0.088 * S,
        rArmTop: 0.092 * S,
        rArmJoint: 0.078 * S,
        rArmEnd: 0.072 * S,
        rPistonCyl: 0.036 * S,
        rPistonRod: 0.020 * S,
        rBeacon: 0.045 * S
    });

    const matArmor = makeMat('mat_loader_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.25,
        metalness: 0.22,
        hdrMetalness: 0.34,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_loader_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.52,
        metalness: 0.16,
        microKind: 'rubber'
    });
    const matFrame = makeMat('mat_loader_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.54,
        hdrMetalness: 0.84
    });
    const matChrome = makeMat('mat_loader_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_loader_rubber', 'secondary_trim', {
        color: '#252930',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matSeat = makeMat('mat_loader_seat', 'cloth_accent', {
        color: '#4E3929',
        roughness: 0.76,
        metalness: 0.03,
        microKind: 'leather'
    });
    const matGlass = makeMat('mat_loader_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.46,
        depthWrite: false
    });
    const matGlow = makeMat('mat_loader_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matDecalChest = makeCanvasDecal('mat_loader_chest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#22262D';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#F2B824';
        for (let i = -h; i < w + h; i += 52) {
            ctx.beginPath();
            ctx.moveTo(i, 16);
            ctx.lineTo(i + 24, 16);
            ctx.lineTo(i - 44, 96);
            ctx.lineTo(i - 68, 96);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#22262D';
        ctx.fillRect(16, 96, w - 32, h - 112);
        ctx.strokeStyle = '#F2B824';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 132px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LD-04', w * 0.5, h * 0.56, w - 72);
        ctx.fillStyle = '#F2B824';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('MAX LOAD 8.0T', w * 0.5, h * 0.82, w - 72);
    }, { size: 512, roughness: 0.36, metalness: 0.08 });

    const matDecalHud = makeCanvasDecal('mat_loader_hud_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0D1C26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 48px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('HYD PSI: 4200', 36, 90, w - 72);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillText('CLAW LOCK: OK', 36, 165, w - 72);
        for (let b = 0; b < 6; b++) {
            ctx.fillStyle = b < 4 ? '#00E5FF' : '#FF9E2C';
            ctx.fillRect(36 + b * 72, 230, 52, 180 - b * 14);
        }
    }, {
        size: 512,
        transparent: false,
        roughness: 0.18,
        metalness: 0.05,
        emissive: '#00E5FF',
        emissiveIntensity: nightMode ? 1.1 : 0.45,
        dayEmissive: '#00E5FF',
        dayEmissiveIntensity: 0.45,
        nightEmissive: '#00E5FF',
        nightEmissiveIntensity: 1.1
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_loader_armor) matByName.mat_loader_armor.color.set(p.armor);
        if (matByName.mat_loader_trim) matByName.mat_loader_trim.color.set(p.trim);
        if (matByName.mat_loader_frame) matByName.mat_loader_frame.color.set(p.frame);
        if (matByName.mat_loader_glass) matByName.mat_loader_glass.color.set(p.glass);
        if (matByName.mat_loader_glow) {
            matByName.mat_loader_glow.color.set(g);
            setDayEmissive(matByName.mat_loader_glow, g, 0.35);
            setNightEmissive(matByName.mat_loader_glow, g, 1.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const hipsPivot = trunk.hipsPivot;
    const torsoPivot = trunk.torsoPivot;
    const upperTorsoHost = trunk.upperTorsoHost;
    const headPivot = trunk.headPivot;

    // ---- Pelvis & Waist Frame ----
    const pelvisBlock = markNamedPart(makeMesh(
        'pelvis_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pelvisW, L.pelvisH, L.pelvisD, 0.04 * S, 2, 2.55)),
        matFrame
    ));
    pelvisBlock.position.set(0, 0.02 * S, 0);
    hipsPivot.add(pelvisBlock);

    const codpiece = makeMesh(
        'pelvis_front_guard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.28 * S, 0.16 * S, 0.035 * S, 2, 2.55, 0.85)),
        matArmor
    );
    codpiece.position.set(0, -0.02 * S, L.pelvisD * 0.46);
    hipsPivot.add(codpiece);

    const waistVent = makeMesh(
        'pelvis_rear_bumper',
        makeRecessedPanel(0.42 * S, 0.18 * S, 0.10 * S, 0.025 * S, 0.04 * S, 0.008 * S),
        matTrim
    );
    waistVent.rotation.y = Math.PI;
    waistVent.position.set(0, 0.02 * S, -L.pelvisD * 0.48);
    hipsPivot.add(waistVent);

    const waistColumn = makeMesh(
        'waist_hydraulic_column',
        makeLatheProfile([[0, 0], [0.16 * S, 0], [0.18 * S, 0.08 * S], [0.15 * S, 0.22 * S], [0, 0.22 * S]], 12),
        matFrame
    );
    waistColumn.position.set(0, 0.06 * S, 0);
    hipsPivot.add(waistColumn);

    // ---- Torso Chassis & Recessed Pilot Cockpit ----
    const chestBack = markNamedPart(makeMesh(
        'torso_back_bulkhead',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chestW, L.torsoH, 0.24 * S, 0.045 * S, 2, 2.55)),
        matFrame
    ));
    chestBack.position.set(0, L.torsoH * 0.5, -0.14 * S);
    torsoPivot.add(chestBack);

    const chestFloor = makeMesh(
        'cockpit_floor_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chestW * 0.94, 0.14 * S, L.chestD * 0.86, 0.03 * S, 2, 2.55)),
        matTrim
    );
    chestFloor.position.set(0, 0.08 * S, 0.06 * S);
    torsoPivot.add(chestFloor);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cowl = makeMesh(
            `chest_side_cowl_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * armorBulk * S, L.torsoH * 0.88, L.chestD * 0.84, 0.038 * S, 2, 2.55)),
            matArmor
        );
        cowl.position.set(sgn * (L.chestW * 0.44), L.torsoH * 0.50, 0.04 * S);
        torsoPivot.add(cowl);

        const cagePillar = makeMesh(
            `cockpit_side_pillar_${tag}_${idx}`,
            makeRoundedBox(0.055 * S, L.torsoH * 0.82, 0.065 * S, 0.015 * S, 2, 2.5),
            matTrim
        );
        cagePillar.position.set(sgn * (L.chestW * 0.31), L.torsoH * 0.50, L.chestD * 0.36);
        torsoPivot.add(cagePillar);
    }

    const chestTopDeck = makeMesh(
        'torso_upper_cowling',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chestW * 0.98, 0.13 * S, L.chestD * 0.94, 0.035 * S, 2, 2.55)),
        matArmor
    );
    chestTopDeck.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.04 * S), 0.02 * S);
    upperTorsoHost.add(chestTopDeck);

    // Pilot Seat & Forward HUD Console (strictly HUD Z >= seatMaxZ + 0.04 * S)
    const seatBase = makeMesh('pilot_seat_cushion', makeRoundedBox(0.32 * S, 0.09 * S, 0.22 * S, 0.025 * S, 2, 2.4), matSeat);
    seatBase.position.set(0, 0.19 * S, 0.02 * S);
    const seatBack = makeMesh('pilot_seat_backrest', makeRoundedBox(0.30 * S, 0.34 * S, 0.08 * S, 0.025 * S, 2, 2.4), matSeat);
    seatBack.position.set(0, 0.38 * S, -0.04 * S);
    const hudHousing = makeMesh('cockpit_hud_console', makeRoundedBox(0.30 * S, 0.14 * S, 0.07 * S, 0.018 * S, 2, 2.5), matTrim);
    hudHousing.position.set(0, 0.34 * S, 0.22 * S);
    const hudScreen = makeMesh('cockpit_hud_screen', makeRoundedBox(0.24 * S, 0.10 * S, 0.014 * S, 0.004 * S, 1, 2.4), matDecalHud, false);
    hudScreen.position.set(0, 0.34 * S, 0.18 * S);
    torsoPivot.add(seatBase, seatBack, hudHousing, hudScreen);

    // Articulated Front Cockpit Roll-Cage Hatch (Zeroed Rest Pose via makeOffsetGroup)
    const cockpitPivot = markNamedPart(mountPivotAtLocal(
        'cockpit_pivot',
        upperTorsoHost,
        [0, trunk.toUpperTorsoY(L.torsoH - 0.08 * S), L.chestD * 0.44],
        { role: 'cockpit_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 0] }, defaultOpenRatio: openAmount }
    ));
    const cockpitOffset = makeOffsetGroup(cockpitPivot, 'cockpit_offset', { rot: [-openAmount * 1.12, 0, 0] });

    const hatchApron = makeMesh(
        'cockpit_hatch_apron',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chestW * 0.64, 0.24 * S, 0.085 * S, 0.025 * S, 2, 2.55)),
        matArmor
    );
    hatchApron.position.set(0, -0.44 * S, 0.04 * S);
    cockpitOffset.add(hatchApron);
    mountSurfaceDecal('chest_unit_decal', hatchApron, matDecalChest, [L.chestW * 0.50, 0.18 * S], {
        face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto', parent: cockpitOffset
    });

    const hatchVisor = makeMesh(
        'cockpit_hatch_visor',
        makeRoundedBox(L.chestW * 0.56, 0.28 * S, 0.045 * S, 0.015 * S, 2, 2.4),
        matGlass,
        false
    );
    hatchVisor.position.set(0, -0.20 * S, 0.03 * S);
    cockpitOffset.add(hatchVisor);

    const hatchTopBar = makeMesh('cockpit_hatch_brow', makeRoundedBox(L.chestW * 0.64, 0.065 * S, 0.08 * S, 0.016 * S, 2, 2.5), matTrim);
    hatchTopBar.position.set(0, -0.04 * S, 0.04 * S);
    cockpitOffset.add(hatchTopBar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bar = makeMesh(`cockpit_cage_bar_${tag}`, makeRoundedBox(0.05 * S, 0.50 * S, 0.06 * S, 0.012 * S, 2, 2.5), matTrim);
        bar.position.set(sgn * (L.chestW * 0.29), -0.26 * S, 0.045 * S);
        const handle = makeMesh(`cockpit_grab_handle_${tag}`, makeRoundedBox(0.028 * S, 0.14 * S, 0.04 * S, 0.008 * S, 1, 2.4), matChrome);
        handle.position.set(sgn * (L.chestW * 0.29), -0.42 * S, 0.095 * S);
        cockpitOffset.add(bar, handle);
    }

    // ---- Neck Bridge & Armored Sensor Head ----
    const neckCol = makeMesh(
        'neck_column',
        makeLatheProfile([[0, 0], [0.13 * S, 0], [0.11 * S, 0.15 * S], [0, 0.15 * S]], 12),
        matFrame
    );
    neckCol.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.03 * S), 0);
    upperTorsoHost.add(neckCol);

    const headCenterY = L.headH * 0.46;
    const helmCfg = {
        style: 'combat_helm',
        expand: 1.12,
        crownExpand: 1.15,
        sideExpand: 1.12,
        backExpand: 1.14,
        wallThick: 0.032 * S,
        faceOpenHalfWDeg: 56,
        chinGuard: false
    };
    const headCore = makeMesh('head_inner_core', makeRoundedBox(L.headH * 0.72, L.headH * 0.68, L.headH * 0.72, 0.08 * S, 2, 2.3), matFrame);
    headCore.position.set(0, headCenterY, 0);
    headPivot.add(headCore);

    const headHelm = markNamedPart(makeMesh('head_armor_shell', bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg)), matArmor));
    headHelm.position.set(0, headCenterY, 0);
    headPivot.add(headHelm);

    const headVisor = makeMesh('head_tactical_visor', makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored' }), matGlass, false);
    headVisor.position.set(0, headCenterY, 0);
    headPivot.add(headVisor);

    const opticStrip = makeMesh('head_optic_glow', makeRoundedBox(L.headH * 0.56, 0.055 * S, 0.06 * S, 0.016 * S, 2, 2.4), matGlow, false);
    opticStrip.position.set(0, headCenterY + 0.02 * S, L.headH * 0.36);
    headPivot.add(opticStrip);

    const chinPlate = makeMesh('head_chin_guard', bakeConvexEdgeHighlight(makeRoundedBox(L.headH * 0.52, 0.11 * S, 0.14 * S, 0.028 * S, 2, 2.55)), matTrim);
    chinPlate.position.set(0, headCenterY - L.headH * 0.34, L.headH * 0.30);
    headPivot.add(chinPlate);

    // Hero Asymmetry: Left Comms Antenna Mast + Right Work Spotlight Pod
    const antennaMast = makeMesh('head_comms_antenna', makeRoundedBox(0.026 * S, 0.34 * S, 0.026 * S, 0.008 * S, 1, 2.4), matFrame);
    antennaMast.position.set(L.headH * 0.52, headCenterY + L.headH * 0.42, -0.04 * S);
    const antennaTip = makeMesh('head_antenna_beacon', makeRoundedBox(0.046 * S, 0.055 * S, 0.046 * S, 0.015 * S, 2, 2.2), matGlow, false);
    antennaTip.position.set(L.headH * 0.52, headCenterY + L.headH * 0.68, -0.04 * S);
    const sideLamp = makeMesh('head_side_spotlight', makeRoundedBox(0.11 * S, 0.11 * S, 0.14 * S, 0.025 * S, 2, 2.5), matTrim);
    sideLamp.position.set(-L.headH * 0.52, headCenterY + 0.06 * S, 0.06 * S);
    const sideLampLens = makeMesh('head_spotlight_lens', makeRoundedBox(0.075 * S, 0.075 * S, 0.03 * S, 0.015 * S, 1, 2.2), matGlow, false);
    sideLampLens.position.set(-L.headH * 0.52, headCenterY + 0.06 * S, 0.135 * S);
    headPivot.add(antennaMast, antennaTip, sideLamp, sideLampLens);

    // ---- Articulated Shoulder Pauldrons (Strictly Clear of Head) ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pPivot = markNamedPart(mountPivotAtLocal(
            `pauldron_${tag}_pivot`,
            upperTorsoHost,
            [sgn * (L.shoulderHalfW - 0.03 * S), trunk.toUpperTorsoY(L.torsoH - 0.05 * S), 0],
            { role: 'shoulder_pauldron', order: 'XYZ', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-8, 38] : [-38, 8] } }
        ));
        const pPlate = makeMesh(
            `pauldron_plate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * armorBulk * S, 0.24 * S, 0.38 * armorBulk * S, 0.042 * S, 2, 2.55)),
            matArmor
        );
        pPlate.position.set(sgn * 0.11 * S, 0.03 * S, 0);
        const pBracket = makeMesh(`pauldron_bracket_${tag}`, makeRoundedBox(0.14 * S, 0.12 * S, 0.24 * S, 0.025 * S, 2, 2.5), matFrame);
        pBracket.position.set(sgn * 0.04 * S, -0.04 * S, 0);
        const pBumper = makeMesh(`pauldron_bumper_${tag}`, makeRoundedBox(0.10 * S, 0.07 * S, 0.34 * armorBulk * S, 0.018 * S, 2, 2.5), matTrim);
        pBumper.position.set(sgn * 0.23 * armorBulk * S, -0.05 * S, 0);
        pPivot.add(pPlate, pBracket, pBumper);
    }

    // ---- Rear Counterweight Reactor Pack & Twin Articulated Thrusters ----
    const backpackY = trunk.toUpperTorsoY(L.torsoH * 0.54);
    const reactorPack = markNamedPart(makeMesh(
        'backpack_reactor_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chestW * 0.84, 0.56 * S, 0.30 * S, 0.045 * S, 2, 2.55)),
        matArmor
    ));
    reactorPack.position.set(0, backpackY, -(L.chestD * 0.5 + 0.10 * S));
    upperTorsoHost.add(reactorPack);

    const reactorVent = makeMesh(
        'backpack_cooling_louver',
        makeRecessedPanel(L.chestW * 0.56, 0.24 * S, 0.08 * S, 0.025 * S, 0.04 * S, 0.008 * S),
        matFrame
    );
    reactorVent.rotation.y = Math.PI;
    reactorVent.position.set(0, backpackY + 0.08 * S, -(L.chestD * 0.5 + 0.24 * S));
    upperTorsoHost.add(reactorVent);

    // Asymmetric Hydraulic Reservoir on Right Side of Backpack
    const hydTank = makeMesh(
        'backpack_hydraulic_tank',
        makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.38 * S], [0.06 * S, 0.42 * S], [0, 0.42 * S]], 12),
        matChrome
    );
    hydTank.position.set(-L.chestW * 0.46, backpackY - 0.18 * S, -(L.chestD * 0.5 + 0.08 * S));
    upperTorsoHost.add(hydTank);

    const thrusterPivots = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tPivot = markNamedPart(mountPivotAtLocal(
            `thruster_${tag}_pivot`,
            upperTorsoHost,
            [sgn * (L.chestW * 0.26), backpackY - 0.22 * S, -(L.chestD * 0.5 + 0.18 * S)],
            { role: 'thruster_nozzle', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 35] } }
        ));
        thrusterPivots[tag] = tPivot;
        const nozzleGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.115 * S, -0.16 * S], [0.075 * S, -0.16 * S], [0, -0.12 * S]], 12);
        const nozzle = makeMesh(`thruster_bell_${tag}`, nozzleGeo, matFrame);
        const core = makeMesh(`thruster_core_${tag}`, makeRoundedBox(0.09 * S, 0.04 * S, 0.09 * S, 0.015 * S, 1, 2.2), matGlow, false);
        core.position.set(0, -0.13 * S, 0);
        tPivot.add(nozzle, core);
    }

    // ---- Structure Toggle: Overhead Roll-Bar Cargo Rack & Work Beacons ----
    if (hasCargoRack) {
        const rackBaseY = trunk.toUpperTorsoY(L.torsoH + 0.04 * S);
        const rackCross = makeMesh('cargo_rack_crossbar', makeRoundedBox(L.chestW * 0.96, 0.065 * S, 0.075 * S, 0.016 * S, 2, 2.5), matTrim);
        rackCross.position.set(0, rackBaseY + 0.28 * S, -(L.chestD * 0.5 + 0.12 * S));
        upperTorsoHost.add(rackCross);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = makeMesh(`cargo_rack_post_${tag}`, makeRoundedBox(0.065 * S, 0.34 * S, 0.075 * S, 0.015 * S, 2, 2.5), matTrim);
            post.position.set(sgn * (L.chestW * 0.42), rackBaseY + 0.12 * S, -(L.chestD * 0.5 + 0.12 * S));
            const beaconHousing = makeMesh(`work_beacon_base_${tag}`, makeRoundedBox(0.11 * S, 0.08 * S, 0.11 * S, 0.02 * S, 2, 2.4), matFrame);
            beaconHousing.position.set(sgn * (L.chestW * 0.42), rackBaseY + 0.34 * S, -(L.chestD * 0.5 + 0.12 * S));
            const beaconBulb = makeMesh(`work_beacon_glow_${tag}`, makeRoundedBox(L.rBeacon * 1.6, L.rBeacon * 1.6, L.rBeacon * 1.6, 0.015 * S, 2, 2.2), matGlow, false);
            beaconBulb.position.set(sgn * (L.chestW * 0.42), rackBaseY + 0.41 * S, -(L.chestD * 0.5 + 0.12 * S));
            const hook = makeMesh(`hoist_hook_${tag}`, makeRoundedBox(0.055 * S, 0.12 * S, 0.08 * S, 0.014 * S, 2, 2.4), matChrome);
            hook.position.set(sgn * (L.chestW * 0.20), rackBaseY + 0.22 * S, -(L.chestD * 0.5 + 0.18 * S));
            upperTorsoHost.add(post, beaconHousing, beaconBulb, hook);
        }
    }

    // ---- Articulated Loader Arms + Hydraulic Claws + Elbow Pistons ----
    const armData = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = makeSkinnedLimb(`mech_arm_${tag}`, matFrame, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: L.rArmTop,
            rJoint: L.rArmJoint,
            rEnd: L.rArmEnd,
            radialSeg: 10,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.torsoH - 0.14 * S), 0],
            restAngleZDeg: sgn * 14,
            lowerBendXDeg: -16,
            upperBoneName: `arm_${tag}_pivot`,
            lowerBoneName: `forearm_${tag}_pivot`,
            parent: upperTorsoHost
        });
        registerJoint(arm.upperBone, {
            ...arm.jointSpecs.upper,
            limitsDeg: { x: [-95, 65], y: [-45, 45], z: sgn > 0 ? [-15, 75] : [-75, 15] }
        });
        registerJoint(arm.lowerBone, {
            ...arm.jointSpecs.lower,
            limitsDeg: { x: [-110, 0] }
        });

        const shDrum = makeMesh(`shoulder_drum_${tag}`, makeLatheProfile([[0, -0.09 * S], [0.11 * S, -0.09 * S], [0.11 * S, 0.09 * S], [0, 0.09 * S]], 12), matFrame);
        shDrum.rotation.z = Math.PI * 0.5;
        arm.upperAttachFrame.add(shDrum);

        const bicepArmor = makeMesh(
            `bicep_armor_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * armorBulk * S, L.upperArmLen * 0.64, 0.22 * armorBulk * S, 0.032 * S, 2, 2.55)),
            matArmor
        );
        bicepArmor.position.set(sgn * 0.02 * S, -L.upperArmLen * 0.48, 0);
        arm.upperAttachFrame.add(bicepArmor);

        const elbowDrum = makeMesh(`elbow_drum_${tag}`, makeLatheProfile([[0, -0.09 * S], [0.09 * S, -0.09 * S], [0.09 * S, 0.09 * S], [0, 0.09 * S]], 12), matFrame);
        elbowDrum.rotation.z = Math.PI * 0.5;
        arm.lowerAttachFrame.add(elbowDrum);

        const forearmBox = makeMesh(
            `forearm_housing_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.23 * armorBulk * S, L.lowerArmLen * 0.72, 0.26 * armorBulk * S, 0.036 * S, 2, 2.55)),
            matArmor
        );
        forearmBox.position.set(0, -L.lowerArmLen * 0.48, 0.02 * S);
        const forearmGuard = makeMesh(`forearm_bumper_${tag}`, makeRoundedBox(0.14 * S, L.lowerArmLen * 0.52, 0.08 * S, 0.018 * S, 2, 2.5), matTrim);
        forearmGuard.position.set(sgn * 0.11 * armorBulk * S, -L.lowerArmLen * 0.48, 0.02 * S);
        arm.lowerAttachFrame.add(forearmBox, forearmGuard);

        buildTelescopingPiston(
            `elbow_piston_${tag}`,
            arm.upperAttachFrame,
            [sgn * 0.08 * S, -L.upperArmLen * 0.45, -0.09 * S],
            arm.lowerAttachFrame,
            [sgn * 0.08 * S, -L.lowerArmLen * 0.42, -0.10 * S],
            [L.rPistonCyl * 0.85, L.rPistonRod * 0.85],
            { cylinder: matFrame, rod: matChrome }
        );

        const handPivot = trunk.attachHandPivot(tag, arm.lowerBone, arm.endLocalPos);
        const handHost = handPivot ?? arm.lowerAttachFrame;
        const mitten = buildVinylMittenHand(tag, handHost, matFrame, {
            lowerArmLen: L.lowerArmLen,
            isWristPivot: Boolean(handPivot),
            endRestRot: arm.endRestRot,
            scale: S
        });

        // Heavy Hydraulic Loader Pincer Jaws flanking the palm
        const clawBaseY = handPivot ? -0.04 * S : -L.lowerArmLen - 0.02 * S;
        const jawOuter = makeMesh(`loader_claw_outer_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.22 * S, 0.16 * S, 0.014 * S, 2, 2.5)), matChrome);
        jawOuter.position.set(sgn * 0.095 * S, clawBaseY - 0.08 * S, 0.05 * S);
        const jawInner = makeMesh(`loader_claw_inner_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.20 * S, 0.14 * S, 0.014 * S, 2, 2.5)), matChrome);
        jawInner.position.set(-sgn * 0.085 * S, clawBaseY - 0.08 * S, 0.05 * S);
        handHost.add(jawOuter, jawInner);

        armData[tag] = { arm, mitten };
    }

    // ---- Articulated Legs + Knee Telescoping Pistons + Dual-Toe Stabilizer Feet ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const leg = makeSkinnedLimb(`mech_leg_${tag}`, matFrame, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: L.rLegTop,
            rJoint: L.rLegJoint,
            rEnd: L.rLegEnd,
            radialSeg: 10,
            isLeg: true,
            origin: [sgn * L.hipHalfW, 0, 0],
            lowerBendXDeg: 0,
            upperBoneName: `leg_${tag}_pivot`,
            lowerBoneName: `shin_${tag}_pivot`,
            parent: hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-55, 40], y: [-20, 20], z: sgn > 0 ? [-10, 28] : [-28, 10] }
        });
        registerJoint(leg.lowerBone, {
            ...leg.jointSpecs.lower,
            limitsDeg: { x: [0, 95] }
        });

        const hipDrum = makeMesh(`hip_drum_${tag}`, makeLatheProfile([[0, -0.09 * S], [0.115 * S, -0.09 * S], [0.115 * S, 0.09 * S], [0, 0.09 * S]], 12), matFrame);
        hipDrum.rotation.z = Math.PI * 0.5;
        leg.upperAttachFrame.add(hipDrum);

        const thighArmor = makeMesh(
            `thigh_armor_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.26 * armorBulk * S, L.upperLegLen * 0.72, 0.30 * armorBulk * S, 0.04 * S, 2, 2.55)),
            matArmor
        );
        thighArmor.position.set(sgn * 0.02 * S, -L.upperLegLen * 0.46, 0.02 * S);
        leg.upperAttachFrame.add(thighArmor);

        const kneeDrum = makeMesh(`knee_drum_${tag}`, makeLatheProfile([[0, -0.10 * S], [0.105 * S, -0.10 * S], [0.105 * S, 0.10 * S], [0, 0.10 * S]], 12), matFrame);
        kneeDrum.rotation.z = Math.PI * 0.5;
        const kneeCap = makeMesh(`knee_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.18 * S, 0.16 * S, 0.032 * S, 2, 2.55)), matTrim);
        kneeCap.position.set(0, 0.02 * S, 0.12 * S);
        const shinGreave = makeMesh(
            `shin_greave_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.25 * armorBulk * S, L.lowerLegLen * 0.74, 0.28 * armorBulk * S, 0.038 * S, 2, 2.55)),
            matArmor
        );
        shinGreave.position.set(0, -L.lowerLegLen * 0.50, 0.04 * S);
        const calfFin = makeMesh(`calf_stabilizer_${tag}`, makeRoundedBox(0.16 * S, L.lowerLegLen * 0.58, 0.14 * S, 0.025 * S, 2, 2.5), matFrame);
        calfFin.position.set(0, -L.lowerLegLen * 0.48, -0.12 * S);
        leg.lowerAttachFrame.add(kneeDrum, kneeCap, shinGreave, calfFin);

        // Coupled Telescoping Knee Hydraulic Actuator
        buildTelescopingPiston(
            `knee_piston_${tag}`,
            leg.upperAttachFrame,
            [sgn * 0.09 * S, -L.upperLegLen * 0.45, -0.12 * S],
            leg.lowerAttachFrame,
            [sgn * 0.09 * S, -L.lowerLegLen * 0.46, -0.13 * S],
            [L.rPistonCyl, L.rPistonRod],
            { cylinder: matFrame, rod: matChrome }
        );

        // Wide Dual-Toe Stabilizer Foot Flush at y = 0
        const footPivot = trunk.attachFootPivot(tag, leg.lowerBone, leg.endLocalPos);
        const footHost = footPivot ?? leg.lowerAttachFrame;
        const ankleY = footPivot ? 0 : -L.lowerLegLen;

        const footChassis = makeMesh(
            `foot_chassis_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.11 * S, 0.36 * S, 0.03 * S, 2, 2.5)),
            matFrame
        );
        footChassis.position.set(0, ankleY - L.soleH + 0.095 * S, 0.04 * S);

        const footSole = makeMesh(`foot_rubber_sole_${tag}`, makeRoundedBox(0.34 * S, 0.045 * S, 0.44 * S, 0.015 * S, 2, 2.4), matRubber);
        footSole.position.set(0, ankleY - L.soleH + 0.0225 * S, 0.06 * S);

        for (const tSgn of [-1, 1]) {
            const toe = makeMesh(
                `foot_toe_${tag}_${tSgn > 0 ? 'in' : 'out'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.085 * S, 0.22 * S, 0.022 * S, 2, 2.55)),
                matArmor
            );
            toe.position.set(tSgn * 0.095 * S, ankleY - L.soleH + 0.068 * S, 0.21 * S);
            footHost.add(toe);
        }

        const heelSpur = makeMesh(`foot_heel_spur_${tag}`, makeRoundedBox(0.22 * S, 0.075 * S, 0.16 * S, 0.02 * S, 2, 2.5), matTrim);
        heelSpur.position.set(0, ankleY - L.soleH + 0.062 * S, -0.16 * S);
        footHost.add(footChassis, footSole, heelSpur);

        // Ankle Rear Stabilizer Strut
        makeStrutBetween(`ankle_brace_${tag}`, [0, ankleY + 0.14 * S, -0.10 * S], [0, ankleY - L.soleH + 0.07 * S, -0.15 * S], [0.026 * S, 0.022 * S], matChrome, { parent: footHost });
    }

    // ---- Standard Blind-Plug Sockets ----
    addSocket('hand_r', armData.r.mitten.host, armData.r.mitten.gripLocalPos, armData.r.arm.handSocketForwardRot, {
        accepts: ['weapon_melee', 'weapon_ranged', 'tool'],
        tagRotOffsets: { weapon_ranged: [-Math.PI * 0.5, 0, 0] }
    });
    addSocket('hand_l', armData.l.mitten.host, armData.l.mitten.gripLocalPos, armData.l.arm.handSocketForwardRot, {
        accepts: ['shield', 'weapon_melee', 'tool'],
        tagRotOffsets: { shield: [-Math.PI * 0.5, 0, 0] }
    });
    addSocket('head_top', headPivot, [0, L.headH * 0.98, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headH * 0.56, headRz: L.headH * 0.54, hairCrownExpand: 1.15 }
    });
    addSocket('back_mount', upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.chestD * 0.5 + 0.25 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth: armorBulk, pauldronsTier: 3, shoulderHalfW: L.shoulderHalfW, chestDepth: L.chestD }
    });
    addSocket('shoulder_mount_r', upperTorsoHost, [-(L.shoulderHalfW - 0.05 * S), trunk.toUpperTorsoY(L.torsoH + 0.10 * S), 0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged', 'tool']
    });
    addSocket('thruster_fx_l', thrusterPivots.l, [0, -0.16 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_r', thrusterPivots.r, [0, -0.16 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    // ---- Analytical Physics Colliders ----
    addAutoCollider([hipsPivot, torsoPivot, headPivot], { name: 'col_mech_body', type: 'capsule', parentNode: hipsPivot, layer: 'character' });
    addAutoCollider(armData.l.arm.upperAttachFrame, { name: 'col_mech_arm_l', type: 'box', parentNode: armData.l.arm.upperAttachFrame, layer: 'character' });
    addAutoCollider(armData.r.arm.upperAttachFrame, { name: 'col_mech_arm_r', type: 'box', parentNode: armData.r.arm.upperAttachFrame, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}