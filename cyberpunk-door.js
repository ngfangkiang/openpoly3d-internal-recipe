// Asset: cyberpunk_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m locked cyberpunk airlock blast door with twin prismatic sliding leaves, recessed vestibule, and optional biometric terminal.

export const meta = {
    id: 'cyberpunk_door',
    name: 'Cyberpunk Airlock Blast Door',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall'],
    sceneTags: ['cyberpunk', 'door', 'airlock', 'scifi', 'modular', 'neon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neo_carbon', options: ['neo_carbon', 'corp_titanium', 'hazard_rust'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasSecurityTerminal: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Neo Carbon Airlock',
            values: { colorway: 'neo_carbon', accentColor: '', wallHeight: 3.0, hasSecurityTerminal: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Bulkhead',
            values: { colorway: 'neo_carbon', accentColor: '', wallHeight: 2.6, hasSecurityTerminal: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Corp Airlock Open',
            values: { colorway: 'corp_titanium', accentColor: '', wallHeight: 3.4, hasSecurityTerminal: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Neon Lockdown Night',
            values: { colorway: 'neo_carbon', accentColor: '#00E5FF', wallHeight: 3.2, hasSecurityTerminal: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Hazard Sector Breach',
            values: { colorway: 'hazard_rust', accentColor: '#FF9E2C', wallHeight: 3.0, hasSecurityTerminal: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['cyberpunk_corridor_wall', 'cyberpunk_security_terminal', 'cyberpunk_neon_archway', 'cyberpunk_cable_conduit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neo_carbon', 'corp_titanium', 'hazard_rust'], 'neo_carbon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasSecurityTerminal = options.hasSecurityTerminal !== undefined ? Boolean(options.hasSecurityTerminal) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasSecurityTerminal, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        neo_carbon: { wall: '#3A414C', trim: '#262B33', steel: '#6C7888', hazard: '#D99B26', neon: '#00E5FF', glass: '#5FA8C4' },
        corp_titanium: { wall: '#C6CDD6', trim: '#535C69', steel: '#8E9BAA', hazard: '#2F6FD6', neon: '#00E5FF', glass: '#8FD3F4' },
        hazard_rust: { wall: '#4B4540', trim: '#2E2B28', steel: '#70685F', hazard: '#E07A22', neon: '#FF9E2C', glass: '#7FA3A8' }
    };
    const pal = PALETTES[colorway] || PALETTES.neo_carbon;
    const neonHex = resolveHex(accentColor, pal.neon);

    const doorW = 1.12;
    const doorH = 2.04;
    const corniceH = 0.24;
    const sidePierW = (2.0 - doorW) * 0.5;
    const leafW = doorW * 0.5 - 0.01;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH,
        doorW,
        doorH,
        sidePierW,
        headerH: wallHeight - corniceH - doorH,
        leafW,
        leafH: doorH - 0.05,
        leafD: 0.072,
        maxSlide: 0.36
    });

    const matWall = makeMat('mat_cyber_wall', 'primary_surface', {
        color: pal.wall,
        roughness: 0.84,
        metalness: 0.06,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_cyber_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.48,
        metalness: 0.24,
        microTexture: true,
        microKind: 'carbon_weave',
        aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_cyber_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal',
        aoYRange: [0, L.wallH]
    });
    const matHazard = makeMat('mat_cyber_hazard', 'cloth_accent', {
        color: pal.hazard,
        roughness: 0.56,
        metalness: 0.08,
        microTexture: true,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_cyber_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.62,
        depthWrite: false
    });
    const matNeon = makeMat('mat_cyber_neon', 'emissive_core', {
        color: neonHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: neonHex,
        emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: neonHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: neonHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSectorDecal = makeCanvasDecal('mat_cyber_sector_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#181C22';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#D99B26';
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#D99B26';
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(20 + i * 22, h - 18);
            ctx.lineTo(34 + i * 22, h - 18);
            ctx.lineTo(44 + i * 22, h - 42);
            ctx.lineTo(30 + i * 22, h - 42);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#E6EDF3';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-09 // AIRLOCK', 24, h * 0.40, w - 48);
        ctx.fillStyle = neonHex;
        ctx.font = 'bold 24px monospace';
        ctx.fillText('PRESSURIZED ACCESS', 176, h - 30, w - 196);
    }, {
        width: 512,
        height: 160,
        roughness: 0.44,
        metalness: 0.10,
        dayEmissive: neonHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: neonHex,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    const matKeypadDecal = makeCanvasDecal('mat_cyber_keypad_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0D141C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = neonHex;
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BIO-LOCK', w * 0.5, 42, w - 32);
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 3; c++) {
                ctx.fillStyle = (r === 1 && c === 1) ? neonHex : '#263547';
                ctx.fillRect(42 + c * 62, 82 + r * 48, 46, 34);
            }
        }
    }, {
        width: 256,
        height: 256,
        transparent: false,
        roughness: 0.18,
        metalness: 0.08,
        dayEmissive: neonHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: neonHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neo_carbon;
        const nHex = rHex(applied.accentColor, p.neon);
        if (matByName.mat_cyber_wall) matByName.mat_cyber_wall.color.set(p.wall);
        if (matByName.mat_cyber_trim) matByName.mat_cyber_trim.color.set(p.trim);
        if (matByName.mat_cyber_steel) matByName.mat_cyber_steel.color.set(p.steel);
        if (matByName.mat_cyber_hazard) matByName.mat_cyber_hazard.color.set(p.hazard);
        if (matByName.mat_cyber_glass) matByName.mat_cyber_glass.color.set(p.glass);
        if (matByName.mat_cyber_neon) {
            matByName.mat_cyber_neon.color.set(nHex);
            setDayEmissive(matByName.mat_cyber_neon, nHex, 0.42);
            setNightEmissive(matByName.mat_cyber_neon, nHex, 1.65);
        }
    });

    const pierGeo = makeRoundedBox(L.sidePierW, L.wallH - L.corniceH, L.wallD, 0.010, { segments: 1, smoothness: 2.4, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.024, L.dadoH, L.wallD + 0.036, 0.012, 1, 2.4);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.doorH + 0.10, L.wallD + 0.056, 0.014, 2, 2.3));
    const jambGlowGeo = makeRoundedBox(0.018, L.doorH - 0.34, 0.018, 0.004, 1, 2.4);
    const rearRibGeo = makeRoundedBox(0.07, L.wallH - L.corniceH - L.dadoH - 0.16, 0.044, 0.008, 1, 2.4);

    const pierMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
        pier.position.set(pierX, (L.wallH - L.corniceH) * 0.5, 0);
        animGroup.add(pier);
        pierMeshes.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX - sgn * 0.008, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = markNamedPart(makeMesh(`door_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(sgn * (L.doorW * 0.5 + 0.055), (L.doorH + 0.10) * 0.5, 0);
        animGroup.add(pilaster);

        const bumper = makeMesh(`hazard_bumper_${tag}`, makeRoundedBox(0.075, 0.24, 0.032, 0.008, 1, 2.3), matHazard);
        bumper.position.set(sgn * (L.doorW * 0.5 + 0.055), 0.26, L.wallD * 0.5 + 0.034);
        animGroup.add(bumper);

        const jambGlow = makeMesh(`jamb_neon_strip_${tag}`, jambGlowGeo, matNeon, false);
        jambGlow.position.set(sgn * (L.doorW * 0.5 + 0.055), L.doorH * 0.5 + 0.04, L.wallD * 0.5 + 0.034);
        animGroup.add(jambGlow);

        const rearRib = makeMesh(`rear_stiffener_${tag}`, rearRibGeo, matSteel);
        rearRib.position.set(sgn * 0.80, L.dadoH + (L.wallH - L.corniceH - L.dadoH) * 0.5, -L.wallD * 0.5 - 0.016);
        animGroup.add(rearRib);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    jambGlowGeo.dispose();
    rearRibGeo.dispose();

    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, L.headerH, L.wallD, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matWall
    ));
    headerMesh.position.set(0, L.doorH + L.headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const headerPlate = markNamedPart(makeMesh(
        'header_armor_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.08, Math.min(L.headerH - 0.08, 0.42), 0.036, 0.010, 1, 2.4)),
        matTrim
    ));
    headerPlate.position.set(0, L.doorH + L.headerH * 0.5, L.wallD * 0.5 + 0.014);
    animGroup.add(headerPlate);

    const headerBackPlate = makeMesh(
        'header_back_plate',
        makeRoundedBox(L.doorW - 0.12, Math.min(L.headerH - 0.10, 0.36), 0.032, 0.008, 1, 2.4),
        matTrim
    );
    headerBackPlate.position.set(0, L.doorH + L.headerH * 0.5, -L.wallD * 0.5 - 0.012);
    animGroup.add(headerBackPlate);

    mountSurfaceDecal('decal_sector_front', headerPlate, matSectorDecal, [0.76, 0.24], {
        face: '+z',
        surfaceOffset: 0.0045
    });
    mountSurfaceDecal('decal_sector_back', headerBackPlate, matSectorDecal, [0.68, 0.21], {
        face: '-z',
        surfaceOffset: 0.0045
    });

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.064, 0.014, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const statusBar = makeMesh('header_status_neon', makeRoundedBox(0.68, 0.028, 0.024, 0.006, 1, 2.4), matNeon, false);
    statusBar.position.set(0, L.doorH + 0.055, L.wallD * 0.5 + 0.036);
    animGroup.add(statusBar);

    const topLouverGeo = makeRoundedBox(0.42, 0.026, 0.18, 0.006, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const louver = makeMesh(`cornice_vent_${sgn > 0 ? 'l' : 'r'}`, topLouverGeo, matSteel);
        louver.position.set(sgn * 0.56, L.wallH + 0.008, 0);
        animGroup.add(louver);
    }
    topLouverGeo.dispose();

    const cableTray = makeMesh('cornice_cable_tray', makeRoundedBox(1.76, 0.022, 0.075, 0.006, 1, 2.4), matHazard);
    cableTray.position.set(0, L.wallH + 0.006, -0.11);
    animGroup.add(cableTray);

    const vestibule = markNamedPart(makeMesh(
        'airlock_vestibule',
        makeRecessedPanel(L.doorW - 0.016, L.doorH, 0.26, 0.055, 0.22, 0.010),
        matTrim
    ));
    vestibule.position.set(0, L.doorH * 0.5, -0.02);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const thresholdSill = markNamedPart(makeMesh(
        'airlock_threshold_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.04, 0.036, L.wallD + 0.08, 0.008, 1, 2.4)),
        matSteel
    ));
    thresholdSill.position.set(0, 0.018, 0);
    animGroup.add(thresholdSill);

    const trackRailTop = makeMesh('door_track_rail_top', makeRoundedBox(L.doorW + 0.24, 0.048, 0.092, 0.008, 1, 2.4), matSteel);
    trackRailTop.position.set(0, L.doorH - 0.024, 0.04);
    animGroup.add(trackRailTop);

    const doorOffNodes = [];
    const chevronPts = [[-0.045, 0.16], [0.035, 0.08], [0.035, -0.08], [-0.045, -0.16]];
    const chevronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevronPts, L.leafD + 0.024, 0.008, { axis: 'z', cornerRadius: 0.008 }));
    const pistonBoltGeo = makeRoundedBox(0.14, 0.046, L.leafD + 0.028, 0.008, 1, 2.3);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pivotX = sgn * (L.leafW * 0.5 + 0.006);
        const slideLimits = sgn > 0 ? [0, L.maxSlide] : [-L.maxSlide, 0];
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [pivotX, 0, 0.025], {
            role: 'door_slide',
            kind: 'prismatic_slide',
            axes: ['x'],
            slideAxis: [sgn, 0, 0],
            limitsMeters: { x: slideLimits },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_slide_offset`, {
            rot: [0, 0, 0],
            pos: [sgn * openAmount * L.maxSlide, 0, 0]
        });
        doorOffNodes.push({ tag, node: doorOff });

        const leafMesh = markNamedPart(makeMesh(
            `blast_door_leaf_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.leafW, L.leafH, L.leafD, 0.012, 2, 2.3)),
            matSteel
        ));
        leafMesh.position.set(0, L.leafH * 0.5 + 0.034, 0);
        doorOff.add(leafMesh);

        const armorRib = makeMesh(
            `door_armor_plate_${tag}`,
            makeRoundedBox(L.leafW - 0.10, 0.62, L.leafD + 0.022, 0.010, 1, 2.3),
            matTrim
        );
        armorRib.position.set(sgn * 0.015, 0.52, 0);
        doorOff.add(armorRib);

        const viewportFrame = makeMesh(
            `door_viewport_frame_${tag}`,
            makeRecessedPanel(0.24, 0.34, L.leafD + 0.026, 0.036, 0.022, 0.008),
            matTrim
        );
        viewportFrame.position.set(-sgn * 0.03, 1.46, 0);
        doorOff.add(viewportFrame);

        const viewportGlass = makeMesh(
            `door_viewport_glass_${tag}`,
            makeRoundedBox(0.17, 0.27, 0.014, 0.004, 1, 2.2),
            matGlass,
            false
        );
        viewportGlass.position.set(-sgn * 0.03, 1.46, 0.028);
        doorOff.add(viewportGlass);

        const lockTooth = makeMesh(`door_lock_chevron_${tag}`, chevronGeo, matHazard);
        lockTooth.position.set(-sgn * (L.leafW * 0.5 - 0.02), 1.02, 0);
        if (sgn < 0) lockTooth.rotation.y = Math.PI;
        doorOff.add(lockTooth);

        const seamLight = makeMesh(`door_seam_neon_${tag}`, makeRoundedBox(0.014, 0.44, L.leafD + 0.026, 0.004, 1, 2.4), matNeon, false);
        seamLight.position.set(-sgn * (L.leafW * 0.5 - 0.026), 1.02, 0);
        doorOff.add(seamLight);

        for (const [bi, by] of [[1, 0.24], [2, 1.82]]) {
            const bolt = makeMesh(`door_lock_bolt_${tag}_${bi}`, pistonBoltGeo, matTrim);
            bolt.position.set(sgn * 0.11, by, 0);
            doorOff.add(bolt);
        }
    }
    chevronGeo.dispose();
    pistonBoltGeo.dispose();

    const rearConduit = makeMesh(
        'rear_power_conduit',
        makeTaperedTube([[0.72, 0.42, -L.wallD * 0.5 - 0.025], [0.72, 1.45, -L.wallD * 0.5 - 0.025], [0.52, 1.72, -L.wallD * 0.5 - 0.025]], 0.022, 14, 8),
        matHazard
    );
    animGroup.add(rearConduit);

    const rearOverrideBox = markNamedPart(makeMesh(
        'rear_override_box',
        makeRoundedBox(0.20, 0.26, 0.072, 0.010, 1, 2.4),
        matTrim
    ));
    rearOverrideBox.position.set(-0.74, 1.24, -L.wallD * 0.5 - 0.032);
    animGroup.add(rearOverrideBox);

    const overrideRing = makeMesh('rear_override_wheel', new THREE.TorusGeometry(0.056, 0.012, 6, 12), matHazard);
    overrideRing.position.set(-0.74, 1.24, -L.wallD * 0.5 - 0.076);
    animGroup.add(overrideRing);

    if (hasSecurityTerminal) {
        const termHousing = markNamedPart(makeMesh(
            'security_terminal_body',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.34, 0.095, 0.012, 2, 2.3)),
            matTrim
        ));
        termHousing.position.set(-0.76, 1.28, L.wallD * 0.5 + 0.042);
        animGroup.add(termHousing);

        const termBezel = makeMesh(
            'security_terminal_screen_frame',
            makeRoundedBox(0.16, 0.18, 0.022, 0.006, 1, 2.4),
            matSteel
        );
        termBezel.position.set(-0.76, 1.32, L.wallD * 0.5 + 0.088);
        animGroup.add(termBezel);

        mountSurfaceDecal('decal_terminal_ui', termBezel, matKeypadDecal, [0.14, 0.16], {
            face: '+z',
            surfaceOffset: 0.0045
        });

        const termConduit = makeMesh(
            'security_terminal_conduit',
            makeTaperedTube([[-0.76, 1.12, L.wallD * 0.5 + 0.036], [-0.76, 0.64, L.wallD * 0.5 + 0.036], [-0.76, 0.44, L.wallD * 0.5 + 0.012]], 0.018, 12, 8),
            matSteel
        );
        animGroup.add(termConduit);

        const sensorPod = markNamedPart(makeMesh(
            'overhead_sensor_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.11, 0.14, 0.012, 2, 2.3)),
            matTrim
        ));
        sensorPod.position.set(0.72, L.doorH + 0.24, L.wallD * 0.5 + 0.062);
        animGroup.add(sensorPod);

        const sensorLens = makeMesh('overhead_sensor_lens', makeRoundedBox(0.075, 0.036, 0.026, 0.006, 1, 2.4), matNeon, false);
        sensorLens.position.set(0.72, L.doorH + 0.24, L.wallD * 0.5 + 0.132);
        animGroup.add(sensorLens);
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.doorH + 0.34, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierMeshes[0], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes[1], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_header_top', type: 'box', parentNode: animGroup, layer: 'architecture' });
    for (const d of doorOffNodes) {
        addAutoCollider(d.node, { name: `col_door_${d.tag}`, type: 'box', parentNode: d.node, layer: 'architecture' });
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