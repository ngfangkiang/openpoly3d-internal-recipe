// Asset: sewer_metal_grate_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 6m modular industrial sewer metal grate bridge with steel arch ribs, recessed grate bays, flanking conduit pipes, and bulkhead beacons.
export const meta = {
    id: 'sewer_metal_grate_bridge',
    name: 'Sewer Metal Grate Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'walkable_bridge'],
    sceneTags: ['bridge', 'sewer', 'grate', 'metal', 'industrial', 'culvert', 'drain', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'municipal_iron', options: ['municipal_iron', 'rust_foundry', 'bio_drain'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 0.90, min: 0.68, max: 1.14, step: 0.06 },
        grateBayCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasHandrail: { type: 'boolean', group: 'structure', default: true },
        hasSewerPipes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Municipal Sewer Bridge',
            values: { colorway: 'municipal_iron', accentColor: '', archHeight: 0.90, grateBayCount: 4, hasHandrail: true, hasSewerPipes: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Open Grate Span',
            values: { colorway: 'municipal_iron', accentColor: '', archHeight: 0.68, grateBayCount: 3, hasHandrail: false, hasSewerPipes: false, nightMode: false }
        },
        grand_max: {
            label: 'High Vaulted Foundry Span',
            values: { colorway: 'rust_foundry', accentColor: '', archHeight: 1.14, grateBayCount: 5, hasHandrail: true, hasSewerPipes: true, nightMode: false }
        },
        night_or_state: {
            label: 'Bio-Drain Night Crossing',
            values: { colorway: 'bio_drain', accentColor: '#00E5FF', archHeight: 0.96, grateBayCount: 4, hasHandrail: true, hasSewerPipes: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Rusty Guarded Walkway',
            values: { colorway: 'rust_foundry', accentColor: '#FF9E2C', archHeight: 0.84, grateBayCount: 4, hasHandrail: true, hasSewerPipes: false, nightMode: false }
        }
    },
    relatedAssets: [
        'sewer_stone_culvert_tunnel',
        'sewer_sluice_gate_wall',
        'industrial_catwalk_stairs',
        'sewer_drain_pipe_prop'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['municipal_iron', 'rust_foundry', 'bio_drain'], 'municipal_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.68, 1.14, 0.90);
    const grateBayCount = clampInt(options.grateBayCount, 3, 5, 4);
    const hasHandrail = options.hasHandrail !== undefined ? Boolean(options.hasHandrail) : true;
    const hasSewerPipes = options.hasSewerPipes !== undefined ? Boolean(options.hasSewerPipes) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, grateBayCount, hasHandrail, hasSewerPipes, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        municipal_iron: {
            stone: '#6B737D', steel: '#A8B6C4', iron: '#3A424D',
            hazard: '#D89B32', brass: '#D4A24C', water: '#2A4D45', glow: '#FF9E2C'
        },
        rust_foundry: {
            stone: '#6E665E', steel: '#9C8C7E', iron: '#4A362C',
            hazard: '#C85A32', brass: '#C99642', water: '#3B4230', glow: '#FF8424'
        },
        bio_drain: {
            stone: '#4F5A62', steel: '#8EA2B2', iron: '#2B353E',
            hazard: '#3B9E74', brass: '#BFA254', water: '#1E5E56', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.municipal_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deckThick = 0.22;
    const snap = 6.0;
    const pierDepth = 0.86;
    const clearSpan = snap - pierDepth * 2;
    const bridgeW = 3.20;
    const stringerW = 0.28;
    const innerW = bridgeW - stringerW * 2;

    const L = strictLayout({
        snap,
        bridgeW,
        stringerW,
        innerW,
        deckTopY: archHeight,
        deckThick,
        deckBotY: archHeight - deckThick,
        pierDepth,
        pierCenterZ: snap * 0.5 - pierDepth * 0.5,
        clearSpan,
        curbW: 0.16,
        curbH: 0.10,
        thresholdD: 0.36,
        railH: 0.94,
        rPost: 0.036,
        rRail: 0.032,
        rPipe: 0.115,
        rValve: 0.16,
        grateBayCount,
        hasHandrail,
        hasSewerPipes
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matStone = makeMat('mat_sewer_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_grate_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal', weathering: 'subtle'
    });
    const matIron = makeMat('mat_iron_frame', 'secondary_trim', {
        color: pal.iron, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78, microKind: 'metal', weathering: 'subtle'
    });
    const matHazard = makeMat('mat_hazard_paint', 'primary_surface', {
        color: pal.hazard, roughness: 0.56, metalness: 0.10, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_brass_valve', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matWater = makeMat('mat_sewer_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.14, transparent: false
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matChevronDecal = makeCanvasDecal('mat_threshold_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#2B313A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        const stripeW = w / 10;
        for (let i = -2; i < 12; i += 2) {
            ctx.beginPath();
            ctx.moveTo(i * stripeW, 0);
            ctx.lineTo((i + 1) * stripeW, 0);
            ctx.lineTo((i + 1) * stripeW + h * 0.45, h);
            ctx.lineTo(i * stripeW + h * 0.45, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#1B2026';
        ctx.lineWidth = 6;
        ctx.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 512, height: 128, roughness: 0.58, metalness: 0.14, transparent: false, polygonOffset: true });

    const matSectorPlate = makeCanvasDecal('mat_sector_stencil', (ctx, w, h) => {
        ctx.fillStyle = '#2A3038';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(22, 22, w - 44, 34);
        ctx.fillStyle = '#1C2127';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DRAINWAY SPAN', w * 0.5, 39, w - 60);
        ctx.fillStyle = '#E6EDF5';
        ctx.font = 'bold 54px monospace';
        ctx.fillText('SEC-04', w * 0.5, h * 0.62, w - 56);
        ctx.fillStyle = '#9BA8B8';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('LOAD MAX 4.5T', w * 0.5, h - 30, w - 56);
    }, { width: 256, height: 256, roughness: 0.50, metalness: 0.22, transparent: false, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.municipal_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sewer_stone) matByName.mat_sewer_stone.color.set(p.stone);
        if (matByName.mat_grate_steel) matByName.mat_grate_steel.color.set(p.steel);
        if (matByName.mat_iron_frame) matByName.mat_iron_frame.color.set(p.iron);
        if (matByName.mat_hazard_paint) matByName.mat_hazard_paint.color.set(p.hazard);
        if (matByName.mat_brass_valve) matByName.mat_brass_valve.color.set(p.brass);
        if (matByName.mat_sewer_water) matByName.mat_sewer_water.color.set(p.water);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // 1. Primary: Stone Abutment Piers, Sewer Channel Bed & Runoff Water Strip
    const pierH = L.deckBotY + 0.025;
    const pierW = L.bridgeW + 0.28;
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(pierW, pierH, L.pierDepth, 0.024, { segments: 2, smoothness: smooth, flatAxes: ['z'] }));
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(pierW + 0.14, 0.11, L.pierDepth - 0.02, 0.018, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(pierW + 0.08, 0.09, L.pierDepth - 0.04, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'south' : 'north';
        const pz = sgn * L.pierCenterZ;
        const pier = markNamedPart(makeMesh(`bridge_abutment_${tag}`, pierGeo, matStone));
        pier.position.set(0, pierH * 0.5, pz);
        animGroup.add(pier);

        const plinth = makeMesh(`bridge_pier_plinth_${tag}`, plinthGeo, matStone);
        plinth.position.set(0, 0.055, pz);
        animGroup.add(plinth);

        const cap = makeMesh(`bridge_pier_cap_${tag}`, capGeo, matIron);
        cap.position.set(0, L.deckBotY - 0.03, pz);
        animGroup.add(cap);
    }
    pierGeo.dispose(); plinthGeo.dispose(); capGeo.dispose();

    const channelBed = markNamedPart(makeMesh('sewer_channel_bed', makeRoundedBox(pierW + 0.36, 0.06, L.clearSpan - 0.04, 0.012, 1, smooth), matStone));
    channelBed.position.set(0, 0.03, 0);
    animGroup.add(channelBed);

    const waterStrip = markNamedPart(makeMesh('sewer_runoff_water', makeRoundedBox(pierW + 0.26, 0.036, L.clearSpan - 0.18, 0.008, 1, smooth), matWater, false));
    waterStrip.position.set(0, 0.072, 0);
    animGroup.add(waterStrip);

    // 2. Primary: Twin Steel Arch Under-Girders & Spandrel Bracing
    const archHalfZ = L.clearSpan * 0.5 + 0.08;
    const archCrownY = L.deckBotY - 0.02;
    const archSpringY = Math.max(0.14, L.deckBotY * 0.24);
    const archThick = 0.11;
    const archPts = [];
    const segArch = 10;
    for (let i = 0; i <= segArch; i++) {
        const t = i / segArch;
        const u = -archHalfZ + t * (archHalfZ * 2);
        const norm = u / archHalfZ;
        const yTop = archSpringY + (archCrownY - archSpringY) * (1 - norm * norm);
        archPts.push([u, yTop]);
    }
    for (let i = segArch; i >= 0; i--) {
        const t = i / segArch;
        const u = -archHalfZ + t * (archHalfZ * 2);
        const norm = u / archHalfZ;
        const yBot = archSpringY + (archCrownY - archSpringY) * (1 - norm * norm) - archThick;
        archPts.push([u, Math.max(0.08, yBot)]);
    }
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.16, 0.014, { axis: 'x', bevelSegments: 2 }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * (L.bridgeW * 0.5 - 0.22);
        const rib = markNamedPart(makeMesh(`bridge_arch_rib_${tag}`, archGeo, matIron));
        rib.position.set(ax, 0, 0);
        animGroup.add(rib);

        for (const sz of [-1.45, -0.75, 0.75, 1.45]) {
            const norm = sz / archHalfZ;
            const yArch = archSpringY + (archCrownY - archSpringY) * (1 - norm * norm) - archThick * 0.3;
            makeStrutBetween(`arch_spandrel_${tag}_${sz > 0 ? 'n' : 's'}_${Math.abs(Math.round(sz * 10))}`,
                [ax, yArch, sz], [ax, L.deckBotY + 0.02, sz], 0.036, matIron, { embed: 0.02, radialSeg: 8, parent: animGroup });
        }
    }
    archGeo.dispose();

    const braceX = L.bridgeW * 0.5 - 0.22;
    for (const bz of [-1.25, 1.25]) {
        const norm = bz / archHalfZ;
        const yBrace = archSpringY + (archCrownY - archSpringY) * (1 - norm * norm) - archThick * 0.4;
        makeStrutBetween(`under_cross_brace_${bz > 0 ? 'n' : 's'}`, [-braceX, yBrace, bz], [braceX, yBrace, bz], 0.034, matIron, { embed: 0.025, radialSeg: 8, parent: animGroup });
    }

    // 3. Primary: Main Deck Longitudinal I-Beam Stringers, Curbs & Threshold Plates
    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stringerW, L.deckThick, L.snap, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, L.snap, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
    const rivetGeo = makeRoundedBox(0.036, 0.044, 0.044, 0.008, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.bridgeW * 0.5 - L.stringerW * 0.5);
        const stringer = markNamedPart(makeMesh(`deck_stringer_${tag}`, stringerGeo, matIron));
        stringer.position.set(sx, L.deckBotY + L.deckThick * 0.5, 0);
        animGroup.add(stringer);

        const curb = markNamedPart(makeMesh(`deck_safety_curb_${tag}`, curbGeo, matHazard));
        curb.position.set(sgn * (L.bridgeW * 0.5 - L.curbW * 0.5 - 0.015), L.deckTopY + L.curbH * 0.5 - 0.01, 0);
        animGroup.add(curb);

        for (let r = 0; r < 6; r++) {
            const rz = -2.5 + r * 1.0;
            const riv = makeMesh(`stringer_rivet_${tag}_${r + 1}`, rivetGeo, matSteel);
            riv.position.set(sgn * (L.bridgeW * 0.5 + 0.006), L.deckBotY + L.deckThick * 0.5, rz);
            animGroup.add(riv);
        }
    }
    stringerGeo.dispose(); curbGeo.dispose(); rivetGeo.dispose();

    const threshGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.016, L.deckThick - 0.012, L.thresholdD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'south' : 'north';
        const tz = sgn * (L.snap * 0.5 - L.thresholdD * 0.5);
        const plate = markNamedPart(makeMesh(`deck_threshold_${tag}`, threshGeo, matSteel));
        plate.position.set(0, L.deckTopY - (L.deckThick - 0.012) * 0.5, tz);
        animGroup.add(plate);
        mountSurfaceDecal(`decal_chevron_${tag}`, plate, matChevronDecal, [L.innerW * 0.86, L.thresholdD * 0.58], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: false
        });
    }
    threshGeo.dispose();

    // 4. Secondary: Recessed Metal Grate Bays & Interlocking Steel Grating Bars
    const grateSpan = L.snap - L.thresholdD * 2;
    const bearerD = 0.095;
    const bayStep = grateSpan / L.grateBayCount;
    const bayD = bayStep - bearerD;

    const bearerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.012, L.deckThick - 0.02, bearerD, 0.010, 1, smooth));
    for (let i = 0; i <= L.grateBayCount; i++) {
        const bz = -grateSpan * 0.5 + i * bayStep;
        if (i > 0 && i < L.grateBayCount) {
            const bearer = makeMesh(`deck_cross_bearer_${i}`, bearerGeo, matIron);
            bearer.position.set(0, L.deckTopY - (L.deckThick - 0.02) * 0.5 - 0.006, bz);
            animGroup.add(bearer);
        }
    }
    bearerGeo.dispose();

    const bayFrameGeo = makeRecessedPanel(L.innerW - 0.02, 0.072, bayD - 0.012, 0.055, 0.052, 0.006, { upAxis: '+y' });
    const longBarCount = 7;
    const crossBarCount = 3;
    const longBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.032, bayD - 0.06, 0.005, 1, 2.4));
    const crossBarGeo = makeRoundedBox(L.innerW - 0.09, 0.020, 0.030, 0.004, 1, 2.4);

    for (let b = 0; b < L.grateBayCount; b++) {
        const bayCenterZ = -grateSpan * 0.5 + (b + 0.5) * bayStep;
        const bayFrame = markNamedPart(makeMesh(`grate_bay_frame_${b + 1}`, bayFrameGeo, matIron));
        bayFrame.position.set(0, L.deckTopY - 0.048, bayCenterZ);
        animGroup.add(bayFrame);

        for (let j = 0; j < longBarCount; j++) {
            const lx = -L.innerW * 0.42 + (j / (longBarCount - 1)) * (L.innerW * 0.84);
            const lBar = makeMesh(`grate_long_bar_${b + 1}_${j + 1}`, longBarGeo, matSteel);
            lBar.position.set(lx, L.deckTopY - 0.016, bayCenterZ);
            animGroup.add(lBar);
        }
        for (let k = 0; k < crossBarCount; k++) {
            const cz = bayCenterZ - (bayD - 0.16) * 0.36 + (k / (crossBarCount - 1)) * ((bayD - 0.16) * 0.72);
            const cBar = makeMesh(`grate_cross_bar_${b + 1}_${k + 1}`, crossBarGeo, matSteel);
            cBar.position.set(0, L.deckTopY - 0.022, cz);
            animGroup.add(cBar);
        }
    }
    bayFrameGeo.dispose(); longBarGeo.dispose(); crossBarGeo.dispose();

    // 5. Secondary: Industrial Pipe Handrails & Bulkhead Beacons
    const curbTopY = L.deckTopY + L.curbH - 0.01;
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.07, 0], [0.075, 0.03], [0.05, 0.05], [0, 0.05]], 10);
    const lanternGlassGeo = makeLatheProfile([[0, 0], [0.046, 0.01], [0.052, 0.055], [0.046, 0.10], [0, 0.11]], 10);

    if (L.hasHandrail) {
        const postGeo = makeLatheProfile([
            [0, 0], [L.rPost * 1.65, 0], [L.rPost * 1.65, 0.045],
            [L.rPost, 0.06], [L.rPost, L.railH], [0, L.railH + 0.015]
        ], 10);
        const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRail * 2, L.rRail * 2, L.snap, L.rRail * 0.65, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
        const midRailGeo = makeRoundedBox(L.rRail * 1.5, L.rRail * 1.5, L.snap, L.rRail * 0.45, { segments: 1, smoothness: smooth, flatAxes: ['z'] });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * (L.bridgeW * 0.5 - L.curbW * 0.5 - 0.015);
            for (const pz of [-2.4, -0.8, 0.8, 2.4]) {
                const post = makeMesh(`handrail_post_${tag}_${pz > 0 ? 'n' : 's'}_${Math.abs(Math.round(pz * 10))}`, postGeo, matIron);
                post.position.set(rx, curbTopY - 0.02, pz);
                animGroup.add(post);
            }
            const topRail = markNamedPart(makeMesh(`handrail_top_${tag}`, topRailGeo, matSteel));
            topRail.position.set(rx, curbTopY + L.railH - 0.02, 0);
            animGroup.add(topRail);

            const midRail = makeMesh(`handrail_mid_${tag}`, midRailGeo, matSteel);
            midRail.position.set(rx, curbTopY + L.railH * 0.50, 0);
            animGroup.add(midRail);

            for (const lz of [-2.4, 2.4]) {
                const lTag = lz < 0 ? 's' : 'n';
                const cap = makeMesh(`lantern_base_${tag}_${lTag}`, lanternCapGeo, matIron);
                cap.position.set(rx, curbTopY + L.railH + 0.01, lz);
                animGroup.add(cap);

                const bulb = markNamedPart(makeMesh(`lantern_bulb_${tag}_${lTag}`, lanternGlassGeo, matGlow, false));
                bulb.position.set(rx, curbTopY + L.railH + 0.055, lz);
                animGroup.add(bulb);
            }
        }
        postGeo.dispose(); topRailGeo.dispose(); midRailGeo.dispose();
    } else {
        const bollardGeo = makeLatheProfile([[0, 0], [0.09, 0], [0.08, 0.22], [0.065, 0.26], [0, 0.27]], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (L.bridgeW * 0.5 - L.curbW * 0.5 - 0.015);
            for (const lz of [-2.4, 2.4]) {
                const lTag = lz < 0 ? 's' : 'n';
                const bol = makeMesh(`curb_bollard_${tag}_${lTag}`, bollardGeo, matIron);
                bol.position.set(bx, curbTopY - 0.02, lz);
                animGroup.add(bol);

                const bulb = markNamedPart(makeMesh(`bollard_beacon_${tag}_${lTag}`, lanternGlassGeo, matGlow, false));
                bulb.position.set(bx, curbTopY + 0.24, lz);
                animGroup.add(bulb);
            }
        }
        bollardGeo.dispose();
    }
    lanternCapGeo.dispose(); lanternGlassGeo.dispose();

    // 6. Tertiary: Flanking Sewer Conduit Pipes, Flange Collars & Asymmetric Brass Valve + Stencil Box
    if (L.hasSewerPipes) {
        const pipeGeo = makeTaperedTube([[0, 0, -L.snap * 0.5], [0, 0, 0], [0, 0, L.snap * 0.5]], L.rPipe, 8, 10);
        const flangeGeo = makeLatheProfile([
            [0, -0.032], [L.rPipe * 1.38, -0.032], [L.rPipe * 1.38, 0.032], [0, 0.032]
        ], 10);
        const pipeY = L.deckBotY + 0.05;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * (L.bridgeW * 0.5 + L.rPipe + 0.06);
            const pipe = markNamedPart(makeMesh(`sewer_conduit_pipe_${tag}`, pipeGeo, matIron));
            pipe.position.set(px, pipeY, 0);
            animGroup.add(pipe);

            for (const fz of [-2.1, 0, 2.1]) {
                const fl = makeMesh(`pipe_flange_${tag}_${fz === 0 ? 'm' : (fz < 0 ? 's' : 'n')}`, flangeGeo, matBrass);
                fl.rotation.x = Math.PI * 0.5;
                fl.position.set(px, pipeY, fz);
                animGroup.add(fl);

                makeStrutBetween(`pipe_hanger_${tag}_${fz === 0 ? 'm' : (fz < 0 ? 's' : 'n')}`,
                    [sgn * (L.bridgeW * 0.5 - 0.04), pipeY + 0.04, fz], [px, pipeY, fz], 0.028, matSteel, { embed: 0.02, radialSeg: 8, parent: animGroup });
            }
        }
        pipeGeo.dispose(); flangeGeo.dispose();

        // Asymmetric Hero Focal Accent: Brass Pressure Valve Wheel (+X side)
        const vx = L.bridgeW * 0.5 + L.rPipe + 0.06;
        const valveStem = makeStrutBetween('valve_stem_l', [vx, pipeY, 0.72], [vx + 0.18, pipeY + 0.10, 0.72], 0.026, matBrass, { embed: 0.02, radialSeg: 8, parent: animGroup });
        markNamedPart(valveStem);
        const wheelRingGeo = makeLatheProfile([
            [L.rValve - 0.026, -0.022], [L.rValve, -0.022], [L.rValve, 0.022], [L.rValve - 0.026, 0.022], [L.rValve - 0.026, -0.022]
        ], 14);
        const valveWheel = markNamedPart(makeMesh('brass_valve_wheel', wheelRingGeo, matBrass));
        valveWheel.rotation.z = -Math.PI * 0.5;
        valveWheel.position.set(vx + 0.18, pipeY + 0.10, 0.72);
        animGroup.add(valveWheel);
        wheelRingGeo.dispose();

        for (let s = 0; s < 3; s++) {
            const ang = (s / 3) * Math.PI;
            const dy = Math.sin(ang) * (L.rValve - 0.015);
            const dz = Math.cos(ang) * (L.rValve - 0.015);
            makeStrutBetween(`valve_spoke_${s + 1}`,
                [vx + 0.18, pipeY + 0.10 - dy, 0.72 - dz],
                [vx + 0.18, pipeY + 0.10 + dy, 0.72 + dz],
                0.014, matBrass, { embed: 0.008, radialSeg: 6, parent: animGroup });
        }
    }

    // Asymmetric Industrial Inspection Box & Stencil Plate (+X outer girder, south-mid)
    const jBox = markNamedPart(makeMesh('sewer_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.34, 0.34, 0.016, 1, smooth)), matIron));
    jBox.position.set(L.bridgeW * 0.5 + 0.055, L.deckTopY - 0.02, -1.15);
    animGroup.add(jBox);
    mountSurfaceDecal('decal_sector_plate', jBox, matSectorPlate, [0.28, 0.28], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: false
    });

    // 7. Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_bridge_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckBotY + L.deckThick * 0.5, 0],
        halfExtents: [L.bridgeW * 0.5, L.deckThick * 0.5, L.snap * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_south', type: 'box', parentNode: animGroup,
        center: [0, pierH * 0.5, -L.pierCenterZ],
        halfExtents: [pierW * 0.5, pierH * 0.5, L.pierDepth * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_north', type: 'box', parentNode: animGroup,
        center: [0, pierH * 0.5, L.pierCenterZ],
        halfExtents: [pierW * 0.5, pierH * 0.5, L.pierDepth * 0.5],
        layer: 'architecture'
    });
    if (L.hasHandrail) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            addCollider({
                name: `col_handrail_${tag}`, type: 'box', parentNode: animGroup,
                center: [sgn * (L.bridgeW * 0.5 - L.curbW * 0.5), curbTopY + L.railH * 0.5, 0],
                halfExtents: [0.09, L.railH * 0.5, L.snap * 0.5],
                layer: 'architecture'
            });
        }
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}