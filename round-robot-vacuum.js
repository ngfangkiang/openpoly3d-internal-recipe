// Asset: round_robot_vacuum | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: Smart round robot vacuum (vinyl_chibi / apple_minimal_saas) with spinning LiDAR core, dual sweeper brushes & optional rear charging dock.

export const meta = {
    id: 'round_robot_vacuum',
    name: 'Round Robot Vacuum',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'smart_appliance', 'autonomous_cleaner'],
    sceneTags: ['product', 'appliance', 'robot', 'vacuum', 'smart_home', 'minimal', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_white', options: ['alpine_white', 'obsidian_pro', 'sage_ceramic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.15, min: 0.11, max: 0.19, step: 0.02 },
        hasLidarTurret: { type: 'boolean', group: 'structure', default: true },
        hasChargingDock: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Alpine White Hero',
            values: { colorway: 'alpine_white', accentColor: '', bodyHeight: 0.15, hasLidarTurret: true, hasChargingDock: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Slim Low-Profile Unit',
            values: { colorway: 'sage_ceramic', accentColor: '', bodyHeight: 0.11, hasLidarTurret: false, hasChargingDock: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Obsidian Pro Station',
            values: { colorway: 'obsidian_pro', accentColor: '#FF9E2C', bodyHeight: 0.19, hasLidarTurret: true, hasChargingDock: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Patrol Mode',
            values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', bodyHeight: 0.15, hasLidarTurret: true, hasChargingDock: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Standalone LiDAR Rover',
            values: { colorway: 'sage_ceramic', accentColor: '#3FB950', bodyHeight: 0.13, hasLidarTurret: true, hasChargingDock: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['smart_air_purifier', 'wireless_charging_dock', 'smart_home_hub_speaker', 'cordless_stick_vacuum'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_white', 'obsidian_pro', 'sage_ceramic'], 'alpine_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.11, 0.19, 0.15);
    const hasLidarTurret = options.hasLidarTurret !== undefined ? Boolean(options.hasLidarTurret) : true;
    const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyHeight, hasLidarTurret, hasChargingDock, nightMode, scale: S });

    const PALETTES = {
        alpine_white: {
            body: '#EEF3F7',
            deck: '#DCE4EC',
            trim: '#3A414A',
            metal: '#B8C4D0',
            brass: '#D4A24C',
            rubber: '#262B33',
            glow: '#00E5FF'
        },
        obsidian_pro: {
            body: '#2C323B',
            deck: '#1E232A',
            trim: '#464F5C',
            metal: '#8A96A6',
            brass: '#D4A24C',
            rubber: '#191D23',
            glow: '#FF9E2C'
        },
        sage_ceramic: {
            body: '#D8E5DC',
            deck: '#C2D6C8',
            trim: '#38463F',
            metal: '#C6B89E',
            brass: '#D4A24C',
            rubber: '#28302C',
            glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const chassisH = bodyHeight * S;
    const bodyBotY = 0.026 * S;
    const bodyTopY = bodyBotY + chassisH;
    const rBody = 0.38 * S;
    const rLidar = 0.108 * S;
    const lidarH = 0.056 * S;
    const dockW = 0.44 * S;
    const dockD = 0.22 * S;
    const dockH = 0.33 * S;
    const dockTowerZ = -(rBody + 0.15 * S);

    const L = strictLayout({
        S,
        rBody,
        rTopDeck: 0.332 * S,
        rBumper: 0.394 * S,
        chassisH,
        bodyBotY,
        bodyTopY,
        rWheel: 0.054 * S,
        wheelW: 0.036 * S,
        rCaster: 0.026 * S,
        rLidar,
        lidarH,
        lidarZ: -0.03 * S,
        buttonZ: 0.205 * S,
        rBrushHub: 0.030 * S,
        brushArmLen: 0.125 * S,
        dockW,
        dockD,
        dockH,
        dockTowerZ,
        dockRampH: 0.018 * S,
        hasLidarTurret,
        hasChargingDock
    });

    const matBody = makeMat('mat_vac_body', 'primary_surface', {
        color: pal.body, roughness: 0.38, metalness: 0.06, hdrClearcoat: 0.55, clearcoatRoughness: 0.18
    });
    const matDeck = makeMat('mat_vac_deck', 'primary_surface', {
        color: pal.deck, roughness: 0.20, metalness: 0.08, hdrClearcoat: 0.78, clearcoatRoughness: 0.10
    });
    const matTrim = makeMat('mat_vac_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.58, metalness: 0.08, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_vac_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.04, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matMetal = makeMat('mat_vac_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_vac_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGlassDark = makeMat('mat_vac_sensor_glass', 'glass_clear', {
        color: '#18222C', roughness: 0.08, metalness: 0.22, transparent: true, opacity: 0.82, depthWrite: false, side: THREE.FrontSide
    });
    const matLidarGlass = makeMat('mat_vac_lidar_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_vac_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matTopDialDecal = makeCanvasDecal('mat_vac_top_dial_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#141922';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = '#9BA8B8';
        ctx2d.lineWidth = 4;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.31, cy + Math.sin(a) * w * 0.31);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.36, cy + Math.sin(a) * w * 0.36);
            ctx2d.stroke();
        }

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LDS-360', cx, cy - 18, w * 0.56);

        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('AUTO NAV', cx, cy + 28, w * 0.52);
    }, {
        width: 512, height: 512, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    const matDockDecal = makeCanvasDecal('mat_vac_dock_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121720';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DOCK 100%', w * 0.5, h * 0.38, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.18, h * 0.66, w * 0.64, 18);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vac_body) matByName.mat_vac_body.color.set(p.body);
        if (matByName.mat_vac_deck) matByName.mat_vac_deck.color.set(p.deck);
        if (matByName.mat_vac_trim) matByName.mat_vac_trim.color.set(p.trim);
        if (matByName.mat_vac_metal) matByName.mat_vac_metal.color.set(p.metal);
        if (matByName.mat_vac_rubber) matByName.mat_vac_rubber.color.set(p.rubber);
        if (matByName.mat_vac_glow) {
            matByName.mat_vac_glow.color.set(g);
            setDayEmissive(matByName.mat_vac_glow, g, 0.40);
            setNightEmissive(matByName.mat_vac_glow, g, 1.55);
        }
        if (matByName.mat_vac_top_dial_decal) {
            setDayEmissive(matByName.mat_vac_top_dial_decal, g, 0.25);
            setNightEmissive(matByName.mat_vac_top_dial_decal, g, 1.10);
        }
        if (matByName.mat_vac_dock_decal) {
            setDayEmissive(matByName.mat_vac_dock_decal, g, 0.25);
            setNightEmissive(matByName.mat_vac_dock_decal, g, 1.25);
        }
    });

    const vacNodes = [];
    const latheSeg = lodSeg(36, 20);

    // 1. Primary Chassis Shell (watertight LatheProfile with G2 crown & lower chamfer)
    const chassisPts = [
        [0, L.bodyBotY],
        [L.rBody * 0.88, L.bodyBotY],
        [L.rBody * 0.96, L.bodyBotY + L.chassisH * 0.14],
        [L.rBody, L.bodyBotY + L.chassisH * 0.34],
        [L.rBody, L.bodyTopY - L.chassisH * 0.24],
        [L.rBody * 0.955, L.bodyTopY - L.chassisH * 0.06],
        [L.rTopDeck + 0.015 * S, L.bodyTopY],
        [0, L.bodyTopY]
    ];
    const chassisMain = markNamedPart(makeMesh('vac_chassis_main', makeLatheProfile(chassisPts, latheSeg, null, 45), matBody));
    animGroup.add(chassisMain);
    vacNodes.push(chassisMain);

    // Brushed metallic equator trim band
    const midBandY0 = L.bodyBotY + L.chassisH * 0.48;
    const midBandY1 = L.bodyBotY + L.chassisH * 0.60;
    const midBandPts = [
        [0, midBandY0],
        [L.rBody + 0.005 * S, midBandY0 + 0.003 * S],
        [L.rBody + 0.006 * S, midBandY1 - 0.003 * S],
        [0, midBandY1]
    ];
    const midTrimBand = makeMesh('vac_chassis_mid_trim', makeLatheProfile(midBandPts, latheSeg, null, 35), matMetal);
    animGroup.add(midTrimBand);

    // Inset glossy top deck plate + outer brushed aluminum bezel ring
    const deckPts = [
        [0, L.bodyTopY - 0.006 * S],
        [L.rTopDeck, L.bodyTopY - 0.006 * S],
        [L.rTopDeck, L.bodyTopY + 0.004 * S],
        [L.rTopDeck * 0.96, L.bodyTopY + 0.009 * S],
        [0, L.bodyTopY + 0.009 * S]
    ];
    const topDeck = markNamedPart(makeMesh('vac_top_deck_plate', makeLatheProfile(deckPts, latheSeg, null, 38), matDeck));
    animGroup.add(topDeck);

    const topBezelGeo = new THREE.TorusGeometry(L.rTopDeck + 0.004 * S, 0.009 * S, 8, latheSeg);
    topBezelGeo.rotateX(Math.PI * 0.5);
    const topBezel = makeMesh('vac_top_bezel_ring', topBezelGeo, matMetal);
    topBezel.position.set(0, L.bodyTopY + 0.005 * S, 0);
    animGroup.add(topBezel);
    topBezelGeo.dispose();

    // 2. Wrap-Around Front Spring Bumper (+Z arc) + Matte Rubber Guard + Optical Sensors
    const bumperY = L.bodyBotY + L.chassisH * 0.44;
    const bumperArcPts = [];
    const rubberArcPts = [];
    const arcSamples = 18;
    const halfArc = (76 * Math.PI) / 180;
    for (let i = 0; i <= arcSamples; i++) {
        const a = -halfArc + (i / arcSamples) * (halfArc * 2);
        const sx = Math.sin(a);
        const cz = Math.cos(a);
        bumperArcPts.push([sx * L.rBumper, bumperY, cz * L.rBumper]);
        rubberArcPts.push([sx * (L.rBumper + 0.015 * S), bumperY - 0.008 * S, cz * (L.rBumper + 0.015 * S)]);
    }
    const bumperGeo = makeTaperedTube(bumperArcPts, 0.024 * S, lodSeg(24, 14), 10, {
        profile: 'rect', aspect: (L.chassisH * 0.62) / (0.048 * S), squareness: 0.72, normalHint: [0, 1, 0], capEnds: true
    });
    const frontBumper = markNamedPart(makeMesh('vac_front_bumper', bumperGeo, matTrim));
    animGroup.add(frontBumper);
    vacNodes.push(frontBumper);

    const rubberStripGeo = makeTaperedTube(rubberArcPts, 0.009 * S, lodSeg(22, 12), 8, {
        profile: 'rect', aspect: 1.5, squareness: 0.65, normalHint: [0, 1, 0], capEnds: true
    });
    animGroup.add(makeMesh('vac_bumper_rubber_strip', rubberStripGeo, matRubber));

    // Front IR obstacle sensor window & twin flank wall-follow sensors
    const irHousing = makeMesh('vac_front_ir_housing', makeRoundedBox(0.14 * S, 0.038 * S, 0.032 * S, 0.010 * S, 2, roleProfile.smoothness), matMetal);
    irHousing.position.set(0, bumperY + 0.010 * S, L.rBumper + 0.012 * S);
    const irGlass = makeMesh('vac_front_ir_window', makeRoundedBox(0.118 * S, 0.024 * S, 0.018 * S, 0.006 * S, 2, 2.5), matGlassDark, false);
    irGlass.position.set(0, bumperY + 0.010 * S, L.rBumper + 0.024 * S);
    animGroup.add(irHousing, irGlass);

    const flankSensorAngles = [-0.72, 0.72];
    const sensorPodGeo = makeRoundedBox(0.048 * S, 0.026 * S, 0.024 * S, 0.007 * S, 2, 2.5);
    const sensorLensGeo = makeRoundedBox(0.032 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.5);
    for (const [idx, ang] of flankSensorAngles.entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const px = Math.sin(ang) * (L.rBumper + 0.012 * S);
        const pz = Math.cos(ang) * (L.rBumper + 0.012 * S);
        const pod = makeMesh(`vac_flank_sensor_${tag}`, sensorPodGeo, matMetal);
        pod.position.set(px, bumperY + 0.010 * S, pz);
        pod.rotation.y = ang;
        const lens = makeMesh(`vac_flank_lens_${tag}`, sensorLensGeo, matGlassDark, false);
        lens.position.set(Math.sin(ang) * (L.rBumper + 0.022 * S), bumperY + 0.010 * S, Math.cos(ang) * (L.rBumper + 0.022 * S));
        lens.rotation.y = ang;
        animGroup.add(pod, lens);
    }
    sensorPodGeo.dispose();
    sensorLensGeo.dispose();

    // 3. Top Control Cluster (+Z of top deck): Glowing LED Status Ring + 3 Tactile Buttons
    const ledRingGeo = new THREE.TorusGeometry(0.046 * S, 0.007 * S, 8, 24);
    ledRingGeo.rotateX(Math.PI * 0.5);
    const ledRing = markNamedPart(makeMesh('vac_led_status_ring', ledRingGeo, matGlow, false));
    ledRing.position.set(0, L.bodyTopY + 0.011 * S, L.buttonZ);
    animGroup.add(ledRing);
    ledRingGeo.dispose();

    const mainBtnPts = [
        [0, L.bodyTopY + 0.004 * S],
        [0.036 * S, L.bodyTopY + 0.004 * S],
        [0.036 * S, L.bodyTopY + 0.015 * S],
        [0.030 * S, L.bodyTopY + 0.019 * S],
        [0, L.bodyTopY + 0.019 * S]
    ];
    const mainBtn = markNamedPart(makeMesh('vac_control_button_main', makeLatheProfile(mainBtnPts, 20, null, 35), matMetal));
    mainBtn.position.set(0, 0, L.buttonZ);
    animGroup.add(mainBtn);

    const sideBtnGeo = makeRoundedBox(0.040 * S, 0.014 * S, 0.024 * S, 0.005 * S, 2, 2.5);
    const homeBtn = makeMesh('vac_control_button_home', sideBtnGeo, matTrim);
    homeBtn.position.set(-0.088 * S, L.bodyTopY + 0.012 * S, L.buttonZ - 0.012 * S);
    const spotBtn = makeMesh('vac_control_button_spot', sideBtnGeo, matTrim);
    spotBtn.position.set(0.088 * S, L.bodyTopY + 0.012 * S, L.buttonZ - 0.012 * S);
    animGroup.add(homeBtn, spotBtn);
    sideBtnGeo.dispose();

    // 4. Top Navigation Module: Raised 360 LiDAR Turret (core_pivot) OR Sleek Flat Sensor Medallion
    if (L.hasLidarTurret) {
        const collarPts = [
            [0, L.bodyTopY + 0.002 * S],
            [L.rLidar * 1.08, L.bodyTopY + 0.002 * S],
            [L.rLidar * 1.02, L.bodyTopY + 0.018 * S],
            [L.rLidar * 0.94, L.bodyTopY + 0.018 * S],
            [0, L.bodyTopY + 0.018 * S]
        ];
        const lidarCollar = markNamedPart(makeMesh('vac_lidar_collar', makeLatheProfile(collarPts, lodSeg(28, 16), null, 35), matMetal));
        lidarCollar.position.set(0, 0, L.lidarZ);
        animGroup.add(lidarCollar);

        const glassBandH = L.lidarH * 0.56;
        const glassBandY = L.bodyTopY + 0.016 * S + glassBandH * 0.5;
        const lidarGlassGeo = new THREE.CylinderGeometry(L.rLidar * 0.90, L.rLidar * 0.92, glassBandH, lodSeg(28, 16), 1, false);
        const lidarGlass = makeMesh('vac_lidar_glass_band', lidarGlassGeo, matLidarGlass, false);
        lidarGlass.position.set(0, glassBandY, L.lidarZ);
        animGroup.add(lidarGlass);
        lidarGlassGeo.dispose();

        // 3 slim vertical turret pillars bridging collar to cap
        const pillarGeo = makeRoundedBox(0.016 * S, glassBandH + 0.012 * S, 0.016 * S, 0.004 * S, 2, 2.4);
        for (let i = 0; i < 3; i++) {
            const pa = (i * 120 + 60) * (Math.PI / 180);
            const pillar = makeMesh(`vac_lidar_pillar_${i}`, pillarGeo, matTrim);
            pillar.position.set(Math.sin(pa) * (L.rLidar * 0.88), glassBandY, L.lidarZ + Math.cos(pa) * (L.rLidar * 0.88));
            pillar.rotation.y = pa;
            animGroup.add(pillar);
        }
        pillarGeo.dispose();

        // Watertight rounded LiDAR top cap + circular UI medallion decal
        const capBotY = L.bodyTopY + 0.014 * S + glassBandH;
        const capTopY = L.bodyTopY + L.lidarH + 0.012 * S;
        const capPts = [
            [0, capBotY],
            [L.rLidar * 1.04, capBotY],
            [L.rLidar * 1.06, capBotY + (capTopY - capBotY) * 0.45],
            [L.rLidar * 0.92, capTopY],
            [0, capTopY]
        ];
        const lidarCap = markNamedPart(makeMesh('vac_lidar_cap', makeLatheProfile(capPts, lodSeg(28, 16), null, 38), matBody));
        lidarCap.position.set(0, 0, L.lidarZ);
        animGroup.add(lidarCap);
        mountSurfaceDecal('vac_lidar_top_decal', lidarCap, matTopDialDecal, [0.145 * S, 0.145 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Spinning LiDAR Optical Core (core_pivot)
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, glassBandY, L.lidarZ], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 48, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const rotorGeo = new THREE.CylinderGeometry(L.rLidar * 0.56, L.rLidar * 0.58, glassBandH * 0.78, 16);
        corePivot.add(makeMesh('vac_lidar_rotor_drum', rotorGeo, matTrim));
        rotorGeo.dispose();

        const emitGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.022 * S, 10);
        emitGeo.rotateX(Math.PI * 0.5);
        const emitLens = makeMesh('vac_lidar_emitter_lens', emitGeo, matGlow, false);
        emitLens.position.set(0.018 * S, 0, L.rLidar * 0.54);
        const recvLens = makeMesh('vac_lidar_receiver_lens', emitGeo, matMetal);
        recvLens.position.set(-0.018 * S, 0, L.rLidar * 0.54);
        corePivot.add(emitLens, recvLens);
        emitGeo.dispose();
    } else {
        const flatCapPts = [
            [0, L.bodyTopY + 0.002 * S],
            [0.105 * S, L.bodyTopY + 0.002 * S],
            [0.098 * S, L.bodyTopY + 0.016 * S],
            [0, L.bodyTopY + 0.016 * S]
        ];
        const flatSensorCap = markNamedPart(makeMesh('vac_flat_sensor_cap', makeLatheProfile(flatCapPts, 24, null, 35), matMetal));
        flatSensorCap.position.set(0, 0, L.lidarZ);
        animGroup.add(flatSensorCap);
        mountSurfaceDecal('vac_flat_top_decal', flatSensorCap, matTopDialDecal, [0.145 * S, 0.145 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 5. Rear Dustbin Module, Exhaust Louver Vent, Release Latch & Twin Brass Charging Pads (-Z, back_34 polish)
    const dustbin = markNamedPart(makeMesh('vac_rear_dustbin', makeRoundedBox(0.26 * S, L.chassisH * 0.72, 0.08 * S, 0.016 * S, 2, roleProfile.smoothness, 0.96), matTrim));
    dustbin.position.set(0, L.bodyBotY + L.chassisH * 0.46, -(L.rBody - 0.018 * S));
    animGroup.add(dustbin);

    const rearVent = makeMesh('vac_rear_exhaust_vent', makeRecessedPanel(0.17 * S, L.chassisH * 0.34, 0.024 * S, 0.014 * S, 0.014 * S, 0.004 * S, { face: '-z' }), matRubber);
    rearVent.position.set(0, L.bodyBotY + L.chassisH * 0.46, -(L.rBody + 0.020 * S));
    animGroup.add(rearVent);

    const dustbinLatch = makeMesh('vac_rear_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.032 * S, 0.005 * S, 2, 2.5)), matMetal);
    dustbinLatch.position.set(0, L.bodyTopY - 0.012 * S, -(L.rBody - 0.026 * S));
    animGroup.add(dustbinLatch);

    const padGeo = makeRoundedBox(0.044 * S, 0.018 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const pad = makeMesh(`vac_charge_pad_${sx > 0 ? 'l' : 'r'}`, padGeo, matBrass);
        pad.position.set(sx * 0.068 * S, L.bodyBotY + 0.022 * S, -(L.rBody + 0.018 * S));
        animGroup.add(pad);
    }
    padGeo.dispose();

    // Flank metallic air-intake accent badges (±X)
    const sideBadgeGeo = makeRoundedBox(0.016 * S, 0.030 * S, 0.11 * S, 0.005 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const badge = makeMesh(`vac_side_accent_${sx > 0 ? 'l' : 'r'}`, sideBadgeGeo, matMetal);
        badge.position.set(sx * (L.rBody + 0.002 * S), L.bodyBotY + L.chassisH * 0.54, -0.05 * S);
        animGroup.add(badge);
    }
    sideBadgeGeo.dispose();

    // 6. Undercarriage: Twin Rubber Drive Wheels, Front Swivel Caster, Suction Intake & Dual Spinning Sweeper Brushes
    const wheelPts = [
        [0, -L.wheelW * 0.5],
        [L.rWheel * 0.88, -L.wheelW * 0.5],
        [L.rWheel, -L.wheelW * 0.34],
        [L.rWheel, L.wheelW * 0.34],
        [L.rWheel * 0.88, L.wheelW * 0.5],
        [0, L.wheelW * 0.5]
    ];
    const driveWheelGeo = makeLatheProfile(wheelPts, 20, null, 35);
    driveWheelGeo.rotateZ(Math.PI * 0.5);
    const hubGeo = new THREE.CylinderGeometry(L.rWheel * 0.48, L.rWheel * 0.48, L.wheelW + 0.008 * S, 14);
    hubGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const wheel = makeMesh(`vac_drive_wheel_${tag}`, driveWheelGeo, matRubber);
        wheel.position.set(sx * 0.235 * S, L.rWheel, 0.02 * S);
        const hub = makeMesh(`vac_drive_hub_${tag}`, hubGeo, matMetal);
        hub.position.set(sx * 0.235 * S, L.rWheel, 0.02 * S);
        animGroup.add(wheel, hub);
    }
    driveWheelGeo.dispose();
    hubGeo.dispose();

    const casterHousing = makeMesh('vac_caster_housing', makeRoundedBox(0.052 * S, 0.032 * S, 0.052 * S, 0.010 * S, 2, 2.4), matTrim);
    casterHousing.position.set(0, L.bodyBotY + 0.004 * S, 0.25 * S);
    const casterWheelGeo = new THREE.CylinderGeometry(L.rCaster, L.rCaster, 0.026 * S, 16);
    casterWheelGeo.rotateZ(Math.PI * 0.5);
    const casterWheel = makeMesh('vac_caster_wheel', casterWheelGeo, matRubber);
    casterWheel.position.set(0, L.rCaster, 0.25 * S);
    animGroup.add(casterHousing, casterWheel);
    casterWheelGeo.dispose();

    const intakeBar = makeMesh('vac_suction_intake', makeRoundedBox(0.24 * S, 0.022 * S, 0.072 * S, 0.006 * S, 2, 2.4), matTrim);
    intakeBar.position.set(0, L.bodyBotY + 0.002 * S, -0.02 * S);
    const rollerGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.21 * S, 12);
    rollerGeo.rotateZ(Math.PI * 0.5);
    const rollerBrush = makeMesh('vac_main_roller_brush', rollerGeo, matBrass);
    rollerBrush.position.set(0, L.bodyBotY - 0.004 * S, -0.02 * S);
    animGroup.add(intakeBar, rollerBrush);
    rollerGeo.dispose();

    // Dual Spinning 3-Arm Side Sweeper Brushes (ring_1_pivot, ring_2_pivot)
    const brushHubGeo = new THREE.CylinderGeometry(L.rBrushHub, L.rBrushHub * 0.82, 0.024 * S, 12);
    for (const [idx, sx] of [1, -1].entries()) {
        const tag = sx > 0 ? 'l' : 'r';
        const brushPivot = markNamedPart(mountPivotAtLocal(`ring_${idx + 1}_pivot`, animGroup, [sx * 0.23 * S, 0.018 * S, 0.22 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: sx > 0 ? 72 : -72, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const bHub = makeMesh(`vac_brush_hub_${tag}`, brushHubGeo, matTrim);
        bHub.position.set(0, 0.006 * S, 0);
        brushPivot.add(bHub);

        for (let k = 0; k < 3; k++) {
            const ba = (k * 120 + (sx > 0 ? 15 : -15)) * (Math.PI / 180);
            const armPts = [
                [0, 0, 0],
                [Math.sin(ba) * L.brushArmLen * 0.55, -0.002 * S, Math.cos(ba) * L.brushArmLen * 0.55],
                [Math.sin(ba) * L.brushArmLen, -0.004 * S, Math.cos(ba) * L.brushArmLen]
            ];
            const armGeo = makeTaperedTube(armPts, [0.007 * S, 0.005 * S, 0.003 * S], 6, 6, { capEnds: true });
            brushPivot.add(makeMesh(`vac_brush_arm_${tag}_${k}`, armGeo, matRubber));
        }
    }
    brushHubGeo.dispose();

    // 7. Optional Rear Smart Charging Dock Tower & Base Ramp (-Z)
    const dockNodes = [];
    if (L.hasChargingDock) {
        const dockRamp = markNamedPart(makeMesh('dock_base_ramp', makeRoundedBox(L.dockW, L.dockRampH, 0.30 * S, 0.006 * S, 2, 2.5), matRubber));
        dockRamp.position.set(0, L.dockRampH * 0.5, -(L.rBody + 0.09 * S));
        animGroup.add(dockRamp);
        dockNodes.push(dockRamp);

        const dockTower = markNamedPart(makeMesh('dock_tower_body', makeRoundedBox(L.dockW * 0.78, L.dockH, L.dockD, 0.036 * S, 3, roleProfile.smoothness, 0.94), matBody));
        dockTower.position.set(0, L.dockRampH + L.dockH * 0.5 - 0.006 * S, L.dockTowerZ);
        animGroup.add(dockTower);
        dockNodes.push(dockTower);

        const dockTopCap = makeMesh('dock_top_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.dockW * 0.72, 0.022 * S, L.dockD * 0.88, 0.010 * S, 2, 2.5)), matMetal);
        dockTopCap.position.set(0, L.dockRampH + L.dockH - 0.002 * S, L.dockTowerZ);
        animGroup.add(dockTopCap);

        const dockFrontRecess = makeMesh('dock_front_recess', makeRecessedPanel(L.dockW * 0.56, L.dockH * 0.62, 0.032 * S, 0.022 * S, 0.020 * S, 0.006 * S, { face: '+z' }), matTrim);
        dockFrontRecess.position.set(0, L.dockRampH + L.dockH * 0.52, L.dockTowerZ + L.dockD * 0.5 - 0.008 * S);
        animGroup.add(dockFrontRecess);

        const dockIrWindow = makeMesh('dock_ir_beacon', makeRoundedBox(L.dockW * 0.42, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.5), matGlassDark, false);
        dockIrWindow.position.set(0, L.dockRampH + L.dockH * 0.84, L.dockTowerZ + L.dockD * 0.5 + 0.002 * S);
        animGroup.add(dockIrWindow);

        const dockLedBar = makeMesh('dock_status_led', makeRoundedBox(0.018 * S, L.dockH * 0.28, 0.014 * S, 0.005 * S, 2, 2.4), matGlow, false);
        dockLedBar.position.set(L.dockW * 0.26, L.dockRampH + L.dockH * 0.54, L.dockTowerZ + L.dockD * 0.5 + 0.004 * S);
        animGroup.add(dockLedBar);

        const pinGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.030 * S, 0.005 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            const pin = makeMesh(`dock_charge_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
            pin.position.set(sx * 0.068 * S, L.bodyBotY + 0.022 * S, L.dockTowerZ + L.dockD * 0.5 + 0.010 * S);
            animGroup.add(pin);
        }
        pinGeo.dispose();

        const dockRearVent = makeMesh('dock_rear_vent', makeRecessedPanel(L.dockW * 0.52, L.dockH * 0.46, 0.028 * S, 0.020 * S, 0.018 * S, 0.005 * S, { face: '-z' }), matRubber);
        dockRearVent.position.set(0, L.dockRampH + L.dockH * 0.46, L.dockTowerZ - L.dockD * 0.5 + 0.008 * S);
        animGroup.add(dockRearVent);

        mountSurfaceDecal('dock_status_display', dockTower, matDockDecal, [0.16 * S, 0.060 * S], {
            face: '+z', surfaceOffset: 0.006 * S, offsetUV: [0, 0.02 * S], parent: animGroup
        });
    }

    // 8. Sockets & Analytical Colliders
    const topAnchorY = L.hasLidarTurret ? (L.bodyTopY + L.lidarH + 0.08 * S) : (L.bodyTopY + 0.08 * S);
    addSocket('label_anchor', animGroup, [0, topAnchorY + 0.06 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.hasLidarTurret ? L.bodyTopY + L.lidarH + 0.012 * S : L.bodyTopY + 0.016 * S, L.lidarZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(vacNodes, { name: 'col_vac_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (dockNodes.length > 0) {
        addAutoCollider(dockNodes, { name: 'col_vac_dock', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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