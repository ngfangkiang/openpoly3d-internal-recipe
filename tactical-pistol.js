// Asset: tactical_pistol | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (ranged_firearm) | Rig: handheld_showcase
// Grip centered at [0,0,0], muzzle along +Z, prismatic recoil_slide_pivot along -Z

export const meta = {
    id: 'tactical_pistol',
    name: 'Tactical Sidearm Pistol',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'recoil_slide', 'optic_mount', 'underbarrel_mount', 'energy_core'],
    sceneTags: ['weapon', 'pistol', 'sidearm', 'firearm', 'tactical', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.34, step: 0.02 },
        slideWidth: { type: 'number', group: 'proportion', default: 0.056, min: 0.048, max: 0.068, step: 0.004 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'reflex_compensator', options: ['standard', 'reflex_compensator', 'suppressor_laser'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Sidearm', values: { rarity: 'epic', accentColor: '', barrelLength: 0.24, slideWidth: 0.056, attachmentStyle: 'reflex_compensator', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Officer', values: { rarity: 'rare', accentColor: '', barrelLength: 0.18, slideWidth: 0.048, attachmentStyle: 'standard', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Spec-Ops Silenced', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.34, slideWidth: 0.068, attachmentStyle: 'suppressor_laser', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Recon', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.26, slideWidth: 0.056, attachmentStyle: 'suppressor_laser', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Match Comp', values: { rarity: 'legendary', accentColor: '#FF9E2C', barrelLength: 0.30, slideWidth: 0.064, attachmentStyle: 'reflex_compensator', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_carbine_rifle', 'cyber_trooper_hero', 'ammo_crate_tactical', 'holo_reflex_sight'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeRecessedPanel, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.18, 0.34, 0.24);
    const slideWidth = clamp(options.slideWidth, 0.048, 0.068, 0.056);
    const attachmentStyle = pick(options.attachmentStyle, ['standard', 'reflex_compensator', 'suppressor_laser'], 'reflex_compensator');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, slideWidth, attachmentStyle, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { slide: '#8C9AA8', frame: '#323842', hardware: '#B8C4D0', grip: '#2B3038', glow: '#00E5FF' },
        epic: { slide: '#6E7A8A', frame: '#292F3A', hardware: '#D4A24C', grip: '#252A32', glow: '#00E5FF' },
        legendary: { slide: '#D6DDE6', frame: '#2B2D36', hardware: '#D4A24C', grip: '#4A3424', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelMaxZ = barrelLength * S;
    const slideRearZ = -0.064 * S;
    const slideFrontZ = barrelMaxZ - 0.016 * S;
    const frameRearZ = -0.056 * S;
    const frameFrontZ = barrelMaxZ - 0.024 * S;

    const L = strictLayout({
        S,
        slideW: slideWidth * S,
        slideH: 0.052 * S,
        slideRearZ,
        slideFrontZ,
        slideLen: slideFrontZ - slideRearZ,
        slideCenterY: 0.120 * S,
        slideCenterZ: (slideRearZ + slideFrontZ) * 0.5,
        frameW: slideWidth * 0.94 * S,
        frameH: 0.038 * S,
        frameRearZ,
        frameFrontZ,
        frameLen: frameFrontZ - frameRearZ,
        frameCenterY: 0.079 * S,
        frameCenterZ: (frameRearZ + frameFrontZ) * 0.5,
        gripW: slideWidth * 0.86 * S,
        barrelMaxZ,
        barrelY: 0.122 * S,
        rBarrel: 0.0145 * S,
        rBore: 0.0085 * S,
        rSupp: 0.022 * S,
        rLaser: 0.013 * S,
        rRivet: 0.0055 * S,
        rPin: 0.0065 * S,
        railStartZ: 0.104 * S,
        railEndZ: frameFrontZ - 0.006 * S,
        recoilStroke: 0.044 * S,
        compLen: 0.056 * S,
        suppLen: 0.145 * S
    });

    const matSlide = makeMat('mat_pistol_slide', 'primary_surface', {
        color: pal.slide, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_pistol_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.40, hdrMetalness: 0.76
    });
    const matHardware = makeMat('mat_pistol_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_pistol_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.80, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matDark = makeMat('mat_pistol_dark', 'metal_hardware', {
        color: '#1E2229', roughness: 0.46, metalness: 0.46, hdrMetalness: 0.78
    });
    const matGlass = makeMat('mat_pistol_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_pistol_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pistol_slide) matByName.mat_pistol_slide.color.set(p.slide);
        if (matByName.mat_pistol_frame) matByName.mat_pistol_frame.color.set(p.frame);
        if (matByName.mat_pistol_hardware) matByName.mat_pistol_hardware.color.set(p.hardware);
        if (matByName.mat_pistol_grip) matByName.mat_pistol_grip.color.set(p.grip);
        if (matByName.mat_pistol_glow) {
            matByName.mat_pistol_glow.color.set(g);
            setDayEmissive(matByName.mat_pistol_glow, g, 0.42);
            setNightEmissive(matByName.mat_pistol_glow, g, 1.5);
        }
    });

    // 1. Ergonomic Grip & Magwell (grip center strictly at [0, 0, 0])
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.044 * S, 0.070 * S],
        [0.032 * S, 0.070 * S],
        [0.022 * S, -0.004 * S],
        [0.008 * S, -0.080 * S],
        [-0.058 * S, -0.084 * S],
        [-0.048 * S, -0.006 * S]
    ], L.gripW, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.10);
    const gripMesh = markNamedPart(makeMesh('pistol_grip_body', gripGeo, matFrame));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const panelGeo = makeRoundedBox(0.011 * S, 0.118 * S, 0.048 * S, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const gp = markNamedPart(makeMesh(`pistol_grip_panel_${sx > 0 ? 'l' : 'r'}`, panelGeo, matGrip));
        gp.position.set(sx * (L.gripW * 0.5 + 0.001 * S), -0.006 * S, -0.012 * S);
        gp.rotation.x = 0.16;
        animGroup.add(gp);
    }
    panelGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [ry, rz, idx] of [[0.034 * S, -0.008 * S, 0], [-0.046 * S, -0.020 * S, 1]]) {
            const riv = makeMesh(`pistol_grip_rivet_${sx > 0 ? 'l' : 'r'}_${idx}`, rivetGeo, matHardware);
            riv.position.set(sx * (L.gripW * 0.5 + 0.0065 * S), ry, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const magwellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 1.20, 0.026 * S, 0.082 * S, 0.006 * S, 2, 2.5));
    const magwell = markNamedPart(makeMesh('pistol_magwell', magwellGeo, matHardware));
    magwell.position.set(0, -0.086 * S, -0.025 * S);
    magwell.rotation.x = 0.06;
    animGroup.add(magwell);
    magwellGeo.dispose();

    const magBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 1.06, 0.030 * S, 0.074 * S, 0.006 * S, 2, 2.5));
    const magBase = markNamedPart(makeMesh('pistol_mag_baseplate', magBaseGeo, matDark));
    magBase.position.set(0, -0.106 * S, -0.027 * S);
    magBase.rotation.x = 0.06;
    animGroup.add(magBase);
    magBaseGeo.dispose();

    const beaverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.074 * S, 0.084 * S],
        [-0.034 * S, 0.092 * S],
        [-0.034 * S, 0.062 * S],
        [-0.054 * S, 0.060 * S],
        [-0.074 * S, 0.074 * S]
    ], L.frameW * 0.86, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.10);
    const beavertail = makeMesh('pistol_beavertail', beaverGeo, matFrame);
    animGroup.add(beavertail);
    beaverGeo.dispose();

    // 2. Lower Frame, Trigger Guard, Trigger Pivot & Underbarrel Rail
    const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.frameH, L.frameLen, 0.008 * S, 2, 2.55), 0.12);
    const frameMain = markNamedPart(makeMesh('pistol_frame_main', frameGeo, matFrame));
    frameMain.position.set(0, L.frameCenterY, L.frameCenterZ);
    animGroup.add(frameMain);
    frameGeo.dispose();

    const tgGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [
            [0.018 * S, 0.068 * S],
            [0.102 * S, 0.068 * S],
            [0.094 * S, 0.012 * S],
            [0.016 * S, 0.012 * S]
        ],
        L.frameW * 0.56,
        0.004 * S,
        {
            axis: 'x',
            cornerRadius: 0.006 * S,
            bevelSegments: 2,
            holes: [[
                [0.028 * S, 0.056 * S],
                [0.088 * S, 0.056 * S],
                [0.082 * S, 0.024 * S],
                [0.028 * S, 0.024 * S]
            ]]
        }
    ), 0.10);
    const triggerGuard = markNamedPart(makeMesh('pistol_trigger_guard', tgGeo, matFrame));
    animGroup.add(triggerGuard);
    tgGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.060 * S, 0.056 * S], {
        role: 'trigger', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 26] }
    }));
    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.006 * S, 0.004 * S],
        [0.006 * S, 0.004 * S],
        [0.002 * S, -0.018 * S],
        [0.010 * S, -0.032 * S],
        [0.000 * S, -0.034 * S],
        [-0.008 * S, -0.016 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    triggerPivot.add(makeMesh('pistol_trigger_shoe', trigGeo, matHardware));
    trigGeo.dispose();

    const railLen = Math.max(0.038 * S, L.railEndZ - L.railStartZ);
    const railBaseGeo = makeRoundedBox(L.frameW * 0.78, 0.014 * S, railLen, 0.003 * S, 2, 2.4);
    const railBase = markNamedPart(makeMesh('pistol_rail_base', railBaseGeo, matDark));
    railBase.position.set(0, 0.056 * S, (L.railStartZ + L.railEndZ) * 0.5);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const lugGeo = makeRoundedBox(L.frameW * 0.84, 0.009 * S, 0.010 * S, 0.002 * S, 2, 2.3);
    const lugCount = 3;
    for (let i = 0; i < lugCount; i++) {
        const t = lugCount > 1 ? i / (lugCount - 1) : 0.5;
        const lug = makeMesh(`pistol_rail_lug_${i}`, lugGeo, matHardware);
        lug.position.set(0, 0.050 * S, L.railStartZ + 0.010 * S + t * Math.max(0.016 * S, railLen - 0.020 * S));
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // Asymmetric tactical controls & bobbed hammer
    const stopGeo = makeRoundedBox(0.010 * S, 0.014 * S, 0.044 * S, 0.003 * S, 2, 2.4);
    const slideStopL = markNamedPart(makeMesh('pistol_slide_stop_l', stopGeo, matHardware));
    slideStopL.position.set(L.frameW * 0.5 + 0.003 * S, 0.088 * S, 0.036 * S);
    animGroup.add(slideStopL);
    stopGeo.dispose();

    const magBtnGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.010 * S], [0.007 * S, 0.012 * S], [0, 0.012 * S]], 10);
    const magBtn = makeMesh('pistol_mag_release_l', magBtnGeo, matHardware);
    magBtn.rotation.z = -Math.PI * 0.5;
    magBtn.position.set(L.frameW * 0.5 - 0.003 * S, 0.044 * S, 0.016 * S);
    animGroup.add(magBtn);
    magBtnGeo.dispose();

    const pinGeo = makeLatheProfile([[0, -L.frameW * 0.54], [L.rPin, -L.frameW * 0.54], [L.rPin, L.frameW * 0.54], [0, L.frameW * 0.54]], 10);
    const takedownPin = makeMesh('pistol_takedown_pin', pinGeo, matHardware);
    takedownPin.rotation.z = -Math.PI * 0.5;
    takedownPin.position.set(0, 0.080 * S, 0.080 * S);
    animGroup.add(takedownPin);
    pinGeo.dispose();

    const hammerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.004 * S, -0.008 * S],
        [-0.018 * S, 0.012 * S],
        [-0.014 * S, 0.022 * S],
        [0.008 * S, 0.012 * S]
    ], 0.016 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    const hammer = markNamedPart(makeMesh('pistol_hammer', hammerGeo, matHardware));
    hammer.position.set(0, 0.094 * S, L.slideRearZ + 0.004 * S);
    animGroup.add(hammer);
    hammerGeo.dispose();

    // Side tactical energy-core cradle (+X asymmetric focal accent) + core_pivot
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.028 * S, 0.036 * S, 0.004 * S, 2, 2.4));
    const coreCradle = markNamedPart(makeMesh('pistol_core_cradle', cradleGeo, matHardware));
    coreCradle.position.set(L.frameW * 0.5 + 0.003 * S, L.frameCenterY, 0.104 * S);
    animGroup.add(coreCradle);
    cradleGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.frameW * 0.5 + 0.013 * S, L.frameCenterY, 0.104 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    corePivot.add(makeMesh('pistol_core_gem', gemGeo, matGlow, false));
    gemGeo.dispose();

    // 3. Barrel Assembly & Recoil Guide Rod (Zero-Obstruction +Z Bore Corridor)
    const barrelStartZ = 0.040 * S;
    const barrelSpan = L.barrelMaxZ - barrelStartZ;
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.12, 0],
        [L.rBarrel * 1.12, barrelSpan * 0.35],
        [L.rBarrel, barrelSpan * 0.38],
        [L.rBarrel, barrelSpan],
        [0, barrelSpan]
    ], 16);
    const barrelOuter = markNamedPart(makeMesh('pistol_barrel_outer', barrelGeo, matHardware));
    barrelOuter.rotation.x = Math.PI * 0.5;
    barrelOuter.position.set(0, L.barrelY, barrelStartZ);
    animGroup.add(barrelOuter);
    barrelGeo.dispose();

    const crownGeo = makeLatheProfile([
        [0, 0],
        [L.rBore, 0],
        [L.rBore, 0.008 * S],
        [0, 0.008 * S]
    ], 14);
    const barrelCrown = makeMesh('pistol_barrel_crown', crownGeo, matDark);
    barrelCrown.rotation.x = Math.PI * 0.5;
    barrelCrown.position.set(0, L.barrelY, L.barrelMaxZ - 0.004 * S);
    animGroup.add(barrelCrown);
    crownGeo.dispose();

    const guideCapGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.016 * S], [0.007 * S, 0.018 * S], [0, 0.018 * S]], 12);
    const guideCap = makeMesh('pistol_guide_rod_cap', guideCapGeo, matHardware);
    guideCap.rotation.x = Math.PI * 0.5;
    guideCap.position.set(0, 0.096 * S, L.slideFrontZ - 0.010 * S);
    animGroup.add(guideCap);
    guideCapGeo.dispose();

    // 4. Reciprocating Slide (prismatic_slide strictly backward along -Z)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.slideCenterY, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));
    const slideHost = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const slideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slideW, L.slideH, L.slideLen, 0.010 * S, 2, 2.6), 0.16);
    const slideMain = markNamedPart(makeMesh('pistol_slide_main', slideGeo, matSlide));
    slideMain.position.set(0, 0, L.slideCenterZ);
    slideHost.add(slideMain);
    slideGeo.dispose();

    const crownRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slideW * 0.70, 0.012 * S, L.slideLen * 0.94, 0.004 * S, 2, 2.45), 0.14);
    const slideCrown = markNamedPart(makeMesh('pistol_slide_crown', crownRibGeo, matFrame));
    slideCrown.position.set(0, L.slideH * 0.5 + 0.002 * S, L.slideCenterZ);
    slideHost.add(slideCrown);
    crownRibGeo.dispose();

    // Recessed side serration panels (recess back plane strictly >= 0.006*S proud of slide outer X)
    const serrLen = Math.min(0.072 * S, L.slideLen * 0.34);
    for (const sx of [-1, 1]) {
        const serrGeo = makeRecessedPanel(0.013 * S, L.slideH * 0.58, serrLen, 0.005 * S, 0.003 * S, 0.002 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const serr = markNamedPart(makeMesh(`pistol_serration_panel_${sx > 0 ? 'l' : 'r'}`, serrGeo, matFrame));
        serr.position.set(sx * (L.slideW * 0.5 + 0.0025 * S), 0.002 * S, L.slideRearZ + serrLen * 0.65);
        slideHost.add(serr);
        serrGeo.dispose();
    }

    // Ejection port breech block on -X (right side)
    const ejectGeo = makeRoundedBox(0.012 * S, 0.022 * S, 0.048 * S, 0.003 * S, 2, 2.4);
    const ejectPort = markNamedPart(makeMesh('pistol_ejection_port', ejectGeo, matDark));
    ejectPort.position.set(-(L.slideW * 0.5 - 0.001 * S), 0.010 * S, 0.048 * S);
    slideHost.add(ejectPort);
    ejectGeo.dispose();

    // Iron sights (front + rear notched posts with glowing night tritium dots)
    const sightTopY = L.slideH * 0.5 + 0.014 * S;
    const rearPostGeo = makeRoundedBox(0.012 * S, 0.018 * S, 0.016 * S, 0.003 * S, 2, 2.4);
    const dotGeo = new THREE.SphereGeometry(0.0032 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const rPost = makeMesh(`pistol_rear_sight_${sx > 0 ? 'l' : 'r'}`, rearPostGeo, matDark);
        rPost.position.set(sx * 0.011 * S, sightTopY, L.slideRearZ + 0.016 * S);
        slideHost.add(rPost);

        const rDot = makeMesh(`pistol_rear_tritium_${sx > 0 ? 'l' : 'r'}`, dotGeo, matGlow, false);
        rDot.position.set(sx * 0.011 * S, sightTopY + 0.002 * S, L.slideRearZ + 0.007 * S);
        slideHost.add(rDot);
    }
    rearPostGeo.dispose();

    const frontPostGeo = makeRoundedBox(0.010 * S, 0.020 * S, 0.018 * S, 0.003 * S, 2, 2.4);
    const frontSight = makeMesh('pistol_front_sight', frontPostGeo, matDark);
    frontSight.position.set(0, sightTopY + 0.001 * S, L.slideFrontZ - 0.016 * S);
    slideHost.add(frontSight);
    frontPostGeo.dispose();

    const frontDot = makeMesh('pistol_front_tritium', dotGeo, matGlow, false);
    frontDot.position.set(0, sightTopY + 0.003 * S, L.slideFrontZ - 0.026 * S);
    slideHost.add(frontDot);
    dotGeo.dispose();

    // 5. High-Res Surface Decals (Rear Holo Ammo Counter + Frame Serial Plate)
    const ammoDecalMat = makeCanvasDecal('mat_pistol_ammo_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 124px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('15', w * 0.5, h * 0.54, w * 0.78);
    }, {
        width: 256, height: 256, roughness: 0.16, metalness: 0.15,
        transparent: false, emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('pistol_ammo_decal', slideMain, ammoDecalMat, [L.slideW * 0.62, L.slideH * 0.56], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: slideHost
    });

    const serialDecalMat = makeCanvasDecal('mat_pistol_serial_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('pistol_serial_decal', frameMain, serialDecalMat, [0.056 * S, 0.022 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0.02 * S, 0], parent: animGroup
    });

    // 6. Structure Attachments (Compensator + Reflex Sight OR Suppressor + Tactical Laser)
    let muzzleZ = L.barrelMaxZ + 0.008 * S;

    if (attachmentStyle === 'reflex_compensator') {
        const compZ = L.barrelMaxZ + L.compLen * 0.5 - 0.004 * S;
        const compGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slideW * 0.96, L.slideH * 0.96, L.compLen, 0.009 * S, 2, 2.55), 0.16);
        const compBody = markNamedPart(makeMesh('pistol_compensator_body', compGeo, matHardware));
        compBody.position.set(0, L.slideCenterY - 0.002 * S, compZ);
        animGroup.add(compBody);
        compGeo.dispose();

        const portGeo = makeRoundedBox(L.slideW * 0.52, 0.008 * S, 0.016 * S, 0.002 * S, 2, 2.3);
        for (const dz of [-0.012 * S, 0.012 * S]) {
            const port = makeMesh(`pistol_comp_port_${dz > 0 ? 'f' : 'r'}`, portGeo, matDark);
            port.position.set(0, L.slideCenterY + L.slideH * 0.46, compZ + dz);
            animGroup.add(port);
        }
        portGeo.dispose();

        const compBoreGeo = makeLatheProfile([[0, 0], [L.rBore * 1.15, 0], [L.rBore * 1.15, 0.010 * S], [0, 0.010 * S]], 14);
        const compBore = makeMesh('pistol_comp_bore', compBoreGeo, matDark);
        compBore.rotation.x = Math.PI * 0.5;
        compBore.position.set(0, L.barrelY, L.barrelMaxZ + L.compLen - 0.008 * S);
        animGroup.add(compBore);
        compBoreGeo.dispose();

        // Micro Reflex Optic mounted on slideHost
        const opticZ = L.slideRearZ + 0.056 * S;
        const opticBaseY = L.slideH * 0.5 + 0.012 * S;
        const opticBaseGeo = makeRoundedBox(L.slideW * 0.78, 0.014 * S, 0.052 * S, 0.003 * S, 2, 2.4);
        const opticBase = markNamedPart(makeMesh('pistol_reflex_base', opticBaseGeo, matDark));
        opticBase.position.set(0, opticBaseY, opticZ);
        slideHost.add(opticBase);
        opticBaseGeo.dispose();

        const hwOpt = L.slideW * 0.42;
        const opticHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-hwOpt, 0], [hwOpt, 0], [hwOpt * 0.88, 0.036 * S], [-hwOpt * 0.88, 0.036 * S]],
            0.034 * S, 0.003 * S,
            {
                axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2,
                holes: [[[-hwOpt * 0.68, 0.006 * S], [hwOpt * 0.68, 0.006 * S], [hwOpt * 0.60, 0.028 * S], [-hwOpt * 0.60, 0.028 * S]]]
            }
        ), 0.14);
        const opticHood = markNamedPart(makeMesh('pistol_reflex_hood', opticHoodGeo, matFrame));
        opticHood.position.set(0, opticBaseY + 0.004 * S, opticZ);
        slideHost.add(opticHood);
        opticHoodGeo.dispose();

        const lensGeo = makeRoundedBox(hwOpt * 1.32, 0.022 * S, 0.004 * S, 0.001 * S, 2, 2.2);
        const opticLens = makeMesh('pistol_reflex_lens', lensGeo, matGlass, false);
        opticLens.position.set(0, opticBaseY + 0.020 * S, opticZ + 0.006 * S);
        slideHost.add(opticLens);
        lensGeo.dispose();

        const retGeo = new THREE.SphereGeometry(0.0032 * S, 8, 6);
        const reticleDot = makeMesh('pistol_reflex_reticle', retGeo, matGlow, false);
        reticleDot.position.set(0, opticBaseY + 0.020 * S, opticZ + 0.002 * S);
        slideHost.add(reticleDot);
        retGeo.dispose();

        muzzleZ = L.barrelMaxZ + L.compLen + 0.002 * S;
    } else if (attachmentStyle === 'suppressor_laser') {
        const suppStartZ = L.barrelMaxZ - 0.008 * S;
        const suppGeo = makeLatheProfile([
            [0, 0],
            [L.rBarrel * 1.18, 0],
            [L.rBarrel * 1.18, 0.016 * S],
            [L.rSupp, 0.024 * S],
            [L.rSupp, L.suppLen * 0.35],
            [L.rSupp * 0.94, L.suppLen * 0.38],
            [L.rSupp * 0.94, L.suppLen * 0.44],
            [L.rSupp, L.suppLen * 0.47],
            [L.rSupp, L.suppLen * 0.88],
            [L.rSupp * 0.86, L.suppLen],
            [0, L.suppLen]
        ], 18);
        const suppressor = markNamedPart(makeMesh('pistol_suppressor', suppGeo, matDark));
        suppressor.rotation.x = Math.PI * 0.5;
        suppressor.position.set(0, L.barrelY, suppStartZ);
        animGroup.add(suppressor);
        suppGeo.dispose();

        const suppBoreGeo = makeLatheProfile([[0, 0], [L.rBore * 1.1, 0], [L.rBore * 1.1, 0.010 * S], [0, 0.010 * S]], 14);
        const suppBore = makeMesh('pistol_suppressor_bore', suppBoreGeo, matFrame);
        suppBore.rotation.x = Math.PI * 0.5;
        suppBore.position.set(0, L.barrelY, suppStartZ + L.suppLen - 0.005 * S);
        animGroup.add(suppBore);
        suppBoreGeo.dispose();

        // Underbarrel Tactical Laser Module
        const laserZ = (L.railStartZ + L.railEndZ) * 0.5 + 0.008 * S;
        const laserBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.84, 0.030 * S, 0.068 * S, 0.006 * S, 2, 2.5));
        const laserBody = markNamedPart(makeMesh('pistol_laser_housing', laserBodyGeo, matFrame));
        laserBody.position.set(0, 0.036 * S, laserZ);
        animGroup.add(laserBody);
        laserBodyGeo.dispose();

        const bezelGeo = makeLatheProfile([[0, 0], [L.rLaser, 0], [L.rLaser, 0.018 * S], [L.rLaser * 0.82, 0.022 * S], [0, 0.022 * S]], 14);
        const laserBezel = makeMesh('pistol_laser_bezel', bezelGeo, matHardware);
        laserBezel.rotation.x = Math.PI * 0.5;
        laserBezel.position.set(0, 0.036 * S, laserZ + 0.030 * S);
        animGroup.add(laserBezel);
        bezelGeo.dispose();

        const emitterGeo = new THREE.SphereGeometry(0.007 * S, 10, 8);
        const laserEmitter = makeMesh('pistol_laser_emitter', emitterGeo, matGlow, false);
        laserEmitter.position.set(0, 0.036 * S, laserZ + 0.049 * S);
        animGroup.add(laserEmitter);
        emitterGeo.dispose();

        muzzleZ = suppStartZ + L.suppLen + 0.006 * S;
    }

    // 7. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', slideHost, [0, L.slideH * 0.5 + 0.010 * S, L.slideRearZ + 0.056 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('underbarrel_slot', animGroup, [0, 0.046 * S, (L.railStartZ + L.railEndZ) * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_muzzle'] });

    addAutoCollider(animGroup, { name: 'col_pistol_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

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