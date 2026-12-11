// Asset: scout_mech | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Archetype: 16B_combat_walker_mech (biped_humanoid) | Dual-Layer Hard-Surface Recon Walker

export const meta = {
    id: 'scout_mech',
    name: 'Scout Mech',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'biped_walker', 'recon_scout', 'openable_cockpit'],
    sceneTags: ['mech', 'scout', 'recon', 'biped', 'scifi', 'mecha'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'recon_olive', options: ['recon_olive', 'arctic_ghost', 'desert_viper', 'crimson_ace'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasReconPod: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0, min: 0, max: 1, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Recon Olive', values: { colorway: 'recon_olive', accentColor: '', armorBulk: 1.0, hasReconPod: true, openAmount: 0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Striker', values: { colorway: 'desert_viper', accentColor: '', armorBulk: 0.85, hasReconPod: false, openAmount: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Ace Open', values: { colorway: 'crimson_ace', accentColor: '', armorBulk: 1.2, hasReconPod: true, openAmount: 0.8, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ops', values: { colorway: 'arctic_ghost', accentColor: '#00E5FF', armorBulk: 1.05, hasReconPod: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Stripped', values: { colorway: 'arctic_ghost', accentColor: '#FF9E2C', armorBulk: 0.9, hasReconPod: false, openAmount: 0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['heavy_assault_mech', 'mech_repair_gantry', 'recon_drone_pod', 'scifi_energy_cell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        buildHumanoidRigTrunk, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand,
        buildTelescopingPiston, makeHelmetShell, makeHelmetVisor,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['recon_olive', 'arctic_ghost', 'desert_viper', 'crimson_ace'], 'recon_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorBulk = clamp(options.armorBulk, 0.85, 1.2, 1.0);
    const hasReconPod = options.hasReconPod !== undefined ? Boolean(options.hasReconPod) : true;
    const openAmount = clamp(options.openAmount, 0, 1, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armorBulk, hasReconPod, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        recon_olive: { armor: '#5A714C', trim: '#D4A24C', frame: '#2E343E', chrome: '#B8C4D0', rubber: '#22262C', glow: '#00E5FF', unitCode: 'SC-07' },
        arctic_ghost: { armor: '#DCE4EC', trim: '#3B6EA5', frame: '#323944', chrome: '#C8D4E0', rubber: '#232830', glow: '#00E5FF', unitCode: 'AR-12' },
        desert_viper: { armor: '#C9A875', trim: '#7A5434', frame: '#33363C', chrome: '#C0B8A8', rubber: '#262422', glow: '#FF9E2C', unitCode: 'DV-04' },
        crimson_ace: { armor: '#B8333D', trim: '#E0B256', frame: '#252932', chrome: '#D4C298', rubber: '#1F2228', glow: '#FF3B6B', unitCode: 'CA-01' }
    };
    const pal = PALETTES[colorway] || PALETTES.recon_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bW = 1 + (armorBulk - 1) * 0.65;
    const soleH = 0.14 * S;
    const lowerLegLen = 0.46 * S;
    const upperLegLen = 0.44 * S;
    const hipY = soleH + lowerLegLen + upperLegLen;
    const torsoH = 0.68 * S;
    const chestLocalY = 0.34 * S;

    const L = strictLayout({
        S,
        bW,
        soleH,
        lowerLegLen,
        upperLegLen,
        hipY,
        torsoLocalY: 0.14 * S,
        chestLocalY,
        torsoH,
        neckLocalY: torsoH + 0.02 * S,
        chestToNeckY: torsoH + 0.02 * S - chestLocalY,
        headH: 0.58 * S,
        torsoW: 0.72 * S * bW,
        torsoD: 0.54 * S * bW,
        hipHalfW: 0.22 * S * bW,
        shoulderHalfW: 0.46 * S * bW,
        upperArmLen: 0.36 * S,
        lowerArmLen: 0.36 * S,
        rLegTop: 0.095 * S,
        rLegJoint: 0.078 * S,
        rLegEnd: 0.068 * S,
        rArmTop: 0.072 * S,
        rArmJoint: 0.060 * S,
        rArmEnd: 0.052 * S,
        rNeck: 0.105 * S,
        packW: 0.48 * S * bW,
        packH: 0.44 * S,
        packD: 0.26 * S,
        hasReconPod,
        openAmount
    });

    const matArmor = makeMat('mat_mech_armor', 'primary_surface', {
        color: pal.armor,
        roughness: Math.min(0.26, roleProfile.roughnessLadder.armorOrPaint || 0.24),
        metalness: 0.26,
        hdrMetalness: 0.46,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_mech_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.34,
        metalness: 0.38,
        hdrMetalness: 0.68,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_mech_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: Math.max(0.46, roleProfile.roughnessLadder.innerFrame || 0.46),
        metalness: 0.54,
        hdrMetalness: 0.84,
        microKind: 'metal'
    });
    const matChrome = makeMat('mat_mech_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_mech_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matSeat = makeMat('mat_cockpit_seat', 'cloth_accent', {
        color: '#3A322C',
        roughness: 0.76,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matGlow = makeMat('mat_mech_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matUnitDecal = makeCanvasDecal('mat_unit_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F5F7FA';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = pal.trim;
        ctx.fillRect(36, 36, w - 72, 42);
        ctx.fillStyle = '#181C22';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RECON DIVISION', w * 0.5, 58, w - 96);
        ctx.fillStyle = '#F5F7FA';
        ctx.font = 'bold 124px sans-serif';
        ctx.fillText(pal.unitCode, w * 0.5, h * 0.52, w - 80);
        ctx.fillStyle = pal.trim;
        for (let i = 0; i < 6; i++) {
            ctx.fillRect(48 + i * 72, h - 76, 44, 26);
        }
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });

    const matHudDecal = makeCanvasDecal('mat_cockpit_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0B1622';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, h * 0.28, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.15, h * 0.5);
        ctx.lineTo(w * 0.85, h * 0.5);
        ctx.moveTo(w * 0.5, h * 0.15);
        ctx.lineTo(w * 0.5, h * 0.85);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('SYS OK', 34, 62, 180);
        ctx.textAlign = 'right';
        ctx.fillText('RNG 420M', w - 34, 62, 180);
        ctx.fillRect(34, h - 54, 150, 18);
        ctx.fillRect(w - 184, h - 54, 150, 18);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.recon_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mech_armor) matByName.mat_mech_armor.color.set(p.armor);
        if (matByName.mat_mech_trim) matByName.mat_mech_trim.color.set(p.trim);
        if (matByName.mat_mech_frame) matByName.mat_mech_frame.color.set(p.frame);
        if (matByName.mat_mech_chrome) matByName.mat_mech_chrome.color.set(p.chrome);
        if (matByName.mat_mech_glow) {
            matByName.mat_mech_glow.color.set(g);
            setDayEmissive(matByName.mat_mech_glow, g, 0.38);
            setNightEmissive(matByName.mat_mech_glow, g, 1.55);
        }
        if (matByName.mat_cockpit_hud) {
            setDayEmissive(matByName.mat_cockpit_hud, g, 0.45);
            setNightEmissive(matByName.mat_cockpit_hud, g, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // --- Pelvis & Hip Armor (hipsPivot) ---
    const pelvisCore = makeMesh('pelvis_frame', makeRoundedBox(L.hipHalfW * 2.1, 0.20 * S, 0.36 * S, 0.03 * S, 2, 2.5), matFrame);
    pelvisCore.position.set(0, 0.03 * S, 0);
    const groinGuard = makeMesh('pelvis_front_armor', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * bW, 0.24 * S, 0.14 * S, 0.028 * S, 2, 2.55, 1.12)), matArmor);
    groinGuard.position.set(0, 0.02 * S, 0.17 * S);
    const rearSkirt = makeMesh('pelvis_rear_armor', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S * bW, 0.20 * S, 0.12 * S, 0.024 * S, 2, 2.55)), matArmor);
    rearSkirt.position.set(0, 0.02 * S, -0.17 * S);
    trunk.hipsPivot.add(pelvisCore, groinGuard, rearSkirt);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hipSkirt = makeMesh(`hip_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.22 * S, 0.32 * S, 0.02 * S, 2, 2.55)), matTrim);
        hipSkirt.position.set(sgn * (L.hipHalfW + 0.11 * S), 0.04 * S, 0);
        hipSkirt.rotation.z = sgn * 0.18;
        trunk.hipsPivot.add(hipSkirt);
    }

    // --- Lower Torso / Waist Core (lowerTorsoHost) ---
    const waistCore = makeMesh('waist_inner_column', makeRoundedBox(0.36 * S * bW, 0.30 * S, 0.32 * S, 0.04 * S, 2, 2.4), matFrame);
    waistCore.position.set(0, 0.14 * S, 0);
    const waistArmorFront = makeMesh('waist_front_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S * bW, 0.16 * S, 0.10 * S, 0.02 * S, 2, 2.55)), matArmor);
    waistArmorFront.position.set(0, 0.14 * S, 0.17 * S);
    const waistArmorBack = makeMesh('waist_rear_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S * bW, 0.18 * S, 0.10 * S, 0.02 * S, 2, 2.55)), matFrame);
    waistArmorBack.position.set(0, 0.14 * S, -0.16 * S);
    trunk.lowerTorsoHost.add(waistCore, waistArmorFront, waistArmorBack);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const waistPiston = makeStrutBetween(`waist_actuator_${tag}`, [sgn * 0.17 * S * bW, 0.02 * S, 0.10 * S], [sgn * 0.20 * S * bW, 0.28 * S, 0.08 * S], [0.024 * S, 0.020 * S], matChrome, { parent: trunk.lowerTorsoHost });
        waistPiston.name = `waist_actuator_${tag}`;
    }

    // --- Upper Torso, Sculpted Cockpit Bay & Articulated Chest Hatch (upperTorsoHost) ---
    const uTorsoMidY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const uTorsoTopY = trunk.toUpperTorsoY(L.torsoH);

    const chestBackWall = makeMesh('chest_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, 0.46 * S, 0.22 * S, 0.04 * S, 2, 2.55, 1.08)), matArmor);
    chestBackWall.position.set(0, uTorsoMidY, -0.14 * S * bW);
    const chestTopDeck = makeMesh('chest_collar_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.94, 0.11 * S, L.torsoD * 0.92, 0.03 * S, 2, 2.55)), matArmor);
    chestTopDeck.position.set(0, uTorsoTopY - 0.04 * S, 0);
    const chestFloor = makeMesh('cockpit_bay_floor', makeRoundedBox(0.42 * S * bW, 0.08 * S, 0.34 * S * bW, 0.015 * S, 2, 2.4), matFrame);
    chestFloor.position.set(0, uTorsoMidY - 0.19 * S, 0.06 * S * bW);
    trunk.upperTorsoHost.add(chestBackWall, chestTopDeck, chestFloor);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const chestSide = makeMesh(`chest_flank_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S * bW, 0.44 * S, L.torsoD * 0.92, 0.035 * S, 2, 2.55)), matArmor);
        chestSide.position.set(sgn * (L.torsoW * 0.5 - 0.08 * S * bW), uTorsoMidY, 0.01 * S);
        const intake = makeMesh(`chest_side_vent_${tag}`, makeRecessedPanel(0.06 * S, 0.16 * S, 0.22 * S, 0.02 * S, 0.03 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matFrame);
        intake.position.set(sgn * (L.torsoW * 0.5 + 0.01 * S), uTorsoMidY + 0.04 * S, 0.02 * S);
        const collarGuard = makeMesh(`collar_cheek_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.10 * S, 0.26 * S, 0.02 * S, 2, 2.55)), matTrim);
        collarGuard.position.set(sgn * 0.18 * S * bW, uTorsoTopY + 0.02 * S, 0.01 * S);
        trunk.upperTorsoHost.add(chestSide, intake, collarGuard);
    }

    // Recessed Cockpit Interior: Pilot Seat + Forward HUD Console (hudZ >= seatMaxZ + 0.04 * S)
    const seatBackZ = -0.02 * S * bW;
    const seatPanZ = 0.04 * S * bW;
    const seatMaxZ = seatPanZ + 0.06 * S;
    const seatBack = makeMesh('cockpit_seat_back', makeRoundedBox(0.22 * S, 0.24 * S, 0.05 * S, 0.015 * S, 2, 2.4), matSeat);
    seatBack.position.set(0, uTorsoMidY - 0.02 * S, seatBackZ);
    const seatPan = makeMesh('cockpit_seat_pan', makeRoundedBox(0.22 * S, 0.05 * S, 0.12 * S, 0.012 * S, 2, 2.4), matSeat);
    seatPan.position.set(0, uTorsoMidY - 0.13 * S, seatPanZ);
    const hudConsole = makeMesh('cockpit_hud_console', makeRoundedBox(0.26 * S, 0.14 * S, 0.04 * S, 0.01 * S, 2, 2.4), matFrame);
    hudConsole.position.set(0, uTorsoMidY - 0.06 * S, seatMaxZ + 0.065 * S);
    trunk.upperTorsoHost.add(seatBack, seatPan, hudConsole);
    mountSurfaceDecal('cockpit_hud_screen', hudConsole, matHudDecal, [0.22 * S, 0.10 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    // Articulated Chest Cockpit Hatch (cockpit_pivot -> cockpit_hatch_offset)
    const hatchHingeY = uTorsoTopY - 0.04 * S;
    const hatchHingeZ = L.torsoD * 0.46;
    const cockpitPivot = markNamedPart(mountPivotAtLocal('cockpit_pivot', trunk.upperTorsoHost, [0, hatchHingeY, hatchHingeZ], {
        role: 'cockpit_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const cockpitOffset = makeOffsetGroup(cockpitPivot, 'cockpit_hatch_offset', { rot: [-openAmount * 1.12, 0, 0], pos: [0, 0, 0] });
    const hatchDoor = markNamedPart(makeMesh('cockpit_hatch_door', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S * bW, 0.36 * S, 0.09 * S, 0.028 * S, 2, 2.55)), matArmor));
    hatchDoor.position.set(0, -0.19 * S, 0.02 * S);
    const hatchTrim = makeMesh('cockpit_hatch_visor_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S * bW, 0.07 * S, 0.06 * S, 0.015 * S, 2, 2.55)), matTrim);
    hatchTrim.position.set(0, -0.06 * S, 0.06 * S);
    const chestCore = makeMesh('chest_sensor_core', makeRecessedPanel(0.16 * S, 0.07 * S, 0.05 * S, 0.016 * S, 0.022 * S, 0.006 * S), matGlow, false);
    chestCore.position.set(0, -0.30 * S, 0.06 * S);
    cockpitOffset.add(hatchDoor, hatchTrim, chestCore);
    mountSurfaceDecal('chest_unit_decal', hatchDoor, matUnitDecal, [0.18 * S, 0.18 * S], { face: '+z', offsetUV: [0, 0.01 * S], surfaceOffset: 0.0045, conformToSurface: 'auto' });

    // Neck Column Bridge (prevents HEAD_DETACHED_NECK_GAP)
    const neckGeo = makeLatheProfile([[0, 0], [L.rNeck * 1.15, 0], [L.rNeck, 0.05 * S], [L.rNeck * 0.92, 0.14 * S], [0, 0.14 * S]], 12);
    const neckColumn = makeMesh('neck_column', neckGeo, matFrame);
    neckColumn.position.set(0, uTorsoTopY - 0.03 * S, 0);
    trunk.upperTorsoHost.add(neckColumn);
    neckGeo.dispose();

    // --- Head Assembly (headPivot) ---
    const helmCfg = {
        style: 'combat_helm',
        expand: 0.04 * S,
        crownExpand: 0.05 * S,
        sideExpand: 0.04 * S,
        backExpand: 0.06 * S,
        wallThick: 0.026 * S,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 28,
        faceBotElevDeg: -16,
        chinGuard: false,
        crownRidge: 0.03 * S,
        browOverhang: 0.025 * S
    };
    const headBaseY = L.headH * 0.46;
    const headCoreGeo = makeRoundedBox(L.headH * 0.68, L.headH * 0.72, L.headH * 0.72, L.headH * 0.16, 2, 2.4);
    const headCore = makeMesh('head_inner_cranium', headCoreGeo, matFrame);
    headCore.position.set(0, headBaseY, 0);
    const helmShellGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
    const helmShell = markNamedPart(makeMesh('head_armor_helmet', helmShellGeo, matArmor));
    helmShell.position.set(0, headBaseY, 0);
    const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored' });
    const headVisor = markNamedPart(makeMesh('head_optic_visor', visorGeo, matGlow, false));
    headVisor.position.set(0, headBaseY, 0);
    const chinPlate = makeMesh('head_chin_guard', bakeConvexEdgeHighlight(makeRoundedBox(L.headH * 0.34, L.headH * 0.17, L.headH * 0.20, 0.022 * S, 2, 2.55)), matTrim);
    chinPlate.position.set(0, headBaseY - L.headH * 0.30, L.headH * 0.36);
    const crownCrest = makeMesh('head_sensor_crest', bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.11 * S, L.headH * 0.76, 0.015 * S, 2, 2.55)), matTrim);
    crownCrest.position.set(0, headBaseY + L.headH * 0.48, 0.01 * S);
    const crownLens = makeMesh('head_crown_sensor', makeRoundedBox(0.045 * S, 0.045 * S, 0.04 * S, 0.01 * S, 1, 2.4), matGlow, false);
    crownLens.position.set(0, headBaseY + L.headH * 0.50, L.headH * 0.38);
    trunk.headPivot.add(headCore, helmShell, headVisor, chinPlate, crownCrest, crownLens);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const earPod = makeMesh(`head_ear_comms_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.14 * S, 0.15 * S, 0.018 * S, 2, 2.5)), matFrame);
        earPod.position.set(sgn * (L.headH * 0.48), headBaseY - 0.01 * S, 0);
        trunk.headPivot.add(earPod);
    }
    // Macro Asymmetry #1: Right-Side Dual Comms Antenna Blade on Head
    const commsBase = makeMesh('head_comms_mast', makeRoundedBox(0.024 * S, 0.30 * S, 0.045 * S, 0.008 * S, 1, 2.5), matChrome);
    commsBase.position.set(-(L.headH * 0.52), headBaseY + 0.14 * S, -0.02 * S);
    commsBase.rotation.x = -0.22;
    const commsTip = makeMesh('head_comms_beacon', makeRoundedBox(0.032 * S, 0.04 * S, 0.032 * S, 0.008 * S, 1, 2.4), matGlow, false);
    commsTip.position.set(-(L.headH * 0.52), headBaseY + 0.28 * S, -0.055 * S);
    trunk.headPivot.add(commsBase, commsTip);

    // --- Articulated Pauldrons (pauldron_l_pivot / pauldron_r_pivot under upperTorsoHost) ---
    const pauldronY = trunk.toUpperTorsoY(L.torsoH - 0.06 * S);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pPivot = markNamedPart(mountPivotAtLocal(`pauldron_${tag}_pivot`, trunk.upperTorsoHost, [sgn * (L.torsoW * 0.5 + 0.04 * S), pauldronY, 0], {
            role: 'pauldron_hinge', order: 'XYZ', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-8, 38] : [-38, 8] }
        }));
        const pShell = makeMesh(`pauldron_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S * bW, 0.24 * S, 0.38 * S * bW, 0.04 * S, 2, 2.55)), matArmor);
        pShell.position.set(sgn * (0.11 * S * bW), 0.02 * S, 0);
        pShell.rotation.z = -sgn * 0.16;
        const pTrim = makeMesh(`pauldron_trim_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S * bW, 0.06 * S, 0.40 * S * bW, 0.016 * S, 2, 2.55)), matTrim);
        pTrim.position.set(sgn * (0.12 * S * bW), -0.08 * S, 0);
        pTrim.rotation.z = -sgn * 0.16;
        pPivot.add(pShell, pTrim);

        if (sgn < 0) {
            // Right Pauldron Tactical Fin & Decal
            const rVane = makeMesh('pauldron_r_stabilizer_vane', bakeConvexEdgeHighlight(makeRoundedBox(0.04 * S, 0.16 * S, 0.24 * S, 0.01 * S, 2, 2.55)), matTrim);
            rVane.position.set(-(0.18 * S * bW), 0.14 * S, -0.02 * S);
            rVane.rotation.z = 0.28;
            pPivot.add(rVane);
        } else if (hasReconPod) {
            // Macro Asymmetry #2 (Structure Knob): Left Shoulder Recon Sensor & Micro-Missile Pod (clear of head along +Z)
            const podMount = makeStrutBetween('recon_pod_pylon', [0.10 * S * bW, 0.06 * S, -0.02 * S], [0.22 * S * bW, 0.22 * S, 0.02 * S], [0.032 * S, 0.026 * S], matFrame, { parent: pPivot });
            podMount.name = 'recon_pod_pylon';
            const podBody = markNamedPart(makeMesh('recon_missile_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.34 * S, 0.03 * S, 2, 2.55)), matArmor));
            podBody.position.set(0.24 * S * bW, 0.26 * S, 0.04 * S);
            const podFace = makeMesh('recon_pod_bay', makeRecessedPanel(0.18 * S, 0.16 * S, 0.06 * S, 0.02 * S, 0.035 * S, 0.008 * S), matFrame);
            podFace.position.set(0.24 * S * bW, 0.26 * S, 0.20 * S);
            const podLens = makeMesh('recon_pod_targeter', makeRoundedBox(0.06 * S, 0.06 * S, 0.05 * S, 0.012 * S, 1, 2.4), matGlow, false);
            podLens.position.set(0.32 * S * bW, 0.34 * S, 0.16 * S);
            const podWhisker = makeMesh('recon_pod_antenna', makeRoundedBox(0.018 * S, 0.28 * S, 0.018 * S, 0.005 * S, 1, 2.5), matChrome);
            podWhisker.position.set(0.16 * S * bW, 0.48 * S, -0.08 * S);
            pPivot.add(podBody, podFace, podLens, podWhisker);
        }
    }

    // --- Backpack & Gimballed Thrusters (thruster_l/r_pivot under upperTorsoHost) ---
    const packZ = -(L.torsoD * 0.5 + L.packD * 0.45);
    const packBody = markNamedPart(makeMesh('recon_jump_pack', bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.04 * S, 2, 2.55)), matArmor));
    packBody.position.set(0, uTorsoMidY + 0.03 * S, packZ);
    const packVent = makeMesh('jump_pack_heatsink', makeRecessedPanel(L.packW * 0.72, 0.16 * S, 0.07 * S, 0.02 * S, 0.035 * S, 0.008 * S), matFrame);
    packVent.rotation.y = Math.PI;
    packVent.position.set(0, uTorsoMidY + 0.11 * S, packZ - L.packD * 0.5 - 0.01 * S);
    const packCellGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.24 * S], [0.048 * S, 0.27 * S], [0, 0.27 * S]], 12);
    const packCell = makeMesh('jump_pack_power_cell', packCellGeo, matChrome);
    packCell.position.set(0, uTorsoMidY - 0.14 * S, packZ - L.packD * 0.42);
    const packBeacon = makeMesh('jump_pack_status_light', makeRoundedBox(0.14 * S, 0.045 * S, 0.04 * S, 0.01 * S, 1, 2.4), matGlow, false);
    packBeacon.position.set(0, uTorsoMidY + 0.23 * S, packZ - L.packD * 0.32);
    trunk.upperTorsoHost.add(packBody, packVent, packCell, packBeacon);
    packCellGeo.dispose();

    const nozzleGeo = makeLatheProfile([[0, 0], [0.06 * S, 0], [0.09 * S, -0.14 * S], [0.072 * S, -0.14 * S], [0.045 * S, -0.02 * S], [0, -0.02 * S]], 14);
    const nozzleGlowGeo = makeLatheProfile([[0, -0.02 * S], [0.042 * S, -0.02 * S], [0.064 * S, -0.125 * S], [0, -0.125 * S]], 12);
    let thrusterLPivot = null;
    let thrusterRPivot = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tPivot = markNamedPart(mountPivotAtLocal(`thruster_${tag}_pivot`, trunk.upperTorsoHost, [sgn * (L.packW * 0.34), uTorsoMidY - 0.16 * S, packZ - 0.04 * S], {
            role: 'thruster_gimbal', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-15, 15] }
        }));
        const tOffset = makeOffsetGroup(tPivot, `thruster_${tag}_offset`, { rot: [0.22, 0, sgn * 0.10], pos: [0, 0, 0] });
        const bell = makeMesh(`thruster_bell_${tag}`, nozzleGeo, matFrame);
        const core = makeMesh(`thruster_glow_${tag}`, nozzleGlowGeo, matGlow, false);
        tOffset.add(bell, core);
        if (sgn > 0) thrusterLPivot = tPivot;
        else thrusterRPivot = tPivot;
    }
    nozzleGeo.dispose();
    nozzleGlowGeo.dispose();

    // --- Bipedal Mechanical Arms (arm_l/r_pivot -> forearm_l/r_pivot) ---
    const armY = trunk.toUpperTorsoY(L.torsoH - 0.14 * S);
    const armRefs = {};
    const mittenRefs = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = makeSkinnedLimb(`mech_arm_${tag}`, matFrame, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: L.rArmTop,
            rJoint: L.rArmJoint,
            rEnd: L.rArmEnd,
            radialSeg: 10,
            origin: [sgn * L.shoulderHalfW, armY, 0],
            restAngleZDeg: sgn * 14,
            lowerBendXDeg: -14,
            upperBoneName: `arm_${tag}_pivot`,
            lowerBoneName: `forearm_${tag}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);
        armRefs[tag] = arm;

        const bicepArmor = makeMesh(`bicep_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S * bW, L.upperArmLen * 0.68, 0.16 * S * bW, 0.028 * S, 2, 2.55)), matArmor);
        bicepArmor.position.set(0, -L.upperArmLen * 0.48, 0);
        const elbowDrumGeo = makeLatheProfile([[0, -0.055 * S], [0.068 * S, -0.055 * S], [0.068 * S, 0.055 * S], [0, 0.055 * S]], 12);
        elbowDrumGeo.rotateZ(Math.PI * 0.5);
        const elbowDrum = makeMesh(`elbow_drum_${tag}`, elbowDrumGeo, matChrome);
        elbowDrum.position.set(0, -L.upperArmLen, 0);
        arm.upperAttachFrame.add(bicepArmor, elbowDrum);
        elbowDrumGeo.dispose();

        const cuffGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.88, clearance: 0.016 * S, flareTop: 0.010 * S, flareBot: 0.008 * S }), 0.10);
        const forearmCuff = makeMesh(`forearm_gauntlet_${tag}`, cuffGeo, matArmor);
        const forearmShield = makeMesh(`forearm_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, L.lowerArmLen * 0.64, 0.14 * S * bW, 0.016 * S, 2, 2.55)), matTrim);
        forearmShield.position.set(sgn * (L.rArmJoint + 0.036 * S), -L.lowerArmLen * 0.48, 0.01 * S);
        arm.lowerAttachFrame.add(forearmCuff, forearmShield);

        const handPivot = trunk.attachHandPivot(tag, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(tag, handPivot ?? arm.lowerAttachFrame, matFrame, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S * 1.12
        });
        mittenRefs[tag] = mitten;
    }

    // --- Bipedal Mechanical Legs (leg_l/r_pivot -> shin_l/r_pivot) + Knee Pistons + Stabilizer Feet ---
    const legRefs = {};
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
            origin: [sgn * L.hipHalfW, -0.02 * S, 0],
            lowerBendXDeg: 0,
            upperBoneName: `leg_${tag}_pivot`,
            lowerBoneName: `shin_${tag}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        legRefs[tag] = leg;

        const thighArmor = makeMesh(`thigh_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S * bW, L.upperLegLen * 0.72, 0.25 * S * bW, 0.036 * S, 2, 2.55, 1.08)), matArmor);
        thighArmor.position.set(0, -L.upperLegLen * 0.48, 0.015 * S);
        const thighSidePlate = makeMesh(`thigh_vent_${tag}`, makeRecessedPanel(0.05 * S, 0.14 * S, 0.14 * S, 0.015 * S, 0.025 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        thighSidePlate.position.set(sgn * (0.115 * S * bW), -L.upperLegLen * 0.48, 0);
        const kneeDrumGeo = makeLatheProfile([[0, -0.075 * S], [0.084 * S, -0.075 * S], [0.084 * S, 0.075 * S], [0, 0.075 * S]], 12);
        kneeDrumGeo.rotateZ(Math.PI * 0.5);
        const kneeDrum = makeMesh(`knee_drum_${tag}`, kneeDrumGeo, matChrome);
        kneeDrum.position.set(0, -L.upperLegLen, 0);
        leg.upperAttachFrame.add(thighArmor, thighSidePlate, kneeDrum);
        kneeDrumGeo.dispose();

        const kneeGuard = makeMesh(`knee_guard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S * bW, 0.16 * S, 0.12 * S, 0.025 * S, 2, 2.55)), matTrim);
        kneeGuard.position.set(0, -0.01 * S, 0.12 * S * bW);
        const shinArmor = makeMesh(`shin_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S * bW, L.lowerLegLen * 0.72, 0.23 * S * bW, 0.032 * S, 2, 2.55, 0.92)), matArmor);
        shinArmor.position.set(0, -L.lowerLegLen * 0.50, 0.02 * S);
        const ankleCollar = makeMesh(`ankle_collar_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S * bW, 0.09 * S, 0.22 * S * bW, 0.02 * S, 2, 2.5)), matFrame);
        ankleCollar.position.set(0, -L.lowerLegLen + 0.03 * S, 0);
        leg.lowerAttachFrame.add(kneeGuard, shinArmor, ankleCollar);

        if (hasReconPod) {
            const kneeFin = makeMesh(`shin_stabilizer_fin_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.18 * S, 0.12 * S, 0.01 * S, 2, 2.55)), matTrim);
            kneeFin.position.set(sgn * (0.125 * S * bW), -L.lowerLegLen * 0.36, -0.02 * S);
            leg.lowerAttachFrame.add(kneeFin);
        }

        // Hydraulic Knee Actuator Piston (look_at_pair across knee joint)
        buildTelescopingPiston(
            `knee_piston_${tag}`,
            leg.upperAttachFrame, [0, -L.upperLegLen * 0.45, -0.11 * S * bW],
            leg.lowerAttachFrame, [0, -L.lowerLegLen * 0.42, -0.10 * S * bW],
            [0.028 * S, 0.018 * S],
            { cylinder: matFrame, rod: matChrome }
        );

        // Wide Dual-Toe Stabilizer Foot (flush at y = 0)
        const footPivot = trunk.attachFootPivot(tag, leg.lowerBone, leg.endLocalPos);
        const footHost = footPivot ?? leg.lowerAttachFrame;
        const footBaseY = footPivot ? 0 : leg.endInAttachFrame[1];
        const footGroup = makeGroup(`mech_foot_group_${tag}`);
        footGroup.position.set(0, footBaseY, 0);
        footHost.add(footGroup);

        const footCore = makeMesh(`foot_ankle_block_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * bW, 0.09 * S, 0.26 * S, 0.022 * S, 2, 2.5)), matFrame);
        footCore.position.set(0, -0.045 * S, 0.02 * S);
        const footSole = makeMesh(`foot_rubber_sole_${tag}`, makeRoundedBox(0.28 * S * bW, 0.045 * S, 0.40 * S, 0.012 * S, 2, 2.4), matRubber);
        footSole.position.set(0, -L.soleH + 0.0225 * S, 0.06 * S);
        const heelSpur = makeMesh(`foot_heel_spur_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S * bW, 0.08 * S, 0.14 * S, 0.018 * S, 2, 2.5)), matArmor);
        heelSpur.position.set(0, -L.soleH + 0.065 * S, -0.12 * S);
        footGroup.add(footCore, footSole, heelSpur);

        for (const toeSgn of [-1, 1]) {
            const toeTag = toeSgn > 0 ? 'in' : 'out';
            const toeClaw = makeMesh(`foot_toe_${tag}_${toeTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S * bW, 0.085 * S, 0.20 * S, 0.02 * S, 2, 2.55)), matArmor);
            toeClaw.position.set(toeSgn * 0.072 * S * bW, -L.soleH + 0.075 * S, 0.17 * S);
            footGroup.add(toeClaw);
        }
    }

    // --- Standard & Role-Specific Sockets ---
    if (mittenRefs.r) {
        addSocket('hand_r', mittenRefs.r.host, mittenRefs.r.gripLocalPos, armRefs.r.handSocketForwardRot, {
            accepts: ['weapon_melee', 'weapon_ranged', 'tool'],
            tagRotOffsets: { weapon_ranged: [-Math.PI * 0.5, 0, 0] }
        });
    }
    if (mittenRefs.l) {
        addSocket('hand_l', mittenRefs.l.host, mittenRefs.l.gripLocalPos, armRefs.l.handSocketForwardRot, {
            accepts: ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: { shield: [-Math.PI * 0.5, 0, 0] }
        });
    }
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.98, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headH * 0.52, headRz: L.headH * 0.52, hairCrownExpand: 0 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, uTorsoMidY + 0.03 * S, packZ - L.packD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth: bW, pauldronsTier: 2, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-(L.torsoW * 0.5 + 0.16 * S * bW), pauldronY + 0.20 * S, 0], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    if (thrusterLPivot) addSocket('thruster_fx_l', thrusterLPivot, [0, -0.15 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    if (thrusterRPivot) addSocket('thruster_fx_r', thrusterRPivot, [0, -0.15 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    // --- Analytical Colliders (1-6) ---
    addAutoCollider(trunk.hipsPivot, { name: 'col_mech_body', type: 'capsule', parentNode: trunk.hipsPivot, layer: 'character' });
    addAutoCollider(trunk.upperTorsoHost, { name: 'col_mech_torso', type: 'box', parentNode: trunk.upperTorsoHost, layer: 'character' });
    addAutoCollider(trunk.headPivot, { name: 'col_mech_head', type: 'sphere', parentNode: trunk.headPivot, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: ({ alignShiftY }) => ({
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number((L.hipY + alignShiftY).toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        })
    });
}