// Asset: scifi_energy_conduit | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Counter-rotating magnetic containment rings, helical plasma core, flanged pipe ports & telemetry console.

export const meta = {
    id: 'scifi_energy_conduit',
    name: 'Sci-Fi Energy Conduit',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['scifi', 'energy', 'conduit', 'plasma', 'reactor', 'space', 'machinery', 'power'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'reactor_gunmetal', 'xeno_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        conduitHeight: { type: 'number', group: 'proportion', default: 2.35, min: 1.85, max: 2.95, step: 0.1 },
        ringCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasSideCapacitors: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Plasma Conduit',
            values: { colorway: 'orbital_white', accentColor: '', conduitHeight: 2.35, ringCount: 3, hasSideCapacitors: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Relay Node',
            values: { colorway: 'reactor_gunmetal', accentColor: '', conduitHeight: 1.85, ringCount: 2, hasSideCapacitors: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 4-Ring Reactor Tower',
            values: { colorway: 'xeno_obsidian', accentColor: '', conduitHeight: 2.95, ringCount: 4, hasSideCapacitors: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Overdrive Conduit',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', conduitHeight: 2.45, ringCount: 3, hasSideCapacitors: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Amber Industrial Column',
            values: { colorway: 'reactor_gunmetal', accentColor: '#FF9E2C', conduitHeight: 2.15, ringCount: 4, hasSideCapacitors: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['scifi_plasma_generator', 'scifi_power_junction_box', 'scifi_cryo_coolant_tank', 'scifi_diagnostic_terminal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'reactor_gunmetal', 'xeno_obsidian'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const conduitHeight = clamp(options.conduitHeight, 1.85, 2.95, 2.35);
    const ringCount = clampInt(options.ringCount, 2, 4, 3);
    const hasSideCapacitors = options.hasSideCapacitors !== undefined ? Boolean(options.hasSideCapacitors) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, conduitHeight, ringCount, hasSideCapacitors, nightMode, scale: S });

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
        orbital_white: { armor: '#DCE4EE', frame: '#3A4352', metal: '#B8C6D6', coil: '#D49A4A', rubber: '#232832', glow: '#00E5FF' },
        reactor_gunmetal: { armor: '#4E5868', frame: '#2B313C', metal: '#C4D0DC', coil: '#E08E36', rubber: '#1D2129', glow: '#FF9E2C' },
        xeno_obsidian: { armor: '#2E3342', frame: '#1C202B', metal: '#9AA8BC', coil: '#C6843E', rubber: '#171A22', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = conduitHeight * S;
    const plinthH = 0.14 * S;
    const baseH = 0.44 * S;
    const lowerManifoldH = 0.20 * S;
    const crownH = 0.34 * S;
    const chamberBotY = plinthH + baseH + lowerManifoldH;
    const chamberTopY = totalH - crownH;
    const chamberH = Math.max(0.62 * S, chamberTopY - chamberBotY);
    const chamberCenterY = chamberBotY + chamberH * 0.5;
    const rGlass = 0.25 * S;
    const rCore = 0.11 * S;
    const rRingInner = rGlass + 0.032 * S;
    const rRingOuter = rRingInner + 0.088 * S;
    const rPylonOrbit = rRingOuter + 0.082 * S;

    const L = strictLayout({
        S,
        totalH,
        plinthH,
        plinthW: 1.24 * S,
        plinthD: 1.12 * S,
        baseH,
        baseW: 0.96 * S,
        baseD: 0.88 * S,
        lowerManifoldH,
        crownH,
        chamberBotY,
        chamberTopY,
        chamberH,
        chamberCenterY,
        rGlass,
        rCore,
        rRingInner,
        rRingOuter,
        rPylonOrbit,
        upperRingY: chamberTopY - 0.11 * S,
        portY: plinthH + baseH * 0.54,
        portTipX: 0.68 * S,
        rPortOuter: 0.145 * S,
        rCap: 0.115 * S,
        capH: 0.56 * S,
        rGauge: 0.095 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matRubber = makeMat('mat_conduit_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matArmor = makeMat('mat_conduit_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.24, hdrMetalness: 0.46, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_conduit_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.78, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_conduit_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matCoil = makeMat('mat_conduit_coil', 'metal_hardware', {
        color: pal.coil, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_conduit_glass', 'glass_clear', {
        color: '#A6EBFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide,
        transparentLayer: 'outer', renderOrder: 6
    });
    const matCore = makeMat('mat_conduit_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.7, pulseAmpRange: [0.85, 1.15] });

    const matScreen = makeCanvasDecal('mat_conduit_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1622';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3A4B63';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#182436';
        ctx2d.fillRect(24, 24, w - 48, 72);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 38px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('CONDUIT-07', 38, 72, w - 160);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('ONLINE', w - 38, 70, 130);
        ctx2d.strokeStyle = '#24344C';
        ctx2d.lineWidth = 3;
        for (let gy = 136; gy <= 320; gy += 46) {
            ctx2d.beginPath(); ctx2d.moveTo(28, gy); ctx2d.lineTo(w - 28, gy); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        for (let i = 0; i <= 32; i++) {
            const px = 32 + (i / 32) * (w - 64);
            const py = 230 + Math.sin(i * 0.55) * 56 + Math.cos(i * 1.1) * 20;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE6F2';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('98.4 MW', 36, 405, 220);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('FLUX 4.2T', w - 36, 405, 210);
        for (let b = 0; b < 8; b++) {
            ctx2d.fillStyle = b < 6 ? glowHex : '#28364A';
            ctx2d.fillRect(36 + b * 55, 434, 42, 34);
        }
    }, {
        width: 512, height: 512, transparent: false, roughness: 0.16, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matHazard = makeCanvasDecal('mat_conduit_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#EAB308';
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 32, 0);
            ctx2d.lineTo(i - 40, h); ctx2d.lineTo(i - 72, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#161A22';
        ctx2d.fillRect(36, 48, w - 72, h - 96);
        ctx2d.strokeStyle = '#EAB308';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(36, 48, w - 72, h - 96);
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.5 + 16, w - 108);
    }, { width: 512, height: 192, transparent: false, roughness: 0.45, metalness: 0.08 });

    const matGauge = makeCanvasDecal('mat_conduit_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#141A24';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#B8C6D6';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
        for (let t = 0; t <= 8; t++) {
            const ang = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = t >= 6 ? '#FF3B6B' : '#DCE4EE';
            ctx2d.lineWidth = t % 2 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * w * 0.28, cy + Math.sin(ang) * w * 0.28);
            ctx2d.lineTo(cx + Math.cos(ang) * w * 0.38, cy + Math.sin(ang) * w * 0.38);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + w * 0.24, cy - h * 0.16); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EE';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.1,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_conduit_armor) matByName.mat_conduit_armor.color.set(p.armor);
        if (matByName.mat_conduit_frame) matByName.mat_conduit_frame.color.set(p.frame);
        if (matByName.mat_conduit_metal) matByName.mat_conduit_metal.color.set(p.metal);
        if (matByName.mat_conduit_coil) matByName.mat_conduit_coil.color.set(p.coil);
        if (matByName.mat_conduit_rubber) matByName.mat_conduit_rubber.color.set(p.rubber);
        if (matByName.mat_conduit_core) {
            matByName.mat_conduit_core.color.set(g);
            setDayEmissive(matByName.mat_conduit_core, g, 0.65);
            setNightEmissive(matByName.mat_conduit_core, g, 1.85);
        }
        if (matByName.mat_conduit_screen) {
            setDayEmissive(matByName.mat_conduit_screen, g, 0.35);
            setNightEmissive(matByName.mat_conduit_screen, g, 1.35);
        }
        if (matByName.mat_conduit_gauge) {
            setDayEmissive(matByName.mat_conduit_gauge, g, 0.25);
            setNightEmissive(matByName.mat_conduit_gauge, g, 1.15);
        }
    });

    const segMed = lodSeg(18, 12);
    const segRing = lodSeg(24, 14);

    // 1. Heavy Isolation Plinth & Corner Stabilizer Feet
    const plinth = markNamedPart(makeMesh(
        'conduit_rubber_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, L.smoothness, 0.94),
        matRubber
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const baseHousing = markNamedPart(makeMesh(
        'conduit_base_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.042 * S, 2, L.smoothness, 0.90)),
        matArmor
    ));
    baseHousing.position.set(0, L.plinthH + L.baseH * 0.5 - 0.01 * S, 0);
    animGroup.add(baseHousing);

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.16 * S, 0.20 * S, 0.022 * S, 2, 2.5, 0.82));
    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.024 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`conduit_corner_foot_${tag}`, footGeo, matFrame);
            foot.position.set(sx * (L.plinthW * 0.42), L.plinthH + 0.055 * S, sz * (L.plinthD * 0.40));
            animGroup.add(foot);
            const bolt = makeMesh(`conduit_anchor_bolt_${tag}`, boltGeo, matMetal);
            bolt.position.set(sx * (L.plinthW * 0.42), L.plinthH + 0.13 * S, sz * (L.plinthD * 0.40));
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    // 2. Front Telemetry Console & Rear Radiator / Hazard Stencil
    const consoleFrame = markNamedPart(makeMesh(
        'conduit_front_console',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.42 * S, 0.28 * S, 0.10 * S, 0.036 * S, 0.028 * S, 0.012 * S, { face: '+z' })),
        matFrame
    ));
    consoleFrame.position.set(0, L.plinthH + L.baseH * 0.52, L.baseD * 0.46);
    animGroup.add(consoleFrame);
    mountSurfaceDecal('conduit_telemetry_screen', consoleFrame, matScreen, [0.33 * S, 0.20 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.026 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const louverGeo = makeRoundedBox(0.56 * S, 0.032 * S, 0.068 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`conduit_rear_louver_${i + 1}`, louverGeo, matFrame);
        fin.position.set(0, L.plinthH + 0.11 * S + i * 0.072 * S, -L.baseD * 0.48);
        animGroup.add(fin);
    }
    louverGeo.dispose();

    const hazardPlate = makeMesh(
        'conduit_rear_hazard_plate',
        makeRoundedBox(0.44 * S, 0.14 * S, 0.024 * S, 0.006 * S, 1, 2.5),
        matFrame
    );
    hazardPlate.position.set(0, L.plinthH + L.baseH * 0.84, -L.baseD * 0.465);
    animGroup.add(hazardPlate);
    mountSurfaceDecal('conduit_hazard_stencil', hazardPlate, matHazard, [0.40 * S, 0.12 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Flanged Left/Right Power Pipe Ports (Sockets port_a, port_b)
    const portGeo = makeLatheProfile([
        [0, 0],
        [L.rPortOuter * 0.72, 0],
        [L.rPortOuter * 0.72, 0.14 * S],
        [L.rPortOuter, 0.14 * S],
        [L.rPortOuter, 0.19 * S],
        [L.rPortOuter * 0.76, 0.19 * S],
        [L.rPortOuter * 0.76, 0.22 * S],
        [0, 0.22 * S]
    ], segMed);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`conduit_pipe_port_${sgn > 0 ? 'l' : 'r'}`, portGeo, matFrame));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.baseW * 0.47), L.portY, 0);
        animGroup.add(port);
        const portRing = makeMesh(
            `conduit_port_collar_${sgn > 0 ? 'l' : 'r'}`,
            makeLatheProfile([
                [0, -0.02 * S], [L.rPortOuter * 1.06, -0.02 * S],
                [L.rPortOuter * 1.06, 0.02 * S], [0, 0.02 * S]
            ], segMed),
            matMetal
        );
        portRing.rotation.z = -sgn * Math.PI * 0.5;
        portRing.position.set(sgn * (L.baseW * 0.47 + 0.165 * S), L.portY, 0);
        animGroup.add(portRing);
    }
    portGeo.dispose();

    // 4. Lower & Upper Emitter Manifolds + Induction Coils
    const lowerManifoldGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.42 * S, 0],
        [0.42 * S, 0.06 * S],
        [0.37 * S, 0.11 * S],
        [0.37 * S, 0.17 * S],
        [0.31 * S, 0.21 * S],
        [0, 0.21 * S]
    ], segRing));
    const lowerManifold = markNamedPart(makeMesh('conduit_lower_manifold', lowerManifoldGeo, matFrame));
    lowerManifold.position.set(0, L.plinthH + L.baseH - 0.02 * S, 0);
    animGroup.add(lowerManifold);
    lowerManifoldGeo.dispose();

    const coilGeo = makeLatheProfile([
        [0, 0], [0.33 * S, 0], [0.35 * S, 0.025 * S], [0.33 * S, 0.05 * S], [0, 0.05 * S]
    ], segRing);
    const lowerCoil = makeMesh('conduit_lower_coil', coilGeo, matCoil);
    lowerCoil.position.set(0, L.chamberBotY - 0.03 * S, 0);
    const upperCoil = makeMesh('conduit_upper_coil', coilGeo, matCoil);
    upperCoil.position.set(0, L.chamberTopY - 0.02 * S, 0);
    animGroup.add(lowerCoil, upperCoil);
    coilGeo.dispose();

    // 5. Armored Glass Plasma Chamber (Outer Transparent Shell)
    const glassGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rGlass, -0.02 * S],
        [L.rGlass, L.chamberH + 0.02 * S],
        [0, L.chamberH + 0.02 * S]
    ], segRing);
    const glassChamber = markNamedPart(makeMesh('conduit_glass_chamber', glassGeo, matGlass, false));
    glassChamber.position.set(0, L.chamberBotY, 0);
    animGroup.add(glassChamber);
    glassGeo.dispose();

    // 6. Standard Energy Core Pivot (`core_pivot`) — Articulated Plasma Column + Twin Helices
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chamberCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const halfCh = L.chamberH * 0.48;
    const coreProfile = [
        [0, -halfCh],
        [L.rCore * 1.15, -halfCh],
        [L.rCore * 0.72, -halfCh * 0.55],
        [L.rCore * 1.28, 0],
        [L.rCore * 0.72, halfCh * 0.55],
        [L.rCore * 1.15, halfCh],
        [0, halfCh]
    ];
    const coreGeo = makeLatheProfile(coreProfile, segMed);
    corePivot.add(markNamedPart(makeMesh('conduit_plasma_core', coreGeo, matCore, false)));
    coreGeo.dispose();

    for (const [idx, startDeg] of [0, 180].entries()) {
        const helixGeo = wrapRibbonOnSurface(
            () => L.rCore * 1.48,
            -halfCh * 0.90,
            halfCh * 0.90,
            { turns: 1.5, samples: 28, thickness: 0.018 * S, width: 0.032 * S, embed: 0, startDeg, profile: 'strap' }
        );
        corePivot.add(makeMesh(`conduit_plasma_helix_${idx + 1}`, helixGeo, matCore, false));
        helixGeo.dispose();
    }

    // 7. Primary Rotary Containment Rings (`rotor_pivot`) — Centered at Local [0,0,0], Zero Sweep Clip
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.chamberCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const ringOuterPts = [];
    const ringInnerPts = [];
    const nSeg = 16;
    for (let i = 0; i < nSeg; i++) {
        const a = (i / nSeg) * Math.PI * 2;
        const rBump = (i % 4 === 0) ? L.rRingOuter * 1.04 : L.rRingOuter;
        ringOuterPts.push([Math.cos(a) * rBump, Math.sin(a) * rBump]);
        ringInnerPts.push([Math.cos(a) * L.rRingInner, Math.sin(a) * L.rRingInner]);
    }
    const ringGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ringOuterPts, 0.068 * S, 0.012 * S, {
        axis: 'y', bevelSegments: 2, holes: [ringInnerPts]
    }));
    const shoeGeo = makeRoundedBox(0.056 * S, 0.082 * S, 0.072 * S, 0.012 * S, 1, 2.5);
    const tipGeo = makeRoundedBox(0.028 * S, 0.044 * S, 0.022 * S, 0.006 * S, 1, 2.4);

    const ringSpan = L.chamberH * 0.62;
    for (let r = 0; r < ringCount; r++) {
        const t = ringCount === 1 ? 0.5 : r / (ringCount - 1);
        const ry = (t - 0.5) * ringSpan;
        const ringMesh = markNamedPart(makeMesh(`conduit_containment_ring_${r + 1}`, ringGeo, matMetal));
        ringMesh.position.set(0, ry, 0);
        rotorPivot.add(ringMesh);
        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2 + r * (Math.PI / 4);
            const rx = Math.cos(ang) * (L.rRingOuter - 0.018 * S);
            const rz = Math.sin(ang) * (L.rRingOuter - 0.018 * S);
            const shoe = makeMesh(`conduit_ring_shoe_${r + 1}_${k + 1}`, shoeGeo, matFrame);
            shoe.position.set(rx, ry, rz);
            shoe.rotation.y = -ang + Math.PI * 0.5;
            rotorPivot.add(shoe);
            if (k % 2 === 0) {
                const tip = makeMesh(`conduit_ring_led_${r + 1}_${k + 1}`, tipGeo, matCore, false);
                tip.position.set(Math.cos(ang) * (L.rRingOuter + 0.016 * S), ry, Math.sin(ang) * (L.rRingOuter + 0.016 * S));
                tip.rotation.y = -ang + Math.PI * 0.5;
                rotorPivot.add(tip);
            }
        }
    }
    ringGeo.dispose();
    shoeGeo.dispose();
    tipGeo.dispose();

    // 8. Counter-Rotating Upper Magnetic Flux Ring (`ring_outer_pivot`)
    const upperRingPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.upperRingY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fluxRingPts = [];
    const fluxHolePts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        fluxRingPts.push([Math.cos(a) * (L.rRingOuter * 0.94), Math.sin(a) * (L.rRingOuter * 0.94)]);
        fluxHolePts.push([Math.cos(a) * (L.rRingInner * 0.96), Math.sin(a) * (L.rRingInner * 0.96)]);
    }
    const fluxRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fluxRingPts, 0.052 * S, 0.010 * S, {
        axis: 'y', bevelSegments: 2, holes: [fluxHolePts]
    }));
    upperRingPivot.add(markNamedPart(makeMesh('conduit_upper_flux_ring', fluxRingGeo, matCoil)));
    fluxRingGeo.dispose();

    // 9. Upper Collector Crown, Top Heat-Sink Fins & Apex Beacon (Top-Down Polish)
    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.36 * S, 0],
        [0.42 * S, 0.07 * S],
        [0.40 * S, 0.16 * S],
        [0.30 * S, 0.24 * S],
        [0.18 * S, 0.30 * S],
        [0, 0.30 * S]
    ], segRing));
    const crownCap = markNamedPart(makeMesh('conduit_crown_cap', crownGeo, matArmor));
    crownCap.position.set(0, L.chamberTopY - 0.01 * S, 0);
    animGroup.add(crownCap);
    crownGeo.dispose();

    const crownFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.16 * S, 0.24 * S, 0.012 * S, 1, 2.5));
    for (let f = 0; f < 4; f++) {
        const ang = (f / 4) * Math.PI * 2 + Math.PI * 0.25;
        const fin = makeMesh(`conduit_crown_fin_${f + 1}`, crownFinGeo, matFrame);
        fin.position.set(Math.sin(ang) * 0.26 * S, L.chamberTopY + 0.19 * S, Math.cos(ang) * 0.26 * S);
        fin.rotation.y = ang;
        animGroup.add(fin);
    }
    crownFinGeo.dispose();

    const apexBeaconGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.115 * S, 0.045 * S], [0.075 * S, 0.095 * S], [0, 0.11 * S]
    ], segMed);
    const apexBeacon = markNamedPart(makeMesh('conduit_apex_beacon', apexBeaconGeo, matCore, false));
    apexBeacon.position.set(0, L.chamberTopY + 0.27 * S, 0);
    animGroup.add(apexBeacon);
    apexBeaconGeo.dispose();

    // 10. Three External Armored Structural Pylons (Strictly Outside 360° Rotor Sweep)
    const pylonAngles = [Math.PI, Math.PI / 3, -Math.PI / 3];
    const pylonSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.chamberH + 0.18 * S, 0.125 * S, 0.020 * S, 2, L.smoothness));
    const pylonCapGeo = makeRoundedBox(0.135 * S, 0.10 * S, 0.155 * S, 0.016 * S, 1, 2.5);
    for (const [idx, ang] of pylonAngles.entries()) {
        const px = Math.sin(ang) * L.rPylonOrbit;
        const pz = Math.cos(ang) * L.rPylonOrbit;
        const pylon = markNamedPart(makeMesh(`conduit_pylon_${idx + 1}`, pylonSpineGeo, matArmor));
        pylon.position.set(px, L.chamberCenterY, pz);
        pylon.rotation.y = ang;
        animGroup.add(pylon);

        const botAnchor = [Math.sin(ang) * 0.34 * S, L.chamberBotY - 0.08 * S, Math.cos(ang) * 0.34 * S];
        const botOuter = [px, L.chamberBotY - 0.04 * S, pz];
        makeStrutBetween(`conduit_pylon_bot_bridge_${idx + 1}`, botAnchor, botOuter, [0.052 * S, 0.046 * S], matFrame, { embed: 0.025 * S, parent: animGroup });

        const topAnchor = [Math.sin(ang) * 0.34 * S, L.chamberTopY + 0.09 * S, Math.cos(ang) * 0.34 * S];
        const topOuter = [px, L.chamberTopY + 0.05 * S, pz];
        makeStrutBetween(`conduit_pylon_top_bridge_${idx + 1}`, topAnchor, topOuter, [0.052 * S, 0.046 * S], matFrame, { embed: 0.025 * S, parent: animGroup });

        const midClamp = makeMesh(`conduit_pylon_clamp_${idx + 1}`, pylonCapGeo, matFrame);
        midClamp.position.set(px, L.chamberCenterY, pz);
        midClamp.rotation.y = ang;
        animGroup.add(midClamp);
    }
    pylonSpineGeo.dispose();
    pylonCapGeo.dispose();

    // 11. Optional Asymmetric Side Capacitor Bank (+X) & Pressure Gauge Manifold (-X)
    if (hasSideCapacitors) {
        const capX = L.baseW * 0.5 + L.rCap + 0.055 * S;
        const capBase = markNamedPart(makeMesh(
            'conduit_capacitor_plinth',
            makeRoundedBox(0.28 * S, L.plinthH * 0.92, 0.54 * S, 0.024 * S, 2, 2.5),
            matRubber
        ));
        capBase.position.set(capX, L.plinthH * 0.46, -0.02 * S);
        animGroup.add(capBase);

        const capCellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rCap, 0],
            [L.rCap, L.capH * 0.84],
            [L.rCap * 0.84, L.capH * 0.94],
            [L.rCap * 0.56, L.capH],
            [0, L.capH]
        ], segMed));
        const capCoilGeo = makeLatheProfile([
            [0, 0], [L.rCap * 1.07, 0], [L.rCap * 1.07, 0.045 * S], [0, 0.045 * S]
        ], segMed);
        for (const [ci, cz] of [-0.14 * S, 0.10 * S].entries()) {
            const cell = markNamedPart(makeMesh(`conduit_capacitor_cell_${ci + 1}`, capCellGeo, matArmor));
            cell.position.set(capX, L.plinthH * 0.88, cz);
            animGroup.add(cell);

            const coilBand = makeMesh(`conduit_capacitor_coil_${ci + 1}`, capCoilGeo, matCoil);
            coilBand.position.set(capX, L.plinthH + L.capH * 0.56, cz);
            animGroup.add(coilBand);

            makeStrutBetween(
                `conduit_capacitor_bus_${ci + 1}`,
                [L.baseW * 0.44, L.plinthH + L.capH * 0.72, cz],
                [capX, L.plinthH + L.capH * 0.86, cz],
                0.026 * S,
                matMetal,
                { embed: 0.02 * S, parent: animGroup }
            );
        }
        capCellGeo.dispose();
        capCoilGeo.dispose();

        // Asymmetric Pressure Gauge Pod on -X Side
        const gaugeHousing = markNamedPart(makeMesh(
            'conduit_gauge_pod',
            makeLatheProfile([
                [0, -0.04 * S], [L.rGauge * 1.12, -0.04 * S],
                [L.rGauge * 1.12, 0.04 * S], [L.rGauge * 0.96, 0.055 * S], [0, 0.055 * S]
            ], segMed),
            matFrame
        ));
        gaugeHousing.rotation.x = Math.PI * 0.5;
        gaugeHousing.position.set(-L.baseW * 0.56, L.plinthH + L.baseH * 0.88, 0.24 * S);
        animGroup.add(gaugeHousing);
        makeStrutBetween(
            'conduit_gauge_stem',
            [-L.baseW * 0.46, L.plinthH + L.baseH * 0.82, 0.16 * S],
            [-L.baseW * 0.56, L.plinthH + L.baseH * 0.88, 0.24 * S],
            0.026 * S,
            matMetal,
            { embed: 0.02 * S, parent: animGroup }
        );
        mountSurfaceDecal('conduit_pressure_dial', gaugeHousing, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 12. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portTipX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portTipX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider([plinth, baseHousing], { name: 'col_conduit_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([lowerManifold, glassChamber, crownCap], { name: 'col_conduit_column', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });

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