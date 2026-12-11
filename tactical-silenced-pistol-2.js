// Asset: tactical_silenced_pistol | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)

export const meta = {
    id: 'tactical_silenced_pistol',
    name: 'Tactical Silenced Pistol',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'recoil_slide', 'suppressor', 'tactical_rail'],
    sceneTags: ['weapon', 'pistol', 'silenced', 'suppressor', 'tactical', 'stealth', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        suppressorLength: { type: 'number', group: 'proportion', default: 0.22, min: 0.14, max: 0.30, step: 0.04 },
        slideLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.22, max: 0.32, step: 0.02 },
        tacticalKit: { type: 'select', group: 'structure', default: 'full_specops', options: ['stealth_bare', 'optic_only', 'full_specops'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops Whisper', values: { rarity: 'epic', accentColor: '', suppressorLength: 0.22, slideLength: 0.26, tacticalKit: 'full_specops', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Covert', values: { rarity: 'rare', accentColor: '', suppressorLength: 0.14, slideLength: 0.22, tacticalKit: 'stealth_bare', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Assassin MK-II', values: { rarity: 'legendary', accentColor: '', suppressorLength: 0.30, slideLength: 0.32, tacticalKit: 'full_specops', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Tritium', values: { rarity: 'epic', accentColor: '#00E5FF', suppressorLength: 0.24, slideLength: 0.26, tacticalKit: 'optic_only', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Spy Classic', values: { rarity: 'legendary', accentColor: '#FF9E2C', suppressorLength: 0.26, slideLength: 0.24, tacticalKit: 'stealth_bare', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_combat_knife', 'stealth_agent_chibi', 'subsonic_ammo_case', 'reflex_holo_sight'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const suppressorLength = clamp(options.suppressorLength, 0.14, 0.30, 0.22);
    const slideLength = clamp(options.slideLength, 0.22, 0.32, 0.26);
    const tacticalKit = pick(options.tacticalKit, ['stealth_bare', 'optic_only', 'full_specops'], 'full_specops');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, suppressorLength, slideLength, tacticalKit, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { slide: '#687382', frame: '#363C46', grip: '#252A32', hardware: '#B8C4D0', supp: '#434B56', glow: '#39FF88' },
        epic: { slide: '#444C59', frame: '#2B303A', grip: '#1E222A', hardware: '#9AA8B8', supp: '#333944', glow: '#00E5FF' },
        legendary: { slide: '#393E48', frame: '#262A32', grip: '#4A3424', hardware: '#D4A24C', supp: '#2B3038', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasOptic = tacticalKit === 'optic_only' || tacticalKit === 'full_specops';
    const hasLaser = tacticalKit === 'full_specops';

    const slideRearZ = -0.044 * S;
    const slideL = slideLength * S;
    const slideFrontZ = slideRearZ + slideL;
    const suppL = suppressorLength * S;
    const frameTopY = 0.092 * S;
    const slideH = 0.058 * S;
    const slideY = frameTopY + slideH * 0.44;
    const barrelY = slideY + 0.004 * S;
    const suppStartZ = slideFrontZ + 0.014 * S;
    const muzzleZ = suppStartZ + suppL;

    const L = strictLayout({
        S,
        gripW: 0.044 * S,
        gripTiltX: 0.16,
        frameW: 0.050 * S,
        frameBotY: 0.052 * S,
        frameTopY,
        frameRearZ: -0.058 * S,
        slideRearZ,
        slideFrontZ,
        slideCenterZ: (slideRearZ + slideFrontZ) * 0.5,
        slideL,
        slideW: 0.056 * S,
        slideH,
        slideY,
        slideStroke: 0.052 * S,
        barrelY,
        rCollar: 0.0155 * S,
        rSupp: 0.0235 * S,
        suppStartZ,
        suppL,
        muzzleZ,
        railCenterZ: slideFrontZ - 0.058 * S,
        hasOptic,
        hasLaser
    });

    const matSlide = makeMat('mat_pistol_slide', 'primary_surface', {
        color: pal.slide, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_pistol_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.66, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matGrip = makeMat('mat_pistol_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matHardware = makeMat('mat_pistol_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matSupp = makeMat('mat_pistol_suppressor', 'primary_surface', {
        color: pal.supp, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matBore = makeMat('mat_pistol_bore', 'metal_hardware', {
        color: '#171A20', roughness: 0.74, metalness: 0.24
    });
    const matGlass = makeMat('mat_pistol_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matTritium = makeMat('mat_pistol_tritium', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pistol_slide) matByName.mat_pistol_slide.color.set(p.slide);
        if (matByName.mat_pistol_frame) matByName.mat_pistol_frame.color.set(p.frame);
        if (matByName.mat_pistol_grip) matByName.mat_pistol_grip.color.set(p.grip);
        if (matByName.mat_pistol_hardware) matByName.mat_pistol_hardware.color.set(p.hardware);
        if (matByName.mat_pistol_suppressor) matByName.mat_pistol_suppressor.color.set(p.supp);
        if (matByName.mat_pistol_tritium) {
            matByName.mat_pistol_tritium.color.set(g);
            setDayEmissive(matByName.mat_pistol_tritium, g, 0.35);
            setNightEmissive(matByName.mat_pistol_tritium, g, 1.55);
        }
    });

    // 1. Ergonomic Grip & Magazine Assembly (grip center strictly at [0, 0, 0])
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.052 * S, -0.094 * S],
        [0.012 * S, -0.090 * S],
        [0.034 * S, 0.044 * S],
        [0.038 * S, 0.068 * S],
        [-0.036 * S, 0.068 * S],
        [-0.030 * S, 0.018 * S]
    ], L.gripW, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.10);
    const gripCore = markNamedPart(makeMesh('pistol_grip_core', gripGeo, matFrame));
    animGroup.add(gripCore);
    gripGeo.dispose();

    const panelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.118 * S, 0.044 * S, 0.004 * S, 2, 2.4));
    const screwGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const panel = makeMesh(`pistol_grip_panel_${sx > 0 ? 'l' : 'r'}`, panelGeo, matGrip);
        panel.position.set(sx * (L.gripW * 0.5 + 0.002 * S), -0.014 * S, -0.007 * S);
        panel.rotation.x = L.gripTiltX;
        animGroup.add(panel);
        for (const [sy, sz] of [[0.032 * S, -0.002 * S], [-0.052 * S, -0.015 * S]]) {
            const sc = makeMesh(`grip_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 'top' : 'bot'}`, screwGeo, matHardware);
            sc.position.set(sx * (L.gripW * 0.5 + 0.0085 * S), sy, sz);
            animGroup.add(sc);
        }
    }
    panelGeo.dispose();
    screwGeo.dispose();

    const magBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 1.12, 0.026 * S, 0.072 * S, 0.006 * S, 2, 2.5));
    const magBase = markNamedPart(makeMesh('pistol_mag_baseplate', magBaseGeo, matHardware));
    magBase.position.set(0, -0.100 * S, -0.020 * S);
    magBase.rotation.x = L.gripTiltX * 0.65;
    animGroup.add(magBase);
    magBaseGeo.dispose();

    const lanyardGeo = new THREE.TorusGeometry(0.010 * S, 0.0035 * S, 6, 10);
    const lanyardLoop = makeMesh('pistol_lanyard_loop', lanyardGeo, matHardware);
    lanyardLoop.position.set(0, -0.094 * S, -0.056 * S);
    lanyardLoop.rotation.y = Math.PI * 0.5;
    animGroup.add(lanyardLoop);
    lanyardGeo.dispose();

    // 2. Lower Receiver Frame, Dustcover Rail & Trigger Guard
    const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.frameRearZ, L.frameTopY - 0.012 * S],
        [-0.034 * S, L.frameBotY + 0.006 * S],
        [L.slideFrontZ - 0.010 * S, L.frameBotY],
        [L.slideFrontZ - 0.002 * S, L.frameBotY + 0.014 * S],
        [L.slideFrontZ - 0.002 * S, L.frameTopY],
        [L.frameRearZ + 0.008 * S, L.frameTopY + 0.004 * S]
    ], L.frameW, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const frameMesh = markNamedPart(makeMesh('pistol_lower_frame', frameGeo, matFrame));
    animGroup.add(frameMesh);
    frameGeo.dispose();

    const railLugGeo = makeRoundedBox(L.frameW * 0.78, 0.009 * S, 0.012 * S, 0.0025 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const lug = makeMesh(`pistol_rail_lug_${i}`, railLugGeo, matFrame);
        lug.position.set(0, L.frameBotY - 0.003 * S, L.slideFrontZ - 0.022 * S - i * 0.020 * S);
        animGroup.add(lug);
    }
    railLugGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.024 * S, 0.058 * S],
        [0.026 * S, 0.002 * S],
        [0.102 * S, 0.002 * S],
        [0.114 * S, 0.058 * S]
    ], 0.026 * S, 0.004 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2,
        holes: [[
            [0.038 * S, 0.048 * S],
            [0.038 * S, 0.014 * S],
            [0.092 * S, 0.014 * S],
            [0.098 * S, 0.048 * S]
        ]]
    }), 0.10);
    const triggerGuard = markNamedPart(makeMesh('pistol_trigger_guard', guardGeo, matFrame));
    animGroup.add(triggerGuard);
    guardGeo.dispose();

    // Articulated Trigger & Spurred Hammer
    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.052 * S, 0.068 * S], {
        role: 'trigger', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 0] }
    }));
    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.006 * S, 0.006 * S],
        [0.006 * S, 0.006 * S],
        [0.002 * S, -0.028 * S],
        [-0.008 * S, -0.032 * S],
        [-0.004 * S, -0.012 * S]
    ], 0.012 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    triggerPivot.add(makeMesh('pistol_trigger', trigGeo, matHardware));
    trigGeo.dispose();

    const hammerPivot = markNamedPart(mountPivotAtLocal('hammer_pivot', animGroup, [0, L.frameTopY + 0.004 * S, L.slideRearZ + 0.002 * S], {
        role: 'hammer', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 0] }
    }));
    const hamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.008 * S, -0.004 * S],
        [0.008 * S, -0.004 * S],
        [0.004 * S, 0.026 * S],
        [-0.016 * S, 0.032 * S],
        [-0.020 * S, 0.022 * S],
        [-0.008 * S, 0.014 * S]
    ], 0.014 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
    hammerPivot.add(makeMesh('pistol_hammer', hamGeo, matHardware));
    hamGeo.dispose();

    // Asymmetric Left-Side Controls (Slide Stop, Thumb Safety, Mag Release) + Right Takedown Pin
    const slideStop = makeMesh('pistol_slide_stop', bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.013 * S, 0.048 * S, 0.003 * S, 2, 2.4)), matHardware);
    slideStop.position.set(L.frameW * 0.5 + 0.004 * S, L.frameTopY - 0.008 * S, 0.042 * S);
    animGroup.add(slideStop);

    const safetyLever = makeMesh('pistol_thumb_safety', bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.014 * S, 0.028 * S, 0.0035 * S, 2, 2.4)), matHardware);
    safetyLever.position.set(L.frameW * 0.5 + 0.004 * S, L.frameTopY - 0.004 * S, -0.022 * S);
    animGroup.add(safetyLever);

    const magRelease = makeMesh('pistol_mag_release', makeRoundedBox(0.010 * S, 0.014 * S, 0.016 * S, 0.003 * S, 2, 2.4), matHardware);
    magRelease.position.set(L.frameW * 0.5 + 0.003 * S, 0.036 * S, 0.022 * S);
    animGroup.add(magRelease);

    const pinGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, L.frameW + 0.012 * S, 8);
    pinGeo.rotateZ(Math.PI * 0.5);
    const takedownPin = makeMesh('pistol_takedown_pin', pinGeo, matHardware);
    takedownPin.position.set(0, L.frameTopY - 0.014 * S, 0.094 * S);
    animGroup.add(takedownPin);
    pinGeo.dispose();

    // 3. Reciprocating Slide Assembly (prismatic_slide strictly backward -Z)
    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.slideY, L.slideCenterZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.slideStroke, 0] }, defaultOpenRatio: 0
    }));

    const slideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slideW, L.slideH, L.slideL, 0.010 * S, 2, 2.55), 0.14);
    const slideMesh = markNamedPart(makeMesh('pistol_slide_body', slideGeo, matSlide));
    recoilSlidePivot.add(slideMesh);
    slideGeo.dispose();

    // Recessed Ejection Port & Extractor on -X side
    const portZ = 0.016 * S;
    const ejectPort = makeMesh('pistol_ejection_port', makeRoundedBox(0.014 * S, 0.026 * S, 0.056 * S, 0.003 * S, 2, 2.4), matBore);
    ejectPort.position.set(-L.slideW * 0.42, 0.012 * S, portZ);
    recoilSlidePivot.add(ejectPort);

    const chamberBlock = makeMesh('pistol_chamber_breech', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.048 * S, 0.004 * S, 2, 2.4)), matHardware);
    chamberBlock.position.set(-L.slideW * 0.24, 0.011 * S, portZ);
    recoilSlidePivot.add(chamberBlock);

    const extractor = makeMesh('pistol_extractor_claw', makeRoundedBox(0.007 * S, 0.010 * S, 0.032 * S, 0.002 * S, 2, 2.4), matHardware);
    extractor.position.set(-L.slideW * 0.50 - 0.001 * S, 0.006 * S, portZ - 0.042 * S);
    recoilSlidePivot.add(extractor);

    // Front & Rear Cocking Serrations (stepped proud for specular catch)
    const serrGeo = makeRoundedBox(0.006 * S, L.slideH * 0.62, 0.0065 * S, 0.0018 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (let i = 0; i < 4; i++) {
            const sr = makeMesh(`slide_serration_r_${sx > 0 ? 'l' : 'r'}_${i}`, serrGeo, matHardware);
            sr.position.set(sx * (L.slideW * 0.50 + 0.001 * S), -0.002 * S, -L.slideL * 0.38 + i * 0.014 * S);
            sr.rotation.x = 0.14;
            recoilSlidePivot.add(sr);
        }
        for (let i = 0; i < 3; i++) {
            const sf = makeMesh(`slide_serration_f_${sx > 0 ? 'l' : 'r'}_${i}`, serrGeo, matHardware);
            sf.position.set(sx * (L.slideW * 0.50 + 0.001 * S), -0.002 * S, L.slideL * 0.30 + i * 0.014 * S);
            sf.rotation.x = 0.14;
            recoilSlidePivot.add(sf);
        }
    }
    serrGeo.dispose();

    // Rear Slide Backplate & Suppressor-Height Tritium Iron Sights
    const backPlate = makeMesh('pistol_slide_backplate', bakeConvexEdgeHighlight(makeRoundedBox(L.slideW * 0.72, L.slideH * 0.70, 0.010 * S, 0.003 * S, 2, 2.4)), matHardware);
    backPlate.position.set(0, -0.002 * S, -L.slideL * 0.50 - 0.001 * S);
    recoilSlidePivot.add(backPlate);

    const sightDotGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
    const rearSightBase = makeMesh('pistol_rear_sight_base', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.010 * S, 0.018 * S, 0.0025 * S, 2, 2.4)), matFrame);
    rearSightBase.position.set(0, L.slideH * 0.5 + 0.003 * S, -L.slideL * 0.41);
    recoilSlidePivot.add(rearSightBase);

    for (const sx of [-1, 1]) {
        const ear = makeMesh(`pistol_rear_sight_ear_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.011 * S, 0.015 * S, 0.014 * S, 0.0025 * S, 2, 2.4), matFrame);
        ear.position.set(sx * 0.011 * S, L.slideH * 0.5 + 0.011 * S, -L.slideL * 0.41);
        recoilSlidePivot.add(ear);

        const dot = makeMesh(`pistol_rear_tritium_${sx > 0 ? 'l' : 'r'}`, sightDotGeo, matTritium, false);
        dot.position.set(sx * 0.011 * S, L.slideH * 0.5 + 0.013 * S, -L.slideL * 0.41 - 0.0065 * S);
        recoilSlidePivot.add(dot);
    }

    const frontSight = makeMesh('pistol_front_sight', bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.020 * S, 0.022 * S, 0.0025 * S, 2, 2.4)), matFrame);
    frontSight.position.set(0, L.slideH * 0.5 + 0.008 * S, L.slideL * 0.41);
    recoilSlidePivot.add(frontSight);

    const frontDot = makeMesh('pistol_front_tritium', sightDotGeo, matTritium, false);
    frontDot.position.set(0, L.slideH * 0.5 + 0.013 * S, L.slideL * 0.41 - 0.0105 * S);
    recoilSlidePivot.add(frontDot);
    sightDotGeo.dispose();

    // 512px Tactical Slide Marking Decal (+X unobstructed face)
    const slideDecalMat = makeCanvasDecal('mat_pistol_slide_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(18, 28, w - 36, h - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(32, 46, 22, h - 92);
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-23 // SUBSONIC', 72, h * 0.40, w - 100);
        ctx2d.fillStyle = pal.hardware;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('CAL .45 ACP  SER 04-882', 72, h * 0.68, w - 100);
    }, { width: 512, height: 160, roughness: 0.32, metalness: 0.25 });
    mountSurfaceDecal('pistol_slide_stencil', slideMesh, slideDecalMat, [L.slideL * 0.46, L.slideH * 0.56], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [-0.010 * S, 0], parent: recoilSlidePivot
    });

    // 4. Threaded Barrel Adapter & Fluted Cylindrical Suppressor (+Z bore corridor clear)
    const suppressorGroup = markNamedPart(makeGroup('pistol_suppressor_assembly'));
    animGroup.add(suppressorGroup);

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S],
        [L.rCollar * 0.92, -0.016 * S],
        [L.rCollar * 0.92, 0.004 * S],
        [L.rCollar * 1.12, 0.006 * S],
        [L.rCollar * 1.12, 0.016 * S],
        [L.rCollar * 0.96, 0.020 * S],
        [0, 0.020 * S]
    ], 16), 0.14);
    collarGeo.rotateX(Math.PI * 0.5);
    const barrelCollar = makeMesh('pistol_threaded_collar', collarGeo, matHardware);
    barrelCollar.position.set(0, L.barrelY, L.slideFrontZ);
    suppressorGroup.add(barrelCollar);
    collarGeo.dispose();

    const rS = L.rSupp;
    const suppGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [rS * 0.78, 0],
        [rS * 0.96, 0.010 * S],
        [rS, 0.020 * S],
        [rS, L.suppL * 0.24],
        [rS * 0.91, L.suppL * 0.26],
        [rS * 0.91, L.suppL * 0.30],
        [rS, L.suppL * 0.32],
        [rS, L.suppL * 0.56],
        [rS * 0.91, L.suppL * 0.58],
        [rS * 0.91, L.suppL * 0.62],
        [rS, L.suppL * 0.64],
        [rS, L.suppL - 0.016 * S],
        [rS * 0.86, L.suppL - 0.004 * S],
        [rS * 0.58, L.suppL],
        [0, L.suppL]
    ], 18), 0.14);
    suppGeo.rotateX(Math.PI * 0.5);
    const suppBody = markNamedPart(makeMesh('pistol_suppressor_body', suppGeo, matSupp));
    suppBody.position.set(0, L.barrelY, L.suppStartZ);
    suppressorGroup.add(suppBody);
    suppGeo.dispose();

    // Suppressor Longitudinal Flutes & Baffle Accent Ring
    const fluteGeo = makeRoundedBox(0.0075 * S, 0.0075 * S, L.suppL * 0.76, 0.002 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const flute = makeMesh(`suppressor_flute_${i}`, fluteGeo, matHardware);
        flute.position.set(Math.cos(ang) * (rS - 0.0015 * S), L.barrelY + Math.sin(ang) * (rS - 0.0015 * S), L.suppStartZ + L.suppL * 0.50);
        flute.rotation.z = ang;
        suppressorGroup.add(flute);
    }
    fluteGeo.dispose();

    const boreGeo = makeLatheProfile([
        [0, 0],
        [rS * 0.42, 0],
        [rS * 0.42, 0.005 * S],
        [0, 0.005 * S]
    ], 14);
    boreGeo.rotateX(Math.PI * 0.5);
    const muzzleBore = makeMesh('pistol_muzzle_bore', boreGeo, matBore);
    muzzleBore.position.set(0, L.barrelY, L.muzzleZ - 0.002 * S);
    suppressorGroup.add(muzzleBore);
    boreGeo.dispose();

    // 5. Optional Tactical Attachments (controlled by structure knob `tacticalKit`)
    if (L.hasOptic) {
        const opticGroup = markNamedPart(makeGroup('pistol_red_dot_optic'));
        opticGroup.position.set(0, L.slideH * 0.5 + 0.003 * S, -L.slideL * 0.16);
        recoilSlidePivot.add(opticGroup);

        const opticBase = makeMesh('optic_mount_base', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.012 * S, 0.062 * S, 0.003 * S, 2, 2.4)), matFrame);
        opticBase.position.set(0, 0.004 * S, 0);
        opticGroup.add(opticBase);

        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.022 * S, 0.006 * S],
            [0.022 * S, 0.006 * S],
            [0.020 * S, 0.036 * S],
            [0.012 * S, 0.044 * S],
            [-0.012 * S, 0.044 * S],
            [-0.020 * S, 0.036 * S]
        ], 0.034 * S, 0.003 * S, {
            axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2,
            holes: [[
                [-0.014 * S, 0.013 * S],
                [0.014 * S, 0.013 * S],
                [0.013 * S, 0.036 * S],
                [-0.013 * S, 0.036 * S]
            ]]
        }), 0.12);
        const opticHood = makeMesh('optic_reflex_hood', hoodGeo, matSlide);
        opticHood.position.set(0, 0, 0.004 * S);
        opticGroup.add(opticHood);
        hoodGeo.dispose();

        const lensMesh = makeMesh('optic_reflex_lens', makeRoundedBox(0.026 * S, 0.021 * S, 0.004 * S, 0.001 * S, 1, 2.2), matGlass, false);
        lensMesh.position.set(0, 0.024 * S, 0.004 * S);
        opticGroup.add(lensMesh);

        const reticleDot = makeMesh('optic_reticle_dot', new THREE.SphereGeometry(0.0032 * S, 8, 6), matTritium, false);
        reticleDot.position.set(0, 0.024 * S, 0.001 * S);
        opticGroup.add(reticleDot);

        const turretGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.008 * S, 8);
        turretGeo.rotateZ(Math.PI * 0.5);
        const windageTurret = makeMesh('optic_windage_turret', turretGeo, matHardware);
        windageTurret.position.set(-0.023 * S, 0.018 * S, 0.004 * S);
        opticGroup.add(windageTurret);
        turretGeo.dispose();
    }

    if (L.hasLaser) {
        const laserGroup = markNamedPart(makeGroup('pistol_laser_module'));
        laserGroup.position.set(0, L.frameBotY - 0.018 * S, L.railCenterZ);
        animGroup.add(laserGroup);

        const lamBody = makeMesh('laser_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.034 * S, 0.088 * S, 0.007 * S, 2, 2.5)), matFrame);
        laserGroup.add(lamBody);

        const clampScrew = makeMesh('laser_rail_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.014 * S, 0.024 * S, 0.003 * S, 2, 2.4)), matHardware);
        clampScrew.position.set(0.024 * S, 0.010 * S, 0);
        laserGroup.add(clampScrew);

        const bezelGeo = makeLatheProfile([
            [0, 0],
            [0.0115 * S, 0],
            [0.0115 * S, 0.014 * S],
            [0.0085 * S, 0.016 * S],
            [0, 0.016 * S]
        ], 12);
        bezelGeo.rotateX(Math.PI * 0.5);
        const lampBezel = makeMesh('laser_lamp_bezel', bezelGeo, matHardware);
        lampBezel.position.set(0.009 * S, -0.002 * S, 0.040 * S);
        laserGroup.add(lampBezel);
        bezelGeo.dispose();

        const lampLens = makeMesh('laser_lamp_lens', new THREE.SphereGeometry(0.0072 * S, 8, 6), matGlass, false);
        lampLens.position.set(0.009 * S, -0.002 * S, 0.052 * S);
        laserGroup.add(lampLens);

        const laserEmitter = makeMesh('laser_beam_emitter', new THREE.SphereGeometry(0.0052 * S, 8, 6), matTritium, false);
        laserEmitter.position.set(-0.011 * S, -0.002 * S, 0.045 * S);
        laserGroup.add(laserEmitter);

        const rearSwitch = makeMesh('laser_toggle_paddle', makeRoundedBox(0.030 * S, 0.012 * S, 0.014 * S, 0.003 * S, 2, 2.4), matHardware);
        rearSwitch.position.set(0, 0.002 * S, -0.046 * S);
        laserGroup.add(rearSwitch);
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', recoilSlidePivot, [0, L.slideH * 0.5 + 0.004 * S, -L.slideL * 0.16], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addSocket('underbarrel_slot', animGroup, [0, L.frameBotY - 0.004 * S, L.railCenterZ], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(animGroup, { name: 'col_pistol_body', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(suppressorGroup, { name: 'col_pistol_suppressor', type: 'capsule', axis: 'z', parentNode: suppressorGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}