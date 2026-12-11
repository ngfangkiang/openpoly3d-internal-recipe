// Asset: smart_homing_pistol | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)

export const meta = {
    id: 'smart_homing_pistol',
    name: 'Smart Homing Pistol',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'smart_targeting', 'prismatic_slide', 'energy_core'],
    sceneTags: ['weapon', 'pistol', 'smart_gun', 'homing', 'scifi', 'cyberpunk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.34, step: 0.02 },
        hasSmartOptic: { type: 'boolean', group: 'structure', default: true },
        hasUnderbarrelLaser: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cyber Tracer MK-IV', values: { rarity: 'epic', accentColor: '', barrelLength: 0.24, hasSmartOptic: true, hasUnderbarrelLaser: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Subcompact Sidearm', values: { rarity: 'rare', accentColor: '', barrelLength: 0.18, hasSmartOptic: false, hasUnderbarrelLaser: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Long-Slide Hunter', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.34, hasSmartOptic: true, hasUnderbarrelLaser: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Seeker', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.26, hasSmartOptic: true, hasUnderbarrelLaser: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tactical Targeter', values: { rarity: 'legendary', accentColor: '#FF9E2C', barrelLength: 0.30, hasSmartOptic: false, hasUnderbarrelLaser: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cyber_homing_dart', 'tactical_holo_sight', 'scifi_energy_cell', 'cyber_trooper_agent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.18, 0.34, 0.24);
    const hasSmartOptic = options.hasSmartOptic !== undefined ? Boolean(options.hasSmartOptic) : true;
    const hasUnderbarrelLaser = options.hasUnderbarrelLaser !== undefined ? Boolean(options.hasUnderbarrelLaser) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, hasSmartOptic, hasUnderbarrelLaser, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { body: '#C4D0DC', frame: '#323844', grip: '#252932', barrel: '#A4B2C2', trim: '#5B6778', glow: '#2F81F7' },
        epic: { body: '#B8C4D4', frame: '#2A2E3A', grip: '#1E222A', barrel: '#8F9CAE', trim: '#D4A24C', glow: '#00E5FF' },
        legendary: { body: '#DCE4EC', frame: '#262A34', grip: '#222026', barrel: '#D4A24C', trim: '#E5B85C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelLen = barrelLength * S;
    const frameFrontZ = 0.048 * S + barrelLen * 0.70;
    const slideRearZ = -0.056 * S;
    const slideFrontZ = 0.048 * S + barrelLen * 0.78;
    const muzzleZ = 0.052 * S + barrelLen;

    const L = strictLayout({
        S,
        barrelLen,
        gripW: 0.044 * S,
        frameW: 0.054 * S,
        frameFrontZ,
        slideW: 0.062 * S,
        slideH: 0.056 * S,
        slideY: 0.122 * S,
        slideRearZ,
        slideFrontZ,
        slideLen: slideFrontZ - slideRearZ,
        slideZ: (slideRearZ + slideFrontZ) * 0.5,
        recoilStroke: 0.048 * S,
        barrelY: 0.120 * S,
        rBarrel: 0.0155 * S,
        muzzleZ,
        coreY: 0.076 * S,
        coreZ: 0.095 * S + barrelLen * 0.16,
        rCore: 0.025 * S,
        railBotY: 0.048 * S,
        railZ: 0.088 * S + barrelLen * 0.34,
        opticZ: 0.015 * S + barrelLen * 0.14
    });

    const matBody = makeMat('mat_pistol_body', 'primary_surface', {
        color: pal.body, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_pistol_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.52, metalness: 0.18, hdrMetalness: 0.36, microKind: 'carbon_weave'
    });
    const matGrip = makeMat('mat_pistol_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matBarrel = makeMat('mat_pistol_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_pistol_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBore = makeMat('mat_pistol_bore', 'metal_hardware', {
        color: '#14171D', roughness: 0.72, metalness: 0.25
    });
    const matGlass = makeMat('mat_pistol_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.16, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_pistol_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pistol_body) matByName.mat_pistol_body.color.set(p.body);
        if (matByName.mat_pistol_frame) matByName.mat_pistol_frame.color.set(p.frame);
        if (matByName.mat_pistol_grip) matByName.mat_pistol_grip.color.set(p.grip);
        if (matByName.mat_pistol_barrel) matByName.mat_pistol_barrel.color.set(p.barrel);
        if (matByName.mat_pistol_trim) matByName.mat_pistol_trim.color.set(p.trim);
        if (matByName.mat_pistol_glow) {
            matByName.mat_pistol_glow.color.set(g);
            setDayEmissive(matByName.mat_pistol_glow, g, 0.38);
            setNightEmissive(matByName.mat_pistol_glow, g, 1.45);
        }
    });

    // 1. Ergonomic Grip & Magazine Heel (Grip Center Strictly at [0, 0, 0])
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.026 * S, 0.062 * S], [-0.038 * S, 0.062 * S],
        [-0.046 * S, 0.015 * S], [-0.064 * S, -0.092 * S],
        [0.002 * S, -0.096 * S], [0.016 * S, -0.022 * S]
    ], L.gripW, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.10);
    animGroup.add(markNamedPart(makeMesh('pistol_grip_core', gripGeo, matFrame)));
    gripGeo.dispose();

    const gripPanelGeo = makeRoundedBox(0.009 * S, 0.125 * S, 0.044 * S, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const panel = makeMesh(`pistol_grip_panel_${sx > 0 ? 'l' : 'r'}`, gripPanelGeo, matGrip);
        panel.position.set(sx * (L.gripW * 0.5 + 0.001 * S), -0.018 * S, -0.018 * S);
        panel.rotation.x = 0.165;
        animGroup.add(panel);
    }
    gripPanelGeo.dispose();

    const magBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * S, -0.088 * S], [-0.072 * S, -0.084 * S],
        [-0.076 * S, -0.114 * S], [0.008 * S, -0.118 * S]
    ], L.gripW + 0.010 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    animGroup.add(markNamedPart(makeMesh('pistol_mag_base', magBaseGeo, matBody)));
    magBaseGeo.dispose();

    const magLedGeo = makeRoundedBox(L.gripW * 0.55, 0.008 * S, 0.010 * S, 0.002 * S, 2, 2.2);
    const magLed = makeMesh('pistol_mag_led', magLedGeo, matGlow, false);
    magLed.position.set(0, -0.103 * S, 0.007 * S);
    animGroup.add(magLed);
    magLedGeo.dispose();

    const lanyardGeo = new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 6, 12);
    const lanyardLoop = makeMesh('pistol_lanyard_loop', lanyardGeo, matTrim);
    lanyardLoop.position.set(L.gripW * 0.5 + 0.004 * S, -0.098 * S, -0.064 * S);
    lanyardLoop.rotation.y = Math.PI * 0.35;
    animGroup.add(lanyardLoop);
    lanyardGeo.dispose();

    // 2. Lower Receiver Frame, Beavertail & Trigger Assembly
    const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.062 * S, 0.098 * S], [L.frameFrontZ, 0.098 * S],
        [L.frameFrontZ - 0.012 * S, 0.050 * S], [0.022 * S, 0.050 * S],
        [-0.044 * S, 0.058 * S], [-0.072 * S, 0.076 * S]
    ], L.frameW, 0.007 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.12);
    const frameMesh = markNamedPart(makeMesh('pistol_lower_frame', frameGeo, matFrame));
    animGroup.add(frameMesh);
    frameGeo.dispose();

    const beaverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.82, 0.024 * S, 0.036 * S, 0.007 * S, 2, 2.4));
    const beavertail = makeMesh('pistol_beavertail_cap', beaverGeo, matTrim);
    beavertail.position.set(0, 0.082 * S, -0.058 * S);
    animGroup.add(beavertail);
    beaverGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.014 * S, 0.056 * S], [0.104 * S, 0.056 * S],
        [0.094 * S, 0.002 * S], [0.012 * S, 0.006 * S]
    ], 0.026 * S, 0.005 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2,
        holes: [[[0.028 * S, 0.044 * S], [0.088 * S, 0.044 * S], [0.080 * S, 0.016 * S], [0.026 * S, 0.018 * S]]]
    }), 0.10);
    animGroup.add(markNamedPart(makeMesh('pistol_trigger_guard', guardGeo, matFrame)));
    guardGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.048 * S, 0.056 * S], {
        role: 'trigger', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 0] }
    }));
    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.004 * S, 0.004 * S], [0.008 * S, 0.004 * S],
        [0.014 * S, -0.022 * S], [0.004 * S, -0.026 * S]
    ], 0.012 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    triggerPivot.add(makeMesh('pistol_trigger', trigGeo, matTrim));
    trigGeo.dispose();

    // 3. Smart AI Targeting Core & Side Conduit Rails
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.16);
    coreGeo.scale(1.18, 0.78, 0.92);
    corePivot.add(makeMesh('pistol_ai_core', coreGeo, matGlow, false));
    coreGeo.dispose();

    const bezelGeo = makeRecessedPanel(0.012 * S, 0.036 * S, 0.054 * S, 0.006 * S, 0.006 * S, 0.0025 * S, { upAxis: '+x' });
    const bezelGeoR = makeRecessedPanel(0.012 * S, 0.036 * S, 0.054 * S, 0.006 * S, 0.006 * S, 0.0025 * S, { upAxis: '-x' });
    const bezelL = makeMesh('pistol_core_bezel_l', bezelGeo, matTrim);
    bezelL.position.set(L.frameW * 0.5 + 0.002 * S, L.coreY, L.coreZ);
    animGroup.add(bezelL);
    const bezelR = makeMesh('pistol_core_bezel_r', bezelGeoR, matTrim);
    bezelR.position.set(-(L.frameW * 0.5 + 0.002 * S), L.coreY, L.coreZ);
    animGroup.add(bezelR);
    bezelGeo.dispose();
    bezelGeoR.dispose();

    const conduitLen = L.frameFrontZ - 0.055 * S;
    const conduitGeo = makeRoundedBox(0.007 * S, 0.008 * S, conduitLen, 0.0025 * S, 2, 2.2);
    for (const sx of [-1, 1]) {
        const conduit = makeMesh(`pistol_conduit_${sx > 0 ? 'l' : 'r'}`, conduitGeo, matGlow, false);
        conduit.position.set(sx * (L.frameW * 0.5 + 0.0025 * S), 0.092 * S, 0.052 * S + conduitLen * 0.5);
        animGroup.add(conduit);
    }
    conduitGeo.dispose();

    // 4. Fluted Smart Barrel & Ported Compensator (Zero +Z Bore Obstruction)
    const barrelStartZ = 0.032 * S;
    const barrelTotalLen = L.muzzleZ - barrelStartZ;
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.15, 0],
        [L.rBarrel * 1.15, barrelTotalLen * 0.45],
        [L.rBarrel, barrelTotalLen * 0.52],
        [L.rBarrel, barrelTotalLen - 0.005 * S],
        [L.rBarrel * 0.68, barrelTotalLen],
        [L.rBarrel * 0.62, barrelTotalLen - 0.014 * S],
        [0, barrelTotalLen - 0.014 * S]
    ], 16, null, 35);
    const barrelMesh = markNamedPart(makeMesh('pistol_barrel_main', barrelGeo, matBarrel));
    barrelMesh.position.set(0, L.barrelY, barrelStartZ);
    barrelMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const borePlugGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.58, 0], [L.rBarrel * 0.58, 0.005 * S], [0, 0.005 * S]
    ], 12);
    const borePlug = makeMesh('pistol_muzzle_bore', borePlugGeo, matBore, false);
    borePlug.position.set(0, L.barrelY, L.muzzleZ - 0.013 * S);
    borePlug.rotation.x = Math.PI * 0.5;
    animGroup.add(borePlug);
    borePlugGeo.dispose();

    const brakeRearZ = L.muzzleZ - 0.050 * S;
    const brakeFrontZ = L.muzzleZ - 0.007 * S;
    const brakeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [brakeRearZ, L.barrelY - 0.026 * S], [brakeFrontZ - 0.008 * S, L.barrelY - 0.024 * S],
        [brakeFrontZ, L.barrelY - 0.012 * S], [brakeFrontZ, L.barrelY + 0.020 * S],
        [brakeRearZ, L.barrelY + 0.024 * S]
    ], L.slideW * 0.86, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    animGroup.add(markNamedPart(makeMesh('pistol_muzzle_brake', brakeGeo, matBody)));
    brakeGeo.dispose();

    // 5. Reciprocating Upper Slide Assembly (Slides Strictly -Z)
    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.slideY, L.slideZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const slideMainGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slideW, L.slideH, L.slideLen, 0.009 * S, 2, 2.55), 0.14);
    const slideMain = markNamedPart(makeMesh('pistol_slide_main', slideMainGeo, matBody));
    recoilSlidePivot.add(slideMain);
    slideMainGeo.dispose();

    const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slideW * 0.88, L.slideH * 0.84, 0.036 * S, 0.008 * S, 2, 2.5));
    const slideNose = makeMesh('pistol_slide_nose', noseGeo, matFrame);
    slideNose.position.set(0, -0.002 * S, L.slideLen * 0.5 + 0.008 * S);
    recoilSlidePivot.add(slideNose);
    noseGeo.dispose();

    const ejectPortGeo = makeRecessedPanel(0.010 * S, 0.024 * S, 0.056 * S, 0.005 * S, 0.005 * S, 0.002 * S, { upAxis: '-x' });
    const ejectPort = makeMesh('pistol_ejection_port', ejectPortGeo, matBore);
    ejectPort.position.set(-(L.slideW * 0.5 + 0.001 * S), 0.005 * S, 0.010 * S);
    recoilSlidePivot.add(ejectPort);
    ejectPortGeo.dispose();

    const ribGeo = makeRoundedBox(0.007 * S, 0.034 * S, 0.008 * S, 0.002 * S, 2, 2.2);
    for (const sx of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
            const rib = makeMesh(`pistol_slide_rib_${sx > 0 ? 'l' : 'r'}_${i}`, ribGeo, matFrame);
            rib.position.set(sx * (L.slideW * 0.5 + 0.0015 * S), 0.001 * S, -L.slideLen * 0.36 + i * 0.016 * S);
            rib.rotation.x = 0.24;
            recoilSlidePivot.add(rib);
        }
    }
    ribGeo.dispose();

    const fSightGeo = makeRoundedBox(0.009 * S, 0.014 * S, 0.018 * S, 0.0025 * S, 2, 2.3);
    const frontSight = makeMesh('pistol_front_sight', fSightGeo, matTrim);
    frontSight.position.set(0, L.slideH * 0.5 + 0.005 * S, L.slideLen * 0.5 - 0.016 * S);
    recoilSlidePivot.add(frontSight);
    fSightGeo.dispose();

    const rSightGeo = makeRoundedBox(0.012 * S, 0.014 * S, 0.016 * S, 0.0025 * S, 2, 2.3);
    for (const sx of [-1, 1]) {
        const rs = makeMesh(`pistol_rear_sight_${sx > 0 ? 'l' : 'r'}`, rSightGeo, matFrame);
        rs.position.set(sx * 0.015 * S, L.slideH * 0.5 + 0.005 * S, -L.slideLen * 0.5 + 0.014 * S);
        recoilSlidePivot.add(rs);
    }
    rSightGeo.dispose();

    // Chunky Hardware Pins (1.6x Stylized Scale)
    const rPin = 0.0065 * S;
    const pinGeo = new THREE.SphereGeometry(rPin, 8, 6);
    const pinPositions = [
        [L.frameW * 0.5 + 0.001 * S, 0.072 * S, 0.028 * S],
        [-(L.frameW * 0.5 + 0.001 * S), 0.072 * S, 0.028 * S],
        [L.frameW * 0.5 + 0.001 * S, 0.068 * S, -0.024 * S],
        [-(L.frameW * 0.5 + 0.001 * S), 0.068 * S, -0.024 * S]
    ];
    for (let i = 0; i < pinPositions.length; i++) {
        const pin = makeMesh(`pistol_frame_pin_${i}`, pinGeo, matTrim);
        pin.position.set(pinPositions[i][0], pinPositions[i][1], pinPositions[i][2]);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    // 6. Smart Telemetry Decals (Rear Ammo HUD + Left Side Lock-On Display)
    const rearHudMat = makeCanvasDecal('mat_pistol_rear_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 104px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('18', w * 0.5, h * 0.58, w * 0.78);
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('AUTO-LOCK', w * 0.5, h * 0.84, w * 0.82);
    }, {
        width: 256, height: 256, roughness: 0.16, metalness: 0.12, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('pistol_rear_hud_decal', slideMain, rearHudMat, [0.044 * S, 0.038 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: recoilSlidePivot
    });

    const sideBadgeMat = makeCanvasDecal('mat_pistol_side_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B202A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.18, h * 0.5, h * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.18, h * 0.5, h * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('SMART-IV', w * 0.34, h * 0.46, w * 0.58);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 38px monospace';
        ctx2d.fillText('TRK: 3/3', w * 0.34, h * 0.78, w * 0.58);
    }, {
        width: 512, height: 256, roughness: 0.22, metalness: 0.18, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('pistol_side_telemetry_decal', slideMain, sideBadgeMat, [0.088 * S, 0.036 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.022 * S, 0], parent: recoilSlidePivot
    });

    // 7. Structure Knob A: Top Smart-Lock Holographic Optic
    const opticLocalY = L.slideH * 0.5 + 0.002 * S;
    const opticLocalZ = L.opticZ - L.slideZ;
    if (hasSmartOptic) {
        const opticBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, 0.072 * S, 0.004 * S, 2, 2.4));
        const opticBase = markNamedPart(makeMesh('pistol_optic_base', opticBaseGeo, matFrame));
        opticBase.position.set(0, opticLocalY + 0.003 * S, opticLocalZ);
        recoilSlidePivot.add(opticBase);
        opticBaseGeo.dispose();

        const opticHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.024 * S, 0], [0.024 * S, 0],
            [0.022 * S, 0.042 * S], [-0.022 * S, 0.042 * S]
        ], 0.054 * S, 0.004 * S, {
            axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2,
            holes: [[[-0.015 * S, 0.008 * S], [0.015 * S, 0.008 * S], [0.014 * S, 0.033 * S], [-0.014 * S, 0.033 * S]]]
        }), 0.14);
        const opticHood = markNamedPart(makeMesh('pistol_optic_hood', opticHoodGeo, matBody));
        opticHood.position.set(0, opticLocalY + 0.007 * S, opticLocalZ);
        recoilSlidePivot.add(opticHood);
        opticHoodGeo.dispose();

        const lensGeo = makeRoundedBox(0.028 * S, 0.023 * S, 0.004 * S, 0.0015 * S, 2, 2.0);
        const opticLens = makeMesh('pistol_optic_lens', lensGeo, matGlass, false);
        opticLens.position.set(0, opticLocalY + 0.027 * S, opticLocalZ + 0.012 * S);
        recoilSlidePivot.add(opticLens);
        lensGeo.dispose();

        const emitterGeo = makeRoundedBox(0.016 * S, 0.009 * S, 0.018 * S, 0.002 * S, 2, 2.2);
        const emitterPod = makeMesh('pistol_optic_emitter', emitterGeo, matGlow, false);
        emitterPod.position.set(0, opticLocalY + 0.052 * S, opticLocalZ - 0.006 * S);
        recoilSlidePivot.add(emitterPod);
        emitterGeo.dispose();

        const rDial = 0.008 * S;
        const dialGeo = makeLatheProfile([[0, 0], [rDial, 0], [rDial, 0.007 * S], [0, 0.007 * S]], 10);
        const opticDial = makeMesh('pistol_optic_dial', dialGeo, matTrim);
        opticDial.position.set(0.023 * S, opticLocalY + 0.024 * S, opticLocalZ - 0.004 * S);
        opticDial.rotation.z = -Math.PI * 0.5;
        recoilSlidePivot.add(opticDial);
        dialGeo.dispose();
    }

    // 8. Structure Knob B: Underbarrel Smart Target-Designator Module
    if (hasUnderbarrelLaser) {
        const laserBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.032 * S, 0.088 * S, 0.007 * S, 2, 2.5), 0.12);
        const laserBody = markNamedPart(makeMesh('pistol_laser_housing', laserBodyGeo, matFrame));
        laserBody.position.set(0, L.railBotY - 0.014 * S, L.railZ);
        animGroup.add(laserBody);
        laserBodyGeo.dispose();

        const laserFaceGeo = makeRecessedPanel(0.034 * S, 0.024 * S, 0.010 * S, 0.004 * S, 0.004 * S, 0.002 * S, { upAxis: '+z' });
        const laserFace = makeMesh('pistol_laser_bezel', laserFaceGeo, matBody);
        laserFace.position.set(0, L.railBotY - 0.014 * S, L.railZ + 0.042 * S);
        animGroup.add(laserFace);
        laserFaceGeo.dispose();

        const rEmitter = 0.0065 * S;
        const emitterTubeGeo = makeLatheProfile([[0, 0], [rEmitter, 0], [rEmitter, 0.014 * S], [0, 0.014 * S]], 12);
        for (const sx of [-1, 1]) {
            const tube = makeMesh(`pistol_laser_emitter_${sx > 0 ? 'l' : 'r'}`, emitterTubeGeo, matTrim);
            tube.position.set(sx * 0.009 * S, L.railBotY - 0.014 * S, L.railZ + 0.040 * S);
            tube.rotation.x = Math.PI * 0.5;
            animGroup.add(tube);
        }
        emitterTubeGeo.dispose();

        const laserDotGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
        const laserDot = makeMesh('pistol_laser_lens', laserDotGeo, matGlow, false);
        laserDot.position.set(0.009 * S, L.railBotY - 0.014 * S, L.railZ + 0.053 * S);
        animGroup.add(laserDot);
        laserDotGeo.dispose();
    }

    // 9. Standard Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', recoilSlidePivot, [0, opticLocalY, opticLocalZ], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('underbarrel_slot', animGroup, [0, L.railBotY, L.railZ], [0, 0, 0], { accepts: ['prop_small'] });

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