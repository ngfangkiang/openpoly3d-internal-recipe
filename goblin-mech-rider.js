// Asset: goblin_mech_rider | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16B_combat_walker_mech | Rig: biped_humanoid (lite_11 / standard_15)
// Vinyl-Chibi Goblin Pilot in Riveted Scrap-Iron Bipedal Walker with Articulated Hatch, Pauldrons, Thrusters & Knee Pistons

export const meta = {
    id: 'goblin_mech_rider',
    name: 'Goblin Mech Rider',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'piloted_walker', 'openable_cockpit', 'articulated_biped'],
    sceneTags: ['goblin', 'mech', 'rider', 'scrap', 'walker', 'steampunk', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'scrap_rust', options: ['scrap_rust', 'toxic_raider', 'brass_baron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasMissilePods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Scrapyard Raider', values: { colorway: 'scrap_rust', accentColor: '', armorBulk: 1.0, hasMissilePods: true, openAmount: 0.15, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Tinkermite', values: { colorway: 'toxic_raider', accentColor: '', armorBulk: 0.85, hasMissilePods: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Siege Warboss', values: { colorway: 'brass_baron', accentColor: '', armorBulk: 1.2, hasMissilePods: true, openAmount: 0.0, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Raid Burner', values: { colorway: 'toxic_raider', accentColor: '#39FF14', armorBulk: 1.05, hasMissilePods: true, openAmount: 0.35, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Hatch Brawler', values: { colorway: 'brass_baron', accentColor: '#FF9E2C', armorBulk: 1.15, hasMissilePods: false, openAmount: 0.85, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['goblin_scrap_cannon', 'scrapyard_fuel_drum', 'steampunk_repair_gantry', 'goblin_bomb_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        buildHumanoidRigTrunk, makeSkinnedLimb, buildVinylMittenHand,
        makeConformedLimbCuff, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeCurvedPatch,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['scrap_rust', 'toxic_raider', 'brass_baron'], 'scrap_rust');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorBulk = clamp(options.armorBulk, 0.85, 1.2, 1.0);
    const hasMissilePods = options.hasMissilePods !== undefined ? Boolean(options.hasMissilePods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armorBulk, hasMissilePods, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        scrap_rust: { armor: '#B85134', trim: '#D4A24C', frame: '#343A42', chrome: '#B8C4D0', skin: '#66B84C', leather: '#5E3B24', glow: '#FF9E2C', eye: '#FFB300' },
        toxic_raider: { armor: '#4F6644', trim: '#C8B044', frame: '#2B3038', chrome: '#ADB9C6', skin: '#74C44E', leather: '#4B3222', glow: '#39FF14', eye: '#FF5722' },
        brass_baron: { armor: '#3E4C5E', trim: '#D6A448', frame: '#292D36', chrome: '#D0DCE8', skin: '#5CA947', leather: '#6B3E26', glow: '#00E5FF', eye: '#FFD54F' }
    };
    const pal = PALETTES[colorway] || PALETTES.scrap_rust;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        armorBulk,
        soleH: 0.14 * S,
        upperLegLen: 0.44 * S,
        lowerLegLen: 0.44 * S,
        hipY: 1.02 * S,
        hipX: 0.27 * S * armorBulk,
        torsoLocalY: 0.10 * S,
        torsoH: 0.68 * S,
        chestLocalY: 0.32 * S,
        neckLocalY: 0.70 * S,
        torsoW: 0.90 * S * armorBulk,
        torsoD: 0.76 * S * armorBulk,
        shoulderX: 0.56 * S * armorBulk,
        shoulderY: 0.50 * S,
        upperArmLen: 0.42 * S,
        lowerArmLen: 0.42 * S,
        headH: 0.54 * S,
        rLegTop: 0.115 * S * armorBulk,
        rLegJoint: 0.095 * S * armorBulk,
        rLegEnd: 0.088 * S * armorBulk,
        rArmTop: 0.092 * S * armorBulk,
        rArmJoint: 0.080 * S * armorBulk,
        rArmEnd: 0.072 * S * armorBulk,
        rBoiler: 0.22 * S * armorBulk,
        rStack: 0.055 * S,
        rGoggle: 0.068 * S,
        rRivet: 0.016 * S,
        rPistonCyl: 0.036 * S,
        rPistonRod: 0.020 * S
    });

    const matArmor = makeMat('mat_mech_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.25, metalness: 0.24, microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_mech_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.30, metalness: 0.50, hdrMetalness: 0.84
    });
    const matFrame = makeMat('mat_mech_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.46, metalness: 0.54, hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_mech_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGoblinSkin = makeMat('mat_goblin_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02
    });
    const matLeather = makeMat('mat_goblin_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matRubber = makeMat('mat_mech_rubber', 'secondary_trim', {
        color: '#2A2E35', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matRocket = makeMat('mat_rocket_red', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.36, metalness: 0.12
    });
    const matGlass = makeMat('mat_goggle_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_mech_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalInsignia = makeCanvasDecal('decal_goblin_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#242830';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E5B84B';
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        ctx.fillStyle = '#F2C94C';
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.46);
        ctx.lineTo(w * 0.12, h * 0.32);
        ctx.lineTo(w * 0.32, h * 0.38);
        ctx.lineTo(w * 0.68, h * 0.38);
        ctx.lineTo(w * 0.88, h * 0.32);
        ctx.lineTo(w * 0.76, h * 0.46);
        ctx.arc(w * 0.5, h * 0.54, w * 0.24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#242830';
        ctx.beginPath();
        ctx.arc(w * 0.41, h * 0.50, w * 0.055, 0, Math.PI * 2);
        ctx.arc(w * 0.59, h * 0.50, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('MK-07', w * 0.5, h * 0.84, w * 0.68);
    }, { size: 512, clipCircle: true, roughness: 0.42 });

    const decalHazard = makeCanvasDecal('decal_hazard_stripe', (ctx, w, h) => {
        ctx.fillStyle = '#E5B84B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#23272E';
        for (let i = -h; i < w + h; i += 64) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 32, 0);
            ctx.lineTo(i - h + 32, h);
            ctx.lineTo(i - h, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#23272E';
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, w - 10, h - 10);
    }, { width: 512, height: 128, roughness: 0.46 });

    const decalHud = makeCanvasDecal('decal_cockpit_hud', (ctx, w, h) => {
        ctx.fillStyle = '#101A1F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.beginPath();
        ctx.arc(w * 0.28, h * 0.52, h * 0.30, Math.PI * 0.75, Math.PI * 2.25);
        ctx.stroke();
        ctx.strokeStyle = '#39FF14';
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.52);
        ctx.lineTo(w * 0.39, h * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        for (let i = 0; i < 4; i++) {
            const bw = (0.28 - i * 0.04) * w;
            ctx.fillRect(w * 0.54, h * (0.24 + i * 0.16), bw, h * 0.09);
        }
        ctx.fillStyle = '#FF9E2C';
        ctx.font = `bold ${Math.round(h * 0.16)}px monospace`;
        ctx.textAlign = 'center';
        ctx.fillText('BOILER OK', w * 0.72, h * 0.90, w * 0.42);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.scrap_rust;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mech_armor) matByName.mat_mech_armor.color.set(p.armor);
        if (matByName.mat_mech_trim) matByName.mat_mech_trim.color.set(p.trim);
        if (matByName.mat_mech_frame) matByName.mat_mech_frame.color.set(p.frame);
        if (matByName.mat_goblin_skin) matByName.mat_goblin_skin.color.set(p.skin);
        if (matByName.mat_goblin_leather) matByName.mat_goblin_leather.color.set(p.leather);
        if (matByName.mat_mech_glow) {
            matByName.mat_mech_glow.color.set(g);
            setDayEmissive(matByName.mat_mech_glow, g, 0.35);
            setNightEmissive(matByName.mat_mech_glow, g, 1.55);
        }
        if (matByName.decal_cockpit_hud) {
            setDayEmissive(matByName.decal_cockpit_hud, g, 0.35);
            setNightEmissive(matByName.decal_cockpit_hud, g, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, {
        rigTier: options.rigTier ?? 'lite_11',
        useBones: true
    });
    const upperHost = trunk.upperTorsoHost;

    // ---- 1. Pelvis & Hip Frame ----
    const pelvisCore = markNamedPart(makeMesh(
        'mech_pelvis_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.68, 0.24 * S, L.torsoD * 0.56, 0.04 * S, 2, 2.55)),
        matFrame
    ));
    pelvisCore.position.set(0, 0.02 * S, 0);
    trunk.hipsPivot.add(pelvisCore);

    const codpiece = makeMesh(
        'mech_codpiece_armor',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S * armorBulk, 0.26 * S, 0.22 * S, 0.038 * S, 2, 2.55, 0.82)),
        matArmor
    );
    codpiece.position.set(0, -0.02 * S, L.torsoD * 0.26);
    trunk.hipsPivot.add(codpiece);
    mountSurfaceDecal('decal_codpiece_hazard', codpiece, decalHazard, [0.22 * S * armorBulk, 0.06 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.05 * S], conformToSurface: 'auto'
    });

    const rearPelvisBox = makeMesh(
        'mech_pelvis_rear_block',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.52, 0.20 * S, 0.18 * S, 0.03 * S, 2, 2.5)),
        matArmor
    );
    rearPelvisBox.position.set(0, 0.01 * S, -L.torsoD * 0.28);
    trunk.hipsPivot.add(rearPelvisBox);

    const hipDrumGeo = makeLatheProfile([
        [0, -0.07 * S], [0.125 * S, -0.07 * S], [0.135 * S, -0.04 * S],
        [0.135 * S, 0.04 * S], [0.125 * S, 0.07 * S], [0, 0.07 * S]
    ], 14);
    hipDrumGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const drum = makeMesh(`hip_drum_${sideTag}`, hipDrumGeo, matFrame);
        drum.position.set(sgn * (L.hipX * 0.72), 0, 0);
        trunk.hipsPivot.add(drum);
    }
    hipDrumGeo.dispose();

    // ---- 2. Main Torso Boiler Chassis & Cockpit Bay ----
    const lowerChassis = makeMesh(
        'mech_waist_turntable',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.72, 0.22 * S, L.torsoD * 0.68, 0.045 * S, 2, 2.5)),
        matFrame
    );
    lowerChassis.position.set(0, 0.14 * S, 0);
    trunk.lowerTorsoHost.add(lowerChassis);

    const chestHull = markNamedPart(makeMesh(
        'mech_chest_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH * 0.76, L.torsoD, 0.055 * S, 2, 2.55, 1.12)),
        matArmor
    ));
    chestHull.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.48), 0);
    upperHost.add(chestHull);

    const cockpitRim = makeMesh(
        'cockpit_collar_rim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.68, 0.12 * S, L.torsoD * 0.68, 0.03 * S, 2, 2.5)),
        matTrim
    );
    cockpitRim.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.88), 0.02 * S);
    upperHost.add(cockpitRim);

    const cockpitSeatBack = makeMesh(
        'cockpit_seat_back',
        makeRoundedBox(0.34 * S, 0.28 * S, 0.10 * S, 0.025 * S, 2, 2.5),
        matLeather
    );
    cockpitSeatBack.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.96), -0.22 * S);
    upperHost.add(cockpitSeatBack);

    const seatRollBar = makeMesh(
        'cockpit_rear_rollbar',
        makeTaperedTube([
            [-0.24 * S, trunk.toUpperTorsoY(L.torsoH * 0.84), -0.22 * S],
            [-0.22 * S, trunk.toUpperTorsoY(L.torsoH * 1.18), -0.24 * S],
            [0, trunk.toUpperTorsoY(L.torsoH * 1.24), -0.24 * S],
            [0.22 * S, trunk.toUpperTorsoY(L.torsoH * 1.18), -0.24 * S],
            [0.24 * S, trunk.toUpperTorsoY(L.torsoH * 0.84), -0.22 * S]
        ], 0.024 * S, 16, 8),
        matFrame
    );
    upperHost.add(seatRollBar);

    const furnaceVent = makeMesh(
        'chest_furnace_vent',
        makeRecessedPanel(0.32 * S, 0.16 * S, 0.09 * S, 0.026 * S, 0.045 * S, 0.008 * S),
        matFrame
    );
    furnaceVent.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.30), L.torsoD * 0.48);
    upperHost.add(furnaceVent);

    const furnaceCore = makeMesh(
        'chest_furnace_core',
        makeRoundedBox(0.24 * S, 0.09 * S, 0.04 * S, 0.012 * S, 1, 2.4),
        matGlow,
        false
    );
    furnaceCore.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.30), L.torsoD * 0.495);
    upperHost.add(furnaceCore);

    // Front HUD Console strictly forward of goblin seat (hudZ >= seatMaxZ + 0.04*S)
    const hudConsole = makeMesh(
        'cockpit_hud_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.15 * S, 0.14 * S, 0.022 * S, 2, 2.5)),
        matFrame
    );
    hudConsole.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.96), 0.28 * S);
    hudConsole.rotation.x = -0.35;
    upperHost.add(hudConsole);
    mountSurfaceDecal('decal_hud_screen', hudConsole, decalHud, [0.28 * S, 0.11 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Goblin Rider Torso + Arms Gripping Twin Control Levers
    const goblinTorso = makeMesh(
        'goblin_rider_vest',
        makeRoundedBox(0.28 * S, 0.22 * S, 0.22 * S, 0.045 * S, 2, 2.4),
        matLeather
    );
    goblinTorso.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.90), -0.02 * S);
    upperHost.add(goblinTorso);

    const leverKnobGeo = makeLatheProfile([[0, 0], [0.028 * S, 0.012 * S], [0.028 * S, 0.040 * S], [0, 0.052 * S]], 10);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const stickX = sgn * 0.14 * S;
        const stickBaseY = trunk.toUpperTorsoY(L.torsoH * 0.92);
        makeStrutBetween(`control_lever_${sideTag}`, [stickX, stickBaseY, 0.22 * S], [stickX * 1.08, stickBaseY + 0.16 * S, 0.16 * S], 0.013 * S, matChrome, { parent: upperHost });
        const knob = makeMesh(`control_knob_${sideTag}`, leverKnobGeo, matRocket);
        knob.position.set(stickX * 1.08, stickBaseY + 0.15 * S, 0.16 * S);
        upperHost.add(knob);
        const riderArm = makeMesh(
            `goblin_rider_arm_${sideTag}`,
            makeTaperedTube([
                [sgn * 0.13 * S, trunk.toUpperTorsoY(L.torsoH * 0.95), -0.01 * S],
                [sgn * 0.17 * S, trunk.toUpperTorsoY(L.torsoH * 0.94), 0.09 * S],
                [stickX * 1.06, stickBaseY + 0.14 * S, 0.16 * S]
            ], [0.042 * S, 0.036 * S, 0.034 * S], 10, 8),
            matGoblinSkin
        );
        upperHost.add(riderArm);
    }
    leverKnobGeo.dispose();

    // ---- 3. Hinged Cockpit Roll-Cage Hatch (cockpit_pivot) ----
    const cockpitPivot = markNamedPart(mountPivotAtLocal('cockpit_pivot', upperHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.44), L.torsoD * 0.48], {
        role: 'cockpit_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 62] }, defaultOpenRatio: openAmount
    }));
    const cockpitOffset = makeOffsetGroup(cockpitPivot, 'cockpit_hatch_offset', { rot: [openAmount * 0.85, 0, 0] });
    const hatchPlate = makeMesh(
        'cockpit_hatch_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.62, 0.34 * S, 0.09 * S, 0.028 * S, 2, 2.55)),
        matArmor
    );
    hatchPlate.position.set(0, 0.18 * S, 0.03 * S);
    cockpitOffset.add(hatchPlate);
    mountSurfaceDecal('decal_hatch_insignia', hatchPlate, decalInsignia, [0.24 * S, 0.24 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const hatchTrim = makeMesh(
        'cockpit_hatch_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.66, 0.06 * S, 0.105 * S, 0.018 * S, 2, 2.5)),
        matTrim
    );
    hatchTrim.position.set(0, 0.35 * S, 0.032 * S);
    cockpitOffset.add(hatchTrim);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`hatch_cage_bar_${sideTag}`, [sgn * 0.22 * S, 0.35 * S, 0.03 * S], [sgn * 0.19 * S, 0.56 * S, -0.05 * S], 0.018 * S, matFrame, { parent: cockpitOffset });
    }
    const cageTopBar = makeMesh(
        'hatch_cage_brow',
        makeRoundedBox(0.44 * S, 0.042 * S, 0.052 * S, 0.012 * S, 2, 2.5),
        matTrim
    );
    cageTopBar.position.set(0, 0.56 * S, -0.05 * S);
    cockpitOffset.add(cageTopBar);

    const rivetGeo = makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet * 0.8, 0.014 * S], [0, 0.018 * S]], 6);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (const [rx, ry] of [[-0.22, 0.08], [0.22, 0.08], [-0.22, 0.28], [0.22, 0.28]]) {
        const rv = makeMesh(`hatch_rivet_${rx > 0 ? 'l' : 'r'}_${ry > 0.2 ? 't' : 'b'}`, rivetGeo, matChrome);
        rv.position.set(rx * S * armorBulk, ry * S, 0.072 * S);
        cockpitOffset.add(rv);
    }
    rivetGeo.dispose();

    // ---- 4. Back Boiler Pack, Asymmetric Exhaust Stack & Dual Thrusters ----
    const boilerGeo = makeLatheProfile([
        [0, -0.26 * S], [L.rBoiler * 0.88, -0.26 * S], [L.rBoiler, -0.20 * S],
        [L.rBoiler, 0.20 * S], [L.rBoiler * 0.88, 0.26 * S], [0, 0.26 * S]
    ], 16);
    boilerGeo.rotateZ(Math.PI * 0.5);
    const boilerDrum = markNamedPart(makeMesh('mech_back_boiler', boilerGeo, matFrame));
    boilerDrum.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.58), -L.torsoD * 0.5 - 0.14 * S);
    upperHost.add(boilerDrum);
    boilerGeo.dispose();

    for (const sgn of [-1, 1]) {
        const band = makeMesh(
            `boiler_strap_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.05 * S, L.rBoiler * 2.08, L.rBoiler * 2.08, 0.015 * S, 2, 2.5),
            matTrim
        );
        band.position.set(sgn * 0.14 * S, trunk.toUpperTorsoY(L.torsoH * 0.58), -L.torsoD * 0.5 - 0.14 * S);
        upperHost.add(band);
    }

    const boilerGlowCore = makeMesh(
        'boiler_furnace_slit',
        makeRoundedBox(0.20 * S, 0.10 * S, 0.05 * S, 0.012 * S, 1, 2.4),
        matGlow,
        false
    );
    boilerGlowCore.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.58), -L.torsoD * 0.5 - 0.14 * S - L.rBoiler);
    upperHost.add(boilerGlowCore);

    // Hero Asymmetry Left: Tall Crooked Brass Exhaust Smokestack (+X back-left)
    const stackPipe = makeMesh(
        'asym_exhaust_stack',
        makeTaperedTube([
            [0.24 * S * armorBulk, trunk.toUpperTorsoY(L.torsoH * 0.62), -L.torsoD * 0.5 - 0.12 * S],
            [0.32 * S * armorBulk, trunk.toUpperTorsoY(L.torsoH * 0.88), -L.torsoD * 0.5 - 0.18 * S],
            [0.34 * S * armorBulk, trunk.toUpperTorsoY(L.torsoH * 1.42), -L.torsoD * 0.5 - 0.22 * S]
        ], [L.rStack * 1.15, L.rStack, L.rStack * 1.25], 12, 10),
        matFrame
    );
    upperHost.add(stackPipe);

    const stackCap = makeMesh(
        'asym_exhaust_flapper',
        makeRoundedBox(0.14 * S, 0.025 * S, 0.14 * S, 0.008 * S, 1, 2.4),
        matTrim
    );
    stackCap.position.set(0.35 * S * armorBulk, trunk.toUpperTorsoY(L.torsoH * 1.46), -L.torsoD * 0.5 - 0.22 * S);
    stackCap.rotation.z = -0.35 + (rand() - 0.5) * 0.06;
    upperHost.add(stackCap);

    // Hero Asymmetry Right: Bolted Scrap Ammo Crate & Radio Whip Antenna (-X back-right)
    const ammoCrate = makeMesh(
        'asym_ammo_crate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.20 * S, 0.025 * S, 2, 2.5)),
        matArmor
    );
    ammoCrate.position.set(-0.34 * S * armorBulk, trunk.toUpperTorsoY(L.torsoH * 0.68), -L.torsoD * 0.5 - 0.10 * S);
    ammoCrate.rotation.z = 0.06;
    upperHost.add(ammoCrate);

    const whipAntenna = makeMesh(
        'asym_comms_antenna',
        makeTaperedTube([
            [-0.36 * S * armorBulk, trunk.toUpperTorsoY(L.torsoH * 0.78), -L.torsoD * 0.5 - 0.14 * S],
            [-0.40 * S * armorBulk, trunk.toUpperTorsoY(L.torsoH * 1.26), -L.torsoD * 0.5 - 0.18 * S],
            [-0.43 * S * armorBulk, trunk.toUpperTorsoY(L.torsoH * 1.62), -L.torsoD * 0.5 - 0.24 * S]
        ], [0.018 * S, 0.010 * S, 0.006 * S], 10, 6),
        matChrome
    );
    upperHost.add(whipAntenna);

    // Articulated Thrusters (thruster_l_pivot & thruster_r_pivot)
    const nozzleGeo = makeLatheProfile([
        [0, 0.04 * S], [0.075 * S, 0.04 * S], [0.068 * S, -0.02 * S],
        [0.115 * S, -0.18 * S], [0.095 * S, -0.18 * S], [0.052 * S, -0.05 * S], [0, -0.05 * S]
    ], 14);
    const thrusterGlowGeo = makeLatheProfile([
        [0, -0.06 * S], [0.062 * S, -0.06 * S], [0.078 * S, -0.14 * S], [0, -0.14 * S]
    ], 12);

    const thrusterPivots = {};
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const tPivot = markNamedPart(mountPivotAtLocal(`thruster_${sideTag}_pivot`, upperHost, [
            sgn * 0.22 * S * armorBulk, trunk.toUpperTorsoY(L.torsoH * 0.36), -L.torsoD * 0.5 - 0.16 * S
        ], {
            role: 'thruster_nozzle', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 35] }
        }));
        const tOff = makeOffsetGroup(tPivot, `thruster_${sideTag}_offset`, { rot: [0.28, 0, sgn * 0.12] });
        tOff.add(makeMesh(`thruster_bell_${sideTag}`, nozzleGeo, matFrame));
        tOff.add(makeMesh(`thruster_glow_${sideTag}`, thrusterGlowGeo, matGlow, false));
        thrusterPivots[sideTag] = tPivot;
    }
    nozzleGeo.dispose();
    thrusterGlowGeo.dispose();

    // ---- 5. Goblin Rider Head (head_pivot) ----
    const neckBridge = makeMesh(
        'goblin_neck_column',
        makeLatheProfile([[0, -0.04 * S], [0.085 * S, -0.04 * S], [0.075 * S, 0.10 * S], [0, 0.10 * S]], 10),
        matGoblinSkin
    );
    neckBridge.position.set(0, trunk.toUpperTorsoY(L.neckLocalY), -0.02 * S);
    upperHost.add(neckBridge);

    const headCenterY = L.headH * 0.46;
    const goblinHeadMesh = markNamedPart(makeMesh('goblin_head', makeVinylHead(L.headH, 24), matGoblinSkin));
    goblinHeadMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(goblinHeadMesh);

    const eyeRadius = L.headH * 0.125;
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const eyeRes = buildStylizedEye(`goblin_eye_${sideTag}`, {
            radius: eyeRadius, irisColor: pal.eye, pupilShape: 'slit',
            highlightStyle: 'anime_dual', showLash: false, showEyelid: true,
            eyelidColor: pal.skin, skinMat: matGoblinSkin
        });
        const ep = evalVinylHeadPoint(L.headH, sgn * 25, 5, -0.008 * S);
        eyeRes.group.position.set(ep[0], headCenterY + ep[1], ep[2]);
        eyeRes.group.rotation.y = sgn * 0.24;
        trunk.headPivot.add(eyeRes.group);
    }

    buildHumanoidFacialFeatures(goblinHeadMesh, trunk.headPivot, {
        skin: matGoblinSkin, primary: matGoblinSkin
    }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw',
        accentColor: glowHex, attachMorphs: true
    });

    // Iconic Pointy Goblin Ears
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const earRoot = evalVinylHeadPoint(L.headH, sgn * 88, 6, -0.015 * S);
        const earGeo = makeTaperedTube([
            [earRoot[0], headCenterY + earRoot[1], earRoot[2]],
            [earRoot[0] + sgn * 0.14 * S, headCenterY + earRoot[1] + 0.04 * S, earRoot[2] - 0.06 * S],
            [earRoot[0] + sgn * 0.28 * S, headCenterY + earRoot[1] + 0.09 * S, earRoot[2] - 0.15 * S]
        ], [0.052 * S, 0.036 * S, 0.010 * S], 10, 8, { profile: 'ribbon', aspect: 1.35, normalHint: [0, 1, 0] });
        trunk.headPivot.add(makeMesh(`goblin_ear_${sideTag}`, earGeo, matGoblinSkin));
    }
    const earRing = makeMesh(
        'goblin_ear_ring_l',
        makeTaperedTube([
            [0.34 * S, headCenterY + 0.02 * S, -0.07 * S],
            [0.37 * S, headCenterY - 0.01 * S, -0.06 * S],
            [0.35 * S, headCenterY - 0.04 * S, -0.08 * S],
            [0.32 * S, headCenterY - 0.01 * S, -0.09 * S]
        ], 0.010 * S, 10, 6, { closed: true }),
        matTrim
    );
    trunk.headPivot.add(earRing);

    // Aviator Leather Helmet + Chunky Brass Goggles on Forehead
    const helmCfg = { style: 'open_face', expand: 0.055, wallThick: 0.022, chinGuard: false, faceOpenHalfWDeg: 60, faceTopElevDeg: 34 };
    const aviatorCap = makeMesh('goblin_aviator_cap', makeHelmetShell(L.headH, helmCfg), matLeather);
    aviatorCap.position.set(0, headCenterY, 0);
    trunk.headPivot.add(aviatorCap);

    const bezelGeo = makeLatheProfile([
        [0, 0], [L.rGoggle, 0], [L.rGoggle, 0.042 * S], [L.rGoggle * 0.78, 0.048 * S], [L.rGoggle * 0.78, 0.015 * S], [0, 0.015 * S]
    ], 16);
    bezelGeo.rotateX(Math.PI * 0.5);
    const lensGeo = makeLatheProfile([[0, 0.016 * S], [L.rGoggle * 0.76, 0.016 * S], [L.rGoggle * 0.72, 0.038 * S], [0, 0.042 * S]], 14);
    lensGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const gp = evalVinylHeadPoint(L.headH, sgn * 26, 36, 0.032 * S);
        const gGroup = makeGroup(`goggle_${sideTag}`);
        gGroup.position.set(gp[0], headCenterY + gp[1], gp[2]);
        gGroup.rotation.set(-0.42, sgn * 0.36, 0);
        gGroup.add(makeMesh(`goggle_bezel_${sideTag}`, bezelGeo, matTrim));
        gGroup.add(makeMesh(`goggle_lens_${sideTag}`, lensGeo, matGlass, false));
        trunk.headPivot.add(gGroup);
    }
    bezelGeo.dispose();
    lensGeo.dispose();

    // ---- 6. Articulated Pauldrons & Optional Shoulder Scrap-Missile Pods ----
    const pauldronGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.38 * S * armorBulk, 0.36 * S * armorBulk, 0.055 * S, 1.8, 1.2, { segX: 8, segY: 6 }));
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const pPivot = markNamedPart(mountPivotAtLocal(`pauldron_${sideTag}_pivot`, upperHost, [
            sgn * (L.torsoW * 0.48), trunk.toUpperTorsoY(L.torsoH * 0.78), 0
        ], {
            role: 'pauldron_flap', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: sgn > 0 ? [-8, 38] : [-38, 8] }
        }));
        const pOff = makeOffsetGroup(pPivot, `pauldron_${sideTag}_offset`, { rot: [0, sgn * Math.PI * 0.5, sgn * 0.18], pos: [sgn * 0.12 * S, 0.02 * S, 0] });
        pOff.add(makeMesh(`pauldron_plate_${sideTag}`, pauldronGeo, matArmor));
        const pRim = makeMesh(`pauldron_trim_${sideTag}`, makeRoundedBox(0.36 * S * armorBulk, 0.055 * S, 0.075 * S, 0.015 * S, 2, 2.5), matTrim);
        pRim.position.set(0, -0.15 * S * armorBulk, 0.02 * S);
        pOff.add(pRim);
        if (sgn > 0) {
            const spikeGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0, 0.11 * S]], 8);
            for (const sz of [-0.08 * S, 0.08 * S]) {
                const sp = makeMesh(`pauldron_spike_${sz > 0 ? 'f' : 'b'}`, spikeGeo, matChrome);
                sp.position.set(sz, 0.14 * S * armorBulk, 0.04 * S);
                sp.rotation.x = 0.25;
                pOff.add(sp);
            }
            spikeGeo.dispose();
        }
    }

    if (hasMissilePods) {
        const rocketTipGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.04 * S], [0, 0.10 * S]], 10);
        rocketTipGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const podX = sgn * (L.torsoW * 0.44 + 0.14 * S);
            const podY = trunk.toUpperTorsoY(L.torsoH * 0.96);
            const podZ = -0.08 * S;
            makeStrutBetween(`pod_pylon_${sideTag}`, [sgn * L.torsoW * 0.36, trunk.toUpperTorsoY(L.torsoH * 0.78), podZ], [podX, podY - 0.06 * S, podZ], 0.032 * S, matFrame, { parent: upperHost });
            const podBox = markNamedPart(makeMesh(
                `missile_pod_${sideTag}`,
                makeRecessedPanel(0.24 * S, 0.24 * S, 0.34 * S, 0.028 * S, 0.06 * S, 0.01 * S),
                matArmor
            ));
            podBox.position.set(podX, podY, podZ);
            upperHost.add(podBox);
            for (const [ox, oy] of [[-0.052, 0.052], [0.052, 0.052], [-0.052, -0.052], [0.052, -0.052]]) {
                const warhead = makeMesh(`rocket_${sideTag}_${ox > 0 ? 'l' : 'r'}_${oy > 0 ? 't' : 'b'}`, rocketTipGeo, matRocket);
                warhead.position.set(podX + ox * S, podY + oy * S, podZ + 0.13 * S);
                upperHost.add(warhead);
            }
        }
        rocketTipGeo.dispose();
    }

    // ---- 7. Articulated Arms, Gauntlets, Mitten Claws & Hand Sockets ----
    const handSockets = {};
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const arm = makeSkinnedLimb(`arm_${sideTag}`, matFrame, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: L.rArmTop, rJoint: L.rArmJoint, rEnd: L.rArmEnd,
            radialSeg: 10, origin: [sgn * L.shoulderX, trunk.toUpperTorsoY(L.shoulderY), 0],
            restAngleZDeg: sgn * 14, lowerBendXDeg: 22,
            upperBoneName: `arm_${sideTag}_pivot`, lowerBoneName: `forearm_${sideTag}_pivot`,
            parent: upperHost
        });
        K.registerJoint(arm.upperBone, arm.jointSpecs.upper);
        K.registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepArmor = makeMesh(
            `bicep_armor_${sideTag}`,
            bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.18, yEndFrac: 0.82, clearance: 0.018 * S, flareTop: 0.012 * S, flareBot: 0.008 * S, radialSeg: 10 })),
            matArmor
        );
        arm.upperAttachFrame.add(bicepArmor);

        const elbowCap = makeMesh(`elbow_drum_${sideTag}`, makeRoundedBox(0.15 * S, 0.14 * S, 0.16 * S, 0.03 * S, 2, 2.5), matFrame);
        arm.lowerAttachFrame.add(elbowCap);

        const gauntlet = makeMesh(
            `gauntlet_armor_${sideTag}`,
            bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.88, clearance: 0.022 * S, flareTop: 0.010 * S, flareBot: 0.018 * S, radialSeg: 10 })),
            matArmor
        );
        arm.lowerAttachFrame.add(gauntlet);

        const gauntletPlate = makeMesh(
            `gauntlet_shield_${sideTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, L.lowerArmLen * 0.62, 0.16 * S, 0.018 * S, 2, 2.55)),
            matTrim
        );
        gauntletPlate.position.set(sgn * (L.rArmJoint + 0.032 * S), -L.lowerArmLen * 0.52, 0.02 * S);
        arm.lowerAttachFrame.add(gauntletPlate);

        const handPivot = trunk.attachHandPivot(sideTag, arm.lowerBone, arm.endLocalPos);
        const handHost = handPivot ?? arm.lowerAttachFrame;
        const mitten = buildVinylMittenHand(sideTag, handHost, matFrame, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, isWristPivot: Boolean(handPivot), scale: S * 1.18
        });
        if (mitten) {
            const knucklePlate = makeMesh(
                `knuckle_guard_${sideTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.08 * S, 0.11 * S, 0.02 * S, 2, 2.5)),
                matTrim
            );
            knucklePlate.position.set(mitten.gripLocalPos[0] + sgn * 0.03 * S, mitten.gripLocalPos[1] + 0.02 * S, mitten.gripLocalPos[2] + 0.02 * S);
            mitten.host.add(knucklePlate);
            handSockets[sideTag] = { host: mitten.host, pos: mitten.gripLocalPos, rot: arm.handSocketForwardRot };
        }
    }

    // ---- 8. Articulated Legs, Rear Hydraulic Knee Pistons & Dual-Toe Stabilizer Feet ----
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const leg = makeSkinnedLimb(`leg_${sideTag}`, matFrame, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: L.rLegTop, rJoint: L.rLegJoint, rEnd: L.rLegEnd,
            radialSeg: 10, isLeg: true, profile: 'anatomical_leg',
            origin: [sgn * L.hipX, 0, 0], restAngleZDeg: 0, lowerBendXDeg: 0,
            upperBoneName: `leg_${sideTag}_pivot`, lowerBoneName: `shin_${sideTag}_pivot`,
            parent: trunk.hipsPivot
        });
        K.registerJoint(leg.upperBone, leg.jointSpecs.upper);
        K.registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighArmor = makeMesh(
            `thigh_armor_${sideTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * armorBulk, L.upperLegLen * 0.72, 0.28 * S * armorBulk, 0.04 * S, 2, 2.55)),
            matArmor
        );
        thighArmor.position.set(sgn * 0.02 * S, -L.upperLegLen * 0.48, 0.03 * S);
        leg.upperAttachFrame.add(thighArmor);

        const kneeShield = makeMesh(
            `knee_guard_${sideTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S * armorBulk, 0.22 * S, 0.14 * S, 0.032 * S, 2, 2.55)),
            matTrim
        );
        kneeShield.position.set(0, -0.02 * S, 0.14 * S * armorBulk);
        leg.lowerAttachFrame.add(kneeShield);

        const shinGreave = makeMesh(
            `shin_greave_${sideTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.25 * S * armorBulk, L.lowerLegLen * 0.68, 0.26 * S * armorBulk, 0.04 * S, 2, 2.55, 0.90)),
            matArmor
        );
        shinGreave.position.set(0, -L.lowerLegLen * 0.52, 0.03 * S);
        leg.lowerAttachFrame.add(shinGreave);

        // Coupled Telescoping Hydraulic Knee Actuator (look_at_pair)
        buildTelescopingPiston(
            `knee_piston_${sideTag}`,
            leg.upperAttachFrame, [0, -L.upperLegLen * 0.44, -0.14 * S * armorBulk],
            leg.lowerAttachFrame, [0, -L.lowerLegLen * 0.44, -0.14 * S * armorBulk],
            [L.rPistonCyl, L.rPistonRod],
            { cylinder: matFrame, rod: matChrome }
        );

        const footPivot = trunk.attachFootPivot(sideTag, leg.lowerBone, leg.endLocalPos);
        const footHost = footPivot ?? leg.lowerAttachFrame;
        const footBaseY = footPivot ? 0 : -L.lowerLegLen;

        const footCore = makeMesh(
            `foot_housing_${sideTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S * armorBulk, L.soleH * 0.72, 0.34 * S, 0.03 * S, 2, 2.5)),
            matFrame
        );
        footCore.position.set(0, footBaseY - L.soleH * 0.36, 0.02 * S);
        footHost.add(footCore);

        const footSole = makeMesh(
            `foot_sole_${sideTag}`,
            makeRoundedBox(0.30 * S * armorBulk, L.soleH * 0.34, 0.38 * S, 0.02 * S, 2, 2.4),
            matRubber
        );
        footSole.position.set(0, footBaseY - L.soleH * 0.83, 0.03 * S);
        footHost.add(footSole);

        for (const tSgn of [-1, 1]) {
            const toe = makeMesh(
                `foot_toe_${sideTag}_${tSgn > 0 ? 'l' : 'r'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S * armorBulk, L.soleH * 0.56, 0.16 * S, 0.022 * S, 2, 2.5)),
                matArmor
            );
            toe.position.set(tSgn * 0.085 * S * armorBulk, footBaseY - L.soleH * 0.64, 0.22 * S);
            footHost.add(toe);
        }

        const heelSpur = makeMesh(
            `foot_heel_${sideTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S * armorBulk, L.soleH * 0.52, 0.14 * S, 0.022 * S, 2, 2.5)),
            matTrim
        );
        heelSpur.position.set(0, footBaseY - L.soleH * 0.66, -0.18 * S);
        footHost.add(heelSpur);
    }

    // ---- 9. Sockets & Analytical Colliders ----
    if (handSockets.r) {
        addSocket('hand_r', handSockets.r.host, handSockets.r.pos, handSockets.r.rot, {
            accepts: ['weapon_melee', 'weapon_ranged', 'tool'],
            tagRotOffsets: { weapon_ranged: [-Math.PI * 0.5, 0, 0] }
        });
    }
    if (handSockets.l) {
        addSocket('hand_l', handSockets.l.host, handSockets.l.pos, handSockets.l.rot, {
            accepts: ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: { shield: [-Math.PI * 0.5, 0, 0] }
        });
    }
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headH * 0.44, headRz: L.headH * 0.44, hairCrownExpand: 0.06 }
    });
    addSocket('back_mount', upperHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.58), -L.torsoD * 0.5 - 0.36 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth: armorBulk, pauldronsTier: 3, shoulderHalfW: L.shoulderX, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', upperHost, [-L.torsoW * 0.48, trunk.toUpperTorsoY(L.torsoH * 0.98), 0.04 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('thruster_fx_l', thrusterPivots.l, [0, -0.20 * S, -0.05 * S], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_r', thrusterPivots.r, [0, -0.20 * S, -0.05 * S], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(animGroup, { name: 'col_mech_character', type: 'capsule', layer: 'character' });
    addAutoCollider(upperHost, { name: 'col_mech_torso', type: 'box', parentNode: upperHost, layer: 'vehicle' });
    addAutoCollider(trunk.headPivot, { name: 'col_goblin_pilot_head', type: 'sphere', parentNode: trunk.headPivot, layer: 'character' });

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