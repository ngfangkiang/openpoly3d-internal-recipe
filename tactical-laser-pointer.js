// Asset: tactical_laser_pointer | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-chibi tactical handheld laser pointer & target designator (grip-center, +Z muzzle)
// Rig: handheld_showcase | Core + Mode Dial + Prismatic Shroud + Trigger | Zero-obstruction +Z bore corridor

export const meta = {
    id: 'tactical_laser_pointer',
    name: 'Tactical Laser Pointer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'laser_designator', 'energy_core'],
    sceneTags: ['weapon', 'tactical', 'laser', 'pointer', 'scifi', 'trooper', 'gadget', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'matte_obsidian', options: ['matte_obsidian', 'desert_tan', 'od_tactical'] },
        laserColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.30, min: 0.22, max: 0.40, step: 0.04 },
        headWidth: { type: 'number', group: 'proportion', default: 0.12, min: 0.095, max: 0.155, step: 0.015 },
        hasRailClamp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops Green', values: { finish: 'matte_obsidian', laserColor: '#00FF66', barrelLength: 0.30, headWidth: 0.12, hasRailClamp: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Unit', values: { finish: 'od_tactical', laserColor: '#FF2E4C', barrelLength: 0.22, headWidth: 0.095, hasRailClamp: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Long-Range Designator', values: { finish: 'desert_tan', laserColor: '#00E5FF', barrelLength: 0.40, headWidth: 0.155, hasRailClamp: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Active', values: { finish: 'matte_obsidian', laserColor: '#00FF66', barrelLength: 0.34, headWidth: 0.125, hasRailClamp: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Recon Stripped', values: { finish: 'desert_tan', laserColor: '#FF9E2C', barrelLength: 0.26, headWidth: 0.14, hasRailClamp: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_reflex_sight', 'scifi_rangefinder_binoculars', 'tactical_ammo_crate', 'cyber_trooper_chibi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['matte_obsidian', 'desert_tan', 'od_tactical'], 'matte_obsidian');
    const laserColor = typeof options.laserColor === 'string' ? options.laserColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.22, 0.40, 0.30);
    const headWidth = clamp(options.headWidth, 0.095, 0.155, 0.12);
    const hasRailClamp = options.hasRailClamp !== undefined ? Boolean(options.hasRailClamp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, laserColor, barrelLength, headWidth, hasRailClamp, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        matte_obsidian: { body: '#3B424D', core: '#262B33', grip: '#22262C', brass: '#D4A24C', accent: '#00FF66' },
        desert_tan: { body: '#B59B76', core: '#3D3730', grip: '#4A3C2E', brass: '#D4A24C', accent: '#00E5FF' },
        od_tactical: { body: '#4D5C47', core: '#2A3029', grip: '#262924', brass: '#C89B4B', accent: '#FF2E4C' }
    };
    const pal = PALETTES[finish] || PALETTES.matte_obsidian;
    const beamHex = resolveHex(laserColor, pal.accent);

    const rHead = headWidth * 0.5 * S;
    const barrelTubeLen = barrelLength * 0.62 * S;
    const receiverRearZ = -0.125 * S;
    const receiverFrontZ = 0.125 * S;
    const headLen = 0.105 * S;
    const barrelEndZ = receiverFrontZ + barrelTubeLen;
    const headCenterZ = barrelEndZ + headLen * 0.38;
    const headFrontZ = headCenterZ + headLen * 0.5;
    const muzzleZ = headFrontZ + 0.022 * S;

    const L = strictLayout({
        S,
        barrelY: 0.115 * S,
        gripLen: 0.165 * S,
        rGrip: 0.028 * S,
        receiverLen: 0.25 * S,
        receiverH: 0.105 * S,
        receiverW: 0.090 * S,
        receiverRearZ,
        receiverFrontZ,
        barrelTubeLen,
        rBarrel: 0.030 * S,
        barrelEndZ,
        headW: headWidth * S,
        headH: headWidth * 0.92 * S,
        headLen,
        rHead,
        headCenterZ,
        headFrontZ,
        muzzleZ,
        rDial: 0.024 * S,
        rPod: 0.020 * S,
        rTurret: 0.015 * S,
        rBolt: 0.008 * S,
        railTopY: 0.115 * S + 0.105 * 0.5 * S + 0.018 * S,
        railCenterZ: 0.045 * S,
        slideStroke: 0.032 * S,
        hasRailClamp
    });

    const matBody = makeMat('mat_laser_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.58,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matCore = makeMat('mat_laser_core', 'metal_hardware', {
        color: pal.core, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_laser_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_laser_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matLens = makeMat('mat_laser_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matLaser = makeMat('mat_laser_emitter', 'emissive_core', {
        color: beamHex, roughness: 0.10, metalness: 0.12,
        emissive: beamHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: beamHex, dayEmissiveIntensity: 0.45,
        nightEmissive: beamHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.matte_obsidian;
        const glow = rHex(applied.laserColor, p.accent);
        if (matByName.mat_laser_body) matByName.mat_laser_body.color.set(p.body);
        if (matByName.mat_laser_core) matByName.mat_laser_core.color.set(p.core);
        if (matByName.mat_laser_grip) matByName.mat_laser_grip.color.set(p.grip);
        if (matByName.mat_laser_brass) matByName.mat_laser_brass.color.set(p.brass);
        if (matByName.mat_laser_emitter) {
            matByName.mat_laser_emitter.color.set(glow);
            setDayEmissive(matByName.mat_laser_emitter, glow, 0.45);
            setNightEmissive(matByName.mat_laser_emitter, glow, 1.55);
        }
    });

    // 1. Ergonomic Angled Tactical Grip (centered at [0, 0, 0] for grip-center contract)
    const gripGroup = markNamedPart(makeOffsetGroup(animGroup, 'laser_grip_offset', { rot: [0.22, 0, 0], pos: [0, 0, 0] }));
    const gripCoreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.095 * S], [L.rGrip * 1.05, -0.095 * S], [L.rGrip * 1.12, -0.068 * S],
        [L.rGrip * 0.94, -0.032 * S], [L.rGrip * 1.08, 0.005 * S], [L.rGrip * 0.96, 0.048 * S],
        [L.rGrip * 1.04, 0.078 * S], [0, 0.078 * S]
    ], 16, [0.88, 1.0, 1.24]));
    gripGroup.add(makeMesh('laser_grip_body', gripCoreGeo, matGrip));
    gripCoreGeo.dispose();

    const gripSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 1.15, 0.14 * S, 0.026 * S, 0.007 * S, 2, 2.4));
    const gripSpine = makeMesh('laser_grip_backstrap', gripSpineGeo, matCore);
    gripSpine.position.set(0, -0.006 * S, -L.rGrip * 1.08);
    gripGroup.add(gripSpine);
    gripSpineGeo.dispose();

    const heelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 2.15, 0.028 * S, L.rGrip * 2.75, 0.008 * S, 2, 2.5));
    const heelCap = makeMesh('laser_grip_heelcap', heelCapGeo, matCore);
    heelCap.position.set(0, -0.096 * S, -0.004 * S);
    gripGroup.add(heelCap);
    heelCapGeo.dispose();

    const contactGeo = new THREE.SphereGeometry(L.rBolt * 0.85, 8, 6);
    for (const sx of [-1, 1]) {
        const contact = makeMesh(`grip_charge_pin_${sx > 0 ? 'l' : 'r'}`, contactGeo, matBrass);
        contact.position.set(sx * 0.012 * S, -0.109 * S, -0.004 * S);
        gripGroup.add(contact);
    }
    contactGeo.dispose();

    const lanyardGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 12);
    const lanyardRing = makeMesh('laser_lanyard_ring', lanyardGeo, matBrass);
    lanyardRing.position.set(0, -0.098 * S, -L.rGrip * 1.42);
    lanyardRing.rotation.y = Math.PI * 0.5;
    gripGroup.add(lanyardRing);
    lanyardGeo.dispose();

    // 2. Sculpted Trigger Guard & Articulated Activation Trigger
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.018 * S, 0.068 * S], [0.096 * S, 0.068 * S], [0.098 * S, 0.012 * S],
        [0.082 * S, -0.002 * S], [0.012 * S, -0.002 * S], [0.012 * S, 0.014 * S],
        [0.076 * S, 0.014 * S], [0.080 * S, 0.052 * S], [0.018 * S, 0.052 * S]
    ], 0.028 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const triggerGuard = markNamedPart(makeMesh('laser_trigger_guard', guardGeo, matCore));
    animGroup.add(triggerGuard);
    guardGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.062 * S, 0.056 * S], {
        role: 'trigger_pull', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-22, 0] }
    }));
    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.008 * S, 0.006 * S], [0.010 * S, 0.006 * S], [0.006 * S, -0.036 * S],
        [-0.006 * S, -0.042 * S], [-0.012 * S, -0.026 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }));
    const triggerMesh = makeMesh('laser_trigger_paddle', triggerGeo, matBrass);
    triggerPivot.add(triggerMesh);
    triggerGeo.dispose();

    // 3. Main Tactical Receiver (Inner Core + Chunky Beveled Outer Shroud)
    const innerCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.receiverW * 0.84, L.receiverH * 0.86, L.receiverLen * 0.96, 0.012 * S, 2, 2.5
    ));
    const innerCore = markNamedPart(makeMesh('laser_receiver_core', innerCoreGeo, matCore));
    innerCore.position.set(0, L.barrelY, 0);
    animGroup.add(innerCore);
    innerCoreGeo.dispose();

    const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.receiverRearZ, -L.receiverH * 0.42],
        [L.receiverFrontZ - 0.02 * S, -L.receiverH * 0.48],
        [L.receiverFrontZ, -L.receiverH * 0.30],
        [L.receiverFrontZ, L.receiverH * 0.36],
        [L.receiverFrontZ - 0.022 * S, L.receiverH * 0.50],
        [L.receiverRearZ + 0.028 * S, L.receiverH * 0.50],
        [L.receiverRearZ, L.receiverH * 0.34]
    ], L.receiverW, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const receiverShroud = markNamedPart(makeMesh('laser_receiver_shroud', shroudGeo, matBody));
    receiverShroud.position.set(0, L.barrelY, 0);
    animGroup.add(receiverShroud);
    shroudGeo.dispose();

    // Side Recessed Panels (+X OLED Telemetry Bay & -X Cooling Vent Bay)
    const leftBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        0.018 * S, L.receiverH * 0.58, 0.135 * S, 0.010 * S, 0.008 * S, 0.004 * S, { upAxis: '+x' }
    ));
    const leftBay = makeMesh('laser_oled_bezel', leftBayGeo, matCore);
    leftBay.position.set(L.receiverW * 0.50 + 0.002 * S, L.barrelY + 0.004 * S, -0.008 * S);
    animGroup.add(leftBay);
    leftBayGeo.dispose();

    const oledPlateGeo = makeRoundedBox(0.008 * S, L.receiverH * 0.42, 0.112 * S, 0.002 * S, 2, 2.3);
    const oledPlate = makeMesh('laser_oled_backing', oledPlateGeo, matCore);
    oledPlate.position.set(L.receiverW * 0.50 + 0.005 * S, L.barrelY + 0.004 * S, -0.008 * S);
    animGroup.add(oledPlate);
    oledPlateGeo.dispose();

    const oledDecalMat = makeCanvasDecal('mat_laser_oled_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1218';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = beamHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = beamHex;
        ctx2d.font = 'bold 46px monospace';
        ctx2d.fillText('532nm HI', 28, 72, w - 180);
        ctx2d.fillStyle = '#DCE8F2';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('CLASS 3B · LOCK', 28, 122, w - 180);
        for (let i = 0; i < 4; i++) {
            ctx2d.fillStyle = i < 3 ? beamHex : '#283640';
            ctx2d.fillRect(28 + i * 38, 148, 28, 34);
        }
        ctx2d.strokeStyle = beamHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(w - 86, h * 0.5, 48, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w - 146, h * 0.5);
        ctx2d.lineTo(w - 26, h * 0.5);
        ctx2d.moveTo(w - 86, h * 0.5 - 60);
        ctx2d.lineTo(w - 86, h * 0.5 + 60);
        ctx2d.stroke();
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.10,
        emissive: true, dayEmissiveIntensity: 0.35, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('laser_oled_screen', oledPlate, oledDecalMat, [0.104 * S, L.receiverH * 0.38], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rightBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        0.018 * S, L.receiverH * 0.54, 0.125 * S, 0.010 * S, 0.008 * S, 0.004 * S, { upAxis: '-x' }
    ));
    const rightBay = makeMesh('laser_vent_bezel', rightBayGeo, matCore);
    rightBay.position.set(-L.receiverW * 0.50 - 0.002 * S, L.barrelY + 0.004 * S, -0.008 * S);
    animGroup.add(rightBay);
    rightBayGeo.dispose();

    const ventFinGeo = makeRoundedBox(0.010 * S, L.receiverH * 0.34, 0.012 * S, 0.003 * S, 2, 2.3);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`laser_vent_fin_${i + 1}`, ventFinGeo, matBody);
        fin.position.set(-L.receiverW * 0.50 - 0.004 * S, L.barrelY + 0.004 * S, -0.044 * S + i * 0.024 * S);
        animGroup.add(fin);
    }
    ventFinGeo.dispose();

    // 4. Rear Tailcap Battery Module & Back-3/4 Status LED Strip
    const tailCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.055 * S], [0.028 * S, -0.055 * S], [0.036 * S, -0.046 * S],
        [0.036 * S, -0.012 * S], [0.040 * S, 0.0], [0.040 * S, 0.020 * S], [0, 0.020 * S]
    ], 16));
    const tailCap = markNamedPart(makeMesh('laser_rear_tailcap', tailCapGeo, matCore));
    tailCap.rotation.x = Math.PI * 0.5;
    tailCap.position.set(0, L.barrelY, L.receiverRearZ - 0.002 * S);
    animGroup.add(tailCap);
    tailCapGeo.dispose();

    const tailBtnGeo = makeLatheProfile([
        [0, -0.018 * S], [0.016 * S, -0.018 * S], [0.020 * S, -0.012 * S],
        [0.020 * S, 0.006 * S], [0, 0.006 * S]
    ], 14);
    const tailBtn = makeMesh('laser_tailcap_switch', tailBtnGeo, matGrip);
    tailBtn.rotation.x = Math.PI * 0.5;
    tailBtn.position.set(0, L.barrelY, L.receiverRearZ - 0.052 * S);
    animGroup.add(tailBtn);
    tailBtnGeo.dispose();

    const statusLedGeo = makeRoundedBox(0.034 * S, 0.010 * S, 0.012 * S, 0.003 * S, 2, 2.4);
    const statusLed = makeMesh('laser_rear_status_led', statusLedGeo, matLaser, false);
    statusLed.position.set(0, L.barrelY + L.receiverH * 0.32, L.receiverRearZ - 0.004 * S);
    animGroup.add(statusLed);
    statusLedGeo.dispose();

    // 5. Top Picatinny Rail & Articulated Rotary Mode Selector Dial
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.016 * S, 0.145 * S, 0.004 * S, 2, 2.5));
    const railBase = markNamedPart(makeMesh('laser_top_rail', railBaseGeo, matCore));
    railBase.position.set(0, L.barrelY + L.receiverH * 0.50 + 0.004 * S, L.railCenterZ);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const railLugGeo = makeRoundedBox(0.044 * S, 0.010 * S, 0.014 * S, 0.003 * S, 2, 2.4);
    for (let i = 0; i < 5; i++) {
        const lug = makeMesh(`laser_rail_lug_${i + 1}`, railLugGeo, matCore);
        lug.position.set(0, L.barrelY + L.receiverH * 0.50 + 0.013 * S, -0.012 * S + i * 0.028 * S);
        animGroup.add(lug);
    }
    railLugGeo.dispose();

    const modeDialPivot = markNamedPart(mountPivotAtLocal('mode_dial_pivot', animGroup, [
        0, L.barrelY + L.receiverH * 0.50 + 0.002 * S, L.receiverRearZ + 0.048 * S
    ], {
        role: 'mode_selector', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-90, 90] }
    }));
    const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rDial * 1.10, 0], [L.rDial * 1.10, 0.014 * S],
        [L.rDial * 0.96, 0.022 * S], [0, 0.022 * S]
    ], 16));
    const dialKnob = makeMesh('laser_mode_dial_knob', dialGeo, matBrass);
    modeDialPivot.add(dialKnob);
    dialGeo.dispose();

    const dialDecalMat = makeCanvasDecal('mat_laser_mode_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232A';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = beamHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.58, h * 0.34);
        ctx2d.lineTo(w * 0.42, h * 0.34);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#E6EEF5';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HI-IR', w * 0.5, h * 0.66, w * 0.68);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('laser_mode_dial_face', dialKnob, dialDecalMat, [L.rDial * 1.65, L.rDial * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: modeDialPivot
    });

    // 6. Finned Heat-Sink Barrel & Prismatic Sliding Dust Shroud (strictly -Z recoil stroke)
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.015 * S], [L.rBarrel * 1.25, -0.015 * S], [L.rBarrel * 1.25, 0.025 * S],
        [L.rBarrel, 0.032 * S], [L.rBarrel, L.barrelTubeLen + 0.018 * S], [0, L.barrelTubeLen + 0.018 * S]
    ], 16));
    const barrelMesh = markNamedPart(makeMesh('laser_heatsink_barrel', barrelGeo, matCore));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.barrelY, L.receiverFrontZ);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const finRingGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.32, 0], [L.rBarrel * 1.32, 0.010 * S], [0, 0.010 * S]
    ], 16);
    for (let i = 0; i < 3; i++) {
        const ring = makeMesh(`laser_cooling_ring_${i + 1}`, finRingGeo, matBody);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(0, L.barrelY, L.receiverFrontZ + 0.032 * S + i * 0.022 * S);
        animGroup.add(ring);
    }
    finRingGeo.dispose();

    const slidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [
        0, L.barrelY, L.receiverFrontZ + L.barrelTubeLen * 0.52
    ], {
        role: 'aperture_shroud_slide', kind: 'prismatic_slide',
        axes: ['z'], limitsMeters: { z: [-L.slideStroke, 0] }, defaultOpenRatio: 0
    }));
    const slideCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.rBarrel * 2.55, L.rBarrel * 2.45, 0.056 * S, 0.010 * S, 2, 2.5
    ));
    slidePivot.add(makeMesh('laser_shroud_collar', slideCollarGeo, matGrip));
    slideCollarGeo.dispose();

    const slideRibGeo = makeRoundedBox(L.rBarrel * 2.75, 0.016 * S, 0.038 * S, 0.004 * S, 2, 2.4);
    slidePivot.add(makeMesh('laser_shroud_rib', slideRibGeo, matBrass));
    slideRibGeo.dispose();

    // 7. Chunky Emitter Head, Collimating Lens, Core Diode & Crenellated Strike Bezel
    const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.headW, L.headH, L.headLen, 0.018 * S, 2, 2.6
    ), 0.14);
    const emitterHead = markNamedPart(makeMesh('laser_emitter_head', headGeo, matBody));
    emitterHead.position.set(0, L.barrelY, L.headCenterZ);
    animGroup.add(emitterHead);
    headGeo.dispose();

    const bezelRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S], [L.rHead * 0.86, -0.010 * S], [L.rHead * 0.86, 0.014 * S],
        [L.rHead * 0.72, 0.018 * S], [0, 0.018 * S]
    ], 18));
    const bezelBase = makeMesh('laser_emitter_bezel', bezelRingGeo, matCore);
    bezelBase.rotation.x = Math.PI * 0.5;
    bezelBase.position.set(0, L.barrelY, L.headFrontZ - 0.004 * S);
    animGroup.add(bezelBase);
    bezelRingGeo.dispose();

    // 4 Radial Strike-Bezel Lugs positioned clear of the central +Z bore corridor
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.026 * S, 0.004 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const lug = makeMesh(`laser_bezel_tooth_${i + 1}`, lugGeo, matCore);
        lug.position.set(
            Math.cos(ang) * L.rHead * 0.72,
            L.barrelY + Math.sin(ang) * L.rHead * 0.72,
            L.headFrontZ + 0.008 * S
        );
        lug.rotation.z = ang;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // Energy Core Diode Pivot inside emitter aperture
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelY, L.headFrontZ + 0.004 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const diodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rHead * 0.36, 0)));
    corePivot.add(makeMesh('laser_diode_core', diodeGeo, matLaser, false));
    diodeGeo.dispose();

    // Convex Glass Collimating Lens (FrontSide, depthWrite: false)
    const lensGeo = makeLatheProfile([
        [0, 0], [L.rHead * 0.54, 0], [L.rHead * 0.50, 0.008 * S],
        [L.rHead * 0.28, 0.014 * S], [0, 0.016 * S]
    ], 16);
    const lensMesh = markNamedPart(makeMesh('laser_collimating_lens', lensGeo, matLens, false));
    lensMesh.rotation.x = Math.PI * 0.5;
    lensMesh.position.set(0, L.barrelY, L.headFrontZ + 0.006 * S);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    // 8. Hero Asymmetry: Side-Mounted Auxiliary IR Illuminator Pod (-X) + Brass Calibration Turrets
    const irPodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.042 * S], [L.rPod * 0.92, -0.042 * S], [L.rPod * 1.05, -0.032 * S],
        [L.rPod * 1.05, 0.038 * S], [L.rPod * 0.88, 0.046 * S], [0, 0.046 * S]
    ], 14));
    const irPod = markNamedPart(makeMesh('laser_ir_aux_pod', irPodGeo, matCore));
    irPod.rotation.x = Math.PI * 0.5;
    irPod.position.set(-L.headW * 0.52 - L.rPod * 0.42, L.barrelY + 0.010 * S, L.headCenterZ);
    animGroup.add(irPod);
    irPodGeo.dispose();

    const irLensGeo = new THREE.SphereGeometry(L.rPod * 0.62, 10, 8);
    const irLens = makeMesh('laser_ir_aux_lens', irLensGeo, matLaser, false);
    irLens.position.set(-L.headW * 0.52 - L.rPod * 0.42, L.barrelY + 0.010 * S, L.headCenterZ + 0.044 * S);
    irLens.scale.set(1, 1, 0.35);
    animGroup.add(irLens);
    irLensGeo.dispose();

    const turretGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rTurret, 0], [L.rTurret, 0.016 * S], [L.rTurret * 0.82, 0.022 * S], [0, 0.022 * S]
    ], 12));
    const elevTurret = makeMesh('laser_elev_turret', turretGeo, matBrass);
    elevTurret.position.set(0, L.barrelY + L.headH * 0.48, L.headCenterZ - 0.012 * S);
    animGroup.add(elevTurret);

    const windTurret = makeMesh('laser_windage_turret', turretGeo, matBrass);
    windTurret.rotation.z = -Math.PI * 0.5;
    windTurret.position.set(L.headW * 0.48, L.barrelY, L.headCenterZ - 0.012 * S);
    animGroup.add(windTurret);
    turretGeo.dispose();

    // Domed Chassis Bolts (1.5x vinyl-chibi hardware)
    const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-0.088 * S, 0.088 * S]) {
            const bolt = makeMesh(`chassis_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.receiverW * 0.50), L.barrelY - L.receiverH * 0.32, sz);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 9. Optional Structure Knob: Under-Barrel Picatinny Quick-Detach Rail Clamp
    if (L.hasRailClamp) {
        const clampZ = L.receiverFrontZ + L.barrelTubeLen * 0.36;
        const clampY = L.barrelY - L.rBarrel * 1.48;
        const clampBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.078 * S, 0.008 * S, 2, 2.5));
        const clampBase = markNamedPart(makeMesh('laser_qd_clamp_base', clampBaseGeo, matCore));
        clampBase.position.set(0, clampY, clampZ);
        animGroup.add(clampBase);
        clampBaseGeo.dispose();

        const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.034 * S, 0.010 * S], [0.034 * S, 0.010 * S], [0.028 * S, -0.016 * S],
            [0.014 * S, -0.016 * S], [0.010 * S, -0.006 * S], [-0.010 * S, -0.006 * S],
            [-0.014 * S, -0.016 * S], [-0.028 * S, -0.016 * S]
        ], 0.068 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }));
        const clampJaw = makeMesh('laser_qd_clamp_jaw', jawGeo, matBody);
        clampJaw.position.set(0, clampY - 0.018 * S, clampZ);
        animGroup.add(clampJaw);
        jawGeo.dispose();

        const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.058 * S, 0.005 * S, 2, 2.4));
        const qdLever = makeMesh('laser_qd_throw_lever', leverGeo, matBrass);
        qdLever.position.set(0.034 * S, clampY - 0.006 * S, clampZ - 0.008 * S);
        qdLever.rotation.y = 0.14;
        animGroup.add(qdLever);
        leverGeo.dispose();
    }

    // 10. Strongly-Bound Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY, L.railCenterZ], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider([innerCore, receiverShroud, barrelMesh, emitterHead], {
        name: 'col_laser_body', type: 'box', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider(gripGroup, {
        name: 'col_laser_grip', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}