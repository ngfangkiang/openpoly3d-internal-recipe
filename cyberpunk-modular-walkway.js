// Asset: cyberpunk_modular_walkway | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Modular 2.0m cyberpunk elevated skybridge walkway with recessed grating, glass balustrades, and optional overhead holo-gantry.

export const meta = {
    id: 'cyberpunk_modular_walkway',
    name: 'Modular Cyberpunk Walkway',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_deck', 'tiling_skybridge'],
    sceneTags: ['cyberpunk', 'walkway', 'modular', 'sci_fi', 'neon', 'catwalk', 'skybridge'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neo_tokyo_cyan', options: ['neo_tokyo_cyan', 'arasaka_crimson', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        walkwayDepth: { type: 'number', group: 'proportion', default: 2.0, min: 1.6, max: 2.4, step: 0.2 },
        railingHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.90, max: 1.20, step: 0.15 },
        overheadGantry: { type: 'boolean', group: 'structure', default: true },
        sideRailMode: { type: 'select', group: 'structure', default: 'both_rails', options: ['both_rails', 'rear_only', 'open_deck'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Neo-Tokyo Skyway',
            values: { colorway: 'neo_tokyo_cyan', accentColor: '', walkwayDepth: 2.0, railingHeight: 1.05, overheadGantry: true, sideRailMode: 'both_rails', nightMode: false }
        },
        compact_min: {
            label: 'Compact Open Catwalk',
            values: { colorway: 'neo_tokyo_cyan', accentColor: '', walkwayDepth: 1.6, railingHeight: 0.90, overheadGantry: false, sideRailMode: 'open_deck', nightMode: false }
        },
        grand_max: {
            label: 'Wide Crimson Overpass',
            values: { colorway: 'arasaka_crimson', accentColor: '', walkwayDepth: 2.4, railingHeight: 1.20, overheadGantry: true, sideRailMode: 'both_rails', nightMode: false }
        },
        night_or_state: {
            label: 'Neon Rain Transit (Night)',
            values: { colorway: 'neo_tokyo_cyan', accentColor: '#00E5FF', walkwayDepth: 2.0, railingHeight: 1.05, overheadGantry: true, sideRailMode: 'rear_only', nightMode: true }
        },
        alt_silhouette: {
            label: 'Hazard Industrial Deck',
            values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', walkwayDepth: 1.8, railingHeight: 1.05, overheadGantry: false, sideRailMode: 'both_rails', nightMode: false }
        }
    },
    relatedAssets: ['cyberpunk_neon_corner_pillar', 'cyberpunk_walkway_stairs_2m', 'cyberpunk_holo_kiosk', 'cyberpunk_security_gate_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neo_tokyo_cyan', 'arasaka_crimson', 'hazard_amber'], 'neo_tokyo_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const walkwayDepth = clamp(options.walkwayDepth, 1.6, 2.4, 2.0);
    const railingHeight = clamp(options.railingHeight, 0.90, 1.20, 1.05);
    const overheadGantry = options.overheadGantry !== undefined ? Boolean(options.overheadGantry) : true;
    const sideRailMode = pick(options.sideRailMode, ['both_rails', 'rear_only', 'open_deck'], 'both_rails');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, walkwayDepth, railingHeight, overheadGantry, sideRailMode, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        neo_tokyo_cyan: { deck: '#323844', steel: '#454E5E', hardware: '#B6C2CE', accent: '#1F6E8C', glass: '#76D7EA', neon: '#00E5FF', rubber: '#262A30', signBg: '#101824' },
        arasaka_crimson: { deck: '#2D3038', steel: '#3E424D', hardware: '#C4CCD4', accent: '#B83344', glass: '#E8909C', neon: '#FF3B6B', rubber: '#222429', signBg: '#1C1016' },
        hazard_amber: { deck: '#363A40', steel: '#4B515C', hardware: '#C0B8A8', accent: '#D48A28', glass: '#F2C97D', neon: '#FF9E2C', rubber: '#27292E', signBg: '#1F1810' }
    };
    const pal = PALETTES[colorway] || PALETTES.neo_tokyo_cyan;
    const neonHex = resolveHex(accentColor, pal.neon);

    const girderH = 0.16;
    const deckH = 0.12;
    const deckTopY = girderH + deckH;
    const curbH = 0.08;
    const curbD = 0.13;
    const gantryH = 2.66;
    const totalH = overheadGantry ? gantryH : (deckTopY + railingHeight + 0.12);

    const L = strictLayout({
        tileW: 2.0,
        deckD: walkwayDepth,
        girderH,
        deckH,
        deckTopY,
        curbH,
        curbD,
        railH: railingHeight,
        gantryH,
        totalH,
        gantryX: -0.56,
        stanchionX: 0.76,
        rPipe: 0.032,
        rRod: 0.016,
        rBolt: 0.014,
        rLens: 0.028
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const matDeck = makeMat('mat_cw_deck', 'primary_surface', {
        color: pal.deck, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.55,
        weathering: 'subtle', aoYRange: [0, L.totalH]
    });
    const matSteel = makeMat('mat_cw_steel', 'secondary_trim', {
        color: pal.steel, roughness: 0.42, metalness: 0.54, hdrMetalness: 0.86,
        weathering: 'subtle', aoYRange: [0, L.totalH]
    });
    const matHardware = makeMat('mat_cw_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matAccent = makeMat('mat_cw_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.48, metalness: 0.14, aoYRange: [0, L.totalH]
    });
    const matRubber = makeMat('mat_cw_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber', normalScale: 0.6
    });
    const matGlass = makeMat('mat_cw_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matNeon = makeMat('mat_cw_neon', 'emissive_core', {
        color: neonHex, roughness: 0.14, metalness: 0.05,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.35,
        nightEmissive: neonHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDeckDecal = makeCanvasDecal('mat_cw_deck_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E6EEF5';
        ctx.globalAlpha = 0.85;
        ctx.fillRect(16, 16, w - 32, 10);
        ctx.fillRect(16, h - 26, w - 32, 10);
        ctx.fillStyle = pal.accent;
        for (let i = 0; i < 4; i++) {
            const bx = 36 + i * 38;
            ctx.beginPath();
            ctx.moveTo(bx, h * 0.5 - 24);
            ctx.lineTo(bx + 20, h * 0.5);
            ctx.lineTo(bx, h * 0.5 + 24);
            ctx.lineTo(bx + 12, h * 0.5 + 24);
            ctx.lineTo(bx + 32, h * 0.5);
            ctx.lineTo(bx + 12, h * 0.5 - 24);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-07 // SKYWAY', w - 28, h * 0.5, w - 210);
    }, { width: 512, height: 128, roughness: 0.72, metalness: 0.05 });

    const matHoloSign = makeCanvasDecal('mat_cw_holo_sign', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = neonHex;
        ctx.fillRect(28, 32, 18, h - 64);
        ctx.font = 'bold 62px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 07', 66, h * 0.36, w - 92);
        ctx.fillStyle = '#EAF6FF';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('SKYBRIDGE TRANSIT >>>', 66, h * 0.72, w - 92);
    }, {
        width: 512, height: 192, transparent: false, roughness: 0.22, metalness: 0.08,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.25 : 0.28,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.28,
        nightEmissive: neonHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neo_tokyo_cyan;
        const nHex = rHex(applied.accentColor, p.neon);
        if (matByName.mat_cw_deck) matByName.mat_cw_deck.color.set(p.deck);
        if (matByName.mat_cw_steel) matByName.mat_cw_steel.color.set(p.steel);
        if (matByName.mat_cw_hardware) matByName.mat_cw_hardware.color.set(p.hardware);
        if (matByName.mat_cw_accent) matByName.mat_cw_accent.color.set(p.accent);
        if (matByName.mat_cw_glass) matByName.mat_cw_glass.color.set(p.glass);
        if (matByName.mat_cw_neon) {
            matByName.mat_cw_neon.color.set(nHex);
            setDayEmissive(matByName.mat_cw_neon, nHex, 0.35);
            setNightEmissive(matByName.mat_cw_neon, nHex, 1.65);
        }
        if (matByName.mat_cw_holo_sign) {
            setDayEmissive(matByName.mat_cw_holo_sign, nHex, 0.28);
            setNightEmissive(matByName.mat_cw_holo_sign, nHex, 1.25);
        }
    });

    // 1. Primary Under-Deck Structural Chassis (strictly locked to x in [-1.000, +1.000])
    const spineGeo = makeRoundedBox(L.tileW, L.girderH, L.deckD - 0.38, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const lowerSpine = markNamedPart(makeMesh('walkway_lower_spine', spineGeo, matSteel));
    lowerSpine.position.set(0, L.girderH * 0.5, 0);
    animGroup.add(lowerSpine);
    spineGeo.dispose();

    const sideBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW, L.girderH - 0.012, 0.12, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const beam = markNamedPart(makeMesh(`walkway_side_beam_${tag}`, sideBeamGeo, matSteel));
        beam.position.set(0, (L.girderH - 0.012) * 0.5, sgn * (L.deckD * 0.5 - 0.07));
        animGroup.add(beam);
    }
    sideBeamGeo.dispose();

    const crossRibGeo = makeRoundedBox(0.09, L.girderH - 0.026, L.deckD - 0.20, 0.008, 1, smooth);
    for (const [ri, rx] of [-0.68, 0, 0.68].entries()) {
        const rib = makeMesh(`walkway_cross_rib_${ri + 1}`, crossRibGeo, matHardware);
        rib.position.set(rx, (L.girderH - 0.026) * 0.5 + 0.008, 0);
        animGroup.add(rib);
    }
    crossRibGeo.dispose();

    const pipeZ = L.deckD * 0.5 - 0.22;
    const pipeClampGeo = makeRoundedBox(0.05, 0.082, 0.082, 0.008, 1, smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const pipeGeo = makeTaperedTube([[-0.996, 0.082, sgn * pipeZ], [0.996, 0.082, sgn * pipeZ]], L.rPipe, 8, 8);
        const pipe = markNamedPart(makeMesh(`walkway_under_pipe_${tag}`, pipeGeo, matRubber));
        animGroup.add(pipe);
        pipeGeo.dispose();

        for (const [ci, cx] of [-0.68, 0.68].entries()) {
            const clampMesh = makeMesh(`walkway_pipe_clamp_${tag}_${ci + 1}`, pipeClampGeo, matHardware);
            clampMesh.position.set(cx, 0.082, sgn * pipeZ);
            animGroup.add(clampMesh);
        }
    }
    pipeClampGeo.dispose();

    // 2. Primary Walkable Deck Slab, Recessed Grating & Center Tactile Strip
    const deckGeo = makeRoundedBox(L.tileW, L.deckH, L.deckD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const deckSlab = markNamedPart(makeMesh('walkway_deck_slab', deckGeo, matDeck));
    deckSlab.position.set(0, L.girderH + L.deckH * 0.5, 0);
    animGroup.add(deckSlab);
    deckGeo.dispose();

    const grateW = 0.72;
    const grateD = L.deckD - L.curbD * 2 - 0.36;
    const grateGeo = makeRecessedPanel(grateW, 0.024, grateD, 0.045, 0.012, 0.004, { upAxis: '+y' });
    const treadGeo = makeRoundedBox(grateW - 0.12, 0.010, 0.036, 0.003, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gx = sgn * 0.46;
        const bay = markNamedPart(makeMesh(`walkway_grate_bay_${tag}`, grateGeo, matSteel));
        bay.position.set(gx, L.deckTopY + 0.004, 0);
        animGroup.add(bay);

        for (let ti = 0; ti < 3; ti++) {
            const tz = (ti - 1) * (grateD * 0.28);
            const tread = makeMesh(`walkway_tread_${tag}_${ti + 1}`, treadGeo, matHardware);
            tread.position.set(gx, L.deckTopY + 0.009, tz);
            animGroup.add(tread);
        }
    }
    grateGeo.dispose();
    treadGeo.dispose();

    const centerPlateGeo = makeRoundedBox(1.994, 0.020, 0.26, 0.005, 1, smooth);
    const centerPlate = markNamedPart(makeMesh('walkway_center_plate', centerPlateGeo, matDeck));
    centerPlate.position.set(0, L.deckTopY + 0.002, 0);
    animGroup.add(centerPlate);
    centerPlateGeo.dispose();

    mountSurfaceDecal('walkway_deck_stencil', centerPlate, matDeckDecal, [0.92, 0.22], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0.06, 0]
    });

    // 3. Raised Side Curbs & Localized Neon Edge Strips
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW, L.curbH, L.curbD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }));
    const neonStripGeo = makeRoundedBox(1.994, 0.020, 0.016, 0.004, 1, 2.4);
    const outerTrimGeo = makeRoundedBox(1.32, 0.054, 0.020, 0.006, 1, smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const cz = sgn * (L.deckD * 0.5 - L.curbD * 0.5);
        const curb = markNamedPart(makeMesh(`walkway_curb_${tag}`, curbGeo, matSteel));
        curb.position.set(0, L.deckTopY + L.curbH * 0.5 - 0.004, cz);
        animGroup.add(curb);

        const neonStrip = markNamedPart(makeMesh(`walkway_neon_strip_${tag}`, neonStripGeo, matNeon, false));
        neonStrip.position.set(0, L.deckTopY + 0.036, sgn * (L.deckD * 0.5 - L.curbD - 0.006));
        animGroup.add(neonStrip);

        const outerTrim = makeMesh(`walkway_curb_accent_${tag}`, outerTrimGeo, matAccent);
        outerTrim.position.set(0, L.deckTopY + 0.032, sgn * (L.deckD * 0.5 + 0.008));
        animGroup.add(outerTrim);
    }
    curbGeo.dispose();
    neonStripGeo.dispose();
    outerTrimGeo.dispose();

    // 4. Modular Glass & Steel Safety Balustrades (sideRailMode)
    const railSides = sideRailMode === 'both_rails' ? [1, -1] : (sideRailMode === 'rear_only' ? [-1] : []);
    if (railSides.length > 0) {
        const stanchionH = L.railH - L.curbH + 0.03;
        const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.045, 0], [0.045, 0], [0.032, stanchionH], [-0.032, stanchionH]],
            0.072, 0.008, { axis: 'z', cornerRadius: 0.008 }
        ));
        const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW, 0.052, 0.074, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }));
        const midRailGeo = makeRoundedBox(1.994, 0.026, 0.030, 0.006, 1, 2.4);
        const glassH = Math.max(0.42, L.railH - L.curbH - 0.14);
        const glassGeo = makeRoundedBox(L.stanchionX * 2 - 0.08, glassH, 0.016, 0.004, 1, 2.2);
        const clampGeo = makeRoundedBox(0.052, 0.046, 0.044, 0.006, 1, 2.5);

        for (const sgn of railSides) {
            const tag = sgn > 0 ? 'f' : 'b';
            const rz = sgn * (L.deckD * 0.5 - L.curbD * 0.5);

            for (const xSgn of [-1, 1]) {
                const xTag = xSgn > 0 ? 'l' : 'r';
                const post = markNamedPart(makeMesh(`rail_stanchion_${tag}_${xTag}`, stanchionGeo, matSteel));
                post.position.set(xSgn * L.stanchionX, L.deckTopY + L.curbH - 0.025, rz);
                animGroup.add(post);

                for (const [ci, cyFrac] of [0.28, 0.74].entries()) {
                    const clampMesh = makeMesh(`rail_glass_clamp_${tag}_${xTag}_${ci + 1}`, clampGeo, matHardware);
                    clampMesh.position.set(xSgn * (L.stanchionX - 0.032), L.deckTopY + L.curbH + glassH * cyFrac, rz);
                    animGroup.add(clampMesh);
                }
            }

            const topRail = markNamedPart(makeMesh(`rail_handrail_${tag}`, topRailGeo, matHardware));
            topRail.position.set(0, L.deckTopY + L.railH, rz);
            animGroup.add(topRail);

            const midRail = makeMesh(`rail_midbar_${tag}`, midRailGeo, matSteel);
            midRail.position.set(0, L.deckTopY + L.curbH + glassH * 0.52, rz + sgn * 0.024);
            animGroup.add(midRail);

            const glassPanel = markNamedPart(makeMesh(`rail_glass_${tag}`, glassGeo, matGlass, false));
            glassPanel.position.set(0, L.deckTopY + L.curbH + 0.04 + glassH * 0.5, rz);
            animGroup.add(glassPanel);
        }
        stanchionGeo.dispose();
        topRailGeo.dispose();
        midRailGeo.dispose();
        glassGeo.dispose();
        clampGeo.dispose();
    } else {
        // Low-profile industrial corner bollards when open_deck is active
        const bollardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.052, 0], [0.052, 0.04], [0.038, 0.06], [0.036, 0.34], [0.042, 0.36], [0.032, 0.40], [0, 0.40]
        ], 12));
        const bollardCapGeo = makeLatheProfile([[0, 0], [0.030, 0], [0.030, 0.022], [0, 0.022]], 10);
        for (const sgn of [-1, 1]) {
            const zTag = sgn > 0 ? 'f' : 'b';
            for (const xSgn of [-1, 1]) {
                const xTag = xSgn > 0 ? 'l' : 'r';
                const bx = xSgn * 0.80;
                const bz = sgn * (L.deckD * 0.5 - L.curbD * 0.5);
                const bollard = markNamedPart(makeMesh(`deck_bollard_${zTag}_${xTag}`, bollardGeo, matSteel));
                bollard.position.set(bx, L.deckTopY + L.curbH - 0.015, bz);
                const cap = makeMesh(`deck_bollard_glow_${zTag}_${xTag}`, bollardCapGeo, matNeon, false);
                cap.position.set(bx, L.deckTopY + L.curbH + 0.36, bz);
                animGroup.add(bollard, cap);
            }
        }
        bollardGeo.dispose();
        bollardCapGeo.dispose();
    }

    // 5. Optional Overhead Cyberpunk Gantry, Conduit & Hanging Holo-Sign
    if (overheadGantry) {
        const colBaseY = L.deckTopY + L.curbH - 0.02;
        const colH = L.gantryH - colBaseY - 0.14;
        const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, colH, 0.12, 0.014, 1, smooth));
        const colPlinthGeo = makeRoundedBox(0.20, 0.16, 0.15, 0.012, 1, smooth);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'f' : 'b';
            const gz = sgn * (L.deckD * 0.5 - L.curbD * 0.5);

            const col = markNamedPart(makeMesh(`gantry_column_${tag}`, colGeo, matSteel));
            col.position.set(L.gantryX, colBaseY + colH * 0.5, gz);
            animGroup.add(col);

            const plinth = makeMesh(`gantry_plinth_${tag}`, colPlinthGeo, matAccent);
            plinth.position.set(L.gantryX, colBaseY + 0.08, gz);
            animGroup.add(plinth);

            makeStrutBetween(
                `gantry_gusset_${tag}`,
                [L.gantryX, L.gantryH - 0.42, gz],
                [L.gantryX, L.gantryH - 0.10, gz - sgn * 0.34],
                0.028, matHardware, { embed: 0.02, radialSeg: 8, parent: animGroup }
            );
        }
        colGeo.dispose();
        colPlinthGeo.dispose();

        const topBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.16, L.deckD + 0.04, 0.014, 1, smooth));
        const topBeam = markNamedPart(makeMesh('gantry_top_beam', topBeamGeo, matSteel));
        topBeam.position.set(L.gantryX, L.gantryH - 0.08, 0);
        animGroup.add(topBeam);
        topBeamGeo.dispose();

        // Overhead longitudinal conduit pipes spanning x in [-0.996, +0.996]
        for (const [pi, pz] of [-0.42, 0.42].entries()) {
            const topPipeGeo = makeTaperedTube([[-0.996, L.gantryH + 0.022, pz], [0.996, L.gantryH + 0.022, pz]], 0.024, 8, 8);
            const topPipe = makeMesh(`gantry_overhead_conduit_${pi + 1}`, topPipeGeo, matRubber);
            animGroup.add(topPipe);
            topPipeGeo.dispose();
        }

        // Hanging cyberpunk holo-sign housing (faces +X / -X along pedestrian flow)
        const signY = L.gantryH - 0.44;
        const signZ = 0.16;
        const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.34, 0.86, 0.010, 1, smooth));
        const signBox = markNamedPart(makeMesh('gantry_holo_sign_box', signGeo, matSteel));
        signBox.position.set(L.gantryX, signY, signZ);
        animGroup.add(signBox);
        signGeo.dispose();

        mountSurfaceDecal('gantry_sign_face_f', signBox, matHoloSign, [0.78, 0.28], {
            face: '+x', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('gantry_sign_face_b', signBox, matHoloSign, [0.78, 0.28], {
            face: '-x', surfaceOffset: 0.0045
        });

        const signNeonGeo = makeRoundedBox(0.094, 0.020, 0.82, 0.004, 1, 2.4);
        const signNeon = makeMesh('gantry_sign_neon_bar', signNeonGeo, matNeon, false);
        signNeon.position.set(L.gantryX, signY - 0.175, signZ);
        animGroup.add(signNeon);
        signNeonGeo.dispose();

        for (const [ri, rz] of [signZ - 0.28, signZ + 0.28].entries()) {
            makeStrutBetween(
                `gantry_sign_rod_${ri + 1}`,
                [L.gantryX, L.gantryH - 0.14, rz],
                [L.gantryX, signY + 0.16, rz],
                L.rRod, matHardware, { embed: 0.02, radialSeg: 8, parent: animGroup }
            );
        }

        // Asymmetric security beacon pod on front gantry knee
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.10, 0.12, 0.014, 1, smooth));
        const pod = markNamedPart(makeMesh('gantry_beacon_pod', podGeo, matHardware));
        pod.position.set(L.gantryX + 0.12, L.gantryH - 0.22, L.deckD * 0.5 - 0.24);
        animGroup.add(pod);
        podGeo.dispose();

        const lensGeo = makeLatheProfile([[0, 0], [L.rLens, 0], [L.rLens, 0.024], [0, 0.028]], 10);
        lensGeo.rotateZ(-Math.PI * 0.5);
        const lens = makeMesh('gantry_beacon_lens', lensGeo, matNeon, false);
        lens.position.set(L.gantryX + 0.185, L.gantryH - 0.22, L.deckD * 0.5 - 0.24);
        animGroup.add(lens);
        lensGeo.dispose();
    }

    // 6. Tertiary Back-3/4 & Top-Down Detail (Junction Box, Cable Loop & Expansion Plates)
    const jboxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.28, 0.20, 0.09, 0.028, 0.024, 0.006, { upAxis: '-z' }));
    const jbox = markNamedPart(makeMesh('walkway_junction_box', jboxGeo, matAccent));
    jbox.position.set(0.52, 0.18, -(L.deckD * 0.5 + 0.042));
    animGroup.add(jbox);
    jboxGeo.dispose();

    const cableLoopGeo = makeTaperedTube([
        [0.44, 0.16, -(L.deckD * 0.5 + 0.05)],
        [0.36, 0.07, -(L.deckD * 0.5 + 0.08)],
        [0.24, 0.082, -(L.deckD * 0.5 - 0.16)]
    ], 0.016, 10, 6);
    const cableLoop = makeMesh('walkway_junction_cable', cableLoopGeo, matRubber);
    animGroup.add(cableLoop);
    cableLoopGeo.dispose();

    const jointPlateGeo = makeRoundedBox(0.11, 0.014, 0.18, 0.004, 1, 2.4);
    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.012], [0, 0.014]], 6);
    for (const sgn of [-1, 1]) {
        const zTag = sgn > 0 ? 'f' : 'b';
        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const jx = xSgn * 0.91;
            const jz = sgn * (L.deckD * 0.5 - L.curbD - 0.11);
            const jPlate = makeMesh(`deck_joint_plate_${zTag}_${xTag}`, jointPlateGeo, matHardware);
            jPlate.position.set(jx, L.deckTopY + 0.002, jz);
            const bolt = makeMesh(`deck_joint_bolt_${zTag}_${xTag}`, boltGeo, matSteel);
            bolt.position.set(jx, L.deckTopY + 0.008, jz);
            animGroup.add(jPlate, bolt);
        }
    }
    jointPlateGeo.dispose();
    boltGeo.dispose();

    // 7. Strongly-Bound Modular Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, L.deckTopY, L.deckD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('tile_center', animGroup, [0, L.deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_walkway_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckTopY * 0.5, 0],
        halfExtents: [L.tileW * 0.5, L.deckTopY * 0.5, L.deckD * 0.5],
        layer: 'architecture'
    });
    for (const sgn of railSides) {
        const tag = sgn > 0 ? 'f' : 'b';
        addCollider({
            name: `col_rail_${tag}`,
            type: 'box',
            parentNode: animGroup,
            center: [0, L.deckTopY + L.railH * 0.5, sgn * (L.deckD * 0.5 - L.curbD * 0.5)],
            halfExtents: [L.tileW * 0.5, L.railH * 0.5, L.curbD * 0.5],
            layer: 'architecture'
        });
    }
    if (overheadGantry) {
        addCollider({
            name: 'col_gantry_header',
            type: 'box',
            parentNode: animGroup,
            center: [L.gantryX, L.gantryH - 0.14, 0],
            halfExtents: [0.12, 0.14, L.deckD * 0.5 + 0.02],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}