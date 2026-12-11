// Asset: handheld_radar_scanner | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical vinyl_chibi handheld radar scanner with spinning dish, prismatic tuning slide, and 512px radar display.

export const meta = {
    id: 'handheld_radar_scanner',
    name: 'Tactical Handheld Radar Scanner',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'radar_scanner', 'energy_core', 'tactical_display'],
    sceneTags: ['scifi', 'trooper', 'scanner', 'radar', 'gadget', 'tactical', 'cyber', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.34, max: 0.54, step: 0.04 },
        dishRadius: { type: 'number', group: 'proportion', default: 0.095, min: 0.070, max: 0.125, step: 0.015 },
        antennaStyle: { type: 'select', group: 'structure', default: 'dual_array', options: ['compact_stub', 'dual_array', 'deep_scan'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Field Tactical Scanner', values: { rarity: 'epic', accentColor: '', bodyLength: 0.42, dishRadius: 0.095, antennaStyle: 'dual_array', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Scout Ping', values: { rarity: 'rare', accentColor: '', bodyLength: 0.34, dishRadius: 0.070, antennaStyle: 'compact_stub', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Deep-Range Survey Array', values: { rarity: 'legendary', accentColor: '', bodyLength: 0.54, dishRadius: 0.125, antennaStyle: 'deep_scan', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Bio-Tracker', values: { rarity: 'epic', accentColor: '#00E5FF', bodyLength: 0.46, dishRadius: 0.095, antennaStyle: 'dual_array', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Orbital Relay', values: { rarity: 'legendary', accentColor: '#FF9E2C', bodyLength: 0.38, dishRadius: 0.115, antennaStyle: 'deep_scan', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pulse_carbine_rifle', 'tactical_drone_beacon', 'holo_medkit_case', 'cyber_utility_backpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.34, 0.54, 0.42);
    const dishRadius = clamp(options.dishRadius, 0.070, 0.125, 0.095);
    const antennaStyle = pick(options.antennaStyle, ['compact_stub', 'dual_array', 'deep_scan'], 'dual_array');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bodyLength, dishRadius, antennaStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { body: '#4A6FA5', trim: '#B8C4D0', frame: '#2E3440', rubber: '#262B33', glow: '#38E8B0', screenBg: '#091E1C' },
        epic: { body: '#3B6E5C', trim: '#C6D2DC', frame: '#2A3038', rubber: '#23272F', glow: '#00E5FF', screenBg: '#071B24' },
        legendary: { body: '#D48A34', trim: '#E0C070', frame: '#2C313A', rubber: '#252830', glow: '#FF9E2C', screenBg: '#221506' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.165 * S,
        rGrip: 0.025 * S,
        bodyLen: bodyLength * S,
        chassisW: 0.155 * S,
        chassisH: 0.125 * S,
        rearZ: -0.145 * S,
        screenW: 0.185 * S,
        screenH: 0.145 * S,
        screenD: 0.044 * S,
        screenBorder: 0.016 * S,
        screenRecess: 0.018 * S,
        rDish: dishRadius * S,
        dishDepth: dishRadius * 0.42 * S,
        dishThick: 0.012 * S,
        rFeed: 0.018 * S,
        feedLen: 0.052 * S,
        slideLen: 0.14 * S,
        slideStroke: 0.045 * S
    });

    const matBody = makeMat('mat_radar_body', 'primary_surface', {
        color: pal.body, roughness: 0.38, metalness: 0.14,
        aoMode: 'warm', microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_radar_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matTrim = makeMat('mat_radar_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_radar_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_radar_glass', 'glass_clear', {
        color: '#9BE4F8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_radar_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const screenDecalMat = makeCanvasDecal('mat_radar_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.screenBg;
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.54;
        const maxR = Math.min(w, h) * 0.38;

        ctx2d.strokeStyle = glowHex;
        ctx2d.globalAlpha = 0.28;
        ctx2d.lineWidth = 3;
        for (const frac of [0.33, 0.66, 1.0]) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, maxR * frac, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.beginPath();
        ctx2d.moveTo(cx - maxR, cy);
        ctx2d.lineTo(cx + maxR, cy);
        ctx2d.moveTo(cx, cy - maxR);
        ctx2d.lineTo(cx, cy + maxR);
        ctx2d.stroke();

        ctx2d.globalAlpha = 0.22;
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.arc(cx, cy, maxR, -Math.PI * 0.42, -Math.PI * 0.10);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.globalAlpha = 0.95;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + Math.cos(-Math.PI * 0.10) * maxR, cy + Math.sin(-Math.PI * 0.10) * maxR);
        ctx2d.stroke();

        const blips = [
            [cx + maxR * 0.42, cy - maxR * 0.36, 9],
            [cx - maxR * 0.52, cy - maxR * 0.18, 7],
            [cx + maxR * 0.18, cy + maxR * 0.52, 6]
        ];
        for (const [bx, by, br] of blips) {
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.beginPath();
            ctx2d.arc(bx, by, br * 0.55, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 3;
            ctx2d.beginPath();
            ctx2d.arc(bx, by, br, 0, Math.PI * 2);
            ctx2d.stroke();
        }

        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('RADAR-MK4', 24, 38, w * 0.55);
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('RNG 45M', w - 138, 38, 120);
        ctx2d.fillText('SIG 98%', 24, h - 18, 140);
        ctx2d.fillText('LOCK: 03', w - 138, h - 18, 120);
    }, {
        width: 512, height: 384, transparent: false, roughness: 0.18, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const sideBadgeMat = makeCanvasDecal('mat_radar_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(24, 28, 36, h - 56);
        ctx2d.fillStyle = '#E8F0F8';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('SCAN-04', 76, 68, w - 96);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('PULSE ARRAY', 76, 102, w - 96);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_radar_body) matByName.mat_radar_body.color.set(p.body);
        if (matByName.mat_radar_trim) matByName.mat_radar_trim.color.set(p.trim);
        if (matByName.mat_radar_core) {
            matByName.mat_radar_core.color.set(g);
            setDayEmissive(matByName.mat_radar_core, g, 0.42);
            setNightEmissive(matByName.mat_radar_core, g, 1.55);
        }
        if (matByName.mat_radar_screen) {
            setDayEmissive(matByName.mat_radar_screen, g, 0.45);
            setNightEmissive(matByName.mat_radar_screen, g, 1.15);
        }
    });

    // 1. Ergonomic Grip, Battery Heel, Trigger Guard & Trigger (grip center strictly at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matRubber, metal: matTrim, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'scanner_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const heelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.088 * S, 0.012 * S, 2, 2.45));
    const heelMesh = markNamedPart(makeMesh('scanner_battery_heel', heelGeo, matFrame));
    heelMesh.position.set(0, gripRes.pommelBottomY - 0.008 * S, -0.004 * S);
    animGroup.add(heelMesh);
    heelGeo.dispose();

    const lanyardRingGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 6, 12);
    const lanyardRing = makeMesh('scanner_lanyard_ring', lanyardRingGeo, matTrim);
    lanyardRing.position.set(0, gripRes.pommelBottomY - 0.022 * S, -0.036 * S);
    lanyardRing.rotation.y = Math.PI * 0.5;
    animGroup.add(lanyardRing);
    lanyardRingGeo.dispose();

    const chassisY = gripRes.topY + L.chassisH * 0.46;
    const chassisCenterZ = L.rearZ + L.bodyLen * 0.5;
    const chassisFrontZ = L.rearZ + L.bodyLen;

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.016 * S, gripRes.topY - 0.085 * S],
        [0.088 * S, gripRes.topY - 0.085 * S],
        [0.105 * S, gripRes.topY - 0.052 * S],
        [0.105 * S, gripRes.topY + 0.012 * S],
        [0.082 * S, gripRes.topY + 0.012 * S],
        [0.082 * S, gripRes.topY - 0.052 * S],
        [0.070 * S, gripRes.topY - 0.066 * S],
        [0.016 * S, gripRes.topY - 0.066 * S]
    ], 0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const guardMesh = markNamedPart(makeMesh('scanner_trigger_guard', guardGeo, matFrame));
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, gripRes.topY - 0.012 * S, 0.048 * S], {
        role: 'trigger', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 22] }
    }));
    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.016 * S, -0.010 * S], [0.006 * S, -0.042 * S], [-0.008 * S, -0.036 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    triggerPivot.add(makeMesh('scanner_scan_trigger', trigGeo, matTrim));
    trigGeo.dispose();

    // 2. Main Armored Receiver Chassis + Rubber Bumpers + Side Telemetry
    const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 0.88, L.chassisH * 0.84, L.bodyLen * 0.94, 0.016 * S, 2, 2.5));
    const coreMesh = markNamedPart(makeMesh('scanner_inner_chassis', coreGeo, matFrame));
    coreMesh.position.set(0, chassisY, chassisCenterZ);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const shellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH * 0.96, L.bodyLen * 0.82, 0.022 * S, 2, 2.55));
    const shellMesh = markNamedPart(makeMesh('scanner_armored_shell', shellGeo, matBody));
    shellMesh.position.set(0, chassisY + 0.006 * S, chassisCenterZ - 0.008 * S);
    animGroup.add(shellMesh);
    shellGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.chassisH * 0.56, L.bodyLen * 0.72, 0.009 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const bumper = makeMesh(`scanner_side_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
        bumper.position.set(sx * (L.chassisW * 0.50 + 0.005 * S), chassisY - 0.006 * S, chassisCenterZ - 0.010 * S);
        animGroup.add(bumper);
        for (const zFrac of [-0.28, 0.24]) {
            const riv = makeMesh(`chassis_rivet_${sx > 0 ? 'l' : 'r'}_${zFrac > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.chassisW * 0.50 + 0.015 * S), chassisY + 0.024 * S, chassisCenterZ + zFrac * L.bodyLen);
            animGroup.add(riv);
        }
    }
    bumperGeo.dispose();
    rivetGeo.dispose();

    // Left (+X) recessed louver vent + serial badge
    const ventGeo = makeRecessedPanel(0.022 * S, 0.056 * S, 0.11 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+x' });
    const ventMesh = markNamedPart(makeMesh('scanner_side_vent_l', ventGeo, matFrame));
    ventMesh.position.set(L.chassisW * 0.50 + 0.004 * S, chassisY + 0.028 * S, chassisCenterZ + 0.018 * S);
    animGroup.add(ventMesh);
    ventGeo.dispose();

    mountSurfaceDecal('scanner_side_badge_l', shellMesh, sideBadgeMat, [0.095 * S, 0.046 * S], {
        face: '+x', offsetUV: [-0.045 * S, 0.020 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Right (-X) asymmetric external battery/transponder canister + locking collar
    const rCan = 0.024 * S;
    const canGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.068 * S], [rCan * 0.72, -0.068 * S], [rCan, -0.058 * S],
        [rCan, 0.058 * S], [rCan * 0.72, 0.068 * S], [0, 0.068 * S]
    ], 14), 0.14);
    const canister = markNamedPart(makeMesh('scanner_side_canister_r', canGeo, matTrim));
    canister.rotation.x = Math.PI * 0.5;
    canister.position.set(-(L.chassisW * 0.50 + rCan * 0.78), chassisY + 0.016 * S, chassisCenterZ + 0.012 * S);
    animGroup.add(canister);
    canGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.034 * S, 0.022 * S, 0.006 * S, 2, 2.4));
    for (const zOff of [-0.034 * S, 0.034 * S]) {
        const cl = makeMesh(`canister_clamp_${zOff > 0 ? 'f' : 'b'}`, clampGeo, matFrame);
        cl.position.set(-(L.chassisW * 0.50 + 0.008 * S), chassisY + 0.016 * S, chassisCenterZ + 0.012 * S + zOff);
        animGroup.add(cl);
    }
    clampGeo.dispose();

    // 3. Rear Operator Radar Display Cowl (-Z Face — Back 3/4 Hero Detail)
    const screenZ = L.rearZ - L.screenD * 0.25;
    const screenY = chassisY + 0.026 * S;
    const cowlGeo = makeRecessedPanel(L.screenW, L.screenH, L.screenD, L.screenBorder, L.screenRecess, 0.008 * S, { face: '-z' });
    const cowlMesh = markNamedPart(makeMesh('scanner_display_cowl', cowlGeo, matBody));
    cowlMesh.position.set(0, screenY, screenZ);
    animGroup.add(cowlMesh);
    cowlGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.screenW + 0.012 * S, 0.018 * S, 0.048 * S, 0.006 * S, 2, 2.4));
    const hoodMesh = markNamedPart(makeMesh('scanner_display_sunhood', hoodGeo, matRubber));
    hoodMesh.position.set(0, screenY + L.screenH * 0.50 + 0.004 * S, screenZ - 0.016 * S);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const innerScreenW = L.screenW - L.screenBorder * 2.15;
    const innerScreenH = L.screenH - L.screenBorder * 2.15;
    mountSurfaceDecal('scanner_radar_screen', cowlMesh, screenDecalMat, [innerScreenW, innerScreenH], {
        face: '-z', insideRecess: true, recessDepth: L.screenRecess, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const lensGeo = makeRoundedBox(innerScreenW * 0.98, innerScreenH * 0.98, 0.005 * S, 0.002 * S, 1, 2.2);
    const lensMesh = makeMesh('scanner_screen_glass', lensGeo, matGlass, false);
    lensMesh.position.set(0, screenY, screenZ - L.screenD * 0.50 + L.screenRecess - 0.010 * S);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    // Rear operator tactile buttons + asymmetric right rotary gain knob
    const btnGeo = makeRoundedBox(0.022 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const bx = (-0.042 + i * 0.030) * S;
        const btn = makeMesh(`scanner_rear_btn_${i}`, btnGeo, i === 0 ? matCore : matTrim, false);
        btn.position.set(bx, screenY - L.screenH * 0.50 - 0.010 * S, screenZ - L.screenD * 0.25);
        animGroup.add(btn);
    }
    btnGeo.dispose();

    const rKnob = 0.016 * S;
    const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [rKnob * 0.85, 0], [rKnob, 0.006 * S], [rKnob, 0.022 * S], [rKnob * 0.78, 0.026 * S], [0, 0.026 * S]
    ], 12), 0.14);
    const gainKnob = markNamedPart(makeMesh('scanner_gain_knob', knobGeo, matTrim));
    gainKnob.rotation.x = -Math.PI * 0.5;
    gainKnob.position.set(0.056 * S, screenY - L.screenH * 0.50 - 0.010 * S, screenZ - L.screenD * 0.18);
    animGroup.add(gainKnob);
    knobGeo.dispose();

    // 4. Top Tactical Rail & Prismatic Tuning Slide (-Z stroke)
    const railBaseY = chassisY + L.chassisH * 0.52;
    const railLen = L.bodyLen * 0.62;
    const railCenterZ = chassisCenterZ + 0.018 * S;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, railLen, 0.004 * S, 2, 2.4));
    const railMesh = markNamedPart(makeMesh('scanner_top_rail', railGeo, matFrame));
    railMesh.position.set(0, railBaseY + 0.006 * S, railCenterZ);
    animGroup.add(railMesh);
    railGeo.dispose();

    const ribGeo = makeRoundedBox(0.050 * S, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const rz = railCenterZ - railLen * 0.36 + i * (railLen * 0.24);
        const rib = makeMesh(`rail_rib_${i}`, ribGeo, matTrim);
        rib.position.set(0, railBaseY + 0.014 * S, rz);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const slidePivot = markNamedPart(mountPivotAtLocal('tuning_slide_pivot', animGroup, [0, railBaseY + 0.024 * S, chassisFrontZ - 0.08 * S], {
        role: 'prismatic_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.slideStroke, 0] }, defaultOpenRatio: 0
    }));
    const slideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.032 * S, L.slideLen, 0.009 * S, 2, 2.5));
    slidePivot.add(makeMesh('scanner_tuning_hood', slideGeo, matTrim));
    slideGeo.dispose();
    const slideLedGeo = makeRoundedBox(0.042 * S, 0.009 * S, 0.026 * S, 0.003 * S, 1, 2.2);
    const slideLed = makeMesh('scanner_tuning_led', slideLedGeo, matCore, false);
    slideLed.position.set(0, 0.016 * S, -0.024 * S);
    slidePivot.add(slideLed);
    slideLedGeo.dispose();

    // 5. Forward Transceiver Nose, Spinning Radar Dish (+Z) & Energy Core
    const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 0.78, L.chassisH * 0.78, 0.072 * S, 0.018 * S, 2, 2.55, 0.88));
    const noseMesh = markNamedPart(makeMesh('scanner_transceiver_nose', noseGeo, matFrame));
    noseMesh.position.set(0, chassisY + 0.006 * S, chassisFrontZ + 0.018 * S);
    animGroup.add(noseMesh);
    noseGeo.dispose();

    const dishY = chassisY + 0.008 * S;
    const dishZ = chassisFrontZ + 0.056 * S;
    const dishPivot = markNamedPart(mountPivotAtLocal('dish_pivot', animGroup, [0, dishY, dishZ], {
        role: 'radar_dish', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const mastGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S], [0.026 * S, -0.024 * S], [0.032 * S, 0], [0.022 * S, 0.018 * S], [0, 0.018 * S]
    ], 14), 0.12);
    const mastMesh = makeMesh('radar_dish_hub', mastGeo, matFrame);
    mastMesh.rotation.x = Math.PI * 0.5;
    dishPivot.add(mastMesh);
    mastGeo.dispose();

    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.002 * S],
        [L.rDish * 0.36, 0.006 * S],
        [L.rDish * 0.76, L.dishDepth * 0.55],
        [L.rDish, L.dishDepth],
        [L.rDish * 0.92, L.dishDepth + L.dishThick * 0.45],
        [L.rDish * 0.68, L.dishDepth * 0.60 + L.dishThick],
        [L.rDish * 0.30, L.dishThick + 0.006 * S],
        [0, L.dishThick + 0.004 * S]
    ], 22), 0.14);
    const dishMesh = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matTrim));
    dishMesh.rotation.x = Math.PI * 0.5;
    dishPivot.add(dishMesh);
    dishGeo.dispose();

    const rimRingGeo = new THREE.TorusGeometry(L.rDish * 0.96, 0.008 * S, 8, 24);
    const rimRing = makeMesh('radar_dish_rim', rimRingGeo, matRubber);
    rimRing.position.set(0, 0, L.dishDepth + 0.003 * S);
    dishPivot.add(rimRing);
    rimRingGeo.dispose();

    const feedTipZ = L.dishDepth + L.feedLen;
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
        const pRim = [Math.cos(ang) * L.rDish * 0.84, Math.sin(ang) * L.rDish * 0.84, L.dishDepth * 0.82];
        const pTip = [0, 0, feedTipZ - 0.008 * S];
        makeStrutBetween(`dish_feed_strut_${i}`, pRim, pTip, [0.0055 * S, 0.0042 * S], matFrame, { embed: 0.006 * S, radialSeg: 6, parent: dishPivot });
    }

    const feedCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [L.rFeed * 0.82, -0.014 * S], [L.rFeed, -0.004 * S],
        [L.rFeed * 0.92, 0.010 * S], [L.rFeed * 0.55, 0.014 * S], [0, 0.014 * S]
    ], 12), 0.12);
    const feedCollar = makeMesh('radar_feedhorn_collar', feedCollarGeo, matFrame);
    feedCollar.rotation.x = Math.PI * 0.5;
    feedCollar.position.set(0, 0, feedTipZ - 0.008 * S);
    dishPivot.add(feedCollar);
    feedCollarGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', dishPivot, [0, 0, feedTipZ + 0.010 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    corePivot.add(makeMesh('radar_transducer_core', crystalGeo, matCore, false));
    crystalGeo.dispose();

    // 6. Structure Knob Variations: antennaStyle ('compact_stub' | 'dual_array' | 'deep_scan')
    const antBaseY = chassisY + L.chassisH * 0.44;
    const antBaseZ = chassisCenterZ - 0.048 * S;
    const stubH = antennaStyle === 'compact_stub' ? 0.085 * S : 0.165 * S;
    const antLGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.015 * S], [0.014 * S, -0.015 * S], [0.014 * S, 0.018 * S],
        [0.007 * S, 0.026 * S], [0.005 * S, stubH - 0.012 * S],
        [0.010 * S, stubH - 0.004 * S], [0.009 * S, stubH], [0, stubH]
    ], 10), 0.12);
    const antL = markNamedPart(makeMesh('scanner_antenna_l', antLGeo, matRubber));
    antL.position.set(L.chassisW * 0.42, antBaseY, antBaseZ);
    antL.rotation.z = -0.10;
    animGroup.add(antL);
    antLGeo.dispose();

    if (antennaStyle === 'dual_array' || antennaStyle === 'deep_scan') {
        const bladeAntGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.016 * S, -0.012 * S], [0.016 * S, -0.012 * S],
            [0.008 * S, 0.115 * S], [-0.018 * S, 0.105 * S]
        ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
        const antR = markNamedPart(makeMesh('scanner_dipole_fin_r', bladeAntGeo, matTrim));
        antR.position.set(-L.chassisW * 0.42, antBaseY + 0.006 * S, antBaseZ + 0.016 * S);
        antR.rotation.z = 0.12;
        animGroup.add(antR);
        bladeAntGeo.dispose();

        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.095 * S, 0.009 * S, 2, 2.45));
        const pod = markNamedPart(makeMesh('scanner_rangefinder_pod', podGeo, matFrame));
        pod.position.set(L.chassisW * 0.52 + 0.014 * S, chassisY - 0.014 * S, chassisFrontZ - 0.042 * S);
        animGroup.add(pod);
        podGeo.dispose();

        const podLensGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.008 * S], [0, 0.008 * S]], 10);
        const podLens = makeMesh('scanner_rangefinder_lens', podLensGeo, matCore, false);
        podLens.rotation.x = Math.PI * 0.5;
        podLens.position.set(L.chassisW * 0.52 + 0.014 * S, chassisY - 0.014 * S, chassisFrontZ + 0.006 * S);
        animGroup.add(podLens);
        podLensGeo.dispose();
    }

    if (antennaStyle === 'deep_scan') {
        const archY = railBaseY + 0.092 * S;
        const archZ = chassisCenterZ + 0.032 * S;
        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 1.42, 0.026 * S, 0.056 * S, 0.008 * S, 2, 2.5));
        const barMesh = markNamedPart(makeMesh('scanner_deepscan_bar', barGeo, matBody));
        barMesh.position.set(0, archY, archZ);
        animGroup.add(barMesh);
        barGeo.dispose();

        const tipNodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.068 * S, 0.007 * S, 2, 2.4));
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.038 * S, 0], [0.038 * S, 0], [0.020 * S, -0.052 * S], [-0.026 * S, -0.042 * S]
        ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `deepscan_yoke_${sx > 0 ? 'l' : 'r'}`,
                [sx * L.chassisW * 0.44, chassisY + L.chassisH * 0.40, archZ],
                [sx * L.chassisW * 0.62, archY - 0.004 * S, archZ],
                [0.011 * S, 0.009 * S], matFrame, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
            );
            const cap = makeMesh(`deepscan_tip_${sx > 0 ? 'l' : 'r'}`, tipNodeGeo, matTrim);
            cap.position.set(sx * L.chassisW * 0.72, archY, archZ);
            animGroup.add(cap);
            const fin = makeMesh(`scanner_lower_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matFrame);
            fin.position.set(sx * L.chassisW * 0.36, chassisY - L.chassisH * 0.42, chassisFrontZ - 0.045 * S);
            animGroup.add(fin);
        }
        tipNodeGeo.dispose();
        finGeo.dispose();
    }

    // 7. Standard Sockets & Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, dishY, dishZ + feedTipZ + 0.032 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, railBaseY + 0.022 * S, railCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([shellMesh, cowlMesh, noseMesh], { name: 'col_scanner_body', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([gripRes.group, heelMesh], { name: 'col_scanner_grip', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}