// Asset: fuel_cell_battery | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Role: Portable Hydrogen Fuel Cell Battery (scifi_trooper / powerup_relic) with spinning core_pivot & hinged carry bail.
// Surfaces: Matte rubber shock bumpers (0.86) -> composite shell (0.44) -> brushed steel/brass (0.24-0.26) -> glass (0.08).

export const meta = {
    id: 'fuel_cell_battery',
    name: 'Hydrogen Fuel Cell Battery',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'energy_cell', 'power_source'],
    sceneTags: ['fuel_cell', 'battery', 'energy_core', 'powerup', 'pickup', 'scifi', 'green_energy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clean_cyan', options: ['clean_cyan', 'hazard_amber', 'plasma_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chargeLevel: { type: 'number', group: 'proportion', default: 0.85, min: 0.25, max: 1.0, step: 0.05 },
        cellHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.02 },
        hasRollCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clean H2 Hero Cell', values: { colorway: 'clean_cyan', accentColor: '', chargeLevel: 0.85, cellHeight: 0.44, hasRollCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Cell', values: { colorway: 'hazard_amber', accentColor: '', chargeLevel: 0.40, cellHeight: 0.34, hasRollCage: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Overcharged Heavy Cell', values: { colorway: 'clean_cyan', accentColor: '', chargeLevel: 1.0, cellHeight: 0.56, hasRollCage: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Night Active Core', values: { colorway: 'clean_cyan', accentColor: '#00E5FF', chargeLevel: 0.90, cellHeight: 0.46, hasRollCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Plasma Module', values: { colorway: 'plasma_magenta', accentColor: '#FF3B6B', chargeLevel: 0.65, cellHeight: 0.42, hasRollCage: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['portable_charging_dock', 'hydrogen_refuel_canister', 'industrial_battery_rack', 'plasma_power_capacitor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeTaperedTube, makeCogPoints,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clean_cyan', 'hazard_amber', 'plasma_magenta'], 'clean_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chargeLevel = clamp(options.chargeLevel, 0.25, 1.0, 0.85);
    const cellHeight = clamp(options.cellHeight, 0.34, 0.56, 0.44);
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, chargeLevel, cellHeight, hasRollCage, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        roleHint: 'scifi_trooper'
    });

    const PALETTES = {
        clean_cyan: { primary: '#E8EEF2', trim: '#353D47', metal: '#B8C4D0', brass: '#D4A24C', core: '#00E5FF', dark: '#252B33' },
        hazard_amber: { primary: '#E69F28', trim: '#2F353E', metal: '#AEB9C6', brass: '#D4A24C', core: '#FF9E2C', dark: '#232830' },
        plasma_magenta: { primary: '#5B6478', trim: '#2B303A', metal: '#C4CFD9', brass: '#D9AE5A', core: '#FF3B6B', dark: '#1F242C' }
    };
    const pal = PALETTES[colorway] || PALETTES.clean_cyan;
    const coreHex = resolveHex(accentColor, pal.core);

    const totalH = cellHeight * S;
    const baseH = 0.084 * S;
    const topCapH = 0.086 * S;
    const chamberH = Math.max(0.14 * S, totalH - baseH - topCapH);

    const L = strictLayout({
        S,
        totalH,
        baseH,
        topCapH,
        chamberBotY: baseH,
        chamberTopY: baseH + chamberH,
        chamberH,
        rBody: 0.116 * S,
        rFoot: 0.128 * S,
        rGlass: 0.092 * S,
        rCore: 0.056 * S,
        rCage: 0.118 * S,
        rGauge: 0.026 * S,
        rTerminal: 0.018 * S,
        chargeLevel,
        hasRollCage
    });

    const matPrimary = makeMat('mat_cell_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.08,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_cell_rubber', 'secondary_trim', {
        color: pal.trim, roughness: 0.86, metalness: 0.02,
        microKind: 'rubber', weathering: 'subtle'
    });
    const matDark = makeMat('mat_cell_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.72, metalness: 0.12,
        microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_cell_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_cell_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_cell_glass', 'glass_clear', {
        color: '#D8F4FF', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_cell_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.06,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matTelemetryDecal = makeCanvasDecal('mat_cell_telemetry_decal', (ctx, w, h) => {
        ctx.fillStyle = '#121821';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B4859';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);

        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('H2 FUEL CELL', 28, 56, w - 56);

        ctx.fillStyle = coreHex;
        ctx.font = 'bold 28px monospace';
        const pct = Math.round(L.chargeLevel * 100);
        ctx.fillText(`CHG ${pct}%`, 28, 96, w - 56);

        const bars = 6;
        const litBars = Math.max(1, Math.round(L.chargeLevel * bars));
        const barW = (w - 86) / bars;
        for (let i = 0; i < bars; i++) {
            const bx = 28 + i * (barW + 6);
            ctx.fillStyle = i < litBars ? coreHex : '#26303D';
            ctx.fillRect(bx, 118, barW, 56);
        }

        ctx.fillStyle = '#8FA1B3';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('48V DC // 120Ah // ISO-H2', 28, h - 30, w - 56);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.05,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.65 : 0.18,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.65
    });

    const matGaugeDecal = makeCanvasDecal('mat_cell_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#F3F6FA';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#2A3340';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, r - 6, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = 14;
        ctx.strokeStyle = '#3B8C5A';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, Math.PI * 0.78, Math.PI * 1.65);
        ctx.stroke();

        ctx.strokeStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, Math.PI * 1.65, Math.PI * 1.98);
        ctx.stroke();

        ctx.strokeStyle = '#D93B4B';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, Math.PI * 1.98, Math.PI * 2.22);
        ctx.stroke();

        ctx.fillStyle = '#1E2530';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.48, w * 0.5);

        const needleAng = Math.PI * (0.82 + L.chargeLevel * 1.32);
        ctx.strokeStyle = '#D93B4B';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(needleAng) * r * 0.64, cy + Math.sin(needleAng) * r * 0.64);
        ctx.stroke();

        ctx.fillStyle = '#2A3340';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.24, metalness: 0.04
    });

    const matRearPlateDecal = makeCanvasDecal('mat_cell_rear_decal', (ctx, w, h) => {
        ctx.fillStyle = '#232A34';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E69F28';
        ctx.fillRect(0, 0, w, 46);
        ctx.fillStyle = '#1B2028';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CAUTION // PRESSURIZED H2', w * 0.5, 34, w - 24);

        ctx.fillStyle = '#D8E2EC';
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('UNIT: FC-09-MK4', 24, 96, w - 48);
        ctx.fillText('MAX:  350 BAR', 24, 134, w - 48);
        ctx.fillText('VENT: AUTO RELIEF', 24, 172, w - 48);

        for (let i = 0; i < 16; i++) {
            const bw = (i % 3 === 0) ? 10 : 5;
            ctx.fillStyle = '#9BAAB8';
            ctx.fillRect(24 + i * 26, h - 54, bw, 32);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.42, metalness: 0.10
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clean_cyan;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_cell_primary) matByName.mat_cell_primary.color.set(p.primary);
        if (matByName.mat_cell_rubber) matByName.mat_cell_rubber.color.set(p.trim);
        if (matByName.mat_cell_dark) matByName.mat_cell_dark.color.set(p.dark);
        if (matByName.mat_cell_metal) matByName.mat_cell_metal.color.set(p.metal);
        if (matByName.mat_cell_brass) matByName.mat_cell_brass.color.set(p.brass);
        if (matByName.mat_cell_core) {
            matByName.mat_cell_core.color.set(g);
            setDayEmissive(matByName.mat_cell_core, g, 0.42);
            setNightEmissive(matByName.mat_cell_core, g, 1.45);
        }
        if (matByName.mat_cell_telemetry_decal) {
            setDayEmissive(matByName.mat_cell_telemetry_decal, '#FFFFFF', 0.18);
            setNightEmissive(matByName.mat_cell_telemetry_decal, '#FFFFFF', 0.65);
        }
    });

    // ---- 1. Base Plinth, Docking Pad & Rubber Shock Feet ----
    const basePlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBody * 0.94, 0], [L.rBody * 1.02, 0.014 * S],
        [L.rBody * 1.02, L.baseH * 0.62], [L.rBody * 0.94, L.baseH * 0.78],
        [L.rGlass * 1.06, L.baseH * 0.84], [L.rGlass * 1.06, L.baseH + 0.008 * S],
        [0, L.baseH + 0.008 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('cell_base_plinth', basePlinthGeo, matPrimary)));
    basePlinthGeo.dispose();

    const baseRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH * 0.68], [L.rBody * 1.06, L.baseH * 0.68],
        [L.rBody * 1.08, L.baseH * 0.82], [L.rBody * 1.02, L.baseH * 0.96],
        [0, L.baseH * 0.96]
    ], 20));
    animGroup.add(makeMesh('cell_base_flange', baseRimGeo, matMetal));
    baseRimGeo.dispose();

    const footGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.056 * S, 0.010 * S, 2, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const foot = makeMesh(`cell_rubber_foot_${i + 1}`, footGeo, matTrim);
        foot.position.set(Math.cos(ang) * L.rBody * 0.84, 0.018 * S, Math.sin(ang) * L.rBody * 0.84);
        foot.rotation.y = ang + Math.PI * 0.25;
        animGroup.add(foot);
    }
    footGeo.dispose();

    // Front recessed docking port on base plinth
    const dockPortGeo = makeRecessedPanel(0.088 * S, 0.038 * S, 0.024 * S, 0.009 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' });
    const dockPort = makeMesh('cell_dock_port', dockPortGeo, matDark);
    dockPort.position.set(0, L.baseH * 0.36, L.rBody * 0.96);
    animGroup.add(dockPort);
    dockPortGeo.dispose();

    const dockPinGeo = makeLatheProfile([
        [0, 0], [0.007 * S, 0], [0.007 * S, 0.016 * S], [0.004 * S, 0.020 * S], [0, 0.020 * S]
    ], 10);
    for (const [idx, sx] of [-1, 1].entries()) {
        const pin = makeMesh(`cell_dock_pin_${idx + 1}`, dockPinGeo, matBrass);
        pin.rotation.x = Math.PI * 0.5;
        pin.position.set(sx * 0.020 * S, L.baseH * 0.36, L.rBody * 0.96);
        animGroup.add(pin);
    }
    dockPinGeo.dispose();

    // ---- 2. Central Containment Chamber & Spinning Energy Core ----
    const glassGeo = makeLatheProfile([
        [0, L.chamberBotY - 0.004 * S], [L.rGlass, L.chamberBotY - 0.004 * S],
        [L.rGlass, L.chamberTopY + 0.004 * S], [0, L.chamberTopY + 0.004 * S]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('cell_glass_chamber', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // Inner bulkheads sealing top and bottom of glass chamber
    const bulkheadGeo = makeLatheProfile([
        [0, 0], [L.rGlass * 0.92, 0], [L.rGlass * 0.92, 0.016 * S], [0, 0.016 * S]
    ], 18);
    const botBulkhead = makeMesh('cell_chamber_floor', bulkheadGeo, matDark);
    botBulkhead.position.set(0, L.chamberBotY, 0);
    animGroup.add(botBulkhead);

    const topBulkhead = makeMesh('cell_chamber_ceiling', bulkheadGeo, matDark);
    topBulkhead.position.set(0, L.chamberTopY - 0.016 * S, 0);
    animGroup.add(topBulkhead);
    bulkheadGeo.dispose();

    // Articulated core_pivot for continuous slow spin / pulse
    const coreCenterY = L.chamberBotY + L.chamberH * 0.5;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    });
    markNamedPart(corePivot);

    const usableCoreH = L.chamberH - 0.036 * S;
    const coreColH = Math.max(0.05 * S, usableCoreH * (0.28 + 0.68 * L.chargeLevel));
    const coreBotLocalY = -usableCoreH * 0.5;
    const coreTopLocalY = coreBotLocalY + coreColH;

    // Central glowing opaque fuel core column
    const coreColGeo = makeLatheProfile([
        [0, coreBotLocalY], [L.rCore * 0.88, coreBotLocalY],
        [L.rCore, coreBotLocalY + 0.012 * S], [L.rCore, coreTopLocalY - 0.012 * S],
        [L.rCore * 0.86, coreTopLocalY], [0, coreTopLocalY]
    ], 18);
    corePivot.add(markNamedPart(makeMesh('cell_core_column', coreColGeo, matCore, false)));
    coreColGeo.dispose();

    // Central structural cathode rod running full height of chamber
    const spindleGeo = makeLatheProfile([
        [0, -usableCoreH * 0.52], [L.rCore * 0.34, -usableCoreH * 0.52],
        [L.rCore * 0.34, usableCoreH * 0.52], [0, usableCoreH * 0.52]
    ], 12);
    corePivot.add(makeMesh('cell_core_spindle', spindleGeo, matMetal));
    spindleGeo.dispose();

    // Stacked electrode collector plates along the core
    const plateCount = 4;
    const plateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCore * 0.94, -0.004 * S], [L.rCore * 1.24, -0.003 * S],
        [L.rCore * 1.24, 0.003 * S], [L.rCore * 0.94, 0.004 * S]
    ], 16));
    for (let i = 0; i < plateCount; i++) {
        const u = (i + 1) / (plateCount + 1);
        const py = -usableCoreH * 0.44 + u * usableCoreH * 0.88;
        const plate = makeMesh(`cell_electrode_plate_${i + 1}`, plateGeo, i % 2 === 0 ? matBrass : matMetal);
        plate.position.set(0, py, 0);
        corePivot.add(plate);
    }
    plateGeo.dispose();

    // Helical catalyst coil wrapping the core inside the glass
    const coilPts = [];
    const coilSamples = 28;
    const coilR = L.rCore * 1.32;
    for (let i = 0; i <= coilSamples; i++) {
        const t = i / coilSamples;
        const ang = t * Math.PI * 5.0;
        const cy = -usableCoreH * 0.42 + t * usableCoreH * 0.84;
        coilPts.push([Math.cos(ang) * coilR, cy, Math.sin(ang) * coilR]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.0042 * S, 28, 6, { profile: 'round' });
    corePivot.add(makeMesh('cell_catalyst_coil', coilGeo, matBrass));
    coilGeo.dispose();

    // ---- 3. Top Terminal Cap, Polarity Posts & Relief Valve ----
    const topFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.chamberTopY - 0.004 * S], [L.rBody * 1.02, L.chamberTopY - 0.004 * S],
        [L.rBody * 1.08, L.chamberTopY + 0.012 * S], [L.rBody * 1.06, L.chamberTopY + 0.028 * S],
        [0, L.chamberTopY + 0.028 * S]
    ], 20));
    animGroup.add(makeMesh('cell_top_flange', topFlangeGeo, matMetal));
    topFlangeGeo.dispose();

    const topCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.chamberTopY + 0.022 * S], [L.rBody * 1.00, L.chamberTopY + 0.022 * S],
        [L.rBody * 0.98, L.totalH - 0.014 * S], [L.rBody * 0.86, L.totalH],
        [0, L.totalH]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('cell_top_cap', topCapGeo, matPrimary)));
    topCapGeo.dispose();

    // Top rubber bumper ring
    const topBumperGeo = makeLatheProfile([
        [L.rBody * 0.88, L.totalH - 0.022 * S], [L.rBody * 1.04, L.totalH - 0.020 * S],
        [L.rBody * 1.02, L.totalH - 0.004 * S], [L.rBody * 0.84, L.totalH - 0.004 * S]
    ], 20);
    animGroup.add(makeMesh('cell_top_bumper', topBumperGeo, matTrim));
    topBumperGeo.dispose();

    // Twin positive/negative terminal posts on top-down deck
    const insulatorGeo = makeLatheProfile([
        [0, 0], [L.rTerminal * 1.45, 0], [L.rTerminal * 1.32, 0.014 * S], [0, 0.014 * S]
    ], 14);
    const postGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.010 * S], [L.rTerminal * 0.92, 0.010 * S], [L.rTerminal * 0.98, 0.028 * S],
        [L.rTerminal * 0.78, 0.036 * S], [0, 0.036 * S]
    ], 14));
    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = sx > 0 ? 'pos' : 'neg';
        const tx = sx * L.rBody * 0.44;
        const ins = makeMesh(`cell_term_insulator_${tag}`, insulatorGeo, idx === 1 ? matCore : matDark);
        ins.position.set(tx, L.totalH - 0.004 * S, 0.010 * S);
        animGroup.add(ins);

        const post = makeMesh(`cell_term_post_${tag}`, postGeo, matBrass);
        post.position.set(tx, L.totalH - 0.004 * S, 0.010 * S);
        animGroup.add(post);
    }
    insulatorGeo.dispose();
    postGeo.dispose();

    // Central pressure relief valve wheel on top deck
    const valvePts = makeCogPoints(8, 0.026 * S, 0.019 * S, 0.48);
    const valveGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(valvePts, 0.010 * S, 0.002 * S, { axis: 'y' }));
    const valve = makeMesh('cell_top_relief_valve', valveGeo, matMetal);
    valve.position.set(0, L.totalH + 0.010 * S, -0.026 * S);
    animGroup.add(valve);
    valveGeo.dispose();

    const valveStemGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.009 * S, 0.018 * S], [0, 0.018 * S]
    ], 10);
    const valveStem = makeMesh('cell_top_valve_stem', valveStemGeo, matBrass);
    valveStem.position.set(0, L.totalH - 0.004 * S, -0.026 * S);
    animGroup.add(valveStem);
    valveStemGeo.dispose();

    // ---- 4. Front Telemetry Pod & Side Circular Pressure Gauge ----
    const frontPodW = 0.098 * S;
    const frontPodH = 0.056 * S;
    const frontPodD = 0.024 * S;
    const frontPodGeo = makeRoundedBox(frontPodW, frontPodH, frontPodD, 0.006 * S, 2, 2.4);
    const frontPod = markNamedPart(makeMesh('cell_front_telemetry_pod', frontPodGeo, matDark));
    frontPod.position.set(0, L.chamberTopY + 0.044 * S, L.rBody * 0.96);
    animGroup.add(frontPod);
    frontPodGeo.dispose();

    mountSurfaceDecal('decal_front_telemetry', frontPod, matTelemetryDecal, [frontPodW * 0.86, frontPodH * 0.78], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Right side circular pressure gauge (+X face on top cap)
    const gaugeHousingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGauge * 1.18, 0], [L.rGauge * 1.24, 0.012 * S],
        [L.rGauge * 1.10, 0.020 * S], [0, 0.020 * S]
    ], 16));
    const gaugeHousing = makeMesh('cell_gauge_bezel', gaugeHousingGeo, matBrass);
    gaugeHousing.rotation.z = -Math.PI * 0.5;
    gaugeHousing.position.set(L.rBody * 0.94, L.chamberTopY + 0.044 * S, 0);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    // Zero-rotation extruded circular disc facing +X for clean circular decal mount
    const circlePts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        circlePts.push([Math.cos(a) * L.rGauge * 0.96, Math.sin(a) * L.rGauge * 0.96]);
    }
    const gaugeFaceGeo = makeBeveledExtrude(circlePts, 0.008 * S, 0.0015 * S, { axis: 'x' });
    const gaugeFace = makeMesh('cell_gauge_face', gaugeFaceGeo, matDark);
    gaugeFace.position.set(L.rBody * 0.94 + 0.019 * S, L.chamberTopY + 0.044 * S, 0);
    animGroup.add(gaugeFace);
    gaugeFaceGeo.dispose();

    mountSurfaceDecal('decal_pressure_gauge', gaugeFace, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045
    });

    // ---- 5. Back-3/4 Industrial Detail: Rear Heat-Sink, H2 Intake Valve & Spec Plate ----
    const rearPlateW = 0.094 * S;
    const rearPlateH = 0.052 * S;
    const rearPlateGeo = makeRoundedBox(rearPlateW, rearPlateH, 0.018 * S, 0.005 * S, 2, 2.4);
    const rearPlate = makeMesh('cell_rear_spec_plate', rearPlateGeo, matDark);
    rearPlate.position.set(0, L.chamberTopY + 0.044 * S, -L.rBody * 0.96);
    animGroup.add(rearPlate);
    rearPlateGeo.dispose();

    mountSurfaceDecal('decal_rear_spec_plate', rearPlate, matRearPlateDecal, [rearPlateW * 0.86, rearPlateH * 0.80], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Rear vertical heat-sink spine with cooling louver fins
    const rearSpineGeo = makeRoundedBox(0.052 * S, L.chamberH + 0.016 * S, 0.022 * S, 0.005 * S, 2, 2.3);
    const rearSpine = makeMesh('cell_rear_heatsink_spine', rearSpineGeo, matTrim);
    rearSpine.position.set(0, coreCenterY, -(L.rGlass + 0.016 * S));
    animGroup.add(rearSpine);
    rearSpineGeo.dispose();

    const finGeo = makeRoundedBox(0.064 * S, 0.008 * S, 0.018 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const fy = L.chamberBotY + L.chamberH * (0.34 + i * 0.14);
        const fin = makeMesh(`cell_rear_cooling_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(0, fy, -(L.rGlass + 0.024 * S));
        fin.rotation.x = 0.22;
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Rear quick-disconnect H2 refuel port
    const h2PortGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.014 * S],
        [0.013 * S, 0.018 * S], [0.013 * S, 0.028 * S], [0, 0.028 * S]
    ], 12));
    const h2Port = makeMesh('cell_rear_h2_port', h2PortGeo, matBrass);
    h2Port.rotation.x = -Math.PI * 0.5;
    h2Port.position.set(0, L.baseH + L.chamberH * 0.18, -(L.rGlass + 0.020 * S));
    animGroup.add(h2Port);
    h2PortGeo.dispose();

    // ---- 6. Structure Knob: Armored Roll-Cage + Hinged Carry Handle vs Sleek Tie-Rods ----
    if (L.hasRollCage) {
        const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const rRail = L.rCage;

            const railPts = [
                [c * (rRail - 0.014 * S), L.baseH * 0.72, s * (rRail - 0.014 * S)],
                [c * rRail, L.chamberBotY + 0.012 * S, s * rRail],
                [c * rRail, L.chamberTopY - 0.012 * S, s * rRail],
                [c * (rRail - 0.014 * S), L.chamberTopY + 0.032 * S, s * (rRail - 0.014 * S)]
            ];
            const railGeo = makeTaperedTube(railPts, 0.011 * S, 12, 8, { profile: 'rect', squareness: 0.75 });
            animGroup.add(makeMesh(`cell_cage_rail_${i + 1}`, railGeo, matTrim));
            railGeo.dispose();

            for (const [bIdx, by] of [L.chamberBotY + 0.014 * S, L.chamberTopY - 0.014 * S].entries()) {
                const clampBracket = makeMesh(
                    `cell_cage_bracket_${i + 1}_${bIdx + 1}`,
                    makeRoundedBox(0.028 * S, 0.020 * S, 0.028 * S, 0.004 * S, 1, 2.4),
                    matMetal
                );
                clampBracket.position.set(c * (rRail - 0.006 * S), by, s * (rRail - 0.006 * S));
                clampBracket.rotation.y = -ang;
                animGroup.add(clampBracket);

                const rivet = makeMesh(`cell_cage_rivet_${i + 1}_${bIdx + 1}`, rivetGeo, matBrass);
                rivet.position.set(c * (rRail + 0.006 * S), by, s * (rRail + 0.006 * S));
                animGroup.add(rivet);
            }
        }
        rivetGeo.dispose();

        // Side guard cross-bars on left (-X) and right (+X) keeping front sight-window clear
        for (const [idx, sx] of [-1, 1].entries()) {
            const barPts = [];
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const a = (sx > 0 ? -Math.PI * 0.25 : Math.PI * 0.75) + t * Math.PI * 0.5;
                barPts.push([Math.cos(a) * L.rCage, coreCenterY, Math.sin(a) * L.rCage]);
            }
            const barGeo = makeTaperedTube(barPts, 0.008 * S, 10, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`cell_side_guard_bar_${idx + 1}`, barGeo, matMetal));
            barGeo.dispose();
        }

        // Hinged top carry bail handle
        const handlePivot = mountPivotAtLocal('handle_pivot', animGroup, [0, L.totalH - 0.012 * S, 0], {
            role: 'carry_handle',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-85, 85] }
        });
        markNamedPart(handlePivot);
        const handleOffset = makeOffsetGroup(handlePivot, 'handle_rest_offset', { rot: [-0.28, 0, 0] });

        const hSpan = L.rBody * 0.96;
        const hLift = 0.072 * S;
        const bailPts = [
            [-hSpan, 0, 0],
            [-hSpan * 0.98, hLift * 0.72, 0],
            [-hSpan * 0.72, hLift, 0],
            [hSpan * 0.72, hLift, 0],
            [hSpan * 0.98, hLift * 0.72, 0],
            [hSpan, 0, 0]
        ];
        const bailGeo = makeTaperedTube(bailPts, 0.0085 * S, 16, 8, { profile: 'round' });
        handleOffset.add(makeMesh('cell_carry_bail', bailGeo, matMetal));
        bailGeo.dispose();

        const gripGeo = makeRoundedBox(hSpan * 1.10, 0.024 * S, 0.026 * S, 0.009 * S, 2, 2.5);
        const grip = makeMesh('cell_carry_grip', gripGeo, matTrim);
        grip.position.set(0, hLift, 0);
        handleOffset.add(grip);
        gripGeo.dispose();

        const hingeKnuckleGeo = makeLatheProfile([
            [0, -0.010 * S], [0.014 * S, -0.010 * S], [0.014 * S, 0.010 * S], [0, 0.010 * S]
        ], 12);
        for (const [idx, sx] of [-1, 1].entries()) {
            const kn = makeMesh(`cell_handle_hinge_${idx + 1}`, hingeKnuckleGeo, matBrass);
            kn.rotation.z = Math.PI * 0.5;
            kn.position.set(sx * hSpan, 0, 0);
            handleOffset.add(kn);
        }
        hingeKnuckleGeo.dispose();
    } else {
        // Bare laboratory module: 4 sleek vertical tension tie-rods tucked close to flanges
        const rodGeo = makeLatheProfile([
            [0, L.chamberBotY - 0.006 * S], [0.0055 * S, L.chamberBotY - 0.006 * S],
            [0.0055 * S, L.chamberTopY + 0.006 * S], [0, L.chamberTopY + 0.006 * S]
        ], 8);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const rod = makeMesh(`cell_tension_rod_${i + 1}`, rodGeo, matMetal);
            rod.position.set(Math.cos(ang) * (L.rGlass + 0.013 * S), 0, Math.sin(ang) * (L.rGlass + 0.013 * S));
            animGroup.add(rod);
        }
        rodGeo.dispose();
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('pipe_port_rear', animGroup, [0, L.baseH + L.chamberH * 0.18, -(L.rGlass + 0.048 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_fuel_cell_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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