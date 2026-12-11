// Asset: argent_plasma_power_conduit | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Counter-rotating magnetic containment rings around a glowing argent plasma core with flanged conduit ports.

export const meta = {
    id: 'argent_plasma_power_conduit',
    name: 'Argent Plasma Power Conduit',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_conduit'],
    sceneTags: ['argent', 'plasma', 'conduit', 'reactor', 'scifi', 'machinery', 'power'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'argent_crimson', options: ['argent_crimson', 'uac_cobalt', 'hellforge_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        conduitHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        ringFinCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasCapacitorBank: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Argent Crimson Conduit',
            values: { colorway: 'argent_crimson', accentColor: '', conduitHeight: 1.0, ringFinCount: 6, hasCapacitorBank: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Relay Unit',
            values: { colorway: 'uac_cobalt', accentColor: '', conduitHeight: 0.85, ringFinCount: 4, hasCapacitorBank: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Hellforge Tower',
            values: { colorway: 'hellforge_brass', accentColor: '', conduitHeight: 1.25, ringFinCount: 8, hasCapacitorBank: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Overdrive Surge',
            values: { colorway: 'argent_crimson', accentColor: '#FF2A4B', conduitHeight: 1.05, ringFinCount: 6, hasCapacitorBank: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Cobalt Column',
            values: { colorway: 'uac_cobalt', accentColor: '#00E5FF', conduitHeight: 1.1, ringFinCount: 8, hasCapacitorBank: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['argent_plasma_generator', 'argent_containment_cell', 'uac_cooling_manifold', 'plasma_relay_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['argent_crimson', 'uac_cobalt', 'hellforge_brass'], 'argent_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const conduitHeight = clamp(options.conduitHeight, 0.85, 1.25, 1.0);
    const ringFinCount = clampInt(options.ringFinCount, 4, 8, 6);
    const hasCapacitorBank = options.hasCapacitorBank !== undefined ? Boolean(options.hasCapacitorBank) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, conduitHeight, ringFinCount, hasCapacitorBank, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        argent_crimson: {
            housing: '#343A44',
            trim: '#9BA7B6',
            ring: '#C4CDD8',
            base: '#23272F',
            rubber: '#1B1E24',
            glass: '#FFB8B0',
            glow: '#FF3B30'
        },
        uac_cobalt: {
            housing: '#2F3D4E',
            trim: '#B8C4D0',
            ring: '#DCE4EC',
            base: '#1F2630',
            rubber: '#191E26',
            glass: '#9BE4FF',
            glow: '#00E5FF'
        },
        hellforge_brass: {
            housing: '#3D3532',
            trim: '#C99848',
            ring: '#DFB15B',
            base: '#252120',
            rubber: '#1E1A18',
            glass: '#FFD29E',
            glow: '#FF7B24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.argent_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const colSpan = 1.18 * S * conduitHeight;
    const baseH = 0.18 * S;
    const manifoldH = 0.52 * S;
    const manifoldTopY = baseH - 0.02 * S + manifoldH;
    const crownBotY = manifoldTopY + colSpan;
    const crownH = 0.34 * S;
    const crownTopY = crownBotY + crownH;

    const L = strictLayout({
        S,
        conduitHeight,
        ringFinCount,
        hasCapacitorBank,
        baseW: 1.44 * S,
        baseH,
        baseD: 1.44 * S,
        manifoldW: 1.06 * S,
        manifoldH,
        manifoldD: 1.06 * S,
        manifoldTopY,
        colSpan,
        crownBotY,
        crownH,
        crownTopY,
        coreMidY: manifoldTopY + colSpan * 0.5,
        coreHalfH: colSpan * 0.5 + 0.03 * S,
        rTube: 0.20 * S,
        rCore: 0.082 * S,
        rInnerRing: 0.285 * S,
        rOuterRing: 0.375 * S,
        rPillar: 0.54 * S,
        rFlange: 0.125 * S,
        portY: baseH + 0.25 * S,
        portX: 0.70 * S,
        rCap: 0.125 * S,
        rGauge: 0.10 * S,
        rBeacon: 0.058 * S
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matBase = makeMat('mat_conduit_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        weathering: 'subtle'
    });
    const matHousing = makeMat('mat_conduit_housing', 'metal_hardware', {
        color: pal.housing,
        roughness: 0.42,
        metalness: 0.48,
        hdrMetalness: 0.82,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_conduit_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matRingMetal = makeMat('mat_conduit_ring', 'metal_hardware', {
        color: pal.ring,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_conduit_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.78,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_conduit_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.32,
        depthWrite: false,
        side: THREE.FrontSide,
        renderOrder: 6
    });
    const matPlasma = makeMat('mat_conduit_plasma', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.06,
        aoAxis: 'radial_y',
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matPlasma, { pulseHz: 1.35, pulseAmpRange: [0.80, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.argent_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_conduit_base) matByName.mat_conduit_base.color.set(p.base);
        if (matByName.mat_conduit_housing) matByName.mat_conduit_housing.color.set(p.housing);
        if (matByName.mat_conduit_trim) matByName.mat_conduit_trim.color.set(p.trim);
        if (matByName.mat_conduit_ring) matByName.mat_conduit_ring.color.set(p.ring);
        if (matByName.mat_conduit_rubber) matByName.mat_conduit_rubber.color.set(p.rubber);
        if (matByName.mat_conduit_glass) matByName.mat_conduit_glass.color.set(p.glass);
        if (matByName.mat_conduit_plasma) {
            matByName.mat_conduit_plasma.color.set(g);
            setDayEmissive(matByName.mat_conduit_plasma, g, 0.45);
            setNightEmissive(matByName.mat_conduit_plasma, g, 1.65);
        }
    });

    // ---- 1. Primary Base Plinth & Lower Plasma Manifold ----
    const baseParts = [];
    const baseSlab = markNamedPart(makeMesh('conduit_base_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, smooth), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);
    baseParts.push(baseSlab);

    const padGeo = makeRoundedBox(0.26 * S, 0.04 * S, 0.26 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.056 * S, 0.010 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`conduit_shock_pad_${tag}`, padGeo, matRubber);
            pad.position.set(sx * (L.baseW * 0.37), L.baseH + 0.012 * S, sz * (L.baseD * 0.37));
            animGroup.add(pad);
            const bolt = makeMesh(`conduit_base_bolt_${tag}`, boltGeo, matTrim);
            bolt.position.set(sx * (L.baseW * 0.37), L.baseH + 0.034 * S, sz * (L.baseD * 0.37));
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.manifoldW, L.manifoldH, L.manifoldD, 0.045 * S, 2, smooth, 0.94));
    const manifold = markNamedPart(makeMesh('conduit_lower_manifold', manifoldGeo, matHousing));
    manifold.position.set(0, L.baseH - 0.02 * S + L.manifoldH * 0.5, 0);
    animGroup.add(manifold);
    baseParts.push(manifold);
    manifoldGeo.dispose();

    // Lower emitter collar seating the glass tube
    const lowerCollarGeo = makeLatheProfile([
        [0, 0],
        [0.32 * S, 0],
        [0.32 * S, 0.045 * S],
        [0.26 * S, 0.08 * S],
        [0.24 * S, 0.11 * S],
        [0, 0.11 * S]
    ], 20);
    const lowerCollar = markNamedPart(makeMesh('conduit_lower_collar', lowerCollarGeo, matTrim));
    lowerCollar.position.set(0, L.manifoldTopY - 0.025 * S, 0);
    animGroup.add(lowerCollar);
    lowerCollarGeo.dispose();

    // ---- 2. Front Telemetry Console & Circular Argent Pressure Gauge ----
    const consoleHousing = markNamedPart(makeMesh(
        'conduit_front_console',
        makeRecessedPanel(0.56 * S, 0.34 * S, 0.11 * S, 0.04 * S, 0.028 * S, 0.012 * S, { upAxis: '+z' }),
        matHousing
    ));
    consoleHousing.position.set(0, L.baseH + 0.25 * S, L.manifoldD * 0.5 + 0.032 * S);
    animGroup.add(consoleHousing);

    const screenBack = makeMesh('conduit_telemetry_plate', makeRoundedBox(0.32 * S, 0.21 * S, 0.018 * S, 0.005 * S, 1, 2.5), matRubber);
    screenBack.position.set(0.08 * S, L.baseH + 0.25 * S, L.manifoldD * 0.5 + 0.068 * S);
    animGroup.add(screenBack);

    const matTelemetry = makeCanvasDecal('mat_conduit_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F131A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('ARGENT FLUX', 28, 56, w - 56);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.fillText('94.8 TW', 28, 118, w - 56);
        for (let i = 0; i < 8; i++) {
            ctx2d.fillStyle = i < 6 ? glowHex : '#2D3542';
            ctx2d.fillRect(28 + i * 54, 152, 42, 66);
        }
    }, {
        width: 512,
        height: 256,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    mountSurfaceDecal('conduit_telemetry_screen', screenBack, matTelemetry, [0.29 * S, 0.18 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const gaugeBezelGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 1.12, 0],
        [L.rGauge * 1.12, 0.032 * S],
        [L.rGauge * 0.96, 0.044 * S],
        [0, 0.044 * S]
    ], 18);
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = markNamedPart(makeMesh('conduit_gauge_bezel', gaugeBezelGeo, matTrim));
    gaugeBezel.position.set(-0.165 * S, L.baseH + 0.25 * S, L.manifoldD * 0.5 + 0.062 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_conduit_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t < 9; t++) {
            const ang = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = t >= 6 ? glowHex : '#9BA7B6';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.30, h * 0.5 + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.39, h * 0.5 + Math.sin(ang) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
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
    mountSurfaceDecal('conduit_pressure_gauge', gaugeBezel, matGaugeDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // ---- 3. Left & Right Standard Flanged Pipe Ports ----
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [L.rFlange * 0.96, 0],
        [L.rFlange * 0.96, 0.16 * S],
        [L.rFlange * 1.38, 0.16 * S],
        [L.rFlange * 1.38, 0.21 * S],
        [L.rFlange * 0.88, 0.21 * S],
        [0, 0.21 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`conduit_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matTrim));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.manifoldW * 0.5 - 0.04 * S), L.portY, 0);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // ---- 4. Upper Condenser Crown, Structural Containment Pillars & Back-3/4 Radiator ----
    const columnParts = [];
    const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.02 * S, L.crownH, 1.02 * S, 0.048 * S, 2, smooth, 0.90));
    const upperCrown = markNamedPart(makeMesh('conduit_upper_crown', crownGeo, matHousing));
    upperCrown.position.set(0, L.crownBotY + L.crownH * 0.5, 0);
    animGroup.add(upperCrown);
    columnParts.push(upperCrown);
    crownGeo.dispose();

    const upperCollarGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.26 * S, 0.03 * S],
        [0.32 * S, 0.07 * S],
        [0.32 * S, 0.11 * S],
        [0, 0.11 * S]
    ], 20);
    const upperCollar = markNamedPart(makeMesh('conduit_upper_collar', upperCollarGeo, matTrim));
    upperCollar.position.set(0, L.crownBotY - 0.08 * S, 0);
    animGroup.add(upperCollar);
    upperCollarGeo.dispose();

    // 4 heavy corner containment pillars strictly outside the rotary sweep cylinder (rPillar = 0.54*S > 0.44*S)
    const pillarLen = L.colSpan + 0.18 * S;
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, pillarLen, 0.088 * S, 0.018 * S, 2, 2.5));
    const bracketGeo = makeRoundedBox(0.135 * S, 0.085 * S, 0.135 * S, 0.016 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const px = Math.cos(ang) * L.rPillar;
        const pz = Math.sin(ang) * L.rPillar;
        const pillar = makeMesh(`conduit_containment_pillar_${i + 1}`, pillarGeo, matHousing);
        pillar.position.set(px, L.coreMidY, pz);
        pillar.rotation.y = -ang + Math.PI * 0.25;
        animGroup.add(pillar);
        columnParts.push(pillar);

        const botBrk = makeMesh(`conduit_pillar_bracket_bot_${i + 1}`, bracketGeo, matTrim);
        botBrk.position.set(px * 0.94, L.manifoldTopY - 0.03 * S, pz * 0.94);
        botBrk.rotation.y = -ang + Math.PI * 0.25;
        const topBrk = makeMesh(`conduit_pillar_bracket_top_${i + 1}`, bracketGeo, matTrim);
        topBrk.position.set(px * 0.94, L.crownBotY + 0.03 * S, pz * 0.94);
        topBrk.rotation.y = -ang + Math.PI * 0.25;
        animGroup.add(botBrk, topBrk);
    }
    pillarGeo.dispose();
    bracketGeo.dispose();

    // Top-down detail: 4 armored heatsink fins around upper condenser crown
    const topFinGeo = makeRoundedBox(0.18 * S, 0.065 * S, 0.048 * S, 0.010 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const fin = makeMesh(`conduit_crown_heatsink_${i + 1}`, topFinGeo, matTrim);
        fin.position.set(Math.cos(ang) * 0.36 * S, L.crownTopY + 0.02 * S, Math.sin(ang) * 0.36 * S);
        fin.rotation.y = -ang;
        animGroup.add(fin);
    }
    topFinGeo.dispose();

    // Back-3/4 detail: rear radiator stack, twin armored coolant return conduits, and hazard stencil
    const rearFinGeo = makeRoundedBox(0.68 * S, 0.032 * S, 0.08 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`conduit_rear_radiator_fin_${f + 1}`, rearFinGeo, matTrim);
        fin.position.set(0, L.baseH + 0.11 * S + f * 0.095 * S, -(L.manifoldD * 0.5 + 0.022 * S));
        animGroup.add(fin);
    }
    rearFinGeo.dispose();

    for (const sx of [-1, 1]) {
        const tubePts = [
            [sx * 0.22 * S, L.manifoldTopY - 0.08 * S, -0.46 * S],
            [sx * 0.22 * S, L.manifoldTopY + 0.08 * S, -0.58 * S],
            [sx * 0.22 * S, L.crownBotY - 0.08 * S, -0.58 * S],
            [sx * 0.22 * S, L.crownBotY + 0.08 * S, -0.46 * S]
        ];
        const coolPipeGeo = makeTaperedTube(tubePts, 0.034 * S, 18, 10, { capEnds: true });
        animGroup.add(makeMesh(`conduit_coolant_pipe_${sx > 0 ? 'l' : 'r'}`, coolPipeGeo, matRubber));
        coolPipeGeo.dispose();
    }

    const matHazard = makeCanvasDecal('mat_conduit_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B1F27';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0);
            ctx2d.lineTo(i * 48 + 24, 0);
            ctx2d.lineTo(i * 48 - 10, 44);
            ctx2d.lineTo(i * 48 - 34, 44);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF4FA';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('HV-ARGENT // 04', 24, 96, w - 48);
    }, { width: 384, height: 128, transparent: false });
    mountSurfaceDecal('conduit_rear_hazard_plate', upperCrown, matHazard, [0.46 * S, 0.15 * S], {
        face: '-z',
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    // ---- 5. Glass Containment Tube & Glowing Argent Plasma Core (core_pivot) ----
    const glassGeo = makeLatheProfile([
        [0, -L.coreHalfH],
        [L.rTube, -L.coreHalfH],
        [L.rTube, L.coreHalfH],
        [0, L.coreHalfH]
    ], 24);
    const glassTube = markNamedPart(makeMesh('conduit_plasma_glass', glassGeo, matGlass, false));
    glassTube.position.set(0, L.coreMidY, 0);
    animGroup.add(glassTube);
    glassGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreMidY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreColGeo = makeLatheProfile([
        [0, -L.coreHalfH],
        [L.rCore * 1.18, -L.coreHalfH],
        [L.rCore * 0.85, -L.coreHalfH * 0.45],
        [L.rCore * 1.06, 0],
        [L.rCore * 0.85, L.coreHalfH * 0.45],
        [L.rCore * 1.18, L.coreHalfH],
        [0, L.coreHalfH]
    ], 16);
    corePivot.add(markNamedPart(makeMesh('conduit_plasma_core_column', coreColGeo, matPlasma, false)));
    coreColGeo.dispose();

    for (let h = 0; h < 2; h++) {
        const helixGeo = wrapRibbonOnSurface(L.rCore * 1.38, -L.coreHalfH * 0.88, L.coreHalfH * 0.88, {
            turns: 1.75,
            samples: 28,
            thickness: 0.016 * S,
            width: 0.022 * S,
            embed: 0,
            startDeg: h * 180,
            profile: 'round'
        });
        corePivot.add(makeMesh(`conduit_plasma_helix_${h + 1}`, helixGeo, matPlasma, false));
        helixGeo.dispose();
    }

    // ---- 6. Counter-Rotating Magnetic Containment Rings (radial_y AO Iron Law) ----
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreMidY - 0.16 * S * conduitHeight, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 26, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const innerRingGeo = new THREE.TorusGeometry(L.rInnerRing, 0.028 * S, 10, 24);
    innerRingGeo.rotateX(Math.PI * 0.5);
    ringInnerPivot.add(markNamedPart(makeMesh('conduit_inner_ring_band', innerRingGeo, matRingMetal)));
    innerRingGeo.dispose();

    const innerFinGeo = makeRoundedBox(0.068 * S, 0.068 * S, 0.036 * S, 0.010 * S, 1, 2.5);
    for (let i = 0; i < ringFinCount; i++) {
        const ang = (i / ringFinCount) * Math.PI * 2;
        const fin = makeMesh(`conduit_inner_fin_${i + 1}`, innerFinGeo, matRingMetal);
        fin.position.set(Math.cos(ang) * (L.rInnerRing + 0.026 * S), 0, Math.sin(ang) * (L.rInnerRing + 0.026 * S));
        fin.rotation.y = -ang;
        ringInnerPivot.add(fin);
    }
    innerFinGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreMidY + 0.16 * S * conduitHeight, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerRingGeo = new THREE.TorusGeometry(L.rOuterRing, 0.032 * S, 10, 28);
    outerRingGeo.rotateX(Math.PI * 0.5);
    ringOuterPivot.add(markNamedPart(makeMesh('conduit_outer_ring_band', outerRingGeo, matRingMetal)));
    outerRingGeo.dispose();

    const outerFinGeo = makeRoundedBox(0.075 * S, 0.088 * S, 0.042 * S, 0.011 * S, 1, 2.5);
    for (let i = 0; i < ringFinCount; i++) {
        const ang = (i / ringFinCount) * Math.PI * 2 + Math.PI / ringFinCount;
        const fin = makeMesh(`conduit_outer_fin_${i + 1}`, outerFinGeo, matRingMetal);
        fin.position.set(Math.cos(ang) * (L.rOuterRing + 0.024 * S), 0, Math.sin(ang) * (L.rOuterRing + 0.024 * S));
        fin.rotation.y = -ang;
        ringOuterPivot.add(fin);
    }
    outerFinGeo.dispose();

    // ---- 7. Top Condenser Rotor & Status Beacon ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.crownTopY + 0.07 * S, 0], {
        role: 'valve_wheel',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 32, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const flywheelGeo = new THREE.TorusGeometry(0.21 * S, 0.024 * S, 8, 20);
    flywheelGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('conduit_top_flywheel', flywheelGeo, matRingMetal)));
    flywheelGeo.dispose();

    const hubGeo = makeLatheProfile([[0, -0.08 * S], [0.085 * S, -0.08 * S], [0.085 * S, 0.04 * S], [0.06 * S, 0.06 * S], [0, 0.06 * S]], 14);
    rotorPivot.add(makeMesh('conduit_top_rotor_hub', hubGeo, matRingMetal));
    hubGeo.dispose();

    const spokeGeo = makeRoundedBox(0.39 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5);
    for (let s = 0; s < 3; s++) {
        const sp = makeMesh(`conduit_top_spoke_${s + 1}`, spokeGeo, matRingMetal);
        sp.rotation.y = (s * Math.PI) / 3;
        rotorPivot.add(sp);
    }
    spokeGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.032 * S], [0.052 * S, 0.048 * S], [0, 0.048 * S]], 12);
    const beaconBase = makeMesh('conduit_beacon_base', beaconBaseGeo, matTrim);
    beaconBase.position.set(-0.34 * S, L.crownTopY - 0.01 * S, 0.34 * S);
    const beaconDome = markNamedPart(makeMesh('conduit_status_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 8), matPlasma, false));
    beaconDome.position.set(-0.34 * S, L.crownTopY + 0.052 * S, 0.34 * S);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // ---- 8. Asymmetric Hero Accent: Auxiliary Side Capacitor Bank (Structure Knob) ----
    if (hasCapacitorBank) {
        const capX = 0.62 * S;
        const capZ = -0.18 * S;
        const capH = 0.56 * S;
        const capTankGeo = makeLatheProfile([
            [0, 0],
            [L.rCap * 1.08, 0],
            [L.rCap * 1.08, 0.05 * S],
            [L.rCap, 0.07 * S],
            [L.rCap, capH - 0.07 * S],
            [L.rCap * 0.86, capH],
            [0, capH]
        ], 16);
        const capTank = markNamedPart(makeMesh('conduit_aux_capacitor_tank', capTankGeo, matHousing));
        capTank.position.set(capX, L.baseH - 0.015 * S, capZ);
        animGroup.add(capTank);
        baseParts.push(capTank);
        capTankGeo.dispose();

        const capBandGeo = new THREE.TorusGeometry(L.rCap + 0.008 * S, 0.016 * S, 8, 18);
        capBandGeo.rotateX(Math.PI * 0.5);
        for (const ry of [0.16 * S, 0.38 * S]) {
            const band = makeMesh(`conduit_aux_cap_band_${ry > 0.25 * S ? 'top' : 'bot'}`, capBandGeo, matTrim);
            band.position.set(capX, L.baseH + ry, capZ);
            animGroup.add(band);
        }
        capBandGeo.dispose();

        const capMount = makeMesh('conduit_aux_cap_brace', makeRoundedBox(0.22 * S, 0.10 * S, 0.14 * S, 0.015 * S, 1, 2.5), matTrim);
        capMount.position.set(capX - 0.12 * S, L.baseH + 0.26 * S, capZ);
        animGroup.add(capMount);

        const capCablePts = [
            [capX, L.baseH + capH - 0.02 * S, capZ],
            [capX + 0.04 * S, L.baseH + capH + 0.22 * S, capZ - 0.04 * S],
            [0.54 * S, L.crownBotY - 0.04 * S, capZ - 0.06 * S],
            [0.42 * S, L.crownBotY + 0.12 * S, capZ]
        ];
        const capCableGeo = makeTaperedTube(capCablePts, 0.030 * S, 18, 10, { capEnds: true });
        animGroup.add(makeMesh('conduit_aux_power_cable', capCableGeo, matRubber));
        capCableGeo.dispose();
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseParts, { name: 'col_conduit_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(columnParts, { name: 'col_conduit_tower', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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