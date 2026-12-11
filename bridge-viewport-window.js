// Asset: bridge_viewport_window | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'bridge_viewport_window',
    name: 'Bridge Viewport Window',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutter', 'tiling_wall', 'observation_viewport'],
    sceneTags: ['scifi', 'starship', 'bridge', 'viewport', 'window', 'bulkhead', 'modular', 'clean'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'starfleet_white', options: ['starfleet_white', 'dreadnought_slate', 'orbital_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        mullionStyle: { type: 'select', group: 'structure', default: 'angled_struts', options: ['panoramic', 'angled_struts', 'armored_grid'] },
        hasBridgeConsole: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.8, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Command Bridge Viewport', values: { colorway: 'starfleet_white', accentColor: '', wallHeight: 3.0, mullionStyle: 'angled_struts', hasBridgeConsole: true, openAmount: 0.8, nightMode: false } },
        compact_min: { label: 'Low Bare Observation Bay', values: { colorway: 'dreadnought_slate', accentColor: '', wallHeight: 2.6, mullionStyle: 'panoramic', hasBridgeConsole: false, openAmount: 1.0, nightMode: false } },
        grand_max: { label: 'Tall Armored Dreadnought', values: { colorway: 'dreadnought_slate', accentColor: '#FF9E2C', wallHeight: 3.4, mullionStyle: 'armored_grid', hasBridgeConsole: true, openAmount: 0.4, nightMode: false } },
        night_or_state: { label: 'Red Alert Night Bridge', values: { colorway: 'orbital_cobalt', accentColor: '#FF3B6B', wallHeight: 3.0, mullionStyle: 'armored_grid', hasBridgeConsole: true, openAmount: 0.2, nightMode: true } },
        alt_silhouette: { label: 'Panoramic Command Deck', values: { colorway: 'orbital_cobalt', accentColor: '#00E5FF', wallHeight: 3.2, mullionStyle: 'panoramic', hasBridgeConsole: true, openAmount: 1.0, nightMode: false } }
    },
    relatedAssets: ['starship_bulkhead_door', 'command_bridge_chair', 'holographic_nav_table', 'corridor_wall_panel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['starfleet_white', 'dreadnought_slate', 'orbital_cobalt'], 'starfleet_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const mullionStyle = pick(options.mullionStyle, ['panoramic', 'angled_struts', 'armored_grid'], 'angled_struts');
    const hasBridgeConsole = options.hasBridgeConsole !== undefined ? Boolean(options.hasBridgeConsole) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.8);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, mullionStyle, hasBridgeConsole, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        starfleet_white: { hull: '#DCE4EE', trim: '#46505E', rubber: '#2B313A', metal: '#B8C4D0', glass: '#8FD3F4', glow: '#00E5FF', hazard: '#D4A24C' },
        dreadnought_slate: { hull: '#586270', trim: '#343B45', rubber: '#232830', metal: '#9AA7B5', glass: '#7CC6E8', glow: '#FF9E2C', hazard: '#D4A24C' },
        orbital_cobalt: { hull: '#385884', trim: '#25354C', rubber: '#1F2630', metal: '#B8C4D0', glass: '#8FD3F4', glow: '#00E5FF', hazard: '#E2C285' }
    };
    const pal = PALETTES[colorway] || PALETTES.starfleet_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const sillY = 0.96;
    const corniceH = 0.24;
    const headerH = 0.44;
    const headerY = wallHeight - corniceH - headerH;
    const viewH = headerY - sillY;
    const viewW = 1.12;
    const sidePierW = (2.0 - viewW) * 0.5;
    const shutterLeafW = 0.525;
    const shutterSlideMax = 0.42;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        kickH: 0.16,
        sillY,
        headerY,
        headerH,
        corniceH,
        viewW,
        viewH,
        viewCenterY: sillY + viewH * 0.5,
        sidePierW,
        shutterLeafW,
        shutterSlideMax,
        shutterZ: -0.055,
        glassZ: 0.03,
        rPipe: 0.022,
        rRail: 0.016,
        rRivet: 0.015
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const matHull = makeMat('mat_bridge_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.54, metalness: 0.14,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.35, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.66, metalness: 0.18,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.4, aoYRange: [0, L.wallH]
    });
    const matRubber = makeMat('mat_bridge_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.86, metalness: 0.04,
        microTexture: true, microKind: 'rubber', normalScale: 0.45, aoYRange: [0, L.wallH]
    });
    const matMetal = makeMat('mat_bridge_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHazard = makeMat('mat_bridge_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.46, metalness: 0.28, hdrMetalness: 0.55
    });
    const matGlass = makeMat('mat_bridge_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bridge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_bridge_console_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0D1724';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3A5F';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(w * 0.28, h * 0.54, h * 0.30, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.28, h * 0.54, h * 0.16, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.28 - h * 0.32, h * 0.54);
        ctx.lineTo(w * 0.28 + h * 0.32, h * 0.54);
        ctx.moveTo(w * 0.28, h * 0.54 - h * 0.32);
        ctx.lineTo(w * 0.28, h * 0.54 + h * 0.32);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('NAV-SYS 01', w * 0.54, h * 0.30, w * 0.40);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('HULL 100%', w * 0.54, h * 0.52, w * 0.40);
        ctx.fillStyle = '#D4A24C';
        for (let i = 0; i < 5; i++) {
            ctx.fillRect(w * 0.54 + i * 34, h * 0.64, 24, h * 0.18 - i * 3);
        }
    }, {
        width: 512, height: 256, roughness: 0.22, metalness: 0.08, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matHullStencil = makeCanvasDecal('mat_bridge_stencil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(28, 34, 44, 0.85)';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = '#D4A24C';
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(32 + i * 36, h - 26);
            ctx.lineTo(50 + i * 36, h - 26);
            ctx.lineTo(64 + i * 36, h - 50);
            ctx.lineTo(46 + i * 36, h - 50);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px monospace';
        ctx.fillText('SEC-01 BRIDGE', 36, 92, w - 72);
        ctx.fillStyle = '#9AA7B5';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('PRESSURE VIEWPORT', 36, 134, w - 72);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.12, transparent: true, alphaTest: 0.1 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.starfleet_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_hull) matByName.mat_bridge_hull.color.set(p.hull);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_rubber) matByName.mat_bridge_rubber.color.set(p.rubber);
        if (matByName.mat_bridge_metal) matByName.mat_bridge_metal.color.set(p.metal);
        if (matByName.mat_bridge_hazard) matByName.mat_bridge_hazard.color.set(p.hazard);
        if (matByName.mat_bridge_glass) matByName.mat_bridge_glass.color.set(p.glass);
        if (matByName.mat_bridge_glow) {
            matByName.mat_bridge_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_glow, g, 0.45);
            setNightEmissive(matByName.mat_bridge_glow, g, 1.65);
        }
        if (matByName.mat_bridge_console_decal) {
            setDayEmissive(matByName.mat_bridge_console_decal, g, 0.30);
            setNightEmissive(matByName.mat_bridge_console_decal, g, 0.95);
        }
    });

    // 1. Primary Structural Bulkhead (2.000m Grid-Locked, Flat X Mating Faces, Zero Overlap)
    const lowerBulkhead = markNamedPart(makeMesh(
        'bulkhead_lower',
        makeRoundedBox(L.wallW, L.sillY, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matHull
    ));
    lowerBulkhead.position.set(0, L.sillY * 0.5, 0);
    animGroup.add(lowerBulkhead);

    const kickplate = markNamedPart(makeMesh(
        'bulkhead_kickplate',
        makeRoundedBox(L.wallW - 0.016, L.kickH, L.wallD + 0.048, 0.012, 1, smooth),
        matRubber
    ));
    kickplate.position.set(0, L.kickH * 0.5, 0);
    animGroup.add(kickplate);

    const pierGeo = makeRoundedBox(L.sidePierW, L.viewH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const innerRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.viewH - 0.04, L.wallD + 0.06, 0.014, 1, smooth));
    const pierMeshes = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`bulkhead_pier_${tag}`, pierGeo, matHull));
        pier.position.set(pierX, L.viewCenterY, 0);
        animGroup.add(pier);
        pierMeshes[tag] = pier;

        const rib = makeMesh(`viewport_jamb_rib_${tag}`, innerRibGeo, matTrim);
        rib.position.set(sgn * (L.viewW * 0.5 + 0.065), L.viewCenterY, 0);
        animGroup.add(rib);

        const pocketSlot = makeMesh(
            `shutter_pocket_trim_${tag}`,
            makeRoundedBox(0.036, L.viewH - 0.06, 0.088, 0.008, 1, smooth),
            matRubber
        );
        pocketSlot.position.set(sgn * (L.viewW * 0.5 - 0.01), L.viewCenterY, L.shutterZ);
        animGroup.add(pocketSlot);

        const beaconHousing = makeMesh(
            `status_beacon_housing_${tag}`,
            makeRoundedBox(0.14, 0.075, 0.044, 0.010, 1, smooth),
            matTrim
        );
        beaconHousing.position.set(sgn * 0.74, L.headerY + L.headerH * 0.52, L.wallD * 0.5 + 0.016);
        animGroup.add(beaconHousing);

        const beaconLens = makeMesh(
            `status_beacon_lens_${tag}`,
            makeRoundedBox(0.095, 0.034, 0.022, 0.006, 1, 2.2),
            matGlow,
            false
        );
        beaconLens.position.set(sgn * 0.74, L.headerY + L.headerH * 0.52, L.wallD * 0.5 + 0.036);
        animGroup.add(beaconLens);
    }
    pierGeo.dispose();
    innerRibGeo.dispose();

    const upperBulkhead = markNamedPart(makeMesh(
        'bulkhead_upper',
        makeRoundedBox(L.wallW, L.headerH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matHull
    ));
    upperBulkhead.position.set(0, L.headerY + L.headerH * 0.5, 0);
    animGroup.add(upperBulkhead);

    const cornice = markNamedPart(makeMesh(
        'bulkhead_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.064, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const headerLightStrip = makeMesh(
        'header_accent_strip',
        makeRoundedBox(L.viewW - 0.08, 0.028, 0.024, 0.006, 1, 2.2),
        matGlow,
        false
    );
    headerLightStrip.position.set(0, L.headerY + 0.08, L.wallD * 0.5 + 0.010);
    animGroup.add(headerLightStrip);

    // 2. Chamfered Viewport Frame, Corner Gussets & Armored Glass
    const frameHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.viewW + 0.14, 0.075, L.wallD + 0.068, 0.014, 1, smooth));
    const sillFrame = markNamedPart(makeMesh('viewport_frame_bot', frameHGeo, matTrim));
    sillFrame.position.set(0, L.sillY + 0.025, 0);
    const headFrame = markNamedPart(makeMesh('viewport_frame_top', frameHGeo, matTrim));
    headFrame.position.set(0, L.headerY - 0.025, 0);
    animGroup.add(sillFrame, headFrame);
    frameHGeo.dispose();

    const gussetPts = [[0, 0], [0.16, 0], [0, 0.16]];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, L.wallD + 0.04, 0.010, { axis: 'z', cornerRadius: 0.012 }));
    const corners = [
        ['tl', -L.viewW * 0.5, L.headerY - 0.04, -Math.PI * 0.5],
        ['tr', L.viewW * 0.5, L.headerY - 0.04, Math.PI],
        ['bl', -L.viewW * 0.5, L.sillY + 0.04, 0],
        ['br', L.viewW * 0.5, L.sillY + 0.04, Math.PI * 0.5]
    ];
    for (const [tag, cx, cy, rz] of corners) {
        const g = makeMesh(`viewport_gusset_${tag}`, gussetGeo, matTrim);
        g.position.set(cx, cy, 0);
        g.rotation.z = rz;
        animGroup.add(g);
    }
    gussetGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.026, 6);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (const [ri, rx, ry] of [
        [1, -0.62, L.sillY + 0.08], [2, 0.62, L.sillY + 0.08],
        [3, -0.62, L.headerY - 0.08], [4, 0.62, L.headerY - 0.08],
        [5, -0.62, L.viewCenterY], [6, 0.62, L.viewCenterY]
    ]) {
        const rvF = makeMesh(`frame_rivet_f_${ri}`, rivetGeo, matMetal);
        rvF.position.set(rx, ry, L.wallD * 0.5 + 0.032);
        const rvB = makeMesh(`frame_rivet_b_${ri}`, rivetGeo, matMetal);
        rvB.position.set(rx, ry, -(L.wallD * 0.5 + 0.032));
        animGroup.add(rvF, rvB);
    }
    rivetGeo.dispose();

    const glassPane = markNamedPart(makeMesh(
        'viewport_armored_glass',
        makeRoundedBox(L.viewW - 0.02, L.viewH - 0.08, 0.022, 0.004, 1, 2.2),
        matGlass,
        false
    ));
    glassPane.position.set(0, L.viewCenterY, L.glassZ);
    glassPane.userData.aoOccluder = false;
    animGroup.add(glassPane);

    // 3. Structural Mullions (Driven by mullionStyle)
    if (mullionStyle === 'angled_struts' || mullionStyle === 'armored_grid') {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `viewport_mullion_diag_${tag}`,
                [sgn * (L.viewW * 0.5 - 0.04), L.sillY + 0.06, L.glassZ + 0.032],
                [sgn * (L.viewW * 0.28), L.headerY - 0.05, L.glassZ + 0.032],
                [0.022, 0.020],
                matMetal,
                { embed: 0.015, radialSeg: 8, parent: animGroup }
            );
        }
    }
    if (mullionStyle === 'armored_grid') {
        const centerBar = makeMesh(
            'viewport_mullion_center',
            bakeConvexEdgeHighlight(makeRoundedBox(0.052, L.viewH - 0.08, 0.048, 0.008, 1, smooth)),
            matTrim
        );
        centerBar.position.set(0, L.viewCenterY, L.glassZ + 0.038);
        const crossBar = makeMesh(
            'viewport_mullion_cross',
            bakeConvexEdgeHighlight(makeRoundedBox(L.viewW - 0.04, 0.044, 0.038, 0.008, 1, smooth)),
            matMetal
        );
        crossBar.position.set(0, L.viewCenterY + 0.08, L.glassZ + 0.028);
        animGroup.add(centerBar, crossBar);
    }

    // 4. Dual Motorized Sliding Blast Shutters (hinge_mechanism prismatic_slide)
    const trackGeo = makeRoundedBox(L.viewW + 0.04, 0.036, 0.044, 0.006, 1, smooth);
    const trackTop = makeMesh('shutter_rail_top', trackGeo, matMetal);
    trackTop.position.set(0, L.headerY - 0.058, L.shutterZ);
    const trackBot = makeMesh('shutter_rail_bot', trackGeo, matMetal);
    trackBot.position.set(0, L.sillY + 0.058, L.shutterZ);
    animGroup.add(trackTop, trackBot);
    trackGeo.dispose();

    const shutterH = L.viewH - 0.13;
    const shutterPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterLeafW, shutterH, 0.044, 0.010, 1, smooth));
    const shutterRibGeo = makeRoundedBox(L.shutterLeafW * 0.72, 0.052, 0.058, 0.008, 1, smooth);
    const shutterStripeGeo = makeRoundedBox(0.048, shutterH * 0.78, 0.054, 0.006, 1, smooth);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pivot = markNamedPart(mountPivotAtLocal(
            `door_${tag}_pivot`,
            animGroup,
            [sgn * 0.004, L.viewCenterY, L.shutterZ],
            {
                role: 'blast_shutter_slide',
                kind: 'prismatic_slide',
                order: 'XYZ',
                axes: ['x'],
                limitsMeters: sgn > 0 ? { x: [0, L.shutterSlideMax] } : { x: [-L.shutterSlideMax, 0] },
                defaultOpenRatio: openAmount
            }
        ));
        const slideOffset = makeOffsetGroup(pivot, `shutter_${tag}_offset`, {
            rot: [0, 0, 0],
            pos: [sgn * openAmount * L.shutterSlideMax, 0, 0]
        });

        const leaf = markNamedPart(makeMesh(`blast_shutter_${tag}`, shutterPanelGeo, matTrim));
        leaf.position.set(sgn * (L.shutterLeafW * 0.5), 0, 0);
        slideOffset.add(leaf);

        for (const [ri, ry] of [[1, shutterH * 0.24], [2, -shutterH * 0.24]]) {
            const rib = makeMesh(`shutter_rib_${tag}_${ri}`, shutterRibGeo, matMetal);
            rib.position.set(sgn * (L.shutterLeafW * 0.52), ry, 0);
            slideOffset.add(rib);
        }

        const stripe = makeMesh(`shutter_hazard_${tag}`, shutterStripeGeo, matHazard);
        stripe.position.set(sgn * 0.052, 0, 0);
        slideOffset.add(stripe);
    }
    shutterPanelGeo.dispose();
    shutterRibGeo.dispose();
    shutterStripeGeo.dispose();

    // 5. Interior Bridge Sill Console (+Z) & Diagnostic Bay
    const diagBay = markNamedPart(makeMesh(
        'interior_diagnostic_bay',
        makeRecessedPanel(1.36, 0.52, 0.06, 0.05, 0.038, 0.008, { face: '+z' }),
        matTrim
    ));
    diagBay.position.set(0, 0.48, L.wallD * 0.5 + 0.022);
    animGroup.add(diagBay);

    if (hasBridgeConsole) {
        const consoleDeck = markNamedPart(makeMesh(
            'bridge_console_deck',
            bakeConvexEdgeHighlight(makeRoundedBox(1.32, 0.075, 0.26, 0.014, 1, smooth)),
            matTrim
        ));
        consoleDeck.position.set(0, L.sillY - 0.04, L.wallD * 0.5 + 0.11);
        animGroup.add(consoleDeck);

        const screenPod = markNamedPart(makeMesh(
            'bridge_console_screen_pod',
            makeRoundedBox(0.56, 0.026, 0.17, 0.006, 1, smooth),
            matRubber
        ));
        screenPod.position.set(-0.24, L.sillY + 0.006, L.wallD * 0.5 + 0.115);
        animGroup.add(screenPod);

        mountSurfaceDecal('bridge_console_screen', screenPod, matScreenDecal, [0.50, 0.14], {
            face: '+y', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        for (let i = 0; i < 4; i++) {
            const key = makeMesh(
                `console_control_key_${i + 1}`,
                makeRoundedBox(0.065, 0.024, 0.055, 0.006, 1, 2.2),
                i === 0 ? matGlow : matHazard,
                i !== 0
            );
            key.position.set(0.16 + i * 0.095, L.sillY + 0.006, L.wallD * 0.5 + 0.115);
            animGroup.add(key);
        }

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `console_knee_strut_${tag}`,
                [sgn * 0.54, L.kickH + 0.18, L.wallD * 0.5 - 0.02],
                [sgn * 0.54, L.sillY - 0.06, L.wallD * 0.5 + 0.18],
                [0.024, 0.020],
                matMetal,
                { embed: 0.018, radialSeg: 8, parent: animGroup }
            );
        }

        const railGeo = makeTaperedTube(
            [
                [-0.64, L.sillY - 0.04, L.wallD * 0.5 + 0.18],
                [-0.64, L.sillY - 0.04, L.wallD * 0.5 + 0.27],
                [0.64, L.sillY - 0.04, L.wallD * 0.5 + 0.27],
                [0.64, L.sillY - 0.04, L.wallD * 0.5 + 0.18]
            ],
            L.rRail,
            20,
            8
        );
        const grabRail = markNamedPart(makeMesh('bridge_console_rail', railGeo, matMetal));
        animGroup.add(grabRail);
        railGeo.dispose();
    }

    // 6. Exterior Hull Details (-Z back_34) & Overhead Conduits (top_down)
    const hullCowling = markNamedPart(makeMesh(
        'exterior_viewport_brow',
        bakeConvexEdgeHighlight(makeRoundedBox(L.viewW + 0.28, 0.14, 0.14, 0.016, 1, smooth)),
        matTrim
    ));
    hullCowling.position.set(0, L.headerY + 0.04, -(L.wallD * 0.5 + 0.055));
    animGroup.add(hullCowling);

    const hullPlate = markNamedPart(makeMesh(
        'exterior_stencil_plate',
        makeRoundedBox(0.92, 0.44, 0.032, 0.008, 1, smooth),
        matTrim
    ));
    hullPlate.position.set(0, 0.54, -(L.wallD * 0.5 + 0.014));
    animGroup.add(hullPlate);

    mountSurfaceDecal('exterior_hull_stencil', hullPlate, matHullStencil, [0.82, 0.36], {
        face: '-z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const extRibGeo = makeRoundedBox(0.085, L.wallH - L.corniceH - L.kickH - 0.04, 0.044, 0.010, 1, smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const extRib = makeMesh(`exterior_hull_rib_${tag}`, extRibGeo, matTrim);
        extRib.position.set(sgn * 0.84, L.kickH + (L.wallH - L.corniceH - L.kickH) * 0.5, -(L.wallD * 0.5 + 0.018));
        animGroup.add(extRib);
    }
    extRibGeo.dispose();

    const conduitTray = markNamedPart(makeMesh(
        'roof_conduit_tray',
        makeRoundedBox(1.88, 0.042, 0.18, 0.008, 1, smooth),
        matRubber
    ));
    conduitTray.position.set(0, L.wallH + 0.016, 0);
    animGroup.add(conduitTray);

    for (const [ci, cz] of [[1, -0.042], [2, 0.042]]) {
        const pipeGeo = makeTaperedTube([[-0.94, L.wallH + 0.046, cz], [0.94, L.wallH + 0.046, cz]], L.rPipe, 8, 8);
        const pipe = makeMesh(`roof_power_conduit_${ci}`, pipeGeo, matMetal);
        animGroup.add(pipe);
        pipeGeo.dispose();
    }

    // 7. Standard Modular Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.sillY + 0.02, L.wallD * 0.5 + (hasBridgeConsole ? 0.11 : 0.02)], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(lowerBulkhead, { name: 'col_bulkhead_lower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([upperBulkhead, cornice], { name: 'col_bulkhead_upper', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes.l, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes.r, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });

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