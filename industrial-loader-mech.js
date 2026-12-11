// Asset: industrial_loader_mech | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16B_combat_walker_mech | Rig: biped_humanoid (lite_11 / standard_15)
// Heavy industrial bipedal loader mech with recessed cockpit, hydraulic knee pistons & asymmetric shoulder rig.

export const meta = {
    id: 'industrial_loader_mech',
    name: 'Industrial Loader Mech',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['industrial_mech', 'bipedal_walker', 'hydraulic_arms', 'openable_cockpit'],
    sceneTags: ['mech', 'industrial', 'loader', 'hydraulic', 'factory', 'heavy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'foundry_yellow', options: ['foundry_yellow', 'steel_cobalt', 'hazard_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasShoulderRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Foundry Loader', values: { colorway: 'foundry_yellow', accentColor: '', armorBulk: 1.0, hasShoulderRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Yard Unit', values: { colorway: 'steel_cobalt', accentColor: '', armorBulk: 0.85, hasShoulderRig: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Forge Titan', values: { colorway: 'hazard_orange', accentColor: '', armorBulk: 1.2, hasShoulderRig: true, openAmount: 0.0, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Shift Bay', values: { colorway: 'foundry_yellow', accentColor: '#00E5FF', armorBulk: 1.05, hasShoulderRig: true, openAmount: 0.7, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Frame', values: { colorway: 'steel_cobalt', accentColor: '#FF9E2C', armorBulk: 1.15, hasShoulderRig: false, openAmount: 0.0, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['heavy_cargo_crate', 'foundry_overhead_crane', 'industrial_battery_pack', 'hydraulic_welding_arm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal, registerJoint,
        makeMat, makeMesh, makeStrutBetween, registerStyleUpdater,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeVinylHead, makeHelmetShell, makeHelmetVisor,
        makeSkinnedLimb, buildHumanoidRigTrunk, buildVinylMittenHand, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, inferHeroMechVehicleRoleProfile,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['foundry_yellow', 'steel_cobalt', 'hazard_orange'], 'foundry_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorBulk = clamp(options.armorBulk, 0.85, 1.2, 1.0);
    const hasShoulderRig = options.hasShoulderRig !== undefined ? Boolean(options.hasShoulderRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armorBulk, hasShoulderRig, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        foundry_yellow: { armor: '#E5A924', trim: '#353B45', frame: '#2B303A', chrome: '#C8D4E0', brass: '#D4A24C', glow: '#00E5FF', beacon: '#FF9E2C' },
        steel_cobalt: { armor: '#3B6FA8', trim: '#2E343E', frame: '#252A33', chrome: '#D0DCE8', brass: '#D4A24C', glow: '#00E5FF', beacon: '#FF9E2C' },
        hazard_orange: { armor: '#D95B26', trim: '#30353E', frame: '#242931', chrome: '#C4D0DC', brass: '#D4A24C', glow: '#7CFF5B', beacon: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.foundry_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const B = armorBulk;
    const soleH = 0.14 * S;
    const lowerLegLen = 0.56 * S;
    const upperLegLen = 0.52 * S;
    const hipY = soleH + lowerLegLen + upperLegLen;
    const torsoH = 0.74 * S;

    const L = strictLayout({
        S, B, soleH, lowerLegLen, upperLegLen, hipY,
        torsoLocalY: 0.16 * S,
        chestLocalY: 0.36 * S,
        torsoH,
        neckLocalY: torsoH + 0.02 * S,
        headH: 0.64 * S,
        pelvisW: 0.62 * S * B,
        pelvisH: 0.24 * S,
        pelvisD: 0.44 * S * B,
        chestW: 0.94 * S * B,
        chestH: 0.66 * S,
        chestD: 0.68 * S * B,
        hipX: 0.24 * S * (0.92 + 0.08 * B),
        legOriginY: -0.05 * S,
        rLegTop: 0.135 * S * B,
        rLegJoint: 0.115 * S * B,
        rLegEnd: 0.105 * S * B,
        shoulderX: 0.54 * S * B,
        shoulderY: 0.56 * S,
        upperArmLen: 0.44 * S,
        lowerArmLen: 0.42 * S,
        rArmTop: 0.11 * S * B,
        rArmJoint: 0.095 * S * B,
        rArmEnd: 0.088 * S * B,
        rPistonCyl: 0.036 * S,
        rPistonRod: 0.021 * S,
        rThruster: 0.105 * S,
        rBeacon: 0.045 * S,
        rWinch: 0.085 * S
    });

    const matArmor = makeMat('mat_mech_armor', 'primary_surface', {
        color: pal.armor, roughness: roleProfile.roughnessLadder.armorOrPaint ?? 0.24, metalness: 0.20,
        hdrMetalness: 0.36, clearcoat: 0.22, clearcoatRoughness: 0.28, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_mech_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.24, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_mech_frame', 'metal_hardware', {
        color: pal.frame, roughness: roleProfile.roughnessLadder.innerFrame ?? 0.44, metalness: 0.54, hdrMetalness: 0.85, microKind: 'metal'
    });
    const matChrome = makeMat('mat_mech_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: roleProfile.roughnessLadder.chromePiston ?? 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_mech_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_mech_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_mech_glass', 'glass_clear', {
        color: '#82CEF0', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.54, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_mech_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_mech_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.12, metalness: 0.08,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.32, nightEmissive: pal.beacon, nightEmissiveIntensity: 1.45
    });

    const decalHatch = makeCanvasDecal('decal_mech_hatch', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(0, h * 0.72, w, h * 0.28);
        ctx.fillStyle = '#F2B705';
        for (let i = -2; i < 12; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 58, h * 0.72);
            ctx.lineTo(i * 58 + 30, h * 0.72);
            ctx.lineTo(i * 58 + 10, h);
            ctx.lineTo(i * 58 - 20, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(28, 22, w - 56, h * 0.36);
        ctx.strokeStyle = '#F2F5F8';
        ctx.lineWidth = 6;
        ctx.strokeRect(28, 22, w - 56, h * 0.36);
        ctx.fillStyle = '#F7FAFC';
        ctx.font = 'bold 62px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LD-07 HEAVY', w * 0.5, 22 + h * 0.18, w - 84);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.10 });

    const decalRear = makeCanvasDecal('decal_mech_rear', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#232830';
        ctx.fillRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = '#F2B705';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#F2B705';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 42);
        ctx.lineTo(w * 0.76, 152);
        ctx.lineTo(w * 0.24, 152);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1B1F26';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('!', w * 0.5, 118, 60);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('HV-480V CORE', w * 0.5, 204, w - 52);
    }, { width: 256, height: 256, roughness: 0.38, metalness: 0.12 });

    const decalHud = makeCanvasDecal('decal_mech_hud', (ctx, w, h) => {
        ctx.fillStyle = '#091822';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 5;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.35)';
        ctx.lineWidth = 2;
        for (let y = 48; y < h - 24; y += 36) {
            ctx.beginPath();
            ctx.moveTo(24, y);
            ctx.lineTo(w - 24, y);
            ctx.stroke();
        }
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('HYD PSI: 4200', 36, 76, w - 72);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillText('LOAD: 9.4 TON', 36, 134, w - 72);
        ctx.fillStyle = '#5BFF9E';
        ctx.fillRect(36, 174, 280, 26);
        ctx.strokeStyle = '#00E5FF';
        ctx.strokeRect(36, 174, 420, 26);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.15, metalness: 0.05,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.45, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.foundry_yellow;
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

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const { hipsPivot, torsoPivot, upperTorsoHost, headPivot, toUpperTorsoY } = trunk;
    markNamedPart(hipsPivot);
    markNamedPart(torsoPivot);
    markNamedPart(headPivot);

    // ---- Pelvis & Waist Core ----
    const pelvisCore = markNamedPart(makeMesh('pelvis_core', bakeConvexEdgeHighlight(makeRoundedBox(L.pelvisW, L.pelvisH, L.pelvisD, 0.045 * S, 2, 2.55)), matFrame));
    hipsPivot.add(pelvisCore);
    const pelvisFrontArmor = makeMesh('pelvis_front_codpiece', bakeConvexEdgeHighlight(makeRoundedBox(L.pelvisW * 0.44, L.pelvisH * 1.18, L.pelvisD * 0.46, 0.035 * S, 2, 2.55)), matArmor);
    pelvisFrontArmor.position.set(0, -0.02 * S, L.pelvisD * 0.36);
    const pelvisRearBlock = makeMesh('pelvis_rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.pelvisW * 0.66, L.pelvisH * 0.84, L.pelvisD * 0.34, 0.03 * S, 2, 2.55)), matTrim);
    pelvisRearBlock.position.set(0, 0.01 * S, -L.pelvisD * 0.42);
    hipsPivot.add(pelvisFrontArmor, pelvisRearBlock);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skirt = makeMesh(`hip_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S * B, 0.24 * S, 0.34 * S * B, 0.024 * S, 2, 2.55)), matArmor);
        skirt.position.set(sgn * (L.pelvisW * 0.52 + 0.03 * S), -0.04 * S, 0.02 * S);
        skirt.rotation.z = -sgn * 0.18;
        const hipDrum = makeMesh(`hip_drum_${tag}`, makeRoundedBox(0.14 * S, 0.16 * S, 0.16 * S, 0.04 * S, 2, 2.3), matBrass);
        hipDrum.position.set(sgn * L.hipX, L.legOriginY, 0);
        hipsPivot.add(skirt, hipDrum);
        void idx;
    }

    const waistColumn = makeMesh('waist_hydraulic_core', makeRoundedBox(L.pelvisW * 0.62, 0.26 * S, L.pelvisD * 0.68, 0.04 * S, 2, 2.45), matFrame);
    waistColumn.position.set(0, 0.10 * S, 0);
    torsoPivot.add(waistColumn);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`waist_piston_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.19 * S * B, -0.06 * S, 0.12 * S], [sgn * 0.22 * S * B, 0.20 * S, 0.14 * S], [0.032 * S, 0.024 * S], matChrome, { parent: torsoPivot });
    }

    // ---- Upper Torso & Recessed Industrial Cockpit ----
    const chestY = toUpperTorsoY(0.44 * S);
    const chestChassis = markNamedPart(makeMesh('mech_chest_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.chestW, L.chestH, L.chestD, 0.055 * S, 2, 2.55, 1.08)), matArmor));
    chestChassis.position.set(0, chestY, -0.02 * S);
    upperTorsoHost.add(chestChassis);

    const collarFrame = makeMesh('torso_collar_guard', bakeConvexEdgeHighlight(makeRoundedBox(L.chestW * 0.64, 0.14 * S, L.chestD * 0.72, 0.03 * S, 2, 2.55)), matTrim);
    collarFrame.position.set(0, toUpperTorsoY(L.torsoH - 0.02 * S), -0.02 * S);
    const neckBridge = makeMesh('neck_column', makeRoundedBox(0.24 * S, 0.20 * S, 0.24 * S, 0.05 * S, 2, 2.35), matFrame);
    neckBridge.position.set(0, toUpperTorsoY(L.torsoH + 0.01 * S), 0);
    upperTorsoHost.add(collarFrame, neckBridge);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const intake = makeMesh(`chest_side_intake_${tag}`, makeRecessedPanel(0.12 * S, 0.26 * S, 0.30 * S, 0.028 * S, 0.06 * S, 0.01 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        intake.position.set(sgn * (L.chestW * 0.48), chestY + 0.04 * S, 0.02 * S);
        upperTorsoHost.add(intake);
    }

    const cockpitBay = makeMesh('cockpit_recess_bay', makeRecessedPanel(0.54 * S * B, 0.44 * S, 0.26 * S, 0.045 * S, 0.18 * S, 0.015 * S, { upAxis: '+z' }), matFrame);
    cockpitBay.position.set(0, chestY - 0.02 * S, L.chestD * 0.36);
    upperTorsoHost.add(cockpitBay);

    const seatBase = makeMesh('pilot_seat_base', makeRoundedBox(0.24 * S, 0.06 * S, 0.14 * S, 0.015 * S, 1, 2.4), matRubber);
    seatBase.position.set(0, chestY - 0.14 * S, L.chestD * 0.26);
    const seatBack = makeMesh('pilot_seat_back', makeRoundedBox(0.24 * S, 0.24 * S, 0.06 * S, 0.015 * S, 1, 2.4), matRubber);
    seatBack.position.set(0, chestY - 0.02 * S, L.chestD * 0.22);
    const hudConsole = makeMesh('cockpit_hud_console', makeRoundedBox(0.32 * S, 0.14 * S, 0.05 * S, 0.01 * S, 1, 2.5), matTrim);
    hudConsole.position.set(0, chestY + 0.04 * S, L.chestD * 0.40);
    hudConsole.rotation.x = -0.25;
    upperTorsoHost.add(seatBase, seatBack, hudConsole);
    mountSurfaceDecal('cockpit_hud_screen', hudConsole, decalHud, [0.27 * S, 0.105 * S], { face: '-z', surfaceOffset: 0.004, conformToSurface: false });

    const cockpitPivot = markNamedPart(mountPivotAtLocal('cockpit_pivot', upperTorsoHost, [0, chestY + 0.20 * S, L.chestD * 0.48], {
        role: 'cockpit_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 0] }, defaultOpenRatio: openAmount
    }));
    const cockpitOffset = makeOffsetGroup(cockpitPivot, 'cockpit_offset', { rot: [-openAmount * 1.05, 0, 0] });
    const hatchPlate = makeMesh('cockpit_hatch_armor', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S * B, 0.44 * S, 0.08 * S, 0.025 * S, 2, 2.55)), matArmor);
    hatchPlate.position.set(0, -0.22 * S, 0.03 * S);
    const hatchGlass = makeMesh('cockpit_hatch_viewport', makeRoundedBox(0.36 * S * B, 0.12 * S, 0.03 * S, 0.01 * S, 1, 2.4), matGlass, false);
    hatchGlass.position.set(0, -0.10 * S, 0.066 * S);
    const hatchBezel = makeMesh('cockpit_viewport_bezel', makeRecessedPanel(0.40 * S * B, 0.15 * S, 0.045 * S, 0.022 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }), matTrim);
    hatchBezel.position.set(0, -0.10 * S, 0.062 * S);
    cockpitOffset.add(hatchPlate, hatchBezel, hatchGlass);
    mountSurfaceDecal('cockpit_unit_decal', hatchPlate, decalHatch, [0.44 * S * B, 0.20 * S], { face: '+z', offsetUV: [0, -0.09 * S], surfaceOffset: 0.0045, conformToSurface: 'auto' });

    for (const sgn of [-1, 1]) {
        const handle = makeMesh(`cockpit_grab_bar_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.025 * S, 0.16 * S, 0.04 * S, 0.008 * S, 1, 2.4), matBrass);
        handle.position.set(sgn * (0.24 * S * B), -0.28 * S, 0.075 * S);
        cockpitOffset.add(handle);
    }

    // ---- Industrial Armored Head (`makeHelmetShell` + `makeHelmetVisor`) ----
    const headCenterY = L.headH * 0.46;
    const helmCfg = {
        style: 'combat_helm', expand: 1.08, crownExpand: 1.05, sideExpand: 1.06, backExpand: 1.06,
        wallThick: 0.038 * S, faceOpenHalfWDeg: 54, faceTopElevDeg: 34, faceBotElevDeg: -16, chinGuard: false, browPeak: 0.025 * S
    };
    const headCore = makeMesh('mech_head_core', makeVinylHead(L.headH * 0.90), matFrame);
    headCore.position.set(0, headCenterY, 0);
    const headHelm = markNamedPart(makeMesh('mech_head_helmet', bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12), matArmor));
    headHelm.position.set(0, headCenterY, 0);
    const headVisor = makeMesh('mech_head_visor', makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored' }), matGlow, false);
    headVisor.position.set(0, headCenterY, 0);
    const headChin = makeMesh('mech_head_chin_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.16 * S, 0.022 * S, 2, 2.55)), matTrim);
    headChin.position.set(0, headCenterY - L.headH * 0.28, L.headH * 0.34);
    const headRollBar = makeMesh('mech_head_roll_handle', makeTaperedTube([[-0.18 * S, headCenterY + L.headH * 0.42, -0.06 * S], [-0.14 * S, headCenterY + L.headH * 0.58, -0.06 * S], [0.14 * S, headCenterY + L.headH * 0.58, -0.06 * S], [0.18 * S, headCenterY + L.headH * 0.42, -0.06 * S]], 0.024 * S, 14, 8), matTrim);
    headPivot.add(headCore, headHelm, headVisor, headChin, headRollBar);

    for (const sgn of [-1, 1]) {
        const earPod = makeMesh(`head_sensor_pod_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.18 * S, 0.20 * S, 0.025 * S, 2, 2.5)), matTrim);
        earPod.position.set(sgn * (L.headH * 0.47), headCenterY - 0.02 * S, -0.02 * S);
        headPivot.add(earPod);
    }
    const headAntenna = makeMesh('head_comms_antenna', makeTaperedTube([[L.headH * 0.48, headCenterY + 0.04 * S, -0.05 * S], [L.headH * 0.52, headCenterY + 0.44 * S, -0.10 * S]], [0.018 * S, 0.008 * S], 8, 6), matChrome);
    const beaconBase = makeMesh('head_beacon_base', makeRoundedBox(0.09 * S, 0.045 * S, 0.09 * S, 0.015 * S, 1, 2.4), matFrame);
    beaconBase.position.set(-0.14 * S, headCenterY + L.headH * 0.48, 0.05 * S);
    const beaconGeo = makeLatheProfile([[0, 0], [L.rBeacon, 0], [L.rBeacon * 0.94, 0.045 * S], [L.rBeacon * 0.6, 0.08 * S], [0, 0.09 * S]], 12);
    const beaconDome = makeMesh('head_hazard_beacon', beaconGeo, matBeacon, false);
    beaconDome.position.set(-0.14 * S, headCenterY + L.headH * 0.50, 0.05 * S);
    beaconGeo.dispose();
    headPivot.add(headAntenna, beaconBase, beaconDome);

    // ---- Articulated Pauldrons & Asymmetric Industrial Shoulder Rig ----
    const pauldronPivots = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pPivot = markNamedPart(mountPivotAtLocal(`pauldron_${tag}_pivot`, upperTorsoHost, [sgn * (L.shoulderX + 0.02 * S), toUpperTorsoY(L.shoulderY + 0.14 * S), 0], {
            role: 'pauldron_hinge', order: 'XYZ', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-8, 38] : [-38, 8] }
        }));
        pauldronPivots[tag] = pPivot;
        const pShell = makeMesh(`pauldron_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S * B, 0.24 * S, 0.40 * S * B, 0.042 * S, 2, 2.55)), matArmor);
        pShell.position.set(sgn * 0.10 * S * B, 0.04 * S, 0);
        pShell.rotation.z = -sgn * 0.14;
        const pFlange = makeMesh(`pauldron_trim_${tag}`, makeRoundedBox(0.28 * S * B, 0.07 * S, 0.42 * S * B, 0.018 * S, 2, 2.5), matTrim);
        pFlange.position.set(sgn * 0.11 * S * B, -0.07 * S, 0);
        pFlange.rotation.z = -sgn * 0.14;
        pPivot.add(pShell, pFlange);
    }

    if (hasShoulderRig) {
        const floodHost = pauldronPivots.l;
        const floodBox = makeMesh('shoulder_floodlight_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.18 * S, 0.025 * S, 2, 2.5)), matTrim);
        floodBox.position.set(0.10 * S * B, 0.22 * S, 0.05 * S);
        const floodLampL = makeMesh('shoulder_flood_lens_1', makeRoundedBox(0.08 * S, 0.08 * S, 0.03 * S, 0.015 * S, 1, 2.3), matGlow, false);
        floodLampL.position.set(0.05 * S * B, 0.22 * S, 0.14 * S);
        const floodLampR = makeMesh('shoulder_flood_lens_2', makeRoundedBox(0.08 * S, 0.08 * S, 0.03 * S, 0.015 * S, 1, 2.3), matGlow, false);
        floodLampR.position.set(0.15 * S * B, 0.22 * S, 0.14 * S);
        const floodCage = makeMesh('shoulder_flood_cage', makeRoundedBox(0.26 * S, 0.035 * S, 0.20 * S, 0.008 * S, 1, 2.4), matBrass);
        floodCage.position.set(0.10 * S * B, 0.30 * S, 0.05 * S);
        floodHost.add(floodBox, floodLampL, floodLampR, floodCage);

        const winchHost = pauldronPivots.r;
        const winchFrame = makeMesh('shoulder_winch_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.18 * S, 0.26 * S, 0.025 * S, 2, 2.5)), matFrame);
        winchFrame.position.set(-0.10 * S * B, 0.22 * S, -0.02 * S);
        const drumGeo = makeLatheProfile([[0, -0.10 * S], [L.rWinch, -0.10 * S], [L.rWinch * 0.72, -0.07 * S], [L.rWinch * 0.72, 0.07 * S], [L.rWinch, 0.10 * S], [0, 0.10 * S]], 14);
        drumGeo.rotateZ(Math.PI * 0.5);
        const winchDrum = makeMesh('shoulder_winch_drum', drumGeo, matBrass);
        winchDrum.position.set(-0.10 * S * B, 0.24 * S, -0.02 * S);
        drumGeo.dispose();
        const winchHook = makeMesh('shoulder_winch_hook', makeRoundedBox(0.05 * S, 0.10 * S, 0.06 * S, 0.012 * S, 1, 2.4), matChrome);
        winchHook.position.set(-0.10 * S * B, 0.18 * S, 0.12 * S);
        winchHost.add(winchFrame, winchDrum, winchHook);
    }

    // ---- Rear Reactor Backpack, Exhaust Stacks & Articulated Thrusters ----
    const backpackGroup = makeGroup('mech_reactor_pack');
    backpackGroup.position.set(0, chestY + 0.02 * S, -L.chestD * 0.52);
    upperTorsoHost.add(backpackGroup);

    const reactorBody = markNamedPart(makeMesh('reactor_pack_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S * B, 0.52 * S, 0.34 * S, 0.045 * S, 2, 2.55)), matTrim));
    const reactorCap = makeMesh('reactor_top_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S * B, 0.12 * S, 0.28 * S, 0.028 * S, 2, 2.5)), matArmor);
    reactorCap.position.set(0, 0.28 * S, 0.01 * S);
    backpackGroup.add(reactorBody, reactorCap);
    mountSurfaceDecal('reactor_warning_decal', reactorBody, decalRear, [0.28 * S, 0.28 * S], { face: '-z', offsetUV: [0, 0.03 * S], surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const thrusterPivots = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stackGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.38 * S], [0.046 * S, 0.44 * S], [0, 0.44 * S]], 12);
        const exhaustStack = makeMesh(`exhaust_stack_${tag}`, stackGeo, matFrame);
        exhaustStack.position.set(sgn * (0.24 * S * B), 0.14 * S, -0.06 * S);
        stackGeo.dispose();
        const heatShield = makeMesh(`exhaust_shield_${tag}`, makeRoundedBox(0.11 * S, 0.24 * S, 0.11 * S, 0.022 * S, 1, 2.4), matBrass);
        heatShield.position.set(sgn * (0.24 * S * B), 0.30 * S, -0.08 * S);
        const hose = makeMesh(`reactor_hose_${tag}`, makeTaperedTube([[sgn * 0.24 * S * B, -0.06 * S, 0.10 * S], [sgn * 0.34 * S * B, -0.14 * S, 0.02 * S], [sgn * 0.22 * S * B, -0.22 * S, 0.16 * S]], 0.026 * S, 10, 8), matRubber);
        backpackGroup.add(exhaustStack, heatShield, hose);

        const tPivot = markNamedPart(mountPivotAtLocal(`thruster_${tag}_pivot`, upperTorsoHost, [sgn * (0.22 * S * B), chestY - 0.18 * S, -L.chestD * 0.64], {
            role: 'thruster_gimbal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 35] }
        }));
        thrusterPivots[tag] = tPivot;
        const nozzleGeo = makeLatheProfile([[0, 0], [L.rThruster * 0.62, 0], [L.rThruster, -0.22 * S], [L.rThruster * 0.82, -0.22 * S], [0, -0.14 * S]], 14);
        const nozzle = makeMesh(`thruster_nozzle_${tag}`, nozzleGeo, matFrame);
        nozzleGeo.dispose();
        const coreGeo = makeLatheProfile([[0, -0.04 * S], [L.rThruster * 0.64, -0.18 * S], [0, -0.18 * S]], 12);
        const coreGlow = makeMesh(`thruster_glow_${tag}`, coreGeo, matGlow, false);
        coreGeo.dispose();
        tPivot.add(nozzle, coreGlow);
    }

    // ---- Articulated Heavy Industrial Arms (`makeSkinnedLimb` + `buildVinylMittenHand`) ----
    const armRefs = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = makeSkinnedLimb(`mech_arm_${tag}`, matFrame, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: L.rArmTop, rJoint: L.rArmJoint, rEnd: L.rArmEnd,
            radialSeg: 10, origin: [sgn * L.shoulderX, toUpperTorsoY(L.shoulderY), 0],
            restAngleZDeg: sgn * 14, lowerBendXDeg: -22,
            upperBoneName: `arm_${tag}_pivot`, lowerBoneName: `forearm_${tag}_pivot`,
            parent: upperTorsoHost
        });
        armRefs[tag] = arm;
        markNamedPart(arm.upperBone);
        markNamedPart(arm.lowerBone);
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const upperArmor = makeMesh(`upper_arm_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * B, L.upperArmLen * 0.72, 0.24 * S * B, 0.036 * S, 2, 2.55)), matArmor);
        upperArmor.position.set(0, -L.upperArmLen * 0.44, 0);
        const elbowDrum = makeMesh(`elbow_drum_${tag}`, makeRoundedBox(0.22 * S * B, 0.16 * S, 0.22 * S * B, 0.045 * S, 2, 2.3), matBrass);
        elbowDrum.position.set(0, -L.upperArmLen, 0);
        arm.upperAttachFrame.add(upperArmor, elbowDrum);

        const forearmGauntlet = makeMesh(`forearm_gauntlet_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S * B, L.lowerArmLen * 0.78, 0.28 * S * B, 0.04 * S, 2, 2.55)), matArmor);
        forearmGauntlet.position.set(0, -L.lowerArmLen * 0.48, 0.015 * S);
        const forearmGuard = makeMesh(`forearm_guard_${tag}`, makeRoundedBox(0.08 * S, L.lowerArmLen * 0.68, 0.16 * S, 0.02 * S, 1, 2.4), matTrim);
        forearmGuard.position.set(sgn * (0.14 * S * B), -L.lowerArmLen * 0.48, 0.02 * S);
        const forearmPiston = makeMesh(`forearm_ram_${tag}`, makeRoundedBox(0.045 * S, L.lowerArmLen * 0.62, 0.045 * S, 0.012 * S, 1, 2.3), matChrome);
        forearmPiston.position.set(0, -L.lowerArmLen * 0.44, -0.14 * S * B);
        arm.lowerAttachFrame.add(forearmGauntlet, forearmGuard, forearmPiston);

        const handPivot = trunk.attachHandPivot(tag, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(tag, handPivot ?? arm.lowerAttachFrame, matFrame, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.18, isWristPivot: Boolean(handPivot)
        });
        if (mitten) {
            const knuckle = makeMesh(`hand_knuckle_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.10 * S, 0.12 * S, 0.02 * S, 2, 2.5)), matBrass);
            knuckle.position.set(sgn * 0.05 * S, -0.05 * S, 0.01 * S);
            mitten.palm.add(knuckle);
            addSocket(`hand_${tag}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
                accepts: tag === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
                tagRotOffsets: tag === 'r' ? { weapon_ranged: [-Math.PI * 0.5, 0, 0] } : { shield: [-Math.PI * 0.5, 0, 0] }
            });
        }
    }

    // ---- Articulated Bipedal Legs + Hydraulic Knee Pistons + Dual-Toe Stabilizer Feet ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const leg = makeSkinnedLimb(`mech_leg_${tag}`, matFrame, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: L.rLegTop, rJoint: L.rLegJoint, rEnd: L.rLegEnd,
            radialSeg: 10, origin: [sgn * L.hipX, L.legOriginY, 0],
            restAngleZDeg: 0, lowerBendXDeg: 0, isLeg: true,
            upperBoneName: `leg_${tag}_pivot`, lowerBoneName: `shin_${tag}_pivot`,
            parent: hipsPivot
        });
        markNamedPart(leg.upperBone);
        markNamedPart(leg.lowerBone);
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighArmor = makeMesh(`thigh_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S * B, L.upperLegLen * 0.78, 0.34 * S * B, 0.042 * S, 2, 2.55)), matArmor);
        thighArmor.position.set(sgn * 0.015 * S, -L.upperLegLen * 0.46, 0.02 * S);
        const thighBracket = makeMesh(`thigh_piston_bracket_${tag}`, makeRoundedBox(0.14 * S, 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.4), matTrim);
        thighBracket.position.set(0, -L.upperLegLen * 0.68, -0.15 * S * B);
        leg.upperAttachFrame.add(thighArmor, thighBracket);

        const kneeShield = makeMesh(`knee_shield_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * B, 0.22 * S, 0.16 * S, 0.035 * S, 2, 2.55)), matArmor);
        kneeShield.position.set(0, 0.02 * S, 0.16 * S * B);
        const shinGreave = makeMesh(`shin_greave_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S * B, L.lowerLegLen * 0.76, 0.32 * S * B, 0.042 * S, 2, 2.55)), matArmor);
        shinGreave.position.set(0, -L.lowerLegLen * 0.48, 0.02 * S);
        const calfVent = makeMesh(`calf_vent_${tag}`, makeRecessedPanel(0.18 * S * B, 0.22 * S, 0.10 * S, 0.024 * S, 0.04 * S, 0.008 * S, { upAxis: '-z' }), matTrim);
        calfVent.position.set(0, -L.lowerLegLen * 0.44, -0.15 * S * B);
        leg.lowerAttachFrame.add(kneeShield, shinGreave, calfVent);

        buildTelescopingPiston(
            `knee_piston_${tag}`,
            leg.upperAttachFrame, [0, -L.upperLegLen * 0.68, -0.16 * S * B],
            leg.lowerAttachFrame, [0, -L.lowerLegLen * 0.38, -0.16 * S * B],
            [L.rPistonCyl, L.rPistonRod],
            { cylinder: matFrame, rod: matChrome }
        );

        const footPivot = trunk.attachFootPivot(tag, leg.lowerBone, leg.endLocalPos);
        const footHost = footPivot ?? leg.lowerAttachFrame;
        const footGroup = makeGroup(`mech_foot_${tag}`);
        if (!footPivot) {
            footGroup.position.set(leg.endInAttachFrame[0], leg.endInAttachFrame[1], leg.endInAttachFrame[2]);
        }
        footHost.add(footGroup);

        const ankleCollar = makeMesh(`ankle_collar_${tag}`, makeRoundedBox(0.24 * S * B, 0.12 * S, 0.24 * S * B, 0.03 * S, 2, 2.4), matFrame);
        ankleCollar.position.set(0, -0.02 * S, 0);
        const footSole = makeMesh(`foot_rubber_sole_${tag}`, makeRoundedBox(0.36 * S * B, 0.07 * S, 0.46 * S, 0.02 * S, 2, 2.5), matRubber);
        footSole.position.set(0, -L.soleH + 0.035 * S, 0.05 * S);
        const footBridge = makeMesh(`foot_armor_bridge_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S * B, 0.09 * S, 0.30 * S, 0.024 * S, 2, 2.55)), matArmor);
        footBridge.position.set(0, -L.soleH + 0.095 * S, 0.02 * S);
        const toeL = makeMesh(`foot_toe_inner_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S * B, 0.09 * S, 0.22 * S, 0.022 * S, 2, 2.55)), matArmor);
        toeL.position.set(-0.09 * S * B, -L.soleH + 0.085 * S, 0.20 * S);
        const toeR = makeMesh(`foot_toe_outer_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S * B, 0.09 * S, 0.22 * S, 0.022 * S, 2, 2.55)), matArmor);
        toeR.position.set(0.09 * S * B, -L.soleH + 0.085 * S, 0.20 * S);
        const heelSpur = makeMesh(`foot_heel_spur_${tag}`, makeRoundedBox(0.22 * S * B, 0.08 * S, 0.16 * S, 0.02 * S, 2, 2.5), matTrim);
        heelSpur.position.set(0, -L.soleH + 0.075 * S, -0.18 * S);
        footGroup.add(ankleCollar, footSole, footBridge, toeL, toeR, heelSpur);
    }

    // ---- Standard & Role-Specific Sockets ----
    addSocket('head_top', headPivot, [0, headCenterY + L.headH * 0.56, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headH * 0.48, headRz: L.headH * 0.48, hairCrownExpand: 1.0 }
    });
    addSocket('back_mount', upperTorsoHost, [0, chestY + 0.02 * S, -L.chestD * 0.72], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth: L.B, pauldronsTier: 3, shoulderHalfW: L.shoulderX, chestDepth: L.chestD }
    });
    addSocket('shoulder_mount_r', pauldronPivots.r, [-0.10 * S * B, 0.34 * S, 0.04 * S], [0, 0, 0], {
        accepts: ['weapon_ranged', 'tool']
    });
    addSocket('thruster_fx_1', thrusterPivots.l, [0, -0.24 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', thrusterPivots.r, [0, -0.24 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    // ---- Analytical Colliders (3 Total) ----
    addAutoCollider(animGroup, { name: 'col_mech_body', type: 'capsule', layer: 'character' });
    addAutoCollider(chestChassis, { name: 'col_mech_chest', type: 'box', parentNode: upperTorsoHost, layer: 'vehicle' });
    addAutoCollider(backpackGroup, { name: 'col_mech_reactor', type: 'box', parentNode: upperTorsoHost, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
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