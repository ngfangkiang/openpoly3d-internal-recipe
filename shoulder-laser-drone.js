// Asset: shoulder_laser_drone | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (backpack + articulated over-shoulder laser drone) | Rig: hinge_mechanism
// Host-envelope clearance via evalWearableClearance + conformed straps + zeroed 6-pivot kinematic chain

export const meta = {
    id: 'shoulder_laser_drone',
    name: 'Shoulder Laser Drone',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'articulated_turret', 'detachable_cell'],
    sceneTags: ['scifi', 'drone', 'laser', 'shoulder_cannon', 'backpack', 'wearable', 'cyberpunk'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'stealth_onyx', 'vanguard_cobalt'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        hasHoverPods: { type: 'boolean', group: 'structure', default: true },
        deployAmount: { type: 'number', group: 'state', default: 0.6, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Patrol', values: { colorway: 'orbital_white', pauldronsTier: 2, strapMode: 'worn', hasHoverPods: true, deployAmount: 0.6, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stowed Stealth', values: { colorway: 'stealth_onyx', pauldronsTier: 1, strapMode: 'tucked', hasHoverPods: false, deployAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Vanguard', values: { colorway: 'vanguard_cobalt', pauldronsTier: 3, strapMode: 'worn', hasHoverPods: true, deployAmount: 1.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Overdrive', values: { colorway: 'stealth_onyx', pauldronsTier: 2, strapMode: 'worn', hasHoverPods: true, deployAmount: 0.8, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Drone Dock Only', values: { colorway: 'vanguard_cobalt', pauldronsTier: 1, strapMode: 'tucked', hasHoverPods: true, deployAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_visor_helm', 'plasma_pulse_carbine', 'exo_thruster_wings', 'laser_muzzle_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'stealth_onyx', 'vanguard_cobalt'], 'orbital_white');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const hasHoverPods = options.hasHoverPods !== undefined ? Boolean(options.hasHoverPods) : true;
    const deployAmount = clamp(options.deployAmount, 0.0, 1.0, 0.6);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, strapMode, hasHoverPods, deployAmount, nightMode, scale: S });

    const PALETTES = {
        orbital_white: { primary: '#E8EDF2', dark: '#363E48', metal: '#9AA7B4', strap: '#454C56', core: '#00E5FF', badgeBg: '#232A34' },
        stealth_onyx: { primary: '#3A414A', dark: '#232830', metal: '#6E7885', strap: '#2D323A', core: '#FF3B6B', badgeBg: '#191D24' },
        vanguard_cobalt: { primary: '#2F6FD6', dark: '#283242', metal: '#B8C4D0', strap: '#3E4652', core: '#FF9E2C', badgeBg: '#1B283C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper' });
    const clr = evalWearableClearance('backpack', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const torsoHalfW = (clr.torsoHalfW || 0.21) * S;
    const shoulderBridgeY = (clr.shoulderBridgeY || 0.22) * S;
    const backClearZ = Math.max(0.032 * S, (clr.backClearZ || 0.036) * S);
    const packW = 0.28 * S;
    const packH = 0.34 * S;
    const packD = 0.13 * S;
    const armLen1 = 0.19 * S;
    const armLen2 = 0.16 * S;
    const droneW = 0.16 * S;
    const droneH = 0.12 * S;
    const droneL = 0.24 * S;

    const L = strictLayout({
        S,
        torsoHalfW,
        shoulderBridgeY,
        backClearZ,
        packW,
        packH,
        packD,
        swayAnchorY: 0.12 * S,
        swayAnchorZ: backClearZ * 0.5,
        packCenterY: -0.05 * S,
        packCenterZ: backClearZ + packD * 0.5,
        armBaseX: packW * 0.44,
        armBaseY: packH * 0.36,
        armBaseZ: backClearZ + packD * 0.48,
        armLen1,
        armLen2,
        armOutX: Math.max(0.08 * S, torsoHalfW - packW * 0.44 + 0.065 * S + (pauldronsTier - 1) * 0.025 * S),
        armRiseY: Math.max(0.16 * S, shoulderBridgeY - 0.12 * S + 0.09 * S),
        droneW,
        droneH,
        droneL,
        barrelLen: 0.14 * S,
        barrelTipZ: droneL * 0.46 + 0.14 * S,
        rBarrel: 0.026 * S,
        rCore: 0.044 * S,
        rOptic: 0.022 * S,
        rPod: 0.028 * S,
        strapMode,
        hasHoverPods
    });

    const matArmor = makeMat('mat_armor_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.35, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matDark = makeMat('mat_chassis_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.78, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_frame_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matStrap = makeMat('mat_strap_webbing', 'cloth_accent', {
        color: pal.strap, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_optic_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matCore = makeMat('mat_laser_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('mat_decal_badge', (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.core;
        ctx.fillRect(22, 24, 28, h - 48);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px monospace';
        ctx.fillText('SLD-04', 66, 72, w - 84);
        ctx.font = 'bold 24px monospace';
        ctx.fillStyle = '#B8C4D0';
        ctx.fillText('LASER DRONE', 66, 110, w - 84);
        ctx.fillStyle = pal.core;
        for (let i = 0; i < 6; i++) {
            ctx.fillRect(66 + i * 26, 128, 18, 14);
        }
    }, {
        width: 256, height: 160, roughness: 0.36, metalness: 0.10, transparent: false,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.10,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        if (matByName.mat_armor_primary) matByName.mat_armor_primary.color.set(p.primary);
        if (matByName.mat_chassis_dark) matByName.mat_chassis_dark.color.set(p.dark);
        if (matByName.mat_frame_metal) matByName.mat_frame_metal.color.set(p.metal);
        if (matByName.mat_strap_webbing) matByName.mat_strap_webbing.color.set(p.strap);
        if (matByName.mat_laser_core) {
            matByName.mat_laser_core.color.set(p.core);
            setDayEmissive(matByName.mat_laser_core, p.core, 0.32);
            setNightEmissive(matByName.mat_laser_core, p.core, 1.55);
        }
        if (matByName.mat_decal_badge) {
            setDayEmissive(matByName.mat_decal_badge, p.core, 0.10);
            setNightEmissive(matByName.mat_decal_badge, p.core, 0.55);
        }
    });

    // ---- 1. Back-Mount Interface Plate & Conformed Harness Straps (on animGroup) ----
    const mountPlate = markNamedPart(makeMesh('back_mount_plate', makeRoundedBox(L.packW * 0.82, L.packH * 0.80, 0.032 * S, 0.010 * S, 2, 2.4), matDark));
    mountPlate.position.set(0, 0.06 * S, 0.016 * S);
    animGroup.add(mountPlate);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const anchorUpper = makeMesh(`harness_clasp_top_${tag}`, makeRoundedBox(0.044 * S, 0.038 * S, 0.026 * S, 0.008 * S, 2, 2.4), matMetal);
        anchorUpper.position.set(sgn * 0.095 * S, 0.175 * S, 0.022 * S);
        const anchorLower = makeMesh(`harness_clasp_bot_${tag}`, makeRoundedBox(0.042 * S, 0.034 * S, 0.026 * S, 0.008 * S, 2, 2.4), matMetal);
        anchorLower.position.set(sgn * 0.105 * S, -0.055 * S, 0.022 * S);
        animGroup.add(anchorUpper, anchorLower);

        if (L.strapMode === 'worn') {
            const strapGeo = makeTorsoConformedStrap(
                clr,
                [sgn * 0.095 * S, 0.175 * S, 0.018 * S],
                [sgn * 0.105 * S, -0.055 * S, 0.018 * S],
                { mode: 'over_shoulder', strapWidth: 0.038 * S, strapThick: 0.010 * S, clearance: 0.014 * S }
            );
            animGroup.add(makeMesh(`shoulder_strap_${tag}`, strapGeo, matStrap));
        } else {
            const tuckedLoop = makeMesh(`tucked_strap_loop_${tag}`, makeTaperedTube(
                [[sgn * 0.095 * S, 0.175 * S, 0.022 * S], [sgn * 0.125 * S, 0.06 * S, 0.028 * S], [sgn * 0.105 * S, -0.055 * S, 0.022 * S]],
                [0.012 * S, 0.014 * S, 0.012 * S], 10, 6, { profile: 'strap', aspect: 0.45 }
            ), matStrap);
            animGroup.add(tuckedLoop);
        }
    }

    // ---- 2. Dorsal Power Pack Body (under pack_sway_pivot) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayAnchorY, L.swayAnchorZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const packCoreChassis = markNamedPart(makeMesh('pack_chassis_main', makeRoundedBox(L.packW, L.packH, L.packD, 0.022 * S, 2, 2.45, 0.92), matArmor));
    packCoreChassis.position.set(0, L.packCenterY, L.packCenterZ);
    packSwayPivot.add(packCoreChassis);

    const upperCowlPts = [[-L.packW * 0.46, 0], [L.packW * 0.46, 0], [L.packW * 0.36, 0.085 * S], [-L.packW * 0.36, 0.085 * S]];
    const upperCowl = makeMesh('pack_upper_cowl', makeBeveledExtrude(upperCowlPts, L.packD * 0.84, 0.012 * S, { cornerRadius: 0.014 * S }), matDark);
    upperCowl.position.set(0, L.packCenterY + L.packH * 0.44, L.packCenterZ - 0.006 * S);
    packSwayPivot.add(upperCowl);

    const dorsalRecess = makeMesh('pack_reactor_bay', makeRecessedPanel(L.packW * 0.62, L.packH * 0.42, 0.028 * S, 0.018 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }), matDark);
    dorsalRecess.position.set(0, L.packCenterY + 0.045 * S, L.packCenterZ + L.packD * 0.5 + 0.008 * S);
    packSwayPivot.add(dorsalRecess);

    const lowerPlate = makeMesh('pack_lower_armor', makeRoundedBox(L.packW * 0.78, L.packH * 0.28, 0.026 * S, 0.010 * S, 2, 2.4), matArmor);
    lowerPlate.position.set(0, L.packCenterY - L.packH * 0.30, L.packCenterZ + L.packD * 0.5 + 0.008 * S);
    packSwayPivot.add(lowerPlate);

    mountSurfaceDecal('pack_id_decal', lowerPlate, matBadge, [L.packW * 0.54, L.packH * 0.19], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: packSwayPivot
    });

    // Twin top heat-sink fins & back-side rivets
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`pack_vent_fin_${i}`, makeRoundedBox(0.018 * S, 0.024 * S, L.packD * 0.62, 0.004 * S, 2, 2.3), matMetal);
        fin.position.set((-0.048 + i * 0.048) * S, L.packCenterY + L.packH * 0.44 + 0.088 * S, L.packCenterZ - 0.006 * S);
        packSwayPivot.add(fin);
    }
    for (const [rx, ry] of [[-0.105, 0.09], [0.105, 0.09], [-0.105, -0.17], [0.105, -0.17]]) {
        const bolt = makeMesh(`pack_bolt_${rx > 0 ? 'r' : 'l'}_${ry > 0 ? 't' : 'b'}`, makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.010 * S], [0.007 * S, 0.014 * S], [0, 0.014 * S]], 6), matMetal);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(rx * S, L.packCenterY + ry * S, L.packCenterZ + L.packD * 0.5 - 0.002 * S);
        packSwayPivot.add(bolt);
    }

    // ---- 3. Spinning Fusion Core (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', packSwayPivot, [0, L.packCenterY + 0.045 * S, L.packCenterZ + L.packD * 0.5 + 0.014 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRing = makeMesh('reactor_ring_shroud', makeLatheProfile([
        [0, -0.010 * S], [L.rCore * 1.15, -0.010 * S], [L.rCore * 1.25, 0.004 * S],
        [L.rCore * 1.05, 0.014 * S], [L.rCore * 0.72, 0.014 * S], [0, 0.006 * S]
    ], 14), matMetal);
    coreRing.rotation.x = Math.PI * 0.5;
    const coreLens = makeMesh('reactor_core_orb', makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.68, 1)), matCore, false);
    coreLens.scale.set(1, 1, 0.55);
    coreLens.position.set(0, 0, 0.008 * S);
    corePivot.add(coreRing, coreLens);

    // ---- 4. Asymmetric Left Quick-Swap Plasma Cell (pouch_slide_pivot) & Comms Antenna ----
    const pouchSlidePivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', packSwayPivot, [-L.packW * 0.54, L.packCenterY - 0.02 * S, L.packCenterZ + 0.005 * S], {
        role: 'pouch_slide', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [0, 0.09 * S] }, defaultOpenRatio: 0
    }));
    const cellOffset = makeOffsetGroup(pouchSlidePivot, 'cell_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
    const cellBody = makeMesh('plasma_cell_body', makeLatheProfile([
        [0, -0.09 * S], [0.028 * S, -0.09 * S], [0.032 * S, -0.075 * S], [0.032 * S, 0.075 * S],
        [0.026 * S, 0.09 * S], [0, 0.09 * S]
    ], 12), matDark);
    const cellCapTop = makeMesh('plasma_cell_cap_top', makeLatheProfile([
        [0, 0.072 * S], [0.036 * S, 0.072 * S], [0.036 * S, 0.096 * S], [0.022 * S, 0.104 * S], [0, 0.104 * S]
    ], 10), matMetal);
    const cellGlowBand = makeMesh('plasma_cell_charge_ring', makeLatheProfile([
        [0, -0.018 * S], [0.035 * S, -0.018 * S], [0.035 * S, 0.018 * S], [0, 0.018 * S]
    ], 12), matCore, false);
    cellOffset.add(cellBody, cellCapTop, cellGlowBand);

    const cellDockBracket = makeMesh('plasma_cell_dock', makeRoundedBox(0.048 * S, 0.13 * S, 0.068 * S, 0.010 * S, 2, 2.4), matMetal);
    cellDockBracket.position.set(-L.packW * 0.49, L.packCenterY - 0.02 * S, L.packCenterZ + 0.005 * S);
    packSwayPivot.add(cellDockBracket);

    const antennaBase = makeMesh('comms_antenna_base', makeRoundedBox(0.032 * S, 0.042 * S, 0.032 * S, 0.008 * S, 2, 2.4), matMetal);
    antennaBase.position.set(-L.packW * 0.40, L.packCenterY + L.packH * 0.48, L.packCenterZ - 0.02 * S);
    const antennaMast = makeMesh('comms_antenna_mast', makeTaperedTube(
        [[-L.packW * 0.40, L.packCenterY + L.packH * 0.49, L.packCenterZ - 0.02 * S],
        [-L.packW * 0.46, L.packCenterY + L.packH * 0.49 + 0.19 * S, L.packCenterZ - 0.035 * S]],
        [0.009 * S, 0.004 * S], 8, 6
    ), matDark);
    const antennaTip = makeMesh('comms_antenna_beacon', makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)), matCore, false);
    antennaTip.position.set(-L.packW * 0.46, L.packCenterY + L.packH * 0.49 + 0.195 * S, L.packCenterZ - 0.035 * S);
    packSwayPivot.add(antennaBase, antennaMast, antennaTip);

    // ---- 5. Right Shoulder Gantry Pylon & Articulated Arm (arm_base_pivot) ----
    const pylonBase = makeMesh('gantry_pylon_base', makeRoundedBox(0.072 * S, 0.11 * S, 0.088 * S, 0.014 * S, 2, 2.4), matMetal);
    pylonBase.position.set(L.armBaseX, L.packCenterY + L.packH * 0.36, L.packCenterZ + 0.005 * S);
    packSwayPivot.add(pylonBase);

    const powerConduit = makeMesh('gantry_power_conduit', makeTaperedTube([
        [0.055 * S, L.packCenterY + 0.06 * S, L.packCenterZ + L.packD * 0.42],
        [L.armBaseX * 0.82, L.packCenterY + L.packH * 0.28, L.packCenterZ + L.packD * 0.48],
        [L.armBaseX, L.packCenterY + L.packH * 0.38, L.packCenterZ + 0.02 * S]
    ], [0.012 * S, 0.012 * S, 0.011 * S], 10, 8), matDark);
    packSwayPivot.add(powerConduit);

    const armBasePivot = markNamedPart(mountPivotAtLocal('arm_base_pivot', packSwayPivot, [L.armBaseX, L.packCenterY + L.packH * 0.40, L.packCenterZ + 0.005 * S], {
        role: 'gantry_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 30], z: [-35, 25] }
    }));
    const deployAngleZ = -0.18 + (1.0 - deployAmount) * 0.28;
    const deployAngleX = -0.10 * deployAmount;
    const armDeployOffset = makeOffsetGroup(armBasePivot, 'arm_deploy_offset', { rot: [deployAngleX, 0, deployAngleZ], pos: [0, 0, 0] });

    const elbowPos = [L.armOutX * 0.65, L.armRiseY * 0.58, 0.022 * S];
    const wristPos = [L.armOutX, L.armRiseY, 0.036 * S];

    const armKnuckleBase = makeMesh('arm_knuckle_base', makeLatheProfile([
        [0, -0.032 * S], [0.032 * S, -0.032 * S], [0.036 * S, 0], [0.032 * S, 0.032 * S], [0, 0.032 * S]
    ], 12), matMetal);
    armKnuckleBase.rotation.x = Math.PI * 0.5;
    armDeployOffset.add(armKnuckleBase);

    makeStrutBetween('arm_lower_beam', [0, 0, 0], elbowPos, [0.022 * S, 0.018 * S], matDark, { embed: 0.015 * S, radialSeg: 8, parent: armDeployOffset });
    makeStrutBetween('arm_lower_hydraulic', [0.018 * S, -0.025 * S, 0.016 * S], [elbowPos[0] + 0.014 * S, elbowPos[1] - 0.012 * S, elbowPos[2] + 0.014 * S], [0.009 * S, 0.007 * S], matMetal, { embed: 0.012 * S, radialSeg: 6, parent: armDeployOffset });

    const armElbowJoint = makeMesh('arm_elbow_joint', makeRoundedBox(0.056 * S, 0.056 * S, 0.062 * S, 0.014 * S, 2, 2.4), matArmor);
    armElbowJoint.position.set(elbowPos[0], elbowPos[1], elbowPos[2]);
    armDeployOffset.add(armElbowJoint);

    makeStrutBetween('arm_upper_beam', elbowPos, wristPos, [0.019 * S, 0.016 * S], matMetal, { embed: 0.015 * S, radialSeg: 8, parent: armDeployOffset });

    const gimbalPedestal = makeMesh('drone_gimbal_pedestal', makeLatheProfile([
        [0, -0.026 * S], [0.030 * S, -0.026 * S], [0.034 * S, 0.006 * S], [0.028 * S, 0.020 * S], [0, 0.020 * S]
    ], 12), matDark);
    gimbalPedestal.position.set(wristPos[0], wristPos[1], wristPos[2]);
    armDeployOffset.add(gimbalPedestal);

    // ---- 6. Shoulder Laser Drone Turret & Pod (drone_yaw_pivot -> drone_pitch_pivot) ----
    const droneYawPivot = markNamedPart(mountPivotAtLocal('drone_yaw_pivot', armDeployOffset, [wristPos[0], wristPos[1] + 0.024 * S, wristPos[2]], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const yokePts = [[-0.052 * S, 0], [0.052 * S, 0], [0.060 * S, 0.058 * S], [0.042 * S, 0.058 * S], [0.038 * S, 0.018 * S], [-0.038 * S, 0.018 * S], [-0.042 * S, 0.058 * S], [-0.060 * S, 0.058 * S]];
    const gimbalYoke = makeMesh('drone_gimbal_yoke', makeBeveledExtrude(yokePts, 0.042 * S, 0.006 * S, { cornerRadius: 0.006 * S }), matMetal);
    gimbalYoke.position.set(0, -0.006 * S, 0);
    droneYawPivot.add(gimbalYoke);

    const dronePitchPivot = markNamedPart(mountPivotAtLocal('drone_pitch_pivot', droneYawPivot, [0, 0.054 * S, 0], {
        role: 'turret_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 35] }
    }));
    const aimPitchX = -0.08 + (1.0 - deployAmount) * 0.24;
    const droneAimOffset = makeOffsetGroup(dronePitchPivot, 'drone_aim_offset', { rot: [aimPitchX, 0, 0], pos: [0, 0, 0] });

    // Primary aerodynamic drone chassis
    const droneBody = markNamedPart(makeMesh('drone_chassis_body', makeRoundedBox(L.droneW, L.droneH, L.droneL, 0.024 * S, 2, 2.5, 0.90), matArmor));
    droneAimOffset.add(droneBody);

    const droneBelly = makeMesh('drone_belly_frame', makeRoundedBox(L.droneW * 0.76, L.droneH * 0.42, L.droneL * 0.84, 0.012 * S, 2, 2.4), matDark);
    droneBelly.position.set(0, -L.droneH * 0.36, -0.006 * S);
    droneAimOffset.add(droneBelly);

    const dorsalFinPts = [[-0.012 * S, 0], [0.012 * S, 0], [0.008 * S, 0.048 * S], [-0.008 * S, 0.048 * S]];
    const dorsalFin = makeMesh('drone_dorsal_sensor_fin', makeBeveledExtrude(dorsalFinPts, L.droneL * 0.56, 0.004 * S, { cornerRadius: 0.004 * S }), matDark);
    dorsalFin.position.set(0, L.droneH * 0.44, -0.018 * S);
    droneAimOffset.add(dorsalFin);

    const dorsalLed = makeMesh('drone_dorsal_status_led', makeRoundedBox(0.012 * S, 0.010 * S, L.droneL * 0.36, 0.003 * S, 2, 2.3), matCore, false);
    dorsalLed.position.set(0, L.droneH * 0.44 + 0.048 * S, -0.018 * S);
    droneAimOffset.add(dorsalLed);

    // Coaxial Laser Accelerator Barrel & 3-Prong Collimator Shroud
    const barrelOuter = markNamedPart(makeMesh('laser_barrel_shroud', makeLatheProfile([
        [0, 0], [L.rBarrel * 1.45, 0], [L.rBarrel * 1.45, 0.036 * S], [L.rBarrel * 1.18, 0.048 * S],
        [L.rBarrel * 1.18, L.barrelLen * 0.72], [L.rBarrel * 1.32, L.barrelLen * 0.78],
        [L.rBarrel * 1.24, L.barrelLen], [L.rBarrel * 0.82, L.barrelLen], [0, L.barrelLen * 0.88]
    ], 16), matMetal));
    barrelOuter.rotation.x = Math.PI * 0.5;
    barrelOuter.position.set(0, 0.004 * S, L.droneL * 0.42);
    droneAimOffset.add(barrelOuter);

    const emitterCore = makeMesh('laser_emitter_lens', makeLatheProfile([
        [0, 0], [L.rBarrel * 0.76, 0], [L.rBarrel * 0.72, 0.014 * S], [0, 0.020 * S]
    ], 14), matCore, false);
    emitterCore.rotation.x = Math.PI * 0.5;
    emitterCore.position.set(0, 0.004 * S, L.droneL * 0.42 + L.barrelLen * 0.88);
    droneAimOffset.add(emitterCore);

    const barrelRing = makeMesh('laser_cooling_coil', makeLatheProfile([
        [0, 0], [L.rBarrel * 1.32, 0], [L.rBarrel * 1.32, 0.022 * S], [0, 0.022 * S]
    ], 14), matCore, false);
    barrelRing.rotation.x = Math.PI * 0.5;
    barrelRing.position.set(0, 0.004 * S, L.droneL * 0.42 + L.barrelLen * 0.48);
    droneAimOffset.add(barrelRing);

    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI * 0.5;
        const prong = makeMesh(`laser_collimator_prong_${i}`, makeRoundedBox(0.012 * S, 0.014 * S, 0.052 * S, 0.003 * S, 2, 2.3), matDark);
        prong.position.set(Math.cos(ang) * L.rBarrel * 1.18, 0.004 * S + Math.sin(ang) * L.rBarrel * 1.18, L.droneL * 0.42 + L.barrelLen * 0.92);
        prong.rotation.z = ang;
        droneAimOffset.add(prong);
    }

    // Asymmetric Outboard Targeting Optic Pod
    const opticHousing = makeMesh('drone_optic_housing', makeRoundedBox(0.054 * S, 0.056 * S, 0.11 * S, 0.012 * S, 2, 2.4), matDark);
    opticHousing.position.set(L.droneW * 0.56, 0.018 * S, L.droneL * 0.14);
    const opticGlass = makeMesh('drone_optic_lens', makeLatheProfile([
        [0, 0], [L.rOptic, 0], [L.rOptic * 0.92, 0.012 * S], [0, 0.018 * S]
    ], 14), matGlass, false);
    opticGlass.rotation.x = Math.PI * 0.5;
    opticGlass.position.set(L.droneW * 0.56, 0.018 * S, L.droneL * 0.14 + 0.050 * S);
    const opticReticle = makeMesh('drone_optic_sensor', makeFaceted(new THREE.OctahedronGeometry(L.rOptic * 0.45, 0)), matCore, false);
    opticReticle.position.set(L.droneW * 0.56, 0.018 * S, L.droneL * 0.14 + 0.048 * S);
    droneAimOffset.add(opticHousing, opticGlass, opticReticle);

    // Rear Heat-Sink Stack & Micro-Exhaust (back_34 & top_down detail)
    const rearExhaust = makeMesh('drone_rear_exhaust', makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.032 * S, 0.026 * S], [0.022 * S, 0.032 * S], [0, 0.024 * S]
    ], 12), matMetal);
    rearExhaust.rotation.x = -Math.PI * 0.5;
    rearExhaust.position.set(0, -0.008 * S, -L.droneL * 0.46);
    const rearGlow = makeMesh('drone_rear_exhaust_core', makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.018 * S, 0.010 * S], [0, 0.010 * S]
    ], 10), matCore, false);
    rearGlow.rotation.x = -Math.PI * 0.5;
    rearGlow.position.set(0, -0.008 * S, -L.droneL * 0.46 - 0.018 * S);
    droneAimOffset.add(rearExhaust, rearGlow);

    for (const sgn of [-1, 1]) {
        const rearFin = makeMesh(`drone_rear_fin_${sgn < 0 ? 'l' : 'r'}`, makeRoundedBox(0.012 * S, 0.068 * S, 0.046 * S, 0.004 * S, 2, 2.3), matDark);
        rearFin.position.set(sgn * L.droneW * 0.34, 0.012 * S, -L.droneL * 0.44);
        droneAimOffset.add(rearFin);
    }

    // Optional Twin Hover-Stabilizer Thruster Pods (structure knob: hasHoverPods)
    if (L.hasHoverPods) {
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const podX = sgn * (L.droneW * 0.64);
            const podY = -0.024 * S;
            const podZ = -0.026 * S;
            makeStrutBetween(`hover_pod_pylon_${tag}`, [sgn * L.droneW * 0.42, podY + 0.010 * S, podZ], [podX, podY, podZ], [0.011 * S, 0.009 * S], matMetal, { embed: 0.012 * S, radialSeg: 6, parent: droneAimOffset });
            const podShell = makeMesh(`hover_pod_shell_${tag}`, makeRoundedBox(0.048 * S, 0.056 * S, 0.115 * S, 0.014 * S, 2, 2.5), matArmor);
            podShell.position.set(podX, podY, podZ);
            const podNozzle = makeMesh(`hover_pod_nozzle_${tag}`, makeLatheProfile([
                [0, 0], [L.rPod * 0.92, 0], [L.rPod * 0.74, -0.028 * S], [0, -0.020 * S]
            ], 12), matDark);
            podNozzle.position.set(podX, podY - 0.024 * S, podZ);
            const podGlow = makeMesh(`hover_pod_glow_${tag}`, makeLatheProfile([
                [0, 0], [L.rPod * 0.56, 0], [L.rPod * 0.48, -0.012 * S], [0, -0.012 * S]
            ], 10), matCore, false);
            podGlow.position.set(podX, podY - 0.036 * S, podZ);
            droneAimOffset.add(podShell, podNozzle, podGlow);
        }
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('muzzle_fx', droneAimOffset, [0, 0.004 * S, L.barrelTipZ + 0.015 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx', droneAimOffset, [0, -0.008 * S, -L.droneL * 0.54], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addCollider({
        name: 'col_pack_chassis', type: 'box', parentNode: packSwayPivot,
        center: [0, L.packCenterY, L.packCenterZ],
        halfExtents: [L.packW * 0.58, L.packH * 0.56, L.packD * 0.62], layer: 'equipment'
    });
    addCollider({
        name: 'col_gantry_arm', type: 'box', parentNode: armBasePivot,
        center: [L.armOutX * 0.5, L.armRiseY * 0.5, 0.02 * S],
        halfExtents: [L.armOutX * 0.55 + 0.03 * S, L.armRiseY * 0.55 + 0.03 * S, 0.05 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_laser_drone', type: 'box', parentNode: droneYawPivot,
        center: [0, 0.054 * S, 0.04 * S],
        halfExtents: [L.droneW * (L.hasHoverPods ? 0.85 : 0.68), L.droneH * 0.72, (L.droneL + L.barrelLen) * 0.52], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}