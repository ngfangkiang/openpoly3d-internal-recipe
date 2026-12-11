// Asset: modular_scifi_airlock_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m grid-locked modular sci-fi airlock bulkhead with twin prismatic-slide blast doors,
// hollow pocket jambs, optional biometric console, and overhead pressure manifold.

export const meta = {
    id: 'modular_scifi_airlock_door',
    name: 'Modular Sci-Fi Airlock Door',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'sliding_airlock', 'tiling_wall'],
    sceneTags: ['scifi', 'airlock', 'door', 'modular', 'bulkhead', 'corridor', 'space_station'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_navy', 'hazard_industrial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasControlConsole: { type: 'boolean', group: 'structure', default: true },
        hasOverheadVent: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Orbital Sealed Airlock',
            values: { colorway: 'orbital_white', accentColor: '', wallHeight: 3.0, hasControlConsole: true, hasOverheadVent: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Bulkhead',
            values: { colorway: 'orbital_white', accentColor: '', wallHeight: 2.6, hasControlConsole: false, hasOverheadVent: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Deck Airlock',
            values: { colorway: 'titanium_navy', accentColor: '', wallHeight: 3.4, hasControlConsole: true, hasOverheadVent: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Night Standby Airlock',
            values: { colorway: 'titanium_navy', accentColor: '#00E5FF', wallHeight: 3.0, hasControlConsole: true, hasOverheadVent: false, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Hazard Cargo Airlock',
            values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', wallHeight: 3.2, hasControlConsole: false, hasOverheadVent: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['modular_scifi_corridor_wall', 'modular_scifi_viewport_bay', 'scifi_cryo_storage_pod', 'scifi_airlock_control_terminal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_navy', 'hazard_industrial'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasControlConsole = options.hasControlConsole !== undefined ? Boolean(options.hasControlConsole) : true;
    const hasOverheadVent = options.hasOverheadVent !== undefined ? Boolean(options.hasOverheadVent) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasControlConsole, hasOverheadVent, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: {
            hull: '#D8E0E8',
            trim: '#626D7A',
            gasket: '#2F353E',
            steel: '#B2BECB',
            door: '#BCC7D4',
            glass: '#8FD3F4',
            glow: '#00E5FF',
            stripe: '#FF9E2C'
        },
        titanium_navy: {
            hull: '#505E70',
            trim: '#364150',
            gasket: '#232830',
            steel: '#9AA8B8',
            door: '#667588',
            glass: '#7CC6EE',
            glow: '#00E5FF',
            stripe: '#38BDF8'
        },
        hazard_industrial: {
            hull: '#6A7178',
            trim: '#464C54',
            gasket: '#282C32',
            steel: '#9EA7B0',
            door: '#D99B26',
            glass: '#9CD8F2',
            glow: '#FF9E2C',
            stripe: '#F59E0B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.24,
        doorW: 1.12,
        doorH: 2.08,
        pierW: 0.44,
        pocketGap: 0.10,
        skinD: 0.13,
        leafW: 0.56,
        leafH: 2.02,
        leafD: 0.072,
        maxSlide: 0.41,
        thresholdH: 0.042,
        soffitH: 0.045,
        headerY0: 2.125,
        headerH: Math.max(0.22, wallHeight - 0.24 - 2.125)
    });

    const smooth = roleProfile.smoothness || 2.4;

    const matHull = makeMat('mat_airlock_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.56, metalness: 0.14,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_airlock_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.28,
        microTexture: true, microKind: 'metal', aoYRange: [0, L.wallH]
    });
    const matGasket = makeMat('mat_airlock_gasket', 'secondary_trim', {
        color: pal.gasket, roughness: 0.86, metalness: 0.04,
        microTexture: true, microKind: 'rubber', aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_airlock_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matDoor = makeMat('mat_airlock_door', 'primary_surface', {
        color: pal.door, roughness: 0.48, metalness: 0.22,
        microTexture: true, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_airlock_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
    });
    const matEmissive = makeMat('mat_airlock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const headerDecalMat = makeCanvasDecal('decal_airlock_header', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        for (let x = -h; x < w + h; x += 48) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + 22, h);
            ctx.lineTo(x + 42, h - 22);
            ctx.lineTo(x + 20, h - 22);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#E8F1F8';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AIRLOCK 04 // SEALED', w * 0.5, h * 0.42, w - 36);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.12, transparent: false });

    const doorCautionDecalMat = makeCanvasDecal('decal_airlock_caution', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#222830';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        for (let x = -h; x < w + h; x += 36) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + 16, h);
            ctx.lineTo(x + 34, 0);
            ctx.lineTo(x + 18, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#14181E';
        ctx.fillRect(w * 0.18, h * 0.22, w * 0.64, h * 0.56);
        ctx.fillStyle = '#F4F8FC';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PRESSURE DOOR', w * 0.5, h * 0.5, w * 0.58);
    }, { width: 256, height: 96, roughness: 0.46, metalness: 0.10, transparent: false });

    const keypadDecalMat = makeCanvasDecal('decal_airlock_keypad', (ctx, w, h) => {
        ctx.fillStyle = '#0E151E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.fillRect(28, 28, w - 56, 48);
        ctx.fillStyle = '#091018';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOCK: OK', w * 0.5, 52, w - 70);
        ctx.fillStyle = '#2B3E52';
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 3; c++) {
                ctx.fillRect(34 + c * 66, 98 + r * 44, 52, 32);
            }
        }
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(34, 232, w - 68, 28);
    }, {
        width: 256, height: 280, roughness: 0.20, metalness: 0.08, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_airlock_hull) matByName.mat_airlock_hull.color.set(p.hull);
        if (matByName.mat_airlock_trim) matByName.mat_airlock_trim.color.set(p.trim);
        if (matByName.mat_airlock_gasket) matByName.mat_airlock_gasket.color.set(p.gasket);
        if (matByName.mat_airlock_steel) matByName.mat_airlock_steel.color.set(p.steel);
        if (matByName.mat_airlock_door) matByName.mat_airlock_door.color.set(p.door);
        if (matByName.mat_airlock_glass) matByName.mat_airlock_glass.color.set(p.glass);
        if (matByName.mat_airlock_glow) {
            matByName.mat_airlock_glow.color.set(g);
            setDayEmissive(matByName.mat_airlock_glow, g, 0.42);
            setNightEmissive(matByName.mat_airlock_glow, g, 1.55);
        }
        if (matByName.decal_airlock_keypad) {
            setDayEmissive(matByName.decal_airlock_keypad, g, 0.28);
            setNightEmissive(matByName.decal_airlock_keypad, g, 0.95);
        }
    });

    // ---- 1. Primary Modular Bulkhead Piers (Hollow Pocket for Sliding Leaves) ----
    const pierH = L.wallH - L.corniceH;
    const pierCenterX = L.wallW * 0.5 - L.pierW * 0.5;
    const skinZOffset = (L.pocketGap + L.skinD) * 0.5;

    const pierSkinGeo = makeRoundedBox(L.pierW, pierH, L.skinD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const endCapGeo = makeRoundedBox(0.018, pierH, L.pocketGap, 0.004, { segments: 1, smoothness: 2.2, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.pierW - 0.024, L.dadoH, 0.028, 0.008, 1, smooth);
    const pierRecessGeo = makeRecessedPanel(L.pierW - 0.09, L.doorH - L.dadoH - 0.22, 0.036, 0.042, 0.022, 0.006);
    const jambTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.doorH + 0.04, 0.034, 0.010, 1, smooth));
    const gasketStripGeo = makeRoundedBox(0.022, L.doorH, 0.024, 0.005, 1, 2.2);

    const gussetPts = [
        [0.0, 0.0],
        [0.24, 0.0],
        [0.0, -0.24]
    ];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.048, 0.010, { axis: 'z', cornerRadius: 0.012 }));

    const pierLGroup = makeGroup('pier_l_group');
    const pierRGroup = makeGroup('pier_r_group');
    animGroup.add(pierLGroup, pierRGroup);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const host = sgn > 0 ? pierLGroup : pierRGroup;

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const skin = markNamedPart(makeMesh(`pier_skin_${tag}_${zTag}`, pierSkinGeo, matHull));
            skin.position.set(sgn * pierCenterX, pierH * 0.5, zSgn * skinZOffset);
            host.add(skin);

            const dado = makeMesh(`pier_dado_${tag}_${zTag}`, dadoGeo, matTrim);
            dado.position.set(sgn * (pierCenterX - 0.004), L.dadoH * 0.5, zSgn * (L.wallD * 0.5 + 0.010));
            host.add(dado);

            const recessPanel = makeMesh(`pier_panel_${tag}_${zTag}`, pierRecessGeo, matTrim);
            recessPanel.position.set(sgn * (pierCenterX - 0.01), L.dadoH + (L.doorH - L.dadoH - 0.22) * 0.5 + 0.08, zSgn * (L.wallD * 0.5 + 0.012));
            if (zSgn < 0) recessPanel.rotation.y = Math.PI;
            host.add(recessPanel);

            const jamb = makeMesh(`door_jamb_${tag}_${zTag}`, jambTrimGeo, matSteel);
            jamb.position.set(sgn * (L.doorW * 0.5 + 0.032), (L.doorH + 0.04) * 0.5, zSgn * (L.wallD * 0.5 + 0.012));
            host.add(jamb);

            const gasket = makeMesh(`door_gasket_${tag}_${zTag}`, gasketStripGeo, matGasket);
            gasket.position.set(sgn * (L.doorW * 0.5 - 0.002), L.doorH * 0.5, zSgn * (L.pocketGap * 0.5 + 0.010));
            host.add(gasket);

            const gusset = makeMesh(`arch_gusset_${tag}_${zTag}`, gussetGeo, matTrim);
            gusset.position.set(sgn * (L.doorW * 0.5), L.doorH, zSgn * (L.wallD * 0.5 + 0.018));
            if (sgn > 0) gusset.rotation.y = Math.PI;
            host.add(gusset);
        }

        const endCap = makeMesh(`pier_endcap_${tag}`, endCapGeo, matGasket);
        endCap.position.set(sgn * (L.wallW * 0.5 - 0.009), pierH * 0.5, 0);
        host.add(endCap);
    }

    pierSkinGeo.dispose();
    endCapGeo.dispose();
    dadoGeo.dispose();
    pierRecessGeo.dispose();
    jambTrimGeo.dispose();
    gasketStripGeo.dispose();
    gussetGeo.dispose();

    // ---- 2. Threshold Deck, Soffit, Header Bulkhead & Modular Cornice ----
    const threshold = markNamedPart(makeMesh(
        'airlock_threshold_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.02, L.thresholdH, L.wallD + 0.04, 0.008, 1, smooth)),
        matGasket
    ));
    threshold.position.set(0, L.thresholdH * 0.5, 0);
    animGroup.add(threshold);

    const treadGeo = makeRoundedBox(L.doorW - 0.08, 0.012, 0.032, 0.004, 1, 2.2);
    for (const [ti, tz] of [[-0.13], [0.13]].map((v, idx) => [idx + 1, v[0]])) {
        const tread = makeMesh(`threshold_tread_${ti}`, treadGeo, matSteel);
        tread.position.set(0, L.thresholdH + 0.003, tz);
        animGroup.add(tread);
    }
    treadGeo.dispose();

    const headerGroup = makeGroup('header_group');
    animGroup.add(headerGroup);

    const soffit = makeMesh('airlock_soffit', makeRoundedBox(L.doorW + 0.02, L.soffitH, L.wallD, 0.008, 1, smooth), matGasket);
    soffit.position.set(0, L.doorH + L.soffitH * 0.5, 0);
    headerGroup.add(soffit);

    const headerSlab = markNamedPart(makeMesh(
        'bulkhead_header',
        makeRoundedBox(L.doorW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matHull
    ));
    headerSlab.position.set(0, L.headerY0 + L.headerH * 0.5, 0);
    headerGroup.add(headerSlab);

    const headerSignPlate = makeMesh(
        'header_sign_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92, Math.min(0.24, L.headerH * 0.62), 0.036, 0.008, 1, smooth)),
        matTrim
    );
    headerSignPlate.position.set(0, L.headerY0 + L.headerH * 0.54, L.wallD * 0.5 + 0.014);
    headerGroup.add(headerSignPlate);

    mountSurfaceDecal('header_stencil_decal', headerSignPlate, headerDecalMat, [0.84, Math.min(0.19, L.headerH * 0.50)], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: headerGroup
    });

    const headerBackRecess = makeMesh(
        'header_back_panel',
        makeRecessedPanel(0.96, Math.min(0.28, L.headerH * 0.72), 0.034, 0.036, 0.018, 0.006),
        matTrim
    );
    headerBackRecess.position.set(0, L.headerY0 + L.headerH * 0.5, -(L.wallD * 0.5 + 0.012));
    headerBackRecess.rotation.y = Math.PI;
    headerGroup.add(headerBackRecess);

    const cornice = markNamedPart(makeMesh(
        'bulkhead_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    headerGroup.add(cornice);

    const topRacewayGeo = makeRoundedBox(1.94, 0.044, 0.056, 0.008, 1, smooth);
    for (const [ri, rz] of [[1, -0.10], [2, 0.10]]) {
        const raceway = makeMesh(`top_raceway_${ri}`, topRacewayGeo, matSteel);
        raceway.position.set(0, L.wallH + 0.014, rz);
        headerGroup.add(raceway);
    }
    topRacewayGeo.dispose();

    // ---- 3. Central Lock Status Core (`core_pivot`) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.doorH + 0.06, L.wallD * 0.5 + 0.036], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-45, 45] }
    }));
    const coreHousing = makeMesh('lock_core_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.072, 0.048, 0.010, 1, smooth)), matSteel);
    corePivot.add(coreHousing);
    const coreStrip = makeMesh('lock_core_emitter', makeRoundedBox(0.18, 0.028, 0.054, 0.006, 1, 2.2), matEmissive, false);
    corePivot.add(coreStrip);

    // ---- 4. Twin Prismatic-Slide Blast Doors (`door_l_pivot`, `door_r_pivot`) ----
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [0, 0, 0], {
        role: 'door_slide_l', kind: 'prismatic_slide', axes: ['x'],
        slideAxis: [1, 0, 0], limitsMeters: { x: [0, L.maxSlide] }, defaultOpenRatio: openAmount
    }));
    const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, 0, 0], pos: [openAmount * L.maxSlide, 0, 0] });

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [0, 0, 0], {
        role: 'door_slide_r', kind: 'prismatic_slide', axes: ['x'],
        slideAxis: [-1, 0, 0], limitsMeters: { x: [-L.maxSlide, 0] }, defaultOpenRatio: openAmount
    }));
    const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, 0, 0], pos: [-openAmount * L.maxSlide, 0, 0] });

    const leafBodyGeo = makeRoundedBox(L.leafW, L.leafH, L.leafD, 0.010, 2, smooth);
    const leafRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.06, 0.084, L.leafD + 0.016, 0.008, 1, smooth));
    const viewFrameGeo = makeRecessedPanel(0.24, 0.42, L.leafD + 0.018, 0.036, 0.028, 0.008);
    const viewGlassGeo = makeRoundedBox(0.17, 0.35, 0.016, 0.004, 1, 2.2);
    const lockPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.34, L.leafD + 0.022, 0.008, 1, smooth));
    const seamGlowGeo = makeRoundedBox(0.016, 0.24, L.leafD + 0.026, 0.004, 1, 2.0);
    const leafBaseY = L.thresholdH + L.leafH * 0.5;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const leafHost = sgn > 0 ? doorLOffset : doorROffset;
        const cx = sgn * (L.leafW * 0.5);

        const leafMesh = markNamedPart(makeMesh(`airlock_leaf_${tag}`, leafBodyGeo, matDoor));
        leafMesh.position.set(cx, leafBaseY, 0);
        leafHost.add(leafMesh);

        for (const [ri, ry] of [[1, 0.36], [2, 0.96], [3, 1.78]]) {
            const rib = makeMesh(`leaf_rib_${tag}_${ri}`, leafRibGeo, matTrim);
            rib.position.set(cx, ry, 0);
            leafHost.add(rib);
        }

        const viewFrame = makeMesh(`leaf_viewport_frame_${tag}`, viewFrameGeo, matSteel);
        viewFrame.position.set(cx + sgn * 0.04, 1.38, 0);
        leafHost.add(viewFrame);

        const viewGlass = makeMesh(`leaf_viewport_glass_${tag}`, viewGlassGeo, matGlass, false);
        viewGlass.position.set(cx + sgn * 0.04, 1.38, 0);
        leafHost.add(viewGlass);

        const lockPlate = makeMesh(`leaf_lock_plate_${tag}`, lockPlateGeo, matSteel);
        lockPlate.position.set(sgn * 0.044, 1.04, 0);
        leafHost.add(lockPlate);

        const seamGlow = makeMesh(`leaf_seam_glow_${tag}`, seamGlowGeo, matEmissive, false);
        seamGlow.position.set(sgn * 0.022, 1.04, 0);
        leafHost.add(seamGlow);

        mountSurfaceDecal(`leaf_caution_decal_${tag}`, leafMesh, doorCautionDecalMat, [0.40, 0.14], {
            face: '+z', offsetUV: [0, -0.36], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: leafHost
        });
    }

    leafBodyGeo.dispose();
    leafRibGeo.dispose();
    viewFrameGeo.dispose();
    viewGlassGeo.dispose();
    lockPlateGeo.dispose();
    seamGlowGeo.dispose();

    // ---- 5. Structure Knob 1: Biometric Control Console & Pressurized Conduit ----
    if (hasControlConsole) {
        const consoleX = 0.78;
        const consoleZ = L.wallD * 0.5 + 0.056;
        const consoleBody = markNamedPart(makeMesh(
            'airlock_control_console',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.34, 0.092, 0.012, 2, smooth)),
            matTrim
        ));
        consoleBody.position.set(consoleX, 1.24, consoleZ);
        animGroup.add(consoleBody);

        mountSurfaceDecal('console_keypad_decal', consoleBody, keypadDecalMat, [0.18, 0.24], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const rPipe = 0.018;
        const conduitGeo = makeTaperedTube([
            [consoleX, 1.39, consoleZ - 0.01],
            [consoleX, 1.62, consoleZ - 0.01],
            [consoleX, 1.72, L.wallD * 0.5 + 0.024],
            [consoleX, L.wallH - L.corniceH - 0.02, L.wallD * 0.5 + 0.024]
        ], rPipe, 12, 8);
        const conduit = makeMesh('console_conduit_pipe', conduitGeo, matSteel);
        animGroup.add(conduit);
        conduitGeo.dispose();

        const beaconBase = makeMesh('status_beacon_base', makeRoundedBox(0.11, 0.14, 0.072, 0.010, 1, smooth), matSteel);
        beaconBase.position.set(-0.78, 1.76, L.wallD * 0.5 + 0.036);
        animGroup.add(beaconBase);

        const rBeacon = 0.032;
        const beaconLensGeo = makeLatheProfile([
            [0, 0], [rBeacon, 0], [rBeacon, 0.055], [rBeacon * 0.72, 0.078], [0, 0.084]
        ], 12);
        const beaconLens = makeMesh('status_beacon_lens', beaconLensGeo, matEmissive, false);
        beaconLens.position.set(-0.78, 1.82, L.wallD * 0.5 + 0.044);
        animGroup.add(beaconLens);
        beaconLensGeo.dispose();

        const backOverride = makeMesh(
            'back_override_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.28, 0.076, 0.010, 1, smooth)),
            matTrim
        );
        backOverride.position.set(-0.78, 1.24, -(L.wallD * 0.5 + 0.044));
        animGroup.add(backOverride);
    }

    // ---- 6. Structure Knob 2: Overhead Pressure Manifold & Intake Grilles ----
    if (hasOverheadVent) {
        const ventY = L.wallH + 0.11;
        const manifold = markNamedPart(makeMesh(
            'overhead_pressure_manifold',
            bakeConvexEdgeHighlight(makeRoundedBox(1.42, 0.19, 0.30, 0.016, 2, smooth)),
            matTrim
        ));
        manifold.position.set(0, ventY, 0);
        headerGroup.add(manifold);

        const rCanister = 0.068;
        const canisterGeo = makeLatheProfile([
            [0, -0.18], [rCanister * 0.85, -0.18], [rCanister, -0.14],
            [rCanister, 0.14], [rCanister * 0.85, 0.18], [0, 0.18]
        ], 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const can = makeMesh(`pressure_canister_${tag}`, canisterGeo, matSteel);
            can.rotation.z = Math.PI * 0.5;
            can.position.set(sgn * 0.78, ventY, 0);
            headerGroup.add(can);
        }
        canisterGeo.dispose();

        const louverGeo = makeRecessedPanel(0.46, 0.11, 0.036, 0.022, 0.020, 0.005);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const louver = makeMesh(`vent_louver_${tag}`, louverGeo, matGasket);
            louver.position.set(sgn * 0.36, ventY, 0.148);
            headerGroup.add(louver);
        }
        louverGeo.dispose();

        const lightbar = makeMesh('overhead_status_bar', makeRoundedBox(0.32, 0.034, 0.044, 0.006, 1, 2.2), matEmissive, false);
        lightbar.position.set(0, ventY + 0.095, 0.13);
        headerGroup.add(lightbar);
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.doorH + 0.34, L.wallD * 0.5 + 0.06], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierLGroup, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierRGroup, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(headerGroup, { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorLOffset, { name: 'col_door_l', type: 'box', parentNode: doorLOffset, layer: 'mechanism' });
    addAutoCollider(doorROffset, { name: 'col_door_r', type: 'box', parentNode: doorROffset, layer: 'mechanism' });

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