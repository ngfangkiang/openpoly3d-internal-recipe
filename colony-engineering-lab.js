// Asset: colony_engineering_lab | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'colony_engineering_lab',
    name: 'Colony Engineering Lab',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'sliding_airlock', 'rotary_radar'],
    sceneTags: ['building', 'rts', 'scifi', 'colony', 'engineering', 'lab', 'research', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terran_ceramic', options: ['terran_ceramic', 'mars_ochre', 'orbital_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        hasCommsAndReactor: { type: 'boolean', group: 'structure', default: true },
        airlockOpen: { type: 'number', group: 'state', default: 0, min: 0, max: 1, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Terran Ceramic Lab',
            values: { colorway: 'terran_ceramic', accentColor: '', footprintWidth: 4.8, hasCommsAndReactor: true, airlockOpen: 0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Field Outpost Pod',
            values: { colorway: 'terran_ceramic', accentColor: '', footprintWidth: 4.2, hasCommsAndReactor: false, airlockOpen: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Research Complex',
            values: { colorway: 'orbital_cobalt', accentColor: '', footprintWidth: 5.4, hasCommsAndReactor: true, airlockOpen: 0.5, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Active',
            values: { colorway: 'orbital_cobalt', accentColor: '#00E5FF', footprintWidth: 5.1, hasCommsAndReactor: true, airlockOpen: 1.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Mars Modular Core',
            values: { colorway: 'mars_ochre', accentColor: '#FF9E2C', footprintWidth: 4.8, hasCommsAndReactor: false, airlockOpen: 0.25, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['colony_power_relay', 'colony_defense_turret', 'colony_hydroponics_dome', 'colony_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terran_ceramic', 'mars_ochre', 'orbital_cobalt'], 'terran_ceramic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.4, 4.8);
    const hasCommsAndReactor = options.hasCommsAndReactor !== undefined ? Boolean(options.hasCommsAndReactor) : true;
    const airlockOpen = clamp(options.airlockOpen, 0, 1, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasCommsAndReactor, airlockOpen, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terran_ceramic: { hull: '#E6ECF2', frame: '#44505E', plinth: '#5C6470', metal: '#B4C0CC', brass: '#D99B38', glow: '#00E5FF', glass: '#7BD0F5' },
        mars_ochre: { hull: '#E3B486', frame: '#52433C', plinth: '#6E5649', metal: '#B8B2AA', brass: '#E07A38', glow: '#FF9E2C', glass: '#8CD4E8' },
        orbital_cobalt: { hull: '#C9D8EA', frame: '#2E3D54', plinth: '#4A5464', metal: '#A8B8CA', brass: '#D4A24C', glow: '#38E8FF', glass: '#76C2F0' }
    };
    const pal = PALETTES[colorway] || PALETTES.terran_ceramic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.25) * S,
        plinthH: 0.26 * S,
        plinthD: 4.95 * S,
        deckPadH: 0.10 * S,
        wallW: footprintWidth * S,
        wallH: 2.15 * S,
        wallD: 3.65 * S,
        upperW: (footprintWidth * 0.68) * S,
        upperH: 1.18 * S,
        upperD: 2.55 * S,
        airlockW: 1.62 * S,
        airlockH: 1.82 * S,
        airlockD: 0.44 * S,
        rTank: 0.34 * S,
        rDish: 0.78 * S,
        rPipe: 0.065 * S,
        doorTravel: 0.40 * S,
        wallTaper: 0.92,
        upperTaper: 0.88
    });

    const matHull = makeMat('mat_lab_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.08,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFrame = makeMat('mat_lab_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.54, metalness: 0.22,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matPlinth = makeMat('mat_lab_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.02
    });
    const matMetal = makeMat('mat_lab_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_lab_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.84
    });
    const matInterior = makeMat('mat_lab_interior', 'secondary_trim', {
        color: '#252D38', roughness: 0.82, metalness: 0.08
    });
    const matGlass = makeMat('mat_lab_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.18,
        transparent: true, opacity: 0.68, depthWrite: false
    });
    const matGlow = makeMat('mat_lab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terran_ceramic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lab_hull) matByName.mat_lab_hull.color.set(p.hull);
        if (matByName.mat_lab_frame) matByName.mat_lab_frame.color.set(p.frame);
        if (matByName.mat_lab_plinth) matByName.mat_lab_plinth.color.set(p.plinth);
        if (matByName.mat_lab_metal) matByName.mat_lab_metal.color.set(p.metal);
        if (matByName.mat_lab_brass) matByName.mat_lab_brass.color.set(p.brass);
        if (matByName.mat_lab_glass) matByName.mat_lab_glass.color.set(p.glass);
        if (matByName.mat_lab_glow) {
            matByName.mat_lab_glow.color.set(g);
            setDayEmissive(matByName.mat_lab_glow, g, 0.32);
            setNightEmissive(matByName.mat_lab_glow, g, 1.55);
        }
    });

    // 1. Stepped Foundation Plinth & Entry Ramp
    const plinthBase = markNamedPart(makeMesh('lab_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.35), matPlinth));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthDeckY = L.plinthH;
    const plinthDeck = makeMesh('lab_plinth_deck', makeRoundedBox(L.plinthW - 0.28 * S, L.deckPadH, L.plinthD - 0.28 * S, 0.05 * S, 2, 2.45), matFrame);
    plinthDeck.position.set(0, plinthDeckY + L.deckPadH * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthDeck);

    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 0.32 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cleat = makeMesh(`lab_plinth_cleat_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cleatGeo, matMetal);
            cleat.position.set(sx * (L.plinthW * 0.5 - 0.30 * S), plinthDeckY + 0.05 * S, sz * (L.plinthD * 0.5 - 0.30 * S));
            animGroup.add(cleat);
        }
    }
    cleatGeo.dispose();

    const deckTopY = plinthDeckY + L.deckPadH - 0.01 * S;
    const rampMesh = makeMesh('lab_entry_ramp', makeRoundedBox(1.54 * S, 0.14 * S, 0.78 * S, 0.03 * S, 2, 2.4), matMetal);
    rampMesh.position.set(0, deckTopY - 0.03 * S, L.wallD * 0.5 + 0.32 * S);
    rampMesh.rotation.x = 0.14;
    animGroup.add(rampMesh);

    // 2. Primary Tapered Lower Lab Hall & Structural Buttresses
    const wallBaseY = deckTopY - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('lab_main_hull', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.16 * S, 2, 2.4, L.wallTaper), matHull));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const lowerSkirt = makeMesh('lab_lower_skirt', makeRoundedBox(L.wallW + 0.10 * S, 0.46 * S, L.wallD + 0.10 * S, 0.08 * S, 2, 2.45), matFrame);
    lowerSkirt.position.set(0, wallBaseY + 0.23 * S, 0);
    animGroup.add(lowerSkirt);

    const roofCollar = makeMesh('lab_lower_roof_collar', makeRoundedBox(L.wallW * L.wallTaper + 0.14 * S, 0.16 * S, L.wallD * L.wallTaper + 0.14 * S, 0.05 * S, 2, 2.5), matFrame);
    roofCollar.position.set(0, wallBaseY + L.wallH - 0.04 * S, 0);
    animGroup.add(roofCollar);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.wallH + 0.08 * S, 0.34 * S, 0.05 * S, 2, 2.5, 0.84));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rib = makeMesh(`lab_corner_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matFrame);
            rib.position.set(sx * (L.wallW * 0.47), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.47));
            animGroup.add(rib);
        }
    }
    buttressGeo.dispose();

    // 3. Front Recessed Blast Airlock (+Z) with Articulated Sliding Doors
    const airlockZ = L.wallD * 0.5 + 0.12 * S;
    const airlockCenterY = wallBaseY + L.airlockH * 0.5 + 0.02 * S;
    const airlockFrame = markNamedPart(makeMesh(
        'lab_airlock_frame',
        makeRecessedPanel(L.airlockW, L.airlockH, L.airlockD, 0.18 * S, 0.28 * S, 0.03 * S),
        matFrame
    ));
    airlockFrame.position.set(0, airlockCenterY, airlockZ);
    animGroup.add(airlockFrame);

    const airlockBack = makeMesh('lab_airlock_interior_bay', makeRoundedBox(L.airlockW - 0.38 * S, L.airlockH - 0.36 * S, 0.06 * S, 0.01 * S, 1, 2.5), matInterior);
    airlockBack.position.set(0, airlockCenterY, airlockZ - 0.08 * S);
    animGroup.add(airlockBack);

    const airlockInnerGlow = makeMesh('lab_airlock_inner_strip', makeRoundedBox(L.airlockW - 0.52 * S, 0.10 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    airlockInnerGlow.position.set(0, airlockCenterY + L.airlockH * 0.30, airlockZ - 0.04 * S);
    animGroup.add(airlockInnerGlow);

    const doorLeafW = (L.airlockW - 0.38 * S) * 0.49;
    const doorLeafH = L.airlockH - 0.36 * S;
    const doorLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorLeafW, doorLeafH, 0.08 * S, 0.02 * S, 2, 2.5));
    const doorHandleGeo = makeRoundedBox(0.06 * S, 0.32 * S, 0.06 * S, 0.015 * S, 1, 2.5);

    const doorLPivot = mountPivotAtLocal('airlock_door_l_pivot', animGroup, [doorLeafW * 0.5 + 0.008 * S, airlockCenterY, airlockZ + 0.04 * S], {
        role: 'door_slide_l',
        kind: 'prismatic_slide',
        axes: ['x'],
        limitsMeters: { x: [0, L.doorTravel] },
        defaultOpenRatio: airlockOpen
    });
    const doorLOffset = makeOffsetGroup(doorLPivot, 'airlock_door_l_offset', { rot: [0, 0, 0], pos: [airlockOpen * L.doorTravel, 0, 0] });
    const doorLMesh = markNamedPart(makeMesh('lab_door_leaf_l', doorLeafGeo, matMetal));
    const handleL = makeMesh('lab_door_handle_l', doorHandleGeo, matBrass);
    handleL.position.set(-doorLeafW * 0.34, 0, 0.05 * S);
    doorLOffset.add(doorLMesh, handleL);

    const doorRPivot = mountPivotAtLocal('airlock_door_r_pivot', animGroup, [-(doorLeafW * 0.5 + 0.008 * S), airlockCenterY, airlockZ + 0.04 * S], {
        role: 'door_slide_r',
        kind: 'prismatic_slide',
        axes: ['x'],
        limitsMeters: { x: [-L.doorTravel, 0] },
        defaultOpenRatio: airlockOpen
    });
    const doorROffset = makeOffsetGroup(doorRPivot, 'airlock_door_r_offset', { rot: [0, 0, 0], pos: [-airlockOpen * L.doorTravel, 0, 0] });
    const doorRMesh = markNamedPart(makeMesh('lab_door_leaf_r', doorLeafGeo, matMetal));
    const handleR = makeMesh('lab_door_handle_r', doorHandleGeo, matBrass);
    handleR.position.set(doorLeafW * 0.34, 0, 0.05 * S);
    doorROffset.add(doorRMesh, handleR);
    doorLeafGeo.dispose();
    doorHandleGeo.dispose();

    const canopyY = wallBaseY + L.airlockH + 0.14 * S;
    const airlockCanopy = makeMesh('lab_airlock_canopy', bakeConvexEdgeHighlight(makeRoundedBox(L.airlockW + 0.34 * S, 0.16 * S, 0.72 * S, 0.04 * S, 2, 2.45)), matHull);
    airlockCanopy.position.set(0, canopyY, airlockZ + 0.24 * S);
    animGroup.add(airlockCanopy);

    const canopyBeacon = makeMesh('lab_airlock_beacon_bar', makeRoundedBox(L.airlockW * 0.72, 0.07 * S, 0.08 * S, 0.015 * S, 1, 2.5), matGlow, false);
    canopyBeacon.position.set(0, canopyY, airlockZ + 0.59 * S);
    animGroup.add(canopyBeacon);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `lab_canopy_strut_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.airlockW * 0.46), canopyY - 0.44 * S, airlockZ + 0.04 * S],
            [sgn * (L.airlockW * 0.46), canopyY - 0.04 * S, airlockZ + 0.46 * S],
            0.042 * S, matMetal, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const labPlaqueMat = makeCanvasDecal('mat_lab_lintel_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#253242', primaryColor: pal.brass, accentColor: glowHex });
        ctx2d.fillStyle = 'rgba(18, 24, 34, 0.82)';
        ctx2d.fillRect(w * 0.10, h * 0.28, w * 0.80, h * 0.44);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = Math.max(4, w * 0.015);
        ctx2d.strokeRect(w * 0.10, h * 0.28, w * 0.80, h * 0.44);
        ctx2d.fillStyle = '#F2F7FC';
        ctx2d.font = `bold ${Math.round(h * 0.22)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ENG-LAB 04', w * 0.5, h * 0.5, w * 0.72);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.45 });
    mountSurfaceDecal('lab_lintel_sign', airlockCanopy, labPlaqueMat, [0.96 * S, 0.42 * S], {
        face: '+y', offsetUV: [0, 0.02 * S], surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 4. Upper Research Mezzanine & Observatory Skylight Deck
    const upperBaseY = wallBaseY + L.wallH + 0.02 * S;
    const upperDeck = markNamedPart(makeMesh('lab_upper_mezzanine', makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.14 * S, 2, 2.4, L.upperTaper), matHull));
    upperDeck.position.set(0.18 * S, upperBaseY + L.upperH * 0.5, -0.10 * S);
    animGroup.add(upperDeck);

    const upperTrim = makeMesh('lab_upper_roof_cap', makeRoundedBox(L.upperW * L.upperTaper + 0.14 * S, 0.14 * S, L.upperD * L.upperTaper + 0.14 * S, 0.05 * S, 2, 2.5), matFrame);
    upperTrim.position.set(0.18 * S, upperBaseY + L.upperH - 0.02 * S, -0.10 * S);
    animGroup.add(upperTrim);

    const skylightFrame = markNamedPart(makeMesh(
        'lab_skylight_bay',
        makeRecessedPanel(L.upperW * 0.62, 0.68 * S, 0.26 * S, 0.09 * S, 0.16 * S, 0.02 * S),
        matFrame
    ));
    skylightFrame.position.set(0.18 * S, upperBaseY + L.upperH * 0.54, -0.10 * S + L.upperD * 0.5 * 0.94 + 0.04 * S);
    animGroup.add(skylightFrame);

    const skylightCore = makeMesh('lab_skylight_core_glow', makeRoundedBox(L.upperW * 0.42, 0.40 * S, 0.06 * S, 0.015 * S, 1, 2.5), matGlow, false);
    skylightCore.position.set(0.18 * S, upperBaseY + L.upperH * 0.54, -0.10 * S + L.upperD * 0.5 * 0.94 + 0.04 * S);
    animGroup.add(skylightCore);

    const skylightGlass = makeMesh('lab_skylight_glass', makeRoundedBox(L.upperW * 0.46, 0.48 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlass, false);
    skylightGlass.position.set(0.18 * S, upperBaseY + L.upperH * 0.54, -0.10 * S + L.upperD * 0.5 * 0.94 + 0.11 * S);
    animGroup.add(skylightGlass);

    const upperTopY = upperBaseY + L.upperH + 0.05 * S;
    const roofVentGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.24 * S, 0.54 * S, 0.04 * S, 2, 2.45));
    for (const [vi, vx, vz] of [[1, -0.45 * S, 0.34 * S], [2, 0.78 * S, 0.34 * S]]) {
        const vent = makeMesh(`lab_roof_vent_${vi}`, roofVentGeo, matMetal);
        vent.position.set(vx, upperTopY + 0.10 * S, vz);
        animGroup.add(vent);
    }
    roofVentGeo.dispose();

    const roofCollector = makeMesh('lab_roof_solar_array', makeRoundedBox(1.24 * S, 0.09 * S, 0.78 * S, 0.02 * S, 2, 2.5), matFrame);
    roofCollector.position.set(-0.22 * S, upperTopY + 0.12 * S, -0.48 * S);
    roofCollector.rotation.x = 0.22;
    animGroup.add(roofCollector);

    const roofCollectorGlow = makeMesh('lab_roof_solar_cell', makeRoundedBox(1.06 * S, 0.03 * S, 0.62 * S, 0.01 * S, 1, 2.5), matGlass, false);
    roofCollectorGlow.position.set(-0.22 * S, upperTopY + 0.16 * S, -0.46 * S);
    roofCollectorGlow.rotation.x = 0.22;
    animGroup.add(roofCollectorGlow);

    // 5. Side Viewports (+X) & Cargo Bay (-X)
    const sideWinY = wallBaseY + 1.24 * S;
    const sideTaper = 1 - (1 - L.wallTaper) * ((sideWinY - wallBaseY) / L.wallH);
    const sideWinX = L.wallW * 0.5 * sideTaper + 0.08 * S;

    const leftWinFrame = markNamedPart(makeMesh(
        'lab_viewport_left',
        makeRecessedPanel(0.24 * S, 0.86 * S, 1.56 * S, 0.10 * S, 0.14 * S, 0.02 * S, { upAxis: '+x' }),
        matFrame
    ));
    leftWinFrame.position.set(sideWinX, sideWinY, 0.05 * S);
    animGroup.add(leftWinFrame);

    const leftWinGlow = makeMesh('lab_viewport_left_glow', makeRoundedBox(0.05 * S, 0.62 * S, 1.32 * S, 0.01 * S, 1, 2.5), matGlow, false);
    leftWinGlow.position.set(sideWinX - 0.01 * S, sideWinY, 0.05 * S);
    animGroup.add(leftWinGlow);

    const leftWinGlass = makeMesh('lab_viewport_left_glass', makeRoundedBox(0.04 * S, 0.66 * S, 1.36 * S, 0.01 * S, 1, 2.5), matGlass, false);
    leftWinGlass.position.set(sideWinX + 0.06 * S, sideWinY, 0.05 * S);
    animGroup.add(leftWinGlass);

    for (const dz of [-0.42 * S, 0.42 * S]) {
        makeStrutBetween(
            `lab_viewport_bar_${dz > 0 ? 'f' : 'b'}`,
            [sideWinX + 0.11 * S, sideWinY - 0.36 * S, 0.05 * S + dz],
            [sideWinX + 0.11 * S, sideWinY + 0.36 * S, 0.05 * S + dz],
            0.026 * S, matMetal, { parent: animGroup, embed: 0.02 * S }
        );
    }

    const rightHatch = makeMesh(
        'lab_right_service_hatch',
        makeRecessedPanel(0.22 * S, 0.92 * S, 1.12 * S, 0.10 * S, 0.12 * S, 0.02 * S, { upAxis: '-x' }),
        matFrame
    );
    rightHatch.position.set(-sideWinX, sideWinY, 0.56 * S);
    animGroup.add(rightHatch);

    const crateX = Math.max(-(L.plinthW * 0.5 - 0.34 * S), -(L.wallW * 0.5 + 0.24 * S));
    const crate1 = makeMesh('lab_supply_crate_1', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.42 * S, 0.56 * S, 0.04 * S, 2, 2.45)), matBrass);
    crate1.position.set(crateX, deckTopY + 0.20 * S, 1.24 * S);
    const crate2 = makeMesh('lab_supply_crate_2', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.32 * S, 0.40 * S, 0.03 * S, 2, 2.45)), matMetal);
    crate2.position.set(crateX, deckTopY + 0.54 * S, 1.24 * S);
    crate2.rotation.y = 0.22;
    animGroup.add(crate1, crate2);

    // 6. Rear Service Bay & Heat-Exchanger Exhaust Stacks (-Z Back-3/4 Polish)
    const rearZ = -(L.wallD * 0.5 * sideTaper + 0.08 * S);
    const rearBay = markNamedPart(makeMesh(
        'lab_rear_diagnostic_bay',
        makeRecessedPanel(1.36 * S, 1.12 * S, 0.26 * S, 0.12 * S, 0.15 * S, 0.02 * S, { upAxis: '-z' }),
        matFrame
    ));
    rearBay.position.set(0, wallBaseY + 1.14 * S, rearZ);
    animGroup.add(rearBay);

    const rearScreenMat = makeCanvasDecal('mat_lab_rear_diag', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#14202E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        for (let i = 0; i < 4; i++) {
            ctx2d.fillStyle = i % 2 === 0 ? glowHex : pal.brass;
            ctx2d.fillRect(36, 48 + i * 44, (w - 90) * (0.45 + 0.14 * i), 22);
        }
        ctx2d.fillStyle = '#E6F4FF';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('DIAG-SYS OK', 36, h - 32, w - 72);
    }, { width: 256, height: 256, transparent: false, roughness: 0.22, metalness: 0.10, nightEmissive: glowHex, nightEmissiveIntensity: 0.9 });
    mountSurfaceDecal('lab_rear_diag_screen', rearBay, rearScreenMat, [0.96 * S, 0.72 * S], {
        face: '-z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const stackProfile = [
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.24 * S], [0.16 * S, 0.30 * S],
        [0.16 * S, 1.95 * S], [0.21 * S, 2.02 * S], [0.21 * S, 2.24 * S], [0, 2.24 * S]
    ];
    const stackGeo = makeLatheProfile(stackProfile, 16);
    const stackClampGeo = makeRoundedBox(0.44 * S, 0.12 * S, 0.44 * S, 0.03 * S, 1, 2.5);
    const rearStackZ = Math.max(-(L.plinthD * 0.5 - 0.36 * S), -(L.wallD * 0.5 + 0.26 * S));
    for (const sgn of [-1, 1]) {
        const sx = sgn * (L.wallW * 0.34);
        const stack = makeMesh(`lab_exhaust_stack_${sgn > 0 ? 'l' : 'r'}`, stackGeo, matMetal);
        stack.position.set(sx, deckTopY - 0.02 * S, rearStackZ);
        const clampCollar = makeMesh(`lab_exhaust_collar_${sgn > 0 ? 'l' : 'r'}`, stackClampGeo, matBrass);
        clampCollar.position.set(sx, deckTopY + 1.32 * S, rearStackZ);
        animGroup.add(stack, clampCollar);
        makeStrutBetween(
            `lab_exhaust_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sx, deckTopY + 1.32 * S, rearStackZ + 0.12 * S],
            [sx, deckTopY + 1.32 * S, -(L.wallD * 0.46)],
            0.045 * S, matFrame, { parent: animGroup, embed: 0.03 * S }
        );
    }
    stackGeo.dispose();
    stackClampGeo.dispose();

    // 7. Hero Asymmetric Modules (Rooftop Rotary Telemetry Radar + Side Plasma Coolant Reactor)
    let radarPedestal = null;
    if (hasCommsAndReactor) {
        const radarX = 0.88 * S;
        const radarZ = -0.58 * S;
        radarPedestal = markNamedPart(makeMesh(
            'lab_radar_pedestal',
            makeLatheProfile([[0, 0], [0.36 * S, 0], [0.32 * S, 0.32 * S], [0.22 * S, 0.42 * S], [0, 0.42 * S]], 16),
            matFrame
        ));
        radarPedestal.position.set(radarX, upperTopY - 0.03 * S, radarZ);
        animGroup.add(radarPedestal);

        const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [radarX, upperTopY + 0.38 * S, radarZ], {
            role: 'radar_scanner',
            kind: 'rigid_pivot',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'y' }
        });

        const rotorHub = makeMesh('lab_radar_hub', makeRoundedBox(0.32 * S, 0.28 * S, 0.36 * S, 0.05 * S, 2, 2.4), matMetal);
        rotorHub.position.set(0, 0.16 * S, 0);
        rotorPivot.add(rotorHub);

        const dishProfile = [
            [0, 0], [0.18 * S, 0.02 * S], [0.46 * S, 0.12 * S], [L.rDish, 0.32 * S],
            [L.rDish * 0.96, 0.36 * S], [0.44 * S, 0.18 * S], [0.16 * S, 0.08 * S], [0, 0.07 * S]
        ];
        const dishMesh = markNamedPart(makeMesh('lab_radar_dish', makeLatheProfile(dishProfile, 22), matHull));
        dishMesh.position.set(0, 0.32 * S, 0.12 * S);
        dishMesh.rotation.x = 1.08;
        rotorPivot.add(dishMesh);

        const feedTip = makeMesh('lab_radar_feed_tip', makeRoundedBox(0.14 * S, 0.14 * S, 0.18 * S, 0.04 * S, 2, 2.3), matGlow, false);
        feedTip.position.set(0, 0.60 * S, 0.56 * S);
        rotorPivot.add(feedTip);

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `lab_radar_feed_arm_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.36 * S, 0.44 * S, 0.24 * S],
                [0, 0.60 * S, 0.52 * S],
                0.024 * S, matBrass, { parent: rotorPivot, embed: 0.02 * S }
            );
        }

        const reactorX = Math.max(-(L.plinthW * 0.5 - L.rTank - 0.10 * S), -(L.wallW * 0.5 + L.rTank * 0.72));
        const reactorZ = -0.68 * S;
        const tankGeo = makeLatheProfile([
            [0, 0], [L.rTank * 0.92, 0], [L.rTank, 0.14 * S], [L.rTank, 1.44 * S],
            [L.rTank * 0.88, 1.62 * S], [L.rTank * 0.52, 1.72 * S], [0, 1.74 * S]
        ], 18);
        const reactorTank = markNamedPart(makeMesh('lab_coolant_reactor_tank', tankGeo, matMetal));
        reactorTank.position.set(reactorX, deckTopY - 0.02 * S, reactorZ);
        animGroup.add(reactorTank);

        const bandGeo = makeLatheProfile([[0, 0], [L.rTank + 0.04 * S, 0], [L.rTank + 0.04 * S, 0.12 * S], [0, 0.12 * S]], 18);
        for (const [bi, by] of [[1, 0.36 * S], [2, 1.16 * S]]) {
            const band = makeMesh(`lab_reactor_band_${bi}`, bandGeo, matBrass);
            band.position.set(reactorX, deckTopY + by, reactorZ);
            animGroup.add(band);
        }
        bandGeo.dispose();

        const sightGlow = makeMesh('lab_reactor_sight_core', makeRoundedBox(0.10 * S, 0.68 * S, 0.12 * S, 0.03 * S, 1, 2.4), matGlow, false);
        sightGlow.position.set(reactorX - L.rTank + 0.02 * S, deckTopY + 0.80 * S, reactorZ);
        animGroup.add(sightGlow);

        const pipePts = [
            [reactorX, deckTopY + 1.66 * S, reactorZ],
            [reactorX, deckTopY + 2.04 * S, reactorZ],
            [-(L.wallW * 0.42), deckTopY + 2.04 * S, reactorZ],
            [-(L.wallW * 0.34), deckTopY + 1.88 * S, reactorZ]
        ];
        const feederPipe = makeMesh('lab_reactor_feeder_pipe', makeTaperedTube(pipePts, L.rPipe, 16, 10), matBrass);
        animGroup.add(feederPipe);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, deckTopY, L.wallD * 0.5 + 0.58 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [-0.18 * S, upperTopY + 0.08 * S, 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [L.wallW * 0.5 + 0.10 * S, wallBaseY + 0.72 * S, -1.05 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [L.wallW * 0.34, deckTopY + 2.26 * S, rearStackZ], [0, Math.PI, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addAutoCollider([plinthBase, wallMesh, airlockFrame], { name: 'col_lab_lower_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([upperDeck, skylightFrame], { name: 'col_lab_upper_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}