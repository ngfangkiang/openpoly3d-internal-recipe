// Asset: space_radar_mast | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'space_radar_mast',
    name: 'Space Radar Mast',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'radar_scanner'],
    sceneTags: ['space', 'radar', 'mast', 'dish', 'comms', 'machinery', 'scifi', 'orbital'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'deep_space_navy', 'mars_colony_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mastHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        dishSegments: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasDualRelayPods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White Array', values: { colorway: 'orbital_white', accentColor: '', mastHeight: 1.0, dishSegments: 8, hasDualRelayPods: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Mast', values: { colorway: 'deep_space_navy', accentColor: '', mastHeight: 0.75, dishSegments: 6, hasDualRelayPods: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep-Space Long-Range', values: { colorway: 'mars_colony_ochre', accentColor: '', mastHeight: 1.35, dishSegments: 12, hasDualRelayPods: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Scan', values: { colorway: 'deep_space_navy', accentColor: '#00E5FF', mastHeight: 1.1, dishSegments: 10, hasDualRelayPods: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Colony Relay', values: { colorway: 'mars_colony_ochre', accentColor: '#FF9E2C', mastHeight: 0.9, dishSegments: 8, hasDualRelayPods: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['space_solar_array', 'space_comms_relay_pod', 'space_lunar_rover', 'space_landing_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'deep_space_navy', 'mars_colony_ochre'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mastHeight = clamp(options.mastHeight, 0.75, 1.35, 1.0);
    const dishSegments = clampInt(options.dishSegments, 6, 12, 8);
    const hasDualRelayPods = options.hasDualRelayPods !== undefined ? Boolean(options.hasDualRelayPods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, mastHeight, dishSegments, hasDualRelayPods, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#DCE4EC', frame: '#3A414A', metal: '#D4A24C', trim: '#2F6FD6', base: '#252A32', glow: '#00E5FF' },
        deep_space_navy: { hull: '#384B66', frame: '#262D38', metal: '#B8C4D0', trim: '#D97B29', base: '#1E232B', glow: '#00E5FF' },
        mars_colony_ochre: { hull: '#C98A4B', frame: '#3B3632', metal: '#D4A24C', trim: '#C93B4B', base: '#2A2724', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.18 * S;
    const pedH = 0.68 * S;
    const towerH = 1.12 * mastHeight * S;
    const slewY = baseH + pedH + towerH + 0.12 * S;
    const L = strictLayout({
        S,
        mastHeight,
        dishSegments,
        rPlinth: 0.72 * S,
        baseH,
        pedW: 0.84 * S,
        pedH,
        pedD: 0.78 * S,
        towerH,
        rCoreBot: 0.17 * S,
        rCoreTop: 0.13 * S,
        rSlew: 0.34 * S,
        slewY,
        trunnionLocalY: 0.34 * S,
        rDish: 0.76 * S,
        dishDepth: 0.24 * S,
        rFeed: 0.085 * S,
        portY: baseH + 0.34 * S
    });

    // Materials: enforce >= 0.24 roughness spread + radial_y AO on all spinning turret parts
    const matBase = makeMat('mat_radar_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matHull = makeMat('mat_radar_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.12, hdrMetalness: 0.32, microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_radar_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matTrim = makeMat('mat_radar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.10, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_radar_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTurretHull = makeMat('mat_radar_turret_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.34,
        aoAxis: 'radial_y', microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTurretFrame = makeMat('mat_radar_turret_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matTurretMetal = makeMat('mat_radar_turret_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matTurretTrim = makeMat('mat_radar_turret_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.12, aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_radar_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_radar_base) matByName.mat_radar_base.color.set(p.base);
        if (matByName.mat_radar_hull) matByName.mat_radar_hull.color.set(p.hull);
        if (matByName.mat_radar_frame) matByName.mat_radar_frame.color.set(p.frame);
        if (matByName.mat_radar_trim) matByName.mat_radar_trim.color.set(p.trim);
        if (matByName.mat_radar_metal) matByName.mat_radar_metal.color.set(p.metal);
        if (matByName.mat_radar_turret_hull) matByName.mat_radar_turret_hull.color.set(p.hull);
        if (matByName.mat_radar_turret_frame) matByName.mat_radar_turret_frame.color.set(p.frame);
        if (matByName.mat_radar_turret_metal) matByName.mat_radar_turret_metal.color.set(p.metal);
        if (matByName.mat_radar_turret_trim) matByName.mat_radar_turret_trim.color.set(p.trim);
        if (matByName.mat_radar_beacon) {
            matByName.mat_radar_beacon.color.set(g);
            setDayEmissive(matByName.mat_radar_beacon, g, 0.32);
            setNightEmissive(matByName.mat_radar_beacon, g, 1.65);
        }
    });

    // ---- 1. BASE PLINTH & STABILIZER OUTRIGGERS ----
    const baseGroup = makeGroup('radar_base_group');
    animGroup.add(baseGroup);

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, 0.05 * S],
        [L.rPlinth * 0.92, L.baseH * 0.65], [L.rPlinth * 0.82, L.baseH], [0, L.baseH]
    ], 8));
    const plinth = markNamedPart(makeMesh('radar_base_plinth', plinthGeo, matBase));
    plinth.rotation.y = Math.PI / 8;
    baseGroup.add(plinth);
    plinthGeo.dispose();

    const footPadGeo = makeRoundedBox(0.24 * S, 0.07 * S, 0.28 * S, 0.02 * S, 2, 2.5);
    const footArmGeo = makeRoundedBox(0.14 * S, 0.10 * S, 0.28 * S, 0.018 * S, 2, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.026 * S], [0.022 * S, 0.034 * S], [0, 0.034 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const pad = makeMesh(`radar_outrigger_pad_${i + 1}`, footPadGeo, matBase);
        pad.position.set(cx * 0.74 * S, 0.035 * S, cz * 0.74 * S);
        pad.rotation.y = -ang + Math.PI * 0.5;
        baseGroup.add(pad);

        const arm = makeMesh(`radar_outrigger_arm_${i + 1}`, footArmGeo, matFrame);
        arm.position.set(cx * 0.62 * S, 0.095 * S, cz * 0.62 * S);
        arm.rotation.y = -ang + Math.PI * 0.5;
        baseGroup.add(arm);

        const bolt = makeMesh(`radar_anchor_bolt_${i + 1}`, boltGeo, matMetal);
        bolt.position.set(cx * 0.78 * S, 0.068 * S, cz * 0.78 * S);
        baseGroup.add(bolt);
    }
    footPadGeo.dispose();
    footArmGeo.dispose();
    boltGeo.dispose();

    // ---- 2. LOWER EQUIPMENT PEDESTAL, TELEMETRY CONSOLE & ASYMMETRIC CONDUIT ----
    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.045 * S, 2, 2.45, 0.90));
    const pedestal = markNamedPart(makeMesh('radar_equipment_pedestal', pedGeo, matHull));
    pedestal.position.set(0, L.baseH + L.pedH * 0.5 - 0.01 * S, 0);
    baseGroup.add(pedestal);
    pedGeo.dispose();

    const pedCollarGeo = makeRoundedBox(L.pedW * 0.88, 0.07 * S, L.pedD * 0.88, 0.02 * S, 2, 2.5);
    const pedCollar = makeMesh('radar_pedestal_collar', pedCollarGeo, matFrame);
    pedCollar.position.set(0, L.baseH + L.pedH + 0.015 * S, 0);
    baseGroup.add(pedCollar);
    pedCollarGeo.dispose();

    // Front recessed telemetry bay (+Z)
    const consoleGeo = makeRecessedPanel(0.46 * S, 0.34 * S, 0.08 * S, 0.045 * S, 0.035 * S, 0.012 * S, { upAxis: '+z' });
    const consoleBay = markNamedPart(makeMesh('radar_telemetry_console', consoleGeo, matFrame));
    consoleBay.position.set(-0.08 * S, L.baseH + 0.38 * S, L.pedD * 0.5 + 0.018 * S);
    baseGroup.add(consoleBay);
    consoleGeo.dispose();

    const matScreen = makeCanvasDecal('mat_radar_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1824';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E4A66';
        ctx2d.lineWidth = 4;
        for (let r = 28; r <= 96; r += 32) {
            ctx2d.beginPath(); ctx2d.arc(w * 0.36, h * 0.52, r, 0, Math.PI * 2); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.36, h * 0.52); ctx2d.lineTo(w * 0.36 + 76, h * 0.52 - 58); ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath(); ctx2d.arc(w * 0.36 + 44, h * 0.52 - 22, 7, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('SAT-LINK', w * 0.64, h * 0.28, w * 0.32);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(w * 0.65, h * 0.42, w * 0.26, 14);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.65, h * 0.58, w * 0.19, 14);
        ctx2d.fillRect(w * 0.65, h * 0.74, w * 0.24, 14);
    }, {
        width: 256, height: 192, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('radar_screen_decal', consoleBay, matScreen, [0.34 * S, 0.22 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.035 * S, surfaceOffset: 0.004 * S, parent: baseGroup
    });

    // Circular analog signal gauge on front-right of pedestal
    const gaugeHousingGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.045 * S], [0.082 * S, 0.055 * S], [0, 0.055 * S]], 16);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = makeMesh('radar_signal_gauge_body', gaugeHousingGeo, matMetal);
    gaugeHousing.position.set(0.26 * S, L.baseH + 0.44 * S, L.pedD * 0.5 - 0.01 * S);
    baseGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matGauge = makeCanvasDecal('mat_radar_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B24';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, Math.PI * 0.75, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.18, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('radar_signal_gauge_face', gaugeHousing, matGauge, [0.145 * S, 0.145 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: baseGroup
    });

    // Back-3/4 cooling fins & hazard access plate (-Z)
    const finGeo = makeRoundedBox(0.56 * S, 0.032 * S, 0.065 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`radar_rear_cooling_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.baseH + 0.16 * S + f * 0.11 * S, -L.pedD * 0.5 - 0.015 * S);
        baseGroup.add(fin);
    }
    finGeo.dispose();

    const matStencil = makeCanvasDecal('mat_radar_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FF9E2C';
        for (let x = -h; x < w + h; x += 40) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 20, 0); ctx2d.lineTo(x - 16, 36); ctx2d.lineTo(x - 36, 36);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('RF-HIGH', 26, 94, w - 52);
    }, { width: 256, height: 128, transparent: false });
    mountSurfaceDecal('radar_rear_stencil', pedestal, matStencil, [0.34 * S, 0.16 * S], {
        face: '-z', offsetUV: [0, 0.22 * S], surfaceOffset: 0.005 * S, parent: baseGroup
    });

    // Side flanged pipe/conduit ports (port_a, port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.145 * S, 0], [0.145 * S, 0.036 * S],
        [0.11 * S, 0.036 * S], [0.11 * S, 0.14 * S], [0.08 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`radar_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.pedW * 0.5 - 0.02 * S), L.portY, 0);
        baseGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // Hero asymmetry: side armored power junction box + curved conduit climbing mast (+X, strictly below slewY)
    const jBoxGeo = makeRoundedBox(0.18 * S, 0.30 * S, 0.26 * S, 0.024 * S, 2, 2.5);
    const jBox = markNamedPart(makeMesh('radar_power_junction_l', jBoxGeo, matTrim));
    jBox.position.set(L.pedW * 0.5 + 0.07 * S, L.baseH + 0.24 * S, -0.18 * S);
    baseGroup.add(jBox);
    jBoxGeo.dispose();

    const conduitPts = [
        [L.pedW * 0.5 + 0.07 * S, L.baseH + 0.38 * S, -0.18 * S],
        [L.pedW * 0.5 + 0.07 * S, L.baseH + L.pedH + 0.10 * S, -0.16 * S],
        [L.rCoreBot + 0.06 * S, L.baseH + L.pedH + 0.26 * S, -0.08 * S],
        [L.rCoreTop + 0.04 * S, L.slewY - 0.22 * S, -0.04 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, [0.032 * S, 0.028 * S, 0.026 * S, 0.024 * S], 18, 8);
    baseGroup.add(makeMesh('radar_power_conduit_l', conduitGeo, matFrame));
    conduitGeo.dispose();

    // ---- 3. LATTICE MAST TOWER & SLEW BEARING RING ----
    const towerGroup = makeGroup('radar_tower_group');
    animGroup.add(towerGroup);

    const towerBotY = L.baseH + L.pedH;
    const towerTopY = towerBotY + L.towerH;
    const coreGeo = makeLatheProfile([
        [0, 0], [L.rCoreBot * 1.15, 0], [L.rCoreBot, 0.06 * S],
        [L.rCoreBot * 0.92, L.towerH * 0.48], [L.rCoreTop * 1.15, L.towerH * 0.52],
        [L.rCoreTop, L.towerH * 0.56], [L.rCoreTop, L.towerH], [0, L.towerH]
    ], lodSeg(14, 10));
    const coreMesh = markNamedPart(makeMesh('radar_mast_core', coreGeo, matHull));
    coreMesh.position.set(0, towerBotY, 0);
    towerGroup.add(coreMesh);
    coreGeo.dispose();

    // 4 tapered truss corner legs + cross-bracing rings
    const botSpread = 0.30 * S;
    const topSpread = 0.20 * S;
    const midSpread = (botSpread + topSpread) * 0.5;
    const midY = towerBotY + L.towerH * 0.5;
    const cornerSigns = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
    for (let i = 0; i < 4; i++) {
        const [sx, sz] = cornerSigns[i];
        const [nx, nz] = cornerSigns[(i + 1) % 4];
        const pBot = [sx * botSpread, towerBotY - 0.01 * S, sz * botSpread];
        const pMid = [sx * midSpread, midY, sz * midSpread];
        const pTop = [sx * topSpread, towerTopY + 0.02 * S, sz * topSpread];
        const pNextBot = [nx * botSpread, towerBotY - 0.01 * S, nz * botSpread];
        const pNextMid = [nx * midSpread, midY, nz * midSpread];
        const pNextTop = [nx * topSpread, towerTopY + 0.02 * S, nz * topSpread];

        makeStrutBetween(`radar_truss_leg_${i + 1}`, pBot, pTop, [0.028 * S, 0.022 * S], matFrame, { embed: 0.015 * S, parent: towerGroup });
        makeStrutBetween(`radar_truss_ring_mid_${i + 1}`, pMid, pNextMid, 0.018 * S, matTrim, { embed: 0.012 * S, parent: towerGroup });
        makeStrutBetween(`radar_truss_diag_lo_${i + 1}`, pBot, pNextMid, 0.014 * S, matFrame, { embed: 0.012 * S, parent: towerGroup });
        makeStrutBetween(`radar_truss_diag_hi_${i + 1}`, pMid, pNextTop, 0.014 * S, matFrame, { embed: 0.012 * S, parent: towerGroup });
    }

    // Optional twin mast-mounted relay pods (structure knob) — strictly below slew sweep!
    if (hasDualRelayPods) {
        const podGeo = makeRoundedBox(0.16 * S, 0.24 * S, 0.18 * S, 0.025 * S, 2, 2.45);
        const podTipGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.010 * S, 0.22 * S], [0, 0.24 * S]], 8);
        const pipGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
        for (const sgn of [-1, 1]) {
            const podY = midY + (sgn > 0 ? 0.06 * S : -0.06 * S);
            const podX = sgn * (midSpread + 0.14 * S);
            const pod = markNamedPart(makeMesh(`radar_relay_pod_${sgn > 0 ? 'l' : 'r'}`, podGeo, matHull));
            pod.position.set(podX, podY, 0);
            towerGroup.add(pod);

            makeStrutBetween(`radar_pod_bracket_${sgn > 0 ? 'l' : 'r'}`, [sgn * L.rCoreBot * 0.85, podY, 0], [podX, podY, 0], 0.024 * S, matFrame, { embed: 0.015 * S, parent: towerGroup });

            const pip = makeMesh(`radar_pod_led_${sgn > 0 ? 'l' : 'r'}`, pipGeo, matGlow, false);
            pip.position.set(podX, podY + 0.06 * S, 0.092 * S);
            towerGroup.add(pip);

            if (sgn > 0) {
                const whip = makeMesh('radar_pod_whip_l', podTipGeo, matMetal);
                whip.position.set(podX + 0.03 * S, podY + 0.11 * S, -0.04 * S);
                towerGroup.add(whip);
            }
        }
        podGeo.dispose();
        podTipGeo.dispose();
        pipGeo.dispose();
    }

    // Upper slew-ring bearing housing & service collar
    const slewGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSlew * 0.86, 0], [L.rSlew, 0.04 * S],
        [L.rSlew, 0.11 * S], [L.rSlew * 0.88, 0.14 * S], [0, 0.14 * S]
    ], lodSeg(18, 12)));
    const slewHousing = markNamedPart(makeMesh('radar_slew_bearing', slewGeo, matFrame));
    slewHousing.position.set(0, towerTopY - 0.01 * S, 0);
    towerGroup.add(slewHousing);
    slewGeo.dispose();

    const slewTrimGeo = new THREE.TorusGeometry(L.rSlew * 0.96, 0.018 * S, 8, lodSeg(20, 12));
    slewTrimGeo.rotateX(Math.PI * 0.5);
    const slewTrim = makeMesh('radar_slew_gear_ring', slewTrimGeo, matMetal);
    slewTrim.position.set(0, towerTopY + 0.075 * S, 0);
    towerGroup.add(slewTrim);
    slewTrimGeo.dispose();

    // ---- 4. ROTATING AZIMUTH TURRET (turret_yaw_pivot, radial_y AO, <= 8% eccentricity) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSlew * 0.86, 0], [L.rSlew * 0.92, 0.04 * S],
        [L.rSlew * 0.88, 0.11 * S], [0, 0.11 * S]
    ], lodSeg(16, 12)));
    turretYawPivot.add(markNamedPart(makeMesh('radar_turret_deck', deckGeo, matTurretHull)));
    deckGeo.dispose();

    // Twin U-shaped trunnion cheeks supporting the elevation axle
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.34 * S, 0.24 * S, 0.02 * S, 2, 2.5, 0.82));
    const capGeo = makeLatheProfile([[0, -0.025 * S], [0.068 * S, -0.025 * S], [0.068 * S, 0.025 * S], [0, 0.025 * S]], 12);
    capGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`radar_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matTurretFrame));
        cheek.position.set(sgn * 0.21 * S, 0.22 * S, 0);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`radar_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matTurretMetal);
        cap.position.set(sgn * 0.26 * S, L.trunnionLocalY, 0);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    // Aft counterweight avionics pack (-Z) to balance the forward dish mass
    const cwGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.22 * S, 0.26 * S, 0.03 * S, 2, 2.45));
    const counterweight = markNamedPart(makeMesh('radar_turret_counterweight', cwGeo, matTurretHull));
    counterweight.position.set(0, 0.18 * S, -0.22 * S);
    turretYawPivot.add(counterweight);
    cwGeo.dispose();

    const cwFoilGeo = makeRoundedBox(0.28 * S, 0.12 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const cwFoil = makeMesh('radar_counterweight_foil', cwFoilGeo, matTurretMetal);
    cwFoil.position.set(0, 0.18 * S, -0.34 * S);
    turretYawPivot.add(cwFoil);
    cwFoilGeo.dispose();

    // Aviation obstruction beacon on top of counterweight
    const beaconStemGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.034 * S, 0.06 * S], [0, 0.06 * S]], 10);
    const beaconStem = makeMesh('radar_beacon_stem', beaconStemGeo, matTurretFrame);
    beaconStem.position.set(0, 0.28 * S, -0.26 * S);
    turretYawPivot.add(beaconStem);
    beaconStemGeo.dispose();

    const beaconDome = makeMesh('radar_aviation_beacon', new THREE.SphereGeometry(0.045 * S, 10, 8), matGlow, false);
    beaconDome.position.set(0, 0.355 * S, -0.26 * S);
    turretYawPivot.add(beaconDome);

    // Optional dual auxiliary tracking sensor pods on outer trunnions
    if (hasDualRelayPods) {
        const auxGeo = makeRoundedBox(0.09 * S, 0.14 * S, 0.18 * S, 0.018 * S, 2, 2.5);
        const auxLensGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.025 * S], [0, 0.025 * S]], 10);
        auxLensGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const auxPod = makeMesh(`radar_aux_tracker_${sgn > 0 ? 'l' : 'r'}`, auxGeo, matTurretTrim);
            auxPod.position.set(sgn * 0.29 * S, 0.21 * S, 0.02 * S);
            turretYawPivot.add(auxPod);

            const auxLens = makeMesh(`radar_aux_lens_${sgn > 0 ? 'l' : 'r'}`, auxLensGeo, matGlow, false);
            auxLens.position.set(sgn * 0.29 * S, 0.21 * S, 0.105 * S);
            turretYawPivot.add(auxLens);
        }
        auxGeo.dispose();
        auxLensGeo.dispose();
    }

    // ---- 5. ARTICULATED PARABOLIC DISH (barrel_pitch_pivot -> dish_tilt_offset) ----
    const dishPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 8] }
    }));
    const dishTiltOffset = makeOffsetGroup(dishPitchPivot, 'dish_tilt_offset', { rot: [-0.26, 0, 0] });

    // Elevation cross-axle & rear dish cradle hub
    const axleGeo = makeLatheProfile([[0, -0.23 * S], [0.048 * S, -0.23 * S], [0.048 * S, 0.23 * S], [0, 0.23 * S]], 12);
    axleGeo.rotateZ(Math.PI * 0.5);
    dishTiltOffset.add(makeMesh('radar_elevation_axle', axleGeo, matTurretFrame));
    axleGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.28 * S, 0.20 * S, 0.03 * S, 2, 2.5));
    const cradle = markNamedPart(makeMesh('radar_dish_cradle', cradleGeo, matTurretFrame));
    cradle.position.set(0, 0, 0.04 * S);
    dishTiltOffset.add(cradle);
    cradleGeo.dispose();

    // Watertight double-walled parabolic reflector dish (concave face toward +Z)
    const dishZ0 = 0.12 * S;
    const dishProfile = [
        [0, -0.055 * S],
        [L.rDish * 0.24, -0.045 * S],
        [L.rDish * 0.55, 0.015 * S],
        [L.rDish * 0.86, L.dishDepth * 0.56],
        [L.rDish, L.dishDepth * 0.94],
        [L.rDish, L.dishDepth * 1.04],
        [L.rDish * 0.95, L.dishDepth * 1.06],
        [L.rDish * 0.72, L.dishDepth * 0.56],
        [L.rDish * 0.40, L.dishDepth * 0.18],
        [L.rDish * 0.14, 0.018 * S],
        [0, 0.008 * S]
    ];
    const dishGeo = makeLatheProfile(dishProfile, lodSeg(dishSegments * 3, 18));
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matTurretHull));
    dishMesh.position.set(0, 0, dishZ0);
    dishTiltOffset.add(dishMesh);
    dishGeo.dispose();

    // Rim stiffening ring
    const rimGeo = new THREE.TorusGeometry(L.rDish * 0.985, 0.022 * S, 8, lodSeg(dishSegments * 3, 18));
    const rimMesh = makeMesh('radar_dish_rim_ring', rimGeo, matTurretTrim);
    rimMesh.position.set(0, 0, dishZ0 + L.dishDepth * 0.99);
    dishTiltOffset.add(rimMesh);
    rimGeo.dispose();

    // Radial structural stiffener ribs on rear & front petal seams (driven by dishSegments)
    const ribLen = L.rDish * 0.74;
    const ribGeo = makeRoundedBox(0.032 * S, ribLen, 0.042 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < L.dishSegments; i++) {
        const ang = (i / L.dishSegments) * Math.PI * 2;
        const ribWrap = makeGroup(`radar_dish_rib_wrap_${i + 1}`);
        ribWrap.position.set(0, 0, dishZ0 + 0.02 * S);
        ribWrap.rotation.z = ang;
        const rib = makeMesh(`radar_dish_rib_${i + 1}`, ribGeo, matTurretFrame);
        rib.position.set(0, L.rDish * 0.50, 0.02 * S);
        rib.rotation.x = -0.28;
        ribWrap.add(rib);
        dishTiltOffset.add(ribWrap);
    }
    ribGeo.dispose();

    // Tripod feedhorn support struts + focal receiver head + glowing emitter lens
    const feedZ = dishZ0 + L.dishDepth + 0.28 * S;
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI * 0.5;
        const pDish = [Math.cos(ang) * L.rDish * 0.72, Math.sin(ang) * L.rDish * 0.72, dishZ0 + L.dishDepth * 0.56];
        const pFeed = [Math.cos(ang) * L.rFeed * 0.55, Math.sin(ang) * L.rFeed * 0.55, feedZ - 0.04 * S];
        makeStrutBetween(`radar_feed_strut_${i + 1}`, pDish, pFeed, [0.018 * S, 0.014 * S], matTurretFrame, { embed: 0.015 * S, parent: dishTiltOffset });
    }

    const feedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.07 * S], [L.rFeed * 0.75, -0.07 * S], [L.rFeed, -0.01 * S],
        [L.rFeed * 0.92, 0.08 * S], [L.rFeed * 0.55, 0.13 * S], [0, 0.13 * S]
    ], 12));
    feedGeo.rotateX(Math.PI * 0.5);
    const feedHorn = markNamedPart(makeMesh('radar_feedhorn_receiver', feedGeo, matTurretMetal));
    feedHorn.position.set(0, 0, feedZ);
    dishTiltOffset.add(feedHorn);
    feedGeo.dispose();

    const emitterLens = makeMesh('radar_feedhorn_emitter', new THREE.SphereGeometry(L.rFeed * 0.52, 10, 8), matGlow, false);
    emitterLens.position.set(0, 0, feedZ + 0.11 * S);
    dishTiltOffset.add(emitterLens);

    // Coupled hydraulic elevation piston bridging turret deck -> rear of dish cradle
    buildTelescopingPiston(
        'dish_elev_piston',
        turretYawPivot, [0, 0.10 * S, -0.16 * S],
        dishTiltOffset, [0, -0.14 * S, -0.06 * S],
        [0.028 * S, 0.016 * S],
        { cylinder: matTurretFrame, rod: matTurretMetal },
        { embed: 0.015 * S, maxStrokeRatio: 0.55 }
    );

    // ---- 6. SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('port_a', animGroup, [-(L.pedW * 0.5 + 0.12 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.pedW * 0.5 + 0.12 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', dishTiltOffset, [0, 0, feedZ + 0.16 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(baseGroup, { name: 'col_radar_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(towerGroup, { name: 'col_radar_tower', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_radar_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}