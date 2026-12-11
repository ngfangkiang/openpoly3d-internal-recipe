// Asset: nexus_energy_conduit | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Counter-rotating containment rings (radial_y AO), glowing plasma core, dual pipe ports, cryo-cooling array

export const meta = {
    id: 'nexus_energy_conduit',
    name: 'Nexus Energy Conduit',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_conduit'],
    sceneTags: ['conduit', 'energy', 'nexus', 'reactor', 'scifi', 'space', 'machinery', 'pylon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nexus_titanium', options: ['nexus_titanium', 'obsidian_gold', 'orbital_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringCount: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        hasCoolingArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Nexus Titanium Array',
            values: { colorway: 'nexus_titanium', accentColor: '', ringCount: 2, hasCoolingArray: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Relay Pylon',
            values: { colorway: 'obsidian_gold', accentColor: '', ringCount: 1, hasCoolingArray: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Overdrive 3-Ring Core',
            values: { colorway: 'orbital_teal', accentColor: '', ringCount: 3, hasCoolingArray: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Plasma Surge',
            values: { colorway: 'nexus_titanium', accentColor: '#00E5FF', ringCount: 2, hasCoolingArray: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Stripped Obsidian Core',
            values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', ringCount: 3, hasCoolingArray: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['plasma_capacitor_bank', 'orbital_relay_pylon', 'cryo_coolant_manifold', 'quantum_power_cell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nexus_titanium', 'obsidian_gold', 'orbital_teal'], 'nexus_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringCount = clampInt(options.ringCount, 1, 3, 2);
    const hasCoolingArray = options.hasCoolingArray !== undefined ? Boolean(options.hasCoolingArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, ringCount, hasCoolingArray, nightMode, scale: S });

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
        nexus_titanium: { hull: '#C6D0DC', frame: '#3A424E', rotor: '#D4A24C', base: '#282E38', glow: '#00E5FF' },
        obsidian_gold: { hull: '#383E4A', frame: '#232830', rotor: '#E0AE52', base: '#1E222A', glow: '#FF9E2C' },
        orbital_teal: { hull: '#3B6F7A', frame: '#2B3A42', rotor: '#DCE4EC', base: '#222A30', glow: '#38F2B0' }
    };
    const pal = PALETTES[colorway] || PALETTES.nexus_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        ringCount,
        hasCoolingArray: hasCoolingArray ? 1 : 0,
        baseW: 1.44 * S,
        baseH: 0.16 * S,
        baseD: 1.28 * S,
        collarH: 0.10 * S,
        manifoldW: 0.96 * S,
        manifoldH: 0.44 * S,
        manifoldD: 0.86 * S,
        manifoldY: 0.46 * S,
        chamberBotY: 0.68 * S,
        chamberTopY: 1.72 * S,
        coreCenterY: 1.20 * S,
        crownY: 1.84 * S,
        rGlass: 0.21 * S,
        rCore: 0.115 * S,
        rRingOuter: 0.40 * S,
        rRingInner: 0.305 * S,
        rRingTop: 0.34 * S,
        pillarRadius: 0.56 * S,
        portX: 0.72 * S,
        portY: 0.48 * S,
        rPort: 0.145 * S,
        rGauge: 0.088 * S
    });

    const matBase = makeMat('mat_conduit_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_conduit_rubber', 'secondary_trim', {
        color: '#252932',
        roughness: 0.82,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matHull = makeMat('mat_conduit_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.42,
        metalness: 0.46,
        hdrMetalness: 0.80,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_conduit_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.38,
        metalness: 0.52,
        hdrMetalness: 0.86,
        microKind: 'metal'
    });
    const matHardware = makeMat('mat_conduit_hardware', 'metal_hardware', {
        color: pal.rotor,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_conduit_rotor', 'metal_hardware', {
        color: pal.rotor,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matRotorDark = makeMat('mat_conduit_rotor_dark', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.36,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_conduit_glass', 'glass_clear', {
        color: '#A8E4F8',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_conduit_core_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_conduit_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1722';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2A3C52';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('NEXUS-09', 26, 56, w - 52);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        for (let i = 0; i <= 16; i++) {
            const px = 26 + (i / 16) * (w - 52);
            const py = h * 0.52 + Math.sin(i * 0.85) * 34;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        for (let b = 0; b < 6; b++) {
            ctx2d.fillStyle = b < 5 ? glowHex : '#2D3A48';
            ctx2d.fillRect(26 + b * 42, h - 56, 30, 26);
        }
    }, {
        width: 320,
        height: 220,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_conduit_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t < 8; t++) {
            const ang = (-0.75 + (t / 7) * 1.5) * Math.PI;
            ctx2d.strokeStyle = t >= 6 ? '#FF4D5A' : '#B8C4D0';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.28, h * 0.5 + Math.sin(ang) * h * 0.28);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.37, h * 0.5 + Math.sin(ang) * h * 0.37);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.26);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 12, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nexus_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_conduit_hull) matByName.mat_conduit_hull.color.set(p.hull);
        if (matByName.mat_conduit_frame) matByName.mat_conduit_frame.color.set(p.frame);
        if (matByName.mat_conduit_hardware) matByName.mat_conduit_hardware.color.set(p.rotor);
        if (matByName.mat_conduit_rotor) matByName.mat_conduit_rotor.color.set(p.rotor);
        if (matByName.mat_conduit_rotor_dark) matByName.mat_conduit_rotor_dark.color.set(p.frame);
        if (matByName.mat_conduit_base) matByName.mat_conduit_base.color.set(p.base);
        if (matByName.mat_conduit_core_glow) {
            matByName.mat_conduit_core_glow.color.set(g);
            setDayEmissive(matByName.mat_conduit_core_glow, g, 0.38);
            setNightEmissive(matByName.mat_conduit_core_glow, g, 1.65);
        }
        if (matByName.mat_conduit_screen) {
            setDayEmissive(matByName.mat_conduit_screen, g, 0.28);
            setNightEmissive(matByName.mat_conduit_screen, g, 1.25);
        }
        if (matByName.mat_conduit_gauge) {
            setDayEmissive(matByName.mat_conduit_gauge, g, 0.22);
            setNightEmissive(matByName.mat_conduit_gauge, g, 1.15);
        }
    });

    // ---- 1. Foundation Plinth & Stepped Anchor Collar ----
    const basePlinth = markNamedPart(makeMesh(
        'conduit_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.036 * S, 2, 2.45)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const steppedCollar = markNamedPart(makeMesh(
        'conduit_base_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.16 * S, L.collarH, L.baseD - 0.16 * S, 0.028 * S, 2, 2.5)),
        matFrame
    ));
    steppedCollar.position.set(0, L.baseH + L.collarH * 0.5 - 0.012 * S, 0);
    animGroup.add(steppedCollar);

    const clampGeo = makeRoundedBox(0.18 * S, 0.11 * S, 0.18 * S, 0.02 * S, 1, 2.4);
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.028 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const clampMesh = makeMesh(`conduit_corner_clamp_${tag}`, clampGeo, matRubber);
            clampMesh.position.set(sx * (L.baseW * 0.44), L.baseH * 0.5 + 0.01 * S, sz * (L.baseD * 0.43));
            animGroup.add(clampMesh);

            const bolt = makeMesh(`conduit_anchor_bolt_${tag}`, boltGeo, matHardware);
            bolt.position.set(sx * (L.baseW * 0.44), L.baseH + 0.008 * S, sz * (L.baseD * 0.43));
            animGroup.add(bolt);
        }
    }
    clampGeo.dispose();
    boltGeo.dispose();

    // ---- 2. Lower Transformer Manifold, Front Console & Rear Service Hatch ----
    const manifold = markNamedPart(makeMesh(
        'conduit_lower_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(L.manifoldW, L.manifoldH, L.manifoldD, 0.045 * S, 2, 2.5, 0.94)),
        matHull
    ));
    manifold.position.set(0, L.manifoldY, 0);
    animGroup.add(manifold);

    const consoleHousing = markNamedPart(makeMesh(
        'conduit_front_console',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.46 * S, 0.30 * S, 0.14 * S, 0.035 * S, 0.032 * S, 0.012 * S, { upAxis: '+z' })),
        matFrame
    ));
    consoleHousing.position.set(-0.08 * S, L.manifoldY + 0.02 * S, L.manifoldD * 0.5 + 0.035 * S);
    animGroup.add(consoleHousing);

    mountSurfaceDecal('conduit_telemetry_screen', consoleHousing, matScreen, [0.34 * S, 0.20 * S], {
        face: '+z',
        shape: 'rect',
        insideRecess: true,
        recessDepth: 0.032 * S,
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const gaugePodGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.18, 0], [L.rGauge * 1.18, 0.055 * S],
        [L.rGauge * 1.06, 0.072 * S], [L.rGauge * 0.96, 0.072 * S], [0, 0.072 * S]
    ], lodSeg(16, 12));
    gaugePodGeo.rotateX(Math.PI * 0.5);
    const gaugePod = markNamedPart(makeMesh('conduit_flux_gauge_pod', gaugePodGeo, matHardware));
    gaugePod.position.set(0.28 * S, L.manifoldY + 0.03 * S, L.manifoldD * 0.5 - 0.01 * S);
    animGroup.add(gaugePod);
    gaugePodGeo.dispose();

    const gaugeDia = L.rGauge * 1.92 * 0.88;
    mountSurfaceDecal('conduit_flux_gauge_dial', gaugePod, matGauge, [gaugeDia, gaugeDia], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const rearHatch = makeMesh(
        'conduit_rear_hatch',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.56 * S, 0.32 * S, 0.09 * S, 0.04 * S, 0.028 * S, 0.012 * S, { upAxis: '-z' })),
        matFrame
    );
    rearHatch.position.set(0, L.manifoldY + 0.01 * S, -L.manifoldD * 0.5 - 0.02 * S);
    animGroup.add(rearHatch);

    // Asymmetric side power relay box (-X flank)
    const relayBox = markNamedPart(makeMesh(
        'conduit_side_relay_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, 0.28 * S, 0.02 * S, 2, 2.5)),
        matFrame
    ));
    relayBox.position.set(-L.manifoldW * 0.5 - 0.045 * S, L.manifoldY + 0.04 * S, 0.20 * S);
    animGroup.add(relayBox);

    // ---- 3. Dual Pipe Ports & Armored Power Cables ----
    const flangeGeo = makeLatheProfile([
        [0, 0], [L.rPort * 1.24, 0], [L.rPort * 1.24, 0.042 * S],
        [L.rPort * 0.96, 0.042 * S], [L.rPort * 0.96, 0.16 * S],
        [L.rPort * 1.10, 0.16 * S], [L.rPort * 1.10, 0.21 * S],
        [L.rPort * 0.72, 0.21 * S], [0, 0.21 * S]
    ], lodSeg(16, 12));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const portMesh = markNamedPart(makeMesh(`conduit_pipe_port_${tag}`, flangeGeo, matFrame));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.manifoldW * 0.5 - 0.02 * S), L.portY, 0);
        animGroup.add(portMesh);

        const trimRingGeo = new THREE.TorusGeometry(L.rPort * 1.04, 0.018 * S, 8, lodSeg(16, 12));
        trimRingGeo.rotateY(Math.PI * 0.5);
        const trimRing = makeMesh(`conduit_port_ring_${tag}`, trimRingGeo, matHardware);
        trimRing.position.set(sgn * (L.manifoldW * 0.5 + 0.16 * S), L.portY, 0);
        animGroup.add(trimRing);
        trimRingGeo.dispose();

        const cablePts = [
            [sgn * (L.manifoldW * 0.44), L.portY + 0.12 * S, -0.18 * S],
            [sgn * (L.manifoldW * 0.54), L.portY + 0.22 * S, -0.22 * S],
            [sgn * (L.manifoldW * 0.48), L.chamberBotY + 0.04 * S, -0.14 * S]
        ];
        const cableGeo = makeTaperedTube(cablePts, [0.032 * S, 0.030 * S, 0.032 * S], 12, 8);
        animGroup.add(makeMesh(`conduit_power_cable_${tag}`, cableGeo, matRubber));
        cableGeo.dispose();
    }
    flangeGeo.dispose();

    // ---- 4. Central Plasma Chamber (Emitter Caps, Borosilicate Tube & Energy Core) ----
    const emitterCapGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.34 * S, 0.045 * S],
        [0.29 * S, 0.075 * S], [0.24 * S, 0.075 * S],
        [0.24 * S, 0.115 * S], [0, 0.115 * S]
    ], lodSeg(20, 14));
    const lowerEmitter = markNamedPart(makeMesh('conduit_lower_emitter', emitterCapGeo, matFrame));
    lowerEmitter.position.set(0, L.chamberBotY - 0.03 * S, 0);
    animGroup.add(lowerEmitter);

    const upperEmitter = markNamedPart(makeMesh('conduit_upper_emitter', emitterCapGeo, matFrame));
    upperEmitter.rotation.x = Math.PI;
    upperEmitter.position.set(0, L.chamberTopY + 0.03 * S, 0);
    animGroup.add(upperEmitter);
    emitterCapGeo.dispose();

    const glassH = L.chamberTopY - L.chamberBotY;
    const glassGeo = makeLatheProfile([
        [L.rGlass, -glassH * 0.5],
        [L.rGlass, glassH * 0.5]
    ], lodSeg(24, 16));
    const glassTube = markNamedPart(makeMesh('conduit_glass_chamber', glassGeo, matGlass, false));
    glassTube.position.set(0, L.coreCenterY, 0);
    animGroup.add(glassTube);
    glassGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.8 }
    }));

    const spindleGeo = makeFaceted(makeLatheProfile([
        [0, -0.34 * S],
        [L.rCore * 0.65, -0.22 * S],
        [L.rCore, 0],
        [L.rCore * 0.65, 0.22 * S],
        [0, 0.34 * S]
    ], 8));
    corePivot.add(markNamedPart(makeMesh('conduit_plasma_core', spindleGeo, matGlow, false)));
    spindleGeo.dispose();

    const helixPts = [];
    for (let i = 0; i <= 18; i++) {
        const t = i / 18;
        const ang = t * Math.PI * 3.0;
        const rH = L.rCore * (0.95 + 0.30 * Math.sin(t * Math.PI));
        helixPts.push([Math.cos(ang) * rH, (-0.30 + t * 0.60) * S, Math.sin(ang) * rH]);
    }
    const helixGeo = makeTaperedTube(helixPts, 0.014 * S, 24, 6);
    corePivot.add(makeMesh('conduit_plasma_helix', helixGeo, matGlow, false));
    helixGeo.dispose();

    // ---- 5. Three Structural Buttress Pillars (Outside 360-deg Rotor Sweep) ----
    const pillarAngles = [0, Math.PI, -Math.PI * 0.5];
    const pillarTags = ['l', 'r', 'rear'];
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 1.18 * S, 0.14 * S, 0.022 * S, 2, 2.5));
    const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 0.22 * S, 0.024 * S, 2, 2.4));

    for (let i = 0; i < 3; i++) {
        const ang = pillarAngles[i];
        const tag = pillarTags[i];
        const px = Math.cos(ang) * L.pillarRadius;
        const pz = Math.sin(ang) * L.pillarRadius;

        const pillar = markNamedPart(makeMesh(`conduit_pillar_${tag}`, colGeo, matHull));
        pillar.position.set(px, L.coreCenterY - 0.02 * S, pz);
        pillar.rotation.y = -ang;
        animGroup.add(pillar);

        const shoe = makeMesh(`conduit_pillar_shoe_${tag}`, footShoeGeo, matFrame);
        shoe.position.set(px * 0.96, L.chamberBotY - 0.08 * S, pz * 0.96);
        shoe.rotation.y = -ang;
        animGroup.add(shoe);

        makeStrutBetween(
            `conduit_lower_brace_${tag}`,
            [px * 0.96, L.manifoldY + 0.14 * S, pz * 0.96],
            [px * 0.55, L.manifoldY + 0.04 * S, pz * 0.55],
            0.036 * S,
            matFrame,
            { embed: 0.02 * S, parent: animGroup }
        );
        makeStrutBetween(
            `conduit_upper_brace_${tag}`,
            [px * 0.96, L.chamberTopY + 0.06 * S, pz * 0.96],
            [px * 0.42, L.crownY - 0.02 * S, pz * 0.42],
            0.036 * S,
            matFrame,
            { embed: 0.02 * S, parent: animGroup }
        );
    }
    colGeo.dispose();
    footShoeGeo.dispose();

    // ---- 6. Spinning Containment Gyro Rings (Strict radial_y AO, Zero Eccentricity) ----
    const outerRingPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerTorusGeo = new THREE.TorusGeometry(L.rRingOuter, 0.036 * S, 10, lodSeg(28, 18));
    outerTorusGeo.rotateX(Math.PI * 0.5);
    outerRingPivot.add(markNamedPart(makeMesh('conduit_ring_outer_band', outerTorusGeo, matRotor)));
    outerTorusGeo.dispose();

    const coilNodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.11 * S, 0.075 * S, 0.016 * S, 1, 2.5));
    const pipGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    for (let c = 0; c < 4; c++) {
        const ang = (c / 4) * Math.PI * 2;
        const cx = Math.cos(ang) * L.rRingOuter;
        const cz = Math.sin(ang) * L.rRingOuter;
        const coil = makeMesh(`conduit_outer_coil_${c + 1}`, coilNodeGeo, matRotorDark);
        coil.position.set(cx, 0, cz);
        coil.rotation.y = -ang;
        outerRingPivot.add(coil);

        const pip = makeMesh(`conduit_outer_pip_${c + 1}`, pipGeo, matGlow, false);
        pip.position.set(Math.cos(ang) * (L.rRingOuter + 0.042 * S), 0, Math.sin(ang) * (L.rRingOuter + 0.042 * S));
        outerRingPivot.add(pip);
    }
    coilNodeGeo.dispose();
    pipGeo.dispose();

    if (ringCount >= 2) {
        const innerRingPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreCenterY - 0.24 * S, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const innerTorusGeo = new THREE.TorusGeometry(L.rRingInner, 0.028 * S, 10, lodSeg(24, 16));
        innerTorusGeo.rotateX(Math.PI * 0.5);
        innerRingPivot.add(markNamedPart(makeMesh('conduit_ring_inner_band', innerTorusGeo, matRotorDark)));
        innerTorusGeo.dispose();

        const inductorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.082 * S, 0.065 * S, 0.014 * S, 1, 2.5));
        for (let k = 0; k < 3; k++) {
            const ang = (k / 3) * Math.PI * 2 + Math.PI / 6;
            const ind = makeMesh(`conduit_inner_inductor_${k + 1}`, inductorGeo, matRotor);
            ind.position.set(Math.cos(ang) * L.rRingInner, 0, Math.sin(ang) * L.rRingInner);
            ind.rotation.y = -ang;
            innerRingPivot.add(ind);
        }
        inductorGeo.dispose();
    }

    if (ringCount >= 3) {
        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.coreCenterY + 0.28 * S, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const cogPts = makeCogPoints(12, L.rRingTop, L.rRingTop * 0.84, 0.44);
        const harmonicGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.055 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }));
        rotorPivot.add(markNamedPart(makeMesh('conduit_harmonic_cog_ring', harmonicGeo, matRotor)));
        harmonicGeo.dispose();

        const coreHubGeo = new THREE.TorusGeometry(L.rRingTop * 0.72, 0.020 * S, 8, lodSeg(20, 14));
        coreHubGeo.rotateX(Math.PI * 0.5);
        rotorPivot.add(makeMesh('conduit_harmonic_inner_rim', coreHubGeo, matRotorDark));
        coreHubGeo.dispose();
    }

    // ---- 7. Upper Crown Collector Cap & Asymmetric Sensor Mast (+X Shoulder) ----
    const crownCapGeo = makeLatheProfile([
        [0, 0], [0.56 * S, 0], [0.58 * S, 0.05 * S],
        [0.48 * S, 0.13 * S], [0.30 * S, 0.17 * S],
        [0.16 * S, 0.24 * S], [0.065 * S, 0.34 * S], [0, 0.36 * S]
    ], lodSeg(20, 14));
    const crownCap = markNamedPart(makeMesh('conduit_crown_cap', crownCapGeo, matHull));
    crownCap.position.set(0, L.chamberTopY + 0.02 * S, 0);
    animGroup.add(crownCap);
    crownCapGeo.dispose();

    const crownRingGeo = new THREE.TorusGeometry(0.32 * S, 0.024 * S, 8, lodSeg(20, 14));
    crownRingGeo.rotateX(Math.PI * 0.5);
    const crownRing = makeMesh('conduit_crown_trim_ring', crownRingGeo, matHardware);
    crownRing.position.set(0, L.chamberTopY + 0.185 * S, 0);
    animGroup.add(crownRing);
    crownRingGeo.dispose();

    const apexOrb = makeMesh('conduit_apex_beacon', new THREE.SphereGeometry(0.058 * S, 10, 8), matGlow, false);
    apexOrb.position.set(0, L.chamberTopY + 0.39 * S, 0);
    animGroup.add(apexOrb);

    // Asymmetric telemetry mast & warning beacon on +X upper shoulder (clear of rotor sweep)
    const mastBase = makeMesh('conduit_antenna_base', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.10 * S, 0.14 * S, 0.018 * S, 1, 2.5)), matFrame);
    mastBase.position.set(0.56 * S, L.chamberTopY + 0.06 * S, 0.04 * S);
    animGroup.add(mastBase);

    const mastRodGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.014 * S, 0.36 * S], [0, 0.36 * S]], 8);
    const mastRod = makeMesh('conduit_antenna_mast', mastRodGeo, matHardware);
    mastRod.position.set(0.56 * S, L.chamberTopY + 0.10 * S, 0.04 * S);
    animGroup.add(mastRod);
    mastRodGeo.dispose();

    const mastBeacon = makeMesh('conduit_mast_beacon', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
    mastBeacon.position.set(0.56 * S, L.chamberTopY + 0.48 * S, 0.04 * S);
    animGroup.add(mastBeacon);

    // ---- 8. Conditional Cryo-Cooling Radiator Array (Structure Knob) ----
    if (hasCoolingArray) {
        const radiatorSpine = markNamedPart(makeMesh(
            'conduit_cryo_radiator_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.88 * S, 0.16 * S, 0.024 * S, 2, 2.5)),
            matFrame
        ));
        radiatorSpine.position.set(0, L.coreCenterY - 0.04 * S, -L.pillarRadius - 0.11 * S);
        animGroup.add(radiatorSpine);

        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.032 * S, 0.12 * S, 0.008 * S, 1, 2.6));
        for (let f = 0; f < 5; f++) {
            const fin = makeMesh(`conduit_cooling_fin_${f + 1}`, finGeo, matHardware);
            fin.position.set(0, L.chamberBotY + 0.16 * S + f * 0.16 * S, -L.pillarRadius - 0.18 * S);
            animGroup.add(fin);
        }
        finGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const coolantPts = [
                [sgn * 0.22 * S, L.manifoldY + 0.10 * S, -L.manifoldD * 0.45],
                [sgn * 0.24 * S, L.chamberBotY + 0.06 * S, -L.pillarRadius - 0.12 * S],
                [sgn * 0.24 * S, L.chamberTopY - 0.04 * S, -L.pillarRadius - 0.12 * S],
                [sgn * 0.20 * S, L.chamberTopY + 0.08 * S, -0.34 * S]
            ];
            const coolantGeo = makeTaperedTube(coolantPts, [0.028 * S, 0.028 * S, 0.028 * S, 0.026 * S], 16, 8);
            animGroup.add(makeMesh(`conduit_coolant_pipe_${tag}`, coolantGeo, matHull));
            coolantGeo.dispose();

            const prongPts = [
                [sgn * 0.22 * S, L.chamberTopY + 0.14 * S, 0],
                [sgn * 0.32 * S, L.chamberTopY + 0.30 * S, 0],
                [sgn * 0.20 * S, L.chamberTopY + 0.44 * S, 0]
            ];
            const prongGeo = makeTaperedTube(prongPts, [0.028 * S, 0.024 * S, 0.014 * S], 12, 8);
            animGroup.add(makeMesh(`conduit_arc_arrestor_${tag}`, prongGeo, matHardware));
            prongGeo.dispose();
        }
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([basePlinth, manifold], { name: 'col_conduit_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([glassTube, crownCap], { name: 'col_conduit_tower', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });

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