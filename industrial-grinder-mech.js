// Asset: industrial_grinder_mech | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16B_combat_walker_mech | Rig: biped_humanoid (lite_11 / standard_15)
// Features: Rotary Industrial Grinder Arm, Articulated Cockpit Hatch, Hydraulic Knee Pistons, Roll-Cage & Beacon

export const meta = {
    id: 'industrial_grinder_mech',
    name: 'Industrial Grinder Mech',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'industrial_grinder', 'openable_cockpit', 'articulated_biped'],
    sceneTags: ['mech', 'industrial', 'grinder', 'heavy', 'scifi', 'factory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'foundry_orange', 'slag_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasRollCage: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0, min: 0, max: 1, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Loader', values: { colorway: 'hazard_yellow', accentColor: '', armorBulk: 1.0, hasRollCage: true, openAmount: 0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Cutter', values: { colorway: 'foundry_orange', accentColor: '', armorBulk: 0.85, hasRollCage: false, openAmount: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Siege Breaker', values: { colorway: 'slag_slate', accentColor: '', armorBulk: 1.2, hasRollCage: true, openAmount: 0, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Shift Hatch Open', values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', armorBulk: 1.05, hasRollCage: true, openAmount: 0.65, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Frame Foundry', values: { colorway: 'foundry_orange', accentColor: '#00E5FF', armorBulk: 1.1, hasRollCage: false, openAmount: 0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_slag_crusher', 'industrial_power_cell', 'factory_gantry_crane', 'mech_repair_bay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, registerJoint, markNamedPart,
        buildHumanoidRigTrunk, makeSkinnedLimb, buildVinylMittenHand, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeCogPoints,
        makeTaperedTube, makeStrutBetween, makeHelmetShell, makeHelmetVisor, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'foundry_orange', 'slag_slate'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorBulk = clamp(options.armorBulk, 0.85, 1.2, 1.0);
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const openAmount = clamp(options.openAmount, 0, 1, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armorBulk, hasRollCage, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { armor: '#E2A829', trim: '#383E47', frame: '#2B3038', chrome: '#C2CDD8', rubber: '#22262C', glow: '#FF9E2C', hud: '#00E5FF' },
        foundry_orange: { armor: '#D65B28', trim: '#3B3A3F', frame: '#272B33', chrome: '#C8D2DC', rubber: '#21252B', glow: '#FF9E2C', hud: '#00E5FF' },
        slag_slate: { armor: '#5E6B78', trim: '#D49A2A', frame: '#252A32', chrome: '#BCC8D4', rubber: '#1F2329', glow: '#00E5FF', hud: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bulk: armorBulk,
        ankleH: 0.14 * S,
        footSoleH: 0.055 * S,
        upperLegLen: 0.44 * S,
        lowerLegLen: 0.44 * S,
        hipY: 1.02 * S,
        hipSpreadX: 0.25 * S * armorBulk,
        pelvisW: 0.62 * S * armorBulk,
        pelvisH: 0.22 * S,
        pelvisD: 0.44 * S * armorBulk,
        torsoLocalY: 0.14 * S,
        chestLocalY: 0.34 * S,
        torsoH: 0.72 * S,
        torsoW: 0.78 * S * armorBulk,
        torsoD: 0.62 * S * armorBulk,
        neckLocalY: 0.74 * S,
        headH: 0.56 * S,
        shoulderX: 0.52 * S * armorBulk,
        shoulderY: 0.56 * S,
        upperArmLen: 0.36 * S,
        lowerArmLen: 0.38 * S,
        cockpitW: 0.46 * S * armorBulk,
        cockpitH: 0.38 * S,
        hatchW: 0.50 * S * armorBulk,
        hatchH: 0.40 * S,
        packW: 0.58 * S * armorBulk,
        packH: 0.54 * S,
        packD: 0.34 * S,
        rGrinder: 0.28 * S * (0.92 + 0.08 * armorBulk),
        rHub: 0.105 * S,
        rThruster: 0.095 * S,
        rBeacon: 0.055 * S,
        hasRollCage
    });

    const matArmor = makeMat('mat_mech_armor', 'primary_surface', {
        color: pal.armor,
        roughness: Math.min(0.28, roleProfile.roughnessLadder.armorOrPaint || 0.25),
        metalness: 0.22,
        hdrMetalness: 0.50,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_mech_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.34,
        metalness: 0.26,
        hdrMetalness: 0.58,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matFrame = makeMat('mat_mech_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: Math.max(0.42, roleProfile.roughnessLadder.innerFrame || 0.44),
        metalness: 0.54,
        hdrMetalness: 0.86,
        microKind: 'metal'
    });
    const matChrome = makeMat('mat_mech_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.16,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_mech_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_mech_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.15,
        transparent: true,
        opacity: 0.44,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_mech_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matChestDecal = makeCanvasDecal('decal_chest_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(16, 16, w - 32, 96);
        ctx.save();
        ctx.beginPath();
        ctx.rect(24, 24, w - 48, 80);
        ctx.clip();
        ctx.fillStyle = '#F2B824';
        for (let i = -h; i < w + h; i += 64) {
            ctx.beginPath();
            ctx.moveTo(i, 24);
            ctx.lineTo(i + 32, 24);
            ctx.lineTo(i - 16, 104);
            ctx.lineTo(i - 48, 104);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
        ctx.fillStyle = '#181C22';
        ctx.fillRect(16, 134, w - 32, 232);
        ctx.strokeStyle = '#E8EEF4';
        ctx.lineWidth = 6;
        ctx.strokeRect(24, 142, w - 48, 216);
        ctx.fillStyle = '#F4F7FA';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('GRIND-04', w * 0.5, 234, w - 80);
        ctx.fillStyle = '#F2B824';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('HEAVY MILLING UNIT', w * 0.5, 294, w - 80);
        ctx.fillStyle = '#9BA7B4';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('CAUTION // HIGH TORQUE', w * 0.5, 338, w - 80);
    }, { width: 512, height: 384, roughness: 0.36, metalness: 0.12 });

    const matHudDecal = makeCanvasDecal('decal_cockpit_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0A1620';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.hud;
        ctx.lineWidth = 5;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.beginPath();
        ctx.arc(w * 0.28, h * 0.52, h * 0.28, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.hud;
        ctx.font = 'bold 30px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('RPM 2400', w * 0.52, h * 0.38, w * 0.42);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillText('HYD 98%', w * 0.52, h * 0.60, w * 0.42);
        ctx.fillStyle = '#56E39F';
        ctx.fillText('SYS OK', w * 0.52, h * 0.80, w * 0.42);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.05,
        emissive: pal.hud, emissiveIntensity: nightMode ? 1.25 : 0.45,
        dayEmissive: pal.hud, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.hud, nightEmissiveIntensity: 1.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mech_armor) matByName.mat_mech_armor.color.set(p.armor);
        if (matByName.mat_mech_trim) matByName.mat_mech_trim.color.set(p.trim);
        if (matByName.mat_mech_frame) matByName.mat_mech_frame.color.set(p.frame);
        if (matByName.mat_mech_glow) {
            matByName.mat_mech_glow.color.set(g);
            setDayEmissive(matByName.mat_mech_glow, g, 0.38);
            setNightEmissive(matByName.mat_mech_glow, g, 1.55);
        }
    });

    // ---- 1. Tiered Biped Humanoid Trunk ----
    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // Pelvis & Hip Armor Assembly
    const pelvisCore = markNamedPart(makeMesh('pelvis_core', bakeConvexEdgeHighlight(makeRoundedBox(L.pelvisW, L.pelvisH, L.pelvisD, 0.04 * S, 2, 2.55)), matFrame));
    trunk.hipsPivot.add(pelvisCore);

    const pelvisCodpiece = makeMesh('pelvis_front_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * L.bulk, 0.28 * S, 0.20 * S, 0.035 * S, 2, 2.55)), matArmor);
    pelvisCodpiece.position.set(0, -0.02 * S, L.pelvisD * 0.44);
    trunk.hipsPivot.add(pelvisCodpiece);

    const pelvisRearPlate = makeMesh('pelvis_rear_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S * L.bulk, 0.22 * S, 0.14 * S, 0.03 * S, 2, 2.55)), matTrim);
    pelvisRearPlate.position.set(0, 0.01 * S, -L.pelvisD * 0.48);
    trunk.hipsPivot.add(pelvisRearPlate);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hipSkirt = makeMesh(`hip_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.24 * S, 0.32 * S, 0.025 * S, 2, 2.55)), matArmor);
        hipSkirt.position.set(sgn * (L.pelvisW * 0.5 + 0.04 * S), -0.02 * S, 0.01 * S);
        hipSkirt.rotation.z = sgn * 0.14;
        trunk.hipsPivot.add(hipSkirt);
    }

    // ---- 2. Lower & Upper Torso Chassis + Recessed Cockpit ----
    const waistDrumGeo = makeLatheProfile([[0, 0], [0.22 * S * L.bulk, 0], [0.24 * S * L.bulk, 0.07 * S], [0.21 * S * L.bulk, 0.18 * S], [0, 0.18 * S]], 16);
    const waistDrum = makeMesh('waist_hydraulic_drum', waistDrumGeo, matFrame);
    waistDrum.position.set(0, 0.02 * S, 0);
    trunk.lowerTorsoHost.add(waistDrum);
    waistDrumGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`waist_piston_${tag}`, [sgn * 0.22 * S * L.bulk, 0.02 * S, 0.08 * S], [sgn * 0.26 * S * L.bulk, 0.24 * S, 0.06 * S], [0.032 * S, 0.024 * S], matChrome, { parent: trunk.lowerTorsoHost });
    }

    const torsoUpperY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const chestHull = markNamedPart(makeMesh('torso_armored_hull', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH * 0.72, L.torsoD, 0.055 * S, 2, 2.55, 1.08)), matArmor));
    chestHull.position.set(0, torsoUpperY, 0);
    trunk.upperTorsoHost.add(chestHull);

    const chestTopDeck = makeMesh('torso_top_collar_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.86, 0.12 * S, L.torsoD * 0.84, 0.035 * S, 2, 2.55)), matTrim);
    chestTopDeck.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.02 * S), -0.02 * S);
    trunk.upperTorsoHost.add(chestTopDeck);

    // Side Radiator Intake Scoops (+X / -X recessed panels)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideScoop = makeMesh(`torso_side_intake_${tag}`, makeRecessedPanel(0.10 * S, 0.24 * S, 0.30 * S, 0.025 * S, 0.05 * S, 0.01 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideScoop.position.set(sgn * (L.torsoW * 0.5 + 0.02 * S), torsoUpperY, -0.02 * S);
        trunk.upperTorsoHost.add(sideScoop);
    }

    // Recessed Front Cockpit Bay + Pilot Seat + Forward HUD Screen
    const cockpitBayZ = L.torsoD * 0.5 - 0.02 * S;
    const cockpitBay = makeMesh('cockpit_recess_bay', makeRecessedPanel(L.cockpitW, L.cockpitH, 0.22 * S, 0.04 * S, 0.16 * S, 0.014 * S), matFrame);
    cockpitBay.position.set(0, torsoUpperY, cockpitBayZ - 0.05 * S);
    trunk.upperTorsoHost.add(cockpitBay);

    const pilotSeat = makeMesh('cockpit_pilot_seat', makeRoundedBox(0.22 * S, 0.24 * S, 0.11 * S, 0.025 * S, 2, 2.5), matRubber);
    pilotSeat.position.set(0, torsoUpperY - 0.03 * S, cockpitBayZ - 0.10 * S);
    trunk.upperTorsoHost.add(pilotSeat);

    const hudScreen = makeMesh('cockpit_hud_console', makeRoundedBox(L.cockpitW * 0.72, 0.14 * S, 0.028 * S, 0.008 * S, 1, 2.5), matFrame);
    hudScreen.position.set(0, torsoUpperY + 0.04 * S, cockpitBayZ + 0.015 * S);
    hudScreen.rotation.x = -0.18;
    trunk.upperTorsoHost.add(hudScreen);
    mountSurfaceDecal('cockpit_hud_decal', hudScreen, matHudDecal, [L.cockpitW * 0.66, 0.115 * S], { face: '+z', surfaceOffset: 0.0045 * S });

    // Hinged Front Armored Cockpit Hatch
    const cockpitPivot = markNamedPart(mountPivotAtLocal('cockpit_pivot', trunk.upperTorsoHost, [0, torsoUpperY + L.cockpitH * 0.5, cockpitBayZ + 0.06 * S], {
        role: 'cockpit_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 0] }, defaultOpenRatio: openAmount
    }));
    const cockpitOffset = makeOffsetGroup(cockpitPivot, 'cockpit_hatch_offset', { rot: [-openAmount * 1.05, 0, 0] });

    const hatchPlate = markNamedPart(makeMesh('cockpit_hatch_armor', bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, L.hatchH, 0.085 * S, 0.03 * S, 2, 2.55)), matArmor));
    hatchPlate.position.set(0, -L.hatchH * 0.5, 0.025 * S);
    cockpitOffset.add(hatchPlate);
    mountSurfaceDecal('chest_hazard_decal', hatchPlate, matChestDecal, [L.hatchW * 0.80, L.hatchH * 0.68], { face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto' });

    const hatchSlitGlass = makeMesh('cockpit_hatch_viewport', makeRoundedBox(L.hatchW * 0.58, 0.065 * S, 0.045 * S, 0.012 * S, 2, 2.5), matGlass, false);
    hatchSlitGlass.position.set(0, -0.08 * S, 0.062 * S);
    cockpitOffset.add(hatchSlitGlass);

    for (const sgn of [-1, 1]) {
        const grabBar = makeMesh(`cockpit_grab_handle_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.03 * S, 0.16 * S, 0.045 * S, 0.008 * S, 1, 2.5), matChrome);
        grabBar.position.set(sgn * (L.hatchW * 0.44), -L.hatchH * 0.52, 0.072 * S);
        cockpitOffset.add(grabBar);
    }

    // ---- 3. Rear Hydraulic Powerpack, Exhaust Stacks & Thrusters ----
    const packZ = -L.torsoD * 0.5 - L.packD * 0.42;
    const powerpack = markNamedPart(makeMesh('rear_hydraulic_powerpack', bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.045 * S, 2, 2.55)), matTrim));
    powerpack.position.set(0, torsoUpperY + 0.03 * S, packZ);
    trunk.upperTorsoHost.add(powerpack);

    const packCoreVent = makeMesh('powerpack_rear_radiator', makeRecessedPanel(L.packW * 0.72, L.packH * 0.46, 0.08 * S, 0.028 * S, 0.045 * S, 0.01 * S, { upAxis: '-z' }), matFrame);
    packCoreVent.position.set(0, torsoUpperY + 0.04 * S, packZ - L.packD * 0.5 - 0.01 * S);
    trunk.upperTorsoHost.add(packCoreVent);

    const packGlowStrip = makeMesh('powerpack_charge_bar', makeRoundedBox(L.packW * 0.44, 0.045 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    packGlowStrip.position.set(0, torsoUpperY + L.packH * 0.34, packZ - L.packD * 0.48);
    trunk.upperTorsoHost.add(packGlowStrip);

    // Hydraulic Hose Loops on Back
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hoseGeo = makeTaperedTube([
            [sgn * L.packW * 0.36, torsoUpperY + 0.16 * S, packZ + 0.04 * S],
            [sgn * (L.packW * 0.46 + 0.05 * S), torsoUpperY + 0.04 * S, packZ - 0.04 * S],
            [sgn * L.packW * 0.34, torsoUpperY - 0.16 * S, packZ + 0.05 * S]
        ], 0.026 * S, 10, 8);
        trunk.upperTorsoHost.add(makeMesh(`powerpack_hose_${tag}`, hoseGeo, matRubber));
        hoseGeo.dispose();
    }

    // Twin Articulated Thrusters
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tPivot = markNamedPart(mountPivotAtLocal(`thruster_${tag}_pivot`, trunk.upperTorsoHost, [sgn * 0.18 * S * L.bulk, torsoUpperY - 0.18 * S, packZ - L.packD * 0.34], {
            role: 'thruster_nozzle', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 25] }
        }));
        const bellGeo = makeLatheProfile([
            [0, 0.04 * S], [L.rThruster * 0.65, 0.04 * S], [L.rThruster * 0.82, -0.06 * S],
            [L.rThruster, -0.18 * S], [L.rThruster * 0.78, -0.18 * S], [0, -0.14 * S]
        ], 14);
        const bell = makeMesh(`thruster_bell_${tag}`, bellGeo, matFrame);
        bell.rotation.x = 0.28;
        tPivot.add(bell);
        bellGeo.dispose();

        const nozzleCore = makeMesh(`thruster_core_${tag}`, makeRoundedBox(L.rThruster * 0.85, 0.04 * S, L.rThruster * 0.85, 0.015 * S, 1, 2.5), matGlow, false);
        nozzleCore.position.set(0, -0.13 * S, -0.038 * S);
        nozzleCore.rotation.x = 0.28;
        tPivot.add(nozzleCore);

        addSocket(`thruster_fx_${tag}`, tPivot, [0, -0.20 * S, -0.06 * S], [Math.PI * 0.5 + 0.28, 0, 0], { accepts: ['vfx_thruster'] });
    }

    // Asymmetric Left-Side Industrial Comms Whip Antenna + Work Floodlight
    const mastBase = makeMesh('comms_mast_base', makeRoundedBox(0.08 * S, 0.10 * S, 0.09 * S, 0.018 * S, 1, 2.5), matFrame);
    mastBase.position.set(L.packW * 0.44, torsoUpperY + L.packH * 0.48, packZ + 0.02 * S);
    trunk.upperTorsoHost.add(mastBase);

    const whipGeo = makeTaperedTube([
        [L.packW * 0.44, torsoUpperY + L.packH * 0.52, packZ + 0.02 * S],
        [L.packW * 0.48, torsoUpperY + L.packH * 0.92, packZ - 0.04 * S],
        [L.packW * 0.52, torsoUpperY + L.packH * 1.24, packZ - 0.10 * S]
    ], [0.016 * S, 0.011 * S, 0.006 * S], 8, 6);
    trunk.upperTorsoHost.add(makeMesh('comms_whip_antenna', whipGeo, matChrome));
    whipGeo.dispose();

    const floodHousing = makeMesh('shoulder_floodlight_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.12 * S, 0.02 * S, 2, 2.5)), matTrim);
    floodHousing.position.set(L.torsoW * 0.38, trunk.toUpperTorsoY(L.torsoH + 0.09 * S), 0.14 * S);
    trunk.upperTorsoHost.add(floodHousing);

    const floodLens = makeMesh('shoulder_floodlight_lens', makeRoundedBox(0.10 * S, 0.07 * S, 0.025 * S, 0.01 * S, 1, 2.5), matGlow, false);
    floodLens.position.set(L.torsoW * 0.38, trunk.toUpperTorsoY(L.torsoH + 0.09 * S), 0.205 * S);
    trunk.upperTorsoHost.add(floodLens);

    // Optional Structure Knob: Overhead Roll-Cage, Rotary Warning Beacon & Exhaust Shrouds
    if (L.hasRollCage) {
        const cageTopY = trunk.toUpperTorsoY(L.torsoH + L.headH * 1.12);
        const cageBaseY = trunk.toUpperTorsoY(L.torsoH - 0.01 * S);
        const cageHalfW = 0.36 * S * L.bulk;
        const cageFrontZ = 0.24 * S;
        const cageRearZ = -0.28 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const barGeo = makeTaperedTube([
                [sgn * cageHalfW, cageBaseY, cageFrontZ],
                [sgn * cageHalfW, cageTopY, cageFrontZ * 0.72],
                [sgn * cageHalfW, cageTopY, cageRearZ * 0.85],
                [sgn * cageHalfW, cageBaseY, cageRearZ]
            ], 0.024 * S, 12, 8);
            trunk.upperTorsoHost.add(makeMesh(`roll_cage_rail_${tag}`, barGeo, matArmor));
            barGeo.dispose();

            const stackGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.34 * S], [0.042 * S, 0.38 * S], [0, 0.38 * S]], 10);
            const stack = makeMesh(`exhaust_stack_${tag}`, stackGeo, matFrame);
            stack.position.set(sgn * (L.packW * 0.32), torsoUpperY + L.packH * 0.44, packZ - 0.04 * S);
            stack.rotation.x = -0.14;
            trunk.upperTorsoHost.add(stack);
            stackGeo.dispose();
        }
        makeStrutBetween('roll_cage_crossbar_front', [-cageHalfW, cageTopY, cageFrontZ * 0.72], [cageHalfW, cageTopY, cageFrontZ * 0.72], 0.022 * S, matTrim, { parent: trunk.upperTorsoHost });
        makeStrutBetween('roll_cage_crossbar_rear', [-cageHalfW, cageTopY, cageRearZ * 0.85], [cageHalfW, cageTopY, cageRearZ * 0.85], 0.022 * S, matTrim, { parent: trunk.upperTorsoHost });

        // Asymmetric Right-Side Rotary Warning Beacon on Roll Cage
        const beaconBaseGeo = makeLatheProfile([[0, 0], [L.rBeacon * 1.1, 0], [L.rBeacon, 0.04 * S], [0, 0.04 * S]], 12);
        const beaconBase = makeMesh('warning_beacon_base', beaconBaseGeo, matFrame);
        beaconBase.position.set(-cageHalfW + 0.08 * S, cageTopY + 0.015 * S, cageFrontZ * 0.72);
        trunk.upperTorsoHost.add(beaconBase);
        beaconBaseGeo.dispose();

        const beaconDomeGeo = makeLatheProfile([[0, 0], [L.rBeacon * 0.85, 0], [L.rBeacon * 0.82, 0.065 * S], [L.rBeacon * 0.45, 0.105 * S], [0, 0.11 * S]], 12);
        const beaconDome = makeMesh('warning_beacon_dome', beaconDomeGeo, matGlow, false);
        beaconDome.position.set(-cageHalfW + 0.08 * S, cageTopY + 0.05 * S, cageFrontZ * 0.72);
        trunk.upperTorsoHost.add(beaconDome);
        beaconDomeGeo.dispose();
    }

    // ---- 4. Neck Column & Armored Mech Head (22-28% height ratio) ----
    const neckGeo = makeLatheProfile([[0, 0], [0.115 * S, 0], [0.105 * S, 0.14 * S], [0, 0.14 * S]], 12);
    const neckCol = makeMesh('neck_column', neckGeo, matFrame);
    neckCol.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.04 * S), 0);
    trunk.upperTorsoHost.add(neckCol);
    neckGeo.dispose();

    const headCenterY = L.headH * 0.46;
    const helmCfg = {
        style: 'combat_helm',
        expand: 0.024 * S,
        crownExpand: 0.032 * S,
        sideExpand: 0.028 * S,
        backExpand: 0.03 * S,
        wallThick: 0.028 * S,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 26,
        faceBotElevDeg: -16,
        chinGuard: false,
        crownRidge: 0.035 * S,
        browOverhang: 0.024 * S
    };
    const helmShellGeo = makeHelmetShell(L.headH, helmCfg);
    const helmShell = markNamedPart(makeMesh('mech_head_shell', bakeConvexEdgeHighlight(helmShellGeo, 0.12), matArmor));
    helmShell.position.set(0, headCenterY, 0);
    trunk.headPivot.add(helmShell);

    const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored', domeBulge: 0.014 * S });
    const visorMesh = markNamedPart(makeMesh('mech_head_visor', visorGeo, matGlow, false));
    visorMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(visorMesh);

    const headInnerCore = makeMesh('mech_head_inner_cranium', makeRoundedBox(L.headH * 0.62, L.headH * 0.56, L.headH * 0.62, 0.06 * S, 2, 2.5), matFrame);
    headInnerCore.position.set(0, headCenterY - 0.01 * S, -0.01 * S);
    trunk.headPivot.add(headInnerCore);

    const chinGrille = makeMesh('mech_head_chin_guard', bakeConvexEdgeHighlight(makeRoundedBox(L.headH * 0.46, L.headH * 0.22, L.headH * 0.26, 0.025 * S, 2, 2.55)), matTrim);
    chinGrille.position.set(0, headCenterY - L.headH * 0.26, L.headH * 0.28);
    trunk.headPivot.add(chinGrille);

    for (const sgn of [-1, 1]) {
        const earPod = makeMesh(`mech_head_ear_pod_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.16 * S, 0.16 * S, 0.02 * S, 2, 2.5), matTrim);
        earPod.position.set(sgn * (L.headH * 0.49), headCenterY + 0.01 * S, -0.01 * S);
        trunk.headPivot.add(earPod);
    }

    // ---- 5. Articulated Pauldrons (strictly clear of head_pivot) ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pPivot = markNamedPart(mountPivotAtLocal(`pauldron_${tag}_pivot`, trunk.upperTorsoHost, [
            sgn * (L.shoulderX + 0.02 * S),
            trunk.toUpperTorsoY(L.shoulderY + 0.11 * S),
            0
        ], {
            role: 'pauldron_armor', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: sgn > 0 ? [-8, 36] : [-36, 8] }
        }));
        const pMain = makeMesh(`pauldron_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S * L.bulk, 0.24 * S, 0.36 * S * L.bulk, 0.042 * S, 2, 2.55)), matArmor);
        pMain.position.set(sgn * 0.08 * S, 0.02 * S, 0);
        pMain.rotation.z = -sgn * 0.22;
        const pTrim = makeMesh(`pauldron_flange_${tag}`, makeRoundedBox(0.30 * S * L.bulk, 0.06 * S, 0.38 * S * L.bulk, 0.018 * S, 2, 2.5), matTrim);
        pTrim.position.set(sgn * 0.10 * S, -0.08 * S, 0);
        pTrim.rotation.z = -sgn * 0.22;
        pPivot.add(pMain, pTrim);
    }

    // ---- 6. Skinned Articulated Arms + Left Manipulator & Right Rotary Grinder ----
    const armL = makeSkinnedLimb('arm_l', matFrame, {
        upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
        rTop: 0.095 * S * L.bulk, rJoint: 0.082 * S * L.bulk, rEnd: 0.075 * S * L.bulk,
        origin: [L.shoulderX, trunk.toUpperTorsoY(L.shoulderY), 0],
        restAngleZDeg: 14, lowerBendXDeg: 16,
        upperBoneName: 'arm_l_pivot', lowerBoneName: 'forearm_l_pivot',
        parent: trunk.upperTorsoHost
    });
    const armR = makeSkinnedLimb('arm_r', matFrame, {
        upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
        rTop: 0.098 * S * L.bulk, rJoint: 0.085 * S * L.bulk, rEnd: 0.078 * S * L.bulk,
        origin: [-L.shoulderX, trunk.toUpperTorsoY(L.shoulderY), 0],
        restAngleZDeg: -14, lowerBendXDeg: 18,
        upperBoneName: 'arm_r_pivot', lowerBoneName: 'forearm_r_pivot',
        parent: trunk.upperTorsoHost
    });
    registerJoint(armL.upperBone, armL.jointSpecs.upper);
    registerJoint(armL.lowerBone, armL.jointSpecs.lower);
    registerJoint(armR.upperBone, armR.jointSpecs.upper);
    registerJoint(armR.lowerBone, armR.jointSpecs.lower);

    // Upper & Lower Arm Armor Plates
    for (const [tag, arm, sgn] of [['l', armL, 1], ['r', armR, -1]]) {
        const bicepArmor = makeMesh(`bicep_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S * L.bulk, L.upperArmLen * 0.68, 0.20 * S * L.bulk, 0.032 * S, 2, 2.55)), matArmor);
        bicepArmor.position.set(sgn * 0.015 * S, -L.upperArmLen * 0.50, 0);
        arm.upperAttachFrame.add(bicepArmor);

        const elbowDrumGeo = makeLatheProfile([[0, -0.09 * S], [0.09 * S, -0.09 * S], [0.09 * S, 0.09 * S], [0, 0.09 * S]], 12);
        const elbowDrum = makeMesh(`elbow_joint_drum_${tag}`, elbowDrumGeo, matTrim);
        elbowDrum.rotation.z = Math.PI * 0.5;
        arm.lowerAttachFrame.add(elbowDrum);
        elbowDrumGeo.dispose();

        const forearmArmor = makeMesh(`forearm_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S * L.bulk, L.lowerArmLen * 0.72, 0.24 * S * L.bulk, 0.035 * S, 2, 2.55)), matArmor);
        forearmArmor.position.set(sgn * 0.01 * S, -L.lowerArmLen * 0.48, 0.015 * S);
        arm.lowerAttachFrame.add(forearmArmor);
    }

    // Left Hand: Heavy Industrial Manipulator Mitten + Armored Knuckle Guard
    const handL = trunk.attachHandPivot('l', armL.lowerBone, armL.endLocalPos);
    const mittenL = buildVinylMittenHand('l', handL ?? armL.lowerAttachFrame, matFrame, {
        lowerArmLen: L.lowerArmLen, isWristPivot: Boolean(handL), endRestRot: armL.endRestRot, scale: S * 1.15
    });
    const leftKnuckleGuard = makeMesh('manipulator_knuckle_guard_l', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, 0.15 * S, 0.025 * S, 2, 2.55)), matTrim);
    leftKnuckleGuard.position.set(0.03 * S, (handL ? 0 : armL.endInAttachFrame[1]) - 0.04 * S, 0.04 * S);
    (handL ?? armL.lowerAttachFrame).add(leftKnuckleGuard);

    // Right Hand: Heavy Articulated Rotary Grinder Saw Assembly
    const handR = trunk.attachHandPivot('r', armR.lowerBone, armR.endLocalPos);
    const wristHostR = handR ?? armR.lowerAttachFrame;
    const wristBaseYR = handR ? 0 : armR.endInAttachFrame[1];

    const grinderGearbox = markNamedPart(makeMesh('grinder_gearbox_r', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.28 * S, 0.035 * S, 2, 2.55)), matTrim));
    grinderGearbox.position.set(0, wristBaseYR - 0.04 * S, 0.05 * S);
    wristHostR.add(grinderGearbox);

    const sparkGuard = makeMesh('grinder_spark_guard_r', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, L.rGrinder * 1.85, 0.03 * S, 2, 2.55)), matArmor);
    sparkGuard.position.set(0, wristBaseYR + 0.05 * S, 0.12 * S);
    wristHostR.add(sparkGuard);

    const grinderRotorPivot = markNamedPart(mountPivotAtLocal('grinder_rotor_pivot', wristHostR, [0, wristBaseYR - 0.12 * S, 0.18 * S], {
        role: 'grinder_spin', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 180, spinAxis: 'x' }
    }));

    const cogPts = makeCogPoints(18, L.rGrinder, L.rGrinder * 0.80, 0.48);
    const sawDiscGeo = makeBeveledExtrude(cogPts, 0.046 * S, 0.008 * S, { axis: 'x', bevelSegments: 2 });
    const sawDisc = markNamedPart(makeMesh('grinder_saw_disc_r', bakeConvexEdgeHighlight(sawDiscGeo, 0.14), matChrome));
    grinderRotorPivot.add(sawDisc);

    const sawHubGeo = makeLatheProfile([[0, -0.055 * S], [L.rHub, -0.055 * S], [L.rHub * 0.88, 0.055 * S], [0, 0.055 * S]], 14);
    const sawHub = makeMesh('grinder_hub_r', sawHubGeo, matArmor);
    sawHub.rotation.z = Math.PI * 0.5;
    grinderRotorPivot.add(sawHub);
    sawHubGeo.dispose();

    const sawGlowRingGeo = makeLatheProfile([[0, -0.032 * S], [L.rGrinder * 0.54, -0.032 * S], [L.rGrinder * 0.54, 0.032 * S], [0, 0.032 * S]], 16);
    const sawGlowRing = makeMesh('grinder_heat_ring_r', sawGlowRingGeo, matGlow, false);
    sawGlowRing.rotation.z = Math.PI * 0.5;
    grinderRotorPivot.add(sawGlowRing);
    sawGlowRingGeo.dispose();

    // ---- 7. Skinned Articulated Legs, Telescoping Knee Pistons & Stabilizer Feet ----
    const legL = makeSkinnedLimb('leg_l', matFrame, {
        upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
        rTop: 0.115 * S * L.bulk, rJoint: 0.095 * S * L.bulk, rEnd: 0.088 * S * L.bulk,
        origin: [L.hipSpreadX, 0, 0], restAngleZDeg: 0, lowerBendXDeg: 0,
        isLeg: true, profile: 'anatomical_leg',
        upperBoneName: 'leg_l_pivot', lowerBoneName: 'shin_l_pivot',
        parent: trunk.hipsPivot
    });
    const legR = makeSkinnedLimb('leg_r', matFrame, {
        upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
        rTop: 0.115 * S * L.bulk, rJoint: 0.095 * S * L.bulk, rEnd: 0.088 * S * L.bulk,
        origin: [-L.hipSpreadX, 0, 0], restAngleZDeg: 0, lowerBendXDeg: 0,
        isLeg: true, profile: 'anatomical_leg',
        upperBoneName: 'leg_r_pivot', lowerBoneName: 'shin_r_pivot',
        parent: trunk.hipsPivot
    });
    registerJoint(legL.upperBone, legL.jointSpecs.upper);
    registerJoint(legL.lowerBone, legL.jointSpecs.lower);
    registerJoint(legR.upperBone, legR.jointSpecs.upper);
    registerJoint(legR.lowerBone, legR.jointSpecs.lower);

    const footL = trunk.attachFootPivot('l', legL.lowerBone, legL.endLocalPos);
    const footR = trunk.attachFootPivot('r', legR.lowerBone, legR.endLocalPos);

    for (const [tag, leg, footNode, sgn] of [['l', legL, footL, 1], ['r', legR, footR, -1]]) {
        const thighArmor = makeMesh(`thigh_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * L.bulk, L.upperLegLen * 0.72, 0.27 * S * L.bulk, 0.038 * S, 2, 2.55)), matArmor);
        thighArmor.position.set(sgn * 0.015 * S, -L.upperLegLen * 0.48, 0.02 * S);
        leg.upperAttachFrame.add(thighArmor);

        const kneeGuard = makeMesh(`knee_shield_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S * L.bulk, 0.20 * S, 0.16 * S, 0.032 * S, 2, 2.55)), matTrim);
        kneeGuard.position.set(0, 0.01 * S, 0.12 * S * L.bulk);
        leg.lowerAttachFrame.add(kneeGuard);

        const shinArmor = makeMesh(`shin_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.25 * S * L.bulk, L.lowerLegLen * 0.74, 0.28 * S * L.bulk, 0.04 * S, 2, 2.55, 0.90)), matArmor);
        shinArmor.position.set(0, -L.lowerLegLen * 0.50, 0.025 * S);
        leg.lowerAttachFrame.add(shinArmor);

        // Coupled Telescoping Rear Knee Hydraulic Actuator (look_at_pair)
        buildTelescopingPiston(
            `knee_piston_${tag}`,
            leg.upperAttachFrame, [0, -L.upperLegLen * 0.42, -0.14 * S * L.bulk],
            leg.lowerAttachFrame, [0, -L.lowerLegLen * 0.44, -0.13 * S * L.bulk],
            [0.036 * S, 0.022 * S],
            { cylinder: matFrame, rod: matChrome }
        );

        // Wide Dual-Toe Industrial Stabilizer Foot (flush at y = 0)
        const fHost = footNode ?? leg.lowerAttachFrame;
        const fBaseY = footNode ? 0 : leg.endInAttachFrame[1];
        const footMain = makeMesh(`foot_chassis_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S * L.bulk, L.ankleH - L.footSoleH, 0.36 * S, 0.026 * S, 2, 2.55)), matTrim);
        footMain.position.set(0, fBaseY - (L.ankleH - L.footSoleH) * 0.5, 0.04 * S);
        const footSole = makeMesh(`foot_rubber_sole_${tag}`, makeRoundedBox(0.32 * S * L.bulk, L.footSoleH, 0.40 * S, 0.014 * S, 1, 2.5), matRubber);
        footSole.position.set(0, fBaseY - L.ankleH + L.footSoleH * 0.5, 0.045 * S);
        const heelSpur = makeMesh(`foot_heel_spur_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S * L.bulk, 0.09 * S, 0.16 * S, 0.02 * S, 2, 2.5)), matArmor);
        heelSpur.position.set(0, fBaseY - L.ankleH + 0.055 * S, -0.16 * S);
        fHost.add(footMain, footSole, heelSpur);

        for (const tSgn of [-1, 1]) {
            const toe = makeMesh(`foot_toe_${tag}_${tSgn > 0 ? 'in' : 'out'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S * L.bulk, 0.085 * S, 0.16 * S, 0.02 * S, 2, 2.55)), matArmor);
            toe.position.set(tSgn * 0.085 * S * L.bulk, fBaseY - L.ankleH + 0.052 * S, 0.24 * S);
            fHost.add(toe);
        }
    }

    // ---- 8. Standard & Role-Specific Sockets ----
    if (mittenL) {
        addSocket('hand_l', mittenL.host, mittenL.gripLocalPos, armL.handSocketForwardRot, {
            accepts: ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: { shield: [-Math.PI * 0.5, 0, 0] }
        });
    }
    addSocket('hand_r', wristHostR, [0, wristBaseYR - 0.12 * S, 0.18 * S], armR.handSocketForwardRot, {
        accepts: ['weapon_melee', 'weapon_ranged', 'tool'],
        tagRotOffsets: { weapon_ranged: [-Math.PI * 0.5, 0, 0] }
    });
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headH * 0.48, headRz: L.headH * 0.48, hairCrownExpand: 0 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, torsoUpperY, packZ - L.packD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth: L.bulk, pauldronsTier: 3, shoulderHalfW: L.shoulderX, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-L.torsoW * 0.44, trunk.toUpperTorsoY(L.torsoH + 0.06 * S), 0.04 * S], [0, 0, 0], {
        accepts: ['weapon_ranged', 'tool']
    });

    // ---- 9. Analytical Physics Colliders ----
    addAutoCollider([trunk.hipsPivot, trunk.upperTorsoHost, trunk.headPivot], {
        name: 'col_mech_body', type: 'capsule', parentNode: trunk.hipsPivot, layer: 'character'
    });
    addAutoCollider(wristHostR, {
        name: 'col_grinder_arm', type: 'box', parentNode: armR.lowerBone, layer: 'equipment'
    });
    addAutoCollider(powerpack, {
        name: 'col_powerpack', type: 'box', parentNode: trunk.upperTorsoHost, layer: 'character'
    });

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
            legLength: Number((L.upperLegLen + L.lowerLegLen).toFixed(4)),
            hipHeight: Number((L.hipY + alignShiftY).toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        })
    });
}