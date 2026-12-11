// Asset: space_corridor_tube | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked pressurized orbital corridor tube with hollow octagonal hull, structural ribs & viewports

export const meta = {
    id: 'space_corridor_tube',
    name: 'Space Corridor Tube',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_corridor', 'tiling_wall'],
    sceneTags: ['space', 'scifi', 'corridor', 'tube', 'station', 'modular', 'cleanroom'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'deep_slate', 'hazard_industrial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        corridorHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.2, step: 0.2 },
        ribCount: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasViewport: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Orbital Hab Tube', values: { colorway: 'orbital_white', accentColor: '', corridorHeight: 2.8, ribCount: 3, hasViewport: true, nightMode: false } },
        compact_min: { label: 'Compact Service Tunnel', values: { colorway: 'orbital_white', accentColor: '', corridorHeight: 2.4, ribCount: 2, hasViewport: false, nightMode: false } },
        grand_max: { label: 'Tall Observatory Gallery', values: { colorway: 'deep_slate', accentColor: '', corridorHeight: 3.2, ribCount: 4, hasViewport: true, nightMode: false } },
        night_or_state: { label: 'Night Orbital Transit', values: { colorway: 'deep_slate', accentColor: '#00E5FF', corridorHeight: 2.6, ribCount: 3, hasViewport: true, nightMode: true } },
        alt_silhouette: { label: 'Armored Cargo Conduit', values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', corridorHeight: 3.0, ribCount: 4, hasViewport: false, nightMode: false } }
    },
    relatedAssets: ['space_airlock_bulkhead', 'space_cargo_crate', 'space_control_console', 'space_junction_hub'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'deep_slate', 'hazard_industrial'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const corridorHeight = clamp(options.corridorHeight, 2.4, 3.2, 2.8);
    const ribCount = clampInt(options.ribCount, 2, 4, 3);
    const hasViewport = options.hasViewport !== undefined ? Boolean(options.hasViewport) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, corridorHeight, ribCount, hasViewport, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#E6ECF2', frame: '#4B5563', deck: '#37404C', metal: '#B8C4D0', glass: '#8FD3F4', glow: '#00E5FF', signBg: '#1E2733' },
        deep_slate: { hull: '#5A6574', frame: '#2E3540', deck: '#242A33', metal: '#9CA8B8', glass: '#7CC4E8', glow: '#00E5FF', signBg: '#161C24' },
        hazard_industrial: { hull: '#C6CDD4', frame: '#3A414A', deck: '#2D323A', metal: '#D4A24C', glass: '#8FD3F4', glow: '#FF9E2C', signBg: '#232830' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        corridorH: corridorHeight,
        tubeDepth: 2.16,
        halfD: 1.08,
        deckH: 0.24,
        wallThick: 0.16,
        midWallH: corridorHeight - 1.0,
        haunchSpan: 0.56,
        haunchThick: 0.14,
        roofSpanZ: 1.46,
        floorSpanZ: 1.50,
        viewW: 1.16,
        viewBandH: 0.26,
        rPipe: 0.044,
        rRail: 0.018,
        rBolt: 0.016,
        ribCount,
        hasViewport,
        signX: ribCount === 2 ? 0.0 : ribCount === 3 ? 0.38 : 0.52
    });

    const matHull = makeMat('mat_tube_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.62,
        metalness: 0.08,
        microTexture: true,
        microKind: 'panel_lines',
        aoYRange: [0, L.corridorH]
    });
    const matFrame = makeMat('mat_tube_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.36,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoYRange: [0, L.corridorH]
    });
    const matDeck = makeMat('mat_tube_deck', 'stone_mineral', {
        color: pal.deck,
        roughness: 0.86,
        metalness: 0.04,
        microTexture: true,
        microKind: 'knurled_grip',
        aoYRange: [0, L.corridorH]
    });
    const matMetal = makeMat('mat_tube_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90,
        aoYRange: [0, L.corridorH]
    });
    const matGlass = makeMat('mat_tube_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.40,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_tube_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalStencil = makeCanvasDecal('decal_corridor_stencil', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = glowHex;
        ctx.fillRect(0, 0, 26, h);
        ctx.fillRect(w - 18, 0, 18, h);
        ctx.strokeStyle = '#9FB0C4';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E6ECF2';
        ctx.font = 'bold 46px monospace';
        ctx.fillText('SEC-04 // HAB', 46, 86, w - 92);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('PRESSURIZED 101.3 kPa', 46, 134, w - 92);
        for (let i = 0; i < 6; i++) {
            ctx.fillStyle = i < 4 ? glowHex : '#4A5568';
            ctx.fillRect(46 + i * 38, 158, 28, 16);
        }
    }, { width: 512, height: 200, roughness: 0.42, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tube_hull) matByName.mat_tube_hull.color.set(p.hull);
        if (matByName.mat_tube_frame) matByName.mat_tube_frame.color.set(p.frame);
        if (matByName.mat_tube_deck) matByName.mat_tube_deck.color.set(p.deck);
        if (matByName.mat_tube_metal) matByName.mat_tube_metal.color.set(p.metal);
        if (matByName.mat_tube_glass) matByName.mat_tube_glass.color.set(p.glass);
        if (matByName.mat_tube_glow) {
            matByName.mat_tube_glow.color.set(g);
            setDayEmissive(matByName.mat_tube_glow, g, 0.30);
            setNightEmissive(matByName.mat_tube_glow, g, 1.45);
        }
    });

    // ---- 1. Primary Hollow Octagonal Hull (Flush x = ±1.000m Mating Faces) ----
    const deckSlab = markNamedPart(makeMesh(
        'corridor_floor_deck',
        makeRoundedBox(L.tileW, L.deckH, L.floorSpanZ, 0.012, { segments: 1, smoothness: roleProfile.smoothness, flatAxes: ['x'] }),
        matDeck
    ));
    deckSlab.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(deckSlab);

    const roofCrown = markNamedPart(makeMesh(
        'corridor_roof_crown',
        makeRoundedBox(L.tileW, L.wallThick, L.roofSpanZ, 0.014, { segments: 1, smoothness: roleProfile.smoothness, flatAxes: ['x'] }),
        matHull
    ));
    roofCrown.position.set(0, L.corridorH - L.wallThick * 0.5, 0);
    animGroup.add(roofCrown);

    const haunchGeo = makeRoundedBox(L.tileW, L.haunchThick, L.haunchSpan, 0.012, { segments: 1, smoothness: roleProfile.smoothness, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const botHaunch = markNamedPart(makeMesh(`hull_haunch_bot_${tag}`, haunchGeo, matFrame));
        botHaunch.position.set(0, 0.34, sgn * 0.90);
        botHaunch.rotation.x = -sgn * Math.PI * 0.25;
        animGroup.add(botHaunch);

        const topHaunch = markNamedPart(makeMesh(`hull_haunch_top_${tag}`, haunchGeo, matHull));
        topHaunch.position.set(0, L.corridorH - 0.34, sgn * 0.90);
        topHaunch.rotation.x = sgn * Math.PI * 0.25;
        animGroup.add(topHaunch);
    }
    haunchGeo.dispose();

    // ---- 2. Side Walls: Panoramic Viewports OR Armored Service Bays ----
    const sideWallZ = L.halfD - L.wallThick * 0.5;
    if (L.hasViewport) {
        const viewH = L.midWallH - L.viewBandH * 2;
        const pierW = (L.tileW - L.viewW) * 0.5;
        const bandGeo = makeRoundedBox(L.tileW, L.viewBandH, L.wallThick, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
        const pierGeo = makeRoundedBox(pierW, viewH + 0.02, L.wallThick, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
        const glassGeo = makeRoundedBox(L.viewW - 0.04, viewH - 0.04, 0.028, 0.006, 1, 2.4);
        const bezelHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.viewW + 0.08, 0.056, L.wallThick + 0.044, 0.010, 1, 2.5));
        const bezelVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, viewH + 0.04, L.wallThick + 0.044, 0.010, 1, 2.5));
        const railGeo = new THREE.CylinderGeometry(L.rRail, L.rRail, L.viewW - 0.06, lodSeg(10, 6));
        const postGeo = new THREE.CylinderGeometry(L.rRail * 0.8, L.rRail * 0.8, 0.09, lodSeg(8, 6));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'f' : 'b';
            const sill = markNamedPart(makeMesh(`wall_sill_${tag}`, bandGeo, matHull));
            sill.position.set(0, 0.50 + L.viewBandH * 0.5, sgn * sideWallZ);
            animGroup.add(sill);

            const lintel = markNamedPart(makeMesh(`wall_lintel_${tag}`, bandGeo, matHull));
            lintel.position.set(0, L.corridorH - 0.50 - L.viewBandH * 0.5, sgn * sideWallZ);
            animGroup.add(lintel);

            for (const xSgn of [-1, 1]) {
                const xTag = xSgn > 0 ? 'r' : 'l';
                const pier = makeMesh(`wall_pier_${tag}_${xTag}`, pierGeo, matHull);
                pier.position.set(xSgn * (L.tileW * 0.5 - pierW * 0.5), L.corridorH * 0.5, sgn * sideWallZ);
                animGroup.add(pier);

                const bezelV = makeMesh(`viewport_bezel_v_${tag}_${xTag}`, bezelVGeo, matFrame);
                bezelV.position.set(xSgn * (L.viewW * 0.5 + 0.016), L.corridorH * 0.5, sgn * sideWallZ);
                animGroup.add(bezelV);
            }

            for (const [bTag, by] of [['bot', 0.50 + L.viewBandH - 0.014], ['top', L.corridorH - 0.50 - L.viewBandH + 0.014]]) {
                const bezelH = makeMesh(`viewport_bezel_${bTag}_${tag}`, bezelHGeo, matFrame);
                bezelH.position.set(0, by, sgn * sideWallZ);
                animGroup.add(bezelH);
            }

            const glass = markNamedPart(makeMesh(`viewport_glass_${tag}`, glassGeo, matGlass, false));
            glass.position.set(0, L.corridorH * 0.5, sgn * sideWallZ);
            animGroup.add(glass);

            const rail = makeMesh(`interior_handrail_${tag}`, railGeo, matMetal);
            rail.rotation.z = -Math.PI * 0.5;
            rail.position.set(0, 0.50 + L.viewBandH + 0.09, sgn * (sideWallZ - L.wallThick * 0.5 - 0.055));
            animGroup.add(rail);

            for (const px of [-0.46, 0.46]) {
                const post = makeMesh(`handrail_post_${tag}_${px > 0 ? 'r' : 'l'}`, postGeo, matFrame);
                post.rotation.x = Math.PI * 0.5;
                post.position.set(px, 0.50 + L.viewBandH + 0.09, sgn * (sideWallZ - L.wallThick * 0.5 - 0.018));
                animGroup.add(post);
            }
        }
        bandGeo.dispose();
        pierGeo.dispose();
        glassGeo.dispose();
        bezelHGeo.dispose();
        bezelVGeo.dispose();
        railGeo.dispose();
        postGeo.dispose();
    } else {
        const solidWallGeo = makeRoundedBox(L.tileW, L.midWallH, L.wallThick, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
        const bayH = Math.min(1.02, L.midWallH - 0.34);
        const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.84, Math.min(0.80, bayH - 0.10), 0.036, 0.010, 1, 2.5));
        const handleGeo = makeRoundedBox(0.18, 0.036, 0.044, 0.008, 1, 2.4);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'f' : 'b';
            const wall = markNamedPart(makeMesh(`hull_side_wall_${tag}`, solidWallGeo, matHull));
            wall.position.set(0, L.corridorH * 0.5, sgn * sideWallZ);
            animGroup.add(wall);

            const extBay = markNamedPart(makeMesh(
                `hull_service_bay_${tag}`,
                makeRecessedPanel(1.06, bayH, 0.10, 0.075, 0.058, 0.010, { face: sgn > 0 ? '+z' : '-z' }),
                matFrame
            ));
            extBay.position.set(0, L.corridorH * 0.5, sgn * (L.halfD + 0.038));
            animGroup.add(extBay);

            const intHatch = makeMesh(`interior_hatch_${tag}`, hatchGeo, matFrame);
            intHatch.position.set(0, L.corridorH * 0.5, sgn * (sideWallZ - L.wallThick * 0.5 - 0.012));
            animGroup.add(intHatch);

            const latch = makeMesh(`interior_hatch_latch_${tag}`, handleGeo, matMetal);
            latch.position.set(0.28, L.corridorH * 0.5, sgn * (sideWallZ - L.wallThick * 0.5 - 0.034));
            animGroup.add(latch);
        }
        solidWallGeo.dispose();
        hatchGeo.dispose();
        handleGeo.dispose();
    }

    // ---- 3. Interior Grated Walkway, Ceiling Light Strip & Guide Strips ----
    const grateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.026, 1.06, 0.008, 1, 2.5));
    for (const [gi, gx] of [[-0.64], [0.0], [0.64]].entries()) {
        const grate = makeMesh(`floor_grate_${gi + 1}`, grateGeo, matFrame);
        grate.position.set(gx[0], L.deckH + 0.006, 0);
        animGroup.add(grate);
    }
    grateGeo.dispose();

    const ceilHousing = markNamedPart(makeMesh(
        'ceiling_light_housing',
        makeRoundedBox(1.88, 0.044, 0.24, 0.010, 1, 2.4),
        matFrame
    ));
    ceilHousing.position.set(0, L.corridorH - L.wallThick - 0.014, 0);
    animGroup.add(ceilHousing);

    const ceilStrip = markNamedPart(makeMesh(
        'ceiling_light_strip',
        makeRoundedBox(1.78, 0.020, 0.12, 0.006, 1, 2.4),
        matGlow,
        false
    ));
    ceilStrip.position.set(0, L.corridorH - L.wallThick - 0.036, 0);
    animGroup.add(ceilStrip);

    const guideGeo = makeRoundedBox(1.84, 0.028, 0.022, 0.006, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const guide = makeMesh(`floor_guide_strip_${sgn > 0 ? 'f' : 'b'}`, guideGeo, matGlow, false);
        guide.position.set(0, L.deckH + 0.06, sgn * 0.75);
        animGroup.add(guide);
    }
    guideGeo.dispose();

    // ---- 4. Structural Pressure Ribs (Structure Knob: ribCount = 2..4) ----
    const ribSpanX = L.ribCount === 2 ? 1.48 : L.ribCount === 3 ? 1.52 : 1.56;
    const ribRoofGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105, 0.088, L.roofSpanZ + 0.06, 0.014, 1, 2.5));
    const ribHaunchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105, 0.082, L.haunchSpan + 0.04, 0.012, 1, 2.5));
    const ribSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086, L.midWallH + 0.08, 0.086, 0.012, 1, 2.5));

    for (let i = 0; i < L.ribCount; i++) {
        const rx = -ribSpanX * 0.5 + (i / (L.ribCount - 1)) * ribSpanX;
        const ribRoof = markNamedPart(makeMesh(`pressure_rib_roof_${i + 1}`, ribRoofGeo, matFrame));
        ribRoof.position.set(rx, L.corridorH + 0.024, 0);
        animGroup.add(ribRoof);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'f' : 'b';
            const ribTopH = makeMesh(`pressure_rib_top_${tag}_${i + 1}`, ribHaunchGeo, matFrame);
            ribTopH.position.set(rx, L.corridorH - 0.31, sgn * 0.93);
            ribTopH.rotation.x = sgn * Math.PI * 0.25;
            animGroup.add(ribTopH);

            const ribSide = makeMesh(`pressure_rib_side_${tag}_${i + 1}`, ribSideGeo, matFrame);
            ribSide.position.set(rx, L.corridorH * 0.5, sgn * (L.halfD + 0.022));
            animGroup.add(ribSide);

            const ribBotH = makeMesh(`pressure_rib_bot_${tag}_${i + 1}`, ribHaunchGeo, matFrame);
            ribBotH.position.set(rx, 0.31, sgn * 0.93);
            ribBotH.rotation.x = -sgn * Math.PI * 0.25;
            animGroup.add(ribBotH);
        }
    }
    ribRoofGeo.dispose();
    ribHaunchGeo.dispose();
    ribSideGeo.dispose();

    // ---- 5. End Docking Bulkhead Collars & Chunky Fasteners (Inset |x| <= 0.996m) ----
    const collarTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.072, L.roofSpanZ + 0.04, 0.010, 1, 2.4));
    const collarSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, L.midWallH + 0.14, 0.072, 0.010, 1, 2.4));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.036, lodSeg(6, 6));

    for (const xSgn of [-1, 1]) {
        const xTag = xSgn > 0 ? 'r' : 'l';
        const cx = xSgn * 0.958;
        const cTop = markNamedPart(makeMesh(`dock_collar_top_${xTag}`, collarTopGeo, matMetal));
        cTop.position.set(cx, L.corridorH + 0.016, 0);
        animGroup.add(cTop);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const cSide = makeMesh(`dock_collar_side_${xTag}_${zTag}`, collarSideGeo, matMetal);
            cSide.position.set(cx, L.corridorH * 0.5, zSgn * (L.halfD + 0.016));
            animGroup.add(cSide);

            for (const by of [0.76, L.corridorH - 0.76]) {
                const bolt = makeMesh(`collar_bolt_${xTag}_${zTag}_${by > 1.2 ? 't' : 'b'}`, boltGeo, matFrame);
                bolt.rotation.x = Math.PI * 0.5;
                bolt.position.set(cx, by, zSgn * (L.halfD + 0.046));
                animGroup.add(bolt);
            }
        }
    }
    collarTopGeo.dispose();
    collarSideGeo.dispose();
    boltGeo.dispose();

    // ---- 6. Top-Down Dorsal Spine Tray, Coolant Conduits & External Pipes ----
    const roofTray = markNamedPart(makeMesh(
        'roof_spine_tray',
        makeRecessedPanel(1.88, 0.072, 0.52, 0.065, 0.042, 0.010, { upAxis: '+y' }),
        matFrame
    ));
    roofTray.position.set(0, L.corridorH + 0.028, 0);
    animGroup.add(roofTray);

    const pipeGeo = new THREE.CylinderGeometry(L.rPipe, L.rPipe, 1.96, lodSeg(10, 6));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.11, 0.12, 0.010, 1, 2.4));
    for (const zSgn of [-1, 1]) {
        const tag = zSgn > 0 ? 'f' : 'b';
        const roofPipe = markNamedPart(makeMesh(`roof_coolant_pipe_${tag}`, pipeGeo, matMetal));
        roofPipe.rotation.z = -Math.PI * 0.5;
        roofPipe.position.set(0, L.corridorH + 0.056, zSgn * 0.44);
        animGroup.add(roofPipe);

        const lowerPipe = makeMesh(`lower_conduit_pipe_${tag}`, pipeGeo, matMetal);
        lowerPipe.rotation.z = -Math.PI * 0.5;
        lowerPipe.position.set(0, 0.22, zSgn * 0.94);
        animGroup.add(lowerPipe);

        for (const px of [-0.52, 0.52]) {
            const pClamp = makeMesh(`pipe_clamp_${tag}_${px > 0 ? 'r' : 'l'}`, clampGeo, matFrame);
            pClamp.position.set(px, L.corridorH + 0.042, zSgn * 0.44);
            animGroup.add(pClamp);
        }
    }
    pipeGeo.dispose();
    clampGeo.dispose();

    // ---- 7. Exterior Sector Nameplates + Surface Decals + Status Pips ----
    const plaqueGeo = makeRoundedBox(0.38, 0.145, 0.026, 0.008, 1, 2.4);
    const pipGeo = makeRoundedBox(0.14, 0.028, 0.024, 0.006, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const plaque = markNamedPart(makeMesh(`sector_plaque_${tag}`, plaqueGeo, matFrame));
        plaque.position.set(L.signX, L.corridorH - 0.62, sgn * (L.halfD + 0.012));
        animGroup.add(plaque);

        mountSurfaceDecal(`decal_sector_${tag}`, plaque, decalStencil, [0.34, 0.125], {
            face: sgn > 0 ? '+z' : '-z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        const pip = makeMesh(`status_pip_${tag}`, pipGeo, matGlow, false);
        pip.position.set(-L.signX, L.corridorH - 0.62, sgn * (L.halfD + 0.014));
        animGroup.add(pip);
    }
    plaqueGeo.dispose();
    pipGeo.dispose();

    // ---- 8. Standard Sockets & Hollow Walk-Through Architecture Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, L.deckH + 0.019, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.corridorH + 0.064, 0], [0, 0, 0], { accepts: ['prop_small', 'pipe_port'] });

    addCollider({ name: 'col_corridor_floor', type: 'box', parentNode: animGroup, center: [0, L.deckH * 0.5, 0], halfExtents: [1.0, L.deckH * 0.5, 0.92], layer: 'architecture' });
    addCollider({ name: 'col_corridor_roof', type: 'box', parentNode: animGroup, center: [0, L.corridorH - L.wallThick * 0.5, 0], halfExtents: [1.0, L.wallThick * 0.5 + 0.04, 0.86], layer: 'architecture' });
    addCollider({ name: 'col_corridor_wall_f', type: 'box', parentNode: animGroup, center: [0, L.corridorH * 0.5, sideWallZ], halfExtents: [1.0, L.corridorH * 0.44, L.wallThick * 0.5 + 0.04], layer: 'architecture' });
    addCollider({ name: 'col_corridor_wall_b', type: 'box', parentNode: animGroup, center: [0, L.corridorH * 0.5, -sideWallZ], halfExtents: [1.0, L.corridorH * 0.44, L.wallThick * 0.5 + 0.04], layer: 'architecture' });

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