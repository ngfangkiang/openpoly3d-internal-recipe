// Asset: light_mech | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Bipedal Light Recon Mech (16B_combat_walker_mech · biped_humanoid · lite_11 / standard_15)
// Features openable chest cockpit hatch, telescoping knee/ankle pistons, articulated pauldrons & jump thrusters.

export const meta = {
    id: 'light_mech',
    name: 'Light Recon Mech',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'articulated_biped', 'openable_cockpit', 'jump_thrusters'],
    sceneTags: ['mech', 'light_mech', 'recon', 'biped', 'scifi', 'mecha'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'recon_olive', options: ['recon_olive', 'arctic_ghost', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasShoulderPod: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Recon Unit 07', values: { colorway: 'recon_olive', accentColor: '', armorBulk: 1.0, hasShoulderPod: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Scout', values: { colorway: 'recon_olive', accentColor: '', armorBulk: 0.85, hasShoulderPod: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Recon', values: { colorway: 'hazard_amber', accentColor: '', armorBulk: 1.18, hasShoulderPod: true, openAmount: 0.3, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Deployment', values: { colorway: 'arctic_ghost', accentColor: '#00E5FF', armorBulk: 0.95, hasShoulderPod: true, openAmount: 0.7, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Striker', values: { colorway: 'arctic_ghost', accentColor: '#FF9E2C', armorBulk: 1.05, hasShoulderPod: false, openAmount: 0.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_assault_mech', 'mech_maintenance_bay', 'recon_drone_scout', 'plasma_autocannon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, makeBonePivot, mountPivotAtLocal,
        buildHumanoidRigTrunk, buildTelescopingPiston, inferHeroMechVehicleRoleProfile,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeHelmetShell, makeHelmetVisor, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['recon_olive', 'arctic_ghost', 'hazard_amber'], 'recon_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorBulk = clamp(options.armorBulk, 0.85, 1.18, 1.0);
    const hasShoulderPod = options.hasShoulderPod !== undefined ? Boolean(options.hasShoulderPod) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armorBulk, hasShoulderPod, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        recon_olive: { armor: '#5A704C', secondary: '#C9B88A', frame: '#323842', chrome: '#B8C4D0', rubber: '#262A30', glow: '#FF9E2C' },
        arctic_ghost: { armor: '#DCE4EC', secondary: '#4A647D', frame: '#2E343E', chrome: '#C8D4E0', rubber: '#252930', glow: '#00E5FF' },
        hazard_amber: { armor: '#D68B2C', secondary: '#3A414A', frame: '#292E36', chrome: '#D4A24C', rubber: '#23262C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.recon_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const upperLegLen = 0.58 * S;
    const lowerLegLen = 0.60 * S;
    const soleH = 0.13 * S;
    const torsoH = 0.54 * S;
    const chestLocalY = 0.25 * S;
    const neckLocalY = torsoH + 0.02 * S;

    const L = strictLayout({
        S, armorBulk,
        soleH, upperLegLen, lowerLegLen,
        legLength: upperLegLen + lowerLegLen,
        hipY: soleH + upperLegLen + lowerLegLen,
        hipX: 0.23 * S * (0.94 + 0.06 * armorBulk),
        legOriginY: -0.04 * S,
        pelvisW: 0.46 * S * armorBulk,
        pelvisH: 0.18 * S,
        pelvisD: 0.36 * S * armorBulk,
        torsoLocalY: 0.12 * S,
        chestLocalY,
        torsoH,
        neckLocalY,
        chestToNeckY: neckLocalY - chestLocalY,
        torsoW: 0.64 * S * armorBulk,
        torsoD: 0.50 * S * armorBulk,
        shoulderX: 0.43 * S * armorBulk,
        shoulderLocalY: torsoH - 0.11 * S,
        upperArmLen: 0.42 * S,
        lowerArmLen: 0.42 * S,
        headH: 0.60 * S,
        packW: 0.48 * S * armorBulk,
        packH: 0.40 * S,
        packD: 0.24 * S
    });

    const matArmor = makeMat('mat_mech_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.24, metalness: 0.24, hdrMetalness: 0.44,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSecondary = makeMat('mat_mech_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.34, metalness: 0.18, hdrMetalness: 0.34,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_mech_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'metal'
    });
    const matChrome = makeMat('mat_mech_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_mech_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matVisor = makeMat('mat_mech_visor', 'glass_clear', {
        color: glowHex, roughness: 0.10, metalness: 0.32,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matGlow = makeMat('mat_mech_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.4,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.4,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const matDecalChest = makeCanvasDecal('mat_mech_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(255,255,255,0.92)';
        ctx.fillRect(w * 0.08, h * 0.12, w * 0.84, h * 0.08);
        ctx.fillStyle = '#FF9E2C';
        for (let i = 0; i < 6; i++) {
            const x0 = w * (0.10 + i * 0.13);
            ctx.beginPath();
            ctx.moveTo(x0, h * 0.84);
            ctx.lineTo(x0 + w * 0.07, h * 0.84);
            ctx.lineTo(x0 + w * 0.11, h * 0.72);
            ctx.lineTo(x0 + w * 0.04, h * 0.72);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = 'rgba(245,248,252,0.95)';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RCN-07', w * 0.5, h * 0.45, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.1 });

    const matDecalHud = makeCanvasDecal('mat_mech_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0B1622';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.beginPath();
        ctx.arc(w * 0.35, h * 0.52, h * 0.28, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.font = `bold ${Math.round(h * 0.16)}px monospace`;
        ctx.textAlign = 'left';
        ctx.fillText('SYS OK', w * 0.66, h * 0.34, w * 0.28);
        ctx.fillText('RDR 100', w * 0.66, h * 0.56, w * 0.28);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(w * 0.66, h * 0.68, w * 0.22, h * 0.10);
    }, {
        width: 256, height: 160, transparent: false, roughness: 0.14, metalness: 0.1,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.2 : 0.55,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.55,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.2
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.recon_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mech_armor) matByName.mat_mech_armor.color.set(p.armor);
        if (matByName.mat_mech_secondary) matByName.mat_mech_secondary.color.set(p.secondary);
        if (matByName.mat_mech_frame) matByName.mat_mech_frame.color.set(p.frame);
        if (matByName.mat_mech_chrome) matByName.mat_mech_chrome.color.set(p.chrome);
        if (matByName.mat_mech_visor) {
            matByName.mat_mech_visor.color.set(g);
            setDayEmissive(matByName.mat_mech_visor, g, 0.32);
            setNightEmissive(matByName.mat_mech_visor, g, 1.35);
        }
        if (matByName.mat_mech_glow) {
            matByName.mat_mech_glow.color.set(g);
            setDayEmissive(matByName.mat_mech_glow, g, 0.4);
            setNightEmissive(matByName.mat_mech_glow, g, 1.6);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const hipsPivot = trunk.hipsPivot;
    const torsoPivot = trunk.torsoPivot;
    const upperTorsoHost = trunk.upperTorsoHost;
    const headPivot = trunk.headPivot;
    const toUpperY = trunk.toUpperTorsoY;

    // ---- 1. Pelvis & Waist Assembly ----
    const pelvisCore = markNamedPart(makeMesh('pelvis_core', bakeConvexEdgeHighlight(makeRoundedBox(L.pelvisW, L.pelvisH, L.pelvisD, 0.036 * S, 2, 2.55)), matFrame));
    hipsPivot.add(pelvisCore);

    const codpiece = makeMesh('pelvis_codpiece', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S * armorBulk, 0.21 * S, 0.20 * S, 0.03 * S, 2, 2.55, 1.15)), matArmor);
    codpiece.position.set(0, -0.02 * S, L.pelvisD * 0.38);
    hipsPivot.add(codpiece);

    const rearSkirt = makeMesh('pelvis_rear_skirt', bakeConvexEdgeHighlight(makeRoundedBox(L.pelvisW * 0.86, 0.17 * S, 0.10 * S, 0.025 * S, 2, 2.5)), matArmor);
    rearSkirt.position.set(0, -0.03 * S, -L.pelvisD * 0.46);
    rearSkirt.rotation.x = 0.14;
    hipsPivot.add(rearSkirt);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const hipSkirt = makeMesh(`waist_skirt_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S * armorBulk, 0.16 * S, 0.18 * S, 0.026 * S, 2, 2.55)), matSecondary);
        hipSkirt.position.set(sgn * (L.pelvisW * 0.38), -0.02 * S, L.pelvisD * 0.36);
        hipSkirt.rotation.y = sgn * 0.24;
        hipsPivot.add(hipSkirt);

        const hipDrumGeo = makeLatheProfile([[0, -0.07 * S], [0.095 * S, -0.07 * S], [0.105 * S, 0], [0.095 * S, 0.07 * S], [0, 0.07 * S]], 12);
        hipDrumGeo.rotateZ(Math.PI * 0.5);
        const hipDrum = makeMesh(`hip_drum_${side}`, hipDrumGeo, matFrame);
        hipDrum.position.set(sgn * L.hipX * 0.72, L.legOriginY, 0);
        hipsPivot.add(hipDrum);
        hipDrumGeo.dispose();
    }

    // ---- 2. Torso, Inner Frame & Openable Chest Cockpit ----
    const waistSpine = makeMesh('waist_spine_core', makeRoundedBox(L.torsoW * 0.52, 0.22 * S, L.torsoD * 0.58, 0.03 * S, 2, 2.4), matFrame);
    waistSpine.position.set(0, 0.08 * S, 0);
    torsoPivot.add(waistSpine);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        makeStrutBetween(`waist_piston_${side}`, [sgn * 0.16 * S, 0.0, 0.10 * S], [sgn * 0.18 * S, 0.22 * S, 0.12 * S], [0.026 * S, 0.022 * S], matChrome, { parent: torsoPivot });
    }

    const chestCenterY = toUpperY(L.torsoH * 0.56);
    const chestHull = markNamedPart(makeMesh('torso_chassis_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH * 0.76, L.torsoD * 0.84, 0.042 * S, 2, 2.55, 1.12)), matArmor));
    chestHull.position.set(0, chestCenterY, -0.02 * S);
    upperTorsoHost.add(chestHull);

    const cockpitBay = makeMesh('cockpit_recess_bay', makeRecessedPanel(L.torsoW * 0.62, L.torsoH * 0.56, 0.18 * S, 0.032 * S, 0.12 * S, 0.012 * S), matFrame);
    cockpitBay.position.set(0, chestCenterY - 0.01 * S, L.torsoD * 0.34);
    upperTorsoHost.add(cockpitBay);

    const pilotSeat = makeMesh('cockpit_pilot_seat', makeRoundedBox(0.18 * S, 0.18 * S, 0.10 * S, 0.022 * S, 2, 2.4), matRubber);
    pilotSeat.position.set(0, chestCenterY - 0.03 * S, L.torsoD * 0.30);
    upperTorsoHost.add(pilotSeat);

    const hudConsole = makeMesh('cockpit_hud_console', makeRoundedBox(0.20 * S, 0.09 * S, 0.03 * S, 0.008 * S, 1, 2.5), matFrame);
    hudConsole.position.set(0, chestCenterY + 0.05 * S, L.torsoD * 0.40);
    hudConsole.rotation.x = -0.25;
    upperTorsoHost.add(hudConsole);
    mountSurfaceDecal('cockpit_hud_screen', hudConsole, matDecalHud, [0.16 * S, 0.068 * S], { face: '+z', surfaceOffset: 0.004, parent: hudConsole });

    const cockpitPivot = markNamedPart(mountPivotAtLocal('cockpit_pivot', upperTorsoHost, [0, chestCenterY - L.torsoH * 0.28, L.torsoD * 0.44], {
        role: 'cockpit_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 72] }, defaultOpenRatio: openAmount
    }));
    const cockpitOffset = makeOffsetGroup(cockpitPivot, 'cockpit_hatch_offset', { rot: [openAmount * 1.12, 0, 0] });

    const hatchPlate = markNamedPart(makeMesh('cockpit_hatch_armor', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.66, L.torsoH * 0.58, 0.09 * S, 0.028 * S, 2, 2.55, 1.08)), matArmor));
    hatchPlate.position.set(0, L.torsoH * 0.28, 0.035 * S);
    cockpitOffset.add(hatchPlate);

    const hatchTrim = makeMesh('cockpit_hatch_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.44, 0.075 * S, 0.05 * S, 0.015 * S, 2, 2.5)), matSecondary);
    hatchTrim.position.set(0, L.torsoH * 0.48, 0.075 * S);
    cockpitOffset.add(hatchTrim);

    const chestSensor = makeMesh('cockpit_chest_optic', makeRoundedBox(0.14 * S, 0.045 * S, 0.03 * S, 0.008 * S, 1, 2.5), matGlow, false);
    chestSensor.position.set(0, L.torsoH * 0.48, 0.098 * S);
    cockpitOffset.add(chestSensor);

    mountSurfaceDecal('chest_unit_decal', hatchPlate, matDecalChest, [L.torsoW * 0.48, 0.14 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.02 * S], parent: hatchPlate
    });

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const chestVent = makeMesh(`chest_intake_${side}`, makeRecessedPanel(0.12 * S, 0.16 * S, 0.08 * S, 0.02 * S, 0.035 * S, 0.008 * S), matSecondary);
        chestVent.position.set(sgn * (L.torsoW * 0.39), chestCenterY + 0.04 * S, L.torsoD * 0.36);
        upperTorsoHost.add(chestVent);
    }

    const collarRing = makeMesh('neck_collar_armor', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.09 * S, 0.30 * S, 0.028 * S, 2, 2.55)), matSecondary);
    collarRing.position.set(0, toUpperY(L.torsoH - 0.01 * S), -0.01 * S);
    upperTorsoHost.add(collarRing);

    const neckGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.085 * S, 0.12 * S], [0, 0.12 * S]], 12);
    const neckCol = makeMesh('neck_column', neckGeo, matFrame);
    neckCol.position.set(0, toUpperY(L.torsoH - 0.03 * S), 0);
    upperTorsoHost.add(neckCol);
    neckGeo.dispose();

    // ---- 3. Backpack, Thrusters & Asymmetric Shoulder Pod ----
    const backpack = markNamedPart(makeMesh('jump_backpack', bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.036 * S, 2, 2.55)), matFrame));
    backpack.position.set(0, chestCenterY + 0.02 * S, -L.torsoD * 0.50);
    upperTorsoHost.add(backpack);

    const packCap = makeMesh('jump_backpack_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.packW * 0.88, L.packH * 0.62, 0.08 * S, 0.024 * S, 2, 2.55)), matArmor);
    packCap.position.set(0, chestCenterY + 0.06 * S, -L.torsoD * 0.50 - L.packD * 0.44);
    upperTorsoHost.add(packCap);

    const packVent = makeMesh('jump_backpack_vent', makeRecessedPanel(L.packW * 0.64, 0.12 * S, 0.06 * S, 0.02 * S, 0.028 * S, 0.008 * S), matSecondary);
    packVent.rotation.y = Math.PI;
    packVent.position.set(0, chestCenterY + 0.08 * S, -L.torsoD * 0.50 - L.packD * 0.52);
    upperTorsoHost.add(packVent);

    const thrusterPivots = {};
    const bellGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.105 * S, -0.14 * S], [0.085 * S, -0.14 * S], [0, -0.05 * S]], 14);
    const coreGeo = makeLatheProfile([[0, -0.04 * S], [0.062 * S, -0.04 * S], [0.078 * S, -0.13 * S], [0, -0.13 * S]], 12);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const tPiv = markNamedPart(mountPivotAtLocal(`thruster_${side}_pivot`, upperTorsoHost, [sgn * (L.packW * 0.34), chestCenterY - L.packH * 0.36, -L.torsoD * 0.50 - L.packD * 0.12], {
            role: 'thruster_gimbal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 35] }
        }));
        const tOff = makeOffsetGroup(tPiv, `thruster_${side}_offset`, { rot: [0.22, 0, 0] });
        tOff.add(makeMesh(`thruster_bell_${side}`, bellGeo, matFrame));
        tOff.add(makeMesh(`thruster_core_${side}`, coreGeo, matGlow, false));
        thrusterPivots[side] = tPiv;
    }
    bellGeo.dispose();
    coreGeo.dispose();

    const commsMast = makeMesh('recon_comms_antenna', makeRoundedBox(0.026 * S, 0.38 * S, 0.026 * S, 0.006 * S, 1, 2.5), matChrome);
    commsMast.position.set(L.packW * 0.36, chestCenterY + L.packH * 0.58, -L.torsoD * 0.50);
    upperTorsoHost.add(commsMast);

    if (hasShoulderPod) {
        const podBracket = makeMesh('shoulder_pod_bracket', makeRoundedBox(0.10 * S, 0.14 * S, 0.12 * S, 0.018 * S, 1, 2.5), matFrame);
        podBracket.position.set(-L.torsoW * 0.44, toUpperY(L.torsoH + 0.06 * S), -0.06 * S);
        upperTorsoHost.add(podBracket);

        const podBody = markNamedPart(makeMesh('recon_missile_pod', makeRecessedPanel(0.22 * S, 0.22 * S, 0.34 * S, 0.028 * S, 0.07 * S, 0.012 * S), matArmor));
        podBody.position.set(-L.torsoW * 0.56, toUpperY(L.torsoH + 0.18 * S), -0.04 * S);
        upperTorsoHost.add(podBody);

        const podLens = makeMesh('recon_pod_laser', makeRoundedBox(0.06 * S, 0.06 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
        podLens.position.set(-L.torsoW * 0.56 - 0.12 * S, toUpperY(L.torsoH + 0.22 * S), 0.08 * S);
        upperTorsoHost.add(podLens);

        const podLidPivot = markNamedPart(mountPivotAtLocal('pod_lid_pivot', upperTorsoHost, [-L.torsoW * 0.56, toUpperY(L.torsoH + 0.29 * S), 0.13 * S], {
            role: 'pod_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 0] }
        }));
        const podLidOff = makeOffsetGroup(podLidPivot, 'pod_lid_offset', { rot: [-0.35 - openAmount * 0.65, 0, 0] });
        const podLidMesh = makeMesh('recon_pod_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.20 * S, 0.032 * S, 0.008 * S, 1, 2.5)), matSecondary);
        podLidMesh.position.set(0, -0.10 * S, 0.012 * S);
        podLidOff.add(podLidMesh);
    }

    // ---- 4. Articulated Pauldrons (Strictly Clear of Head) ----
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const pPivot = markNamedPart(mountPivotAtLocal(`pauldron_${side}_pivot`, upperTorsoHost, [sgn * (L.shoulderX - 0.02 * S), toUpperY(L.shoulderLocalY + 0.07 * S), 0], {
            role: 'pauldron_hinge', order: 'XYZ', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-8, 38] : [-38, 8] }
        }));
        const pOff = makeOffsetGroup(pPivot, `pauldron_${side}_offset`, { rot: [0, 0, sgn * -0.14] });
        const pMain = makeMesh(`pauldron_armor_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * armorBulk, 0.20 * S, 0.30 * S * armorBulk, 0.036 * S, 2, 2.55)), matArmor);
        pMain.position.set(sgn * 0.09 * S, 0.01 * S, 0);
        const pTrim = makeMesh(`pauldron_trim_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S * armorBulk, 0.055 * S, 0.32 * S * armorBulk, 0.014 * S, 2, 2.5)), matSecondary);
        pTrim.position.set(sgn * 0.11 * S, 0.10 * S, 0);
        pOff.add(pMain, pTrim);
    }

    // ---- 5. Armored Mech Head (Conformal Combat Helm + Visor) ----
    const helmCfg = {
        style: 'combat_helm', expand: 0.04, crownExpand: 0.06, sideExpand: 0.05, backExpand: 0.06,
        wallThick: 0.032, faceOpenHalfWDeg: 56, faceTopElevDeg: 28, faceBotElevDeg: -22, chinGuard: false
    };
    const headShell = markNamedPart(makeMesh('mech_head_helm', bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg)), matArmor));
    headShell.position.set(0, L.headH * 0.46, 0);
    headPivot.add(headShell);

    const headCore = makeMesh('mech_head_inner_core', makeRoundedBox(L.headH * 0.56, L.headH * 0.58, L.headH * 0.56, 0.06 * S, 2, 2.4), matFrame);
    headCore.position.set(0, L.headH * 0.44, -0.01 * S);
    headPivot.add(headCore);

    const visorMesh = markNamedPart(makeMesh('mech_head_visor', makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored' }), matVisor, false));
    visorMesh.position.set(0, L.headH * 0.46, 0);
    headPivot.add(visorMesh);

    const chinPlate = makeMesh('mech_chin_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.10 * S, 0.12 * S, 0.022 * S, 2, 2.55)), matSecondary);
    chinPlate.position.set(0, L.headH * 0.14, L.headH * 0.34);
    headPivot.add(chinPlate);

    const crestFin = makeMesh('mech_head_crest', bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.14 * S, 0.34 * S, 0.016 * S, 2, 2.5)), matSecondary);
    crestFin.position.set(0, L.headH * 0.96, 0.02 * S);
    const browCam = makeMesh('mech_brow_sensor', makeRoundedBox(0.055 * S, 0.045 * S, 0.04 * S, 0.008 * S, 1, 2.5), matGlow, false);
    browCam.position.set(0, L.headH * 0.96, 0.19 * S);
    headPivot.add(crestFin, browCam);

    const earGeo = makeLatheProfile([[0, -0.04 * S], [0.08 * S, -0.04 * S], [0.065 * S, 0.04 * S], [0, 0.04 * S]], 12);
    earGeo.rotateZ(Math.PI * 0.5);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const earPod = makeMesh(`head_sensor_pod_${side}`, earGeo, matFrame);
        earPod.position.set(sgn * (L.headH * 0.44), L.headH * 0.46, -0.02 * S);
        headPivot.add(earPod);
    }
    earGeo.dispose();

    // ---- 6. Articulated Arms & Manipulators ----
    const handSocketRot = [Math.PI * 0.5, 0, 0];
    const armDrumGeo = makeLatheProfile([[0, -0.065 * S], [0.072 * S, -0.065 * S], [0.072 * S, 0.065 * S], [0, 0.065 * S]], 12);
    armDrumGeo.rotateZ(Math.PI * 0.5);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const armPivot = markNamedPart(makeBonePivot(`arm_${side}_pivot`, upperTorsoHost, [sgn * L.shoulderX, toUpperY(L.shoulderLocalY), 0], {
            role: 'shoulder', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-135, 65], y: [-45, 45], z: sgn > 0 ? [-15, 115] : [-115, 15] }
        }));
        armPivot.add(makeMesh(`shoulder_drum_${side}`, armDrumGeo, matFrame));
        makeStrutBetween(`upper_arm_frame_${side}`, [0, 0, 0], [0, -L.upperArmLen, 0], [0.062 * S, 0.056 * S], matFrame, { parent: armPivot });

        const upperArmor = makeMesh(`upper_arm_armor_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S * armorBulk, L.upperArmLen * 0.72, 0.18 * S * armorBulk, 0.028 * S, 2, 2.55)), matArmor);
        upperArmor.position.set(sgn * 0.015 * S, -L.upperArmLen * 0.48, 0);
        armPivot.add(upperArmor);

        const forearmPivot = markNamedPart(makeBonePivot(`forearm_${side}_pivot`, armPivot, [0, -L.upperArmLen, 0], {
            role: 'elbow', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-125, 0] }
        }));
        forearmPivot.add(makeMesh(`elbow_drum_${side}`, armDrumGeo, matFrame));
        makeStrutBetween(`forearm_frame_${side}`, [0, 0, 0], [0, -L.lowerArmLen, 0], [0.054 * S, 0.048 * S], matFrame, { parent: forearmPivot });

        const forearmArmor = makeMesh(`forearm_armor_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S * armorBulk, L.lowerArmLen * 0.76, 0.21 * S * armorBulk, 0.03 * S, 2, 2.55)), matArmor);
        forearmArmor.position.set(0, -L.lowerArmLen * 0.50, 0.01 * S);
        forearmPivot.add(forearmArmor);

        if (side === 'l') {
            const buckler = makeMesh('forearm_buckler_l', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.34 * S, 0.22 * S, 0.018 * S, 2, 2.55)), matSecondary);
            buckler.position.set(0.115 * S * armorBulk, -L.lowerArmLen * 0.52, 0.02 * S);
            forearmPivot.add(buckler);
        }

        const handPivot = trunk.attachHandPivot(side, forearmPivot, [0, -L.lowerArmLen, 0]);
        const handHost = handPivot || forearmPivot;
        const handY = handPivot ? 0 : -L.lowerArmLen;

        const palm = makeMesh(`mech_palm_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.13 * S, 0.14 * S, 0.022 * S, 2, 2.5)), matFrame);
        palm.position.set(0, handY - 0.06 * S, 0.01 * S);
        const thumb = makeMesh(`mech_thumb_${side}`, makeRoundedBox(0.048 * S, 0.08 * S, 0.055 * S, 0.012 * S, 1, 2.5), matSecondary);
        thumb.position.set(-sgn * 0.058 * S, handY - 0.07 * S, 0.068 * S);
        handHost.add(palm, thumb);

        addSocket(`hand_${side}`, handHost, [0, handY - 0.08 * S, 0.04 * S], handSocketRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI * 0.5, 0, 0] } : { shield: [-Math.PI * 0.5, 0, 0] }
        });
    }
    armDrumGeo.dispose();

    // ---- 7. Articulated Legs, Telescoping Pistons & Dual-Toe Feet ----
    const kneeDrumGeo = makeLatheProfile([[0, -0.085 * S], [0.092 * S, -0.085 * S], [0.092 * S, 0.085 * S], [0, 0.085 * S]], 12);
    kneeDrumGeo.rotateZ(Math.PI * 0.5);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const legPivot = markNamedPart(makeBonePivot(`leg_${side}_pivot`, hipsPivot, [sgn * L.hipX, L.legOriginY, 0], {
            role: 'hip', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-95, 45], y: [-25, 25], z: sgn > 0 ? [-10, 40] : [-40, 10] }
        }));
        makeStrutBetween(`thigh_frame_${side}`, [0, 0, 0], [0, -L.upperLegLen, 0], [0.078 * S, 0.072 * S], matFrame, { parent: legPivot });

        const thighArmor = makeMesh(`thigh_armor_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * armorBulk, L.upperLegLen * 0.78, 0.28 * S * armorBulk, 0.036 * S, 2, 2.55, 1.08)), matArmor);
        thighArmor.position.set(sgn * 0.015 * S, -L.upperLegLen * 0.46, 0.02 * S);
        legPivot.add(thighArmor);

        const shinPivot = markNamedPart(makeBonePivot(`shin_${side}_pivot`, legPivot, [0, -L.upperLegLen, 0], {
            role: 'knee', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 118] }
        }));
        shinPivot.add(makeMesh(`knee_drum_${side}`, kneeDrumGeo, matFrame));
        makeStrutBetween(`shin_frame_${side}`, [0, 0, 0], [0, -L.lowerLegLen, 0], [0.070 * S, 0.062 * S], matFrame, { parent: shinPivot });

        const kneeShield = makeMesh(`knee_armor_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S * armorBulk, 0.22 * S, 0.14 * S, 0.03 * S, 2, 2.55)), matSecondary);
        kneeShield.position.set(0, 0.02 * S, 0.15 * S * armorBulk);
        shinPivot.add(kneeShield);

        const greaveArmor = makeMesh(`shin_greave_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.23 * S * armorBulk, L.lowerLegLen * 0.72, 0.26 * S * armorBulk, 0.036 * S, 2, 2.55, 0.92)), matArmor);
        greaveArmor.position.set(0, -L.lowerLegLen * 0.48, 0.02 * S);
        shinPivot.add(greaveArmor);

        const calfVent = makeMesh(`calf_vent_${side}`, makeRecessedPanel(0.14 * S, 0.18 * S, 0.07 * S, 0.02 * S, 0.03 * S, 0.008 * S), matFrame);
        calfVent.rotation.y = Math.PI;
        calfVent.position.set(0, -L.lowerLegLen * 0.42, -0.13 * S * armorBulk);
        shinPivot.add(calfVent);

        buildTelescopingPiston(
            `knee_piston_${side}`,
            legPivot, [0, -L.upperLegLen * 0.62, -0.13 * S],
            shinPivot, [0, -L.lowerLegLen * 0.28, -0.14 * S],
            [0.034 * S, 0.020 * S],
            { cylinder: matFrame, rod: matChrome }
        );

        const footPivot = trunk.attachFootPivot(side, shinPivot, [0, -L.lowerLegLen, 0]);
        const footHost = footPivot || shinPivot;
        const footY = footPivot ? 0 : -L.lowerLegLen;

        const ankleYoke = makeMesh(`ankle_yoke_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.12 * S, 0.24 * S, 0.025 * S, 2, 2.5)), matFrame);
        ankleYoke.position.set(0, footY - 0.02 * S, 0.02 * S);

        const footSole = makeMesh(`foot_sole_${side}`, makeRoundedBox(0.28 * S, 0.055 * S, 0.40 * S, 0.016 * S, 2, 2.4), matRubber);
        footSole.position.set(0, footY - L.soleH + 0.0275 * S, 0.05 * S);

        const toeL = makeMesh(`foot_toe_inner_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.08 * S, 0.22 * S, 0.02 * S, 2, 2.55)), matArmor);
        toeL.position.set(0.075 * S, footY - L.soleH + 0.075 * S, 0.16 * S);

        const toeR = makeMesh(`foot_toe_outer_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.08 * S, 0.22 * S, 0.02 * S, 2, 2.55)), matArmor);
        toeR.position.set(-0.075 * S, footY - L.soleH + 0.075 * S, 0.16 * S);

        const heelSpur = makeMesh(`foot_heel_spur_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.085 * S, 0.16 * S, 0.02 * S, 2, 2.5)), matSecondary);
        heelSpur.position.set(0, footY - L.soleH + 0.075 * S, -0.12 * S);

        footHost.add(ankleYoke, footSole, toeL, toeR, heelSpur);

        buildTelescopingPiston(
            `ankle_piston_${side}`,
            shinPivot, [0, -L.lowerLegLen * 0.72, 0.14 * S],
            footHost, [0, footY - 0.03 * S, 0.18 * S],
            [0.026 * S, 0.016 * S],
            { cylinder: matFrame, rod: matChrome }
        );
    }
    kneeDrumGeo.dispose();

    // ---- 8. Standard & Role-Specific Sockets ----
    addSocket('head_top', headPivot, [0, L.headH * 1.05, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headH * 0.45, headRz: L.headH * 0.45, hairCrownExpand: 0.05 }
    });
    addSocket('back_mount', upperTorsoHost, [0, chestCenterY + 0.02 * S, -L.torsoD * 0.50 - L.packD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth: armorBulk, pauldronsTier: 2, shoulderHalfW: L.shoulderX, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', upperTorsoHost, [-L.torsoW * 0.56, toUpperY(L.torsoH + 0.24 * S), 0.04 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('thruster_fx_l', thrusterPivots.l, [0, -0.14 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_r', thrusterPivots.r, [0, -0.14 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    // ---- 9. Analytical Physics Colliders ----
    addCollider({ name: 'col_mech_body', type: 'capsule', parentNode: hipsPivot, center: [0, 0.05 * S, 0], radius: 0.42 * S * armorBulk, height: L.hipY * 1.15, axis: 'y', layer: 'character' });
    addCollider({ name: 'col_mech_torso', type: 'box', parentNode: upperTorsoHost, center: [0, chestCenterY, -0.04 * S], halfExtents: [L.torsoW * 0.56, L.torsoH * 0.44, L.torsoD * 0.62], layer: 'character' });
    addCollider({ name: 'col_mech_head', type: 'sphere', parentNode: headPivot, center: [0, L.headH * 0.46, 0], radius: L.headH * 0.48, layer: 'character' });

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