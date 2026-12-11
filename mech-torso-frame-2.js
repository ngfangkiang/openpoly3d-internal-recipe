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
    affordances: ['rotary_machinery', 'cockpit_hatch', 'pipe_ports', 'modular_mech_frame'],
    sceneTags: ['mech', 'torso', 'frame', 'chassis', 'factory', 'scifi', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'factory_prototype', options: ['factory_prototype', 'tactical_titanium', 'crimson_command'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        torsoBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasArmorPlating: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Factory Prototype',
            values: { colorway: 'factory_prototype', accentColor: '', torsoBulk: 1.0, hasArmorPlating: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Skeletal Frame',
            values: { colorway: 'tactical_titanium', accentColor: '', torsoBulk: 0.85, hasArmorPlating: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Command Chassis',
            values: { colorway: 'crimson_command', accentColor: '', torsoBulk: 1.2, hasArmorPlating: true, openAmount: 0.0, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Bay Inspection',
            values: { colorway: 'factory_prototype', accentColor: '#00E5FF', torsoBulk: 1.05, hasArmorPlating: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Exposed Heavy Core',
            values: { colorway: 'tactical_titanium', accentColor: '#FF9E2C', torsoBulk: 1.1, hasArmorPlating: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mech_hydraulic_arm', 'mech_biped_leg_assembly', 'hangar_gantry_crane', 'fusion_reactor_core'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        buildTelescopingPiston, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['factory_prototype', 'tactical_titanium', 'crimson_command'], 'factory_prototype');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const torsoBulk = clamp(options.torsoBulk, 0.85, 1.2, 1.0);
    const hasArmorPlating = options.hasArmorPlating !== undefined ? Boolean(options.hasArmorPlating) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, torsoBulk, hasArmorPlating, openAmount, nightMode, scale: S });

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
        factory_prototype: { armor: '#D69A3A', trim: '#3D4654', frame: '#2B313B', chrome: '#C2CEDB', base: '#252930', glow: '#00E5FF' },
        tactical_titanium: { armor: '#9AA7B5', trim: '#4A5D4E', frame: '#262C35', chrome: '#CFD8E3', base: '#22262D', glow: '#FF9E2C' },
        crimson_command: { armor: '#B8333D', trim: '#D4A24C', frame: '#232730', chrome: '#C8D2DC', base: '#20242B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.factory_prototype;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bulk: torsoBulk,
        baseW: 1.62 * S,
        baseH: 0.16 * S,
        baseD: 1.44 * S,
        riserW: 1.08 * S,
        riserH: 0.14 * S,
        riserD: 0.96 * S,
        slewY: 0.30 * S,
        rSlew: 0.36 * S,
        waistY: 0.40 * S,
        abdomenH: 0.38 * S,
        chestY: 0.86 * S,
        chestW: 1.12 * S * torsoBulk,
        chestH: 0.84 * S,
        chestD: 0.86 * S * torsoBulk,
        shoulderX: 0.72 * S * torsoBulk,
        shoulderY: 1.06 * S,
        rDrum: 0.19 * S,
        rNeck: 0.22 * S,
        neckY: 1.32 * S,
        hatchHingeY: 1.18 * S,
        hatchHingeZ: 0.43 * S * torsoBulk,
        hatchW: 0.56 * S * torsoBulk,
        hatchH: 0.58 * S,
        packZ: -0.52 * S * torsoBulk,
        reactorY: 0.94 * S,
        rRotor: 0.19 * S,
        rCore: 0.11 * S,
        rNozzle: 0.13 * S,
        rFlange: 0.14 * S,
        decalRes: roleProfile.decalRes || 512
    });

    const matBase = makeMat('mat_mech_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matFrame = makeMat('mat_mech_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.54, hdrMetalness: 0.86
    });
    const matArmor = makeMat('mat_mech_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.26, metalness: 0.24, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_mech_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.38, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matChrome = makeMat('mat_mech_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRotor = makeMat('mat_mech_rotor', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matDrum = makeMat('mat_mech_drum', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_mech_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_mech_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.factory_prototype;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mech_armor) matByName.mat_mech_armor.color.set(p.armor);
        if (matByName.mat_mech_trim) matByName.mat_mech_trim.color.set(p.trim);
        if (matByName.mat_mech_frame) matByName.mat_mech_frame.color.set(p.frame);
        if (matByName.mat_mech_drum) matByName.mat_mech_drum.color.set(p.trim);
        if (matByName.mat_mech_glow) {
            matByName.mat_mech_glow.color.set(g);
            setDayEmissive(matByName.mat_mech_glow, g, 0.35);
            setNightEmissive(matByName.mat_mech_glow, g, 1.55);
        }
    });

    // ---- 1. Static Assembly Pedestal & Umbilical Ports (Strictly below waist slew ring) ----
    const baseSlab = markNamedPart(makeMesh(
        'frame_pedestal_base',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const riserBlock = markNamedPart(makeMesh(
        'frame_turntable_riser',
        bakeConvexEdgeHighlight(makeRoundedBox(L.riserW, L.riserH, L.riserD, 0.028 * S, 2, 2.55)),
        matFrame
    ));
    riserBlock.position.set(0, L.baseH + L.riserH * 0.5 - 0.01 * S, 0);
    animGroup.add(riserBlock);

    const clampGeo = makeRoundedBox(0.18 * S, 0.06 * S, 0.18 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.05 * S, 0.04 * S, 0.05 * S, 0.01 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const clampMesh = makeMesh(`base_clamp_${tag}`, clampGeo, matTrim);
            clampMesh.position.set(sx * (L.baseW * 0.40), L.baseH + 0.018 * S, sz * (L.baseD * 0.38));
            const boltMesh = makeMesh(`base_bolt_${tag}`, boltGeo, matChrome);
            boltMesh.position.set(sx * (L.baseW * 0.40), L.baseH + 0.052 * S, sz * (L.baseD * 0.38));
            animGroup.add(clampMesh, boltMesh);
        }
    }
    clampGeo.dispose();
    boltGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [L.rFlange, 0], [L.rFlange, 0.04 * S],
        [L.rFlange * 0.72, 0.04 * S], [L.rFlange * 0.72, 0.16 * S],
        [L.rFlange * 0.58, 0.16 * S], [0, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`umbilical_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matTrim);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.riserW * 0.5 - 0.02 * S), L.baseH + L.riserH * 0.5, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const slewGeo = makeLatheProfile([
        [0, 0], [L.rSlew, 0], [L.rSlew, 0.065 * S],
        [L.rSlew * 0.88, 0.095 * S], [L.rSlew * 0.78, 0.12 * S], [0, 0.12 * S]
    ], 20);
    const slewRing = markNamedPart(makeMesh('waist_slew_ring', slewGeo, matChrome));
    slewRing.position.set(0, L.baseH + L.riserH - 0.02 * S, 0);
    animGroup.add(slewRing);
    slewGeo.dispose();

    // ---- 2. Rotating Waist & Skeletal Mech Torso Frame (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.waistY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const waistHubGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rSlew * 0.82, -0.02 * S], [L.rSlew * 0.74, 0.14 * S], [0, 0.14 * S]
    ], 18);
    turretYaw.add(markNamedPart(makeMesh('waist_gimbal_hub', waistHubGeo, matFrame)));
    waistHubGeo.dispose();

    const spineCore = markNamedPart(makeMesh(
        'torso_spine_column',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S * L.bulk, L.abdomenH + 0.18 * S, 0.44 * S * L.bulk, 0.035 * S, 2, 2.55)),
        matFrame
    ));
    spineCore.position.set(0, L.abdomenH * 0.5 + 0.06 * S, -0.02 * S);
    turretYaw.add(spineCore);

    for (let i = 0; i < 3; i++) {
        const segW = (0.56 - i * 0.04) * S * L.bulk;
        const segD = (0.52 - i * 0.02) * S * L.bulk;
        const rib = makeMesh(
            `abdomen_vertebra_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(segW, 0.085 * S, segD, 0.018 * S, 2, 2.5)),
            i === 1 ? matTrim : matArmor
        );
        rib.position.set(0, 0.14 * S + i * 0.115 * S, 0.03 * S);
        turretYaw.add(rib);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `waist_actuator_${tag}`,
            [sgn * 0.28 * S * L.bulk, 0.06 * S, 0.14 * S],
            [sgn * 0.36 * S * L.bulk, 0.54 * S, 0.08 * S],
            [0.042 * S, 0.032 * S],
            matChrome,
            { parent: turretYaw, embed: 0.025 * S }
        );
        makeStrutBetween(
            `waist_rear_strut_${tag}`,
            [sgn * 0.24 * S * L.bulk, 0.06 * S, -0.18 * S],
            [sgn * 0.32 * S * L.bulk, 0.56 * S, -0.24 * S],
            [0.046 * S, 0.036 * S],
            matFrame,
            { parent: turretYaw, embed: 0.025 * S }
        );
    }

    // Main Thoracic Core Block
    const chestCore = markNamedPart(makeMesh(
        'torso_thorax_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chestW, L.chestH, L.chestD, 0.055 * S, 2, 2.55, 1.14)),
        matFrame
    ));
    chestCore.position.set(0, L.chestY, 0);
    turretYaw.add(chestCore);

    // Recessed Front Cockpit Bay + Pilot Seat & HUD Console
    const bayOuterW = L.hatchW + 0.06 * S;
    const bayOuterH = L.hatchH + 0.04 * S;
    const cockpitBay = markNamedPart(makeMesh(
        'cockpit_recess_bay',
        makeRecessedPanel(bayOuterW, bayOuterH, 0.26 * S, 0.045 * S, 0.20 * S, 0.014 * S),
        matFrame
    ));
    cockpitBay.position.set(0, L.chestY + 0.02 * S, L.chestD * 0.5 - 0.10 * S);
    turretYaw.add(cockpitBay);

    const seatBase = makeMesh('cockpit_seat_cushion', makeRoundedBox(0.28 * S, 0.08 * S, 0.18 * S, 0.018 * S, 1, 2.5), matTrim);
    seatBase.position.set(0, L.chestY - 0.15 * S, L.chestD * 0.5 - 0.11 * S);
    const seatBack = makeMesh('cockpit_seat_backrest', makeRoundedBox(0.26 * S, 0.32 * S, 0.07 * S, 0.018 * S, 1, 2.5), matTrim);
    seatBack.position.set(0, L.chestY + 0.02 * S, L.chestD * 0.5 - 0.17 * S);
    turretYaw.add(seatBase, seatBack);

    const hudHousing = makeMesh('cockpit_hud_console', makeRoundedBox(0.32 * S, 0.14 * S, 0.05 * S, 0.01 * S, 1, 2.5), matFrame);
    hudHousing.position.set(0, L.chestY - 0.08 * S, L.chestD * 0.5 - 0.01 * S);
    hudHousing.rotation.x = -0.35;
    turretYaw.add(hudHousing);

    const matHudDecal = makeCanvasDecal('mat_cockpit_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('CORE: ONLINE', 24, 62, w - 48);
        ctx2d.fillStyle = '#E6F1FF';
        ctx2d.font = '24px monospace';
        ctx2d.fillText('SYNC 98.4% // HYD OK', 24, 110, w - 48);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('cockpit_hud_screen', hudHousing, matHudDecal, [0.28 * S, 0.10 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: turretYaw
    });

    // Upper Collar Yoke & Neck Gimbal Turret Ring
    const collarYoke = markNamedPart(makeMesh(
        'torso_collar_yoke',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chestW * 0.88, 0.16 * S, L.chestD * 0.78, 0.032 * S, 2, 2.55)),
        matTrim
    ));
    collarYoke.position.set(0, L.neckY - 0.06 * S, -0.02 * S);
    turretYaw.add(collarYoke);

    const neckRingGeo = makeLatheProfile([
        [0, 0], [L.rNeck, 0], [L.rNeck, 0.07 * S],
        [L.rNeck * 0.84, 0.11 * S], [L.rNeck * 0.68, 0.11 * S], [0, 0.11 * S]
    ], 18);
    const neckRing = markNamedPart(makeMesh('neck_gimbal_ring', neckRingGeo, matChrome));
    neckRing.position.set(0, L.neckY, 0.02 * S);
    turretYaw.add(neckRing);
    neckRingGeo.dispose();

    const neckSensor = makeMesh('neck_optical_core', makeRoundedBox(0.14 * S, 0.09 * S, 0.12 * S, 0.02 * S, 1, 2.5), matFrame);
    neckSensor.position.set(0, L.neckY + 0.12 * S, 0.03 * S);
    const neckLens = makeMesh('neck_optical_lens', makeRoundedBox(0.09 * S, 0.05 * S, 0.03 * S, 0.01 * S, 1, 2.5), matGlow, false);
    neckLens.position.set(0, L.neckY + 0.12 * S, 0.09 * S);
    turretYaw.add(neckSensor, neckLens);

    // Structural Rib Trusses (always visible, especially prominent when hasArmorPlating is false)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let r = 0; r < 3; r++) {
            const truss = makeMesh(
                `side_rib_truss_${tag}_${r + 1}`,
                makeRoundedBox(0.12 * S, 0.075 * S, L.chestD * 0.74, 0.016 * S, 1, 2.5),
                r === 1 ? matChrome : matTrim
            );
            truss.position.set(sgn * (L.chestW * 0.50 + 0.02 * S), L.chestY - 0.20 * S + r * 0.18 * S, -0.02 * S);
            turretYaw.add(truss);
        }
        const sideVent = makeMesh(
            `chest_intake_${tag}`,
            makeRecessedPanel(0.12 * S, 0.24 * S, 0.34 * S, 0.024 * S, 0.05 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matFrame
        );
        sideVent.position.set(sgn * (L.chestW * 0.50 + 0.04 * S), L.chestY + 0.22 * S, 0.06 * S);
        turretYaw.add(sideVent);
    }

    // ---- 3. Articulated Front Cockpit Hatch + Telescoping Hydraulic Piston ----
    const cockpitPivot = markNamedPart(mountPivotAtLocal('cockpit_pivot', turretYaw, [0, L.hatchHingeY, L.hatchHingeZ], {
        role: 'cockpit_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const cockpitOffset = makeOffsetGroup(cockpitPivot, 'cockpit_hatch_offset', { rot: [-openAmount * 1.15, 0, 0] });

    const hatchDoor = markNamedPart(makeMesh(
        'cockpit_armored_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, L.hatchH, 0.10 * S, 0.026 * S, 2, 2.55, 0.94)),
        hasArmorPlating ? matArmor : matTrim
    ));
    hatchDoor.position.set(0, -L.hatchH * 0.5, 0.045 * S);
    cockpitOffset.add(hatchDoor);

    const visorSlit = makeMesh('cockpit_visor_slit', makeRoundedBox(L.hatchW * 0.64, 0.055 * S, 0.03 * S, 0.01 * S, 1, 2.5), matGlow, false);
    visorSlit.position.set(0, -0.11 * S, 0.095 * S);
    const visorGlass = makeMesh('cockpit_visor_glass', makeRoundedBox(L.hatchW * 0.68, 0.075 * S, 0.02 * S, 0.008 * S, 1, 2.5), matGlass, false);
    visorGlass.position.set(0, -0.11 * S, 0.108 * S);
    cockpitOffset.add(visorSlit, visorGlass);

    for (const sgn of [-1, 1]) {
        const knuckle = makeMesh(`hatch_hinge_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.08 * S, 0.10 * S, 0.016 * S, 1, 2.5), matChrome);
        knuckle.position.set(sgn * (L.hatchW * 0.34), 0, 0.02 * S);
        cockpitOffset.add(knuckle);
    }

    const matStencil = makeCanvasDecal('mat_hatch_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1A1F28';
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = '#F2C94C';
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(24 + i * 76, h - 42, 42, 18);
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('MK-IV // 07', 36, 98, w - 72);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('TORSO FRAME UNIT', 38, 148, w - 76);
    }, { width: L.decalRes, height: 224, transparent: true });
    mountSurfaceDecal('hatch_unit_stencil', hatchDoor, matStencil, [L.hatchW * 0.72, 0.20 * S], {
        face: '+z', offsetUV: [0, -0.06 * S], surfaceOffset: 0.0045 * S, parent: cockpitOffset
    });

    buildTelescopingPiston(
        'cockpit_hatch_piston',
        turretYaw, [L.hatchW * 0.38, L.chestY - 0.12 * S, L.chestD * 0.5 - 0.04 * S],
        cockpitOffset, [L.hatchW * 0.36, -L.hatchH * 0.56, 0.01 * S],
        [0.026 * S, 0.016 * S],
        { cylinder: matFrame, rod: matChrome },
        { maxStrokeRatio: 1.85 }
    );

    // ---- 4. Articulated Left & Right Shoulder Servo Gimbals (pauldron_l/r_pivot) ----
    const drumGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rDrum * 0.88, -0.14 * S], [L.rDrum, -0.10 * S],
        [L.rDrum, 0.10 * S], [L.rDrum * 0.88, 0.14 * S], [0, 0.14 * S]
    ], 18);
    drumGeo.rotateZ(-Math.PI * 0.5);

    const shoulderPivots = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pPivot = markNamedPart(mountPivotAtLocal(`pauldron_${tag}_pivot`, turretYaw, [sgn * L.shoulderX, L.shoulderY, 0], {
            role: `pauldron_${tag}`, order: 'XYZ', axes: ['z'],
            limitsDeg: { z: sgn > 0 ? [-10, 40] : [-40, 10] }
        }));
        shoulderPivots[tag] = pPivot;

        const yoke = makeMesh(`shoulder_yoke_${tag}`, makeRoundedBox(0.24 * S, 0.26 * S, 0.36 * S, 0.03 * S, 2, 2.5), matFrame);
        yoke.position.set(-sgn * 0.08 * S, 0, 0);
        const drum = markNamedPart(makeMesh(`shoulder_servo_drum_${tag}`, drumGeo, matDrum));
        drum.position.set(sgn * 0.06 * S, 0, 0);
        const mountCap = makeMesh(`shoulder_mount_cap_${tag}`, makeRoundedBox(0.08 * S, 0.18 * S, 0.18 * S, 0.02 * S, 1, 2.5), matChrome);
        mountCap.position.set(sgn * 0.21 * S, 0, 0);
        pPivot.add(yoke, drum, mountCap);

        if (hasArmorPlating) {
            const pauldron = markNamedPart(makeMesh(
                `shoulder_pauldron_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.30 * S, 0.62 * S * L.bulk, 0.048 * S, 2, 2.55, 0.90)),
                matArmor
            ));
            pauldron.position.set(sgn * 0.10 * S, 0.16 * S, 0);
            pauldron.rotation.z = -sgn * 0.18;
            const pauldronTrim = makeMesh(
                `shoulder_trim_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.10 * S, 0.54 * S * L.bulk, 0.02 * S, 1, 2.5)),
                matTrim
            );
            pauldronTrim.position.set(sgn * 0.16 * S, 0.28 * S, 0);
            pauldronTrim.rotation.z = -sgn * 0.18;
            pPivot.add(pauldron, pauldronTrim);
        }
    }
    drumGeo.dispose();

    // Conditional Outer Chest & Collar Armor Plating
    if (hasArmorPlating) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pecPlate = markNamedPart(makeMesh(
                `chest_pectoral_plate_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * L.bulk, 0.56 * S, 0.16 * S, 0.032 * S, 2, 2.55)),
                matArmor
            ));
            pecPlate.position.set(sgn * (L.hatchW * 0.5 + 0.13 * S * L.bulk), L.chestY + 0.04 * S, L.chestD * 0.5 - 0.02 * S);
            pecPlate.rotation.y = sgn * 0.16;

            const collarGuard = makeMesh(
                `collar_armor_guard_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.18 * S, 0.42 * S * L.bulk, 0.028 * S, 2, 2.55)),
                matArmor
            );
            collarGuard.position.set(sgn * 0.34 * S * L.bulk, L.neckY + 0.04 * S, -0.02 * S);
            turretYaw.add(pecPlate, collarGuard);
        }
    }

    // ---- 5. Hero Asymmetry: Left Tactical Comms Mast & Right Diagnostic Gauge ----
    const mastBase = makeMesh('comms_mast_base', makeRoundedBox(0.14 * S, 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.5), matFrame);
    mastBase.position.set(0.36 * S * L.bulk, L.neckY + 0.12 * S, -0.22 * S * L.bulk);
    const mastRod = makeMesh('comms_mast_rod', makeRoundedBox(0.032 * S, 0.52 * S, 0.032 * S, 0.008 * S, 1, 2.6), matChrome);
    mastRod.position.set(0.36 * S * L.bulk, L.neckY + 0.38 * S, -0.22 * S * L.bulk);
    const mastBeacon = makeMesh('comms_mast_beacon', makeRoundedBox(0.055 * S, 0.055 * S, 0.055 * S, 0.018 * S, 1, 2.5), matGlow, false);
    mastBeacon.position.set(0.36 * S * L.bulk, L.neckY + 0.65 * S, -0.22 * S * L.bulk);
    turretYaw.add(mastBase, mastRod, mastBeacon);

    const gaugeDialGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.04 * S], [0.08 * S, 0.048 * S], [0, 0.048 * S]
    ], 16);
    gaugeDialGeo.rotateX(Math.PI * 0.5);
    const gaugePod = makeMesh('diag_pressure_gauge_pod', gaugeDialGeo, matChrome);
    gaugePod.position.set(-0.36 * S * L.bulk, L.chestY - 0.28 * S, L.chestD * 0.5 - 0.01 * S);
    turretYaw.add(gaugePod);
    gaugeDialGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_diag_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.78, h * 0.30);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('diag_gauge_face', gaugePod, matDialDecal, [0.14 * S, 0.14 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYaw
    });

    // ---- 6. Back-3/4 Polish: Dorsal Fusion Reactor Core, Spinning Turbine & Thrusters ----
    const reactorPack = markNamedPart(makeMesh(
        'reactor_backpack_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S * L.bulk, 0.68 * S, 0.34 * S, 0.042 * S, 2, 2.55)),
        hasArmorPlating ? matTrim : matFrame
    ));
    reactorPack.position.set(0, L.reactorY, L.packZ);
    turretYaw.add(reactorPack);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYaw, [0, L.reactorY + 0.18 * S, L.packZ - 0.10 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const coreGeo = makeLatheProfile([
        [0, -0.10 * S], [L.rCore, -0.10 * S], [L.rCore, 0.10 * S], [0, 0.10 * S]
    ], 14);
    corePivot.add(markNamedPart(makeMesh('fusion_energy_core', coreGeo, matGlow, false)));
    coreGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [0, L.reactorY - 0.08 * S, L.packZ - 0.19 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hubGeo = makeLatheProfile([
        [0, -0.05 * S], [0.065 * S, -0.05 * S], [0.065 * S, 0.05 * S], [0, 0.05 * S]
    ], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('reactor_fan_hub', hubGeo, matFrame));
    hubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.055 * S, L.rRotor * 0.86, 0.022 * S, 0.006 * S, 1, 2.5);
    for (let b = 0; b < 6; b++) {
        const ang = (b * Math.PI * 2) / 6;
        const blade = makeMesh(`reactor_fan_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(Math.cos(ang) * L.rRotor * 0.52, Math.sin(ang) * L.rRotor * 0.52, 0);
        blade.rotation.z = ang - Math.PI * 0.5;
        blade.rotation.y = 0.32;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    const shroudGeo = new THREE.TorusGeometry(L.rRotor + 0.025 * S, 0.024 * S, 8, 20);
    const shroud = makeMesh('reactor_fan_shroud', shroudGeo, matChrome);
    shroud.position.set(0, L.reactorY - 0.08 * S, L.packZ - 0.19 * S);
    turretYaw.add(shroud);
    shroudGeo.dispose();

    const nozzleGeo = makeLatheProfile([
        [0, 0], [L.rNozzle * 0.65, 0], [L.rNozzle * 0.85, 0.14 * S],
        [L.rNozzle, 0.24 * S], [L.rNozzle * 0.78, 0.24 * S], [0, 0.18 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const nozzle = makeMesh(`reactor_thruster_${sgn > 0 ? 'l' : 'r'}`, nozzleGeo, matFrame);
        nozzle.position.set(sgn * 0.26 * S * L.bulk, L.reactorY - 0.30 * S, L.packZ - 0.08 * S);
        nozzle.rotation.x = Math.PI * 0.82;
        turretYaw.add(nozzle);
    }
    nozzleGeo.dispose();

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.riserW * 0.5 + 0.14 * S), L.baseH + L.riserH * 0.5, 0], [0, -Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('port_b', animGroup, [L.riserW * 0.5 + 0.14 * S, L.baseH + L.riserH * 0.5, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('shoulder_mount_l', shoulderPivots.l, [0.24 * S, 0, 0], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('shoulder_mount_r', shoulderPivots.r, [-0.24 * S, 0, 0], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('back_mount', turretYaw, [0, L.reactorY, L.packZ - 0.22 * S], [0, Math.PI, 0], {
        accepts: ['backpack']
    });

    addAutoCollider([baseSlab, riserBlock], { name: 'col_pedestal_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([chestCore, spineCore, collarYoke], { name: 'col_torso_core', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(reactorPack, { name: 'col_reactor_pack', type: 'box', parentNode: turretYaw, layer: 'mechanism' });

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