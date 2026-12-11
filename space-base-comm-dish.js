// Asset: space_base_comm_dish | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Octagonal anchor plinth & riser pedestal -> 360-deg azimuth slew turret & twin U-yoke ->
//            elevating parabolic comm dish with telescoping hydraulic jack, tripod feed horn, and optional telemetry & relay ring.

export const meta = {
    id: 'space_base_comm_dish',
    name: 'Space Base Comm Dish',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'radar_tracking', 'pipe_ports'],
    sceneTags: ['space', 'comm', 'dish', 'radar', 'antenna', 'base', 'scifi', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'mars_industrial', 'deep_space_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishDiameter: { type: 'number', group: 'proportion', default: 1.65, min: 1.25, max: 2.05, step: 0.1 },
        hasSideTelemetry: { type: 'boolean', group: 'structure', default: true },
        hasOuterRelayRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White Relay', values: { colorway: 'orbital_white', accentColor: '', dishDiameter: 1.65, hasSideTelemetry: true, hasOuterRelayRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Mars Outpost', values: { colorway: 'mars_industrial', accentColor: '', dishDiameter: 1.25, hasSideTelemetry: false, hasOuterRelayRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep Space Heavy Array', values: { colorway: 'deep_space_navy', accentColor: '', dishDiameter: 2.05, hasSideTelemetry: true, hasOuterRelayRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Telemetry Lock', values: { colorway: 'orbital_white', accentColor: '#00E5FF', dishDiameter: 1.75, hasSideTelemetry: true, hasOuterRelayRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mars Clean Dish', values: { colorway: 'mars_industrial', accentColor: '#FF9E2C', dishDiameter: 1.55, hasSideTelemetry: true, hasOuterRelayRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['space_base_solar_array', 'space_base_habitat_dome', 'space_base_cargo_rover', 'space_base_airlock_module'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'mars_industrial', 'deep_space_navy'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishDiameter = clamp(options.dishDiameter, 1.25, 2.05, 1.65);
    const hasSideTelemetry = options.hasSideTelemetry !== undefined ? Boolean(options.hasSideTelemetry) : true;
    const hasOuterRelayRing = options.hasOuterRelayRing !== undefined ? Boolean(options.hasOuterRelayRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, dishDiameter, hasSideTelemetry, hasOuterRelayRing, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#E6ECF2', frame: '#3A434F', metal: '#D4A24C', base: '#4E5661', rubber: '#262B33', glow: '#00E5FF' },
        mars_industrial: { hull: '#D97B38', frame: '#363C44', metal: '#B8C4D0', base: '#59483F', rubber: '#25282E', glow: '#FF9E2C' },
        deep_space_navy: { hull: '#3B5B8A', frame: '#293240', metal: '#DCE4EC', base: '#3C4450', rubber: '#1F242C', glow: '#38F2A5' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        baseH: 0.22 * S,
        rPlinth: 0.78 * S,
        colH: 0.76 * S,
        rColBot: 0.54 * S,
        rColTop: 0.43 * S,
        slewY: 0.98 * S,
        rSlewGear: 0.48 * S,
        rTurntable: 0.46 * S,
        deckH: 0.14 * S,
        yokeHalfW: 0.34 * S,
        trunnionLocalY: 0.78 * S,
        rDish: dishDiameter * 0.5 * S,
        dishDepth: dishDiameter * 0.185 * S,
        dishHubZ: 0.14 * S,
        focalZ: (0.14 + dishDiameter * 0.44) * S,
        rFeedHorn: 0.115 * S,
        portY: 0.54 * S,
        portOffsetX: 0.50 * S,
        cabX: 0.86 * S,
        cabZ: -0.18 * S,
        cabW: 0.38 * S,
        cabH: 0.58 * S,
        cabD: 0.34 * S
    });

    const matBase = makeMat('mat_comm_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matHull = makeMat('mat_comm_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.38, metalness: 0.16, hdrMetalness: 0.32, microKind: 'panel_lines'
    });
    const matDish = makeMat('mat_comm_dish', 'primary_surface', {
        color: pal.hull, roughness: 0.34, metalness: 0.18, hdrMetalness: 0.34, aoAxis: 'radial_y', microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_comm_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_comm_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSlewMetal = makeMat('mat_comm_slew_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_comm_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_comm_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_comm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_comm_dial_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141921';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            ctx2d.strokeStyle = i % 3 === 0 ? glowHex : '#8A98A8';
            ctx2d.lineWidth = i % 3 === 0 ? 6 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.28, h * 0.5 + Math.sin(ang) * h * 0.28);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.37, h * 0.5 + Math.sin(ang) * h * 0.37);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_comm_stencil_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1B212A';
        ctx2d.fillRect(10, 14, w - 20, h - 28);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 18, w - 28, h - 36);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('COM-07', w * 0.5, h * 0.42, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('ORBITAL RELAY', w * 0.5, h * 0.72, w - 48);
    }, {
        width: 256, height: 128, transparent: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_comm_screen_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D141C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E3242';
        ctx2d.lineWidth = 2;
        for (let g = 1; g < 6; g++) {
            ctx2d.beginPath();
            ctx2d.moveTo(0, (h * g) / 6);
            ctx2d.lineTo(w, (h * g) / 6);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        for (let x = 16; x <= w - 16; x += 6) {
            const t = (x - 16) / (w - 32);
            const y = h * 0.52 + Math.sin(t * Math.PI * 6) * h * 0.22 * Math.sin(t * Math.PI);
            if (x === 16) ctx2d.moveTo(x, y);
            else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('AZ 360  LOCK', 18, 34, w - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillText('SIG 98.4 dB', 18, h - 20, w - 36);
    }, {
        width: 256, height: 192, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_comm_base) matByName.mat_comm_base.color.set(p.base);
        if (matByName.mat_comm_hull) matByName.mat_comm_hull.color.set(p.hull);
        if (matByName.mat_comm_dish) matByName.mat_comm_dish.color.set(p.hull);
        if (matByName.mat_comm_frame) matByName.mat_comm_frame.color.set(p.frame);
        if (matByName.mat_comm_metal) matByName.mat_comm_metal.color.set(p.metal);
        if (matByName.mat_comm_slew_metal) matByName.mat_comm_slew_metal.color.set(p.metal);
        if (matByName.mat_comm_rubber) matByName.mat_comm_rubber.color.set(p.rubber);
        if (matByName.mat_comm_glow) {
            matByName.mat_comm_glow.color.set(g);
            setDayEmissive(matByName.mat_comm_glow, g, 0.35);
            setNightEmissive(matByName.mat_comm_glow, g, 1.65);
        }
        if (matByName.mat_comm_dial_decal) {
            setDayEmissive(matByName.mat_comm_dial_decal, g, 0.25);
            setNightEmissive(matByName.mat_comm_dial_decal, g, 1.15);
        }
        if (matByName.mat_comm_screen_decal) {
            setDayEmissive(matByName.mat_comm_screen_decal, g, 0.35);
            setNightEmissive(matByName.mat_comm_screen_decal, g, 1.35);
        }
    });

    // ---- 1. Static Foundation: Octagonal Plinth, Anchor Feet, Pedestal Column & Ports ----
    const staticBaseGroup = makeGroup('comm_static_base');
    animGroup.add(staticBaseGroup);

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.baseH * 0.62],
        [L.rPlinth * 0.90, L.baseH], [0, L.baseH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('comm_anchor_plinth', plinthGeo, matBase));
    staticBaseGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.34 * S, 0.022 * S, 2, L.smooth));
    const boltGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.036 * S], [0.032 * S, 0.046 * S], [0, 0.046 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const fx = Math.cos(ang) * (L.rPlinth * 0.88);
        const fz = Math.sin(ang) * (L.rPlinth * 0.88);
        const foot = makeMesh(`comm_anchor_foot_${i + 1}`, footGeo, matFrame);
        foot.position.set(fx, 0.06 * S, fz);
        foot.rotation.y = -ang + Math.PI * 0.5;
        staticBaseGroup.add(foot);
        const bolt = makeMesh(`comm_anchor_bolt_${i + 1}`, boltGeo, matMetal);
        bolt.position.set(Math.cos(ang) * (L.rPlinth * 0.96), 0.11 * S, Math.sin(ang) * (L.rPlinth * 0.96));
        staticBaseGroup.add(bolt);
    }
    footGeo.dispose();
    boltGeo.dispose();

    const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.02 * S],
        [L.rColBot, L.baseH - 0.02 * S],
        [L.rColBot, L.baseH + 0.12 * S],
        [L.rColTop * 1.08, L.baseH + 0.20 * S],
        [L.rColTop, L.baseH + L.colH - 0.10 * S],
        [L.rColTop * 1.10, L.baseH + L.colH - 0.06 * S],
        [L.rColTop * 1.10, L.slewY + 0.01 * S],
        [0, L.slewY + 0.01 * S]
    ], lodSeg(16, 12)));
    const pedestalCol = markNamedPart(makeMesh('comm_pedestal_column', colGeo, matHull));
    staticBaseGroup.add(pedestalCol);
    colGeo.dispose();

    const buttressPts = [
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.09 * S], [0.08 * S, 0.52 * S], [0, 0.52 * S]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.09 * S, 0.014 * S, { axis: 'x', bevelSegments: 1 }));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`comm_pedestal_buttress_${i + 1}`, buttressGeo, matFrame);
        rib.position.set(Math.cos(ang) * (L.rColTop * 0.90), L.baseH - 0.01 * S, Math.sin(ang) * (L.rColTop * 0.90));
        rib.rotation.y = -ang + Math.PI * 0.5;
        staticBaseGroup.add(rib);
    }
    buttressGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.075 * S, 0], [0.145 * S, 0], [0.145 * S, 0.036 * S],
        [0.115 * S, 0.036 * S], [0.115 * S, 0.16 * S], [0.075 * S, 0.16 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`comm_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rColTop * 0.94), L.portY, 0);
        staticBaseGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // Front pedestal circular signal-strength gauge bezel + circular decal
    const gaugeBezelGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.045 * S], [0.095 * S, 0.055 * S], [0, 0.055 * S]
    ], lodSeg(16, 12));
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = makeMesh('comm_pedestal_gauge_bezel', gaugeBezelGeo, matMetal);
    gaugeBezel.position.set(0, L.portY + 0.08 * S, L.rColTop * 0.96);
    staticBaseGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    mountSurfaceDecal('comm_pedestal_dial', gaugeBezel, matDialDecal, [0.165 * S, 0.165 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: staticBaseGroup
    });

    // Optional asymmetric side telemetry junction cabinet (strictly outside 360-deg turret sweep)
    let telemetryGroup = null;
    if (hasSideTelemetry) {
        telemetryGroup = makeGroup('comm_telemetry_station');
        animGroup.add(telemetryGroup);

        const cabPlinth = makeMesh('comm_telemetry_plinth', makeRoundedBox(L.cabW + 0.08 * S, 0.08 * S, L.cabD + 0.08 * S, 0.018 * S, 2, L.smooth), matBase);
        cabPlinth.position.set(L.cabX, 0.04 * S, L.cabZ);
        telemetryGroup.add(cabPlinth);

        const cabBodyGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.042 * S, 0.036 * S, 0.016 * S, { upAxis: '+z' }));
        const cabBody = markNamedPart(makeMesh('comm_telemetry_cabinet', cabBodyGeo, matFrame));
        cabBody.position.set(L.cabX, 0.07 * S + L.cabH * 0.5, L.cabZ);
        telemetryGroup.add(cabBody);
        cabBodyGeo.dispose();

        const cabCap = makeMesh('comm_telemetry_cap', makeRoundedBox(L.cabW + 0.03 * S, 0.05 * S, L.cabD + 0.03 * S, 0.014 * S, 2, L.smooth), matHull);
        cabCap.position.set(L.cabX, 0.07 * S + L.cabH + 0.02 * S, L.cabZ);
        telemetryGroup.add(cabCap);

        mountSurfaceDecal('comm_telemetry_screen', cabBody, matScreenDecal, [L.cabW * 0.72, L.cabH * 0.44], {
            face: '+z', insideRecess: true, recessDepth: 0.036 * S, offsetUV: [0, 0.09 * S],
            surfaceOffset: 0.0045 * S, parent: telemetryGroup
        });

        const cabLed = makeMesh('comm_telemetry_led', makeRoundedBox(0.10 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, L.smooth), matGlow, false);
        cabLed.position.set(L.cabX, 0.07 * S + L.cabH * 0.24, L.cabZ + L.cabD * 0.5 - 0.024 * S);
        telemetryGroup.add(cabLed);

        const cablePts = [
            [L.cabX - L.cabW * 0.44, 0.16 * S, L.cabZ + 0.04 * S],
            [L.cabX - L.cabW * 0.62, 0.10 * S, L.cabZ + 0.06 * S],
            [L.rColBot * 1.05, 0.14 * S, L.cabZ * 0.5],
            [L.rColBot * 0.85, 0.26 * S, 0]
        ];
        const cableGeo = makeTaperedTube(cablePts, [0.034 * S, 0.034 * S, 0.032 * S, 0.034 * S], lodSeg(14, 10), lodSeg(8, 6));
        telemetryGroup.add(makeMesh('comm_power_conduit', cableGeo, matRubber));
        cableGeo.dispose();
    }

    // ---- 2. Azimuth Turret Assembly (turret_yaw_pivot, 360-deg Y sweep) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(22, L.rSlewGear, L.rSlewGear * 0.88, 0.46), 0.075 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }
    ));
    slewGearGeo.rotateX(Math.PI * 0.5);
    const slewGear = markNamedPart(makeMesh('comm_azimuth_gear', slewGearGeo, matSlewMetal));
    slewGear.position.set(0, 0.038 * S, 0);
    turretYawPivot.add(slewGear);
    slewGearGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.065 * S], [L.rTurntable, 0.065 * S], [L.rTurntable, 0.065 * S + L.deckH * 0.72],
        [L.rTurntable * 0.94, 0.065 * S + L.deckH], [0, 0.065 * S + L.deckH]
    ], lodSeg(18, 12)));
    const deckMesh = markNamedPart(makeMesh('comm_turntable_deck', deckGeo, matFrame));
    turretYawPivot.add(deckMesh);
    deckGeo.dispose();

    // Rear counterweight & transceiver bay (detailed back_34 view)
    const cwBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, 0.32 * S, 0.032 * S, 2, L.smooth));
    const cwBox = markNamedPart(makeMesh('comm_counterweight_box', cwBoxGeo, matHull));
    cwBox.position.set(0, 0.20 * S + 0.14 * S, -0.30 * S);
    turretYawPivot.add(cwBox);
    cwBoxGeo.dispose();

    mountSurfaceDecal('comm_rear_callsign', cwBox, matStencilDecal, [0.34 * S, 0.16 * S], {
        face: '-z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.0045 * S, parent: turretYawPivot
    });

    const finGeo = makeRoundedBox(0.42 * S, 0.022 * S, 0.055 * S, 0.006 * S, 1, L.smooth);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`comm_rear_cooling_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, 0.22 * S + f * 0.048 * S, -0.465 * S);
        turretYawPivot.add(fin);
    }
    finGeo.dispose();

    // Status beacon on rear counterweight deck
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.036 * S], [0.046 * S, 0.054 * S], [0, 0.054 * S]], 10);
    const beaconBase = makeMesh('comm_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(-0.18 * S, 0.50 * S, -0.32 * S);
    const beaconDome = makeMesh('comm_beacon_dome', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-0.18 * S, 0.57 * S, -0.32 * S);
    turretYawPivot.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // Twin U-yoke trunnion arms
    const yokePts = [
        [-0.17 * S, 0], [0.17 * S, 0], [0.11 * S, L.trunnionLocalY - 0.12 * S],
        [0.095 * S, L.trunnionLocalY - 0.04 * S], [-0.095 * S, L.trunnionLocalY - 0.04 * S],
        [-0.12 * S, L.trunnionLocalY - 0.12 * S]
    ];
    const yokeArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.105 * S, 0.016 * S, { axis: 'x', bevelSegments: 1 }));
    const capGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.048 * S], [0.075 * S, 0.072 * S], [0, 0.072 * S]], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const arm = markNamedPart(makeMesh(`comm_yoke_arm_${sgn > 0 ? 'l' : 'r'}`, yokeArmGeo, matFrame));
        arm.position.set(sgn * L.yokeHalfW, 0.17 * S, 0);
        turretYawPivot.add(arm);

        const cap = makeMesh(`comm_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matMetal);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfW + 0.042 * S), L.trunnionLocalY, 0);
        turretYawPivot.add(cap);
    }
    yokeArmGeo.dispose();
    capGeo.dispose();

    const axleShaft = makeStrutBetween('comm_trunnion_axle', [-L.yokeHalfW, L.trunnionLocalY, 0], [L.yokeHalfW, L.trunnionLocalY, 0], 0.056 * S, matMetal, { embed: 0.02 * S, radialSeg: 12, parent: turretYawPivot });
    markNamedPart(axleShaft);

    // ---- 3. Elevation Pitch Assembly (barrel_pitch_pivot -> dish_pitch_offset) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-30, 12] }
    }));

    const dishOffset = makeOffsetGroup(barrelPitchPivot, 'dish_pitch_offset', { rot: [-0.52, 0, 0], pos: [0, 0, 0] });

    // Coupled hydraulic elevation actuator bridging turntable deck to dish spine
    buildTelescopingPiston(
        'comm_elev_piston',
        turretYawPivot, [0, 0.17 * S, 0.36 * S],
        dishOffset, [0, -0.22 * S, 0.16 * S],
        [0.044 * S, 0.026 * S],
        { cylinder: matFrame, rod: matMetal },
        { embed: 0.025 * S, maxStrokeRatio: 0.42 }
    );

    // Central dish backing hub & rear cryogenic receiver pod
    const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.36 * S, 0.28 * S, 0.032 * S, 2, L.smooth));
    const dishHub = markNamedPart(makeMesh('comm_dish_backing_hub', hubGeo, matFrame));
    dishHub.position.set(0, 0, 0.04 * S);
    dishOffset.add(dishHub);
    hubGeo.dispose();

    const cryoPodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.16 * S, 0.04 * S], [0.16 * S, 0.16 * S], [0.12 * S, 0.20 * S], [0, 0.20 * S]
    ], lodSeg(14, 10)));
    cryoPodGeo.rotateX(-Math.PI * 0.5);
    const cryoPod = makeMesh('comm_rear_receiver_pod', cryoPodGeo, matHull);
    cryoPod.position.set(0, 0.02 * S, -0.09 * S);
    dishOffset.add(cryoPod);
    cryoPodGeo.dispose();

    const cryoRing = makeMesh('comm_rear_receiver_led', new THREE.TorusGeometry(0.11 * S, 0.014 * S, 8, 16), matGlow, false);
    cryoRing.position.set(0, 0.02 * S, -0.285 * S);
    dishOffset.add(cryoRing);

    // Watertight double-walled parabolic dish reflector (opens toward +Z)
    const dishPairs = [[0, L.dishHubZ - 0.02 * S]];
    const dishSteps = 8;
    for (let i = 1; i <= dishSteps; i++) {
        const u = i / dishSteps;
        const r = u * L.rDish;
        const zBack = L.dishHubZ - 0.015 * S + L.dishDepth * u * u * 0.92;
        dishPairs.push([r, zBack]);
    }
    const rimZ = L.dishHubZ + L.dishDepth;
    dishPairs.push([L.rDish + 0.026 * S, rimZ + 0.008 * S]);
    dishPairs.push([L.rDish + 0.014 * S, rimZ + 0.042 * S]);
    dishPairs.push([L.rDish - 0.032 * S, rimZ + 0.038 * S]);
    for (let i = dishSteps - 1; i >= 1; i--) {
        const u = i / dishSteps;
        const r = u * (L.rDish - 0.032 * S);
        const zFront = L.dishHubZ + 0.048 * S + L.dishDepth * u * u;
        dishPairs.push([r, zFront]);
    }
    dishPairs.push([0, L.dishHubZ + 0.048 * S]);

    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile(dishPairs, lodSeg(24, 16)));
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('comm_parabolic_dish', dishGeo, matDish));
    dishOffset.add(dishMesh);
    dishGeo.dispose();

    // Inner concentric phase-array ring embedded on dish face
    const innerRingR = L.rDish * 0.44;
    const innerRingZ = L.dishHubZ + 0.052 * S + L.dishDepth * 0.44 * 0.44;
    const innerRingGeo = new THREE.TorusGeometry(innerRingR, 0.022 * S, 8, lodSeg(22, 14));
    const innerRing = makeMesh('comm_dish_phase_ring', innerRingGeo, matFrame);
    innerRing.position.set(0, 0, innerRingZ);
    dishOffset.add(innerRing);
    innerRingGeo.dispose();

    // 6 radial rear backing struts + 6 front seam ribs
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const cx = Math.cos(ang);
        const sy = Math.sin(ang);
        const rMid = L.rDish * 0.82;
        const zBackOuter = L.dishHubZ - 0.015 * S + L.dishDepth * 0.82 * 0.82 * 0.92;
        makeStrutBetween(
            `comm_dish_back_rib_${i + 1}`,
            [cx * 0.16 * S, sy * 0.16 * S, 0.04 * S],
            [cx * rMid, sy * rMid, zBackOuter],
            [0.028 * S, 0.020 * S],
            matFrame,
            { embed: 0.02 * S, radialSeg: 8, parent: dishOffset }
        );

        const zFrontIn = L.dishHubZ + 0.056 * S + L.dishDepth * 0.18 * 0.18;
        const zFrontOut = L.dishHubZ + 0.042 * S + L.dishDepth * 0.92 * 0.92;
        makeStrutBetween(
            `comm_dish_front_seam_${i + 1}`,
            [cx * (L.rDish * 0.18), sy * (L.rDish * 0.18), zFrontIn],
            [cx * (L.rDish * 0.92), sy * (L.rDish * 0.92), zFrontOut],
            0.013 * S,
            matFrame,
            { embed: 0.012 * S, radialSeg: 6, parent: dishOffset }
        );
    }

    // Tripod focal struts & machined feed horn assembly
    const tripodR = L.rDish * 0.68;
    const tripodBaseZ = L.dishHubZ + 0.046 * S + L.dishDepth * 0.68 * 0.68;
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI * 0.5;
        makeStrutBetween(
            `comm_feed_tripod_${i + 1}`,
            [Math.cos(ang) * tripodR, Math.sin(ang) * tripodR, tripodBaseZ],
            [Math.cos(ang) * (L.rFeedHorn * 0.72), Math.sin(ang) * (L.rFeedHorn * 0.72), L.focalZ - 0.02 * S],
            [0.024 * S, 0.018 * S],
            matFrame,
            { embed: 0.022 * S, radialSeg: 8, parent: dishOffset }
        );
    }

    const feedHornGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.09 * S], [L.rFeedHorn * 0.62, -0.09 * S], [L.rFeedHorn * 0.85, -0.03 * S],
        [L.rFeedHorn, 0.04 * S], [L.rFeedHorn * 0.78, 0.10 * S], [L.rFeedHorn * 0.48, 0.13 * S], [0, 0.13 * S]
    ], lodSeg(16, 12)));
    feedHornGeo.rotateX(Math.PI * 0.5);
    const feedHorn = markNamedPart(makeMesh('comm_feed_horn', feedHornGeo, matMetal));
    feedHorn.position.set(0, 0, L.focalZ);
    dishOffset.add(feedHorn);
    feedHornGeo.dispose();

    const lensGeo = makeLatheProfile([
        [0, 0], [L.rFeedHorn * 0.50, 0], [L.rFeedHorn * 0.44, 0.035 * S], [0, 0.055 * S]
    ], lodSeg(14, 10));
    lensGeo.rotateX(Math.PI * 0.5);
    const feedLens = makeMesh('comm_feed_lens', lensGeo, matGlass, false);
    feedLens.position.set(0, 0, L.focalZ + 0.12 * S);
    dishOffset.add(feedLens);
    lensGeo.dispose();

    // Standard core_pivot for energy/signal emitter ring
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', dishOffset, [0, 0, L.focalZ + 0.045 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const emitterRingGeo = new THREE.TorusGeometry(L.rFeedHorn * 0.94, 0.020 * S, 8, 16);
    corePivot.add(markNamedPart(makeMesh('comm_signal_emitter_ring', emitterRingGeo, matGlow, false)));
    emitterRingGeo.dispose();

    // Optional outer perimeter relay ring + 4 radial dipole transponder pods
    if (hasOuterRelayRing) {
        const rRelay = L.rDish + 0.075 * S;
        const relayZ = rimZ + 0.02 * S;
        const relayRingGeo = new THREE.TorusGeometry(rRelay, 0.022 * S, 8, lodSeg(28, 18));
        const relayRing = markNamedPart(makeMesh('comm_outer_relay_ring', relayRingGeo, matMetal));
        relayRing.position.set(0, 0, relayZ);
        dishOffset.add(relayRing);
        relayRingGeo.dispose();

        const podGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.042 * S, 0.05 * S], [0.028 * S, 0.13 * S], [0, 0.15 * S]
        ], 10);
        podGeo.rotateX(Math.PI * 0.5);
        const tipGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const cx = Math.cos(ang);
            const sy = Math.sin(ang);
            makeStrutBetween(
                `comm_relay_clamp_${i + 1}`,
                [cx * (L.rDish - 0.02 * S), sy * (L.rDish - 0.02 * S), relayZ],
                [cx * rRelay, sy * rRelay, relayZ],
                0.022 * S,
                matFrame,
                { embed: 0.014 * S, radialSeg: 8, parent: dishOffset }
            );
            const pod = makeMesh(`comm_dipole_pod_${i + 1}`, podGeo, matFrame);
            pod.position.set(cx * rRelay, sy * rRelay, relayZ - 0.02 * S);
            dishOffset.add(pod);
            const podTip = makeMesh(`comm_dipole_tip_${i + 1}`, tipGeo, matGlow, false);
            podTip.position.set(cx * rRelay, sy * rRelay, relayZ + 0.135 * S);
            dishOffset.add(podTip);
        }
        podGeo.dispose();
        tipGeo.dispose();
    }

    // ---- 4. Hardware Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.portOffsetX - 0.08 * S, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portOffsetX + 0.08 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', dishOffset, [0, 0, L.focalZ + 0.17 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(staticBaseGroup, { name: 'col_pedestal_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([deckMesh, cwBox], { name: 'col_turret_yoke', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider([dishHub, dishMesh, feedHorn], { name: 'col_comm_dish', type: 'box', parentNode: dishOffset, layer: 'mechanism' });
    if (telemetryGroup) {
        addAutoCollider(telemetryGroup, { name: 'col_telemetry_station', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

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