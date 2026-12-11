// Asset: tactical_rangefinder | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Dual-stack tactical laser rangefinder with optical barrels, ballistic OLED screen, elevation turret, and flip-up lens cap.

export const meta = {
    id: 'tactical_rangefinder',
    name: 'Tactical Rangefinder',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tactical_optic', 'laser_rangefinder'],
    sceneTags: ['rangefinder', 'tactical', 'optic', 'laser', 'recon', 'military', 'loot', 'pickup', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'od_green', options: ['od_green', 'desert_tan', 'stealth_black'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasTacticalRail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Field Recon Unit', values: { colorway: 'od_green', accentColor: '', bodyLength: 1.0, hasTacticalRail: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Scout', values: { colorway: 'stealth_black', accentColor: '', bodyLength: 0.85, hasTacticalRail: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Long-Range Spotter', values: { colorway: 'desert_tan', accentColor: '', bodyLength: 1.25, hasTacticalRail: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Ops Active', values: { colorway: 'stealth_black', accentColor: '#00E5FF', bodyLength: 1.05, hasTacticalRail: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Slick Desert Optic', values: { colorway: 'desert_tan', accentColor: '#FF9E2C', bodyLength: 1.10, hasTacticalRail: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_ammo_crate', 'recon_field_radio', 'night_vision_goggles', 'ballistic_compass_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['od_green', 'desert_tan', 'stealth_black'], 'od_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.85, 1.25, 1.0);
    const hasTacticalRail = options.hasTacticalRail !== undefined ? Boolean(options.hasTacticalRail) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasTacticalRail, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        od_green: { body: '#4D6147', rubber: '#282D33', metal: '#4B535E', brass: '#D4A24C', accent: '#00E5FF', mirror: '#184A5E', fireBtn: '#D95B38' },
        desert_tan: { body: '#B59B74', rubber: '#463F36', metal: '#555A62', brass: '#D6A650', accent: '#FF9E2C', mirror: '#4A2B36', fireBtn: '#C94A38' },
        stealth_black: { body: '#363C45', rubber: '#1F2329', metal: '#5A6470', brass: '#C79A4B', accent: '#00E5FF', mirror: '#1D3E5A', fireBtn: '#E04F3E' }
    };
    const pal = PALETTES[colorway] || PALETTES.od_green;
    const ledHex = resolveHex(accentColor, pal.accent);

    const baseFootH = 0.022 * S;
    const bodyW = 0.176 * S;
    const bodyH = 0.224 * S;
    const bodyD = 0.340 * S * bodyLength;
    const bodyCenterY = baseFootH + bodyH * 0.5;
    const frontZ = bodyD * 0.5;
    const rearZ = -bodyD * 0.5;

    const L = strictLayout({
        S,
        bodyLength,
        hasTacticalRail,
        baseFootH,
        bodyW,
        bodyH,
        bodyD,
        bodyCenterY,
        frontZ,
        rearZ,
        rObj: 0.056 * S,
        objY: bodyCenterY + bodyH * 0.19,
        objLen: 0.068 * S,
        rLaser: 0.035 * S,
        laserY: bodyCenterY - bodyH * 0.24,
        laserLen: 0.052 * S,
        rEye: 0.044 * S,
        eyeLen: 0.064 * S,
        rBat: 0.028 * S,
        rDial: 0.030 * S,
        dialH: 0.022 * S,
        oledH: 0.072 * S,
        oledD: 0.118 * S,
        topDeckY: baseFootH + bodyH
    });

    const matBody = makeMat('mat_rf_body', 'primary_surface', {
        color: pal.body, roughness: 0.60, metalness: 0.05, microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_rf_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_rf_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_rf_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFireBtn = makeMat('mat_rf_fire_btn', 'cloth_accent', {
        color: pal.fireBtn, roughness: 0.52, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_rf_glass', 'glass_clear', {
        color: '#BCEEFF', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.42,
        side: THREE.FrontSide, depthWrite: false
    });
    const matMirror = makeMat('mat_rf_mirror', 'glass_clear', {
        color: pal.mirror, roughness: 0.10, metalness: 0.42
    });
    const matLaserCore = makeMat('mat_rf_laser_core', 'emissive_core', {
        color: ledHex, roughness: 0.12, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.40,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.40,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matOledDecal = makeCanvasDecal('mat_rf_oled_decal', (ctx, w, h) => {
        ctx.fillStyle = '#08131A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = ledHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = ledHex;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('LRF-09 LOCK', 26, 46, w - 52);
        ctx.font = 'bold 84px monospace';
        ctx.fillText('842 m', 26, 140, w - 52);
        ctx.font = 'bold 24px monospace';
        ctx.fillStyle = '#9FE8FF';
        ctx.fillText('EL +14.2  WIND 3.4L', 26, 190, w - 52);
        for (let b = 0; b < 5; b++) {
            ctx.fillStyle = b < 4 ? ledHex : '#1E3A47';
            ctx.fillRect(26 + b * 24, 210, 18, 22);
        }
        ctx.fillStyle = '#9FE8FF';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('BAT 84%', 160, 229, w - 186);
    }, {
        width: 512, height: 256, roughness: 0.22, metalness: 0.05, transparent: false,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.20 : 0.30,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_rf_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#1E232A';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const r0 = i % 3 === 0 ? rad * 0.62 : rad * 0.72;
            ctx.strokeStyle = i === 0 ? '#FF6B35' : '#DCE4EE';
            ctx.lineWidth = i % 3 === 0 ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.86, cy + Math.sin(a) * rad * 0.86);
            ctx.stroke();
        }
        ctx.fillStyle = '#DCE4EE';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MIL', cx, cy - 14, rad * 1.1);
        ctx.font = 'bold 26px monospace';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('0.1', cx, cy + 20, rad * 1.0);
    }, {
        width: 256, height: 256, roughness: 0.32, metalness: 0.18, clipCircle: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.od_green;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_rf_body) matByName.mat_rf_body.color.set(p.body);
        if (matByName.mat_rf_rubber) matByName.mat_rf_rubber.color.set(p.rubber);
        if (matByName.mat_rf_metal) matByName.mat_rf_metal.color.set(p.metal);
        if (matByName.mat_rf_brass) matByName.mat_rf_brass.color.set(p.brass);
        if (matByName.mat_rf_mirror) matByName.mat_rf_mirror.color.set(p.mirror);
        if (matByName.mat_rf_fire_btn) matByName.mat_rf_fire_btn.color.set(p.fireBtn);
        if (matByName.mat_rf_laser_core) {
            matByName.mat_rf_laser_core.color.set(g);
            setDayEmissive(matByName.mat_rf_laser_core, g, 0.40);
            setNightEmissive(matByName.mat_rf_laser_core, g, 1.45);
        }
        if (matByName.mat_rf_oled_decal) {
            setDayEmissive(matByName.mat_rf_oled_decal, g, 0.30);
            setNightEmissive(matByName.mat_rf_oled_decal, g, 1.20);
        }
    });

    // ---- 1. Primary Chassis & Base Plinth ----
    const baseFootGeo = makeRoundedBox(L.bodyW * 0.88, L.baseFootH, L.bodyD * 0.84, 0.008 * S, 2, 2.45);
    const baseFoot = markNamedPart(makeMesh('rangefinder_base_foot', baseFootGeo, matRubber));
    baseFoot.position.set(0, L.baseFootH * 0.5, 0);
    animGroup.add(baseFoot);
    baseFootGeo.dispose();

    const tripodCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.001 * S], [0.026 * S, 0.001 * S], [0.028 * S, L.baseFootH * 0.55], [0, L.baseFootH * 0.55]
    ], 14));
    animGroup.add(makeMesh('rangefinder_tripod_boss', tripodCollarGeo, matBrass));
    tripodCollarGeo.dispose();

    const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.024 * S, 2, 2.55, 0.94));
    const chassis = markNamedPart(makeMesh('rangefinder_main_chassis', chassisGeo, matBody));
    chassis.position.set(0, L.bodyCenterY, 0);
    animGroup.add(chassis);
    chassisGeo.dispose();

    // Side rubberized armor grips + finger ribs
    const gripSideGeo = makeRoundedBox(0.022 * S, L.bodyH * 0.72, L.bodyD * 0.62, 0.008 * S, 2, 2.40);
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const gripPanel = markNamedPart(makeMesh(`rangefinder_grip_armor_${tag}`, gripSideGeo, matRubber));
        gripPanel.position.set(sgn * (L.bodyW * 0.49), L.bodyCenterY - 0.012 * S, -L.bodyD * 0.04);
        animGroup.add(gripPanel);
    }
    gripSideGeo.dispose();

    const ribGeo = makeRoundedBox(0.010 * S, L.bodyH * 0.44, 0.016 * S, 0.004 * S, 1, 2.4);
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        for (let r = 0; r < 3; r++) {
            const rib = makeMesh(`rangefinder_grip_rib_${tag}_${r + 1}`, ribGeo, matMetal);
            rib.position.set(sgn * (L.bodyW * 0.555), L.bodyCenterY - 0.022 * S, (-0.068 + r * 0.036) * S * L.bodyLength);
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    // ---- 2. Front Optical Faceplate & Upper Objective Barrel ----
    const frontBezelGeo = makeRecessedPanel(L.bodyW * 0.86, L.bodyH * 0.86, 0.026 * S, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
    const frontBezel = markNamedPart(makeMesh('rangefinder_front_bezel', frontBezelGeo, matRubber));
    frontBezel.position.set(0, L.bodyCenterY, L.frontZ + 0.004 * S);
    animGroup.add(frontBezel);
    frontBezelGeo.dispose();

    const objBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rObj * 1.12, 0], [L.rObj * 1.12, L.objLen * 0.30],
        [L.rObj * 1.04, L.objLen * 0.36], [L.rObj * 1.04, L.objLen * 0.84],
        [L.rObj * 0.96, L.objLen], [L.rObj * 0.80, L.objLen],
        [L.rObj * 0.78, L.objLen * 0.72], [0, L.objLen * 0.72]
    ], 20));
    const objBarrel = markNamedPart(makeMesh('rangefinder_obj_barrel', objBarrelGeo, matMetal));
    objBarrel.rotation.x = Math.PI * 0.5;
    objBarrel.position.set(0, L.objY, L.frontZ - 0.008 * S);
    animGroup.add(objBarrel);
    objBarrelGeo.dispose();

    const focusRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rObj * 1.16, 0], [L.rObj * 1.18, L.objLen * 0.28], [0, L.objLen * 0.28]
    ], 18));
    const focusRing = makeMesh('rangefinder_focus_ring', focusRingGeo, matBrass);
    focusRing.rotation.x = Math.PI * 0.5;
    focusRing.position.set(0, L.objY, L.frontZ + L.objLen * 0.34);
    animGroup.add(focusRing);
    focusRingGeo.dispose();

    const objMirrorGeo = makeLatheProfile([
        [0, 0], [L.rObj * 0.77, 0], [L.rObj * 0.77, 0.010 * S], [0, 0.015 * S]
    ], 18);
    const objMirror = makeMesh('rangefinder_obj_mirror', objMirrorGeo, matMirror, false);
    objMirror.rotation.x = Math.PI * 0.5;
    objMirror.position.set(0, L.objY, L.frontZ + L.objLen * 0.62);
    animGroup.add(objMirror);
    objMirrorGeo.dispose();

    const objGlassGeo = makeLatheProfile([
        [0, 0], [L.rObj * 0.80, 0], [L.rObj * 0.80, 0.006 * S], [L.rObj * 0.52, 0.014 * S], [0, 0.017 * S]
    ], 18);
    const objGlass = markNamedPart(makeMesh('rangefinder_obj_glass', objGlassGeo, matGlass, false));
    objGlass.rotation.x = Math.PI * 0.5;
    objGlass.position.set(0, L.objY, L.frontZ + L.objLen * 0.78);
    animGroup.add(objGlass);
    objGlassGeo.dispose();

    // ---- 3. Lower Laser Emitter (core_pivot Standard Energy Core) ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.laserY, L.frontZ + 0.002 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    markNamedPart(corePivot);

    const laserShroudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S], [L.rLaser * 1.18, -0.010 * S], [L.rLaser * 1.12, L.laserLen * 0.52],
        [L.rLaser * 0.98, L.laserLen], [L.rLaser * 0.76, L.laserLen],
        [L.rLaser * 0.74, L.laserLen * 0.64], [0, L.laserLen * 0.64]
    ], 16));
    const laserShroud = markNamedPart(makeMesh('rangefinder_laser_shroud', laserShroudGeo, matMetal));
    laserShroud.rotation.x = Math.PI * 0.5;
    corePivot.add(laserShroud);
    laserShroudGeo.dispose();

    const laserCoreGeo = makeLatheProfile([
        [0, 0], [L.rLaser * 0.68, 0], [L.rLaser * 0.68, 0.010 * S], [L.rLaser * 0.36, 0.016 * S], [0, 0.018 * S]
    ], 14);
    const laserCore = markNamedPart(makeMesh('rangefinder_laser_core', laserCoreGeo, matLaserCore, false));
    laserCore.rotation.x = Math.PI * 0.5;
    laserCore.position.set(0, 0, L.laserLen * 0.56);
    corePivot.add(laserCore);
    laserCoreGeo.dispose();

    const laserGlassGeo = makeLatheProfile([
        [0, 0], [L.rLaser * 0.76, 0], [L.rLaser * 0.76, 0.005 * S], [0, 0.011 * S]
    ], 14);
    const laserGlass = makeMesh('rangefinder_laser_glass', laserGlassGeo, matGlass, false);
    laserGlass.rotation.x = Math.PI * 0.5;
    laserGlass.position.set(0, 0, L.laserLen * 0.78);
    corePivot.add(laserGlass);
    laserGlassGeo.dispose();

    // ---- 4. Rear Eyepiece, Diopter & Battery Cap (Back 3/4 Hero Detail) ----
    const rearPlateGeo = makeRecessedPanel(L.bodyW * 0.84, L.bodyH * 0.84, 0.022 * S, 0.014 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
    const rearPlate = markNamedPart(makeMesh('rangefinder_rear_plate', rearPlateGeo, matRubber));
    rearPlate.position.set(0, L.bodyCenterY, L.rearZ - 0.004 * S);
    animGroup.add(rearPlate);
    rearPlateGeo.dispose();

    const eyecupGeo = makeLatheProfile([
        [0, 0], [L.rEye * 0.96, 0], [L.rEye * 0.92, L.eyeLen * 0.45],
        [L.rEye * 1.14, L.eyeLen * 0.88], [L.rEye * 1.06, L.eyeLen],
        [L.rEye * 0.74, L.eyeLen], [L.rEye * 0.68, L.eyeLen * 0.55], [0, L.eyeLen * 0.55]
    ], 18);
    const eyecup = markNamedPart(makeMesh('rangefinder_eyecup', eyecupGeo, matRubber));
    eyecup.rotation.x = -Math.PI * 0.5;
    eyecup.position.set(0, L.objY, L.rearZ + 0.008 * S);
    animGroup.add(eyecup);
    eyecupGeo.dispose();

    const diopterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rEye * 1.08, 0], [L.rEye * 1.08, 0.018 * S], [0, 0.018 * S]
    ], 16));
    const diopterRing = makeMesh('rangefinder_diopter_ring', diopterGeo, matBrass);
    diopterRing.rotation.x = -Math.PI * 0.5;
    diopterRing.position.set(0, L.objY, L.rearZ - 0.008 * S);
    animGroup.add(diopterRing);
    diopterGeo.dispose();

    const eyeLensGeo = makeLatheProfile([
        [0, 0], [L.rEye * 0.66, 0], [L.rEye * 0.66, 0.008 * S], [0, 0.012 * S]
    ], 14);
    const eyeLens = makeMesh('rangefinder_eye_lens', eyeLensGeo, matMirror, false);
    eyeLens.rotation.x = -Math.PI * 0.5;
    eyeLens.position.set(0, L.objY, L.rearZ - L.eyeLen * 0.45);
    animGroup.add(eyeLens);
    eyeLensGeo.dispose();

    const batCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBat, 0], [L.rBat * 1.04, 0.018 * S], [L.rBat * 0.88, 0.024 * S], [0, 0.024 * S]
    ], 14));
    const batCap = markNamedPart(makeMesh('rangefinder_battery_cap', batCapGeo, matMetal));
    batCap.rotation.x = -Math.PI * 0.5;
    batCap.position.set(0, L.laserY, L.rearZ + 0.006 * S);
    animGroup.add(batCap);
    batCapGeo.dispose();

    const batSlotGeo = makeRoundedBox(L.rBat * 1.25, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4);
    const batSlot = makeMesh('rangefinder_battery_slot', batSlotGeo, matBrass);
    batSlot.position.set(0, L.laserY, L.rearZ - 0.019 * S);
    animGroup.add(batSlot);
    batSlotGeo.dispose();

    // ---- 5. Top Control Deck, Buttons & Status LED (Top-Down Hero Detail) ----
    const topDeckGeo = makeRoundedBox(L.bodyW * 0.72, 0.024 * S, L.bodyD * 0.78, 0.008 * S, 2, 2.45);
    const topDeck = markNamedPart(makeMesh('rangefinder_top_deck', topDeckGeo, matRubber));
    topDeck.position.set(0, L.topDeckY - 0.002 * S, -L.bodyD * 0.04);
    animGroup.add(topDeck);
    topDeckGeo.dispose();

    const btnCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.026 * S, 0.012 * S], [0.020 * S, 0.016 * S], [0, 0.016 * S]
    ], 14));
    const fireCollar = makeMesh('rangefinder_fire_collar', btnCollarGeo, matBrass);
    fireCollar.position.set(0, L.topDeckY + 0.006 * S, -L.bodyD * 0.14);
    animGroup.add(fireCollar);
    btnCollarGeo.dispose();

    const fireBtnGeo = makeLatheProfile([
        [0, 0], [0.019 * S, 0], [0.018 * S, 0.012 * S], [0.010 * S, 0.018 * S], [0, 0.019 * S]
    ], 14);
    const fireBtn = markNamedPart(makeMesh('rangefinder_btn_fire', fireBtnGeo, matFireBtn));
    fireBtn.position.set(0, L.topDeckY + 0.016 * S, -L.bodyD * 0.14);
    animGroup.add(fireBtn);
    fireBtnGeo.dispose();

    const modeBtnGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.024 * S, 0.005 * S, 1, 2.4);
    const modeBtn = makeMesh('rangefinder_btn_mode', modeBtnGeo, matMetal);
    modeBtn.position.set(0, L.topDeckY + 0.014 * S, -L.bodyD * 0.28);
    animGroup.add(modeBtn);
    modeBtnGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    const statusLed = makeMesh('rangefinder_status_led', ledGeo, matLaserCore, false);
    statusLed.position.set(0.036 * S, L.topDeckY + 0.011 * S, -L.bodyD * 0.28);
    animGroup.add(statusLed);
    ledGeo.dispose();

    // ---- 6. Side Ballistic OLED Display (+X) & Elevation Turret Dial (-X) ----
    const oledBezelGeo = makeRecessedPanel(0.022 * S, L.oledH, L.oledD, 0.009 * S, 0.009 * S, 0.004 * S, { upAxis: '+x' });
    const oledBezel = markNamedPart(makeMesh('rangefinder_oled_bezel', oledBezelGeo, matMetal));
    oledBezel.position.set(L.bodyW * 0.48, L.bodyCenterY + 0.036 * S, L.bodyD * 0.08);
    animGroup.add(oledBezel);
    oledBezelGeo.dispose();

    mountSurfaceDecal('rangefinder_oled_screen', oledBezel, matOledDecal, [L.oledD * 0.78, L.oledH * 0.72], {
        face: '+x', insideRecess: true, recessDepth: 0.009 * S, surfaceOffset: 0.003 * S
    });

    const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rDial * 1.08, 0], [L.rDial * 1.08, L.dialH * 0.55],
        [L.rDial, L.dialH * 0.85], [L.rDial * 0.92, L.dialH], [0, L.dialH]
    ], 18));
    const sideDial = markNamedPart(makeMesh('rangefinder_side_dial', dialGeo, matMetal));
    sideDial.rotation.z = Math.PI * 0.5;
    sideDial.position.set(-L.bodyW * 0.46, L.bodyCenterY + 0.038 * S, L.bodyD * 0.08);
    animGroup.add(sideDial);
    dialGeo.dispose();

    mountSurfaceDecal('rangefinder_dial_face', sideDial, matDialDecal, [L.rDial * 1.62, L.rDial * 1.62], {
        face: '-x', shape: 'circle', surfaceOffset: 0.003 * S
    });

    // Corner hex fasteners on chassis flanks
    const boltGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        for (const [bi, by, bz] of [
            [1, L.bodyCenterY + L.bodyH * 0.34, L.frontZ - 0.032 * S],
            [2, L.bodyCenterY - L.bodyH * 0.34, L.frontZ - 0.032 * S],
            [3, L.bodyCenterY + L.bodyH * 0.34, L.rearZ + 0.032 * S],
            [4, L.bodyCenterY - L.bodyH * 0.34, L.rearZ + 0.032 * S]
        ]) {
            const bolt = makeMesh(`rangefinder_bolt_${tag}_${bi}`, boltGeo, matBrass);
            bolt.position.set(sgn * (L.bodyW * 0.485), by, bz);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // ---- 7. Conditional Tactical Rail, Flip-Up Lens Cap & Lanyard Loop ----
    if (L.hasTacticalRail) {
        const railLen = L.bodyD * 0.44;
        const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, railLen, 0.004 * S, 1, 2.5));
        const railBase = markNamedPart(makeMesh('rangefinder_picatinny_rail', railBaseGeo, matMetal));
        railBase.position.set(0, L.topDeckY + 0.014 * S, L.bodyD * 0.14);
        animGroup.add(railBase);
        railBaseGeo.dispose();

        const lugGeo = makeRoundedBox(0.052 * S, 0.009 * S, 0.014 * S, 0.002 * S, 1, 2.5);
        for (let i = 0; i < 5; i++) {
            const t = (i / 4) - 0.5;
            const lug = makeMesh(`rangefinder_rail_lug_${i + 1}`, lugGeo, matMetal);
            lug.position.set(0, L.topDeckY + 0.023 * S, L.bodyD * 0.14 + t * (railLen * 0.78));
            animGroup.add(lug);
        }
        lugGeo.dispose();

        // Hinged flip-up front objective dust cover (Zeroed Rest Pose + Offset Sink)
        const lensCapPivot = mountPivotAtLocal('lens_cap_pivot', animGroup, [0, L.objY + L.rObj * 1.02, L.frontZ + L.objLen - 0.010 * S], {
            role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-115, 0] }
        });
        markNamedPart(lensCapPivot);

        const hingeKnuckleGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.4);
        const hingeKnuckle = makeMesh('rangefinder_cap_hinge', hingeKnuckleGeo, matBrass);
        hingeKnuckle.position.set(0, 0, -0.004 * S);
        lensCapPivot.add(hingeKnuckle);
        hingeKnuckleGeo.dispose();

        const lensCapOffset = makeOffsetGroup(lensCapPivot, 'lens_cap_offset', { rot: [-1.52, 0, 0] });
        const capLidGeo = makeLatheProfile([
            [0, 0], [L.rObj * 1.04, 0], [L.rObj * 1.04, 0.014 * S], [L.rObj * 0.90, 0.019 * S], [0, 0.019 * S]
        ], 18);
        const capLid = markNamedPart(makeMesh('rangefinder_lens_cap', capLidGeo, matRubber));
        capLid.rotation.x = Math.PI * 0.5;
        capLid.position.set(0, -L.rObj * 1.02, 0.002 * S);
        lensCapOffset.add(capLid);
        capLidGeo.dispose();

        // Asymmetric rear-right lanyard lug & D-ring
        const lugMountGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.4);
        const lugMount = makeMesh('rangefinder_lanyard_lug', lugMountGeo, matMetal);
        lugMount.position.set(-L.bodyW * 0.49, L.bodyCenterY - 0.048 * S, L.rearZ + 0.038 * S);
        animGroup.add(lugMount);
        lugMountGeo.dispose();

        const ringPts = [];
        for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2;
            ringPts.push([
                -L.bodyW * 0.52 - Math.cos(a) * 0.016 * S,
                L.bodyCenterY - 0.048 * S + Math.sin(a) * 0.016 * S,
                L.rearZ + 0.038 * S
            ]);
        }
        const lanyardRingGeo = makeTaperedTube(ringPts, 0.0045 * S, 12, 6, { closed: true });
        animGroup.add(markNamedPart(makeMesh('rangefinder_lanyard_ring', lanyardRingGeo, matBrass)));
        lanyardRingGeo.dispose();
    }

    // ---- 8. Sockets & Analytical Collider ----
    addSocket('pickup_center', animGroup, [0, L.bodyCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('muzzle_fx', animGroup, [0, L.laserY, L.frontZ + L.laserLen + 0.006 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    if (L.hasTacticalRail) {
        addSocket('optic_rail', animGroup, [0, L.topDeckY + 0.028 * S, L.bodyD * 0.14], [0, 0, 0], { accepts: ['prop_small'] });
    }

    addAutoCollider(animGroup, { name: 'col_rangefinder_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}