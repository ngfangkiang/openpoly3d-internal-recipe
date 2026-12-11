// Asset: mech_fusion_cell | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Chamfered sci-fi mech fusion power cell with armored exoskeleton cage, recessed telemetry screen,
// rear radiator fins, and spinning opaque plasma reactor core inside a sealed borosilicate chamber.

export const meta = {
    id: 'mech_fusion_cell',
    name: 'Mech Fusion Cell',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'power_cell', 'mech_fuel'],
    sceneTags: ['mech', 'fusion', 'cell', 'battery', 'energy', 'scifi', 'powerup', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_cyan', options: ['tactical_cyan', 'hazard_amber', 'overdrive_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chargeLevel: { type: 'number', group: 'proportion', default: 0.80, min: 0.25, max: 1.0, step: 0.05 },
        cellHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.02 },
        hasArmorCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Fusion Cell', values: { colorway: 'tactical_cyan', accentColor: '', chargeLevel: 0.80, cellHeight: 0.44, hasArmorCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Reserve Micro Cell', values: { colorway: 'hazard_amber', accentColor: '', chargeLevel: 0.35, cellHeight: 0.34, hasArmorCage: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Titan Overdrive Core', values: { colorway: 'overdrive_crimson', accentColor: '', chargeLevel: 1.0, cellHeight: 0.56, hasArmorCage: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Active Night Reactor', values: { colorway: 'tactical_cyan', accentColor: '#00E5FF', chargeLevel: 0.90, cellHeight: 0.46, hasArmorCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unshrouded Hazard Cell', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', chargeLevel: 0.65, cellHeight: 0.42, hasArmorCage: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mech_repair_kit', 'plasma_ammo_canister', 'mecha_docking_bay_console', 'heavy_assault_mech'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_cyan', 'hazard_amber', 'overdrive_crimson'], 'tactical_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chargeLevel = clamp(options.chargeLevel, 0.25, 1.0, 0.80);
    const cellHeight = clamp(options.cellHeight, 0.34, 0.56, 0.44);
    const hasArmorCage = options.hasArmorCage !== undefined ? Boolean(options.hasArmorCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, chargeLevel, cellHeight, hasArmorCage, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_cyan: { armor: '#DCE4EE', frame: '#313842', metal: '#A8B6C4', brass: '#D4A24C', glow: '#00E5FF', badge: '#2F6FD6' },
        hazard_amber: { armor: '#D99B2B', frame: '#2C313A', metal: '#98A4B2', brass: '#C98F3B', glow: '#FF9E2C', badge: '#C93B4B' },
        overdrive_crimson: { armor: '#B53846', frame: '#292D36', metal: '#B4C0CC', brass: '#E0B254', glow: '#FF3B6B', badge: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = cellHeight * S;
    const baseH = 0.068 * S;
    const collarH = 0.044 * S;
    const capH = 0.074 * S;
    const chamberBotY = baseH + collarH - 0.008 * S;
    const chamberTopY = Math.max(chamberBotY + 0.14 * S, totalH - capH + 0.008 * S);
    const chamberH = chamberTopY - chamberBotY;

    const L = strictLayout({
        S,
        totalH,
        baseH,
        collarH,
        capH,
        baseW: 0.256 * S,
        baseD: 0.256 * S,
        capW: 0.244 * S,
        capD: 0.244 * S,
        rCollar: 0.132 * S,
        rGlassOuter: 0.114 * S,
        rGlassInner: 0.100 * S,
        rPlasma: 0.074 * S,
        rCageOrbit: 0.138 * S,
        rGauge: 0.048 * S,
        chamberBotY,
        chamberTopY,
        chamberH,
        coreCenterY: chamberBotY + chamberH * 0.5,
        capBotY: chamberTopY - 0.008 * S,
        capTopY: chamberTopY - 0.008 * S + capH,
        frontBridgeZ: 0.114 * S + 0.012 * S,
        recessDepth: 0.008 * S
    });

    const matArmor = makeMat('mat_cell_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines', aoMode: 'warm'
    });
    const matFrame = makeMat('mat_cell_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.80, metalness: 0.06, microKind: 'rubber', aoMode: 'cool'
    });
    const matMetal = makeMat('mat_cell_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_cell_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_cell_glass', 'glass_clear', {
        color: '#BCEEFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_cell_plasma', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        transparent: false, depthWrite: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matLedOff = makeMat('mat_cell_led_off', 'secondary_trim', {
        color: '#1D232C', roughness: 0.32, metalness: 0.20
    });
    const matValveAccent = makeMat('mat_cell_valve_accent', 'cloth_accent', {
        color: pal.badge, roughness: 0.46, metalness: 0.12
    });

    const pctLabel = `${Math.round(chargeLevel * 100)}%`;
    const matTelemetry = makeCanvasDecal('mat_cell_telemetry', (ctx, w, h) => {
        ctx.fillStyle = '#111822';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('FUSION MK-IV', w * 0.5, 86, w - 48);
        ctx.fillStyle = '#E8F4FF';
        ctx.font = 'bold 104px monospace';
        ctx.fillText(pctLabel, w * 0.5, 224, w - 56);
        const barX = 48, barY = 264, barW = w - 96, barH = 44;
        ctx.strokeStyle = '#6B7E94';
        ctx.lineWidth = 4;
        ctx.strokeRect(barX, barY, barW, barH);
        const segs = 8;
        const litSegs = Math.max(1, Math.round(chargeLevel * segs));
        const segGap = 6;
        const segW = (barW - segGap * (segs + 1)) / segs;
        for (let i = 0; i < segs; i++) {
            ctx.fillStyle = i < litSegs ? glowHex : '#243040';
            ctx.fillRect(barX + segGap + i * (segW + segGap), barY + 6, segW, barH - 12);
        }
        ctx.fillStyle = '#D99B2B';
        ctx.fillRect(28, h - 98, w - 56, 36);
        ctx.fillStyle = '#151920';
        for (let sx = -40; sx < w; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, h - 98);
            ctx.lineTo(sx + 20, h - 98);
            ctx.lineTo(sx + 4, h - 62);
            ctx.lineTo(sx - 16, h - 62);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#8FA4BC';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('OUTPUT 4.8 GW // SEALED', w * 0.5, h - 26, w - 48);
    }, {
        width: 512, height: 512, transparent: false, roughness: 0.22, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    const matTopGauge = makeCanvasDecal('mat_cell_top_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#161C24';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#9EB0C4';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, r - 6, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, Math.PI * 0.75, Math.PI * (0.75 + 1.5 * chargeLevel));
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * (0.75 + (i / 8) * 1.5);
            ctx.strokeStyle = i >= 6 ? '#FF5A5A' : '#CBD6E2';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.56, cy + Math.sin(a) * r * 0.56);
            ctx.lineTo(cx + Math.cos(a) * r * 0.82, cy + Math.sin(a) * r * 0.82);
            ctx.stroke();
        }
        const needleAng = Math.PI * (0.75 + 1.5 * chargeLevel);
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(needleAng) * r * 0.68, cy + Math.sin(needleAng) * r * 0.68);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#D8E6F5';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.58, r * 1.1);
    }, {
        size: 256, clipCircle: true, roughness: 0.24, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cell_armor) matByName.mat_cell_armor.color.set(p.armor);
        if (matByName.mat_cell_frame) matByName.mat_cell_frame.color.set(p.frame);
        if (matByName.mat_cell_metal) matByName.mat_cell_metal.color.set(p.metal);
        if (matByName.mat_cell_brass) matByName.mat_cell_brass.color.set(p.brass);
        if (matByName.mat_cell_valve_accent) matByName.mat_cell_valve_accent.color.set(p.badge);
        if (matByName.mat_cell_plasma) {
            matByName.mat_cell_plasma.color.set(g);
            setDayEmissive(matByName.mat_cell_plasma, g, 0.55);
            setNightEmissive(matByName.mat_cell_plasma, g, 1.65);
        }
        if (matByName.mat_cell_telemetry) {
            setDayEmissive(matByName.mat_cell_telemetry, g, 0.24);
            setNightEmissive(matByName.mat_cell_telemetry, g, 0.85);
        }
        if (matByName.mat_cell_top_gauge) {
            setDayEmissive(matByName.mat_cell_top_gauge, g, 0.14);
            setNightEmissive(matByName.mat_cell_top_gauge, g, 0.55);
        }
    });

    // 1. Base Plinth & Rubberized Corner Shock Pads
    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.018 * S, 2, 3.2, 0.94));
    const baseMesh = markNamedPart(makeMesh('cell_base_plinth', baseGeo, matArmor));
    baseMesh.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const footPadGeo = makeRoundedBox(0.068 * S, 0.022 * S, 0.068 * S, 0.006 * S, 1, 2.8);
    for (const [fi, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const pad = makeMesh(`cell_foot_pad_${fi}`, footPadGeo, matFrame);
        pad.position.set(sx * (L.baseW * 0.5 - 0.026 * S), 0.011 * S, sz * (L.baseD * 0.5 - 0.026 * S));
        animGroup.add(pad);
    }
    footPadGeo.dispose();

    const lowerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.008 * S],
        [L.rCollar * 1.02, L.baseH - 0.008 * S],
        [L.rCollar * 1.02, L.baseH + L.collarH * 0.52],
        [L.rGlassOuter * 1.08, L.baseH + L.collarH],
        [0, L.baseH + L.collarH]
    ], 8));
    animGroup.add(markNamedPart(makeMesh('cell_lower_collar', lowerCollarGeo, matFrame)));
    lowerCollarGeo.dispose();

    // 2. Outer Borosilicate Containment Chamber
    const glassGeo = makeLatheProfile([
        [0, L.chamberBotY],
        [L.rGlassOuter * 1.05, L.chamberBotY],
        [L.rGlassOuter * 1.05, L.chamberBotY + 0.014 * S],
        [L.rGlassOuter, L.chamberBotY + 0.018 * S],
        [L.rGlassOuter, L.chamberTopY - 0.018 * S],
        [L.rGlassOuter * 1.05, L.chamberTopY - 0.014 * S],
        [L.rGlassOuter * 1.05, L.chamberTopY],
        [0, L.chamberTopY]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('cell_glass_chamber', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGlassOuter * 0.96, 0],
        [L.rGlassOuter * 1.12, 0.003 * S],
        [L.rGlassOuter * 1.12, 0.018 * S],
        [L.rGlassOuter * 0.96, 0.021 * S]
    ], 16));
    for (const [tag, fy] of [['lower', L.chamberBotY + 0.002 * S], ['upper', L.chamberTopY - 0.023 * S]]) {
        const fl = makeMesh(`cell_seal_flange_${tag}`, flangeGeo, matBrass);
        fl.position.set(0, fy, 0);
        animGroup.add(fl);
    }
    flangeGeo.dispose();

    // 3. Spinning Internal Plasma Core (core_pivot)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: roleProfile.idleMotion.spinRpm || 18, spinAxis: 'y' }
    });

    const usableCoreH = L.chamberH - 0.036 * S;
    const plasmaH = Math.max(0.05 * S, usableCoreH * chargeLevel);
    const plasmaBotLocal = -usableCoreH * 0.5;
    const plasmaTopLocal = plasmaBotLocal + plasmaH;

    const plasmaColGeo = makeLatheProfile([
        [0, plasmaBotLocal],
        [L.rPlasma * 0.84, plasmaBotLocal],
        [L.rPlasma, plasmaBotLocal + plasmaH * 0.16],
        [L.rPlasma * 0.94, plasmaBotLocal + plasmaH * 0.50],
        [L.rPlasma, plasmaTopLocal - plasmaH * 0.14],
        [L.rPlasma * 0.78, plasmaTopLocal],
        [0, plasmaTopLocal]
    ], 16);
    corePivot.add(markNamedPart(makeMesh('cell_plasma_column', plasmaColGeo, matCore, false)));
    plasmaColGeo.dispose();

    const crystalH = Math.min(usableCoreH * 0.44, 0.082 * S);
    const crystalRaw = makeLatheProfile([
        [0, -crystalH * 0.5],
        [L.rPlasma * 0.58, 0],
        [0, crystalH * 0.5]
    ], 6);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(crystalRaw));
    const crystalMesh = makeMesh('cell_fusion_crystal', crystalGeo, matBrass);
    crystalMesh.position.set(0, 0, 0);
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const emitterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.032 * S, 0.022 * S], [0.014 * S, 0.032 * S], [0, 0.032 * S]
    ], 10));
    const botEmitter = makeMesh('cell_core_emitter_bot', emitterGeo, matMetal);
    botEmitter.position.set(0, -L.chamberH * 0.5 - 0.004 * S, 0);
    corePivot.add(botEmitter);
    const topEmitter = makeMesh('cell_core_emitter_top', emitterGeo, matMetal);
    topEmitter.position.set(0, L.chamberH * 0.5 + 0.004 * S, 0);
    topEmitter.rotation.z = Math.PI;
    corePivot.add(topEmitter);
    emitterGeo.dispose();

    const helixPts = [];
    const helixSteps = 18;
    const rHelix = L.rPlasma + 0.011 * S;
    for (let i = 0; i <= helixSteps; i++) {
        const t = i / helixSteps;
        const a = t * Math.PI * 3.0;
        const y = -usableCoreH * 0.44 + t * usableCoreH * 0.88;
        helixPts.push([Math.cos(a) * rHelix, y, Math.sin(a) * rHelix]);
    }
    const helixGeo = makeTaperedTube(helixPts, 0.0055 * S, 24, 6, { profile: 'round' });
    corePivot.add(makeMesh('cell_induction_helix', helixGeo, matBrass));
    helixGeo.dispose();

    // 4. Upper Armored Cap, Top Circular Gauge & High-Voltage Terminals
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.018 * S, 2, 3.2, 1.04));
    const capMesh = markNamedPart(makeMesh('cell_upper_cap', capGeo, matArmor));
    capMesh.position.set(0, L.capBotY + L.capH * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    const gaugeBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGauge * 0.94, 0],
        [L.rGauge * 1.18, 0],
        [L.rGauge * 1.14, 0.014 * S],
        [L.rGauge * 0.94, 0.014 * S]
    ], 16));
    const gaugeBezel = makeMesh('cell_top_gauge_bezel', gaugeBezelGeo, matFrame);
    gaugeBezel.position.set(0, L.capTopY - 0.003 * S, 0);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const gaugePlateGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.009 * S], [0, 0.009 * S]
    ], 16);
    const gaugePlate = markNamedPart(makeMesh('cell_top_gauge_plate', gaugePlateGeo, matFrame));
    gaugePlate.position.set(0, L.capTopY - 0.002 * S, 0);
    animGroup.add(gaugePlate);
    gaugePlateGeo.dispose();

    mountSurfaceDecal('cell_top_gauge_decal', gaugePlate, matTopGauge, [L.rGauge * 1.76, L.rGauge * 1.76], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const termBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.036 * S, 0.005 * S, 1, 3.0));
    const termProngGeo = new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.036 * S, 8);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const tx = sx * 0.076 * S;
        const tz = -0.056 * S;
        const tb = makeMesh(`cell_terminal_base_${side}`, termBaseGeo, matFrame);
        tb.position.set(tx, L.capTopY + 0.006 * S, tz);
        animGroup.add(tb);
        const tp = makeMesh(`cell_terminal_prong_${side}`, termProngGeo, matBrass);
        tp.position.set(tx, L.capTopY + 0.026 * S, tz);
        animGroup.add(tp);
    }
    termBaseGeo.dispose();
    termProngGeo.dispose();

    // 5. Front Armor Bridge, Recessed Telemetry Panel & Charge LEDs (+Z)
    const bridgeH = L.chamberH + 0.028 * S;
    const bridgeW = 0.118 * S;
    const bridgeD = 0.026 * S;
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(bridgeW, bridgeH, bridgeD, 0.008 * S, 1, 3.0));
    const bridgeMesh = markNamedPart(makeMesh('cell_front_bridge', bridgeGeo, matFrame));
    bridgeMesh.position.set(0, L.coreCenterY, L.frontBridgeZ);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    const panelW = 0.092 * S;
    const panelH = Math.min(L.chamberH * 0.72, 0.132 * S);
    const panelD = 0.024 * S;
    const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.009 * S, L.recessDepth, 0.003 * S, { upAxis: '+z' });
    const panelMesh = markNamedPart(makeMesh('cell_telemetry_panel', panelGeo, matMetal));
    panelMesh.position.set(-0.006 * S, L.coreCenterY, L.frontBridgeZ + bridgeD * 0.5 + 0.004 * S);
    animGroup.add(panelMesh);
    panelGeo.dispose();

    mountSurfaceDecal('cell_telemetry_screen', panelMesh, matTelemetry, [panelW - 0.020 * S, panelH - 0.020 * S], {
        face: '+z', insideRecess: true, recessDepth: L.recessDepth, surfaceOffset: 0.0045
    });

    const ledGeo = makeRoundedBox(0.010 * S, 0.016 * S, 0.008 * S, 0.002 * S, 1, 2.5);
    const litCount = Math.max(1, Math.round(chargeLevel * 4));
    for (let i = 0; i < 4; i++) {
        const isLit = i < litCount;
        const led = makeMesh(`cell_charge_led_${i + 1}`, ledGeo, isLit ? matCore : matLedOff, false);
        const ly = L.coreCenterY - 0.036 * S + i * 0.024 * S;
        led.position.set(0.048 * S, ly, L.frontBridgeZ + bridgeD * 0.5 + 0.002 * S);
        animGroup.add(led);
    }
    ledGeo.dispose();

    // 6. Rear Heat-Sink Radiator Stack & Coolant Bypass Pipe (-Z, back_34 Polish)
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.chamberH + 0.024 * S, 0.028 * S, 0.007 * S, 1, 3.0));
    const spineMesh = markNamedPart(makeMesh('cell_rear_manifold', spineGeo, matFrame));
    spineMesh.position.set(0, L.coreCenterY, -(L.rGlassOuter + 0.010 * S));
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const finCount = 5;
    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.010 * S, 0.034 * S, 0.003 * S, 1, 2.6));
    for (let i = 0; i < finCount; i++) {
        const t = i / (finCount - 1);
        const fy = L.chamberBotY + 0.030 * S + t * (L.chamberH - 0.060 * S);
        const fin = makeMesh(`cell_radiator_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(0, fy, -(L.rGlassOuter + 0.024 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const bypassPts = [
        [0.056 * S, L.capBotY + 0.018 * S, -(L.rGlassOuter + 0.004 * S)],
        [0.068 * S, L.chamberTopY - 0.022 * S, -(L.rGlassOuter + 0.028 * S)],
        [0.068 * S, L.chamberBotY + 0.022 * S, -(L.rGlassOuter + 0.028 * S)],
        [0.056 * S, L.baseH + 0.016 * S, -(L.rGlassOuter + 0.004 * S)]
    ];
    const bypassGeo = makeTaperedTube(bypassPts, 0.008 * S, 14, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('cell_coolant_bypass_pipe', bypassGeo, matBrass)));
    bypassGeo.dispose();

    // 7. Asymmetric Hero Focal Detail: Left-Flank Emergency Purge Valve (+X)
    const valveStemGeo = new THREE.CylinderGeometry(0.011 * S, 0.014 * S, 0.028 * S, 8);
    const valveStem = makeMesh('cell_purge_valve_stem', valveStemGeo, matMetal);
    valveStem.rotation.z = -Math.PI * 0.5;
    valveStem.position.set(L.capW * 0.5 + 0.008 * S, L.capBotY + L.capH * 0.5, 0.028 * S);
    animGroup.add(valveStem);
    valveStemGeo.dispose();

    const valveWheelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.018 * S, -0.005 * S], [0.030 * S, -0.005 * S],
        [0.030 * S, 0.005 * S], [0.018 * S, 0.005 * S]
    ], 12));
    const valveWheel = markNamedPart(makeMesh('cell_purge_valve_wheel', valveWheelGeo, matValveAccent));
    valveWheel.rotation.z = -Math.PI * 0.5;
    valveWheel.position.set(L.capW * 0.5 + 0.020 * S, L.capBotY + L.capH * 0.5, 0.028 * S);
    animGroup.add(valveWheel);
    valveWheelGeo.dispose();

    const valveHubGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.014 * S, 8);
    const valveHub = makeMesh('cell_purge_valve_hub', valveHubGeo, matBrass);
    valveHub.rotation.z = -Math.PI * 0.5;
    valveHub.position.set(L.capW * 0.5 + 0.022 * S, L.capBotY + L.capH * 0.5, 0.028 * S);
    animGroup.add(valveHub);
    valveHubGeo.dispose();

    // 8. Conditional Structure: External Armor Roll-Cage, Carry Handles & Top Guard
    if (hasArmorCage) {
        const lugGeo = makeRoundedBox(0.028 * S, 0.024 * S, 0.028 * S, 0.004 * S, 1, 2.8);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const pBot = [c * L.rCageOrbit, L.baseH + 0.014 * S, s * L.rCageOrbit];
            const pTop = [c * L.rCageOrbit, L.capBotY + 0.018 * S, s * L.rCageOrbit];
            const strut = makeStrutBetween(`cell_cage_strut_${i + 1}`, pBot, pTop, [0.010 * S, 0.010 * S], matMetal, {
                embed: 0.008 * S, radialSeg: 8
            });
            animGroup.add(strut);

            const botLug = makeMesh(`cell_cage_lug_bot_${i + 1}`, lugGeo, matFrame);
            botLug.position.set(c * (L.rCageOrbit - 0.008 * S), L.baseH + 0.012 * S, s * (L.rCageOrbit - 0.008 * S));
            botLug.rotation.y = -ang;
            animGroup.add(botLug);

            const topLug = makeMesh(`cell_cage_lug_top_${i + 1}`, lugGeo, matFrame);
            topLug.position.set(c * (L.rCageOrbit - 0.008 * S), L.capBotY + 0.016 * S, s * (L.rCageOrbit - 0.008 * S));
            topLug.rotation.y = -ang;
            animGroup.add(topLug);
        }
        lugGeo.dispose();

        for (const [side, sx] of [['l', 1], ['r', -1]]) {
            const hxIn = sx * (L.capW * 0.5 - 0.006 * S);
            const hxOut = sx * (L.capW * 0.5 + 0.036 * S);
            const hPts = [
                [hxIn, L.capBotY + 0.018 * S, -0.044 * S],
                [hxOut, L.capBotY + 0.018 * S, -0.042 * S],
                [hxOut, L.capBotY + 0.018 * S, 0.042 * S],
                [hxIn, L.capBotY + 0.018 * S, 0.044 * S]
            ];
            const handleGeo = makeTaperedTube(hPts, 0.009 * S, 14, 8, { profile: 'round' });
            animGroup.add(markNamedPart(makeMesh(`cell_carry_handle_${side}`, handleGeo, matFrame)));
            handleGeo.dispose();
        }

        const guardPts = [
            [-0.096 * S, L.capTopY - 0.006 * S, -0.088 * S],
            [-0.096 * S, L.capTopY + 0.056 * S, -0.082 * S],
            [0.096 * S, L.capTopY + 0.056 * S, -0.082 * S],
            [0.096 * S, L.capTopY - 0.006 * S, -0.088 * S]
        ];
        const guardGeo = makeTaperedTube(guardPts, 0.009 * S, 14, 8, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('cell_top_shock_guard', guardGeo, matMetal)));
        guardGeo.dispose();
    }

    // 9. Tertiary Flange Hex Bolts
    const boltGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.009 * S, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const rBolt = L.capW * 0.44;
        const bolt = makeMesh(`cell_cap_bolt_${i + 1}`, boltGeo, matMetal);
        bolt.position.set(Math.cos(ang) * rBolt, L.capTopY + 0.003 * S, Math.sin(ang) * rBolt);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('top_stack', animGroup, [0, L.capTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_fusion_cell_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}