// Asset: space_base_corridor | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked sci-fi space base corridor with twin prismatic-slide blast doors, recessed airlock vestibule, cantilevered ribbed roof canopy, and coolant conduits.
export const meta = {
    id: 'space_base_corridor',
    name: 'Space Base Corridor',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'sliding_blast_door', 'tiling_corridor'],
    sceneTags: ['scifi', 'space', 'corridor', 'modular', 'bulkhead', 'airlock', 'station'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'industrial_titan', 'mars_outpost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasOverheadRibs: { type: 'boolean', group: 'structure', default: true },
        hasConduitPipes: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Orbital Corridor', values: { colorway: 'orbital_white', accentColor: '', wallHeight: 3.0, hasOverheadRibs: true, hasConduitPipes: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Bulkhead', values: { colorway: 'orbital_white', accentColor: '', wallHeight: 2.6, hasOverheadRibs: false, hasConduitPipes: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Open Airlock', values: { colorway: 'industrial_titan', accentColor: '', wallHeight: 3.4, hasOverheadRibs: true, hasConduitPipes: true, openAmount: 0.85, nightMode: false } },
        night_or_state: { label: 'Red Alert Night', values: { colorway: 'industrial_titan', accentColor: '#FF453A', wallHeight: 3.0, hasOverheadRibs: true, hasConduitPipes: false, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Mars Outpost Deck', values: { colorway: 'mars_outpost', accentColor: '#FF9E2C', wallHeight: 3.2, hasOverheadRibs: false, hasConduitPipes: true, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['space_base_corner_hub', 'space_airlock_bulkhead_door', 'sci_fi_cargo_crate', 'orbital_comms_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'industrial_titan', 'mars_outpost'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasOverheadRibs = options.hasOverheadRibs !== undefined ? Boolean(options.hasOverheadRibs) : true;
    const hasConduitPipes = options.hasConduitPipes !== undefined ? Boolean(options.hasConduitPipes) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasOverheadRibs, hasConduitPipes, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#DCE4EE', frame: '#556070', deck: '#3B424D', metal: '#A8B6C6', hazard: '#E59A24', glass: '#8FD3F4', glow: '#00E5FF' },
        industrial_titan: { hull: '#6E7885', frame: '#3C434E', deck: '#2B3038', metal: '#98A4B2', hazard: '#D9822B', glass: '#7CC6E8', glow: '#38BDF8' },
        mars_outpost: { hull: '#D8C7B6', frame: '#6B4E3D', deck: '#473A34', metal: '#9BA3AD', hazard: '#D95D39', glass: '#9AD4E8', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        corridorD: 1.80,
        deckH: 0.14,
        wallD: 0.36,
        wallZ: -0.72,
        dadoH: 0.44,
        corniceH: 0.22,
        doorW: 0.84,
        doorH: 1.92,
        slideMax: 0.34,
        rPipe: 0.032,
        rCanister: 0.075,
        smooth: roleProfile.smoothness || 2.4
    });

    const matHull = makeMat('mat_corridor_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.56, metalness: 0.14,
        microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matFrame = makeMat('mat_corridor_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.72, metalness: 0.22,
        microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matDeck = makeMat('mat_corridor_deck', 'stone_mineral', {
        color: pal.deck, roughness: 0.86, metalness: 0.06,
        aoYRange: [0, L.wallH]
    });
    const matMetal = makeMat('mat_corridor_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matHazard = makeMat('mat_corridor_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.44, metalness: 0.08
    });
    const matGlass = makeMat('mat_corridor_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_corridor_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalSector = makeCanvasDecal('decal_sector_sign', (ctx, w, h) => {
        ctx.fillStyle = '#242B35';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(10, 10, w - 20, 14);
        ctx.fillRect(10, h - 24, w - 20, 14);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04 · AIRLOCK', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.08, transparent: false });

    const decalHullId = makeCanvasDecal('decal_hull_id', (ctx, w, h) => {
        ctx.fillStyle = '#2C333E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#DCE4EE';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HULL-2M // B-04', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 128, roughness: 0.48, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_corridor_hull) matByName.mat_corridor_hull.color.set(p.hull);
        if (matByName.mat_corridor_frame) matByName.mat_corridor_frame.color.set(p.frame);
        if (matByName.mat_corridor_deck) matByName.mat_corridor_deck.color.set(p.deck);
        if (matByName.mat_corridor_metal) matByName.mat_corridor_metal.color.set(p.metal);
        if (matByName.mat_corridor_hazard) matByName.mat_corridor_hazard.color.set(p.hazard);
        if (matByName.mat_corridor_glass) matByName.mat_corridor_glass.color.set(p.glass);
        if (matByName.mat_corridor_glow) {
            matByName.mat_corridor_glow.color.set(g);
            setDayEmissive(matByName.mat_corridor_glow, g, 0.40);
            setNightEmissive(matByName.mat_corridor_glow, g, 1.55);
        }
    });

    const deckBase = markNamedPart(makeMesh(
        'corridor_deck_base',
        makeRoundedBox(L.wallW, L.deckH, L.corridorD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matDeck
    ));
    deckBase.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(deckBase);

    const walkwayGrate = markNamedPart(makeMesh(
        'deck_walkway_grate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.024, 0.86, 0.008, 1, L.smooth)),
        matFrame
    ));
    walkwayGrate.position.set(0, L.deckH + 0.004, 0.10);
    animGroup.add(walkwayGrate);

    const treadGeo = makeRoundedBox(0.18, 0.014, 0.76, 0.004, 1, 2.5);
    for (let i = 0; i < 5; i++) {
        const tx = -0.72 + i * 0.36;
        const tread = makeMesh(`deck_tread_${i + 1}`, treadGeo, matMetal);
        tread.position.set(tx, L.deckH + 0.018, 0.10);
        animGroup.add(tread);
    }
    treadGeo.dispose();

    const curbGeo = makeRoundedBox(L.wallW - 0.016, 0.026, 0.075, 0.008, 1, 2.5);
    for (const [ci, cz] of [[1, 0.58], [2, -0.38]]) {
        const curb = makeMesh(`deck_hazard_curb_${ci}`, curbGeo, matHazard);
        curb.position.set(0, L.deckH + 0.006, cz);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    const floorLedGeo = makeRoundedBox(L.wallW - 0.04, 0.014, 0.026, 0.004, 1, 2.2);
    for (const [li, lz] of [[1, 0.66], [2, -0.45]]) {
        const led = makeMesh(`deck_led_strip_${li}`, floorLedGeo, matGlow, false);
        led.position.set(0, L.deckH + 0.002, lz);
        animGroup.add(led);
    }
    floorLedGeo.dispose();

    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const pierH = L.wallH - L.deckH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.024, L.dadoH, L.wallD + 0.044, 0.012, 1, L.smooth);
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, L.doorH, L.wallD + 0.06, 0.012, 1, L.smooth));
    const rearRibGeo = makeRoundedBox(0.11, pierH - 0.16, 0.055, 0.010, 1, L.smooth);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`bulkhead_pier_${tag}`, pierGeo, matHull));
        pier.position.set(px, L.deckH + pierH * 0.5, L.wallZ);
        animGroup.add(pier);

        const dado = makeMesh(`bulkhead_dado_${tag}`, dadoGeo, matFrame);
        dado.position.set(px, L.deckH + L.dadoH * 0.5, L.wallZ);
        animGroup.add(dado);

        const jamb = makeMesh(`door_jamb_${tag}`, jambGeo, matFrame);
        jamb.position.set(sgn * (L.doorW * 0.5 + 0.045), L.deckH + L.doorH * 0.5, L.wallZ);
        animGroup.add(jamb);

        const rearRib = makeMesh(`exterior_hull_stiffener_${tag}`, rearRibGeo, matFrame);
        rearRib.position.set(sgn * 0.72, L.deckH + pierH * 0.5, L.wallZ - L.wallD * 0.5 - 0.018);
        animGroup.add(rearRib);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    jambGeo.dispose();
    rearRibGeo.dispose();

    const headerH = L.wallH - L.corniceH - (L.deckH + L.doorH);
    const wallHeader = markNamedPart(makeMesh(
        'bulkhead_header',
        makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matHull
    ));
    wallHeader.position.set(0, L.deckH + L.doorH + headerH * 0.5, L.wallZ);
    animGroup.add(wallHeader);

    const doorLintel = markNamedPart(makeMesh(
        'door_lintel_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.22, 0.13, L.wallD + 0.075, 0.012, 1, L.smooth)),
        matFrame
    ));
    doorLintel.position.set(0, L.deckH + L.doorH + 0.065, L.wallZ);
    animGroup.add(doorLintel);

    const wallCornice = markNamedPart(makeMesh(
        'bulkhead_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matFrame
    ));
    wallCornice.position.set(0, L.wallH - L.corniceH * 0.5, L.wallZ + 0.02);
    animGroup.add(wallCornice);

    mountSurfaceDecal('decal_sector_sign_front', wallHeader, decalSector, [0.68, Math.min(0.17, headerH * 0.55)], {
        face: '+z', surfaceOffset: 0.005, offsetUV: [0, 0.04], conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_hull_id_back', wallHeader, decalHullId, [0.66, Math.min(0.17, headerH * 0.55)], {
        face: '-z', surfaceOffset: 0.005, offsetUV: [0, 0.04], conformToSurface: 'auto'
    });

    const vestibule = markNamedPart(makeMesh(
        'airlock_vestibule',
        makeRecessedPanel(L.doorW - 0.02, L.doorH - 0.02, 0.24, 0.06, 0.20, 0.010),
        matFrame
    ));
    vestibule.position.set(0, L.deckH + L.doorH * 0.5, L.wallZ - 0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const innerHatch = makeMesh(
        'airlock_inner_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56, 1.48, 0.036, 0.010, 1, L.smooth)),
        matHull
    );
    innerHatch.position.set(0, L.deckH + 0.94, L.wallZ - 0.13);
    animGroup.add(innerHatch);

    const innerStatus = makeMesh(
        'airlock_inner_status_bar',
        makeRoundedBox(0.34, 0.045, 0.024, 0.006, 1, 2.2),
        matGlow, false
    );
    innerStatus.position.set(0, L.deckH + 1.54, L.wallZ - 0.115);
    animGroup.add(innerStatus);

    const leafW = L.doorW * 0.5 - 0.008;
    const leafH = L.doorH - 0.03;
    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafH, 0.056, 0.010, 2, L.smooth));
    const chevronGeo = makeRoundedBox(leafW * 0.68, 0.42, 0.072, 0.008, 1, 2.4);
    const viewGeo = makeRoundedBox(leafW * 0.56, 0.34, 0.074, 0.010, 1, 2.4);
    const lockBarGeo = makeRoundedBox(leafW * 0.72, 0.065, 0.076, 0.006, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const slideLimits = sgn > 0 ? [0, L.slideMax] : [-L.slideMax, 0];
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [0, L.deckH, L.wallZ + 0.10], {
            role: 'blast_door_slide', kind: 'prismatic_slide', axes: ['x'],
            limitsMeters: { x: slideLimits }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, {
            rot: [0, 0, 0], pos: [sgn * openAmount * L.slideMax, 0, 0]
        });

        const cx = sgn * (leafW * 0.5 + 0.004);
        const leaf = markNamedPart(makeMesh(`blast_door_leaf_${tag}`, leafGeo, matHull));
        leaf.position.set(cx, leafH * 0.5 + 0.012, 0);
        doorOff.add(leaf);

        const chevron = makeMesh(`blast_door_armor_${tag}`, chevronGeo, matFrame);
        chevron.position.set(cx, 0.56, 0);
        doorOff.add(chevron);

        const viewport = makeMesh(`blast_door_viewport_${tag}`, viewGeo, matGlass, false);
        viewport.position.set(cx, 1.38, 0);
        doorOff.add(viewport);

        const lockBar = makeMesh(`blast_door_lock_${tag}`, lockBarGeo, matHazard);
        lockBar.position.set(cx, 0.98, 0);
        doorOff.add(lockBar);
    }
    leafGeo.dispose();
    chevronGeo.dispose();
    viewGeo.dispose();
    lockBarGeo.dispose();

    if (hasOverheadRibs) {
        const ribPts = [
            [-0.86, L.deckH - 0.01],
            [-0.48, L.deckH - 0.01],
            [-0.48, L.wallH - 0.58],
            [0.74, L.wallH - 0.24],
            [0.74, L.wallH - 0.04],
            [-0.86, L.wallH - 0.04]
        ];
        const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.11, 0.012, { axis: 'x', cornerRadius: 0.025 }));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rib = markNamedPart(makeMesh(`corridor_arch_rib_${tag}`, ribGeo, matFrame));
            rib.position.set(sgn * 0.88, 0, 0);
            animGroup.add(rib);
        }
        ribGeo.dispose();

        const ceilingDeck = markNamedPart(makeMesh(
            'corridor_ceiling_deck',
            makeRoundedBox(L.wallW, 0.14, 1.24, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
            matHull
        ));
        ceilingDeck.position.set(0, L.wallH - 0.07, 0.14);
        animGroup.add(ceilingDeck);

        const ceilingLed = markNamedPart(makeMesh(
            'corridor_ceiling_led',
            makeRoundedBox(1.54, 0.024, 0.085, 0.006, 1, 2.2),
            matGlow, false
        ));
        ceilingLed.position.set(0, L.wallH - 0.148, 0.16);
        animGroup.add(ceilingLed);

        const roofBay = markNamedPart(makeMesh(
            'roof_radiator_bay',
            makeRecessedPanel(1.24, 0.06, 0.68, 0.08, 0.036, 0.008, { upAxis: '+y' }),
            matFrame
        ));
        roofBay.position.set(0, L.wallH + 0.024, 0.16);
        animGroup.add(roofBay);

        const finGeo = makeRoundedBox(1.02, 0.028, 0.045, 0.005, 1, 2.4);
        for (const [fi, fz] of [[1, 0.02], [2, 0.30]]) {
            const fin = makeMesh(`roof_radiator_fin_${fi}`, finGeo, matMetal);
            fin.position.set(0, L.wallH + 0.028, fz);
            animGroup.add(fin);
        }
        finGeo.dispose();
    }

    if (hasConduitPipes) {
        const pipeLen = L.wallW - 0.016;
        const pipeProfile = [
            [0, -pipeLen * 0.5], [L.rPipe, -pipeLen * 0.5],
            [L.rPipe, pipeLen * 0.5], [0, pipeLen * 0.5]
        ];
        const pipeGeo = makeLatheProfile(pipeProfile, 12);
        const clampGeo = makeRoundedBox(0.055, L.rPipe * 2.5, L.rPipe * 2.6, 0.008, 1, 2.4);

        for (const [pi, py] of [[1, L.deckH + 0.24], [2, L.wallH - L.corniceH - 0.14]]) {
            const pipe = markNamedPart(makeMesh(`conduit_pipe_${pi}`, pipeGeo, matMetal));
            pipe.rotation.z = -Math.PI * 0.5;
            pipe.position.set(0, py, L.wallZ + L.wallD * 0.5 + 0.055);
            animGroup.add(pipe);

            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const pClamp = makeMesh(`conduit_clamp_${pi}_${tag}`, clampGeo, matFrame);
                pClamp.position.set(sgn * 0.72, py, L.wallZ + L.wallD * 0.5 + 0.04);
                animGroup.add(pClamp);
            }
        }
        pipeGeo.dispose();
        clampGeo.dispose();

        const canProfile = [
            [0, 0], [L.rCanister, 0.02], [L.rCanister, 0.74],
            [L.rCanister * 0.65, 0.80], [0, 0.80]
        ];
        const canGeo = makeLatheProfile(canProfile, 14);
        const brkGeo = makeRoundedBox(0.18, 0.06, 0.14, 0.008, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const canister = markNamedPart(makeMesh(`exterior_coolant_tank_${tag}`, canGeo, matMetal));
            canister.position.set(sgn * 0.62, L.deckH + 0.52, L.wallZ - L.wallD * 0.5 - 0.095);
            animGroup.add(canister);

            const brk = makeMesh(`exterior_tank_bracket_${tag}`, brkGeo, matHazard);
            brk.position.set(sgn * 0.62, L.deckH + 0.90, L.wallZ - L.wallD * 0.5 - 0.055);
            animGroup.add(brk);
        }
        canGeo.dispose();
        brkGeo.dispose();

        const wallTerm = markNamedPart(makeMesh(
            'airlock_wall_terminal',
            makeRecessedPanel(0.22, 0.34, 0.065, 0.028, 0.028, 0.006),
            matFrame
        ));
        wallTerm.position.set(0.71, L.deckH + 1.18, L.wallZ + L.wallD * 0.5 + 0.024);
        animGroup.add(wallTerm);

        const termLed = makeMesh(
            'airlock_terminal_screen',
            makeRoundedBox(0.14, 0.18, 0.016, 0.004, 1, 2.2),
            matGlow, false
        );
        termLed.position.set(0.71, L.deckH + 1.21, L.wallZ + L.wallD * 0.5 + 0.042);
        animGroup.add(termLed);
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, L.deckH, 0.12], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-0.71, L.deckH + 1.24, L.wallZ + L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_corridor_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckH * 0.5, 0], halfExtents: [L.wallW * 0.5, L.deckH * 0.5, L.corridorD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_corridor_bulkhead', type: 'box', parentNode: animGroup,
        center: [0, L.deckH + (L.wallH - L.deckH) * 0.5, L.wallZ],
        halfExtents: [L.wallW * 0.5, (L.wallH - L.deckH) * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });
    if (hasOverheadRibs) {
        addCollider({
            name: 'col_corridor_ceiling', type: 'box', parentNode: animGroup,
            center: [0, L.wallH - 0.07, 0.14], halfExtents: [L.wallW * 0.5, 0.07, 0.62],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}