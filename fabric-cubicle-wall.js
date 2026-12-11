// Asset: fabric_cubicle_wall | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Acoustic modular office cubicle partition with anodized aluminum frame, dual-sided woven fabric panels,
// power/data raceway, optional frosted privacy glass topper, cantilevered organizer rail, and smart occupancy beacon.

export const meta = {
    id: 'fabric_cubicle_wall',
    name: 'Fabric Cubicle Wall',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.90, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['office_partition', 'acoustic_panel', 'surface_placement', 'modular_snap'],
    sceneTags: ['cubicle', 'partition', 'office', 'furniture', 'fabric', 'acoustic', 'workstation', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heather_slate', options: ['heather_slate', 'nordic_sage', 'warm_oatmeal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        panelWidth: { type: 'number', group: 'proportion', default: 1.50, min: 1.00, max: 1.80, step: 0.10 },
        panelHeight: { type: 'number', group: 'proportion', default: 1.35, min: 1.15, max: 1.65, step: 0.05 },
        hasGlassTopper: { type: 'boolean', group: 'structure', default: true },
        hasOrganizerRail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Heather Slate Partition',
            values: { colorway: 'heather_slate', accentColor: '', panelWidth: 1.50, panelHeight: 1.35, hasGlassTopper: true, hasOrganizerRail: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Low Divider',
            values: { colorway: 'warm_oatmeal', accentColor: '', panelWidth: 1.00, panelHeight: 1.15, hasGlassTopper: false, hasOrganizerRail: false, nightMode: false }
        },
        grand_max: {
            label: 'Executive Tall Partition',
            values: { colorway: 'nordic_sage', accentColor: '', panelWidth: 1.80, panelHeight: 1.60, hasGlassTopper: true, hasOrganizerRail: true, nightMode: false }
        },
        night_or_state: {
            label: 'Focus Mode Active',
            values: { colorway: 'heather_slate', accentColor: '#FF9E2C', panelWidth: 1.40, panelHeight: 1.35, hasGlassTopper: true, hasOrganizerRail: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Collaborative Wall',
            values: { colorway: 'nordic_sage', accentColor: '#00E5FF', panelWidth: 1.60, panelHeight: 1.25, hasGlassTopper: false, hasOrganizerRail: true, nightMode: false }
        }
    },
    relatedAssets: ['ergonomic_mesh_chair', 'sit_stand_office_desk', 'rolling_file_pedestal', 'acoustic_phone_booth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heather_slate', 'nordic_sage', 'warm_oatmeal'], 'heather_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const panelWidth = clamp(options.panelWidth, 1.00, 1.80, 1.50);
    const panelHeight = clamp(options.panelHeight, 1.15, 1.65, 1.35);
    const hasGlassTopper = options.hasGlassTopper !== undefined ? Boolean(options.hasGlassTopper) : true;
    const hasOrganizerRail = options.hasOrganizerRail !== undefined ? Boolean(options.hasOrganizerRail) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, panelWidth, panelHeight, hasGlassTopper, hasOrganizerRail, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heather_slate: { fabric: '#5E6B7B', frame: '#B8C4D0', trim: '#3A414A', rubber: '#262B32', pin: '#E05A47', glass: '#A8D8EA', glow: '#00E5FF' },
        nordic_sage:   { fabric: '#6D8576', frame: '#C8D0D6', trim: '#3D4642', rubber: '#282E2B', pin: '#E8A838', glass: '#B5DFD6', glow: '#38E5A8' },
        warm_oatmeal:  { fabric: '#C4B39A', frame: '#525964', trim: '#2E333B', rubber: '#22262C', pin: '#2F6FD6', glass: '#C6DCE8', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.heather_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stileW = 0.052;
    const topCapH = 0.046;
    const racewayBotY = 0.052;
    const racewayH = 0.145;
    const racewayTopY = racewayBotY + racewayH;
    const midRailY = 0.76;
    const midRailH = 0.048;
    const innerW = panelWidth - stileW * 2;
    const lowerBotY = racewayTopY + 0.006;
    const lowerTopY = midRailY - midRailH * 0.5 - 0.006;
    const upperBotY = midRailY + midRailH * 0.5 + 0.006;
    const upperTopY = panelHeight - topCapH - 0.006;

    const L = strictLayout({
        panelWidth,
        panelHeight,
        halfW: panelWidth * 0.5,
        stileW,
        frameD: 0.076,
        topCapH,
        topCapD: 0.084,
        midRailY,
        midRailH,
        midRailD: 0.086,
        racewayBotY,
        racewayH,
        racewayTopY,
        racewayD: 0.080,
        innerW,
        coreD: 0.032,
        fabricThick: 0.024,
        fabricOffsetZ: 0.019,
        lowerH: lowerTopY - lowerBotY,
        lowerCenterY: (lowerBotY + lowerTopY) * 0.5,
        upperH: upperTopY - upperBotY,
        upperCenterY: (upperBotY + upperTopY) * 0.5,
        footD: 0.44,
        footBarW: 0.064,
        footBarH: 0.032,
        glideH: 0.018,
        rGlide: 0.026,
        glassH: 0.30,
        glassW: panelWidth - 0.18,
        glassD: 0.012,
        trayW: Math.min(0.46, innerW * 0.44),
        trayD: 0.155,
        trayH: 0.026,
        rCup: 0.036,
        rPin: 0.010,
        rRivet: 0.007,
        smooth: roleProfile.smoothness || 2.45
    });

    const matFabric = makeMat('mat_cubicle_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.88, metalness: 0.02,
        microKind: 'cloth_fold', normalScale: 0.75, aoMode: 'warm'
    });
    const matFrame = makeMat('mat_cubicle_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'metal', normalScale: 0.25
    });
    const matTrim = makeMat('mat_cubicle_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.62,
        microKind: 'panel_lines', normalScale: 0.30
    });
    const matRubber = makeMat('mat_cubicle_rubber', 'primary_surface', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02,
        microKind: 'rubber', normalScale: 0.55
    });
    const matPin = makeMat('mat_cubicle_pin', 'secondary_trim', {
        color: pal.pin, roughness: 0.34, metalness: 0.06
    });
    const matGlass = makeMat('mat_cubicle_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_cubicle_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matOutletDecal = makeCanvasDecal('decal_power_outlet', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E8EDF2';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = '#9AA6B4';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        for (const ox of [w * 0.22, w * 0.46]) {
            ctx.fillStyle = '#2B313A';
            ctx.fillRect(ox - 24, h * 0.28, 12, h * 0.30);
            ctx.fillRect(ox + 12, h * 0.24, 12, h * 0.36);
            ctx.beginPath();
            ctx.arc(ox, h * 0.72, 11, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#334155';
        ctx.fillRect(w * 0.64, h * 0.24, w * 0.13, h * 0.44);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(w * 0.64 + 8, h * 0.24 + 8, w * 0.13 - 16, h * 0.44 - 16);
        ctx.fillStyle = '#334155';
        ctx.fillRect(w * 0.80, h * 0.24, w * 0.13, h * 0.44);
        ctx.fillStyle = '#3B8C5A';
        ctx.fillRect(w * 0.80 + 8, h * 0.24 + 8, w * 0.13 - 16, h * 0.44 - 16);
        ctx.fillStyle = '#475569';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('120V AC', w * 0.34, h * 0.92, w * 0.42);
        ctx.fillText('LAN 1/2', w * 0.78, h * 0.92, w * 0.34);
    }, { width: 512, height: 192, roughness: 0.48, metalness: 0.04 });

    const matMemoDecal = makeCanvasDecal('decal_sprint_memo', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFFDF7';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(10, 10, w - 20, 54);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('Q4 SPRINT BOARD', 28, 46, w - 56);
        const rows = [
            { y: 108, col: '#3B8C5A', txt: 'UX Layout Audit' },
            { y: 158, col: '#FF9E2C', txt: 'API Sync Review' },
            { y: 208, col: '#2F6FD6', txt: 'Design QA Pass' },
            { y: 258, col: '#C93B4B', txt: 'Release Signoff' }
        ];
        for (const r of rows) {
            ctx.fillStyle = r.col;
            ctx.fillRect(28, r.y - 20, 22, 22);
            ctx.fillStyle = '#334155';
            ctx.font = '600 22px sans-serif';
            ctx.fillText(r.txt, 64, r.y, w - 92);
            ctx.fillStyle = '#E2E8F0';
            ctx.fillRect(28, r.y + 12, w - 56, 3);
        }
    }, { width: 320, height: 320, roughness: 0.78, metalness: 0.0 });

    const matStickyDecal = makeCanvasDecal('decal_sticky_note', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFE47A';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F5C842';
        ctx.fillRect(8, 8, w - 16, 26);
        ctx.fillStyle = '#4A3B18';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('STANDUP', 24, 84, w - 48);
        ctx.font = '600 24px sans-serif';
        ctx.fillText('10:30 AM', 24, 126, w - 48);
        ctx.fillText('ROOM 4B', 24, 168, w - 48);
    }, { width: 256, height: 256, roughness: 0.82, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heather_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cubicle_fabric) matByName.mat_cubicle_fabric.color.set(p.fabric);
        if (matByName.mat_cubicle_frame) matByName.mat_cubicle_frame.color.set(p.frame);
        if (matByName.mat_cubicle_trim) matByName.mat_cubicle_trim.color.set(p.trim);
        if (matByName.mat_cubicle_rubber) matByName.mat_cubicle_rubber.color.set(p.rubber);
        if (matByName.mat_cubicle_pin) matByName.mat_cubicle_pin.color.set(p.pin);
        if (matByName.mat_cubicle_glass) matByName.mat_cubicle_glass.color.set(p.glass);
        if (matByName.mat_cubicle_beacon) {
            matByName.mat_cubicle_beacon.color.set(g);
            setDayEmissive(matByName.mat_cubicle_beacon, g, 0.28);
            setNightEmissive(matByName.mat_cubicle_beacon, g, 1.55);
        }
    });

    // ---- 1. Primary Structural Aluminum Frame & Internal Core ----
    const stileH = L.panelHeight - L.topCapH - 0.036;
    const stileCenterY = 0.044 + stileH * 0.5;
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, stileH, L.frameD, 0.010, 2, L.smooth));
    const slotStripGeo = makeRoundedBox(0.012, stileH - 0.12, 0.022, 0.003, 1, 2.5);
    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW + 0.010, L.topCapH + 0.008, L.topCapD + 0.006, 0.009, 2, L.smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.halfW - L.stileW * 0.5);
        const stile = markNamedPart(makeMesh(`cubicle_stile_${tag}`, stileGeo, matFrame));
        stile.position.set(sx, stileCenterY, 0);
        const slotStrip = makeMesh(`cubicle_connector_slot_${tag}`, slotStripGeo, matTrim);
        slotStrip.position.set(sgn * (L.halfW - 0.001), stileCenterY, 0);
        const cornerCap = makeMesh(`cubicle_cap_corner_${tag}`, cornerCapGeo, matTrim);
        cornerCap.position.set(sx, L.panelHeight - L.topCapH * 0.5, 0);
        animGroup.add(stile, slotStrip, cornerCap);
    }
    stileGeo.dispose(); slotStripGeo.dispose(); cornerCapGeo.dispose();

    const topCap = markNamedPart(makeMesh('cubicle_top_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.panelWidth - L.stileW * 1.6, L.topCapH, L.topCapD, 0.010, 2, L.smooth)), matFrame));
    topCap.position.set(0, L.panelHeight - L.topCapH * 0.5, 0);

    const midRail = markNamedPart(makeMesh('cubicle_mid_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.020, L.midRailH, L.midRailD, 0.009, 2, L.smooth)), matFrame));
    midRail.position.set(0, L.midRailY, 0);

    const racewayBase = markNamedPart(makeMesh('cubicle_raceway_base', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.024, L.racewayH, L.racewayD, 0.008, 2, L.smooth)), matTrim));
    racewayBase.position.set(0, L.racewayBotY + L.racewayH * 0.5, 0);

    const coreH = (L.panelHeight - L.topCapH) - L.racewayTopY + 0.020;
    const coreSpine = makeMesh('cubicle_core_spine', makeRoundedBox(L.innerW + 0.018, coreH, L.coreD, 0.004, 1, 2.5), matTrim);
    coreSpine.position.set(0, L.racewayTopY + coreH * 0.5 - 0.010, 0);
    animGroup.add(topCap, midRail, racewayBase, coreSpine);

    // ---- 2. Dual-Sided Segmented Acoustic Fabric Panels ----
    const upperPanelGeo = makeRoundedBox(L.innerW - 0.014, L.upperH, L.fabricThick, 0.009, 2, 2.25);
    const lowerPanelGeo = makeRoundedBox(L.innerW - 0.014, L.lowerH, L.fabricThick, 0.009, 2, 2.25);

    const fabricUpperF = markNamedPart(makeMesh('cubicle_fabric_upper_f', upperPanelGeo, matFabric));
    fabricUpperF.position.set(0, L.upperCenterY, L.fabricOffsetZ);
    const fabricUpperB = markNamedPart(makeMesh('cubicle_fabric_upper_b', upperPanelGeo, matFabric));
    fabricUpperB.position.set(0, L.upperCenterY, -L.fabricOffsetZ);

    const fabricLowerF = markNamedPart(makeMesh('cubicle_fabric_lower_f', lowerPanelGeo, matFabric));
    fabricLowerF.position.set(0, L.lowerCenterY, L.fabricOffsetZ);
    const fabricLowerB = markNamedPart(makeMesh('cubicle_fabric_lower_b', lowerPanelGeo, matFabric));
    fabricLowerB.position.set(0, L.lowerCenterY, -L.fabricOffsetZ);
    animGroup.add(fabricUpperF, fabricUpperB, fabricLowerF, fabricLowerB);
    upperPanelGeo.dispose(); lowerPanelGeo.dispose();

    // ---- 3. Heavy-Duty T-Stabilizer Feet, Leveling Glides & Gusset Bolts ----
    const footBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footBarW, L.footBarH, L.footD, 0.009, 2, L.smooth));
    const footStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW + 0.012, 0.064, L.frameD + 0.022, 0.008, 2, L.smooth));
    const glideGeo = makeLatheProfile([[0, 0], [L.rGlide, 0], [L.rGlide * 0.94, L.glideH * 0.65], [L.rGlide * 0.68, L.glideH], [0, L.glideH]], 12);
    const rivetGeo = makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet, 0.008], [0, 0.010]], 8);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fx = sx * (L.halfW - L.stileW * 0.5);
        const footBar = markNamedPart(makeMesh(`cubicle_foot_bar_${tag}`, footBarGeo, matFrame));
        footBar.position.set(fx, L.glideH + L.footBarH * 0.5 - 0.005, 0);
        const footStem = makeMesh(`cubicle_foot_stem_${tag}`, footStemGeo, matTrim);
        footStem.position.set(fx, L.glideH + L.footBarH + 0.018, 0);
        animGroup.add(footBar, footStem);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const glide = makeMesh(`cubicle_glide_${tag}_${zTag}`, glideGeo, matRubber);
            glide.position.set(fx, 0, sz * (L.footD * 0.5 - 0.042));
            const rivet = makeMesh(`cubicle_rivet_${tag}_${zTag}`, rivetGeo, matFrame);
            rivet.position.set(fx, L.glideH + L.footBarH + 0.018, sz * ((L.frameD + 0.022) * 0.5 - 0.002));
            rivet.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            animGroup.add(glide, rivet);
        }
    }
    footBarGeo.dispose(); footStemGeo.dispose(); glideGeo.dispose(); rivetGeo.dispose();

    // ---- 4. Front Power/Data Outlet Bay & Rear Cable Service Hatch ----
    const outletBayF = markNamedPart(makeMesh(
        'cubicle_outlet_bay_f',
        makeRecessedPanel(0.24, 0.084, 0.022, 0.014, 0.008, 0.004, { face: '+z' }),
        matFrame
    ));
    outletBayF.position.set(L.innerW * 0.22, L.racewayBotY + L.racewayH * 0.5, L.racewayD * 0.5 + 0.004);
    animGroup.add(outletBayF);
    mountSurfaceDecal('cubicle_outlet_decal_f', outletBayF, matOutletDecal, [0.195, 0.052], {
        face: '+z', insideRecess: true, recessDepth: 0.008, surfaceOffset: 0.003
    });

    const servicePanelB = markNamedPart(makeMesh(
        'cubicle_service_panel_b',
        makeRecessedPanel(0.34, 0.088, 0.022, 0.016, 0.008, 0.004, { face: '-z' }),
        matFrame
    ));
    servicePanelB.position.set(0, L.racewayBotY + L.racewayH * 0.5, -(L.racewayD * 0.5 + 0.004));
    animGroup.add(servicePanelB);

    const thumbScrewGeo = makeLatheProfile([[0, 0], [0.009, 0], [0.009, 0.010], [0, 0.012]], 8);
    for (const sgn of [-1, 1]) {
        const screw = makeMesh(`cubicle_rear_screw_${sgn > 0 ? 'l' : 'r'}`, thumbScrewGeo, matTrim);
        screw.position.set(sgn * 0.142, L.racewayBotY + L.racewayH * 0.5, -(L.racewayD * 0.5 + 0.013));
        screw.rotation.x = -Math.PI * 0.5;
        animGroup.add(screw);
    }
    thumbScrewGeo.dispose();

    // ---- 5. Smart-Office Occupancy Status Beacon (Corner Cap) ----
    const beaconX = L.halfW - L.stileW * 0.5;
    const beaconHousing = markNamedPart(makeMesh('cubicle_beacon_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.054, 0.026, 0.068, 0.007, 2, L.smooth)), matTrim));
    beaconHousing.position.set(beaconX, L.panelHeight + 0.008, 0);
    const beaconLens = markNamedPart(makeMesh('cubicle_beacon_lens', makeRoundedBox(0.040, 0.022, 0.054, 0.007, 2, 2.3), matBeacon, false));
    beaconLens.position.set(beaconX, L.panelHeight + 0.026, 0);
    animGroup.add(beaconHousing, beaconLens);

    // ---- 6. Optional Frosted Acrylic Privacy Glass Topper ----
    if (hasGlassTopper) {
        const glassBotY = L.panelHeight + 0.008;
        const glassPane = markNamedPart(makeMesh('cubicle_glass_topper', makeRoundedBox(L.glassW, L.glassH, L.glassD, 0.004, 1, 2.6), matGlass, false));
        glassPane.position.set(0, glassBotY + L.glassH * 0.5, 0);
        const glassTopLip = makeMesh('cubicle_glass_top_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.glassW + 0.008, 0.016, L.glassD + 0.010, 0.004, 1, 2.5)), matFrame);
        glassTopLip.position.set(0, glassBotY + L.glassH + 0.003, 0);
        animGroup.add(glassPane, glassTopLip);

        const clampCount = L.panelWidth >= 1.55 ? 3 : 2;
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.062, 0.040, 0.007, 2, L.smooth));
        for (let i = 0; i < clampCount; i++) {
            const frac = clampCount === 2 ? (i === 0 ? -0.36 : 0.36) : (i - 1) * 0.38;
            const clampMesh = makeMesh(`cubicle_glass_clamp_${i + 1}`, clampGeo, matFrame);
            clampMesh.position.set(L.glassW * frac, L.panelHeight + 0.022, 0);
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();
    }

    // ---- 7. Optional Front Organizer Rail, Pen Cup & Pinned Notes ----
    if (hasOrganizerRail) {
        const trayX = -L.innerW * 0.18;
        const trayZ = L.midRailD * 0.5 + L.trayD * 0.5 - 0.006;
        const trayMesh = markNamedPart(makeMesh(
            'cubicle_organizer_tray',
            makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.012, 0.014, 0.005, { upAxis: '+y' }),
            matFrame
        ));
        trayMesh.position.set(trayX, L.midRailY + 0.004, trayZ);
        animGroup.add(trayMesh);

        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.048, L.trayD * 0.72, 0.005, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const brk = makeMesh(`cubicle_tray_bracket_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matTrim);
            brk.position.set(trayX + sgn * (L.trayW * 0.34), L.midRailY - 0.024, L.midRailD * 0.5 + L.trayD * 0.32 - 0.008);
            animGroup.add(brk);
        }
        bracketGeo.dispose();

        const cupX = trayX - L.trayW * 0.28;
        const cupY = L.midRailY + 0.002;
        const cupGeo = makeLatheProfile([
            [0, 0], [L.rCup * 0.88, 0], [L.rCup, 0.088],
            [L.rCup * 0.86, 0.090], [L.rCup * 0.80, 0.012], [0, 0.012]
        ], 14);
        const penCup = markNamedPart(makeMesh('cubicle_pen_cup', cupGeo, matTrim));
        penCup.position.set(cupX, cupY, trayZ);
        animGroup.add(penCup);
        cupGeo.dispose();

        const penGeo = makeLatheProfile([[0, 0], [0.005, 0.004], [0.005, 0.115], [0, 0.132]], 8);
        const penOffsets = [
            { dx: -0.010, dz: 0.004, rx: 0.14, rz: 0.12, mat: matPin },
            { dx: 0.010, dz: -0.006, rx: -0.10, rz: -0.15, mat: matFrame },
            { dx: 0.002, dz: 0.009, rx: 0.08, rz: -0.06, mat: matBeacon }
        ];
        for (const [idx, p] of penOffsets.entries()) {
            const pen = makeMesh(`cubicle_stylus_${idx + 1}`, penGeo, p.mat);
            pen.position.set(cupX + p.dx, cupY + 0.010, trayZ + p.dz);
            pen.rotation.set(p.rx, 0, p.rz);
            animGroup.add(pen);
        }
        penGeo.dispose();

        const memoW = Math.min(0.24, L.innerW * 0.24);
        const memoH = Math.min(0.24, L.upperH * 0.58);
        const stickySize = Math.min(0.11, L.upperH * 0.28);
        const memoU = L.innerW * 0.16;
        const memoV = 0.015;
        const stickyU = -L.innerW * 0.22;
        const stickyV = L.upperH * 0.10;

        mountSurfaceDecal('cubicle_memo_card', fabricUpperF, matMemoDecal, [memoW, memoH], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [memoU, memoV]
        });
        mountSurfaceDecal('cubicle_sticky_note_1', fabricUpperF, matStickyDecal, [stickySize, stickySize], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [stickyU, stickyV], rollDeg: -4
        });

        const pinGeo = makeLatheProfile([
            [0, -0.008], [0.002, -0.008], [0.002, 0.004],
            [L.rPin * 0.65, 0.006], [L.rPin, 0.012], [L.rPin * 0.85, 0.017], [0, 0.018]
        ], 10);
        const pinPosList = [
            [memoU, L.upperCenterY + memoV + memoH * 0.39],
            [stickyU, L.upperCenterY + stickyV + stickySize * 0.36]
        ];
        for (const [idx, pt] of pinPosList.entries()) {
            const pin = makeMesh(`cubicle_pushpin_${idx + 1}`, pinGeo, matPin);
            pin.position.set(pt[0], pt[1], L.fabricOffsetZ + L.fabricThick * 0.5 + 0.002);
            pin.rotation.x = Math.PI * 0.5;
            animGroup.add(pin);
        }
        pinGeo.dispose();
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-L.halfW, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small', 'pipe_port'] });
    addSocket('snap_right', animGroup, [L.halfW, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'pipe_port'] });
    addSocket('wall_mount', animGroup, [0, L.upperCenterY, L.fabricOffsetZ + L.fabricThick * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    if (hasOrganizerRail) {
        addSocket('tabletop_center', animGroup, [-L.innerW * 0.18 + L.trayW * 0.12, L.midRailY + 0.005, L.midRailD * 0.5 + L.trayD * 0.5 - 0.006], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider([topCap, racewayBase, fabricUpperF, fabricLowerB], { name: 'col_cubicle_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_cubicle_footprint', type: 'box', parentNode: animGroup, layer: 'prop' });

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