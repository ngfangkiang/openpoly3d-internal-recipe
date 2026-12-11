// Asset: vanguard_robot | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16B_combat_walker_mech (Bipedal Hero Robot · biped_humanoid)
// Features: Dual-layer hard-surface PBR, articulated cockpit hatch, pauldrons, telescoping knee pistons, twin thrusters & 512px unit decals

export const meta = {
    id: 'vanguard_robot',
    name: 'Vanguard Combat Robot',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'bipedal_robot', 'articulated_cockpit', 'thruster_pack'],
    sceneTags: ['robot', 'mech', 'biped', 'scifi', 'vanguard', 'mecha'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_ivory', options: ['vanguard_ivory', 'cobalt_striker', 'crimson_ace'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasShoulderCannon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0, min: 0, max: 1, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Hero',
            values: { colorway: 'vanguard_ivory', accentColor: '', armorBulk: 1.0, hasShoulderCannon: true, openAmount: 0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Recon Unit',
            values: { colorway: 'cobalt_striker', accentColor: '', armorBulk: 0.85, hasShoulderCannon: false, openAmount: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Siege',
            values: { colorway: 'crimson_ace', accentColor: '', armorBulk: 1.18, hasShoulderCannon: true, openAmount: 0.1, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Launch',
            values: { colorway: 'cobalt_striker', accentColor: '#00E5FF', armorBulk: 1.05, hasShoulderCannon: true, openAmount: 0.75, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Agile Striker',
            values: { colorway: 'vanguard_ivory', accentColor: '#FF9E2C', armorBulk: 0.9, hasShoulderCannon: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mech_repair_gantry', 'scifi_energy_cell', 'plasma_rifle_heavy', 'cyber_command_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        setAppliedOptions, makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, finalizeAsset,
        buildHumanoidRigTrunk, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand,
        makeHelmetShell, makeHelmetVisor, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal
    } = K;

    const colorway = pick(options.colorway, ['vanguard_ivory', 'cobalt_striker', 'crimson_ace'], 'vanguard_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorBulk = clamp(options.armorBulk, 0.85, 1.18, 1.0);
    const hasShoulderCannon = options.hasShoulderCannon !== undefined ? Boolean(options.hasShoulderCannon) : true;
    const openAmount = clamp(options.openAmount, 0, 1, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armorBulk, hasShoulderCannon, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_ivory: { armor: '#E6ECF2', trim: '#2F6FD6', frame: '#323842', chrome: '#D4A24C', visor: '#1A3B5C', glow: '#00E5FF', unit: 'VG-01' },
        cobalt_striker: { armor: '#2D5BA8', trim: '#D6E0EB', frame: '#292F38', chrome: '#B8C4D0', visor: '#14293D', glow: '#FF9E2C', unit: 'CS-07' },
        crimson_ace: { armor: '#B8333D', trim: '#2A2F38', frame: '#242830', chrome: '#D4A24C', visor: '#24182E', glow: '#FF3B6B', unit: 'CA-09' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const soleH = 0.14 * S;
    const lowerLegLen = 0.44 * S;
    const upperLegLen = 0.42 * S;
    const hipY = soleH + upperLegLen + lowerLegLen;
    const torsoH = 0.50 * S;
    const chestLocalY = 0.24 * S;
    const neckLocalY = torsoH + 0.02 * S;

    const L = strictLayout({
        S,
        armorBulk,
        soleH,
        upperLegLen,
        lowerLegLen,
        legLength: upperLegLen + lowerLegLen,
        hipY,
        hipOffsetX: 0.19 * S,
        torsoLocalY: 0.14 * S,
        torsoH,
        chestLocalY,
        neckLocalY,
        chestToNeckY: neckLocalY - chestLocalY,
        torsoW: 0.52 * S * armorBulk,
        torsoD: 0.36 * S * armorBulk,
        headH: 0.50 * S,
        shoulderLocalY: 0.41 * S,
        shoulderHalfW: (0.35 + 0.04 * (armorBulk - 1)) * S,
        upperArmLen: 0.34 * S,
        lowerArmLen: 0.32 * S,
        rHip: 0.088 * S * armorBulk,
        rKnee: 0.072 * S * armorBulk,
        rAnkle: 0.056 * S,
        rShoulder: 0.068 * S * armorBulk,
        rElbow: 0.056 * S,
        rWrist: 0.046 * S,
        rThruster: 0.075 * S
    });

    const matArmor = makeMat('mat_robot_armor', 'primary_surface', {
        color: pal.armor,
        roughness: clamp(roleProfile.roughnessLadder.armorOrPaint, 0.22, 0.28, 0.24),
        metalness: 0.28,
        hdrMetalness: 0.42,
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_robot_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.32,
        metalness: 0.22,
        hdrMetalness: 0.36,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_robot_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.46,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_robot_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_robot_rubber', 'secondary_trim', {
        color: '#282D35',
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matVisor = makeMat('mat_robot_visor', 'glass_clear', {
        color: pal.visor,
        roughness: 0.10,
        metalness: 0.32,
        transparent: true,
        opacity: 0.82,
        depthWrite: false
    });
    const matGlow = makeMat('mat_robot_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matUnitDecal = makeCanvasDecal('mat_robot_unit_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.16);
        ctx.lineTo(w * 0.92, h * 0.16);
        ctx.lineTo(w * 0.84, h * 0.34);
        ctx.lineTo(w * 0.16, h * 0.34);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1C222B';
        ctx.fillRect(w * 0.14, h * 0.42, w * 0.72, h * 0.40);
        ctx.strokeStyle = pal.chrome;
        ctx.lineWidth = Math.max(4, w * 0.018);
        ctx.strokeRect(w * 0.14, h * 0.42, w * 0.72, h * 0.40);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = `bold ${Math.round(h * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.unit, w * 0.5, h * 0.63, w * 0.62);
    }, { size: 512, roughness: 0.34, metalness: 0.12 });

    const matHudDecal = makeCanvasDecal('mat_robot_hud_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0B1622';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.46, h * 0.22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.fillRect(w * 0.12, h * 0.76, w * 0.28, h * 0.08);
        ctx.fillRect(w * 0.60, h * 0.76, w * 0.28, h * 0.08);
        ctx.font = `bold ${Math.round(h * 0.11)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SYS ONLINE', w * 0.5, h * 0.46, w * 0.40);
    }, {
        size: 512,
        transparent: false,
        roughness: 0.16,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.3 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.3,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_robot_armor) matByName.mat_robot_armor.color.set(p.armor);
        if (matByName.mat_robot_trim) matByName.mat_robot_trim.color.set(p.trim);
        if (matByName.mat_robot_chrome) matByName.mat_robot_chrome.color.set(p.chrome);
        if (matByName.mat_robot_visor) matByName.mat_robot_visor.color.set(p.visor);
        if (matByName.mat_robot_glow) {
            matByName.mat_robot_glow.color.set(g);
            setDayEmissive(matByName.mat_robot_glow, g, 0.35);
            setNightEmissive(matByName.mat_robot_glow, g, 1.55);
        }
        if (matByName.mat_robot_hud_decal) {
            setDayEmissive(matByName.mat_robot_hud_decal, g, 0.45);
            setNightEmissive(matByName.mat_robot_hud_decal, g, 1.3);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // ---- Pelvis & Waist ----
    const pelvisCore = markNamedPart(makeMesh('pelvis_core', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S * armorBulk, 0.18 * S, 0.28 * S * armorBulk, 0.036 * S, 2, 2.55)), matFrame));
    pelvisCore.position.set(0, 0.03 * S, 0);
    const codpiece = makeMesh('pelvis_codpiece', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S * armorBulk, 0.22 * S, 0.18 * S, 0.03 * S, { segments: 2, smoothness: 2.5, taper: 1.18 })), matArmor);
    codpiece.position.set(0, 0.01 * S, 0.10 * S * armorBulk);
    const rearBumper = makeMesh('pelvis_rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S * armorBulk, 0.16 * S, 0.12 * S, 0.025 * S, 2, 2.5)), matArmor);
    rearBumper.position.set(0, 0.02 * S, -0.14 * S * armorBulk);
    trunk.hipsPivot.add(pelvisCore, codpiece, rearBumper);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skirt = makeMesh(`hip_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.20 * S, 0.24 * S * armorBulk, 0.02 * S, 2, 2.5)), matArmor);
        skirt.position.set(sgn * (0.24 * S * armorBulk), 0.0 * S, 0);
        skirt.rotation.z = sgn * 0.18;
        const hipDrumGeo = makeLatheProfile([[0, -0.05 * S], [0.078 * S, -0.05 * S], [0.078 * S, 0.05 * S], [0, 0.05 * S]], 12);
        hipDrumGeo.rotateZ(Math.PI * 0.5);
        const hipDrum = makeMesh(`hip_drum_${tag}_${idx}`, hipDrumGeo, matFrame);
        hipDrum.position.set(sgn * L.hipOffsetX, 0, 0);
        trunk.hipsPivot.add(skirt, hipDrum);
        hipDrumGeo.dispose();
    }

    const waistSpine = makeMesh('waist_spine', makeRoundedBox(0.24 * S, 0.20 * S, 0.20 * S, 0.03 * S, 2, 2.4), matFrame);
    waistSpine.position.set(0, 0.07 * S, 0);
    trunk.lowerTorsoHost.add(waistSpine);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`waist_piston_${tag}`, [sgn * 0.12 * S, -0.04 * S, 0.06 * S], [sgn * 0.14 * S, 0.18 * S, 0.04 * S], [0.024 * S, 0.018 * S], matChrome, { parent: trunk.lowerTorsoHost });
    }

    // ---- Upper Torso, Chest Armor & Articulated Cockpit Hatch ----
    const chestCenterY = trunk.toUpperTorsoY(L.torsoH * 0.52);
    const chestInner = markNamedPart(makeMesh('torso_inner_frame', makeRoundedBox(L.torsoW * 0.88, L.torsoH * 0.84, L.torsoD * 0.82, 0.04 * S, 2, 2.5), matFrame));
    chestInner.position.set(0, chestCenterY, -0.02 * S);
    const chestArmor = markNamedPart(makeMesh('torso_armor_carapace', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH * 0.78, L.torsoD * 0.86, 0.045 * S, { segments: 2, smoothness: 2.55, taper: 1.12 })), matArmor));
    chestArmor.position.set(0, chestCenterY + 0.02 * S, -0.03 * S);
    const collarRing = makeMesh('torso_collar_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S * armorBulk, 0.09 * S, 0.26 * S, 0.025 * S, 2, 2.5)), matTrim);
    collarRing.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.02 * S), 0.01 * S);

    const neckGeo = makeLatheProfile([[0, 0], [0.088 * S, 0], [0.078 * S, 0.14 * S], [0, 0.14 * S]], 12);
    const neckCol = makeMesh('neck_column', neckGeo, matFrame);
    neckCol.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.04 * S), 0);
    neckGeo.dispose();

    const sideRibL = makeMesh('torso_vent_l', makeRecessedPanel(0.08 * S, 0.18 * S, 0.20 * S, 0.02 * S, 0.035 * S, 0.008 * S, { upAxis: '+x' }), matTrim);
    sideRibL.position.set(L.torsoW * 0.50, chestCenterY, -0.02 * S);
    const sideRibR = makeMesh('torso_vent_r', makeRecessedPanel(0.08 * S, 0.18 * S, 0.20 * S, 0.02 * S, 0.035 * S, 0.008 * S, { upAxis: '-x' }), matTrim);
    sideRibR.position.set(-L.torsoW * 0.50, chestCenterY, -0.02 * S);
    trunk.upperTorsoHost.add(chestInner, chestArmor, collarRing, neckCol, sideRibL, sideRibR);

    // Recessed Cockpit Bay + Pilot Seat + Forward HUD Console
    const cockpitBay = makeMesh('cockpit_bay', makeRecessedPanel(0.30 * S * armorBulk, 0.28 * S, 0.14 * S, 0.03 * S, 0.09 * S, 0.012 * S), matFrame);
    cockpitBay.position.set(0, chestCenterY, L.torsoD * 0.36);
    const pilotSeat = makeMesh('cockpit_pilot_seat', makeRoundedBox(0.14 * S, 0.16 * S, 0.08 * S, 0.02 * S, 2, 2.4), matRubber);
    pilotSeat.position.set(0, chestCenterY - 0.03 * S, L.torsoD * 0.32);
    const hudConsole = makeMesh('cockpit_hud_console', makeRoundedBox(0.18 * S, 0.09 * S, 0.03 * S, 0.01 * S, 1, 2.4), matFrame);
    hudConsole.position.set(0, chestCenterY + 0.05 * S, L.torsoD * 0.44);
    hudConsole.rotation.x = -0.25;
    trunk.upperTorsoHost.add(cockpitBay, pilotSeat, hudConsole);
    mountSurfaceDecal('cockpit_hud_screen', hudConsole, matHudDecal, [0.15 * S, 0.068 * S], { face: '-z', surfaceOffset: 0.004, parent: hudConsole });

    const cockpitPivot = markNamedPart(mountPivotAtLocal('cockpit_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.80), L.torsoD * 0.46], {
        role: 'cockpit_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 0] }, defaultOpenRatio: openAmount
    }));
    const cockpitOffset = makeOffsetGroup(cockpitPivot, 'cockpit_hatch_offset', { rot: [-openAmount * 0.92, 0, 0] });
    const hatchPlate = markNamedPart(makeMesh('cockpit_hatch_armor', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S * armorBulk, 0.30 * S, 0.08 * S, 0.028 * S, 2, 2.55)), matArmor));
    hatchPlate.position.set(0, -0.15 * S, 0.03 * S);
    const hatchTrim = makeMesh('cockpit_hatch_trim', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S * armorBulk, 0.08 * S, 0.04 * S, 0.014 * S, 2, 2.5)), matTrim);
    hatchTrim.position.set(0, -0.05 * S, 0.068 * S);
    const chestReactor = makeMesh('chest_reactor_core', makeRoundedBox(0.14 * S, 0.05 * S, 0.03 * S, 0.012 * S, 2, 2.4), matGlow, false);
    chestReactor.position.set(0, -0.15 * S, 0.072 * S);
    cockpitOffset.add(hatchPlate, hatchTrim, chestReactor);
    mountSurfaceDecal('chest_unit_badge', hatchPlate, matUnitDecal, [0.14 * S, 0.10 * S], { face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.08 * S], parent: hatchPlate });

    // ---- Head (Conformed Combat Helmet + Conformal Visor + Chin Guard + Hero Asymmetry) ----
    const headCenterY = L.headH * 0.46;
    const headCore = makeMesh('head_inner_core', makeRoundedBox(L.headH * 0.68, L.headH * 0.72, L.headH * 0.68, 0.08 * S, 2, 2.5), matFrame);
    headCore.position.set(0, headCenterY, 0);

    const helmCfg = {
        style: 'combat_helm',
        expand: 0.032 * S,
        crownExpand: 0.045 * S,
        sideExpand: 0.028 * S,
        backExpand: 0.036 * S,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 32,
        faceBotElevDeg: -22,
        chinGuard: false,
        browPeak: 0.032 * S,
        browOverhang: 0.024 * S
    };
    const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg));
    const headHelmet = markNamedPart(makeMesh('head_armor_shell', helmGeo, matArmor));
    headHelmet.position.set(0, headCenterY, 0);

    const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored', domeBulge: 0.018 * S });
    const headVisor = markNamedPart(makeMesh('head_tactical_visor', visorGeo, matVisor, false));
    headVisor.position.set(0, headCenterY, 0);

    const chinPlate = makeMesh('head_chin_guard', bakeConvexEdgeHighlight(makeRoundedBox(L.headH * 0.36, L.headH * 0.22, L.headH * 0.26, 0.024 * S, 2, 2.5)), matTrim);
    chinPlate.position.set(0, headCenterY - L.headH * 0.30, L.headH * 0.32);

    const vFinL = makeMesh('head_vfin_l', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.045 * S, 0.03 * S, 0.008 * S, 1, 2.5)), matChrome);
    vFinL.position.set(0.095 * S, headCenterY + L.headH * 0.34, L.headH * 0.44);
    vFinL.rotation.set(0, -0.22, 0.42);
    const vFinR = makeMesh('head_vfin_r', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.045 * S, 0.03 * S, 0.008 * S, 1, 2.5)), matChrome);
    vFinR.position.set(-0.095 * S, headCenterY + L.headH * 0.34, L.headH * 0.44);
    vFinR.rotation.set(0, 0.22, -0.42);
    const crestCap = makeMesh('head_crest_gem', makeRoundedBox(0.065 * S, 0.075 * S, 0.06 * S, 0.014 * S, 2, 2.4), matGlow, false);
    crestCap.position.set(0, headCenterY + L.headH * 0.28, L.headH * 0.44);

    // Asymmetric right-side comms antenna (hero asymmetry)
    const commsAnt = makeMesh('head_comms_antenna', makeRoundedBox(0.024 * S, 0.26 * S, 0.024 * S, 0.006 * S, 1, 2.5), matFrame);
    commsAnt.position.set(-L.headH * 0.50, headCenterY + L.headH * 0.22, -0.04 * S);
    commsAnt.rotation.z = 0.14;

    trunk.headPivot.add(headCore, headHelmet, headVisor, chinPlate, vFinL, vFinR, crestCap, commsAnt);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const optic = makeMesh(`head_optic_${tag}`, makeRoundedBox(0.065 * S, 0.032 * S, 0.024 * S, 0.008 * S, 1, 2.4), matGlow, false);
        optic.position.set(sgn * 0.072 * S, headCenterY + 0.02 * S, L.headH * 0.36);
        const earPod = makeMesh(`head_ear_pod_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.15 * S, 0.16 * S, 0.022 * S, 2, 2.5)), matTrim);
        earPod.position.set(sgn * L.headH * 0.46, headCenterY - 0.02 * S, -0.01 * S);
        trunk.headPivot.add(optic, earPod);
    }

    // ---- Articulated Pauldrons (strictly under upperTorsoHost, clear of head_pivot) ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pauldronPivot = markNamedPart(mountPivotAtLocal(
            `pauldron_${tag}_pivot`,
            trunk.upperTorsoHost,
            [sgn * (L.shoulderHalfW - 0.01 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.05 * S), 0],
            { role: 'shoulder_pauldron', order: 'XYZ', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-8, 38] : [-38, 8] } }
        ));
        const pMain = makeMesh(`pauldron_main_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * armorBulk, 0.22 * S, 0.30 * S * armorBulk, 0.04 * S, 2, 2.55)), matArmor);
        pMain.position.set(sgn * (0.11 * S * armorBulk), 0.04 * S, 0);
        pMain.rotation.z = -sgn * 0.16;
        const pTrim = makeMesh(`pauldron_trim_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S * armorBulk, 0.06 * S, 0.32 * S * armorBulk, 0.016 * S, 2, 2.5)), matTrim);
        pTrim.position.set(sgn * (0.13 * S * armorBulk), 0.14 * S, 0);
        pTrim.rotation.z = -sgn * 0.16;
        const pVent = makeMesh(`pauldron_vent_${tag}`, makeRecessedPanel(0.06 * S, 0.10 * S, 0.16 * S, 0.016 * S, 0.028 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matFrame);
        pVent.position.set(sgn * (0.22 * S * armorBulk), 0.02 * S, 0);
        pauldronPivot.add(pMain, pTrim, pVent);
        if (sgn > 0) {
            mountSurfaceDecal('pauldron_unit_decal', pMain, matUnitDecal, [0.14 * S, 0.10 * S], { face: '+z', surfaceOffset: 0.0045, parent: pMain });
        }
    }

    // ---- Structure Knob: Asymmetric Right Shoulder Cannon (or Compact Sensor Fin) ----
    const mountPylonPos = [-L.shoulderHalfW * 0.72, trunk.toUpperTorsoY(L.torsoH + 0.02 * S), -L.torsoD * 0.42];
    if (hasShoulderCannon) {
        const pylon = makeMesh('cannon_pylon', bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.20 * S, 0.12 * S, 0.02 * S, 2, 2.5)), matFrame);
        pylon.position.set(mountPylonPos[0], mountPylonPos[1] + 0.06 * S, mountPylonPos[2]);
        trunk.upperTorsoHost.add(pylon);

        const cannonPitch = markNamedPart(mountPivotAtLocal('cannon_pitch_pivot', trunk.upperTorsoHost, [mountPylonPos[0] - 0.06 * S, mountPylonPos[1] + 0.16 * S, mountPylonPos[2] + 0.04 * S], {
            role: 'shoulder_weapon_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 18] }
        }));
        const receiver = makeMesh('cannon_receiver', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.15 * S, 0.40 * S, 0.028 * S, 2, 2.55)), matArmor);
        receiver.position.set(0, 0, 0.06 * S);
        const ammoDrumGeo = makeLatheProfile([[0, -0.06 * S], [0.075 * S, -0.06 * S], [0.075 * S, 0.06 * S], [0, 0.06 * S]], 12);
        ammoDrumGeo.rotateZ(Math.PI * 0.5);
        const ammoDrum = makeMesh('cannon_ammo_drum', ammoDrumGeo, matTrim);
        ammoDrum.position.set(-0.09 * S, -0.02 * S, -0.04 * S);
        ammoDrumGeo.dispose();
        const barrelGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.034 * S, 0.42 * S], [0.048 * S, 0.44 * S], [0.048 * S, 0.50 * S], [0, 0.50 * S]], 12);
        barrelGeo.rotateX(Math.PI * 0.5);
        const barrel = makeMesh('cannon_barrel', barrelGeo, matFrame);
        barrel.position.set(0, 0.01 * S, 0.24 * S);
        barrelGeo.dispose();
        const railGlow = makeMesh('cannon_rail_glow', makeRoundedBox(0.024 * S, 0.026 * S, 0.34 * S, 0.006 * S, 1, 2.4), matGlow, false);
        railGlow.position.set(0, 0.078 * S, 0.14 * S);
        const cannonOptic = makeMesh('cannon_optic', makeRoundedBox(0.055 * S, 0.055 * S, 0.07 * S, 0.012 * S, 2, 2.4), matVisor, false);
        cannonOptic.position.set(0.065 * S, 0.06 * S, 0.20 * S);
        cannonPitch.add(receiver, ammoDrum, barrel, railGlow, cannonOptic);
    } else {
        const sensorBase = makeMesh('recon_sensor_base', bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.10 * S, 0.10 * S, 0.018 * S, 2, 2.5)), matFrame);
        sensorBase.position.set(mountPylonPos[0], mountPylonPos[1] + 0.03 * S, mountPylonPos[2]);
        const sensorFin = makeMesh('recon_sensor_fin', bakeConvexEdgeHighlight(makeRoundedBox(0.04 * S, 0.24 * S, 0.14 * S, 0.01 * S, 2, 2.5)), matTrim);
        sensorFin.position.set(mountPylonPos[0], mountPylonPos[1] + 0.16 * S, mountPylonPos[2] - 0.03 * S);
        sensorFin.rotation.x = -0.24;
        trunk.upperTorsoHost.add(sensorBase, sensorFin);
    }

    // ---- Backpack, Central Energy Core & Articulated Twin Thrusters (Back-3/4 Polish) ----
    const backpackGroup = makeGroup('backpack_assembly');
    backpackGroup.position.set(0, chestCenterY + 0.02 * S, -L.torsoD * 0.56);
    trunk.upperTorsoHost.add(backpackGroup);

    const bpHousing = markNamedPart(makeMesh('backpack_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S * armorBulk, 0.38 * S, 0.22 * S, 0.04 * S, 2, 2.55)), matArmor));
    const bpGrille = makeMesh('backpack_rear_grille', makeRecessedPanel(0.24 * S, 0.14 * S, 0.06 * S, 0.022 * S, 0.032 * S, 0.008 * S, { upAxis: '-z' }), matFrame);
    bpGrille.position.set(0, 0.09 * S, -0.10 * S);
    const coreCage = makeMesh('backpack_core_cage', makeRecessedPanel(0.16 * S, 0.16 * S, 0.07 * S, 0.024 * S, 0.04 * S, 0.008 * S, { upAxis: '-z' }), matTrim);
    coreCage.position.set(0, -0.08 * S, -0.10 * S);
    backpackGroup.add(bpHousing, bpGrille, coreCage);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', backpackGroup, [0, -0.08 * S, -0.11 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 24, spinAxis: 'z' }
    }));
    const coreCrystal = makeMesh('reactor_core_crystal', makeRoundedBox(0.085 * S, 0.085 * S, 0.06 * S, 0.024 * S, 2, 2.4), matGlow, false);
    corePivot.add(coreCrystal);

    const thrusterOffsets = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fin = makeMesh(`backpack_fin_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.28 * S, 0.16 * S, 0.012 * S, 2, 2.5)), matTrim);
        fin.position.set(sgn * (0.16 * S * armorBulk), 0.22 * S, -0.06 * S);
        fin.rotation.set(-0.30, 0, -sgn * 0.16);
        backpackGroup.add(fin);

        const tPivot = markNamedPart(mountPivotAtLocal(`thruster_${tag}_pivot`, backpackGroup, [sgn * (0.17 * S * armorBulk), -0.14 * S, -0.04 * S], {
            role: 'thruster_gimbal', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-18, 18] }
        }));
        const tOffset = makeOffsetGroup(tPivot, `thruster_${tag}_offset`, { rot: [0.22 + openAmount * 0.35, 0, -sgn * 0.08] });
        thrusterOffsets[tag] = tOffset;

        const bellGeo = makeLatheProfile([
            [0, 0], [L.rThruster * 0.65, 0], [L.rThruster, -0.12 * S],
            [L.rThruster * 0.84, -0.13 * S], [L.rThruster * 0.55, -0.03 * S], [0, -0.03 * S]
        ], 14);
        const bell = makeMesh(`thruster_bell_${tag}`, bellGeo, matFrame);
        bellGeo.dispose();
        const exhaustGeo = makeLatheProfile([[0, -0.03 * S], [L.rThruster * 0.56, -0.03 * S], [L.rThruster * 0.72, -0.11 * S], [0, -0.11 * S]], 12);
        const exhaust = makeMesh(`thruster_glow_${tag}`, exhaustGeo, matGlow, false);
        exhaustGeo.dispose();
        tOffset.add(bell, exhaust);
    }

    // ---- Skinned Arms + Rigid Armor Cuffs + Mechanical Mitten Hands ----
    const armRefs = {};
    const mittenRefs = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = makeSkinnedLimb(`arm_${tag}`, matFrame, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: L.rShoulder,
            rJoint: L.rElbow,
            rEnd: L.rWrist,
            radialSeg: 12,
            rings: 10,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 14,
            lowerBendXDeg: 14,
            upperBoneName: `arm_${tag}_pivot`,
            lowerBoneName: `forearm_${tag}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);
        armRefs[tag] = arm;

        const bicepCuff = makeMesh(`bicep_armor_${tag}`, bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.84, clearance: 0.015 * S, flareTop: 0.008 * S, flareBot: 0.006 * S, radialSeg: 12
        })), matArmor);
        arm.upperAttachFrame.add(bicepCuff);

        const elbowDrumGeo = makeLatheProfile([[0, -0.045 * S], [L.rElbow * 1.15, -0.045 * S], [L.rElbow * 1.15, 0.045 * S], [0, 0.045 * S]], 12);
        elbowDrumGeo.rotateZ(Math.PI * 0.5);
        const elbowDrum = makeMesh(`elbow_drum_${tag}`, elbowDrumGeo, matFrame);
        elbowDrumGeo.dispose();
        const forearmCuff = makeMesh(`forearm_armor_${tag}`, bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.86, clearance: 0.016 * S, flareTop: 0.010 * S, flareBot: 0.008 * S, radialSeg: 12
        })), matArmor);
        const wristGuard = makeMesh(`wrist_guard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, L.lowerArmLen * 0.62, 0.11 * S, 0.015 * S, 2, 2.5)), matTrim);
        wristGuard.position.set(sgn * (L.rElbow + 0.022 * S), -L.lowerArmLen * 0.48, 0);
        arm.lowerAttachFrame.add(elbowDrum, forearmCuff, wristGuard);

        const handPivot = trunk.attachHandPivot(tag, arm.lowerBone, arm.endLocalPos);
        mittenRefs[tag] = buildVinylMittenHand(tag, handPivot ?? arm.lowerAttachFrame, matFrame, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S
        });
    }

    // ---- Skinned Legs + Telescoping Knee Pistons + Dual-Toe Stabilizer Feet ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const leg = makeSkinnedLimb(`leg_${tag}`, matFrame, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: L.rHip,
            rJoint: L.rKnee,
            rEnd: L.rAnkle,
            radialSeg: 12,
            rings: 10,
            origin: [sgn * L.hipOffsetX, 0, 0],
            restAngleZDeg: 0,
            lowerBendXDeg: 0,
            isLeg: true,
            upperBoneName: `leg_${tag}_pivot`,
            lowerBoneName: `shin_${tag}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighCuff = makeMesh(`thigh_armor_${tag}`, bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.12, yEndFrac: 0.86, clearance: 0.018 * S, flareTop: 0.012 * S, flareBot: 0.008 * S, radialSeg: 12
        })), matArmor);
        const thighPanel = makeMesh(`thigh_side_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, L.upperLegLen * 0.56, 0.14 * S, 0.014 * S, 2, 2.5)), matTrim);
        thighPanel.position.set(sgn * (L.rHip + 0.02 * S), -L.upperLegLen * 0.46, 0);
        leg.upperAttachFrame.add(thighCuff, thighPanel);

        const kneeDrumGeo = makeLatheProfile([[0, -0.055 * S], [L.rKnee * 1.12, -0.055 * S], [L.rKnee * 1.12, 0.055 * S], [0, 0.055 * S]], 12);
        kneeDrumGeo.rotateZ(Math.PI * 0.5);
        const kneeDrum = makeMesh(`knee_drum_${tag}`, kneeDrumGeo, matFrame);
        kneeDrumGeo.dispose();
        const kneeCap = makeMesh(`knee_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S * armorBulk, 0.15 * S, 0.09 * S, 0.025 * S, 2, 2.55)), matTrim);
        kneeCap.position.set(0, 0.01 * S, L.rKnee + 0.032 * S);

        const shinCuff = makeMesh(`shin_armor_${tag}`, bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.86, clearance: 0.018 * S, flareTop: 0.010 * S, flareBot: 0.016 * S, radialSeg: 12
        })), matArmor);
        const shinGuard = makeMesh(`shin_front_guard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S * armorBulk, L.lowerLegLen * 0.62, 0.07 * S, 0.02 * S, 2, 2.5)), matArmor);
        shinGuard.position.set(0, -L.lowerLegLen * 0.48, L.rKnee + 0.024 * S);
        const calfVent = makeMesh(`calf_vent_${tag}`, makeRecessedPanel(0.10 * S, 0.14 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.008 * S, { upAxis: '-z' }), matFrame);
        calfVent.position.set(0, -L.lowerLegLen * 0.36, -(L.rKnee + 0.018 * S));
        leg.lowerAttachFrame.add(kneeDrum, kneeCap, shinCuff, shinGuard, calfVent);

        // Hydraulic knee piston (look_at_pair, auto-baked into Walk clip)
        buildTelescopingPiston(
            `knee_piston_${tag}`,
            leg.upperAttachFrame,
            [0, -L.upperLegLen * 0.56, -(L.rKnee + 0.028 * S)],
            leg.lowerAttachFrame,
            [0, -L.lowerLegLen * 0.46, -(L.rKnee + 0.024 * S)],
            [0.026 * S, 0.016 * S],
            { cylinder: matFrame, rod: matChrome }
        );

        // Wide Dual-Toe Stabilizer Foot flush at y = 0
        const footPivot = trunk.attachFootPivot(tag, leg.lowerBone, leg.endLocalPos);
        const footHost = makeGroup(`foot_assembly_${tag}`);
        if (footPivot) {
            footPivot.add(footHost);
        } else {
            footHost.position.set(leg.endInAttachFrame[0], leg.endInAttachFrame[1], leg.endInAttachFrame[2]);
            leg.lowerAttachFrame.add(footHost);
        }

        const ankleCollar = makeMesh(`ankle_collar_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.07 * S, 0.16 * S, 0.02 * S, 2, 2.5)), matTrim);
        ankleCollar.position.set(0, -0.01 * S, 0);
        const footChassis = makeMesh(`foot_chassis_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S * armorBulk, 0.08 * S, 0.24 * S, 0.024 * S, 2, 2.55)), matArmor);
        footChassis.position.set(0, -0.065 * S, 0.02 * S);
        const footSole = makeMesh(`foot_sole_${tag}`, makeRoundedBox(0.21 * S * armorBulk, 0.045 * S, 0.28 * S, 0.012 * S, 2, 2.4), matRubber);
        footSole.position.set(0, -L.soleH + 0.0225 * S, 0.03 * S);
        const toeL = makeMesh(`foot_toe_in_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.068 * S, 0.14 * S, 0.018 * S, 2, 2.5)), matArmor);
        toeL.position.set(0.056 * S, -L.soleH + 0.036 * S, 0.15 * S);
        const toeR = makeMesh(`foot_toe_out_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.068 * S, 0.14 * S, 0.018 * S, 2, 2.5)), matArmor);
        toeR.position.set(-0.056 * S, -L.soleH + 0.036 * S, 0.15 * S);
        const heelSpur = makeMesh(`foot_heel_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.064 * S, 0.11 * S, 0.016 * S, 2, 2.5)), matFrame);
        heelSpur.position.set(0, -L.soleH + 0.034 * S, -0.11 * S);
        footHost.add(ankleCollar, footChassis, footSole, toeL, toeR, heelSpur);
    }

    // ---- Strongly-Bound Sockets ----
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
        envelope: { headH: L.headH, headRx: L.headH * 0.46, headRz: L.headH * 0.46, hairCrownExpand: 0.045 * S }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, chestCenterY + 0.02 * S, -L.torsoD * 0.68], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth: armorBulk, pauldronsTier: 3, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [mountPylonPos[0] - 0.06 * S, mountPylonPos[1] + 0.16 * S, mountPylonPos[2] + 0.14 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('thruster_fx_1', thrusterOffsets.l, [0, -0.13 * S, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', thrusterOffsets.r, [0, -0.13 * S, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });

    // ---- Analytical Physics Colliders ----
    addAutoCollider([trunk.hipsPivot, trunk.torsoPivot, trunk.headPivot], {
        name: 'col_robot_body', type: 'capsule', parentNode: trunk.hipsPivot, layer: 'character'
    });
    addAutoCollider(backpackGroup, {
        name: 'col_robot_backpack', type: 'box', parentNode: trunk.upperTorsoHost, layer: 'character'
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
        rigMetrics: {
            legLength: Number(L.legLength.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}