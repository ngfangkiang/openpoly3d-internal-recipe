// Asset: mech_torso_frame | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'mech_torso_frame',
    name: 'Mech Torso Frame',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'mech_chassis', 'openable_cockpit', 'pipe_ports'],
    sceneTags: ['mech', 'torso', 'frame', 'chassis', 'factory', 'hangar', 'scifi', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hangar_amber', options: ['hangar_amber', 'prototype_white', 'stealth_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasShoulderMounts: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hangar Amber Frame', values: { colorway: 'hangar_amber', accentColor: '', frameBulk: 1.0, hasShoulderMounts: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Core Frame', values: { colorway: 'stealth_slate', accentColor: '', frameBulk: 0.85, hasShoulderMounts: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Prototype Rig', values: { colorway: 'prototype_white', accentColor: '', frameBulk: 1.2, hasShoulderMounts: true, openAmount: 0.35, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Diagnostic Bay', values: { colorway: 'stealth_slate', accentColor: '#00E5FF', frameBulk: 1.05, hasShoulderMounts: true, openAmount: 0.65, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Light Recon Chassis', values: { colorway: 'prototype_white', accentColor: '#FF9E2C', frameBulk: 1.1, hasShoulderMounts: false, openAmount: 0.0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_spider_mech', 'golden_steam_turbine_gear', 'mech_hydraulic_gantry', 'scifi_energy_cell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hangar_amber', 'prototype_white', 'stealth_slate'], 'hangar_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameBulk = clamp(options.frameBulk, 0.85, 1.2, 1.0);
    const hasShoulderMounts = options.hasShoulderMounts !== undefined ? Boolean(options.hasShoulderMounts) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, frameBulk, hasShoulderMounts, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hangar_amber: { armor: '#D68B32', trim: '#3A414A', frame: '#2B313B', chrome: '#C4CFD9', base: '#343A42', glow: '#00E5FF' },
        prototype_white: { armor: '#DFE6EE', trim: '#2F6FD6', frame: '#323842', chrome: '#CBD6E2', base: '#3A4048', glow: '#FF9E2C' },
        stealth_slate: { armor: '#485260', trim: '#C93B4B', frame: '#232830', chrome: '#B8C4D0', base: '#272C34', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.hangar_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const B = frameBulk;
    const L = strictLayout({
        S, B,
        baseW: 1.56 * S, baseH: 0.16 * S, baseD: 1.28 * S,
        waistY: 0.56 * S,
        rWaist: 0.34 * S * B,
        torsoW: 1.06 * S * B, torsoH: 0.94 * S, torsoD: 0.78 * S * B,
        chestCenterY: 0.74 * S,
        coreY: 0.62 * S, coreZ: 0.36 * S * B, rCore: 0.17 * S * B,
        hatchHingeY: 1.06 * S, hatchHingeZ: 0.39 * S * B,
        neckY: 1.24 * S, rNeck: 0.22 * S * B,
        shoulderX: 0.64 * S * B, shoulderY: 0.92 * S, rShoulder: 0.16 * S * B,
        rThruster: 0.13 * S
    });

    const matBase = makeMat('mat_jig_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04 });
    const matRubber = makeMat('mat_jig_rubber', 'secondary_trim', { color: '#22262C', roughness: 0.84, metalness: 0.04, microKind: 'rubber' });
    const matFrame = makeMat('mat_torso_frame', 'metal_hardware', { color: pal.frame, roughness: 0.42, metalness: 0.54, hdrMetalness: 0.86 });
    const matArmor = makeMat('mat_torso_armor', 'primary_surface', { color: pal.armor, roughness: 0.26, metalness: 0.22, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_torso_trim', 'secondary_trim', { color: pal.trim, roughness: 0.30, metalness: 0.36, hdrMetalness: 0.78 });
    const matChrome = makeMat('mat_torso_chrome', 'metal_hardware', { color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94 });
    const matRotor = makeMat('mat_core_rotor', 'metal_hardware', { color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matGlass = makeMat('mat_cockpit_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false });
    const matGlow = makeMat('mat_torso_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hangar_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_torso_armor) matByName.mat_torso_armor.color.set(p.armor);
        if (matByName.mat_torso_trim) matByName.mat_torso_trim.color.set(p.trim);
        if (matByName.mat_torso_frame) matByName.mat_torso_frame.color.set(p.frame);
        if (matByName.mat_torso_glow) {
            matByName.mat_torso_glow.color.set(g);
            setDayEmissive(matByName.mat_torso_glow, g, 0.32);
            setNightEmissive(matByName.mat_torso_glow, g, 1.55);
        }
    });

    // --- 1. Static Hangar Assembly Jig & Umbilical Manifold ---
    const baseSlab = markNamedPart(makeMesh('jig_base_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.55)), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const padGeo = makeRoundedBox(0.24 * S, 0.036 * S, 0.24 * S, 0.01 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.055 * S, 0.032 * S, 0.055 * S, 0.01 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`jig_corner_pad_${tag}`, padGeo, matRubber);
            pad.position.set(sx * (L.baseW * 0.41), L.baseH + 0.014 * S, sz * (L.baseD * 0.40));
            const bolt = makeMesh(`jig_anchor_bolt_${tag}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.040 * S, sz * (L.baseD * 0.40));
            animGroup.add(pad, bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    const pedestalGeo = makeLatheProfile([
        [0, 0], [0.44 * S, 0], [0.42 * S, 0.14 * S], [0.32 * S, 0.22 * S],
        [0.34 * S, 0.34 * S], [0.30 * S, 0.41 * S], [0, 0.41 * S]
    ], 18);
    const pedestal = markNamedPart(makeMesh('jig_slew_pedestal', pedestalGeo, matFrame));
    pedestal.position.set(0, L.baseH - 0.01 * S, 0);
    animGroup.add(pedestal);
    pedestalGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.14 * S, 0.04 * S], [0.105 * S, 0.04 * S],
        [0.105 * S, 0.18 * S], [0.075 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const manifold = makeMesh(`jig_manifold_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.24 * S, 0.20 * S, 0.28 * S, 0.025 * S, 2, 2.5), matFrame);
        manifold.position.set(sgn * 0.48 * S, L.baseH + 0.09 * S, 0);
        const port = makeMesh(`jig_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matChrome);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.58 * S, L.baseH + 0.10 * S, 0);
        animGroup.add(manifold, port);
    }
    flangeGeo.dispose();

    // Asymmetric low-profile diagnostics junction box (strictly below waistY for 360-deg turret clearance)
    const diagBox = markNamedPart(makeMesh('jig_diag_box', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.24 * S, 0.26 * S, 0.025 * S, 2, 2.55)), matTrim));
    diagBox.position.set(-0.50 * S, L.baseH + 0.11 * S, 0.36 * S);
    animGroup.add(diagBox);

    const gaugeHousingGeo = makeLatheProfile([[0, 0], [0.088 * S, 0], [0.088 * S, 0.042 * S], [0.078 * S, 0.048 * S], [0, 0.048 * S]], 16);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = makeMesh('jig_pressure_gauge_bezel', gaugeHousingGeo, matChrome);
    gaugeBezel.position.set(-0.50 * S, L.baseH + 0.12 * S, 0.48 * S);
    animGroup.add(gaugeBezel);
    gaugeHousingGeo.dispose();

    const matGauge = makeCanvasDecal('mat_diag_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 0.8, Math.PI * 1.9); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.80, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('jig_pressure_gauge_dial', gaugeBezel, matGauge, [0.135 * S, 0.135 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    // --- 2. Articulated Waist Gimbal Turntable & Exposed Endoskeleton ---
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.waistY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const waistCore = markNamedPart(makeMesh('torso_waist_block', bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S * B, 0.24 * S, 0.56 * S * B, 0.04 * S, 2, 2.55)), matFrame));
    waistCore.position.set(0, 0.10 * S, 0);
    turretYaw.add(waistCore);

    // Waist skirt armor plates (front, rear, left, right)
    const skirtFront = makeMesh('waist_skirt_front', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S * B, 0.18 * S, 0.10 * S, 0.025 * S, 2, 2.55)), matArmor);
    skirtFront.position.set(0, 0.08 * S, 0.29 * S * B);
    const skirtRear = makeMesh('waist_skirt_rear', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S * B, 0.20 * S, 0.10 * S, 0.025 * S, 2, 2.55)), matTrim);
    skirtRear.position.set(0, 0.09 * S, -0.29 * S * B);
    turretYaw.add(skirtFront, skirtRear);
    for (const sgn of [-1, 1]) {
        const sideSkirt = makeMesh(`waist_skirt_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.19 * S, 0.44 * S * B, 0.025 * S, 2, 2.55)), matArmor);
        sideSkirt.position.set(sgn * 0.34 * S * B, 0.10 * S, 0);
        sideSkirt.rotation.z = -sgn * 0.14;
        turretYaw.add(sideSkirt);
    }

    // Central spinal column + abdominal hydraulic struts + ribcage trusses
    const spine = markNamedPart(makeMesh('torso_spine_column', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S * B, 0.88 * S, 0.34 * S * B, 0.035 * S, 2, 2.55)), matFrame));
    spine.position.set(0, 0.64 * S, -0.10 * S * B);
    turretYaw.add(spine);

    for (let v = 0; v < 4; v++) {
        const vert = makeMesh(`spine_vertebra_${v + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * B, 0.10 * S, 0.12 * S, 0.02 * S, 2, 2.5)), matChrome);
        vert.position.set(0, 0.30 * S + v * 0.17 * S, -0.28 * S * B);
        turretYaw.add(vert);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`abdomen_strut_${tag}`, [sgn * 0.22 * S * B, 0.16 * S, 0.16 * S * B], [sgn * 0.28 * S * B, 0.48 * S, 0.20 * S * B], [0.042 * S, 0.036 * S], matChrome, { parent: turretYaw });
        for (let r = 0; r < 3; r++) {
            const ry = 0.44 * S + r * 0.19 * S;
            makeStrutBetween(`rib_truss_${tag}_${r + 1}`, [sgn * 0.14 * S * B, ry, -0.12 * S * B], [sgn * 0.46 * S * B, ry + 0.04 * S, 0.16 * S * B], [0.032 * S, 0.028 * S], matFrame, { parent: turretYaw });
        }
    }

    // --- 3. Upper Torso Armored Cowling & Recessed Cockpit Bay ---
    const chestMain = markNamedPart(makeMesh('torso_chest_cowl', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, 0.68 * S, L.torsoD, 0.055 * S, { segments: 2, smoothness: 2.55, taper: 1.12 })), matArmor));
    chestMain.position.set(0, L.chestCenterY + 0.08 * S, 0.02 * S * B);
    turretYaw.add(chestMain);

    const cockpitBay = markNamedPart(makeMesh('torso_cockpit_bay', makeRecessedPanel(0.54 * S * B, 0.46 * S, 0.18 * S * B, 0.045 * S, 0.13 * S * B, 0.014 * S, { face: '+z' }), matFrame));
    cockpitBay.position.set(0, L.chestCenterY + 0.09 * S, L.torsoD * 0.5 - 0.02 * S * B);
    turretYaw.add(cockpitBay);

    // Recessed cockpit interior: pilot seat + HUD strictly in front of seat
    const pilotSeat = makeMesh('cockpit_pilot_seat', makeRoundedBox(0.26 * S * B, 0.30 * S, 0.10 * S, 0.02 * S, 2, 2.5), matRubber);
    pilotSeat.position.set(0, L.chestCenterY + 0.06 * S, L.torsoD * 0.5 - 0.11 * S * B);
    const hudConsole = makeMesh('cockpit_hud_console', makeRoundedBox(0.32 * S * B, 0.12 * S, 0.05 * S, 0.012 * S, 1, 2.5), matTrim);
    hudConsole.position.set(0, L.chestCenterY + 0.02 * S, L.torsoD * 0.5 + 0.01 * S * B);
    turretYaw.add(pilotSeat, hudConsole);

    const matHud = makeCanvasDecal('mat_cockpit_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B131E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('SYS: ONLINE', 22, 54, w - 44);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(22, 74, w * 0.58, 22);
    }, { width: 256, height: 128, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
    mountSurfaceDecal('cockpit_hud_screen', hudConsole, matHud, [0.26 * S * B, 0.09 * S], { face: '+z', surfaceOffset: 0.004 * S, parent: turretYaw });

    // Side air intake scoops (direct +x/-x upAxis with zero rotation hacks)
    for (const sgn of [-1, 1]) {
        const intake = makeMesh(`torso_side_intake_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.14 * S, 0.28 * S, 0.42 * S * B, 0.028 * S, 0.07 * S, 0.012 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        intake.position.set(sgn * (L.torsoW * 0.50 + 0.03 * S), L.chestCenterY + 0.06 * S, 0.02 * S * B);
        turretYaw.add(intake);
    }

    // Upper collar armor & watertight neck gimbal ring
    const collarPlate = makeMesh('torso_collar_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S * B, 0.14 * S, 0.56 * S * B, 0.035 * S, 2, 2.55)), matTrim);
    collarPlate.position.set(0, L.neckY - 0.08 * S, -0.02 * S * B);
    turretYaw.add(collarPlate);

    const neckGeo = makeLatheProfile([
        [0, 0], [L.rNeck, 0], [L.rNeck, 0.07 * S], [L.rNeck * 0.84, 0.11 * S],
        [L.rNeck * 0.72, 0.11 * S], [L.rNeck * 0.72, 0.05 * S], [0, 0.05 * S]
    ], 18);
    const neckRing = markNamedPart(makeMesh('torso_neck_gimbal', neckGeo, matChrome));
    neckRing.position.set(0, L.neckY - 0.02 * S, -0.02 * S * B);
    turretYaw.add(neckRing);
    neckGeo.dispose();

    // --- 4. Dorsal Powerpack, Cooling Fins, Twin Thrusters & Asymmetric Comms Mast ---
    const powerpack = markNamedPart(makeMesh('torso_dorsal_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S * B, 0.56 * S, 0.34 * S * B, 0.045 * S, 2, 2.55)), matTrim));
    powerpack.position.set(0, L.chestCenterY + 0.12 * S, -(L.torsoD * 0.5 + 0.12 * S * B));
    turretYaw.add(powerpack);

    const finGeo = makeRoundedBox(0.56 * S * B, 0.030 * S, 0.08 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`dorsal_cooling_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.chestCenterY - 0.04 * S + f * 0.11 * S, -(L.torsoD * 0.5 + 0.30 * S * B));
        turretYaw.add(fin);
    }
    finGeo.dispose();

    const thrusterGeo = makeLatheProfile([
        [0, 0], [L.rThruster * 0.65, 0], [L.rThruster * 0.75, -0.08 * S],
        [L.rThruster, -0.22 * S], [L.rThruster * 0.78, -0.22 * S], [0, -0.14 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const nozzle = makeMesh(`dorsal_thruster_${sgn > 0 ? 'l' : 'r'}`, thrusterGeo, matFrame);
        nozzle.position.set(sgn * 0.22 * S * B, L.chestCenterY - 0.12 * S, -(L.torsoD * 0.5 + 0.14 * S * B));
        nozzle.rotation.x = 0.28;
        const glowRing = makeMesh(`dorsal_thruster_glow_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(L.rThruster * 0.52, 10, 8), matGlow, false);
        glowRing.position.set(0, -0.14 * S, 0);
        nozzle.add(glowRing);
        turretYaw.add(nozzle);
    }
    thrusterGeo.dispose();

    // Asymmetric right-shoulder comms antenna & status beacon (rotates with torso)
    const mastBase = makeMesh('torso_comms_base', makeRoundedBox(0.12 * S, 0.12 * S, 0.14 * S, 0.02 * S, 1, 2.5), matFrame);
    mastBase.position.set(-0.30 * S * B, L.chestCenterY + 0.44 * S, -(L.torsoD * 0.5 + 0.08 * S * B));
    const mastRod = makeMesh('torso_comms_antenna', makeRoundedBox(0.028 * S, 0.44 * S, 0.028 * S, 0.008 * S, 1, 2.6), matChrome);
    mastRod.position.set(-0.30 * S * B, L.chestCenterY + 0.68 * S, -(L.torsoD * 0.5 + 0.08 * S * B));
    const mastBeacon = makeMesh('torso_status_beacon', new THREE.SphereGeometry(0.044 * S, 10, 8), matGlow, false);
    mastBeacon.position.set(-0.30 * S * B, L.chestCenterY + 0.91 * S, -(L.torsoD * 0.5 + 0.08 * S * B));
    turretYaw.add(mastBase, mastRod, mastBeacon);

    // --- 5. Spinning Chest Fusion Reactor Core (`rotor_pivot` with radial_z AO) ---
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [0, L.coreY - 0.16 * S, L.coreZ + 0.03 * S * B], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rCore, L.rCore * 0.78, 0.44), 0.07 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('core_turbine_gear', cogGeo, matRotor)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([[0, -0.055 * S], [L.rCore * 0.52, -0.055 * S], [L.rCore * 0.52, 0.055 * S], [0, 0.055 * S]], 14);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('core_turbine_hub', hubGeo, matFrame));
    hubGeo.dispose();

    const coreOrb = makeMesh('core_energy_orb', new THREE.SphereGeometry(L.rCore * 0.36, 12, 10), matGlow, false);
    coreOrb.position.set(0, 0, 0.03 * S);
    rotorPivot.add(coreOrb);

    // --- 6. Hinged Front Cockpit Armor Hatch + Telescoping Hydraulic Actuator ---
    const cockpitPivot = markNamedPart(mountPivotAtLocal('cockpit_pivot', turretYaw, [0, L.hatchHingeY, L.hatchHingeZ + 0.04 * S], {
        role: 'cockpit_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 0] }
    }));
    const cockpitHost = makeOffsetGroup(cockpitPivot, 'cockpit_hatch_offset', { rot: [-openAmount * 1.15, 0, 0] });

    const hatchArmor = markNamedPart(makeMesh('cockpit_hatch_armor', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S * B, 0.44 * S, 0.09 * S, 0.028 * S, 2, 2.55)), matArmor));
    hatchArmor.position.set(0, -0.22 * S, 0.03 * S);
    cockpitHost.add(hatchArmor);

    const viewport = makeMesh('cockpit_viewport_glass', makeRoundedBox(0.36 * S * B, 0.11 * S, 0.04 * S, 0.012 * S, 1, 2.5), matGlass, false);
    viewport.position.set(0, -0.11 * S, 0.068 * S);
    cockpitHost.add(viewport);

    for (const sgn of [-1, 1]) {
        const knuckle = makeMesh(`cockpit_hinge_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.07 * S, 0.09 * S, 0.015 * S, 1, 2.5), matChrome);
        knuckle.position.set(sgn * 0.19 * S * B, 0, 0);
        cockpitHost.add(knuckle);
    }

    const matStencil = makeCanvasDecal('mat_unit_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(18, 22, w - 36, h - 44);
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(24, 28, w - 48, h - 56);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-IV // 04', w * 0.5, h * 0.56, w - 80);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('TORSO FRAME UNIT', w * 0.5, h * 0.78, w - 80);
    }, { width: 512, height: 256 });
    mountSurfaceDecal('cockpit_unit_stencil', hatchArmor, matStencil, [0.40 * S * B, 0.20 * S], {
        face: '+z', offsetUV: [0, -0.07 * S], surfaceOffset: 0.005 * S, parent: cockpitHost
    });

    buildTelescopingPiston(
        'cockpit_hatch_piston',
        turretYaw, [0.24 * S * B, L.chestCenterY - 0.08 * S, L.torsoD * 0.5 - 0.02 * S * B],
        cockpitHost, [0.20 * S * B, -0.32 * S, 0.0],
        [0.030 * S, 0.018 * S], { cylinder: matFrame, rod: matChrome },
        { maxStrokeRatio: 1.85 }
    );

    // --- 7. Conditional Shoulder Hardpoint Mounts (`hasShoulderMounts` structure knob) ---
    const drumGeo = makeLatheProfile([
        [0, 0], [L.rShoulder, 0], [L.rShoulder, 0.14 * S], [L.rShoulder * 0.78, 0.18 * S],
        [L.rShoulder * 0.78, 0.24 * S], [0, 0.24 * S]
    ], 16);
    if (hasShoulderMounts) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const trunnion = makeMesh(`shoulder_trunnion_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.34 * S * B, 0.03 * S, 2, 2.55)), matFrame);
            trunnion.position.set(sgn * (L.torsoW * 0.5 + 0.08 * S), L.shoulderY, 0);
            const drum = makeMesh(`shoulder_drum_${tag}`, drumGeo, matChrome);
            drum.rotation.z = -sgn * Math.PI * 0.5;
            drum.position.set(sgn * (L.torsoW * 0.5 + 0.16 * S), L.shoulderY, 0);
            const pauldron = markNamedPart(makeMesh(`shoulder_shield_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.32 * S, 0.48 * S * B, 0.038 * S, 2, 2.55)), matArmor));
            pauldron.position.set(sgn * (L.torsoW * 0.5 + 0.26 * S), L.shoulderY + 0.11 * S, 0);
            pauldron.rotation.z = -sgn * 0.22;
            turretYaw.add(trunnion, drum, pauldron);
            makeStrutBetween(`shoulder_brace_${tag}`, [sgn * (L.torsoW * 0.44), L.chestCenterY - 0.14 * S, 0], [sgn * (L.torsoW * 0.5 + 0.22 * S), L.shoulderY - 0.10 * S, 0], [0.036 * S, 0.030 * S], matFrame, { parent: turretYaw });
        }
    } else {
        for (const sgn of [-1, 1]) {
            const cap = makeMesh(`shoulder_cap_${sgn > 0 ? 'l' : 'r'}`, drumGeo, matChrome);
            cap.scale.set(0.75, 0.45, 0.75);
            cap.rotation.z = -sgn * Math.PI * 0.5;
            cap.position.set(sgn * (L.torsoW * 0.5 + 0.01 * S), L.shoulderY, 0);
            turretYaw.add(cap);
        }
    }
    drumGeo.dispose();

    // --- 8. Standard Sockets & Analytical Colliders ---
    addSocket('port_a', animGroup, [-0.76 * S, L.baseH + 0.10 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.76 * S, L.baseH + 0.10 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('head_top', turretYaw, [0, L.neckY + 0.09 * S, -0.02 * S * B], [0, 0, 0], { accepts: ['helmet'] });
    addSocket('back_mount', turretYaw, [0, L.chestCenterY + 0.12 * S, -(L.torsoD * 0.5 + 0.30 * S * B)], [0, Math.PI, 0], { accepts: ['backpack'] });
    addSocket('shoulder_mount_r', turretYaw, [-(L.torsoW * 0.5 + (hasShoulderMounts ? 0.36 * S : 0.12 * S)), L.shoulderY + 0.18 * S, 0], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider(baseSlab, { name: 'col_jig_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_torso_frame', type: 'box', parentNode: turretYaw, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}