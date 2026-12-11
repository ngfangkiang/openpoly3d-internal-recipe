// Asset: mech_rotary_autocannon | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 5-layer vinyl-chibi heavy mech rotary autocannon with recoil slide, spinning barrel cluster, energy core & underslung ammo drum.
export const meta = {
    id: 'mech_rotary_autocannon',
    name: 'Mech Rotary Autocannon',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'rotary_barrels', 'recoil_slide', 'energy_core'],
    sceneTags: ['weapon', 'autocannon', 'rotary', 'minigun', 'mech', 'scifi', 'heavy_weapon', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titan_gunmetal', options: ['titan_gunmetal', 'hazard_industrial', 'ace_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.46, max: 0.82, step: 0.06 },
        barrelCount: { type: 'select', group: 'structure', default: '6', options: ['4', '6', '8'] },
        hasAmmoDrum: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Valkyrie 6-Barrel',
            values: { colorway: 'titan_gunmetal', accentColor: '', barrelLength: 0.62, barrelCount: '6', hasAmmoDrum: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-Barrel Pod',
            values: { colorway: 'ace_white', accentColor: '', barrelLength: 0.46, barrelCount: '4', hasAmmoDrum: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Siege 8-Barrel Heavy',
            values: { colorway: 'hazard_industrial', accentColor: '', barrelLength: 0.82, barrelCount: '8', hasAmmoDrum: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Overheated Thermal',
            values: { colorway: 'titan_gunmetal', accentColor: '#FF5A1F', barrelLength: 0.68, barrelCount: '6', hasAmmoDrum: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Beltless 8-Barrel Striker',
            values: { colorway: 'ace_white', accentColor: '#00E5FF', barrelLength: 0.56, barrelCount: '8', hasAmmoDrum: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['heavy_assault_mech', 'mech_missile_pod', 'autocannon_ammo_crate', 'tactical_mech_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titan_gunmetal', 'hazard_industrial', 'ace_white'], 'titan_gunmetal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.46, 0.82, 0.62);
    const barrelCountStr = pick(String(options.barrelCount ?? '6'), ['4', '6', '8'], '6');
    const barrelCountNum = Number(barrelCountStr);
    const hasAmmoDrum = options.hasAmmoDrum !== undefined ? Boolean(options.hasAmmoDrum) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        barrelLength,
        barrelCount: barrelCountStr,
        hasAmmoDrum,
        nightMode,
        scale: S
    });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        rarity: 'epic',
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        titan_gunmetal: {
            armor: '#4A5564',
            armorAlt: '#647284',
            frame: '#2B313A',
            barrel: '#B8C4D0',
            brass: '#D4A24C',
            grip: '#262A30',
            glow: '#00E5FF'
        },
        hazard_industrial: {
            armor: '#D8962C',
            armorAlt: '#434A54',
            frame: '#2B3038',
            barrel: '#AEB8C4',
            brass: '#C93B4B',
            grip: '#23262C',
            glow: '#FF9E2C'
        },
        ace_white: {
            armor: '#DCE4EC',
            armorAlt: '#2F6FD6',
            frame: '#343C48',
            barrel: '#C4D0DC',
            brass: '#D4A24C',
            grip: '#2A2F38',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.titan_gunmetal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBarrelVal = barrelCountNum === 8 ? 0.0145 * S : (barrelCountNum === 6 ? 0.0175 * S : 0.021 * S);
    const L = strictLayout({
        S,
        barrelCountNum,
        hasAmmoDrum,
        gripH: 0.165 * S,
        gripW: 0.056 * S,
        gripD: 0.078 * S,
        receiverW: 0.188 * S,
        receiverH: 0.196 * S,
        receiverLen: 0.40 * S,
        receiverBotY: 0.068 * S,
        receiverCenterY: 0.166 * S,
        receiverTopY: 0.264 * S,
        receiverRearZ: -0.14 * S,
        receiverCenterZ: 0.06 * S,
        receiverFrontZ: 0.26 * S,
        motorW: 0.156 * S,
        motorH: 0.164 * S,
        motorLen: 0.23 * S,
        motorCenterZ: -0.225 * S,
        barrelAxisY: 0.168 * S,
        recoilOriginZ: 0.24 * S,
        recoilStroke: 0.055 * S,
        barrelLen: barrelLength * S,
        rCluster: 0.056 * S,
        rBarrel: rBarrelVal,
        rDrum: 0.092 * S,
        drumW: 0.164 * S,
        drumCenterY: -0.012 * S,
        drumCenterZ: 0.185 * S,
        carryHandleY: 0.368 * S,
        carryHandleZ: 0.08 * S,
        railTopY: 0.292 * S,
        railZ: -0.075 * S
    });

    const matArmor = makeMat('mat_ac_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.22, hdrMetalness: 0.36, microKind: 'panel_lines'
    });
    const matArmorAlt = makeMat('mat_ac_armor_alt', 'secondary_trim', {
        color: pal.armorAlt, roughness: 0.40, metalness: 0.24, hdrMetalness: 0.40, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_ac_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matBarrel = makeMat('mat_ac_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_ac_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_ac_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matEmissive = makeMat('mat_ac_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const hudDecalMat = makeCanvasDecal('mat_ac_hud_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('GAU-06', w * 0.5, h * 0.36, w - 36);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('2400 RPM', w * 0.5, h * 0.62, w - 36);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 4 ? glowHex : '#FF5A1F';
            ctx2d.fillRect(36 + i * 30, h * 0.72, 20, 26);
        }
    }, {
        width: 256, height: 256, roughness: 0.22, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    const drumDialMat = makeCanvasDecal('mat_ac_drum_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#1C222B';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.30, -Math.PI * 0.75, Math.PI * 0.45);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6EEF6';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('30MM', cx, cy + 14, w * 0.54);
    }, {
        width: 256, height: 256, roughness: 0.28, metalness: 0.22, clipCircle: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titan_gunmetal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ac_armor) matByName.mat_ac_armor.color.set(p.armor);
        if (matByName.mat_ac_armor_alt) matByName.mat_ac_armor_alt.color.set(p.armorAlt);
        if (matByName.mat_ac_frame) matByName.mat_ac_frame.color.set(p.frame);
        if (matByName.mat_ac_barrel) matByName.mat_ac_barrel.color.set(p.barrel);
        if (matByName.mat_ac_brass) matByName.mat_ac_brass.color.set(p.brass);
        if (matByName.mat_ac_emissive) {
            matByName.mat_ac_emissive.color.set(g);
            setDayEmissive(matByName.mat_ac_emissive, g, 0.35);
            setNightEmissive(matByName.mat_ac_emissive, g, 1.55);
        }
        if (matByName.mat_ac_hud_decal) {
            setDayEmissive(matByName.mat_ac_hud_decal, g, 0.22);
            setNightEmissive(matByName.mat_ac_hud_decal, g, 0.95);
        }
    });

    // ---- 1. Sculpted Pistol Grip & Trigger Assembly (Centered Strictly at [0, 0, 0]) ----
    const gripGroup = markNamedPart(makeGroup('autocannon_grip_group'));
    animGroup.add(gripGroup);

    const gripCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW, L.gripH, L.gripD, 0.016 * S, 2, 2.55));
    const gripCore = makeMesh('grip_handle_core', gripCoreGeo, matGrip);
    gripCore.position.set(0, 0, 0);
    gripGroup.add(gripCore);
    gripCoreGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 1.18, 0.032 * S, L.gripD * 1.16, 0.010 * S, 2, 2.5));
    const pommel = makeMesh('grip_pommel_cap', pommelGeo, matFrame);
    pommel.position.set(0, -L.gripH * 0.5 - 0.004 * S, -0.004 * S);
    gripGroup.add(pommel);
    pommelGeo.dispose();

    const gripCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 1.24, 0.038 * S, L.gripD * 1.26, 0.010 * S, 2, 2.45));
    const gripCollar = makeMesh('grip_upper_collar', gripCollarGeo, matFrame);
    gripCollar.position.set(0, L.gripH * 0.46, 0);
    gripGroup.add(gripCollar);
    gripCollarGeo.dispose();

    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * S, 0.068 * S],
        [0.078 * S, 0.068 * S],
        [0.072 * S, -0.004 * S],
        [0.022 * S, -0.012 * S],
        [0.022 * S, 0.006 * S],
        [0.056 * S, 0.012 * S],
        [0.060 * S, 0.050 * S],
        [0.012 * S, 0.050 * S]
    ], 0.024 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }));
    const trigGuard = makeMesh('grip_trigger_guard', trigGuardGeo, matFrame);
    trigGuard.position.set(0, 0, 0);
    gripGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.036 * S, 0.016 * S, 0.004 * S, 2, 2.4));
    const trigger = makeMesh('grip_trigger_blade', triggerGeo, matBrass);
    trigger.position.set(0, 0.036 * S, 0.044 * S);
    trigger.rotation.x = 0.25;
    gripGroup.add(trigger);
    triggerGeo.dispose();

    // ---- 2. Main Armored Receiver, Side Vents, Casing Deflector & Energy Core ----
    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, L.receiverLen, 0.028 * S, 2, 2.55), 0.12);
    const receiver = markNamedPart(makeMesh('autocannon_receiver_body', receiverGeo, matArmor));
    receiver.position.set(0, L.receiverCenterY, L.receiverCenterZ);
    animGroup.add(receiver);
    receiverGeo.dispose();

    const lowerChassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.84, 0.046 * S, L.receiverLen * 0.92, 0.014 * S, 2, 2.5));
    const lowerChassis = makeMesh('receiver_lower_chassis', lowerChassisGeo, matFrame);
    lowerChassis.position.set(0, L.receiverBotY + 0.010 * S, L.receiverCenterZ);
    animGroup.add(lowerChassis);
    lowerChassisGeo.dispose();

    const topCowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.82, 0.048 * S, L.receiverLen * 0.86, 0.014 * S, 2, 2.5));
    const topCowl = markNamedPart(makeMesh('receiver_top_cowl', topCowlGeo, matArmorAlt));
    topCowl.position.set(0, L.receiverTopY - 0.006 * S, L.receiverCenterZ + 0.008 * S);
    animGroup.add(topCowl);
    topCowlGeo.dispose();

    // Side recessed heat vents (left +X and right -X) proud of receiver flanks
    const sideVentGeoL = makeRecessedPanel(0.024 * S, 0.095 * S, 0.165 * S, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '+x' });
    const sideVentL = makeMesh('receiver_vent_l', sideVentGeoL, matFrame);
    sideVentL.position.set(L.receiverW * 0.5 + 0.008 * S, L.receiverCenterY - 0.012 * S, L.receiverCenterZ + 0.065 * S);
    animGroup.add(sideVentL);
    sideVentGeoL.dispose();

    const sideVentGeoR = makeRecessedPanel(0.024 * S, 0.095 * S, 0.165 * S, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '-x' });
    const sideVentR = makeMesh('receiver_vent_r', sideVentGeoR, matFrame);
    sideVentR.position.set(-L.receiverW * 0.5 - 0.008 * S, L.receiverCenterY - 0.012 * S, L.receiverCenterZ + 0.065 * S);
    animGroup.add(sideVentR);
    sideVentGeoR.dispose();

    // Left-side HUD armor plate + 256px tactical telemetry decal
    const hudPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.112 * S, 0.135 * S, 0.007 * S, 2, 2.5));
    const hudPlate = markNamedPart(makeMesh('receiver_hud_plate', hudPlateGeo, matFrame));
    hudPlate.position.set(L.receiverW * 0.5 + 0.006 * S, L.receiverCenterY + 0.014 * S, L.receiverCenterZ - 0.088 * S);
    animGroup.add(hudPlate);
    hudPlateGeo.dispose();

    mountSurfaceDecal('autocannon_hud_decal', hudPlate, hudDecalMat, [0.105 * S, 0.088 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric right-side spent-casing deflector chute & energy core housing
    const deflectorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.048 * S, 0.036 * S],
        [0.052 * S, 0.036 * S],
        [0.066 * S, -0.026 * S],
        [-0.048 * S, -0.036 * S]
    ], 0.042 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }));
    const deflector = markNamedPart(makeMesh('casing_deflector_r', deflectorGeo, matArmorAlt));
    deflector.position.set(-L.receiverW * 0.5 - 0.014 * S, L.receiverCenterY + 0.024 * S, L.receiverCenterZ - 0.075 * S);
    animGroup.add(deflector);
    deflectorGeo.dispose();

    // Core pivot (dorsal-right plasma capacitor bay)
    const coreHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.058 * S, 0.115 * S, 0.012 * S, 2, 2.5));
    const coreHousing = makeMesh('energy_core_cradle', coreHousingGeo, matFrame);
    coreHousing.position.set(0.068 * S, L.receiverTopY + 0.006 * S, L.receiverCenterZ - 0.075 * S);
    animGroup.add(coreHousing);
    coreHousingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0.068 * S, L.receiverTopY + 0.032 * S, L.receiverCenterZ - 0.075 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    coreCrystalGeo.scale(0.85, 0.85, 1.35);
    corePivot.add(makeMesh('autocannon_energy_core', coreCrystalGeo, matEmissive, false));
    coreCrystalGeo.dispose();

    // Top Picatinny optic rail & chunky chainsaw-style stabilizer handle
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.145 * S, 0.006 * S, 2, 2.4));
    const opticRail = markNamedPart(makeMesh('receiver_optic_rail', railGeo, matFrame));
    opticRail.position.set(-0.018 * S, L.railTopY - 0.012 * S, L.railZ);
    animGroup.add(opticRail);
    railGeo.dispose();

    const handlePts = [
        [0, L.receiverTopY - 0.010 * S, -0.025 * S],
        [0, L.carryHandleY, -0.005 * S],
        [0, L.carryHandleY, 0.165 * S],
        [0, L.receiverTopY - 0.010 * S, 0.215 * S]
    ];
    const carryBarGeo = makeTaperedTube(handlePts, 0.018 * S, 18, 10, { profile: 'round', capEnds: true });
    const carryBar = markNamedPart(makeMesh('top_carry_handle_bar', carryBarGeo, matFrame));
    animGroup.add(carryBar);
    carryBarGeo.dispose();

    const carryGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.044 * S, 0.125 * S, 0.014 * S, 2, 2.5));
    const carryGrip = makeMesh('top_carry_handle_grip', carryGripGeo, matGrip);
    carryGrip.position.set(0, L.carryHandleY, L.carryHandleZ);
    animGroup.add(carryGrip);
    carryGripGeo.dispose();

    // ---- 3. Rear Electric Drive Motor, Recoil Buffers & Arm-Brace Buttpad ----
    const motorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.motorW, L.motorH, L.motorLen, 0.028 * S, 2, 2.55), 0.10);
    const motorHousing = markNamedPart(makeMesh('rear_drive_motor', motorGeo, matFrame));
    motorHousing.position.set(0, L.barrelAxisY, L.motorCenterZ);
    animGroup.add(motorHousing);
    motorGeo.dispose();

    const motorCapGeo = makeLatheProfile([
        [0, -0.028 * S],
        [0.062 * S, -0.028 * S],
        [0.068 * S, -0.012 * S],
        [0.068 * S, 0.018 * S],
        [0.056 * S, 0.028 * S],
        [0, 0.028 * S]
    ], 16);
    motorCapGeo.rotateX(Math.PI * 0.5);
    const motorCap = makeMesh('rear_motor_endcap', motorCapGeo, matArmorAlt);
    motorCap.position.set(0, L.barrelAxisY, L.motorCenterZ - L.motorLen * 0.5 - 0.010 * S);
    animGroup.add(motorCap);
    motorCapGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.145 * S, 0.036 * S, 0.014 * S, 2, 2.5));
    const buttpad = markNamedPart(makeMesh('rear_recoil_buttpad', buttpadGeo, matGrip));
    buttpad.position.set(0, L.barrelAxisY - 0.016 * S, L.motorCenterZ - L.motorLen * 0.5 - 0.034 * S);
    animGroup.add(buttpad);
    buttpadGeo.dispose();

    // Twin hydraulic recoil buffer rods bridging motor to receiver flanks
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `recoil_buffer_rod_${tag}`,
            [sx * (L.motorW * 0.44), L.barrelAxisY - 0.042 * S, L.motorCenterZ - 0.06 * S],
            [sx * (L.receiverW * 0.44), L.barrelAxisY - 0.042 * S, L.receiverCenterZ - 0.06 * S],
            0.012 * S,
            matBarrel,
            { embed: 0.018 * S, parent: animGroup }
        );
    }

    // ---- 4. Conditional Underslung Ammo Drum & Belt Feed Chute ----
    if (L.hasAmmoDrum) {
        const drumGroup = markNamedPart(makeGroup('ammo_drum_assembly'));
        animGroup.add(drumGroup);

        const drumGeo = makeLatheProfile([
            [0, -L.drumW * 0.5],
            [L.rDrum * 0.84, -L.drumW * 0.5],
            [L.rDrum, -L.drumW * 0.40],
            [L.rDrum, L.drumW * 0.40],
            [L.rDrum * 0.84, L.drumW * 0.5],
            [0, L.drumW * 0.5]
        ], 20);
        drumGeo.rotateZ(-Math.PI * 0.5);
        const drumMesh = markNamedPart(makeMesh('ammo_drum_cylinder', drumGeo, matArmor));
        drumMesh.position.set(0, L.drumCenterY, L.drumCenterZ);
        drumGroup.add(drumMesh);
        drumGeo.dispose();

        const drumBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drumW * 0.68, 0.052 * S, 0.095 * S, 0.010 * S, 2, 2.5));
        const drumBracket = makeMesh('ammo_drum_mount', drumBracketGeo, matFrame);
        drumBracket.position.set(0, L.receiverBotY - 0.004 * S, L.drumCenterZ);
        drumGroup.add(drumBracket);
        drumBracketGeo.dispose();

        const beltPts = [
            [-L.drumW * 0.42, L.drumCenterY + 0.032 * S, L.drumCenterZ - 0.012 * S],
            [-L.receiverW * 0.58, L.drumCenterY + 0.088 * S, L.drumCenterZ - 0.026 * S],
            [-L.receiverW * 0.46, L.receiverCenterY - 0.012 * S, L.drumCenterZ - 0.042 * S]
        ];
        const beltGeo = makeTaperedTube(beltPts, 0.022 * S, 14, 8, {
            profile: 'rect', aspect: 1.55, capEnds: true, normalHint: [0, 0, 1]
        });
        const beltMesh = markNamedPart(makeMesh('ammo_feed_chute', beltGeo, matFrame));
        drumGroup.add(beltMesh);
        beltGeo.dispose();

        const linkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.014 * S, 0.052 * S, 0.004 * S, 2, 2.4));
        for (let i = 0; i < 4; i++) {
            const t = 0.22 + i * 0.20;
            const link = makeMesh(`ammo_belt_link_${i + 1}`, linkGeo, matBrass);
            link.position.set(
                -L.receiverW * (0.50 + Math.sin(t * Math.PI) * 0.11),
                L.drumCenterY + 0.042 * S + t * 0.105 * S,
                L.drumCenterZ - 0.016 * S - t * 0.024 * S
            );
            drumGroup.add(link);
        }
        linkGeo.dispose();

        // Circular 30MM ammo status dial on flat +X cap of ammo drum
        mountSurfaceDecal('ammo_drum_dial_decal', drumMesh, drumDialMat, [L.rDrum * 1.38, L.rDrum * 1.38], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: drumGroup
        });
    }

    // ---- 5. Recoil Slide Pivot -> Forward Shroud & Spinning Rotary Barrel Cluster ----
    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelAxisY, L.recoilOriginZ], {
        role: 'recoil_slide',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['z'],
        slideAxis: [0, 0, 1],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    // Heavy stationary-on-recoil breech shroud collar
    const shroudGeo = makeLatheProfile([
        [0, -0.025 * S],
        [0.094 * S, -0.025 * S],
        [0.098 * S, 0.015 * S],
        [0.090 * S, 0.115 * S],
        [0.080 * S, 0.135 * S],
        [0, 0.135 * S]
    ], 16);
    shroudGeo.rotateX(Math.PI * 0.5);
    const shroudMesh = markNamedPart(makeMesh('barrel_breech_shroud', shroudGeo, matArmorAlt));
    recoilSlidePivot.add(shroudMesh);
    shroudGeo.dispose();

    const shroudGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.184 * S, 0.056 * S, 0.125 * S, 0.014 * S, 2, 2.5));
    const shroudGuard = makeMesh('shroud_top_heatshield', shroudGuardGeo, matArmor);
    shroudGuard.position.set(0, 0.072 * S, 0.068 * S);
    recoilSlidePivot.add(shroudGuard);
    shroudGuardGeo.dispose();

    // Spinning rotary barrel cluster pivot centered strictly on [0, 0, 0] inside recoil_slide_pivot
    const barrelClusterPivot = markNamedPart(mountPivotAtLocal('barrel_cluster_pivot', recoilSlidePivot, [0, 0, 0], {
        role: 'rotary_barrels',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 180, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Central drive spindle
    const spindleGeo = makeLatheProfile([
        [0, -0.015 * S],
        [0.026 * S, -0.015 * S],
        [0.022 * S, L.barrelLen - 0.055 * S],
        [0.015 * S, L.barrelLen - 0.028 * S],
        [0, L.barrelLen - 0.022 * S]
    ], 12);
    spindleGeo.rotateX(Math.PI * 0.5);
    const spindleMesh = makeMesh('rotary_center_spindle', spindleGeo, matFrame);
    barrelClusterPivot.add(spindleMesh);
    spindleGeo.dispose();

    // Individual sculpted rotary barrels + thermal glow sleeves
    const singleBarrelGeo = makeLatheProfile([
        [0, -0.010 * S],
        [L.rBarrel * 1.18, -0.010 * S],
        [L.rBarrel * 1.18, 0.14 * S],
        [L.rBarrel, 0.16 * S],
        [L.rBarrel, L.barrelLen - 0.042 * S],
        [L.rBarrel * 1.24, L.barrelLen - 0.036 * S],
        [L.rBarrel * 1.24, L.barrelLen - 0.008 * S],
        [L.rBarrel * 0.92, L.barrelLen],
        [0, L.barrelLen]
    ], 12);
    singleBarrelGeo.rotateX(Math.PI * 0.5);

    const heatCollarGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rBarrel * 1.16, -0.018 * S],
        [L.rBarrel * 1.16, 0.018 * S],
        [0, 0.018 * S]
    ], 10);
    heatCollarGeo.rotateX(Math.PI * 0.5);

    const heatCoilZ = L.barrelLen * 0.42;
    for (let i = 0; i < L.barrelCountNum; i++) {
        const ang = (i / L.barrelCountNum) * Math.PI * 2;
        const bx = Math.cos(ang) * L.rCluster;
        const by = Math.sin(ang) * L.rCluster;

        const bMesh = makeMesh(`rotary_barrel_${i + 1}`, singleBarrelGeo, matBarrel);
        bMesh.position.set(bx, by, 0);
        barrelClusterPivot.add(bMesh);

        if (roleProfile.enableEnergyCore || nightMode || i % 2 === 0) {
            const coilMesh = makeMesh(`barrel_heat_coil_${i + 1}`, heatCollarGeo, matEmissive, false);
            coilMesh.position.set(bx, by, heatCoilZ);
            barrelClusterPivot.add(coilMesh);
        }
    }
    singleBarrelGeo.dispose();
    heatCollarGeo.dispose();

    // 3 Heavy barrel clamp discs (strictly behind barrelLen for zero +Z bore obstruction)
    const rClamp = L.rCluster + L.rBarrel + 0.013 * S;
    const clampGeo = makeLatheProfile([
        [0, -0.014 * S],
        [rClamp * 0.92, -0.014 * S],
        [rClamp, -0.008 * S],
        [rClamp, 0.008 * S],
        [rClamp * 0.92, 0.014 * S],
        [0, 0.014 * S]
    ], 16);
    clampGeo.rotateX(Math.PI * 0.5);

    const clampZList = [0.165 * S, L.barrelLen * 0.58, L.barrelLen - 0.068 * S];
    for (const [idx, cz] of clampZList.entries()) {
        const clampMesh = makeMesh(`barrel_clamp_ring_${idx + 1}`, clampGeo, idx === 2 ? matBrass : matFrame);
        clampMesh.position.set(0, 0, cz);
        barrelClusterPivot.add(clampMesh);
    }
    clampGeo.dispose();

    // Chunky domed vinyl rivets on receiver flanks (1.6x scale)
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        for (const [idx, rz] of [-0.08 * S, 0.21 * S].entries()) {
            const riv = makeMesh(`receiver_rivet_${sideTag}_${idx + 1}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.receiverW * 0.5 + 0.002 * S), L.receiverTopY - 0.026 * S, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.carryHandleY, L.carryHandleZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('optic_rail', animGroup, [-0.018 * S, L.railTopY + 0.004 * S, L.railZ], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('muzzle_fx', recoilSlidePivot, [0, 0, L.barrelLen + 0.015 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([receiver, motorHousing, gripGroup], {
        name: 'col_ac_receiver', type: 'box', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider(barrelClusterPivot, {
        name: 'col_ac_barrels', type: 'capsule', axis: 'z', parentNode: recoilSlidePivot, layer: 'equipment'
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