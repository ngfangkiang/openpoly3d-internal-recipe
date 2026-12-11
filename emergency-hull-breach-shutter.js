// Asset: emergency_hull_breach_shutter | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m Modular Sci-Fi Bulkhead Emergency Hull Breach Shutter with Dual Prismatic Blast Leaves & Manual Override Lever
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot [prismatic_slide], lever_pivot [rigid_pivot]) | Grid: 2.0m Locked

export const meta = {
    id: 'emergency_hull_breach_shutter',
    name: 'Emergency Hull Breach Shutter',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'hazard_signifier'],
    sceneTags: ['scifi', 'bulkhead', 'shutter', 'hull_breach', 'emergency', 'industrial', 'modular', 'door'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'orbital_slate', 'crimson_lockdown'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasWarningBeacon: { type: 'boolean', group: 'structure', default: true },
        hasReinforcedRibs: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Sealed Hazard Bulkhead',
            values: { colorway: 'hazard_amber', accentColor: '', wallHeight: 3.0, hasWarningBeacon: true, hasReinforcedRibs: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Corridor Seal',
            values: { colorway: 'orbital_slate', accentColor: '', wallHeight: 2.6, hasWarningBeacon: false, hasReinforcedRibs: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Orbital Gate',
            values: { colorway: 'orbital_slate', accentColor: '', wallHeight: 3.4, hasWarningBeacon: true, hasReinforcedRibs: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Red Alert Breach Night',
            values: { colorway: 'crimson_lockdown', accentColor: '#FF3B30', wallHeight: 3.0, hasWarningBeacon: true, hasReinforcedRibs: false, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Reinforced Cyan Override',
            values: { colorway: 'hazard_amber', accentColor: '#00E5FF', wallHeight: 3.2, hasWarningBeacon: false, hasReinforcedRibs: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['pressurized_airlock_bulkhead', 'emergency_hull_patch_console', 'corridor_coolant_pipe_wall', 'quarantine_decon_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'orbital_slate', 'crimson_lockdown'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasWarningBeacon = options.hasWarningBeacon !== undefined ? Boolean(options.hasWarningBeacon) : true;
    const hasReinforcedRibs = options.hasReinforcedRibs !== undefined ? Boolean(options.hasReinforcedRibs) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasWarningBeacon, hasReinforcedRibs, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_amber: { hull: '#5A6470', trim: '#383F49', steel: '#A8B5C2', hazard: '#E59A24', rubber: '#262A30', glow: '#FF9E2C' },
        orbital_slate: { hull: '#6E7A88', trim: '#3E4652', steel: '#BCC8D4', hazard: '#D9822B', rubber: '#2A2F36', glow: '#00E5FF' },
        crimson_lockdown: { hull: '#4E545E', trim: '#2E333B', steel: '#9AA6B2', hazard: '#C93B4B', rubber: '#22262C', glow: '#FF3B30' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.38,
        corniceH: 0.24,
        doorW: 1.08,
        doorH: 2.02,
        sidePierW: 0.46,
        leafW: 0.535,
        leafH: 1.94,
        leafD: 0.088,
        maxSlide: 0.43,
        rPipe: 0.026,
        rGauge: 0.072,
        rBeacon: 0.048,
        rWheel: 0.14
    });

    const matHull = makeMat('mat_shutter_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.64, metalness: 0.14,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_shutter_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.16,
        microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_shutter_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matHazard = makeMat('mat_shutter_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.44, metalness: 0.12, weathering: 'subtle'
    });
    const matRubber = makeMat('mat_shutter_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_shutter_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_shutter_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalShutterL = makeCanvasDecal('decal_shutter_l', (ctx, w, h) => {
        ctx.fillStyle = '#2B313A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        for (let i = -h; i < w + h; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 22, 0);
            ctx.lineTo(i - 40, h);
            ctx.lineTo(i - 62, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(14, 28, w - 28, h - 56);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 4;
        ctx.strokeRect(16, 30, w - 32, h - 60);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HULL BREACH', w * 0.5, h * 0.42, w - 48);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 22px monospace';
        ctx.fillText('SECTOR 04-L', w * 0.5, h * 0.68, w - 48);
    }, { width: 256, height: 192, roughness: 0.52, metalness: 0.10 });

    const decalShutterR = makeCanvasDecal('decal_shutter_r', (ctx, w, h) => {
        ctx.fillStyle = '#2B313A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        for (let i = -h; i < w + h; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 22, 0);
            ctx.lineTo(i + 84, h);
            ctx.lineTo(i + 62, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(14, 28, w - 28, h - 56);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 4;
        ctx.strokeRect(16, 30, w - 32, h - 60);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AUTO SEAL', w * 0.5, h * 0.42, w - 48);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 22px monospace';
        ctx.fillText('101.3 kPa', w * 0.5, h * 0.68, w - 48);
    }, { width: 256, height: 192, roughness: 0.52, metalness: 0.10 });

    const decalGauge = makeCanvasDecal('decal_pressure_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#182028';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#9AA6B2';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.strokeStyle = '#3FB950';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, Math.PI * 0.85, Math.PI * 1.65);
        ctx.stroke();
        ctx.strokeStyle = '#FF3B30';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, Math.PI * 1.65, Math.PI * 2.15);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.56, cy - r * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#E59A24';
        ctx.beginPath();
        ctx.arc(cx, cy, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 22px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.48, r * 1.1);
    }, {
        size: 256, clipCircle: true, roughness: 0.18, metalness: 0.08,
        dayEmissive: '#406070', dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.72, nightUseAccent: true
    });

    const decalRear = makeCanvasDecal('decal_rear_placard', (ctx, w, h) => {
        ctx.fillStyle = '#242930';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(0, 0, w, 24);
        ctx.fillRect(0, h - 24, w, 24);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PRESSURE BULKHEAD', w * 0.5, h * 0.44, w - 24);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('MANUAL OVERRIDE', w * 0.5, h * 0.68, w - 24);
    }, { width: 256, height: 128, roughness: 0.56, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shutter_hull) matByName.mat_shutter_hull.color.set(p.hull);
        if (matByName.mat_shutter_trim) matByName.mat_shutter_trim.color.set(p.trim);
        if (matByName.mat_shutter_steel) matByName.mat_shutter_steel.color.set(p.steel);
        if (matByName.mat_shutter_hazard) matByName.mat_shutter_hazard.color.set(p.hazard);
        if (matByName.mat_shutter_rubber) matByName.mat_shutter_rubber.color.set(p.rubber);
        if (matByName.mat_shutter_glow) {
            matByName.mat_shutter_glow.color.set(g);
            setDayEmissive(matByName.mat_shutter_glow, g, 0.35);
            setNightEmissive(matByName.mat_shutter_glow, g, 1.65);
        }
        if (matByName.decal_pressure_gauge) {
            setDayEmissive(matByName.decal_pressure_gauge, '#406070', 0.18);
            setNightEmissive(matByName.decal_pressure_gauge, g, 0.72);
        }
    });

    // --- 1. Primary 2.000m Grid-Locked Bulkhead Frame (Piers, Header, Cornice, Dado) ---
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.018, L.dadoH, L.wallD + 0.044, 0.012, 1, 2.5));
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.doorH + 0.10, L.wallD + 0.056, 0.012, 1, 2.5));
    const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, pierH - 0.16, 0.075, 0.010, 1, 2.5));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`bulkhead_pier_${tag}`, pierGeo, matHull));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`bulkhead_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX - sgn * 0.002, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const jamb = makeMesh(`shutter_jamb_${tag}`, jambGeo, matTrim);
        jamb.position.set(sgn * (L.doorW * 0.5 + 0.055), (L.doorH + 0.10) * 0.5, 0);
        animGroup.add(jamb);

        const rearRib = makeMesh(`rear_stiffener_${tag}`, rearRibGeo, matTrim);
        rearRib.position.set(pierX, pierH * 0.5, -(L.wallD * 0.5 + 0.028));
        animGroup.add(rearRib);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    jambGeo.dispose();
    rearRibGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.doorH;
    const headerMesh = markNamedPart(makeMesh('bulkhead_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matHull));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh('bulkhead_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.068, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const lintelGuard = markNamedPart(makeMesh('shutter_lintel_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.24, 0.14, L.wallD + 0.072, 0.012, 1, 2.5)), matHazard));
    lintelGuard.position.set(0, L.doorH + 0.07, 0);
    animGroup.add(lintelGuard);

    const sillPlate = markNamedPart(makeMesh('shutter_threshold_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.04, 0.055, L.wallD + 0.064, 0.008, 1, 2.5)), matSteel));
    sillPlate.position.set(0, 0.0275, 0);
    animGroup.add(sillPlate);

    // --- 2. Recessed Armored Airlock Vestibule (Zero Blind Sealed Door) ---
    const vestibule = markNamedPart(makeMesh('airlock_vestibule', makeRecessedPanel(L.doorW - 0.016, L.doorH - 0.04, 0.22, 0.055, 0.18, 0.010), matTrim));
    vestibule.position.set(0, L.doorH * 0.5 + 0.015, -0.055);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const gasketGeo = makeRoundedBox(0.032, L.doorH - 0.08, 0.048, 0.008, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`pressure_gasket_${sgn > 0 ? 'l' : 'r'}`, gasketGeo, matRubber);
        g.position.set(sgn * (L.doorW * 0.5 - 0.016), L.doorH * 0.5 + 0.015, 0.045);
        animGroup.add(g);
    }
    gasketGeo.dispose();

    const innerGuideGeo = makeRoundedBox(L.doorW - 0.06, 0.042, 0.062, 0.006, 1, 2.5);
    const guideTop = makeMesh('shutter_track_top', innerGuideGeo, matSteel);
    guideTop.position.set(0, L.doorH - 0.025, 0.052);
    const guideBot = makeMesh('shutter_track_bot', innerGuideGeo, matSteel);
    guideBot.position.set(0, 0.068, 0.052);
    animGroup.add(guideTop, guideBot);
    innerGuideGeo.dispose();

    // --- 3. Dual Prismatic Sliding Blast Shutter Leaves (Zeroed Rest Pose) ---
    const leafCenterY = L.doorH * 0.5 + 0.02;
    const leafZ = 0.052;
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.25, leafCenterY, leafZ], {
        role: 'door_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-L.maxSlide, 0] }, defaultOpenRatio: openAmount
    }));
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.doorW * 0.25, leafCenterY, leafZ], {
        role: 'door_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [0, L.maxSlide] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_slide_offset', { rot: [0, 0, 0], pos: [-openAmount * L.maxSlide, 0, 0] });
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_slide_offset', { rot: [0, 0, 0], pos: [openAmount * L.maxSlide, 0, 0] });

    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW, L.leafH, L.leafD, 0.014, 2, 2.4));
    const leafL = markNamedPart(makeMesh('blast_shutter_leaf_l', leafGeo, matSteel));
    const leafR = markNamedPart(makeMesh('blast_shutter_leaf_r', leafGeo, matSteel));
    doorLOff.add(leafL);
    doorROff.add(leafR);
    leafGeo.dispose();

    // Interlocking center chevron seal & viewport slits on each shutter leaf
    const sealLipGeo = makeRoundedBox(0.036, L.leafH - 0.08, L.leafD + 0.024, 0.008, 1, 2.5);
    const sealLipL = makeMesh('shutter_seal_lip_l', sealLipGeo, matRubber);
    sealLipL.position.set(L.leafW * 0.5 - 0.014, 0, 0);
    doorLOff.add(sealLipL);
    const sealLipR = makeMesh('shutter_seal_lip_r', sealLipGeo, matRubber);
    sealLipR.position.set(-L.leafW * 0.5 + 0.014, 0, 0);
    doorROff.add(sealLipR);
    sealLipGeo.dispose();

    const vpFrameGeo = makeRecessedPanel(0.26, 0.24, 0.036, 0.032, 0.022, 0.006);
    const vpGlassGeo = makeRoundedBox(0.19, 0.17, 0.012, 0.004, 1, 2.4);
    for (const [tag, host] of [['l', doorLOff], ['r', doorROff]]) {
        const vpFrame = makeMesh(`shutter_viewport_frame_${tag}`, vpFrameGeo, matTrim);
        vpFrame.position.set(0, 0.44, L.leafD * 0.5 + 0.006);
        const vpGlass = makeMesh(`shutter_viewport_glass_${tag}`, vpGlassGeo, matGlass, false);
        vpGlass.position.set(0, 0.44, L.leafD * 0.5 + 0.012);
        host.add(vpFrame, vpGlass);
    }
    vpFrameGeo.dispose();
    vpGlassGeo.dispose();

    // Front hazard decals mounted strictly on outer unobstructed shutter faces
    mountSurfaceDecal('shutter_decal_l', leafL, decalShutterL, [0.40, 0.30], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.14], conformToSurface: 'auto', parent: doorLOff
    });
    mountSurfaceDecal('shutter_decal_r', leafR, decalShutterR, [0.40, 0.30], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.14], conformToSurface: 'auto', parent: doorROff
    });

    // Optional reinforced horizontal blast ribs & hydraulic locking dogs
    if (hasReinforcedRibs) {
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.07, 0.088, 0.034, 0.010, 1, 2.5));
        const dogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.055, -0.045], [0.055, -0.025], [0.055, 0.025], [-0.055, 0.045]], 0.038, 0.006, { axis: 'z', cornerRadius: 0.006 }));
        for (const [tag, host, sgn] of [['l', doorLOff, -1], ['r', doorROff, 1]]) {
            for (const [ri, ry] of [[1, 0.74], [2, -0.58]]) {
                const rib = makeMesh(`blast_rib_${tag}_${ri}`, ribGeo, matTrim);
                rib.position.set(0, ry, L.leafD * 0.5 + 0.012);
                host.add(rib);
            }
            const dog = makeMesh(`locking_dog_${tag}`, dogGeo, matHazard);
            dog.position.set(-sgn * (L.leafW * 0.5 - 0.08), 0.14, L.leafD * 0.5 + 0.018);
            if (sgn > 0) dog.rotation.z = Math.PI;
            host.add(dog);
        }
        ribGeo.dispose();
        dogGeo.dispose();
    }

    // --- 4. Right Pier: Manual Emergency Override Lever & Circular Pressure Gauge ---
    const consoleX = 0.77;
    const consoleY = 1.24;
    const consoleZ = L.wallD * 0.5 + 0.028;
    const consoleBox = markNamedPart(makeMesh('override_console_box', makeRecessedPanel(0.24, 0.50, 0.072, 0.026, 0.038, 0.008), matTrim));
    consoleBox.position.set(consoleX, consoleY, consoleZ);
    animGroup.add(consoleBox);

    const gaugeBezelGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.026], [0, 0.026]], 16);
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = makeMesh('pressure_gauge_bezel', gaugeBezelGeo, matSteel);
    gaugeBezel.position.set(consoleX, consoleY + 0.13, consoleZ + 0.022);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    mountSurfaceDecal('pressure_gauge_face', gaugeBezel, decalGauge, [L.rGauge * 1.76, L.rGauge * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [consoleX, consoleY - 0.10, consoleZ + 0.026], {
        role: 'override_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-65, 25] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.95, 0, 0] });
    const leverHub = makeMesh('override_lever_hub', makeRoundedBox(0.056, 0.056, 0.044, 0.010, 1, 2.4), matSteel);
    const leverArm = makeStrutBetween('override_lever_arm', [0, 0, 0], [0, 0.13, 0.075], [0.013, 0.011], matSteel, { embed: 0.012 });
    const leverGrip = makeMesh('override_lever_grip', bakeConvexEdgeHighlight(makeRoundedBox(0.125, 0.034, 0.034, 0.010, 1, 2.4)), matHazard);
    leverGrip.position.set(0, 0.13, 0.075);
    leverOff.add(leverHub, leverArm, leverGrip);

    // --- 5. Left Pier (Asymmetric Focal Detail): Hydraulic Accumulator & Bypass Conduit ---
    const pipeX = -0.78;
    const pipeZ = L.wallD * 0.5 + 0.048;
    makeStrutBetween('hydraulic_conduit_main', [pipeX, 0.42, pipeZ], [pipeX, L.wallH - L.corniceH - 0.04, pipeZ], [L.rPipe, L.rPipe], matSteel, { embed: 0.016, parent: animGroup });
    const tankGeo = makeLatheProfile([[0, 0], [0.068, 0.012], [0.074, 0.06], [0.074, 0.34], [0.064, 0.385], [0, 0.40]], 14);
    const accumTank = markNamedPart(makeMesh('hydraulic_accumulator_tank', tankGeo, matHazard));
    accumTank.position.set(pipeX + 0.015, 0.68, pipeZ + 0.018);
    animGroup.add(accumTank);
    tankGeo.dispose();

    const clampGeo = makeRoundedBox(0.18, 0.042, 0.095, 0.008, 1, 2.5);
    for (const [ci, cy] of [[1, 0.78], [2, 1.00], [3, 1.82]]) {
        const cl = makeMesh(`conduit_clamp_${ci}`, clampGeo, matTrim);
        cl.position.set(pipeX + 0.01, cy, pipeZ - 0.015);
        animGroup.add(cl);
    }
    clampGeo.dispose();

    // --- 6. Overhead Emergency Breach Beacons & Status Lightbar (Structure Knob) ---
    const statusBar = markNamedPart(makeMesh('breach_status_bar', makeRoundedBox(0.68, 0.052, 0.034, 0.010, 1, 2.4), matGlow, false));
    statusBar.position.set(0, L.doorH + 0.07, L.wallD * 0.5 + 0.038);
    animGroup.add(statusBar);

    if (hasWarningBeacon) {
        const beaconBaseGeo = makeRoundedBox(0.14, 0.046, 0.11, 0.008, 1, 2.5);
        const beaconLensGeo = makeLatheProfile([[0, 0], [L.rBeacon, 0], [L.rBeacon * 0.92, 0.075], [L.rBeacon * 0.55, 0.105], [0, 0.112]], 14);
        const cageBarGeo = makeRoundedBox(0.014, 0.118, 0.014, 0.003, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.62;
            const by = L.wallH - L.corniceH - 0.10;
            const bz = L.wallD * 0.5 + 0.062;
            const bBase = makeMesh(`warning_beacon_base_${tag}`, beaconBaseGeo, matTrim);
            bBase.position.set(bx, by, bz);
            const bLens = markNamedPart(makeMesh(`warning_beacon_lens_${tag}`, beaconLensGeo, matGlow, false));
            bLens.position.set(bx, by + 0.02, bz + 0.006);
            animGroup.add(bBase, bLens);
            for (const cSgn of [-1, 1]) {
                const cBar = makeMesh(`beacon_cage_${tag}_${cSgn > 0 ? 'a' : 'b'}`, cageBarGeo, matSteel);
                cBar.position.set(bx + cSgn * 0.052, by + 0.072, bz + 0.006);
                animGroup.add(cBar);
            }
        }
        beaconBaseGeo.dispose();
        beaconLensGeo.dispose();
        cageBarGeo.dispose();
    }

    // --- 7. Rear Bulkhead Engineering Detail (Back-3/4 Polish) & Top-Down Crane Lugs ---
    const rearPlacardHost = makeMesh('rear_placard_plate', makeRoundedBox(0.54, 0.24, 0.028, 0.008, 1, 2.5), matTrim);
    rearPlacardHost.position.set(0, L.doorH + Math.min(headerH * 0.55, 0.36), -(L.wallD * 0.5 + 0.012));
    animGroup.add(rearPlacardHost);
    mountSurfaceDecal('rear_placard_decal', rearPlacardHost, decalRear, [0.48, 0.20], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const wheelRim = makeMesh('rear_manual_crank_rim', new THREE.TorusGeometry(L.rWheel, 0.018, 8, 18), matHazard);
    wheelRim.position.set(-0.74, 1.24, -(L.wallD * 0.5 + 0.075));
    const wheelHub = makeMesh('rear_manual_crank_hub', makeRoundedBox(0.06, 0.06, 0.09, 0.012, 1, 2.4), matSteel);
    wheelHub.position.set(-0.74, 1.24, -(L.wallD * 0.5 + 0.04));
    animGroup.add(wheelRim, wheelHub);
    makeStrutBetween('rear_crank_spoke_h', [-0.74 - L.rWheel + 0.01, 1.24, -(L.wallD * 0.5 + 0.075)], [-0.74 + L.rWheel - 0.01, 1.24, -(L.wallD * 0.5 + 0.075)], 0.012, matSteel, { parent: animGroup });
    makeStrutBetween('rear_crank_spoke_v', [-0.74, 1.24 - L.rWheel + 0.01, -(L.wallD * 0.5 + 0.075)], [-0.74, 1.24 + L.rWheel - 0.01, -(L.wallD * 0.5 + 0.075)], 0.012, matSteel, { parent: animGroup });

    const topTray = makeMesh('top_cable_tray', makeRoundedBox(1.88, 0.048, 0.16, 0.008, 1, 2.5), matSteel);
    topTray.position.set(0, L.wallH + 0.012, 0);
    animGroup.add(topTray);

    const lugGeo = makeBeveledExtrude([[-0.055, 0], [0.055, 0], [0.036, 0.088], [-0.036, 0.088]], 0.032, 0.006, { axis: 'z', cornerRadius: 0.008 });
    for (const sgn of [-1, 1]) {
        const lug = makeMesh(`top_lifting_lug_${sgn > 0 ? 'l' : 'r'}`, lugGeo, matHazard);
        lug.position.set(sgn * 0.72, L.wallH - 0.01, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // --- 8. Modular 2m Snap Sockets, Semantic Wall Mount & Analytical Collider ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.77, 1.72, L.wallD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_bulkhead_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}