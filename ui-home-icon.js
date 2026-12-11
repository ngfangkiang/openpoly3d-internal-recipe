// Asset: ui_home_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (#9) | Rig: handheld_showcase | Style: vinyl_chibi SaaS Icon
export const meta = {
    id: 'ui_home_icon',
    name: '3D Home Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'home', 'house', 'navigation', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_cobalt', options: ['saas_cobalt', 'cozy_terracotta', 'mint_glass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.04 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        hasChimney: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'SaaS Cobalt Home', values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.24, hasOrbitRing: true, hasChimney: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Mint Home', values: { colorway: 'mint_glass', accentColor: '', extrudeDepth: 0.18, hasOrbitRing: false, hasChimney: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Cozy Terracotta Home', values: { colorway: 'cozy_terracotta', accentColor: '', extrudeDepth: 0.32, hasOrbitRing: true, hasChimney: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Home', values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.24, hasOrbitRing: true, hasChimney: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Hearth Badge', values: { colorway: 'cozy_terracotta', accentColor: '#FF9E2C', extrudeDepth: 0.28, hasOrbitRing: false, hasChimney: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ui_settings_gear_icon', 'ui_search_magnifier_icon', 'ui_notification_bell_icon', 'ui_user_profile_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_cobalt', 'cozy_terracotta', 'mint_glass'], 'saas_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.18, 0.32, 0.24);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const hasChimney = options.hasChimney !== undefined ? Boolean(options.hasChimney) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasOrbitRing, hasChimney, nightMode, scale: S });

    const PALETTES = {
        saas_cobalt: { body: '#EDF2F7', roof: '#2F6FD6', plinth: '#242933', door: '#6E4726', hardware: '#D4A24C', glass: '#8FD3F4', glow: '#00E5FF' },
        cozy_terracotta: { body: '#FFF6E5', roof: '#C94B3B', plinth: '#2D2522', door: '#7D4F2D', hardware: '#D4A24C', glass: '#A7D8F0', glow: '#FF9E2C' },
        mint_glass: { body: '#EAF7F3', roof: '#2E8B63', plinth: '#233036', door: '#5E4634', hardware: '#B8C4D0', glass: '#9CE5D8', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const houseW = 0.72 * S;
    const wallH = 0.44 * S;
    const houseH = 0.78 * S;
    const houseD = extrudeDepth * S;
    const plinthH = 0.15 * S;
    const stemH = 0.16 * S;
    const houseBaseY = plinthH + stemH - 0.02 * S;
    const roofRise = houseH - wallH;
    const roofRun = houseW * 0.5;
    const roofAngle = Math.atan2(roofRise, roofRun);
    const roofOverhang = 0.12 * S;
    const roofSlopeLen = Math.hypot(roofRun, roofRise) + roofOverhang;

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH,
        plinthD: 0.58 * S,
        stemH,
        houseW,
        wallH,
        houseH,
        houseD,
        houseBaseY,
        houseCenterY: houseBaseY + houseH * 0.46,
        apexY: houseBaseY + houseH,
        roofAngle,
        roofSlopeLen,
        roofThick: 0.072 * S,
        roofDepth: houseD + 0.12 * S,
        rPorthole: 0.082 * S,
        rOrbit: 0.64 * S,
        hasOrbitRing,
        hasChimney
    });

    const matBody = makeMat('mat_home_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.55
    });
    const matRoof = makeMat('mat_home_roof', 'metal_hardware', {
        color: pal.roof, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88
    });
    const matPlinth = makeMat('mat_home_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matDoor = makeMat('mat_home_door', 'wood_natural', {
        color: pal.door, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matHardware = makeMat('mat_home_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_home_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_home_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_home_body) matByName.mat_home_body.color.set(p.body);
        if (matByName.mat_home_roof) matByName.mat_home_roof.color.set(p.roof);
        if (matByName.mat_home_plinth) matByName.mat_home_plinth.color.set(p.plinth);
        if (matByName.mat_home_door) matByName.mat_home_door.color.set(p.door);
        if (matByName.mat_home_hardware) matByName.mat_home_hardware.color.set(p.hardware);
        if (matByName.mat_home_glass) matByName.mat_home_glass.color.set(p.glass);
        if (matByName.mat_home_glow) {
            matByName.mat_home_glow.color.set(g);
            setDayEmissive(matByName.mat_home_glow, g, 0.35);
            setNightEmissive(matByName.mat_home_glow, g, 1.45);
        }
    });

    const plinth = markNamedPart(makeMesh('home_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.038 * S, 3, 2.6), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`home_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matHardware);
            foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh('home_plaque_bezel', makeRoundedBox(0.34 * S, 0.092 * S, 0.044 * S, 0.012 * S, 2, 2.6), matHardware));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    const matPlaque = makeCanvasDecal('mat_home_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(64, 44);
        ctx2d.lineTo(96, 74);
        ctx2d.lineTo(86, 74);
        ctx2d.lineTo(86, 114);
        ctx2d.lineTo(42, 114);
        ctx2d.lineTo(42, 74);
        ctx2d.lineTo(32, 74);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HOME', 124, h * 0.48, w - 160);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(124, h * 0.72, 160, 12);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('home_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.068 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const stem = makeMesh('home_pedestal_stem', makeRoundedBox(0.18 * S, L.stemH + 0.04 * S, 0.16 * S, 0.028 * S, 2, 2.5), matRoof);
    stem.position.set(0, L.plinthH + L.stemH * 0.5, 0);
    const collarGeo = makeRoundedBox(0.26 * S, 0.036 * S, 0.22 * S, 0.014 * S, 2, roleProfile.smoothness);
    const collarBot = makeMesh('home_stem_collar_bot', collarGeo, matHardware);
    collarBot.position.set(0, L.plinthH + 0.015 * S, 0);
    const collarTop = makeMesh('home_stem_collar_top', collarGeo, matHardware);
    collarTop.position.set(0, L.houseBaseY - 0.010 * S, 0);
    animGroup.add(stem, collarBot, collarTop);
    collarGeo.dispose();

    const housePts = [
        [-L.houseW * 0.5, 0],
        [L.houseW * 0.5, 0],
        [L.houseW * 0.5, L.wallH],
        [0, L.houseH],
        [-L.houseW * 0.5, L.wallH]
    ];
    const bodyGeo = makeBeveledExtrude(housePts, L.houseD, 0.024 * S, {
        axis: 'z', cornerRadius: 0.036 * S, cornerSegments: 4, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.12
    });
    const houseBody = markNamedPart(makeMesh('home_body_shell', bodyGeo, matBody));
    houseBody.position.set(0, L.houseBaseY, 0);
    animGroup.add(houseBody);

    const baseTrim = makeMesh('home_base_trim', makeRoundedBox(L.houseW + 0.048 * S, 0.064 * S, L.houseD + 0.036 * S, 0.018 * S, 2, 2.6), matPlinth);
    baseTrim.position.set(0, L.houseBaseY + 0.026 * S, 0);
    animGroup.add(baseTrim);

    const slopeGeo = makeRoundedBox(L.roofSlopeLen, L.roofThick, L.roofDepth, 0.024 * S, 3, 2.6);
    const uMid = L.roofSlopeLen * 0.5 - 0.018 * S;
    const cosA = Math.cos(L.roofAngle);
    const sinA = Math.sin(L.roofAngle);
    const roofOffN = L.roofThick * 0.42;
    for (const sgn of [-1, 1]) {
        const roofWing = markNamedPart(makeMesh(`home_roof_${sgn > 0 ? 'l' : 'r'}`, slopeGeo, matRoof));
        roofWing.position.set(
            sgn * (uMid * cosA + roofOffN * sinA),
            L.apexY - uMid * sinA + roofOffN * cosA,
            0
        );
        roofWing.rotation.z = -sgn * L.roofAngle;
        animGroup.add(roofWing);
    }
    slopeGeo.dispose();

    const ridgeCap = markNamedPart(makeMesh('home_roof_ridge_cap', makeRoundedBox(0.11 * S, 0.088 * S, L.roofDepth + 0.022 * S, 0.034 * S, 3, 2.6), matHardware));
    ridgeCap.position.set(0, L.apexY + L.roofThick * 0.52, 0);
    animGroup.add(ridgeCap);

    const crestGeo = makeRoundedBox(0.085 * S, 0.085 * S, 0.028 * S, 0.018 * S, 2, 2.6);
    for (const sz of [-1, 1]) {
        const crest = makeMesh(`home_gable_crest_${sz > 0 ? 'f' : 'b'}`, crestGeo, matHardware);
        crest.rotation.z = Math.PI * 0.25;
        crest.position.set(0, L.apexY + 0.016 * S, sz * (L.roofDepth * 0.5 + 0.008 * S));
        animGroup.add(crest);
    }
    crestGeo.dispose();

    if (hasChimney) {
        const chimX = -L.houseW * 0.30;
        const chimBotY = L.houseBaseY + L.wallH - 0.02 * S;
        const chimH = (L.apexY - chimBotY) + 0.055 * S;
        const chimShaft = markNamedPart(makeMesh('home_chimney_shaft', makeRoundedBox(0.135 * S, chimH, 0.135 * S, 0.022 * S, 2, 2.5), matRoof));
        chimShaft.position.set(chimX, chimBotY + chimH * 0.5, -0.02 * S);
        const chimCap = makeMesh('home_chimney_cap', makeRoundedBox(0.175 * S, 0.044 * S, 0.175 * S, 0.014 * S, 2, 2.6), matHardware);
        chimCap.position.set(chimX, chimBotY + chimH + 0.012 * S, -0.02 * S);
        const chimFlue = makeMesh('home_chimney_flue_glow', makeRoundedBox(0.088 * S, 0.024 * S, 0.088 * S, 0.008 * S, 2, 2.5), matGlow, false);
        chimFlue.position.set(chimX, chimBotY + chimH + 0.032 * S, -0.02 * S);
        animGroup.add(chimShaft, chimCap, chimFlue);
    }

    const frontWallZ = L.houseD * 0.5;
    const doorRecess = markNamedPart(makeMesh('home_door_recess', makeRecessedPanel(0.25 * S, 0.34 * S, 0.056 * S, 0.032 * S, 0.030 * S, 0.008 * S), matPlinth));
    doorRecess.position.set(0, L.houseBaseY + 0.215 * S, frontWallZ + 0.010 * S);
    const doorPanel = markNamedPart(makeMesh('home_door_panel', makeRoundedBox(0.178 * S, 0.268 * S, 0.022 * S, 0.012 * S, 2, 2.5), matDoor));
    doorPanel.position.set(0, L.houseBaseY + 0.215 * S, frontWallZ + 0.019 * S);
    const doorArch = makeMesh('home_door_arch_trim', makeRoundedBox(0.27 * S, 0.038 * S, 0.042 * S, 0.014 * S, 2, 2.6), matHardware);
    doorArch.position.set(0, L.houseBaseY + 0.395 * S, frontWallZ + 0.022 * S);
    const doorKnob = makeMesh('home_door_knob', new THREE.SphereGeometry(0.018 * S, 10, 8), matHardware);
    doorKnob.position.set(0.056 * S, L.houseBaseY + 0.205 * S, frontWallZ + 0.036 * S);
    const doorStep = makeMesh('home_door_step', makeRoundedBox(0.29 * S, 0.034 * S, 0.078 * S, 0.012 * S, 2, 2.6), matHardware);
    doorStep.position.set(0, L.houseBaseY + 0.048 * S, frontWallZ + 0.028 * S);
    const doorGlowStrip = makeMesh('home_door_glow_strip', makeRoundedBox(0.21 * S, 0.014 * S, 0.016 * S, 0.005 * S, 2, 2.5), matGlow, false);
    doorGlowStrip.position.set(0, L.houseBaseY + 0.026 * S, frontWallZ + 0.058 * S);
    animGroup.add(doorRecess, doorPanel, doorArch, doorKnob, doorStep, doorGlowStrip);

    const portholeY = L.houseBaseY + L.wallH + 0.135 * S;
    const portholeFrameGeo = new THREE.TorusGeometry(L.rPorthole, 0.019 * S, 10, 24);
    const portholeFrame = markNamedPart(makeMesh('home_attic_window_frame', portholeFrameGeo, matHardware));
    portholeFrame.position.set(0, portholeY, frontWallZ + 0.014 * S);
    const portholeBack = makeMesh('home_attic_window_back', new THREE.CylinderGeometry(L.rPorthole * 0.90, L.rPorthole * 0.90, 0.016 * S, 20), matPlinth);
    portholeBack.rotation.x = Math.PI * 0.5;
    portholeBack.position.set(0, portholeY, frontWallZ + 0.006 * S);
    const portholeGlass = makeMesh('home_attic_window_glass', new THREE.CylinderGeometry(L.rPorthole * 0.86, L.rPorthole * 0.86, 0.010 * S, 20), matGlass, false);
    portholeGlass.rotation.x = Math.PI * 0.5;
    portholeGlass.position.set(0, portholeY, frontWallZ + 0.028 * S);
    animGroup.add(portholeFrame, portholeBack, portholeGlass);
    portholeFrameGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, portholeY, frontWallZ + 0.019 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.85 }
    }));
    const coreGem = makeMesh('home_attic_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matGlow, false);
    corePivot.add(coreGem);

    const sideWinW = Math.min(L.houseD * 0.58, 0.16 * S);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const faceDir = sgn > 0 ? '+x' : '-x';
        const sideWin = makeMesh(`home_side_window_${sideTag}`, makeRecessedPanel(0.048 * S, 0.17 * S, sideWinW, 0.022 * S, 0.024 * S, 0.006 * S, { upAxis: faceDir }), matPlinth);
        sideWin.position.set(sgn * (L.houseW * 0.5 + 0.008 * S), L.houseBaseY + 0.25 * S, 0);
        const sideGlass = makeMesh(`home_side_glass_${sideTag}`, makeRoundedBox(0.012 * S, 0.12 * S, sideWinW * 0.68, 0.004 * S, 2, 2.5), matGlass, false);
        sideGlass.position.set(sgn * (L.houseW * 0.5 + 0.018 * S), L.houseBaseY + 0.25 * S, 0);
        const sideSill = makeMesh(`home_side_sill_${sideTag}`, makeRoundedBox(0.042 * S, 0.024 * S, sideWinW + 0.032 * S, 0.008 * S, 2, 2.5), matHardware);
        sideSill.position.set(sgn * (L.houseW * 0.5 + 0.018 * S), L.houseBaseY + 0.158 * S, 0);
        animGroup.add(sideWin, sideGlass, sideSill);
    }

    const rearWallZ = -L.houseD * 0.5;
    const rearBay = markNamedPart(makeMesh('home_rear_bay', makeRecessedPanel(L.houseW * 0.62, L.wallH * 0.64, 0.048 * S, 0.030 * S, 0.024 * S, 0.007 * S, { upAxis: '-z' }), matPlinth));
    rearBay.position.set(0, L.houseBaseY + 0.24 * S, rearWallZ - 0.008 * S);
    animGroup.add(rearBay);

    const louverGeo = makeRoundedBox(L.houseW * 0.46, 0.022 * S, 0.018 * S, 0.006 * S, 2, 2.5);
    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`home_rear_vent_${i + 1}`, louverGeo, matHardware);
        louver.position.set(0, L.houseBaseY + 0.17 * S + i * 0.068 * S, rearWallZ - 0.018 * S);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const rearSpine = makeMesh('home_rear_spine', makeRoundedBox(0.12 * S, 0.24 * S, 0.046 * S, 0.014 * S, 2, 2.5), matRoof);
    rearSpine.position.set(0, L.houseBaseY + 0.02 * S, rearWallZ - 0.010 * S);
    animGroup.add(rearSpine);

    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.houseCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.020 * S, 10, 32);
        const ringMesh = makeMesh('home_orbit_ring', ringGeo, matHardware);
        ringMesh.rotation.set(0.42, 0, 0.24);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.036 * S, 12, 10);
        for (const [idx, ang] of [0.35, Math.PI + 0.35].entries()) {
            const bead = makeMesh(`home_orbit_node_${idx + 1}`, beadGeo, matGlow, false);
            const pt = new THREE.Vector3(Math.cos(ang) * L.rOrbit, Math.sin(ang) * L.rOrbit, 0);
            pt.applyEuler(new THREE.Euler(0.42, 0, 0.24));
            bead.position.copy(pt);
            bead.userData.allowFloat = true;
            ringPivot.add(bead);
        }
        beadGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.apexY + 0.18 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_home_icon_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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