// Asset: airlock_seal_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m Grid-Locked Pressurized Sci-Fi Airlock Bulkhead with Dual Sliding Blast Leaves,
// Rotary Seal Wheel, Recessed Observation Viewports, Overhead Pressure Manifold & Biometric Status Console.

export const meta = {
    id: 'airlock_seal_door',
    name: 'Airlock Seal Door',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'sliding_airlock_door', 'pressurized_bulkhead', 'tiling_wall'],
    sceneTags: ['scifi', 'airlock', 'door', 'modular', 'bulkhead', 'industrial', 'corridor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'industrial_hazard', 'deep_hull_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasPressureManifold: { type: 'boolean', group: 'structure', default: true },
        hasStatusConsole: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Orbital Airlock Sealed', values: { colorway: 'orbital_white', accentColor: '', wallHeight: 3.0, hasPressureManifold: true, hasStatusConsole: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Compact Bulkhead Hatch', values: { colorway: 'deep_hull_slate', accentColor: '', wallHeight: 2.6, hasPressureManifold: false, hasStatusConsole: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Industrial Open', values: { colorway: 'industrial_hazard', accentColor: '', wallHeight: 3.4, hasPressureManifold: true, hasStatusConsole: true, openAmount: 0.85, nightMode: false } },
        night_or_state: { label: 'Emergency Lockdown Night', values: { colorway: 'deep_hull_slate', accentColor: '#00E5FF', wallHeight: 3.0, hasPressureManifold: false, hasStatusConsole: true, openAmount: 0.35, nightMode: true } },
        alt_silhouette: { label: 'Cargo Bay Manifold', values: { colorway: 'industrial_hazard', accentColor: '#FF9E2C', wallHeight: 3.2, hasPressureManifold: true, hasStatusConsole: false, openAmount: 0.5, nightMode: false } }
    },
    relatedAssets: ['scifi_corridor_wall', 'airlock_control_console', 'pressurized_cargo_crate', 'orbital_hatch_floor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'industrial_hazard', 'deep_hull_slate'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasPressureManifold = options.hasPressureManifold !== undefined ? Boolean(options.hasPressureManifold) : true;
    const hasStatusConsole = options.hasStatusConsole !== undefined ? Boolean(options.hasStatusConsole) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasPressureManifold, hasStatusConsole, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#D8E0E8', trim: '#4A5360', steel: '#B4C0CC', hazard: '#E59B28', glass: '#8FD3F4', glow: '#00E5FF' },
        industrial_hazard: { hull: '#8B949E', trim: '#383F47', steel: '#A8B3BE', hazard: '#E09222', glass: '#9BC8DC', glow: '#FF9E2C' },
        deep_hull_slate: { hull: '#545E6B', trim: '#2E343D', steel: '#9BA8B6', hazard: '#C94B3B', glass: '#7CC6E8', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.38,
        dadoH: 0.44,
        corniceH: 0.24,
        doorW: 1.08,
        doorH: 2.04,
        sidePierW: 0.46,
        skinD: 0.125,
        pocketGapZ: 0.13,
        leafW: 0.538,
        leafH: 1.98,
        leafD: 0.088,
        maxSlideX: 0.41,
        rWheel: 0.145,
        rPipe: 0.026,
        rGauge: 0.072,
        rRivet: 0.015,
        hasPressureManifold,
        hasStatusConsole
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const matHull = makeMat('mat_airlock_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.62, metalness: 0.08,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_airlock_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.12,
        microTexture: true, microKind: 'rubber', weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_airlock_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matHazard = makeMat('mat_airlock_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.84, metalness: 0.04, weathering: 'subtle'
    });
    const matGlass = makeMat('mat_airlock_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_airlock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matHeaderDecal = makeCanvasDecal('mat_airlock_header_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        const stripeW = 24;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, h);
            ctx.lineTo(sx + stripeW, h);
            ctx.lineTo(sx + stripeW + 32, h - 34);
            ctx.lineTo(sx + 32, h - 34);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EBF2F7';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AIRLOCK 04 // SEAL', w * 0.5, h * 0.38, w - 36);
        ctx.fillStyle = glowHex;
        ctx.fillRect(28, 14, w - 56, 8);
    }, { width: 512, height: 144, roughness: 0.55, metalness: 0.08, transparent: false });

    const matRearDecal = makeCanvasDecal('mat_airlock_rear_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A3038';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#DCE4EC';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PRESSURE LOCK - DECK B', w * 0.5, h * 0.5, w - 40);
    }, { width: 512, height: 128, roughness: 0.58, metalness: 0.08, transparent: false });

    const matGaugeDecal = makeCanvasDecal('mat_airlock_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#F2F5F8';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2A313A';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = '#D94B38';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, -Math.PI * 0.25, Math.PI * 0.22);
        ctx.stroke();
        ctx.strokeStyle = '#2A313A';
        ctx.lineWidth = 6;
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.64, cy + Math.sin(a) * r * 0.64);
            ctx.lineTo(cx + Math.cos(a) * r * 0.84, cy + Math.sin(a) * r * 0.84);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B2B';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.56, cy - r * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#2A313A';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('kPa', cx, cy + r * 0.54, w * 0.5);
    }, { size: 256, roughness: 0.22, metalness: 0.05, clipCircle: true });

    const matConsoleDecal = makeCanvasDecal('mat_airlock_console_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0D1B24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 30px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('ATM 101.3', w * 0.5, 62, w - 36);
        ctx.fillStyle = '#56D364';
        ctx.fillRect(28, 96, w - 56, 22);
        ctx.fillStyle = '#DCE8F2';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('SEAL READY', w * 0.5, 168, w - 36);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(28, 198, (w - 56) * 0.65, 16);
    }, {
        width: 256, height: 256, roughness: 0.16, metalness: 0.06, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_airlock_hull) matByName.mat_airlock_hull.color.set(p.hull);
        if (matByName.mat_airlock_trim) matByName.mat_airlock_trim.color.set(p.trim);
        if (matByName.mat_airlock_steel) matByName.mat_airlock_steel.color.set(p.steel);
        if (matByName.mat_airlock_hazard) matByName.mat_airlock_hazard.color.set(p.hazard);
        if (matByName.mat_airlock_glass) matByName.mat_airlock_glass.color.set(p.glass);
        if (matByName.mat_airlock_glow) {
            matByName.mat_airlock_glow.color.set(g);
            setDayEmissive(matByName.mat_airlock_glow, g, 0.38);
            setNightEmissive(matByName.mat_airlock_glow, g, 1.65);
        }
        if (matByName.mat_airlock_console_decal) {
            setDayEmissive(matByName.mat_airlock_console_decal, g, 0.32);
            setNightEmissive(matByName.mat_airlock_console_decal, g, 1.35);
        }
    });

    const pierH = L.wallH - L.corniceH;
    const pierCenterX = L.wallW * 0.5 - L.sidePierW * 0.5;
    const skinZ = L.pocketGapZ * 0.5 + L.skinD * 0.5;
    const pierSkinGeo = makeRoundedBox(L.sidePierW, pierH, L.skinD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const edgeCapGeo = makeRoundedBox(0.036, pierH, L.pocketGapZ + 0.004, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.014, L.dadoH, L.wallD + 0.036, 0.012, 1, smooth);
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.doorH + 0.14, 0.038, 0.010, 1, smooth));
    const pierMeshesL = [];
    const pierMeshesR = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bucket = sgn > 0 ? pierMeshesL : pierMeshesR;

        const frontSkin = markNamedPart(makeMesh(`wall_pier_front_${tag}`, pierSkinGeo, matHull));
        frontSkin.position.set(sgn * pierCenterX, pierH * 0.5, skinZ);
        animGroup.add(frontSkin);
        bucket.push(frontSkin);

        const backSkin = markNamedPart(makeMesh(`wall_pier_back_${tag}`, pierSkinGeo, matHull));
        backSkin.position.set(sgn * pierCenterX, pierH * 0.5, -skinZ);
        animGroup.add(backSkin);
        bucket.push(backSkin);

        const edgeCap = makeMesh(`wall_edge_cap_${tag}`, edgeCapGeo, matTrim);
        edgeCap.position.set(sgn * (L.wallW * 0.5 - 0.018), pierH * 0.5, 0);
        animGroup.add(edgeCap);
        bucket.push(edgeCap);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(sgn * (pierCenterX - 0.004), L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const ribFront = makeMesh(`wall_rib_front_${tag}`, ribGeo, matTrim);
        ribFront.position.set(sgn * (L.doorW * 0.5 + 0.065), (L.doorH + 0.14) * 0.5, L.wallD * 0.5 + 0.016);
        animGroup.add(ribFront);

        const ribBack = makeMesh(`wall_rib_back_${tag}`, ribGeo, matTrim);
        ribBack.position.set(sgn * (L.doorW * 0.5 + 0.065), (L.doorH + 0.14) * 0.5, -(L.wallD * 0.5 + 0.016));
        animGroup.add(ribBack);

        const hazardBand = makeMesh(`wall_hazard_band_${tag}`, makeRoundedBox(L.sidePierW - 0.036, 0.072, L.wallD + 0.048, 0.008, 1, smooth), matHazard);
        hazardBand.position.set(sgn * (pierCenterX - 0.004), L.dadoH + 0.044, 0);
        animGroup.add(hazardBand);

        const jambLiner = makeMesh(`door_jamb_${tag}`, makeRoundedBox(0.032, L.doorH - 0.04, L.wallD - 0.012, 0.006, 1, smooth), matTrim);
        jambLiner.position.set(sgn * (L.doorW * 0.5 - 0.014), L.doorH * 0.5, 0);
        jambLiner.userData.aoOccluder = false;
        animGroup.add(jambLiner);
    }
    pierSkinGeo.dispose();
    edgeCapGeo.dispose();
    dadoGeo.dispose();
    ribGeo.dispose();

    const headerH = pierH - L.doorH;
    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.doorW + 0.016, headerH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matHull));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const roofTray = makeMesh('cornice_cable_tray', makeRoundedBox(1.84, 0.034, 0.18, 0.008, 1, smooth), matSteel);
    roofTray.position.set(0, L.wallH + 0.012, 0);
    animGroup.add(roofTray);

    const lintelFrame = makeMesh('door_lintel_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.16, 0.088, L.wallD + 0.044, 0.010, 1, smooth)), matTrim);
    lintelFrame.position.set(0, L.doorH + 0.036, 0);
    lintelFrame.userData.aoOccluder = false;
    animGroup.add(lintelFrame);

    const overheadRail = markNamedPart(makeMesh('overhead_slide_rail', bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.042, 0.056, 0.008, 1, smooth)), matSteel));
    overheadRail.position.set(0, L.doorH - 0.022, 0);
    overheadRail.userData.aoOccluder = false;
    animGroup.add(overheadRail);

    const threshold = markNamedPart(makeMesh('airlock_threshold', makeRoundedBox(L.doorW + 0.08, 0.042, L.wallD + 0.06, 0.008, 1, smooth), matSteel));
    threshold.position.set(0, 0.021, 0);
    threshold.userData.aoOccluder = false;
    animGroup.add(threshold);

    const treadGeo = makeRoundedBox(L.doorW - 0.08, 0.010, 0.032, 0.003, 1, smooth);
    for (const tz of [-0.14, 0.14]) {
        const tread = makeMesh(`threshold_tread_${tz > 0 ? 'f' : 'b'}`, treadGeo, matHazard);
        tread.position.set(0, 0.043, tz);
        animGroup.add(tread);
    }
    treadGeo.dispose();

    const statusStripFront = makeMesh('status_light_front', makeRoundedBox(0.56, 0.026, 0.024, 0.006, 1, smooth), matGlow, false);
    statusStripFront.position.set(0, L.doorH + 0.036, L.wallD * 0.5 + 0.026);
    const statusStripBack = makeMesh('status_light_back', makeRoundedBox(0.56, 0.026, 0.024, 0.006, 1, smooth), matGlow, false);
    statusStripBack.position.set(0, L.doorH + 0.036, -(L.wallD * 0.5 + 0.026));
    animGroup.add(statusStripFront, statusStripBack);

    const decalFrontH = Math.min(0.24, headerH * 0.54);
    mountSurfaceDecal('header_stencil_front', headerMesh, matHeaderDecal, [0.84, decalFrontH], {
        face: '+z', surfaceOffset: 0.005, offsetUV: [0, 0.02]
    });
    mountSurfaceDecal('header_stencil_back', headerMesh, matRearDecal, [0.82, decalFrontH * 0.88], {
        face: '-z', surfaceOffset: 0.005, offsetUV: [0, 0.02]
    });

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.leafW * 0.5 + 0.002, L.leafH * 0.5 + 0.042, 0], {
        role: 'door_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['x'],
        slideAxis: [1, 0, 0], limitsMeters: { x: [0, L.maxSlideX] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { pos: [openAmount * L.maxSlideX, 0, 0] });

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-(L.leafW * 0.5 + 0.002), L.leafH * 0.5 + 0.042, 0], {
        role: 'door_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['x'],
        slideAxis: [-1, 0, 0], limitsMeters: { x: [-L.maxSlideX, 0] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { pos: [-openAmount * L.maxSlideX, 0, 0] });

    const leafBodyGeo = makeRoundedBox(L.leafW, L.leafH, L.leafD, 0.012, 2, smooth);
    const leafBandGeo = makeRoundedBox(L.leafW - 0.06, 0.088, L.leafD + 0.018, 0.008, 1, smooth);
    const gasketGeo = makeRoundedBox(0.018, L.leafH - 0.04, L.leafD + 0.008, 0.005, 1, smooth);
    const viewportBezelGeo = makeRecessedPanel(0.24, 0.34, 0.028, 0.034, 0.018, 0.006);
    const viewportGlassGeo = makeRoundedBox(0.176, 0.276, 0.010, 0.003, 1, smooth);
    const carriageGeo = makeRoundedBox(0.16, 0.056, 0.072, 0.008, 1, smooth);
    const chevronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.08, 0.22], [0.06, 0.22], [0.09, 0.0], [0.06, -0.22], [-0.08, -0.22], [-0.04, 0.0]
    ], 0.022, 0.005, { axis: 'z', cornerRadius: 0.006 }));

    for (const [tag, sgn, host] of [['l', 1, doorLOff], ['r', -1, doorROff]]) {
        const leaf = markNamedPart(makeMesh(`door_leaf_${tag}`, leafBodyGeo, matHull));
        host.add(leaf);

        const gasket = makeMesh(`door_gasket_${tag}`, gasketGeo, matTrim);
        gasket.position.set(-sgn * (L.leafW * 0.5 - 0.006), 0, 0);
        host.add(gasket);

        for (const [bi, by] of [['top', 0.62], ['bot', -0.66]]) {
            const band = makeMesh(`door_band_${tag}_${bi}`, leafBandGeo, matTrim);
            band.position.set(0, by, 0);
            host.add(band);
        }

        const hazardPlate = makeMesh(`door_hazard_${tag}`, makeRoundedBox(L.leafW - 0.09, 0.064, L.leafD + 0.024, 0.006, 1, smooth), matHazard);
        hazardPlate.position.set(0, -0.42, 0);
        host.add(hazardPlate);

        const carriage = makeMesh(`door_carriage_${tag}`, carriageGeo, matSteel);
        carriage.position.set(sgn * 0.06, L.leafH * 0.5 - 0.012, 0);
        host.add(carriage);

        for (const [fz, fTag, rotY] of [[L.leafD * 0.5 + 0.006, 'f', 0], [-(L.leafD * 0.5 + 0.006), 'b', Math.PI]]) {
            const bezel = makeMesh(`door_viewport_bezel_${tag}_${fTag}`, viewportBezelGeo, matTrim);
            bezel.position.set(sgn * 0.04, 0.28, fz);
            bezel.rotation.y = rotY;
            host.add(bezel);

            const glass = makeMesh(`door_viewport_glass_${tag}_${fTag}`, viewportGlassGeo, matGlass, false);
            glass.position.set(sgn * 0.04, 0.28, fz + (rotY === 0 ? 0.002 : -0.002));
            host.add(glass);

            const chev = makeMesh(`door_lock_lug_${tag}_${fTag}`, chevronGeo, matSteel);
            chev.position.set(-sgn * (L.leafW * 0.5 - 0.068), -0.02, fz + (rotY === 0 ? 0.004 : -0.004));
            chev.rotation.y = sgn > 0 ? Math.PI : 0;
            host.add(chev);
        }
    }
    leafBodyGeo.dispose();
    leafBandGeo.dispose();
    gasketGeo.dispose();
    viewportBezelGeo.dispose();
    viewportGlassGeo.dispose();
    carriageGeo.dispose();
    chevronGeo.dispose();

    const lockWheelPivot = markNamedPart(mountPivotAtLocal('lock_wheel_pivot', doorLOff, [-L.leafW * 0.24, -0.02, L.leafD * 0.5 + 0.042], {
        role: 'seal_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-180, 180] }, defaultOpenRatio: openAmount
    }));
    const lockWheelOff = makeOffsetGroup(lockWheelPivot, 'lock_wheel_offset', { rot: [0, 0, openAmount * Math.PI * 0.85] });

    const wheelHubGeo = makeLatheProfile([[0, -0.032], [0.046, -0.032], [0.052, 0.0], [0.042, 0.026], [0, 0.028]], 12);
    const wheelHub = markNamedPart(makeMesh('lock_wheel_hub', wheelHubGeo, matSteel));
    wheelHub.rotation.x = Math.PI * 0.5;
    lockWheelOff.add(wheelHub);
    wheelHubGeo.dispose();

    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.018, 8, 18);
    const wheelRim = makeMesh('lock_wheel_rim', wheelRimGeo, matHazard);
    wheelRim.position.set(0, 0, 0.016);
    lockWheelOff.add(wheelRim);
    wheelRimGeo.dispose();

    for (let si = 0; si < 4; si++) {
        const ang = (si * Math.PI) * 0.5;
        makeStrutBetween(
            `lock_wheel_spoke_${si + 1}`,
            [0, 0, 0.012],
            [Math.cos(ang) * L.rWheel, Math.sin(ang) * L.rWheel, 0.016],
            0.011,
            matSteel,
            { embed: 0.012, radialSeg: 8, parent: lockWheelOff }
        );
    }

    const rearLeverBase = makeMesh('rear_release_base', makeRoundedBox(0.08, 0.14, 0.032, 0.008, 1, smooth), matTrim);
    rearLeverBase.position.set(L.leafW * 0.14, -0.04, -(L.leafD * 0.5 + 0.012));
    doorROff.add(rearLeverBase);
    const rearLeverHandle = makeMesh('rear_release_lever', makeRoundedBox(0.026, 0.18, 0.024, 0.006, 1, smooth), matHazard);
    rearLeverHandle.position.set(L.leafW * 0.14, 0.02, -(L.leafD * 0.5 + 0.038));
    rearLeverHandle.rotation.z = -0.32;
    doorROff.add(rearLeverHandle);

    if (hasPressureManifold) {
        const pipeY = L.wallH - L.corniceH - 0.11;
        const pipeFrontPts = [
            [-0.78, L.doorH - 0.12, L.wallD * 0.5 + 0.044],
            [-0.78, pipeY, L.wallD * 0.5 + 0.044],
            [0.78, pipeY, L.wallD * 0.5 + 0.044],
            [0.78, L.doorH - 0.12, L.wallD * 0.5 + 0.044]
        ];
        const pipeFront = markNamedPart(makeMesh('manifold_pipe_front', makeTaperedTube(pipeFrontPts, L.rPipe, 20, 8), matSteel));
        animGroup.add(pipeFront);

        const pipeBackPts = [
            [-0.74, L.doorH - 0.06, -(L.wallD * 0.5 + 0.044)],
            [-0.74, pipeY, -(L.wallD * 0.5 + 0.044)],
            [0.74, pipeY, -(L.wallD * 0.5 + 0.044)],
            [0.74, L.doorH - 0.06, -(L.wallD * 0.5 + 0.044)]
        ];
        const pipeBack = makeMesh('manifold_pipe_back', makeTaperedTube(pipeBackPts, L.rPipe * 0.92, 18, 8), matSteel);
        animGroup.add(pipeBack);

        const clampGeo = makeRoundedBox(0.056, 0.078, 0.072, 0.008, 1, smooth);
        for (const [ci, cx] of [[1, -0.52], [2, 0.0], [3, 0.52]]) {
            const cF = makeMesh(`manifold_clamp_f_${ci}`, clampGeo, matTrim);
            cF.position.set(cx, pipeY, L.wallD * 0.5 + 0.032);
            const cB = makeMesh(`manifold_clamp_b_${ci}`, clampGeo, matTrim);
            cB.position.set(cx, pipeY, -(L.wallD * 0.5 + 0.032));
            animGroup.add(cF, cB);
        }
        clampGeo.dispose();

        const gaugeGeo = makeLatheProfile([[0, -0.026], [L.rGauge, -0.026], [L.rGauge, 0.024], [L.rGauge * 0.88, 0.028], [0, 0.028]], 16);
        const gaugeHost = markNamedPart(makeMesh('pressure_gauge_housing', gaugeGeo, matSteel));
        gaugeHost.rotation.x = Math.PI * 0.5;
        gaugeHost.position.set(-0.78, L.doorH - 0.16, L.wallD * 0.5 + 0.038);
        animGroup.add(gaugeHost);
        gaugeGeo.dispose();

        mountSurfaceDecal('pressure_gauge_dial', gaugeHost, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.004
        });

        const valveGeo = makeLatheProfile([[0, 0], [0.088, 0], [0.092, 0.035], [0.068, 0.062], [0.076, 0.088], [0, 0.094]], 14);
        const topValve = makeMesh('manifold_relief_valve', valveGeo, matHazard);
        topValve.position.set(0.46, L.wallH + 0.022, 0);
        animGroup.add(topValve);
        valveGeo.dispose();
    }

    if (hasStatusConsole) {
        const consoleX = 0.77;
        const consoleY = 1.32;
        const consoleZ = L.wallD * 0.5 + 0.038;
        const consoleBody = markNamedPart(makeMesh('status_console_body', makeRecessedPanel(0.24, 0.36, 0.084, 0.026, 0.022, 0.008), matTrim));
        consoleBody.position.set(consoleX, consoleY, consoleZ);
        animGroup.add(consoleBody);

        const screenBacking = makeMesh('status_console_screen', makeRoundedBox(0.176, 0.176, 0.012, 0.003, 1, smooth), matSteel);
        screenBacking.position.set(consoleX, consoleY + 0.056, consoleZ + 0.024);
        animGroup.add(screenBacking);

        mountSurfaceDecal('status_console_ui', screenBacking, matConsoleDecal, [0.168, 0.168], {
            face: '+z', surfaceOffset: 0.004
        });

        const keypadGeo = makeRoundedBox(0.036, 0.024, 0.018, 0.004, 1, smooth);
        for (let ki = 0; ki < 3; ki++) {
            const key = makeMesh(`console_key_${ki + 1}`, keypadGeo, ki === 2 ? matGlow : matSteel, false);
            key.position.set(consoleX - 0.052 + ki * 0.052, consoleY - 0.092, consoleZ + 0.032);
            animGroup.add(key);
        }
        keypadGeo.dispose();

        const beacon = makeMesh('console_status_beacon', makeRoundedBox(0.072, 0.028, 0.038, 0.006, 1, smooth), matGlow, false);
        beacon.position.set(consoleX, consoleY + 0.194, consoleZ);
        animGroup.add(beacon);
    }

    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.016, 6);
    const rivetCoords = [
        [-0.91, L.wallH - 0.12, L.wallD * 0.5 + 0.032],
        [0.91, L.wallH - 0.12, L.wallD * 0.5 + 0.032],
        [-0.91, L.wallH - 0.12, -(L.wallD * 0.5 + 0.032)],
        [0.91, L.wallH - 0.12, -(L.wallD * 0.5 + 0.032)],
        [-0.91, 0.22, L.wallD * 0.5 + 0.020],
        [0.91, 0.22, L.wallD * 0.5 + 0.020]
    ];
    for (let ri = 0; ri < rivetCoords.length; ri++) {
        const rv = makeMesh(`bulkhead_rivet_${ri + 1}`, rivetGeo, matSteel);
        rv.rotation.x = Math.PI * 0.5;
        rv.position.set(rivetCoords[ri][0], rivetCoords[ri][1], rivetCoords[ri][2]);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-0.76, 1.48, L.wallD * 0.5 + 0.012], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierMeshesL, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshesR, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorLOff, { name: 'col_door_l', type: 'box', parentNode: doorLPivot, layer: 'mechanism' });
    addAutoCollider(doorROff, { name: 'col_door_r', type: 'box', parentNode: doorRPivot, layer: 'mechanism' });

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