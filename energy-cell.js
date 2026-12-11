// Asset: energy_cell | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Tactical Plasma Energy Cell — Chamfered sci-fi power cell with recessed telemetry bay, spinning core_pivot & removable roll cage.

export const meta = {
    id: 'energy_cell',
    name: 'Tactical Plasma Energy Cell',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'power_cell', 'consumable_charge'],
    sceneTags: ['energy_cell', 'battery', 'plasma', 'scifi', 'powerup', 'pickup', 'trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyan_plasma', options: ['cyan_plasma', 'amber_fusion', 'crimson_overdrive', 'emerald_bio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chargeLevel: { type: 'number', group: 'proportion', default: 0.80, min: 0.25, max: 1.0, step: 0.05 },
        cellHeight: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.54, step: 0.02 },
        hasRollCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Standard Plasma Cell',
            values: { colorway: 'cyan_plasma', accentColor: '', chargeLevel: 0.80, cellHeight: 0.42, hasRollCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Reserve Micro Cell',
            values: { colorway: 'emerald_bio', accentColor: '', chargeLevel: 0.35, cellHeight: 0.32, hasRollCage: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Heavy Fusion Core',
            values: { colorway: 'amber_fusion', accentColor: '', chargeLevel: 1.0, cellHeight: 0.54, hasRollCage: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Night Active Charge',
            values: { colorway: 'cyan_plasma', accentColor: '#00E5FF', chargeLevel: 0.90, cellHeight: 0.42, hasRollCage: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Overdrive Cartridge',
            values: { colorway: 'crimson_overdrive', accentColor: '#FF3B6B', chargeLevel: 0.65, cellHeight: 0.46, hasRollCage: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['scifi_medkit_pickup', 'shield_booster_orb', 'plasma_ammo_crate', 'tactical_charging_dock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyan_plasma', 'amber_fusion', 'crimson_overdrive', 'emerald_bio'], 'cyan_plasma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chargeLevel = clamp(options.chargeLevel, 0.25, 1.0, 0.80);
    const cellHeight = clamp(options.cellHeight, 0.32, 0.54, 0.42);
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, chargeLevel, cellHeight, hasRollCage, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        cyan_plasma: { body: '#4A5568', frame: '#262C36', metal: '#B8C4D0', core: '#00E5FF', label: 'PLASMA-09' },
        amber_fusion: { body: '#5C5346', frame: '#2B2723', metal: '#C4B7A6', core: '#FF9E2C', label: 'FUSION-42' },
        crimson_overdrive: { body: '#4A363B', frame: '#261D20', metal: '#B8B0B5', core: '#FF3B6B', label: 'OVRDRV-X1' },
        emerald_bio: { body: '#3F544A', frame: '#222D28', metal: '#B2C4BA', core: '#2EE58B', label: 'BIOCEL-07' }
    };
    const pal = PALETTES[colorway] || PALETTES.cyan_plasma;
    const coreHex = resolveHex(accentColor, pal.core);

    const totalH = cellHeight * S;
    const baseRubberH = 0.036 * S;
    const baseMetalH = 0.034 * S;
    const topMetalH = 0.034 * S;
    const topRubberH = 0.036 * S;
    const chamberBotY = baseRubberH + baseMetalH - 0.008 * S;
    const chamberTopY = totalH - topRubberH - topMetalH + 0.008 * S;
    const chamberH = Math.max(0.14 * S, chamberTopY - chamberBotY);

    const L = strictLayout({
        S,
        totalH,
        capW: 0.215 * S,
        capD: 0.215 * S,
        baseRubberH,
        baseMetalH,
        topMetalH,
        topRubberH,
        chamberBotY,
        chamberTopY,
        chamberH,
        coreCenterY: chamberBotY + chamberH * 0.5,
        rGlass: 0.074 * S,
        rCore: 0.052 * S,
        rCollar: 0.086 * S,
        rCage: 0.096 * S,
        rTopBoss: 0.056 * S,
        spineW: 0.088 * S,
        spineD: 0.032 * S,
        plaqueW: 0.072 * S,
        plaqueH: Math.min(chamberH * 0.66, 0.145 * S),
        plaqueD: 0.016 * S,
        handleArchH: 0.064 * S
    });

    const matBody = makeMat('mat_cell_body', 'primary_surface', {
        color: pal.body, roughness: 0.66, metalness: 0.08,
        microKind: 'panel_lines', aoMode: 'cool', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_cell_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.84, metalness: 0.04,
        microKind: 'rubber', aoMode: 'cool'
    });
    const matMetal = makeMat('mat_cell_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCoil = makeMat('mat_cell_coil', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_cell_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_cell_glass', 'glass_clear', {
        color: '#CBEFFF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_cell_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.05,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.45,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.45,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matLedDim = makeMat('mat_cell_led_dim', 'secondary_trim', {
        color: '#2B313B', roughness: 0.38, metalness: 0.12
    });

    const pctText = `${Math.round(chargeLevel * 100)}%`;
    const matTelemetryDecal = makeCanvasDecal('mat_cell_telemetry', (ctx, w, h) => {
        ctx.fillStyle = '#111822';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = coreHex;
        ctx.font = 'bold 38px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(pal.label, w * 0.5, 62, w - 40);
        ctx.fillStyle = '#E6F4FF';
        ctx.font = 'bold 74px monospace';
        ctx.fillText(pctText, w * 0.5, 148, w - 40);
        const barX = 34, barY = 178, barW = w - 68, barH = 42;
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(barX, barY, barW, barH);
        const segs = 6;
        const litSegs = Math.max(1, Math.round(chargeLevel * segs));
        const segW = (barW - (segs + 1) * 6) / segs;
        for (let i = 0; i < segs; i++) {
            ctx.fillStyle = i < litSegs ? coreHex : '#334155';
            ctx.fillRect(barX + 6 + i * (segW + 6), barY + 6, segW, barH - 12);
        }
        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('HV-CONTAINMENT', w * 0.5, 258, w - 40);
        ctx.fillStyle = '#D4A24C';
        for (let x = 24; x < w - 30; x += 36) {
            ctx.beginPath();
            ctx.moveTo(x, h - 18);
            ctx.lineTo(x + 18, h - 18);
            ctx.lineTo(x + 28, h - 42);
            ctx.lineTo(x + 10, h - 42);
            ctx.closePath();
            ctx.fill();
        }
    }, {
        width: 256, height: 384, roughness: 0.22, metalness: 0.05, transparent: false,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.55 : 0.16,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.16,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    const matTopDialDecal = makeCanvasDecal('mat_cell_top_badge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx.fillStyle = '#1D2430';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.26, -Math.PI * 0.25, Math.PI * 1.25);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - w * 0.34);
        ctx.lineTo(cx, cy - w * 0.04);
        ctx.stroke();
    }, {
        size: 256, roughness: 0.26, metalness: 0.12, clipCircle: true,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.45 : 0.12,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.12,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyan_plasma;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_cell_body) matByName.mat_cell_body.color.set(p.body);
        if (matByName.mat_cell_frame) matByName.mat_cell_frame.color.set(p.frame);
        if (matByName.mat_cell_metal) matByName.mat_cell_metal.color.set(p.metal);
        if (matByName.mat_cell_core) {
            matByName.mat_cell_core.color.set(g);
            setDayEmissive(matByName.mat_cell_core, g, 0.45);
            setNightEmissive(matByName.mat_cell_core, g, 1.45);
        }
        if (matByName.mat_cell_telemetry) {
            setDayEmissive(matByName.mat_cell_telemetry, g, 0.16);
            setNightEmissive(matByName.mat_cell_telemetry, g, 0.55);
        }
        if (matByName.mat_cell_top_badge) {
            setDayEmissive(matByName.mat_cell_top_badge, g, 0.12);
            setNightEmissive(matByName.mat_cell_top_badge, g, 0.45);
        }
    });

    // ---- 1. Base Rubber Bumper & Lower Metal Bulkhead ----
    const baseBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.baseRubberH, L.capD, 0.018 * S, 2, 3.2));
    const baseBumper = markNamedPart(makeMesh('cell_base_bumper', baseBumperGeo, matFrame));
    baseBumper.position.set(0, L.baseRubberH * 0.5, 0);
    animGroup.add(baseBumper);
    baseBumperGeo.dispose();

    const lowerBulkheadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW * 0.88, L.baseMetalH + 0.010 * S, L.capD * 0.88, 0.014 * S, 2, 3.0));
    const lowerBulkhead = markNamedPart(makeMesh('cell_lower_bulkhead', lowerBulkheadGeo, matBody));
    lowerBulkhead.position.set(0, L.baseRubberH + L.baseMetalH * 0.5 - 0.005 * S, 0);
    animGroup.add(lowerBulkhead);
    lowerBulkheadGeo.dispose();

    const lowerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.chamberBotY - 0.008 * S],
        [L.rCollar, L.chamberBotY - 0.008 * S],
        [L.rCollar, L.chamberBotY + 0.012 * S],
        [L.rGlass * 1.08, L.chamberBotY + 0.022 * S],
        [L.rGlass * 0.88, L.chamberBotY + 0.022 * S],
        [0, L.chamberBotY + 0.010 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('cell_lower_collar', lowerCollarGeo, matMetal)));
    lowerCollarGeo.dispose();

    // ---- 2. Outer Borosilicate Containment Glass ----
    const glassGeo = makeLatheProfile([
        [0, L.chamberBotY + 0.006 * S],
        [L.rGlass, L.chamberBotY + 0.006 * S],
        [L.rGlass, L.chamberTopY - 0.006 * S],
        [0, L.chamberTopY - 0.006 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('cell_sight_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // ---- 3. Spinning Plasma Energy Core (core_pivot) ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });

    const coreBotLocal = -L.chamberH * 0.5 + 0.022 * S;
    const coreMaxH = L.chamberH - 0.044 * S;
    const coreTopLocal = coreBotLocal + coreMaxH * chargeLevel;
    const coreGeo = makeLatheProfile([
        [0, coreBotLocal],
        [L.rCore * 0.88, coreBotLocal],
        [L.rCore, coreBotLocal + 0.014 * S],
        [L.rCore, Math.max(coreBotLocal + 0.020 * S, coreTopLocal - 0.012 * S)],
        [L.rCore * 0.84, coreTopLocal],
        [0, coreTopLocal]
    ], 16);
    corePivot.add(markNamedPart(makeMesh('cell_plasma_core', coreGeo, matCore, false)));
    coreGeo.dispose();

    const rodGeo = makeLatheProfile([
        [0, -L.chamberH * 0.5 + 0.010 * S],
        [L.rCore * 0.32, -L.chamberH * 0.5 + 0.010 * S],
        [L.rCore * 0.32, L.chamberH * 0.5 - 0.010 * S],
        [0, L.chamberH * 0.5 - 0.010 * S]
    ], 10);
    corePivot.add(makeMesh('cell_cathode_rod', rodGeo, matBrass));
    rodGeo.dispose();

    const emitterCapGeo = makeLatheProfile([
        [0, 0], [L.rCore * 1.06, 0], [L.rCore * 1.06, 0.012 * S], [L.rCore * 0.72, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const botEmitter = makeMesh('cell_emitter_bot', emitterCapGeo, matBrass);
    botEmitter.position.set(0, -L.chamberH * 0.5 + 0.008 * S, 0);
    corePivot.add(botEmitter);
    const topEmitter = makeMesh('cell_emitter_top', emitterCapGeo, matBrass);
    topEmitter.position.set(0, L.chamberH * 0.5 - 0.008 * S, 0);
    topEmitter.rotation.x = Math.PI;
    corePivot.add(topEmitter);
    emitterCapGeo.dispose();

    const helixPts = [];
    const helixSteps = 22;
    const rHelix = L.rCore + 0.010 * S;
    for (let i = 0; i <= helixSteps; i++) {
        const t = i / helixSteps;
        const a = t * Math.PI * 4.0;
        const y = -L.chamberH * 0.40 + t * (L.chamberH * 0.80);
        helixPts.push([Math.cos(a) * rHelix, y, Math.sin(a) * rHelix]);
    }
    const helixGeo = makeTaperedTube(helixPts, 0.0045 * S, 28, 6, { profile: 'round' });
    corePivot.add(markNamedPart(makeMesh('cell_containment_helix', helixGeo, matCoil)));
    helixGeo.dispose();

    // ---- 4. Upper Bulkhead, Crown Bumper & Top Dial Boss ----
    const upperCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.chamberTopY - 0.010 * S],
        [L.rGlass * 0.88, L.chamberTopY - 0.022 * S],
        [L.rGlass * 1.08, L.chamberTopY - 0.022 * S],
        [L.rCollar, L.chamberTopY - 0.012 * S],
        [L.rCollar, L.chamberTopY + 0.008 * S],
        [0, L.chamberTopY + 0.008 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('cell_upper_collar', upperCollarGeo, matMetal)));
    upperCollarGeo.dispose();

    const upperBulkheadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW * 0.88, L.topMetalH + 0.010 * S, L.capD * 0.88, 0.014 * S, 2, 3.0));
    const upperBulkhead = markNamedPart(makeMesh('cell_upper_bulkhead', upperBulkheadGeo, matBody));
    upperBulkhead.position.set(0, L.totalH - L.topRubberH - L.topMetalH * 0.5 + 0.005 * S, 0);
    animGroup.add(upperBulkhead);
    upperBulkheadGeo.dispose();

    const topBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.topRubberH, L.capD, 0.018 * S, 2, 3.2));
    const topBumper = markNamedPart(makeMesh('cell_top_bumper', topBumperGeo, matFrame));
    topBumper.position.set(0, L.totalH - L.topRubberH * 0.5, 0);
    animGroup.add(topBumper);
    topBumperGeo.dispose();

    const topBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.totalH - 0.008 * S],
        [L.rTopBoss * 1.12, L.totalH - 0.008 * S],
        [L.rTopBoss * 1.04, L.totalH + 0.016 * S],
        [L.rTopBoss * 0.96, L.totalH + 0.020 * S],
        [0, L.totalH + 0.020 * S]
    ], 16));
    const topBoss = markNamedPart(makeMesh('cell_top_dial_boss', topBossGeo, matMetal));
    animGroup.add(topBoss);
    topBossGeo.dispose();

    mountSurfaceDecal('cell_top_badge_decal', topBoss, matTopDialDecal, [L.rTopBoss * 1.66, L.rTopBoss * 1.66], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // ---- 5. Front Telemetry Spine (+Z) & Rear Cooling Manifold (-Z) ----
    const spineZ = L.rGlass + L.spineD * 0.5 + 0.006 * S;
    const spineH = L.chamberH + 0.026 * S;
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineW, spineH, L.spineD, 0.008 * S, 2, 2.8));

    const frontSpine = markNamedPart(makeMesh('cell_front_spine', spineGeo, matBody));
    frontSpine.position.set(0, L.coreCenterY, spineZ);
    animGroup.add(frontSpine);

    const rearSpine = markNamedPart(makeMesh('cell_rear_spine', spineGeo, matBody));
    rearSpine.position.set(0, L.coreCenterY, -spineZ);
    animGroup.add(rearSpine);
    spineGeo.dispose();

    const frontBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.plaqueW, L.plaqueH, L.plaqueD, 0.007 * S, 0.007 * S, 0.003 * S, { upAxis: '+z' }));
    const frontBezel = markNamedPart(makeMesh('cell_telemetry_bezel', frontBezelGeo, matMetal));
    frontBezel.position.set(0, L.coreCenterY, spineZ + L.spineD * 0.5 + L.plaqueD * 0.5 - 0.004 * S);
    animGroup.add(frontBezel);
    frontBezelGeo.dispose();

    const screenGeo = makeRoundedBox(L.plaqueW - 0.016 * S, L.plaqueH - 0.016 * S, 0.004 * S, 0.0015 * S, 1, 2.2);
    const screenPlate = makeMesh('cell_telemetry_screen', screenGeo, matFrame);
    screenPlate.position.set(0, L.coreCenterY, spineZ + L.spineD * 0.5 + L.plaqueD * 0.5 - 0.004 * S + 0.002 * S);
    animGroup.add(screenPlate);
    screenGeo.dispose();

    mountSurfaceDecal('cell_telemetry_decal', screenPlate, matTelemetryDecal, [L.plaqueW - 0.018 * S, L.plaqueH - 0.018 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const ledGeo = makeRoundedBox(0.010 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    const litCount = Math.max(1, Math.round(chargeLevel * 4));
    for (let i = 0; i < 4; i++) {
        const yPip = L.coreCenterY - L.plaqueH * 0.30 + i * (L.plaqueH * 0.20);
        const ledMat = i < litCount ? matCore : matLedDim;
        const led = makeMesh(`cell_charge_led_${i + 1}`, ledGeo, ledMat, false);
        led.position.set(L.spineW * 0.5 + 0.002 * S, yPip, spineZ + L.spineD * 0.18);
        animGroup.add(led);
    }
    ledGeo.dispose();

    const rearVentGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.plaqueW * 0.92, L.plaqueH * 0.82, L.plaqueD, 0.007 * S, 0.007 * S, 0.003 * S, { upAxis: '-z' }));
    const rearVent = markNamedPart(makeMesh('cell_rear_vent_bay', rearVentGeo, matFrame));
    rearVent.position.set(0, L.coreCenterY + 0.014 * S, -(spineZ + L.spineD * 0.5 + L.plaqueD * 0.5 - 0.004 * S));
    animGroup.add(rearVent);
    rearVentGeo.dispose();

    const finGeo = makeRoundedBox(L.plaqueW * 0.72, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`cell_rear_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(0, L.coreCenterY - 0.012 * S + i * 0.026 * S, -(spineZ + L.spineD * 0.5 + 0.007 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const pinGeo = makeLatheProfile([
        [0, 0], [0.008 * S, 0], [0.008 * S, 0.018 * S], [0.005 * S, 0.022 * S], [0, 0.022 * S]
    ], 10);
    for (const [idx, sx] of [-1, 1].entries()) {
        const pin = makeMesh(`cell_rear_dock_pin_${idx + 1}`, pinGeo, matBrass);
        pin.position.set(sx * 0.020 * S, L.chamberBotY + 0.026 * S, -(spineZ + L.spineD * 0.5 - 0.004 * S));
        pin.rotation.x = -Math.PI * 0.5;
        animGroup.add(pin);
    }
    pinGeo.dispose();

    // ---- 6. Asymmetric Side Hardware (HV Quick-Charge Port + Relief Valve) & Bolts ----
    const sidePortGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.020 * S, 0.018 * S], [0.014 * S, 0.024 * S], [0, 0.024 * S]
    ], 12));
    const chargePort = markNamedPart(makeMesh('cell_side_charge_port', sidePortGeo, matBrass));
    chargePort.position.set(L.capW * 0.44 - 0.006 * S, L.totalH - L.topRubberH - L.topMetalH * 0.5, 0);
    chargePort.rotation.z = -Math.PI * 0.5;
    animGroup.add(chargePort);
    sidePortGeo.dispose();

    const valveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.016 * S, 0.012 * S], [0.011 * S, 0.018 * S], [0, 0.018 * S]
    ], 8));
    const reliefValve = markNamedPart(makeMesh('cell_pressure_valve', valveGeo, matMetal));
    reliefValve.position.set(-(L.capW * 0.44 - 0.006 * S), L.totalH - L.topRubberH - L.topMetalH * 0.5, 0);
    reliefValve.rotation.z = Math.PI * 0.5;
    animGroup.add(reliefValve);
    valveGeo.dispose();

    const boltGeo = makeLatheProfile([
        [0, 0], [0.010 * S, 0], [0.010 * S, 0.008 * S], [0.007 * S, 0.010 * S], [0, 0.010 * S]
    ], 6);
    const boltOff = L.capW * 0.36;
    for (let i = 0; i < 4; i++) {
        const sx = i % 2 === 0 ? 1 : -1;
        const sz = i < 2 ? 1 : -1;
        const boltTop = makeMesh(`cell_top_bolt_${i + 1}`, boltGeo, matMetal);
        boltTop.position.set(sx * boltOff, L.totalH - 0.003 * S, sz * boltOff);
        animGroup.add(boltTop);
    }
    boltGeo.dispose();

    // ---- 7. Optional External Roll Cage, Side Guards & Carry Handle ----
    if (hasRollCage) {
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), sn = Math.sin(ang);
            const rAnchor = L.rCollar * 0.94;
            const rMid = L.rCage;
            const ribPts = [
                [c * rAnchor, L.chamberBotY - 0.010 * S, sn * rAnchor],
                [c * rMid, L.chamberBotY + 0.024 * S, sn * rMid],
                [c * rMid, L.chamberTopY - 0.024 * S, sn * rMid],
                [c * rAnchor, L.chamberTopY + 0.010 * S, sn * rAnchor]
            ];
            const ribGeo = makeTaperedTube(ribPts, 0.009 * S, 12, 8, { profile: 'round' });
            animGroup.add(markNamedPart(makeMesh(`cell_cage_strut_${i + 1}`, ribGeo, matMetal)));
            ribGeo.dispose();
        }

        for (const [sideIdx, sx] of [-1, 1].entries()) {
            const guardPts = [];
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const a = (sx > 0 ? -Math.PI * 0.25 : Math.PI * 0.75) + t * Math.PI * 0.5;
                guardPts.push([Math.cos(a) * (L.rCage + 0.003 * S), L.coreCenterY, Math.sin(a) * (L.rCage + 0.003 * S)]);
            }
            const guardGeo = makeTaperedTube(guardPts, 0.0085 * S, 10, 8, { profile: 'strap' });
            animGroup.add(makeMesh(`cell_side_guard_${sideIdx + 1}`, guardGeo, matFrame));
            guardGeo.dispose();
        }

        const hx = L.capW * 0.34;
        const hy0 = L.totalH - 0.010 * S;
        const hyTop = L.totalH + L.handleArchH;
        const handlePts = [
            [-hx, hy0, 0],
            [-hx * 0.96, hyTop - 0.012 * S, 0],
            [-hx * 0.65, hyTop, 0],
            [hx * 0.65, hyTop, 0],
            [hx * 0.96, hyTop - 0.012 * S, 0],
            [hx, hy0, 0]
        ];
        const handleGeo = makeTaperedTube(handlePts, 0.009 * S, 18, 8, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('cell_carry_handle', handleGeo, matMetal)));
        handleGeo.dispose();

        const gripLen = hx * 1.15;
        const gripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -gripLen * 0.5],
            [0.013 * S, -gripLen * 0.5],
            [0.015 * S, -gripLen * 0.35],
            [0.015 * S, gripLen * 0.35],
            [0.013 * S, gripLen * 0.5],
            [0, gripLen * 0.5]
        ], 12));
        const gripSleeve = markNamedPart(makeMesh('cell_handle_grip', gripGeo, matFrame));
        gripSleeve.position.set(0, hyTop, 0);
        gripSleeve.rotation.z = -Math.PI * 0.5;
        animGroup.add(gripSleeve);
        gripGeo.dispose();
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('pickup_center', animGroup, [0, L.coreCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_energy_cell_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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