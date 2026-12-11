// Asset: hull_armor_plating | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: hinge_mechanism | Grid: 2.000m locked

export const meta = {
    id: 'hull_armor_plating',
    name: 'Hull Armor Plating',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_hatch', 'tiling_wall', 'industrial_armor'],
    sceneTags: ['scifi', 'hull', 'armor', 'plating', 'bulkhead', 'modular', 'spaceship'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_titanium', options: ['orbital_titanium', 'hazard_bulkhead', 'stealth_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        armorRows: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasConduitCage: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Orbital Titanium Plate', values: { colorway: 'orbital_titanium', accentColor: '', wallHeight: 3.0, armorRows: 3, hasConduitCage: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Clean Bulkhead', values: { colorway: 'orbital_titanium', accentColor: '', wallHeight: 2.6, armorRows: 2, hasConduitCage: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Heavy Hazard Bay Open', values: { colorway: 'hazard_bulkhead', accentColor: '', wallHeight: 3.4, armorRows: 4, hasConduitCage: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Stealth Night Relay', values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', wallHeight: 3.2, armorRows: 3, hasConduitCage: true, openAmount: 0.6, nightMode: true } },
        alt_silhouette: { label: 'Ribless Quad-Tier Plate', values: { colorway: 'hazard_bulkhead', accentColor: '#FF9E2C', wallHeight: 3.0, armorRows: 4, hasConduitCage: false, openAmount: 0.4, nightMode: false } }
    },
    relatedAssets: ['airlock_bulkhead_door', 'hull_corner_column', 'starship_floor_grating', 'reactor_conduit_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_titanium', 'hazard_bulkhead', 'stealth_obsidian'], 'orbital_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const armorRows = clampInt(options.armorRows, 2, 4, 3);
    const hasConduitCage = options.hasConduitCage !== undefined ? Boolean(options.hasConduitCage) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, armorRows, hasConduitCage, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_titanium: { primary: '#9AA7B6', frame: '#47515E', trim: '#6D7A8A', steel: '#BCC7D4', accent: '#00E5FF', stripe: '#D4A24C' },
        hazard_bulkhead: { primary: '#7E8690', frame: '#3B424C', trim: '#C89632', steel: '#B4BFC9', accent: '#FF9E2C', stripe: '#E0A82E' },
        stealth_obsidian: { primary: '#495260', frame: '#2E343E', trim: '#5B6678', steel: '#9BA8B8', accent: '#00E5FF', stripe: '#4CA8D8' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_titanium;
    const emissiveHex = resolveHex(accentColor, pal.accent);

    const dadoH = 0.46;
    const corniceH = 0.26;
    const bayW = 0.86;
    const bayH = 0.92;
    const bayBotY = dadoH + 0.16;
    const bayTopY = bayBotY + bayH;
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        dadoH,
        corniceH,
        bayW,
        bayH,
        bayBotY,
        bayTopY,
        midH: wallHeight - dadoH - corniceH,
        pierW: (2.0 - bayW) * 0.5,
        headerH: wallHeight - corniceH - bayTopY,
        armorRows,
        rPipe: 0.032,
        rBolt: 0.022
    });

    const aoRange = [0, L.wallH];
    const matPrimary = makeMat('mat_hull_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.52, metalness: 0.22, hdrMetalness: 0.42,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle', aoYRange: aoRange
    });
    const matFrame = makeMat('mat_hull_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.80, metalness: 0.10, hdrMetalness: 0.24,
        microKind: 'metal', weathering: 'subtle', aoYRange: aoRange
    });
    const matTrim = makeMat('mat_hull_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.16, hdrMetalness: 0.32,
        microKind: 'panel_lines', aoYRange: aoRange
    });
    const matSteel = makeMat('mat_hull_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', aoYRange: aoRange
    });
    const matGlass = makeMat('mat_hull_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matEmissive = makeMat('mat_hull_emissive', 'emissive_core', {
        color: emissiveHex, roughness: 0.14, metalness: 0.06,
        emissive: emissiveHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: emissiveHex, dayEmissiveIntensity: 0.35,
        nightEmissive: emissiveHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalHeaderMat = makeCanvasDecal('decal_hull_header', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2A313B';
        ctx.fillRect(10, 14, w - 20, h - 28);
        ctx.fillStyle = pal.stripe;
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(18 + i * 22, 14);
            ctx.lineTo(30 + i * 22, 14);
            ctx.lineTo(20 + i * 22, 42);
            ctx.lineTo(8 + i * 22, 42);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HULL-04 // MK-II', w * 0.5, h * 0.62, w - 48);
    }, { width: 512, height: 160, roughness: 0.58, metalness: 0.06 });

    const decalHatchMat = makeCanvasDecal('decal_hatch_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SERVICE ACCESS', w * 0.5, h * 0.38, w - 48);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('LOCK BEFORE EVA', w * 0.5, h * 0.72, w - 48);
    }, { width: 384, height: 160, roughness: 0.56, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_titanium;
        const em = rHex(applied.accentColor, p.accent);
        if (matByName.mat_hull_primary) matByName.mat_hull_primary.color.set(p.primary);
        if (matByName.mat_hull_frame) matByName.mat_hull_frame.color.set(p.frame);
        if (matByName.mat_hull_trim) matByName.mat_hull_trim.color.set(p.trim);
        if (matByName.mat_hull_steel) matByName.mat_hull_steel.color.set(p.steel);
        if (matByName.mat_hull_emissive) {
            matByName.mat_hull_emissive.color.set(em);
            setDayEmissive(matByName.mat_hull_emissive, em, 0.35);
            setNightEmissive(matByName.mat_hull_emissive, em, 1.55);
        }
    });

    // 1. Primary 2.000m Grid-Locked Structural Bulkhead (Flat X mating faces)
    const dadoBase = markNamedPart(makeMesh('hull_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.06, 0.014, { segments: 2, smoothness: 2.5, flatAxes: ['x'] }), matFrame));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const corniceCap = markNamedPart(makeMesh('hull_cornice_cap',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.07, 0.014, { segments: 2, smoothness: 2.5, flatAxes: ['x'] }), matFrame));
    corniceCap.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceCap);

    const pierGeo = makeRoundedBox(L.pierW, L.midH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`hull_pier_${tag}`, pierGeo, matFrame));
        pier.position.set(sgn * (L.wallW * 0.5 - L.pierW * 0.5), L.dadoH + L.midH * 0.5, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const lowerSpandrelH = L.bayBotY - L.dadoH;
    const lowerSpandrel = makeMesh('hull_bay_sill',
        makeRoundedBox(L.bayW, lowerSpandrelH, L.wallD, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matFrame);
    lowerSpandrel.position.set(0, L.dadoH + lowerSpandrelH * 0.5, 0);
    animGroup.add(lowerSpandrel);

    const upperHeader = markNamedPart(makeMesh('hull_upper_header',
        makeRoundedBox(L.bayW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matFrame));
    upperHeader.position.set(0, L.bayTopY + L.headerH * 0.5, 0);
    animGroup.add(upperHeader);

    const bayBackSlab = makeMesh('hull_bay_back_wall',
        makeRoundedBox(L.bayW + 0.02, L.bayH + 0.02, 0.055, 0.006, 1, 2.5), matFrame);
    bayBackSlab.position.set(0, L.bayBotY + L.bayH * 0.5, -(L.wallD * 0.5 - 0.028));
    animGroup.add(bayBackSlab);

    // 2. Recessed Internal Service Bay (Visible when hatch opens)
    const serviceBay = markNamedPart(makeMesh('hull_service_bay',
        makeRecessedPanel(L.bayW - 0.02, L.bayH - 0.02, 0.24, 0.052, 0.19, 0.008, { upAxis: '+z' }), matTrim));
    serviceBay.position.set(0, L.bayBotY + L.bayH * 0.5, 0.015);
    serviceBay.userData.aoOccluder = false;
    animGroup.add(serviceBay);

    const bayRelay = markNamedPart(makeMesh('bay_relay_unit',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.42, 0.08, 0.012, 2, 2.4)), matSteel));
    bayRelay.position.set(0, L.bayBotY + L.bayH * 0.5, -0.02);
    animGroup.add(bayRelay);

    const busbarGeo = new THREE.CylinderGeometry(0.016, 0.016, L.bayH - 0.18, 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bar = makeMesh(`bay_busbar_${tag}`, busbarGeo, matSteel);
        bar.position.set(sgn * 0.28, L.bayBotY + L.bayH * 0.5, -0.015);
        animGroup.add(bar);
    }
    busbarGeo.dispose();

    const bayLed = makeMesh('bay_status_led',
        makeRoundedBox(0.18, 0.045, 0.024, 0.008, 1, 2.4), matEmissive, false);
    bayLed.position.set(0, L.bayBotY + L.bayH * 0.5 + 0.11, 0.026);
    animGroup.add(bayLed);

    // 3. Secondary Layered Interlocking Front Armor Plates (Inset |x| <= 0.96m)
    const plateGap = 0.026;
    const plateZoneH = L.midH - 0.06;
    const rowH = (plateZoneH - plateGap * (L.armorRows - 1)) / L.armorRows;
    const sidePlateW = L.pierW - 0.07;
    const sidePlatePts = [
        [-sidePlateW * 0.5, -rowH * 0.48],
        [sidePlateW * 0.5, -rowH * 0.48],
        [sidePlateW * 0.5, rowH * 0.48],
        [-sidePlateW * 0.42, rowH * 0.48],
        [-sidePlateW * 0.5, rowH * 0.32]
    ];
    const sidePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sidePlatePts, 0.044, 0.012, { axis: 'z', cornerRadius: 0.010, bevelSegments: 2 }));
    for (let r = 0; r < L.armorRows; r++) {
        const py = L.dadoH + 0.03 + rowH * 0.5 + r * (rowH + plateGap);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const plate = makeMesh(`hull_plate_${tag}_${r + 1}`, sidePlateGeo, matPrimary);
            plate.position.set(sgn * (L.wallW * 0.5 - L.pierW * 0.5 - 0.015), py, L.wallD * 0.5 + 0.020);
            if (sgn > 0) plate.rotation.y = Math.PI;
            animGroup.add(plate);
        }
    }
    sidePlateGeo.dispose();

    const headerPlateW = L.bayW - 0.04;
    const headerPlateH = Math.max(0.28, L.headerH - 0.06);
    const headerPlate = markNamedPart(makeMesh('hull_header_armor_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(headerPlateW, headerPlateH, 0.048, 0.014, 2, 2.4)), matPrimary));
    headerPlate.position.set(0, L.bayTopY + L.headerH * 0.5, L.wallD * 0.5 + 0.022);
    animGroup.add(headerPlate);

    mountSurfaceDecal('decal_header_plate', headerPlate, decalHeaderMat, [headerPlateW * 0.86, Math.min(0.22, headerPlateH * 0.62)], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const dadoShield = makeMesh('hull_dado_kickplate',
        bakeConvexEdgeHighlight(makeRoundedBox(1.88, L.dadoH - 0.12, 0.034, 0.010, 2, 2.4)), matTrim);
    dadoShield.position.set(0, L.dadoH * 0.5, L.wallD * 0.5 + 0.042);
    animGroup.add(dadoShield);

    // Localized diagnostic LED strips (<= 10% accent rule)
    const stripGeo = makeRoundedBox(0.036, 0.22, 0.022, 0.006, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strip = makeMesh(`hull_status_strip_${tag}`, stripGeo, matEmissive, false);
        strip.position.set(sgn * (L.bayW * 0.5 + 0.03), L.bayTopY + L.headerH * 0.5, L.wallD * 0.5 + 0.026);
        animGroup.add(strip);
    }
    stripGeo.dispose();

    // 4. Hinged Armored Service Hatch (door_l_pivot -> door_open_offset)
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.bayW * 0.5 + 0.03, L.bayBotY, L.wallD * 0.5 + 0.008], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.55, 0] });

    const leafW = L.bayW - 0.06;
    const leafH = L.bayH - 0.04;
    const doorLeaf = markNamedPart(makeMesh('hatch_armor_leaf',
        bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafH, 0.052, 0.014, 2, 2.4)), matPrimary));
    doorLeaf.position.set(leafW * 0.5, L.bayH * 0.5, 0.026);
    doorOff.add(doorLeaf);

    const hingeGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.11, 8);
    for (const [idx, hy] of [[1, 0.20], [2, leafH - 0.18]]) {
        const knuckle = makeMesh(`hatch_hinge_${idx}`, hingeGeo, matSteel);
        knuckle.position.set(0.008, hy, 0.036);
        doorOff.add(knuckle);
    }
    hingeGeo.dispose();

    const viewportFrame = makeMesh('hatch_viewport_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.46, 0.22, 0.032, 0.036, 0.020, 0.008, { upAxis: '+z' })), matTrim);
    viewportFrame.position.set(leafW * 0.5, L.bayH * 0.5 + 0.18, 0.060);
    doorOff.add(viewportFrame);

    const viewportGlass = makeMesh('hatch_viewport_glass',
        makeRoundedBox(0.38, 0.14, 0.012, 0.004, 1, 2.2), matGlass, false);
    viewportGlass.position.set(leafW * 0.5, L.bayH * 0.5 + 0.18, 0.064);
    doorOff.add(viewportGlass);

    const latchHousing = makeMesh('hatch_latch_housing',
        makeRoundedBox(0.09, 0.16, 0.034, 0.010, 1, 2.4), matFrame);
    latchHousing.position.set(leafW - 0.08, L.bayH * 0.5, 0.058);
    doorOff.add(latchHousing);

    const latchBar = makeMesh('hatch_latch_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.18, 0.028, 0.008, 1, 2.4)), matSteel);
    latchBar.position.set(leafW - 0.08, L.bayH * 0.5, 0.082);
    doorOff.add(latchBar);

    mountSurfaceDecal('decal_hatch_plate', doorLeaf, decalHatchMat, [leafW * 0.64, 0.22], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.20], conformToSurface: 'auto', parent: doorOff
    });

    // 5. Rear Bulkhead Stiffening Ribs & Top-Down Locking Hardware (4-View Polish)
    const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.midH - 0.04, 0.062, 0.010, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rib = makeMesh(`back_stiffener_rib_${tag}`, backRibGeo, matTrim);
        rib.position.set(sgn * 0.68, L.dadoH + L.midH * 0.5, -(L.wallD * 0.5 + 0.026));
        animGroup.add(rib);
    }
    backRibGeo.dispose();

    const backBraceGeo = makeRoundedBox(1.24, 0.09, 0.044, 0.008, 1, 2.5);
    for (const [bi, by] of [[1, L.dadoH + 0.26], [2, L.wallH - L.corniceH - 0.26]]) {
        const brace = makeMesh(`back_cross_brace_${bi}`, backBraceGeo, matPrimary);
        brace.position.set(0, by, -(L.wallD * 0.5 + 0.020));
        animGroup.add(brace);
    }
    backBraceGeo.dispose();

    const backPanel = markNamedPart(makeMesh('back_utility_panel',
        makeRecessedPanel(0.92, 0.78, 0.072, 0.055, 0.048, 0.008, { upAxis: '-z' }), matPrimary));
    backPanel.position.set(0, L.dadoH + L.midH * 0.5, -(L.wallD * 0.5 + 0.036));
    animGroup.add(backPanel);

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.052, 0.22, 0.010, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lug = makeMesh(`top_lock_lug_${tag}`, lugGeo, matSteel);
        lug.position.set(sgn * 0.68, L.wallH + 0.018, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const hoistBar = makeMesh('top_hoist_bracket',
        makeRoundedBox(0.42, 0.042, 0.09, 0.010, 1, 2.5), matTrim);
    hoistBar.position.set(0, L.wallH + 0.014, 0);
    animGroup.add(hoistBar);

    // 6. Tertiary Chunky 1.5x Armor Bolts
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.026, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const boltPositions = [
        [-0.84, 0.23, L.wallD * 0.5 + 0.058], [0.84, 0.23, L.wallD * 0.5 + 0.058],
        [-0.36, 0.23, L.wallD * 0.5 + 0.058], [0.36, 0.23, L.wallD * 0.5 + 0.058],
        [-0.82, L.wallH - L.corniceH * 0.5, L.wallD * 0.5 + 0.042], [0.82, L.wallH - L.corniceH * 0.5, L.wallD * 0.5 + 0.042],
        [-0.82, L.wallH - L.corniceH * 0.5, -(L.wallD * 0.5 + 0.042)], [0.82, L.wallH - L.corniceH * 0.5, -(L.wallD * 0.5 + 0.042)]
    ];
    for (let i = 0; i < boltPositions.length; i++) {
        const b = makeMesh(`armor_bolt_${i + 1}`, boltGeo, matSteel);
        b.position.set(boltPositions[i][0], boltPositions[i][1], boltPositions[i][2]);
        animGroup.add(b);
    }
    boltGeo.dispose();

    // 7. Structure Knob: External Armored Hydraulic Conduit Cage
    if (hasConduitCage) {
        const conduitTopY = L.wallH - L.corniceH - 0.14;
        const conduitBotY = L.dadoH + 0.14;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cx = sgn * 0.84;
            const cz = L.wallD * 0.5 + 0.072;
            const pipeGeo = makeTaperedTube(
                [[cx, conduitBotY - 0.08, cz - 0.05], [cx, conduitBotY, cz], [cx, conduitTopY, cz], [cx, conduitTopY + 0.08, cz - 0.05]],
                L.rPipe, 14, 8
            );
            const pipe = markNamedPart(makeMesh(`conduit_pipe_${tag}`, pipeGeo, matSteel));
            animGroup.add(pipe);
            pipeGeo.dispose();

            for (const [ci, cy] of [[1, L.dadoH + 0.42], [2, L.wallH - L.corniceH - 0.42]]) {
                const clampMesh = makeMesh(`conduit_clamp_${tag}_${ci}`,
                    makeRoundedBox(0.11, 0.068, 0.095, 0.010, 1, 2.5), matTrim);
                clampMesh.position.set(cx, cy, L.wallD * 0.5 + 0.052);
                animGroup.add(clampMesh);
            }
        }
        const manifold = markNamedPart(makeMesh('conduit_manifold_top',
            bakeConvexEdgeHighlight(makeRoundedBox(1.56, 0.082, 0.084, 0.014, 2, 2.4)), matSteel));
        manifold.position.set(0, L.wallH - L.corniceH * 0.5, L.wallD * 0.5 + 0.056);
        animGroup.add(manifold);

        const rearGuard = makeMesh('back_conduit_guard',
            makeRoundedBox(1.52, 0.072, 0.056, 0.010, 1, 2.5), matSteel);
        rearGuard.position.set(0, L.dadoH + 0.12, -(L.wallD * 0.5 + 0.044));
        animGroup.add(rearGuard);
    }

    // 8. Modular Snap & Interaction Sockets + Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, L.bayBotY + 0.14, 0.0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.bayTopY + L.headerH * 0.5, L.wallD * 0.5 + 0.055], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_hull_armor_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}