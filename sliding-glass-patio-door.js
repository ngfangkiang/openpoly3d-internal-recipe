// Asset: sliding_glass_patio_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m grid-locked architectural sliding glass patio door with dual-track prismatic slide rig, optional transom/louver canopy, and muntin grids.

export const meta = {
    id: 'sliding_glass_patio_door',
    name: 'Sliding Glass Patio Door',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'sliding_door', 'tiling_wall'],
    sceneTags: ['modern', 'patio', 'sliding_door', 'glass', 'architectural', 'modular', 'building'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'charcoal_oak', options: ['charcoal_oak', 'alpine_white', 'bronze_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        transomStyle: { type: 'select', group: 'structure', default: 'mullion_transom', options: ['solid_header', 'mullion_transom', 'louver_canopy'] },
        hasSecurityGrid: { type: 'boolean', group: 'structure', default: false },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Charcoal Oak Transom',
            values: { colorway: 'charcoal_oak', accentColor: '', wallHeight: 3.0, transomStyle: 'mullion_transom', hasSecurityGrid: false, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Compact White Flush',
            values: { colorway: 'alpine_white', accentColor: '', wallHeight: 2.6, transomStyle: 'solid_header', hasSecurityGrid: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Canopy French Open',
            values: { colorway: 'bronze_cedar', accentColor: '', wallHeight: 3.4, transomStyle: 'louver_canopy', hasSecurityGrid: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Evening Patio Glow',
            values: { colorway: 'charcoal_oak', accentColor: '#FFB347', wallHeight: 3.0, transomStyle: 'louver_canopy', hasSecurityGrid: false, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Alpine French Grid',
            values: { colorway: 'alpine_white', accentColor: '#7CE8FF', wallHeight: 3.2, transomStyle: 'mullion_transom', hasSecurityGrid: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['patio_pergola_canopy', 'modern_glass_balustrade_2m', 'exterior_wood_slat_wall_2m', 'patio_planter_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['charcoal_oak', 'alpine_white', 'bronze_cedar'], 'charcoal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const transomStyle = pick(options.transomStyle, ['solid_header', 'mullion_transom', 'louver_canopy'], 'mullion_transom');
    const hasSecurityGrid = Boolean(options.hasSecurityGrid);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, transomStyle, hasSecurityGrid, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        charcoal_oak: { wall: '#E6E1D8', trim: '#C8C1B4', frame: '#2E343D', wood: '#9C6B3F', steel: '#B8C4D0', glass: '#8FD3F4', glow: '#FFB347', gasket: '#23272E' },
        alpine_white: { wall: '#F2F4F7', trim: '#D6DCE4', frame: '#ECEFF4', wood: '#B88958', steel: '#C2CDD8', glass: '#A2DDF7', glow: '#FFF0C2', gasket: '#3A414A' },
        bronze_cedar: { wall: '#D8CFC2', trim: '#B7AA98', frame: '#4A3C32', wood: '#875432', steel: '#D4A24C', glass: '#92CEDF', glow: '#FF9E2C', gasket: '#2B241E' }
    };
    const pal = PALETTES[colorway] || PALETTES.charcoal_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasTransom = transomStyle !== 'solid_header';
    const hasCanopy = transomStyle === 'louver_canopy';

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        corniceH: 0.16,
        dadoH: 0.36,
        openingW: 1.64,
        openingH: 2.16,
        frameThick: 0.055,
        frameD: 0.22,
        sillH: 0.056,
        sillD: 0.34,
        leafW: 0.80,
        leafH: 2.03,
        leafD: 0.052,
        stileW: 0.068,
        railTopH: 0.068,
        railBotH: 0.095,
        trackFrontZ: 0.042,
        trackRearZ: -0.042,
        maxSlideX: 0.72,
        canopyW: 1.88,
        canopyProj: 0.44,
        canopyY: 2.22,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matWall = makeMat('mat_patio_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.86, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_patio_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.04,
        aoYRange: [0, L.wallH]
    });
    const matFrame = makeMat('mat_patio_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_patio_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02,
        microTexture: true, microKind: 'wood'
    });
    const matSteel = makeMat('mat_patio_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGasket = makeMat('mat_patio_gasket', 'secondary_trim', {
        color: pal.gasket, roughness: 0.78, metalness: 0.04,
        microTexture: true, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_patio_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_patio_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_patio_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B3038';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C8B89A';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2EFE9';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('04', w * 0.5, h * 0.44, w - 40);
        ctx.fillStyle = '#C8B89A';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('PATIO', w * 0.5, h * 0.76, w - 40);
    }, { width: 256, height: 256, roughness: 0.38, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.charcoal_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_patio_wall) matByName.mat_patio_wall.color.set(p.wall);
        if (matByName.mat_patio_trim) matByName.mat_patio_trim.color.set(p.trim);
        if (matByName.mat_patio_frame) matByName.mat_patio_frame.color.set(p.frame);
        if (matByName.mat_patio_wood) matByName.mat_patio_wood.color.set(p.wood);
        if (matByName.mat_patio_steel) matByName.mat_patio_steel.color.set(p.steel);
        if (matByName.mat_patio_gasket) matByName.mat_patio_gasket.color.set(p.gasket);
        if (matByName.mat_patio_glass) matByName.mat_patio_glass.color.set(p.glass);
        if (matByName.mat_patio_glow) {
            matByName.mat_patio_glow.color.set(g);
            setDayEmissive(matByName.mat_patio_glow, g, 0.12);
            setNightEmissive(matByName.mat_patio_glow, g, 1.45);
        }
    });

    // 1. Primary 2.000m Grid-Locked Wall Shell (Flat X mating faces, zero overlap)
    const sidePierW = (L.wallW - L.openingW) * 0.5;
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.006, L.dadoH, L.wallD + 0.032, 0.010, 1, L.smoothness);
    const baseboardGeo = makeRoundedBox(sidePierW - 0.008, 0.12, 0.018, 0.004, 1, 2.4);

    let pierL = null;
    let pierR = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
        pier.position.set(px, pierH * 0.5, 0);
        animGroup.add(pier);
        if (sgn > 0) pierL = pier;
        else pierR = pier;

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(px, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const baseInt = makeMesh(`interior_baseboard_${tag}`, baseboardGeo, matWood);
        baseInt.position.set(px, 0.06, -(L.wallD * 0.5 + 0.009));
        animGroup.add(baseInt);

        const revealExt = makeMesh(`pier_reveal_ext_${tag}`, makeRoundedBox(0.018, pierH - L.dadoH - 0.08, 0.014, 0.004, 1, 2.5), matFrame);
        revealExt.position.set(sgn * (L.openingW * 0.5 + 0.035), L.dadoH + (pierH - L.dadoH - 0.08) * 0.5, L.wallD * 0.5 + 0.004);
        animGroup.add(revealExt);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    baseboardGeo.dispose();

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const dripLip = makeMesh('cornice_drip_lip', makeRoundedBox(L.wallW - 0.006, 0.022, 0.028, 0.004, 1, 2.6), matFrame);
    dripLip.position.set(0, L.wallH - L.corniceH - 0.011, L.wallD * 0.5 + 0.024);
    animGroup.add(dripLip);

    // 2. Upper Header or Glass Transom Assembly
    const headerSpanH = pierH - L.openingH;
    const headerGroup = [];
    if (hasTransom && headerSpanH >= 0.26) {
        const topBandH = Math.max(0.06, headerSpanH * 0.22);
        const transomH = headerSpanH - topBandH;
        const lintel = markNamedPart(makeMesh('wall_transom_lintel', makeRoundedBox(L.openingW, topBandH, L.wallD, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }), matWall));
        lintel.position.set(0, pierH - topBandH * 0.5, 0);
        animGroup.add(lintel);
        headerGroup.push(lintel);

        const tFrameTop = makeMesh('transom_frame_top', makeRoundedBox(L.openingW, 0.044, L.frameD, 0.006, 1, 2.5), matFrame);
        tFrameTop.position.set(0, L.openingH + transomH - 0.022, 0);
        const tFrameBot = makeMesh('transom_frame_bot', makeRoundedBox(L.openingW, 0.044, L.frameD, 0.006, 1, 2.5), matFrame);
        tFrameBot.position.set(0, L.openingH + 0.022, 0);
        animGroup.add(tFrameTop, tFrameBot);
        headerGroup.push(tFrameTop, tFrameBot);

        const tInnerH = Math.max(0.10, transomH - 0.088);
        const tSideGeo = makeRoundedBox(0.044, tInnerH, L.frameD, 0.006, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tSide = makeMesh(`transom_frame_side_${sgn > 0 ? 'l' : 'r'}`, tSideGeo, matFrame);
            tSide.position.set(sgn * (L.openingW * 0.5 - 0.022), L.openingH + transomH * 0.5, 0);
            animGroup.add(tSide);
        }
        tSideGeo.dispose();

        const mullGeo = makeRoundedBox(0.036, tInnerH, L.frameD - 0.02, 0.005, 1, 2.5);
        for (const [mi, mx] of [[1, -0.52], [2, 0.0], [3, 0.52]]) {
            const mull = makeMesh(`transom_mullion_${mi}`, mullGeo, matFrame);
            mull.position.set(mx, L.openingH + transomH * 0.5, 0);
            animGroup.add(mull);
        }
        mullGeo.dispose();

        const tGlass = markNamedPart(makeMesh('transom_glass_pane', makeRoundedBox(L.openingW - 0.09, tInnerH, 0.014, 0.002, 1, 2.0), matGlass, false));
        tGlass.position.set(0, L.openingH + transomH * 0.5, 0);
        animGroup.add(tGlass);
    } else {
        const solidHeader = markNamedPart(makeMesh('wall_header_solid', makeRoundedBox(L.openingW, headerSpanH, L.wallD, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }), matWall));
        solidHeader.position.set(0, L.openingH + headerSpanH * 0.5, 0);
        animGroup.add(solidHeader);
        headerGroup.push(solidHeader);

        const revealFront = makeMesh('header_recess_ext', makeRecessedPanel(L.openingW - 0.14, Math.min(0.24, headerSpanH * 0.52), 0.04, 0.03, 0.024, 0.006), matTrim);
        revealFront.position.set(0, L.openingH + headerSpanH * 0.5, L.wallD * 0.5 + 0.012);
        const revealBack = makeMesh('header_recess_int', makeRecessedPanel(L.openingW - 0.14, Math.min(0.24, headerSpanH * 0.52), 0.04, 0.03, 0.024, 0.006, { face: '-z' }), matTrim);
        revealBack.position.set(0, L.openingH + headerSpanH * 0.5, -(L.wallD * 0.5 + 0.012));
        animGroup.add(revealFront, revealBack);
    }

    // 3. Outer Thermal-Break Perimeter Frame & Dual-Track Sill
    const sillBase = markNamedPart(makeMesh('door_threshold_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.openingW, L.sillH, L.sillD, 0.008, 1, 2.5)), matFrame));
    sillBase.position.set(0, L.sillH * 0.5, 0.01);
    animGroup.add(sillBase);

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.openingW - 0.04, 0.014, 0.014, 0.003, 1, 2.4));
    for (const [tag, rz] of [['front', L.trackFrontZ], ['rear', L.trackRearZ]]) {
        const rail = makeMesh(`sill_track_rail_${tag}`, railGeo, matSteel);
        rail.position.set(0, L.sillH + 0.004, rz);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const stepNose = makeMesh('sill_exterior_nose', makeRoundedBox(L.openingW - 0.02, 0.026, 0.045, 0.006, 1, 2.5), matSteel);
    stepNose.position.set(0, 0.018, L.sillD * 0.5 + 0.024);
    animGroup.add(stepNose);

    const jambH = L.openingH - L.sillH - L.frameThick;
    const jambGeo = makeRoundedBox(L.frameThick, jambH, L.frameD, 0.007, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const jamb = makeMesh(`door_frame_jamb_${sgn > 0 ? 'l' : 'r'}`, jambGeo, matFrame);
        jamb.position.set(sgn * (L.openingW * 0.5 - L.frameThick * 0.5), L.sillH + jambH * 0.5, 0);
        animGroup.add(jamb);
    }
    jambGeo.dispose();

    const headTrack = markNamedPart(makeMesh('door_head_track', makeRoundedBox(L.openingW, L.frameThick, L.frameD, 0.007, 1, 2.5), matFrame));
    headTrack.position.set(0, L.openingH - L.frameThick * 0.5, 0);
    animGroup.add(headTrack);
    headerGroup.push(headTrack);

    // Helper to build a genuine hollow framed glass door leaf
    function buildDoorLeaf(prefix, parent, centerX, baseY, centerZ, isSliding) {
        const leafGroup = [];
        const innerGlassW = L.leafW - L.stileW * 2;
        const innerGlassH = L.leafH - L.railTopH - L.railBotH;
        const glassCenterY = baseY + L.railBotH + innerGlassH * 0.5;

        const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, L.leafH, L.leafD, 0.007, 1, 2.5));
        const stileL = makeMesh(`${prefix}_stile_l`, stileGeo, matFrame);
        stileL.position.set(centerX - L.leafW * 0.5 + L.stileW * 0.5, baseY + L.leafH * 0.5, centerZ);
        const stileR = makeMesh(`${prefix}_stile_r`, stileGeo, matFrame);
        stileR.position.set(centerX + L.leafW * 0.5 - L.stileW * 0.5, baseY + L.leafH * 0.5, centerZ);
        stileGeo.dispose();

        const topRail = makeMesh(`${prefix}_rail_top`, makeRoundedBox(innerGlassW, L.railTopH, L.leafD, 0.006, 1, 2.5), matFrame);
        topRail.position.set(centerX, baseY + L.leafH - L.railTopH * 0.5, centerZ);

        const botRail = makeMesh(`${prefix}_rail_bot`, makeRoundedBox(innerGlassW, L.railBotH, L.leafD, 0.006, 1, 2.5), matFrame);
        botRail.position.set(centerX, baseY + L.railBotH * 0.5, centerZ);

        const glass = markNamedPart(makeMesh(`${prefix}_glass`, makeRoundedBox(innerGlassW + 0.006, innerGlassH + 0.006, 0.012, 0.002, 1, 2.0), matGlass, false));
        glass.position.set(centerX, glassCenterY, centerZ);

        const gasket = makeMesh(`${prefix}_interlock_gasket`, makeRoundedBox(0.012, L.leafH - 0.02, 0.018, 0.003, 1, 2.2), matGasket);
        gasket.position.set(centerX + (isSliding ? -L.leafW * 0.5 - 0.004 : L.leafW * 0.5 + 0.004), baseY + L.leafH * 0.5, centerZ);

        parent.add(stileL, stileR, topRail, botRail, glass, gasket);
        leafGroup.push(stileL, stileR, topRail, botRail);

        if (hasSecurityGrid) {
            const vBar = makeMesh(`${prefix}_muntin_v`, makeRoundedBox(0.022, innerGlassH, 0.026, 0.004, 1, 2.4), matFrame);
            vBar.position.set(centerX, glassCenterY, centerZ);
            parent.add(vBar);

            const hBarGeo = makeRoundedBox(innerGlassW, 0.022, 0.030, 0.004, 1, 2.4);
            for (const [hi, frac] of [[1, 0.33], [2, 0.67]]) {
                const hBar = makeMesh(`${prefix}_muntin_h_${hi}`, hBarGeo, matFrame);
                hBar.position.set(centerX, baseY + L.railBotH + innerGlassH * frac, centerZ);
                parent.add(hBar);
            }
            hBarGeo.dispose();
        }
        return leafGroup;
    }

    // 4. Fixed Left Glass Panel (Rear Track)
    buildDoorLeaf('fixed_leaf', animGroup, -0.365, L.sillH + 0.006, L.trackRearZ, false);

    // 5. Articulated Sliding Right Glass Panel (Front Track, Prismatic X Slide)
    const doorSlidePivot = markNamedPart(mountPivotAtLocal('door_slide_pivot', animGroup, [0.365, L.sillH + 0.006, L.trackFrontZ], {
        role: 'door_slide',
        kind: 'prismatic_slide',
        axes: ['x'],
        slideAxis: [1, 0, 0],
        limitsMeters: { x: [-L.maxSlideX, 0] },
        defaultOpenRatio: openAmount
    }));
    const slideOff = makeOffsetGroup(doorSlidePivot, 'door_slide_offset', { rot: [0, 0, 0], pos: [-openAmount * L.maxSlideX, 0, 0] });
    const slidingParts = buildDoorLeaf('sliding_leaf', slideOff, 0, 0, 0, true);

    // Tactile Dual-Sided D-Pull Handle + Lock Escutcheon on Sliding Leaf
    const handleX = -L.leafW * 0.5 + L.stileW * 0.5;
    const handleY = 0.96;
    const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.24, 0.012, 0.005, 1, 2.5));
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020, 0.22, 0.020, 0.006, 2, 2.6));
    const standoffGeo = makeRoundedBox(0.020, 0.022, 0.044, 0.004, 1, 2.4);

    for (const [sideTag, zSgn] of [['ext', 1], ['int', -1]]) {
        const esc = makeMesh(`handle_escutcheon_${sideTag}`, escutcheonGeo, matSteel);
        esc.position.set(handleX, handleY, zSgn * (L.leafD * 0.5 + 0.006));
        const bar = markNamedPart(makeMesh(`handle_pull_${sideTag}`, barGeo, matSteel));
        bar.position.set(handleX, handleY, zSgn * (L.leafD * 0.5 + 0.052));
        const stTop = makeMesh(`handle_standoff_top_${sideTag}`, standoffGeo, matSteel);
        stTop.position.set(handleX, handleY + 0.088, zSgn * (L.leafD * 0.5 + 0.030));
        const stBot = makeMesh(`handle_standoff_bot_${sideTag}`, standoffGeo, matSteel);
        stBot.position.set(handleX, handleY - 0.088, zSgn * (L.leafD * 0.5 + 0.030));
        slideOff.add(esc, bar, stTop, stBot);
    }
    escutcheonGeo.dispose();
    barGeo.dispose();
    standoffGeo.dispose();

    const thumbTurn = makeMesh('interior_thumb_lock', makeRoundedBox(0.014, 0.036, 0.018, 0.004, 1, 2.4), matSteel);
    thumbTurn.position.set(handleX, handleY - 0.16, -(L.leafD * 0.5 + 0.014));
    slideOff.add(thumbTurn);

    // Tandem Bottom Rollers seated on front steel track
    const rollerGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.016, 8);
    rollerGeo.rotateX(Math.PI * 0.5);
    for (const [ri, rx] of [[1, -0.26], [2, 0.26]]) {
        const roller = makeMesh(`door_roller_${ri}`, rollerGeo, matSteel);
        roller.position.set(rx, 0.004, 0);
        slideOff.add(roller);
    }
    rollerGeo.dispose();

    // 6. Optional Exterior Louver Sunshade Canopy & Architectural Porch Sconces
    if (hasCanopy) {
        const canopyBeamFront = markNamedPart(makeMesh('canopy_front_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW, 0.056, 0.048, 0.008, 1, 2.5)), matFrame));
        canopyBeamFront.position.set(0, L.canopyY, L.wallD * 0.5 + L.canopyProj);
        const canopyBeamRear = makeMesh('canopy_rear_ledger', makeRoundedBox(L.canopyW, 0.056, 0.036, 0.006, 1, 2.5), matFrame);
        canopyBeamRear.position.set(0, L.canopyY, L.wallD * 0.5 + 0.012);
        animGroup.add(canopyBeamFront, canopyBeamRear);

        const bracketPts = [[0, 0], [L.canopyProj, 0], [L.canopyProj, -0.05], [0, -0.18]];
        const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, 0.042, 0.006, { axis: 'x', cornerRadius: 0.008 }));
        for (const sgn of [-1, 1]) {
            const brk = makeMesh(`canopy_bracket_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matFrame);
            brk.position.set(sgn * (L.canopyW * 0.5 - 0.03), L.canopyY + 0.02, L.wallD * 0.5);
            animGroup.add(brk);
        }
        bracketGeo.dispose();

        const slatCount = 5;
        const slatGeo = makeRoundedBox(L.canopyW - 0.08, 0.018, 0.052, 0.004, 1, 2.4);
        for (let i = 0; i < slatCount; i++) {
            const t = (i + 1) / (slatCount + 1);
            const slat = makeMesh(`canopy_louver_slat_${i + 1}`, slatGeo, matWood);
            slat.position.set(0, L.canopyY + 0.004, L.wallD * 0.5 + 0.02 + t * (L.canopyProj - 0.04));
            slat.rotation.x = 0.22;
            animGroup.add(slat);
        }
        slatGeo.dispose();

        const sconceBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.19, 0.062, 0.008, 1, 2.5));
        const sconceLensGeo = makeRoundedBox(0.052, 0.024, 0.048, 0.004, 1, 2.2);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
            const sy = 1.76;
            const sz = L.wallD * 0.5 + 0.028;
            const body = markNamedPart(makeMesh(`porch_sconce_${tag}`, sconceBodyGeo, matFrame));
            body.position.set(sx, sy, sz);
            const lensTop = makeMesh(`porch_sconce_lens_top_${tag}`, sconceLensGeo, matGlow, false);
            lensTop.position.set(sx, sy + 0.092, sz);
            const lensBot = makeMesh(`porch_sconce_lens_bot_${tag}`, sconceLensGeo, matGlow, false);
            lensBot.position.set(sx, sy - 0.092, sz);
            animGroup.add(body, lensTop, lensBot);
        }
        sconceBodyGeo.dispose();
        sconceLensGeo.dispose();
    }

    // 7. Interior Curtain-Rod Bracket Accents (Back-3/4 Polish)
    const rodBrkGeo = makeRoundedBox(0.028, 0.048, 0.068, 0.005, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const brk = makeMesh(`interior_curtain_bracket_${sgn > 0 ? 'l' : 'r'}`, rodBrkGeo, matSteel);
        brk.position.set(sgn * (L.openingW * 0.5 + 0.04), L.openingH + 0.06, -(L.wallD * 0.5 + 0.028));
        animGroup.add(brk);
    }
    rodBrkGeo.dispose();

    // 8. Optional Exterior Threshold Mat (When Security Grid / Patio Package Active)
    if (hasSecurityGrid) {
        const matGeo = makeRoundedBox(0.86, 0.018, 0.44, 0.006, 1, 2.4);
        const doormat = markNamedPart(makeMesh('patio_threshold_mat', matGeo, matGasket));
        doormat.position.set(0.36, 0.009, L.wallD * 0.5 + 0.28);
        animGroup.add(doormat);
        matGeo.dispose();
    }

    // 9. Architectural Unit Plaque Decal on Exterior Right Pier
    if (pierR) {
        mountSurfaceDecal('patio_unit_plaque', pierR, matPlaque, [0.11, 0.13], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.14],
            conformToSurface: 'auto', parent: animGroup
        });
    }

    // 10. Standard 2m Modular Snap Sockets & Walk-Through Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.5 - sidePierW * 0.5, 1.32, L.wallD * 0.5 + 0.005], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    if (pierL) addAutoCollider(pierL, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (pierR) addAutoCollider(pierR, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (headerGroup.length > 0) addAutoCollider(headerGroup, { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(slidingParts, { name: 'col_sliding_leaf', type: 'box', parentNode: slideOff, layer: 'architecture' });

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