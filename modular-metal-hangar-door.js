// Asset: modular_metal_hangar_door | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: hinge_mechanism | Grid: 2.000m locked, bi-parting sliding blast doors
// Features: 3-tier industrial bulkhead, recessed vestibule, trolley gantry track, hazard decals, night beacons

export const meta = {
    id: 'modular_metal_hangar_door',
    name: 'Modular Metal Hangar Door',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall'],
    sceneTags: ['hangar', 'door', 'metal', 'modular', 'industrial', 'warehouse', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'steel_hazard', options: ['steel_hazard', 'orbital_slate', 'military_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'gantry_beam', options: ['gantry_beam', 'duct_header', 'flush_bulkhead'] },
        hasSecurityConsole: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Industrial Hazard Bay',
            values: { colorway: 'steel_hazard', accentColor: '', wallHeight: 3.0, topTrimStyle: 'gantry_beam', hasSecurityConsole: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Flush Bulkhead',
            values: { colorway: 'steel_hazard', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flush_bulkhead', hasSecurityConsole: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Orbital Gate',
            values: { colorway: 'orbital_slate', accentColor: '', wallHeight: 3.4, topTrimStyle: 'gantry_beam', hasSecurityConsole: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Night Shift Active Bay',
            values: { colorway: 'steel_hazard', accentColor: '#00E5FF', wallHeight: 3.0, topTrimStyle: 'duct_header', hasSecurityConsole: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Olive Tactical Duct Bay',
            values: { colorway: 'military_olive', accentColor: '#FF9E2C', wallHeight: 3.2, topTrimStyle: 'duct_header', hasSecurityConsole: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['modular_metal_hangar_wall', 'industrial_cargo_pallet_rack', 'heavy_warehouse_forklift', 'modular_catwalk_platform'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['steel_hazard', 'orbital_slate', 'military_olive'], 'steel_hazard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['gantry_beam', 'duct_header', 'flush_bulkhead'], 'gantry_beam');
    const hasSecurityConsole = options.hasSecurityConsole !== undefined ? Boolean(options.hasSecurityConsole) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasSecurityConsole, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        steel_hazard: { wall: '#5D6673', door: '#7A8594', trim: '#383E47', metal: '#B4C0CC', hazard: '#E5A926', glow: '#FF9E2C' },
        orbital_slate: { wall: '#4A5568', door: '#8F9EAD', trim: '#2D3440', metal: '#C4D0DC', hazard: '#3B82C4', glow: '#00E5FF' },
        military_olive: { wall: '#545E4B', door: '#6D7862', trim: '#353B31', metal: '#9AA49C', hazard: '#D98E2B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.steel_hazard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.36,
        corniceH: 0.22,
        doorW: 1.12,
        doorH: 2.04,
        sidePierW: 0.44,
        leafW: 0.554,
        leafH: 2.00,
        leafThick: 0.064,
        trackZ: 0.226,
        maxSlide: 0.255,
        rRoller: 0.032,
        rBeacon: 0.048,
        rConduit: 0.016
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.5);

    const matWall = makeMat('mat_hangar_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.64, metalness: 0.26, hdrMetalness: 0.54,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matDoor = makeMat('mat_hangar_door', 'primary_surface', {
        color: pal.door, roughness: 0.54, metalness: 0.34, hdrMetalness: 0.66,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_hangar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.08,
        microTexture: true, microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matMetal = makeMat('mat_hangar_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matHazard = makeMat('mat_hangar_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.48, metalness: 0.10
    });
    const matGlass = makeMat('mat_hangar_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.15,
        transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_hangar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalHazardL = makeCanvasDecal('decal_hangar_bay_l', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252A32';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#E5A926';
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.save();
        ctx.beginPath();
        ctx.rect(16, h - 62, w - 32, 44);
        ctx.clip();
        ctx.fillStyle = '#E5A926';
        ctx.fillRect(16, h - 62, w - 32, 44);
        ctx.fillStyle = '#1E2229';
        for (let sx = -40; sx < w + 40; sx += 38) {
            ctx.beginPath();
            ctx.moveTo(sx, h - 18);
            ctx.lineTo(sx + 18, h - 18);
            ctx.lineTo(sx + 38, h - 62);
            ctx.lineTo(sx + 20, h - 62);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
        ctx.fillStyle = '#EEF3F8';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BAY 04', w * 0.5, 92, w - 48);
        ctx.fillStyle = '#E5A926';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('BLAST DOOR', w * 0.5, 134, w - 48);
    }, { width: 256, height: 224, roughness: 0.48, metalness: 0.08 });

    const decalHazardR = makeCanvasDecal('decal_hangar_bay_r', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252A32';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#E5A926';
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.save();
        ctx.beginPath();
        ctx.rect(16, h - 62, w - 32, 44);
        ctx.clip();
        ctx.fillStyle = '#E5A926';
        ctx.fillRect(16, h - 62, w - 32, 44);
        ctx.fillStyle = '#1E2229';
        for (let sx = -40; sx < w + 40; sx += 38) {
            ctx.beginPath();
            ctx.moveTo(sx, h - 18);
            ctx.lineTo(sx + 18, h - 18);
            ctx.lineTo(sx + 38, h - 62);
            ctx.lineTo(sx + 20, h - 62);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
        ctx.fillStyle = '#EEF3F8';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CAUTION', w * 0.5, 86, w - 48);
        ctx.fillStyle = '#E5A926';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('KEEP CLEAR', w * 0.5, 132, w - 48);
    }, { width: 256, height: 224, roughness: 0.48, metalness: 0.08 });

    const decalRearStencil = makeCanvasDecal('decal_hangar_rear', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2A3038';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = '#B4C0CC';
        ctx.lineWidth = 5;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#EEF3F8';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SECTOR 4A', w * 0.5, 62, w - 36);
        ctx.fillStyle = '#E5A926';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('PRESSURE LOCK', w * 0.5, 102, w - 36);
    }, { width: 256, height: 128, roughness: 0.52, metalness: 0.06 });

    const decalConsoleUI = makeCanvasDecal('decal_console_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D1B24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('LOCKED', w * 0.5, 58, w - 32);
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 3; c++) {
                ctx.fillStyle = (r === 1 && c === 1) ? glowHex : '#2E4C5E';
                ctx.fillRect(36 + c * 62, 84 + r * 48, 48, 34);
            }
        }
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.2 : 0.3,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.3,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.2, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.steel_hazard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hangar_wall) matByName.mat_hangar_wall.color.set(p.wall);
        if (matByName.mat_hangar_door) matByName.mat_hangar_door.color.set(p.door);
        if (matByName.mat_hangar_trim) matByName.mat_hangar_trim.color.set(p.trim);
        if (matByName.mat_hangar_metal) matByName.mat_hangar_metal.color.set(p.metal);
        if (matByName.mat_hangar_hazard) matByName.mat_hangar_hazard.color.set(p.hazard);
        if (matByName.mat_hangar_glow) {
            matByName.mat_hangar_glow.color.set(g);
            setDayEmissive(matByName.mat_hangar_glow, g, 0.28);
            setNightEmissive(matByName.mat_hangar_glow, g, 1.65);
        }
        if (matByName.decal_console_screen) {
            setDayEmissive(matByName.decal_console_screen, g, 0.3);
            setNightEmissive(matByName.decal_console_screen, g, 1.2);
        }
    });

    // ---- 1. Primary Structural 2.000m Bulkhead Frame (Flush flatAxes: ['x'] at x = +-1.000) ----
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.012, L.dadoH, 0.020, 0.008, 1, smooth);
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.doorH + 0.06, L.wallD + 0.024, 0.010, 1, smooth));
    const rearStiffGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086, pierH - 0.16, 0.044, 0.008, 1, smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);

        const dadoFront = makeMesh(`wall_dado_front_${tag}`, dadoGeo, matTrim);
        dadoFront.position.set(pierX, L.dadoH * 0.5, L.wallD * 0.5 + 0.004);
        animGroup.add(dadoFront);

        const dadoBack = makeMesh(`wall_dado_back_${tag}`, dadoGeo, matTrim);
        dadoBack.position.set(pierX, L.dadoH * 0.5, -L.wallD * 0.5 - 0.004);
        animGroup.add(dadoBack);

        const jamb = makeMesh(`door_jamb_${tag}`, jambGeo, matTrim);
        jamb.position.set(sgn * (L.doorW * 0.5 + 0.044), (L.doorH + 0.06) * 0.5, 0);
        animGroup.add(jamb);

        const rearStiff = makeMesh(`rear_stiffener_${tag}`, rearStiffGeo, matTrim);
        rearStiff.position.set(pierX, pierH * 0.5 + 0.04, -L.wallD * 0.5 - 0.018);
        animGroup.add(rearStiff);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    jambGeo.dispose();
    rearStiffGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.doorH;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matWall
    ));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    mountSurfaceDecal('rear_header_stencil', headerMesh, decalRearStencil, [0.56, 0.28], {
        face: '-z', surfaceOffset: 0.005, offsetUV: [0, 0]
    });

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Top-down detail: bolted inspection hatch & lifting lugs strictly inside |x| <= 0.96
    const topHatch = makeMesh('top_inspection_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.036, 0.24, 0.008, 1, smooth)), matMetal);
    topHatch.position.set(0, L.wallH + 0.010, 0);
    animGroup.add(topHatch);

    const lugPts = [[-0.045, 0], [0.045, 0], [0.032, 0.062], [-0.032, 0.062]];
    const lugGeo = makeBeveledExtrude(lugPts, 0.026, 0.004, { axis: 'z', cornerRadius: 0.006 });
    for (const [li, lx] of [[-0.78, -0.78], [0.78, 0.78]].entries()) {
        const lug = makeMesh(`top_lifting_lug_${li + 1}`, lugGeo, matMetal);
        lug.position.set(lx[0], L.wallH - 0.008, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // Rear horizontal cable tray conduit for Back 3/4 polish
    const rearTray = makeMesh('rear_cable_tray', makeRoundedBox(1.88, 0.064, 0.056, 0.008, 1, smooth), matMetal);
    rearTray.position.set(0, L.doorH + 0.08, -L.wallD * 0.5 - 0.022);
    animGroup.add(rearTray);

    // ---- 2. Recessed Doorway Vestibule & Floor Guide Rail (Zero BLIND_SEALED_DOOR) ----
    const vestibule = markNamedPart(makeMesh(
        'hangar_vestibule',
        makeRecessedPanel(L.doorW - 0.016, L.doorH, 0.24, 0.055, 0.20, 0.010),
        matTrim
    ));
    vestibule.position.set(0, L.doorH * 0.5, -0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const thresholdRamp = makeMesh('door_threshold_ramp', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.04, 0.028, L.wallD + 0.14, 0.008, 1, smooth)), matMetal);
    thresholdRamp.position.set(0, 0.014, 0.03);
    animGroup.add(thresholdRamp);

    const floorTrack = makeMesh('door_floor_track', makeRoundedBox(1.92, 0.022, 0.052, 0.005, 1, smooth), matTrim);
    floorTrack.position.set(0, 0.011, L.trackZ);
    animGroup.add(floorTrack);

    // ---- 3. Overhead Track Rail & Structure-Knob Top Trim Variants ----
    const trackY = L.doorH + 0.09;
    const overheadTrack = markNamedPart(makeMesh(
        'overhead_slide_track',
        bakeConvexEdgeHighlight(makeRoundedBox(1.94, 0.072, 0.088, 0.008, 1, smooth)),
        matMetal
    ));
    overheadTrack.position.set(0, trackY, L.trackZ);
    animGroup.add(overheadTrack);

    const stopGeo = makeRoundedBox(0.038, 0.102, 0.106, 0.006, 1, smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const endStop = makeMesh(`track_end_stop_${tag}`, stopGeo, matHazard);
        endStop.position.set(sgn * 0.96, trackY, L.trackZ);
        animGroup.add(endStop);
    }
    stopGeo.dispose();

    // Header recessed LED status strip (localized night emissive)
    const ledHousing = makeMesh('header_led_housing', makeRoundedBox(0.74, 0.056, 0.046, 0.008, 1, smooth), matTrim);
    ledHousing.position.set(0, L.doorH + 0.24, L.wallD * 0.5 + 0.018);
    animGroup.add(ledHousing);

    const ledStrip = makeMesh('header_led_strip', makeRoundedBox(0.64, 0.026, 0.022, 0.006, 1, smooth), matGlow, false);
    ledStrip.position.set(0, L.doorH + 0.24, L.wallD * 0.5 + 0.036);
    animGroup.add(ledStrip);

    if (topTrimStyle === 'gantry_beam') {
        const gantryY = L.wallH - L.corniceH - 0.14;
        const gantryBeam = markNamedPart(makeMesh(
            'gantry_drive_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(1.90, 0.11, 0.14, 0.010, 1, smooth)),
            matHazard
        ));
        gantryBeam.position.set(0, gantryY, L.wallD * 0.5 + 0.058);
        animGroup.add(gantryBeam);

        const motorHousing = makeMesh('gantry_motor_unit', bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.17, 0.18, 0.014, 2, smooth)), matTrim);
        motorHousing.position.set(0, gantryY + 0.02, L.wallD * 0.5 + 0.072);
        animGroup.add(motorHousing);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `gantry_brace_${tag}`,
                [sgn * 0.68, gantryY - 0.02, L.wallD * 0.5 + 0.08],
                [sgn * 0.84, trackY + 0.02, L.trackZ],
                0.018, matMetal, { embed: 0.012, radialSeg: 8, parent: animGroup }
            );
        }
    } else if (topTrimStyle === 'duct_header') {
        const ductY = L.wallH - L.corniceH - 0.16;
        const ductBox = markNamedPart(makeMesh(
            'hvac_duct_module',
            makeRecessedPanel(1.36, 0.22, 0.14, 0.036, 0.06, 0.010),
            matMetal
        ));
        ductBox.position.set(0, ductY, L.wallD * 0.5 + 0.055);
        animGroup.add(ductBox);

        const louverGeo = makeRoundedBox(1.24, 0.018, 0.036, 0.004, 1, smooth);
        for (let i = 0; i < 3; i++) {
            const louver = makeMesh(`hvac_louver_${i + 1}`, louverGeo, matTrim);
            louver.position.set(0, ductY - 0.05 + i * 0.05, L.wallD * 0.5 + 0.095);
            louver.rotation.x = 0.28;
            animGroup.add(louver);
        }
        louverGeo.dispose();
    } else {
        const plateGeo = makeRoundedBox(0.84, 0.16, 0.026, 0.008, 1, smooth);
        const armorPlate = markNamedPart(makeMesh('bulkhead_armor_plate', plateGeo, matMetal));
        armorPlate.position.set(0, L.wallH - L.corniceH - 0.14, L.wallD * 0.5 + 0.008);
        animGroup.add(armorPlate);
    }

    // ---- 4. Bi-Parting Sliding Metal Hangar Doors (door_l_pivot & door_r_pivot, prismatic_slide) ----
    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW, L.leafH, L.leafThick, 0.012, 2, smooth));
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.044, 0.064, L.leafThick + 0.024, 0.008, 1, smooth));
    const seamGeo = makeRoundedBox(0.032, L.leafH - 0.08, L.leafThick + 0.018, 0.006, 1, smooth);
    const handleGeo = makeRoundedBox(0.028, 0.24, 0.042, 0.008, 1, smooth);
    const trolleyGeo = makeRoundedBox(0.076, 0.11, 0.056, 0.008, 1, smooth);
    const wheelGeo = new THREE.CylinderGeometry(L.rRoller, L.rRoller, 0.068, 12);
    wheelGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pivotName = `door_${tag}_pivot`;
        const slideLimits = sgn > 0 ? { x: [0, L.maxSlide] } : { x: [-L.maxSlide, 0] };
        const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * 0.003, 0, L.trackZ], {
            role: 'door_slide',
            kind: 'prismatic_slide',
            order: 'XYZ',
            axes: ['x'],
            slideAxis: [sgn, 0, 0],
            limitsMeters: slideLimits,
            defaultOpenRatio: openAmount
        }));

        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, {
            rot: [0, 0, 0],
            pos: [sgn * openAmount * L.maxSlide, 0, 0]
        });

        const cx = sgn * (L.leafW * 0.5);
        const leaf = markNamedPart(makeMesh(`hangar_door_leaf_${tag}`, leafGeo, matDoor));
        leaf.position.set(cx, L.leafH * 0.5 + 0.024, 0);
        doorOff.add(leaf);

        mountSurfaceDecal(
            `door_hazard_decal_${tag}`,
            leaf,
            sgn > 0 ? decalHazardL : decalHazardR,
            [0.36, 0.31],
            { face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.12] }
        );

        const ribYs = [0.24, 0.78, 1.78];
        for (let ri = 0; ri < ribYs.length; ri++) {
            const rib = makeMesh(`door_rib_${tag}_${ri + 1}`, ribGeo, matTrim);
            rib.position.set(cx, ribYs[ri], 0);
            doorOff.add(rib);
        }

        const seamStrip = makeMesh(`door_interlock_${tag}`, seamGeo, matHazard);
        seamStrip.position.set(sgn * 0.022, L.leafH * 0.5 + 0.024, 0);
        doorOff.add(seamStrip);

        const handle = makeMesh(`door_handle_${tag}`, handleGeo, matMetal);
        handle.position.set(sgn * 0.092, 1.04, L.leafThick * 0.5 + 0.016);
        doorOff.add(handle);

        for (const [ti, frac] of [0.24, 0.78].entries()) {
            const tx = sgn * (L.leafW * frac);
            const trolley = makeMesh(`door_trolley_${tag}_${ti + 1}`, trolleyGeo, matMetal);
            trolley.position.set(tx, L.leafH + 0.056, 0);
            doorOff.add(trolley);

            const roller = makeMesh(`door_roller_${tag}_${ti + 1}`, wheelGeo, matTrim);
            roller.position.set(tx, trackY, 0);
            doorOff.add(roller);
        }
    }
    leafGeo.dispose();
    ribGeo.dispose();
    seamGeo.dispose();
    handleGeo.dispose();
    trolleyGeo.dispose();
    wheelGeo.dispose();

    // ---- 5. Side-Pier Security Console & Status Beacon (Clear of 100% Open Door Envelope |x| >= 0.83) ----
    if (hasSecurityConsole) {
        const consoleX = 0.895;
        const consoleZ = L.wallD * 0.5 + 0.036;
        const consoleBox = markNamedPart(makeMesh(
            'security_console_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.135, 0.26, 0.072, 0.012, 2, smooth)),
            matTrim
        ));
        consoleBox.position.set(consoleX, 1.24, consoleZ);
        animGroup.add(consoleBox);

        mountSurfaceDecal('security_console_ui', consoleBox, decalConsoleUI, [0.102, 0.175], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.01]
        });

        const conduitH = L.doorH - 1.36;
        const conduitGeo = new THREE.CylinderGeometry(L.rConduit, L.rConduit, conduitH, 8);
        const conduit = makeMesh('security_conduit_pipe', conduitGeo, matMetal);
        conduit.position.set(consoleX, 1.36 + conduitH * 0.5, L.wallD * 0.5 + 0.020);
        animGroup.add(conduit);
        conduitGeo.dispose();

        // Overhead beacon assembly on +X pier above track
        const beaconY = L.doorH + 0.25;
        const beaconBase = makeMesh('beacon_mount_base', makeRoundedBox(0.11, 0.055, 0.11, 0.008, 1, smooth), matTrim);
        beaconBase.position.set(consoleX, beaconY, L.wallD * 0.5 + 0.048);
        animGroup.add(beaconBase);

        const coreGeo = new THREE.CylinderGeometry(L.rBeacon * 0.62, L.rBeacon * 0.62, 0.068, 10);
        const beaconCore = makeMesh('beacon_emissive_core', coreGeo, matGlow, false);
        beaconCore.position.set(consoleX, beaconY + 0.058, L.wallD * 0.5 + 0.048);
        animGroup.add(beaconCore);
        coreGeo.dispose();

        const domeGeo = new THREE.CylinderGeometry(L.rBeacon * 0.88, L.rBeacon, 0.084, 12);
        const beaconDome = makeMesh('beacon_glass_dome', domeGeo, matGlass, false);
        beaconDome.position.set(consoleX, beaconY + 0.064, L.wallD * 0.5 + 0.048);
        animGroup.add(beaconDome);
        domeGeo.dispose();

        // Opposite -X pier manual override emergency lever box
        const overrideBox = makeMesh('manual_override_box', makeRoundedBox(0.125, 0.22, 0.062, 0.010, 1, smooth), matHazard);
        overrideBox.position.set(-consoleX, 1.22, L.wallD * 0.5 + 0.028);
        animGroup.add(overrideBox);

        const leverArm = makeMesh('manual_override_lever', makeRoundedBox(0.026, 0.14, 0.026, 0.006, 1, smooth), matMetal);
        leverArm.position.set(-consoleX, 1.24, L.wallD * 0.5 + 0.064);
        leverArm.rotation.z = -0.35;
        animGroup.add(leverArm);
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, 0.03, -0.02], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_hangar_door_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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