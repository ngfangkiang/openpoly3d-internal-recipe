// Asset: mech_armored_torso | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'mech_armored_torso',
    name: 'Mech Armored Torso',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.15,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'openable_cockpit', 'modular_mech_torso', 'pipe_ports'],
    sceneTags: ['mech', 'torso', 'armor', 'scifi', 'space', 'cockpit', 'reactor', 'mecha'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'titan_cobalt',
            options: ['titan_cobalt', 'vanguard_olive', 'crimson_ace']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasShoulderPod: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Titan Cobalt Torso',
            values: { colorway: 'titan_cobalt', accentColor: '', armorBulk: 1.0, hasShoulderPod: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Recon Chassis',
            values: { colorway: 'vanguard_olive', accentColor: '', armorBulk: 0.85, hasShoulderPod: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Siege Cuirass',
            values: { colorway: 'crimson_ace', accentColor: '', armorBulk: 1.2, hasShoulderPod: true, openAmount: 0.0, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Bay Open Hatch',
            values: { colorway: 'titan_cobalt', accentColor: '#00E5FF', armorBulk: 1.05, hasShoulderPod: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Vanguard Core',
            values: { colorway: 'vanguard_olive', accentColor: '#FF9E2C', armorBulk: 1.1, hasShoulderPod: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mech_articulated_arm', 'mech_walker_legs', 'mech_sensor_head', 'mech_thruster_backpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titan_cobalt', 'vanguard_olive', 'crimson_ace'], 'titan_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorBulk = clamp(options.armorBulk, 0.85, 1.2, 1.0);
    const hasShoulderPod = options.hasShoulderPod !== undefined ? Boolean(options.hasShoulderPod) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armorBulk, hasShoulderPod, openAmount, nightMode, scale: S });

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
        titan_cobalt: { armor: '#2F5FA8', trim: '#DCE4EC', frame: '#2E343E', gear: '#D4A24C', base: '#252932', glow: '#00E5FF', podTip: '#C93B4B' },
        vanguard_olive: { armor: '#556B45', trim: '#C8B998', frame: '#2B3038', gear: '#B8C4D0', base: '#23272E', glow: '#FF9E2C', podTip: '#D4A24C' },
        crimson_ace: { armor: '#B8333D', trim: '#EEF2F6', frame: '#242830', gear: '#D4A24C', base: '#1E222A', glow: '#FF3B6B', podTip: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.titan_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const B = armorBulk;
    const L = strictLayout({
        S,
        B,
        baseW: 1.08 * S,
        baseH: 0.14 * S,
        baseD: 0.94 * S,
        waistY: 0.34 * S,
        rWaist: 0.36 * S,
        abH: 0.34 * S,
        chestW: 1.08 * S * B,
        chestH: 0.56 * S,
        chestD: 0.62 * S * B,
        chestY: 0.62 * S,
        rCore: 0.125 * S,
        coreY: 0.34 * S,
        coreZ: 0.31 * S * B + 0.055 * S,
        hatchHingeY: 0.83 * S,
        hatchHingeZ: 0.355 * S * B,
        rNeck: 0.21 * S,
        neckY: 0.90 * S,
        shoulderX: 0.58 * S * B,
        shoulderY: 0.72 * S,
        rShoulder: 0.145 * S,
        pauldronX: 0.60 * S * B,
        pauldronY: 0.88 * S,
        packZ: -(0.35 * S * B + 0.14 * S),
        rNozzle: 0.115 * S,
        rGauge: 0.095 * S
    });

    const matArmor = makeMat('mat_torso_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.26,
        metalness: 0.26,
        hdrMetalness: 0.48,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_torso_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.34,
        metalness: 0.20,
        microKind: 'carbon_weave'
    });
    const matFrame = makeMat('mat_torso_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matGear = makeMat('mat_torso_gear', 'metal_hardware', {
        color: pal.gear,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matBase = makeMat('mat_torso_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04
    });
    const matPodTip = makeMat('mat_torso_pod_tip', 'cloth_accent', {
        color: pal.podTip,
        roughness: 0.36,
        metalness: 0.18
    });
    const matGlass = makeMat('mat_torso_optic_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.64,
        depthWrite: false
    });
    const matGlow = makeMat('mat_torso_reactor_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.6 : 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titan_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_torso_armor) matByName.mat_torso_armor.color.set(p.armor);
        if (matByName.mat_torso_trim) matByName.mat_torso_trim.color.set(p.trim);
        if (matByName.mat_torso_gear) matByName.mat_torso_gear.color.set(p.gear);
        if (matByName.mat_torso_pod_tip) matByName.mat_torso_pod_tip.color.set(p.podTip);
        if (matByName.mat_torso_reactor_glow) {
            matByName.mat_torso_reactor_glow.color.set(g);
            setDayEmissive(matByName.mat_torso_reactor_glow, g, 0.38);
            setNightEmissive(matByName.mat_torso_reactor_glow, g, 1.6);
        }
    });

    const matHatchDecal = makeCanvasDecal('mat_torso_hatch_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#F4B942';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, h - 56);
            ctx2d.lineTo(i * 64 + 34, h - 56);
            ctx2d.lineTo(i * 64 + 14, h - 18);
            ctx2d.lineTo(i * 64 - 20, h - 18);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#EEF5FB';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 24, w - 48, h - 96);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 96px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RX-09', w * 0.5, h * 0.34, w - 72);
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillStyle = '#F4B942';
        ctx2d.fillText('ARMOR CORE', w * 0.5, h * 0.58, w - 72);
    }, { width: 512, height: 384, roughness: 0.38, metalness: 0.10 });

    const matHudDecal = makeCanvasDecal('mat_torso_cockpit_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1724';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.48, w * 0.22, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SYS ONLINE', w * 0.5, h * 0.85, w - 40);
    }, {
        width: 256,
        height: 256,
        transparent: false,
        roughness: 0.14,
        metalness: 0.08,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_torso_rear_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.18,
        metalness: 0.08,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.2,
        nightUseAccent: true
    });

    // 1. Base Docking Plinth & Waist Slew Ring (Static on animGroup)
    const basePlinth = markNamedPart(makeMesh(
        'torso_dock_plinth',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.12 * S, 0.20 * S, 0.022 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const footClamp = makeMesh(`dock_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matFrame);
            footClamp.position.set(sx * 0.45 * S, 0.06 * S, sz * 0.39 * S);
            animGroup.add(footClamp);
        }
    }
    clampGeo.dispose();

    const slewGeo = makeLatheProfile([
        [0, 0.11 * S],
        [L.rWaist * 1.12, 0.11 * S],
        [L.rWaist * 1.12, 0.18 * S],
        [L.rWaist * 0.96, 0.22 * S],
        [L.rWaist * 0.96, 0.31 * S],
        [L.rWaist * 0.84, 0.35 * S],
        [0, 0.35 * S]
    ], 18);
    const waistSlew = markNamedPart(makeMesh('waist_slew_ring', slewGeo, matFrame));
    animGroup.add(waistSlew);
    slewGeo.dispose();

    const trimRingGeo = makeLatheProfile([
        [0, 0.17 * S],
        [L.rWaist * 1.03, 0.17 * S],
        [L.rWaist * 1.03, 0.225 * S],
        [0, 0.225 * S]
    ], 18);
    animGroup.add(makeMesh('waist_slew_collar', trimRingGeo, matGear));
    trimRingGeo.dispose();

    // 2. Rotating Armored Torso Yaw Assembly (turret_yaw_pivot)
    const torsoYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.waistY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    }));

    // Abdomen Core & Segmented Plates
    const abdomenCore = markNamedPart(makeMesh(
        'torso_abdomen_core',
        makeRoundedBox(0.58 * S * B, L.abH, 0.50 * S * B, 0.04 * S, 2, 2.5),
        matFrame
    ));
    abdomenCore.position.set(0, 0.16 * S, 0);
    torsoYaw.add(abdomenCore);

    const abPlateBot = makeMesh(
        'abdomen_armor_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S * B, 0.12 * S, 0.10 * S, 0.02 * S, 2, 2.55)),
        matArmor
    );
    abPlateBot.position.set(0, 0.10 * S, 0.24 * S * B);
    const abPlateTop = makeMesh(
        'abdomen_armor_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S * B, 0.13 * S, 0.11 * S, 0.022 * S, 2, 2.55)),
        matTrim
    );
    abPlateTop.position.set(0, 0.22 * S, 0.255 * S * B);
    torsoYaw.add(abPlateBot, abPlateTop);

    for (const sgn of [-1, 1]) {
        const rib = makeMesh(
            `abdomen_flank_guard_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.24 * S, 0.38 * S * B, 0.022 * S, 2, 2.55)),
            matArmor
        );
        rib.position.set(sgn * (0.31 * S * B), 0.17 * S, -0.02 * S);
        torsoYaw.add(rib);
    }

    // Inner Exo-Frame Ribcage & Chamfered V-Tapered Outer Cuirass
    const chestFrame = markNamedPart(makeMesh(
        'torso_inner_frame',
        makeRoundedBox(0.96 * S * B, 0.62 * S, 0.66 * S * B, 0.045 * S, 2, 2.5),
        matFrame
    ));
    chestFrame.position.set(0, 0.60 * S, -0.02 * S);
    torsoYaw.add(chestFrame);

    const chestArmor = markNamedPart(makeMesh(
        'torso_outer_cuirass',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chestW, L.chestH, L.chestD, 0.055 * S, {
            segments: 2,
            smoothness: 2.5,
            taper: 1.14,
            taperAnchor: 'bottom'
        })),
        matArmor
    ));
    chestArmor.position.set(0, L.chestY, -0.02 * S);
    torsoYaw.add(chestArmor);

    // Pectoral Glacis Side Plates & Lateral Cooling Intakes
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pecPlate = makeMesh(
            `chest_glacis_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * B, 0.40 * S, 0.14 * S, 0.028 * S, 2, 2.55)),
            matTrim
        );
        pecPlate.position.set(sgn * (0.42 * S * B), 0.63 * S, 0.26 * S * B);
        pecPlate.rotation.y = sgn * 0.24;
        torsoYaw.add(pecPlate);

        const sideIntake = makeMesh(
            `chest_side_intake_${tag}`,
            makeRecessedPanel(0.10 * S, 0.26 * S, 0.34 * S * B, 0.024 * S, 0.045 * S, 0.008 * S, {
                upAxis: sgn > 0 ? '+x' : '-x'
            }),
            matFrame
        );
        sideIntake.position.set(sgn * (L.chestW * 0.5 + 0.025 * S), 0.56 * S, -0.02 * S);
        torsoYaw.add(sideIntake);

        // Shoulder BJD Drum Sockets
        const drumGeo = makeLatheProfile([
            [0, 0],
            [L.rShoulder, 0],
            [L.rShoulder, 0.14 * S],
            [L.rShoulder * 0.82, 0.18 * S],
            [0, 0.18 * S]
        ], 14);
        const drum = markNamedPart(makeMesh(`shoulder_drum_${tag}`, drumGeo, matFrame));
        drum.rotation.z = -sgn * Math.PI * 0.5;
        drum.position.set(sgn * (L.shoulderX - 0.10 * S), L.shoulderY, -0.02 * S);
        torsoYaw.add(drum);
        drumGeo.dispose();
    }

    // 3. Recessed Cockpit Bay + Opening Armored Chest Hatch (lid_pivot)
    const cockpitBay = markNamedPart(makeMesh(
        'cockpit_recess_bay',
        makeRecessedPanel(0.56 * S * B, 0.42 * S, 0.16 * S, 0.036 * S, 0.095 * S, 0.012 * S, { upAxis: '+z' }),
        matFrame
    ));
    cockpitBay.position.set(0, 0.62 * S, 0.275 * S * B);
    torsoYaw.add(cockpitBay);

    const hudBack = makeMesh(
        'cockpit_hud_console',
        makeRoundedBox(0.36 * S * B, 0.22 * S, 0.04 * S, 0.008 * S, 1, 2.5),
        matFrame
    );
    hudBack.position.set(0, 0.62 * S, 0.275 * S * B - 0.01 * S);
    torsoYaw.add(hudBack);
    mountSurfaceDecal('cockpit_hud_screen', hudBack, matHudDecal, [0.30 * S * B, 0.18 * S], {
        face: '+z',
        surfaceOffset: 0.005 * S,
        parent: torsoYaw
    });

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', torsoYaw, [0, L.hatchHingeY, L.hatchHingeZ], {
        role: 'cockpit_hatch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));
    const hatchOffset = makeOffsetGroup(lidPivot, 'cockpit_hatch_offset', { rot: [-openAmount * 1.15, 0, 0] });

    const hatchDoor = markNamedPart(makeMesh(
        'cockpit_hatch_armor',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S * B, 0.40 * S, 0.08 * S, 0.024 * S, 2, 2.55)),
        matArmor
    ));
    hatchDoor.position.set(0, -0.20 * S, 0.045 * S);
    hatchOffset.add(hatchDoor);

    mountSurfaceDecal('cockpit_hatch_stencil', hatchDoor, matHatchDecal, [0.42 * S * B, 0.30 * S], {
        face: '+z',
        offsetUV: [0, 0.02 * S],
        surfaceOffset: 0.005 * S,
        parent: hatchOffset
    });

    const hatchSlit = makeMesh(
        'cockpit_visor_slit',
        makeRoundedBox(0.30 * S * B, 0.045 * S, 0.03 * S, 0.008 * S, 1, 2.5),
        matGlow,
        false
    );
    hatchSlit.position.set(0, -0.06 * S, 0.082 * S);
    hatchOffset.add(hatchSlit);

    for (const sgn of [-1, 1]) {
        const handle = makeMesh(
            `cockpit_grab_handle_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.032 * S, 0.14 * S, 0.045 * S, 0.008 * S, 1, 2.5),
            matGear
        );
        handle.position.set(sgn * (0.24 * S * B), -0.22 * S, 0.085 * S);
        hatchOffset.add(handle);
    }

    // 4. Spinning Sternum Reactor Core (rotor_pivot)
    const coreBezelGeo = makeLatheProfile([
        [0, 0],
        [L.rCore * 1.24, 0],
        [L.rCore * 1.24, 0.055 * S],
        [L.rCore * 1.06, 0.075 * S],
        [0, 0.075 * S]
    ], 16);
    coreBezelGeo.rotateX(Math.PI * 0.5);
    const coreBezel = makeMesh('reactor_core_bezel', coreBezelGeo, matFrame);
    coreBezel.position.set(0, L.coreY, L.coreZ - 0.045 * S);
    torsoYaw.add(coreBezel);
    coreBezelGeo.dispose();

    const reactorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', torsoYaw, [0, L.coreY, L.coreZ], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const irisCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(10, L.rCore, L.rCore * 0.76, 0.48),
        0.042 * S,
        0.008 * S,
        { axis: 'z', bevelSegments: 1 }
    ));
    reactorPivot.add(markNamedPart(makeMesh('reactor_iris_gear', irisCogGeo, matGear)));
    irisCogGeo.dispose();

    const coreCrystalGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.62, 1));
    const coreCrystal = markNamedPart(makeMesh('reactor_energy_crystal', coreCrystalGeo, matGlow, false));
    coreCrystal.position.set(0, 0, 0.015 * S);
    reactorPivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    // 5. High Tactical Gorget & Neck Gimbal Collar
    const neckCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rNeck * 1.18, 0],
        [L.rNeck * 1.18, 0.06 * S],
        [L.rNeck * 0.96, 0.11 * S],
        [0, 0.11 * S]
    ], 18);
    const neckCollar = markNamedPart(makeMesh('neck_gimbal_collar', neckCollarGeo, matFrame));
    neckCollar.position.set(0, L.neckY, -0.02 * S);
    torsoYaw.add(neckCollar);
    neckCollarGeo.dispose();

    const neckRingGeo = new THREE.TorusGeometry(L.rNeck * 0.88, 0.018 * S, 8, 18);
    neckRingGeo.rotateX(Math.PI * 0.5);
    const neckRing = makeMesh('neck_status_ring', neckRingGeo, matGear);
    neckRing.position.set(0, L.neckY + 0.105 * S, -0.02 * S);
    torsoYaw.add(neckRing);
    neckRingGeo.dispose();

    for (const sgn of [-1, 1]) {
        const gorget = makeMesh(
            `gorget_cheek_guard_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.34 * S, 0.022 * S, 2, 2.55)),
            matArmor
        );
        gorget.position.set(sgn * (L.rNeck + 0.12 * S), L.neckY + 0.06 * S, 0.02 * S);
        gorget.rotation.z = -sgn * 0.22;
        torsoYaw.add(gorget);
    }

    // 6. Articulated Heavy Shoulder Pauldrons (pauldron_l/r_pivot + Telescoping Pistons)
    const pauldronPivots = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pPivot = markNamedPart(mountPivotAtLocal(`pauldron_${tag}_pivot`, torsoYaw, [sgn * L.pauldronX, L.pauldronY, -0.02 * S], {
            role: `pauldron_${tag}`,
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: sgn > 0 ? { z: [-8, 40] } : { z: [-40, 8] }
        }));
        pauldronPivots[tag] = pPivot;

        const pTop = markNamedPart(makeMesh(
            `pauldron_carapace_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S * B, 0.22 * S, 0.54 * S * B, 0.042 * S, 2, 2.55)),
            matArmor
        ));
        pTop.position.set(sgn * 0.14 * S * B, 0.04 * S, 0);
        pTop.rotation.z = -sgn * 0.18;
        pPivot.add(pTop);

        const pTrim = makeMesh(
            `pauldron_trim_band_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.41 * S * B, 0.075 * S, 0.57 * S * B, 0.016 * S, 2, 2.55)),
            matTrim
        );
        pTrim.position.set(sgn * 0.14 * S * B, -0.04 * S, 0);
        pTrim.rotation.z = -sgn * 0.18;
        pPivot.add(pTrim);

        const pSkirt = makeMesh(
            `pauldron_side_skirt_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.28 * S, 0.46 * S * B, 0.022 * S, 2, 2.55)),
            matArmor
        );
        pSkirt.position.set(sgn * (0.29 * S * B), -0.15 * S, 0);
        pSkirt.rotation.z = sgn * 0.12;
        pPivot.add(pSkirt);

        const pVent = makeMesh(
            `pauldron_top_vent_${tag}`,
            makeRecessedPanel(0.16 * S, 0.07 * S, 0.24 * S, 0.02 * S, 0.03 * S, 0.008 * S, { upAxis: '+y' }),
            matFrame
        );
        pVent.position.set(sgn * 0.12 * S * B, 0.155 * S, 0);
        pPivot.add(pVent);

        buildTelescopingPiston(
            `pauldron_piston_${tag}`,
            torsoYaw,
            [sgn * (L.pauldronX - 0.16 * S), L.pauldronY - 0.04 * S, -0.14 * S],
            pPivot,
            [sgn * 0.12 * S, 0.02 * S, -0.12 * S],
            [0.034 * S, 0.020 * S],
            { cylinder: matFrame, rod: matGear }
        );
    }

    // 7. Hero Asymmetry: Left Sensor Fin + Dual Antenna | Optional Right Shoulder Missile Pod
    const sensorHousing = markNamedPart(makeMesh(
        'left_sensor_fin',
        bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.22 * S, 0.24 * S, 0.022 * S, 2, 2.55)),
        matFrame
    ));
    sensorHousing.position.set(0.16 * S * B, 0.22 * S, 0.08 * S);
    pauldronPivots.l.add(sensorHousing);

    const sensorLens = makeMesh(
        'left_sensor_lens',
        makeRoundedBox(0.08 * S, 0.10 * S, 0.04 * S, 0.012 * S, 1, 2.5),
        matGlass,
        false
    );
    sensorLens.position.set(0.16 * S * B, 0.22 * S, 0.20 * S);
    const sensorDot = makeMesh(
        'left_sensor_emitter',
        new THREE.SphereGeometry(0.028 * S, 10, 8),
        matGlow,
        false
    );
    sensorDot.position.set(0.16 * S * B, 0.22 * S, 0.175 * S);
    const antennaMain = makeMesh(
        'left_comms_antenna_1',
        makeRoundedBox(0.022 * S, 0.44 * S, 0.022 * S, 0.006 * S, 1, 2.5),
        matGear
    );
    antennaMain.position.set(0.14 * S * B, 0.48 * S, -0.02 * S);
    antennaMain.rotation.x = -0.16;
    const antennaSub = makeMesh(
        'left_comms_antenna_2',
        makeRoundedBox(0.018 * S, 0.28 * S, 0.018 * S, 0.005 * S, 1, 2.5),
        matFrame
    );
    antennaSub.position.set(0.20 * S * B, 0.40 * S, -0.05 * S);
    antennaSub.rotation.x = -0.16;
    pauldronPivots.l.add(sensorLens, sensorDot, antennaMain, antennaSub);

    if (hasShoulderPod) {
        const podPylon = makeStrutBetween(
            'shoulder_pod_pylon',
            [-0.36 * S * B, 0.88 * S, -0.24 * S * B],
            [-0.44 * S * B, 1.12 * S, -0.12 * S * B],
            [0.055 * S, 0.045 * S],
            matFrame,
            { parent: torsoYaw }
        );
        void podPylon;

        const missilePod = markNamedPart(makeMesh(
            'right_shoulder_missile_pod',
            makeRecessedPanel(0.32 * S, 0.26 * S, 0.36 * S, 0.032 * S, 0.07 * S, 0.012 * S, { upAxis: '+z' }),
            matArmor
        ));
        missilePod.position.set(-0.46 * S * B, 1.18 * S, -0.06 * S);
        torsoYaw.add(missilePod);

        const tipGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.026 * S, 0.035 * S], [0, 0.065 * S]], 10);
        tipGeo.rotateX(Math.PI * 0.5);
        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < 3; c++) {
                const warhead = makeMesh(`missile_warhead_${r}_${c}`, tipGeo, matPodTip);
                warhead.position.set(
                    -0.46 * S * B + (c - 1) * 0.08 * S,
                    1.18 * S + (r === 0 ? 0.05 * S : -0.05 * S),
                    -0.06 * S + 0.12 * S
                );
                torsoYaw.add(warhead);
            }
        }
        tipGeo.dispose();
    }

    // 8. Back-3/4 Dorsal Thruster Pack, Spinal Radiator Fins & Rear Gauge
    const dorsalPack = markNamedPart(makeMesh(
        'dorsal_thruster_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S * B, 0.54 * S, 0.32 * S, 0.045 * S, 2, 2.55)),
        matFrame
    ));
    dorsalPack.position.set(0, 0.62 * S, L.packZ);
    torsoYaw.add(dorsalPack);

    const dorsalCap = makeMesh(
        'dorsal_pack_armor_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S * B, 0.44 * S, 0.12 * S, 0.032 * S, 2, 2.55)),
        matArmor
    );
    dorsalCap.position.set(0, 0.64 * S, L.packZ - 0.14 * S);
    torsoYaw.add(dorsalCap);

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.036 * S, 0.12 * S, 0.008 * S, 1, 2.55));
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`dorsal_radiator_fin_${f + 1}`, finGeo, matGear);
        fin.position.set(0, 0.48 * S + f * 0.095 * S, L.packZ - 0.22 * S);
        torsoYaw.add(fin);
    }
    finGeo.dispose();

    const nozzleGeo = makeLatheProfile([
        [0, 0],
        [L.rNozzle * 0.65, 0],
        [L.rNozzle * 0.78, -0.08 * S],
        [L.rNozzle, -0.22 * S],
        [L.rNozzle * 0.74, -0.22 * S],
        [0, -0.10 * S]
    ], 14);
    const throatGeo = makeLatheProfile([[0, -0.08 * S], [L.rNozzle * 0.58, -0.08 * S], [L.rNozzle * 0.46, -0.19 * S], [0, -0.19 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const nozzle = markNamedPart(makeMesh(`dorsal_vernier_nozzle_${tag}`, nozzleGeo, matFrame));
        nozzle.position.set(sgn * (0.26 * S * B), 0.46 * S, L.packZ - 0.14 * S);
        nozzle.rotation.x = -0.34;
        torsoYaw.add(nozzle);

        const throat = makeMesh(`dorsal_vernier_throat_${tag}`, throatGeo, matGlow, false);
        throat.position.set(sgn * (0.26 * S * B), 0.46 * S, L.packZ - 0.14 * S);
        throat.rotation.x = -0.34;
        torsoYaw.add(throat);
    }
    nozzleGeo.dispose();
    throatGeo.dispose();

    const gaugeBezelGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 1.12, 0],
        [L.rGauge * 1.12, 0.032 * S],
        [L.rGauge * 0.98, 0.038 * S],
        [0, 0.038 * S]
    ], 16);
    gaugeBezelGeo.rotateX(-Math.PI * 0.5);
    const rearGauge = makeMesh('dorsal_pressure_gauge', gaugeBezelGeo, matGear);
    rearGauge.position.set(0.24 * S * B, 0.78 * S, L.packZ - 0.19 * S);
    torsoYaw.add(rearGauge);
    gaugeBezelGeo.dispose();
    mountSurfaceDecal('dorsal_gauge_face', rearGauge, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: torsoYaw
    });

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', torsoYaw, [-(L.shoulderX + 0.09 * S), L.shoulderY, -0.02 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('port_b', torsoYaw, [L.shoulderX + 0.09 * S, L.shoulderY, -0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('back_mount', torsoYaw, [0, 0.64 * S, L.packZ - 0.24 * S], [0, Math.PI, 0], {
        accepts: ['backpack', 'wings']
    });
    addSocket('shoulder_mount_r', torsoYaw, [-0.46 * S * B, 1.34 * S, -0.06 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('thruster_fx_1', torsoYaw, [0.26 * S * B, 0.28 * S, L.packZ - 0.22 * S], [-0.34, Math.PI, 0], {
        accepts: ['vfx_thruster']
    });
    addSocket('thruster_fx_2', torsoYaw, [-0.26 * S * B, 0.28 * S, L.packZ - 0.22 * S], [-0.34, Math.PI, 0], {
        accepts: ['vfx_thruster']
    });

    addAutoCollider(basePlinth, { name: 'col_torso_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([chestArmor, dorsalPack], { name: 'col_torso_hull', type: 'box', parentNode: torsoYaw, layer: 'mechanism' });
    addAutoCollider(pauldronPivots.l, { name: 'col_pauldron_l', type: 'box', parentNode: pauldronPivots.l, layer: 'mechanism' });
    addAutoCollider(pauldronPivots.r, { name: 'col_pauldron_r', type: 'box', parentNode: pauldronPivots.r, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}