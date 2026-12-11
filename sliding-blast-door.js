// Asset: sliding_blast_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m grid-locked sci-fi/industrial twin-leaf sliding blast door with recessed wall pockets,
// prismatic slide rig, overhead hydraulic actuator, optional keypads/beacons, and 4-view detail.

export const meta = {
    id: 'sliding_blast_door',
    name: 'Sliding Blast Door',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'sliding_blast_door', 'tiling_wall'],
    sceneTags: ['scifi', 'industrial', 'bunker', 'blast_door', 'sliding_door', 'modular', 'bulkhead', 'corridor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bunker_slate', options: ['bunker_slate', 'hazard_yellow', 'cleanroom_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        doorStyle: { type: 'select', group: 'structure', default: 'interlock_chevron', options: ['interlock_chevron', 'viewport_armored', 'heavy_ribbed'] },
        hasKeypadsAndBeacon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Bunker Interlock Door',
            values: { colorway: 'bunker_slate', accentColor: '', wallHeight: 3.0, doorStyle: 'interlock_chevron', hasKeypadsAndBeacon: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Bulkhead',
            values: { colorway: 'bunker_slate', accentColor: '', wallHeight: 2.6, doorStyle: 'heavy_ribbed', hasKeypadsAndBeacon: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Hazard Gate',
            values: { colorway: 'hazard_yellow', accentColor: '', wallHeight: 3.4, doorStyle: 'viewport_armored', hasKeypadsAndBeacon: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Alert Lockdown Night',
            values: { colorway: 'bunker_slate', accentColor: '#FF4D3B', wallHeight: 3.0, doorStyle: 'viewport_armored', hasKeypadsAndBeacon: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Cleanroom Airlock',
            values: { colorway: 'cleanroom_white', accentColor: '#00E5FF', wallHeight: 3.2, doorStyle: 'interlock_chevron', hasKeypadsAndBeacon: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['modular_corridor_wall', 'modular_bulkhead_corner', 'industrial_control_terminal', 'security_laser_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bunker_slate', 'hazard_yellow', 'cleanroom_white'], 'bunker_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const doorStyle = pick(options.doorStyle, ['interlock_chevron', 'viewport_armored', 'heavy_ribbed'], 'interlock_chevron');
    const hasKeypadsAndBeacon = options.hasKeypadsAndBeacon !== undefined ? Boolean(options.hasKeypadsAndBeacon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, doorStyle, hasKeypadsAndBeacon, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        bunker_slate: {
            hull: '#586270',
            leaf: '#687484',
            trim: '#353C46',
            steel: '#B2BECB',
            rubber: '#262A30',
            hazard: '#E5A924',
            glow: '#00E5FF'
        },
        hazard_yellow: {
            hull: '#525862',
            leaf: '#D49B2A',
            trim: '#2E333B',
            steel: '#B8C4D0',
            rubber: '#23262C',
            hazard: '#F2B830',
            glow: '#FF9E2C'
        },
        cleanroom_white: {
            hull: '#DCE3EC',
            leaf: '#C5D0DC',
            trim: '#4A5564',
            steel: '#C4CFD9',
            rubber: '#343B44',
            hazard: '#2F6FD6',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bunker_slate;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.5);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        pierW: 0.44,
        pierSlabD: 0.11,
        pocketHalfD: 0.070,
        doorW: 1.12,
        doorH: 2.08,
        thresholdH: 0.064,
        corniceH: 0.22,
        dadoH: 0.42,
        leafW: 0.56,
        leafH: 2.00,
        leafD: 0.104,
        maxSlide: 0.40,
        rBolt: 0.018,
        rBeacon: 0.056,
        rRail: 0.016,
        rWheel: 0.095
    });

    const matHull = makeMat('mat_blast_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.54, metalness: 0.22, hdrMetalness: 0.46,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matLeaf = makeMat('mat_blast_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.48, metalness: 0.28, hdrMetalness: 0.54,
        microTexture: true, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_blast_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.14, hdrMetalness: 0.32,
        microTexture: true, microKind: 'metal', aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_blast_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_blast_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matHazard = makeMat('mat_blast_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.44, metalness: 0.12
    });
    const matGlass = makeMat('mat_blast_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.54, depthWrite: false
    });
    const matGlow = makeMat('mat_blast_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const hazardStripeMat = makeCanvasDecal('mat_decal_hazard_strip', (ctx, w, h) => {
        ctx.fillStyle = '#252930';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        const stripeW = w / 10;
        for (let i = -2; i < 14; i += 2) {
            ctx.beginPath();
            ctx.moveTo(i * stripeW, 0);
            ctx.lineTo((i + 1) * stripeW, 0);
            ctx.lineTo((i - 0.5) * stripeW, h);
            ctx.lineTo((i - 1.5) * stripeW, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#181B20';
        ctx.lineWidth = 4;
        ctx.strokeRect(2, 2, w - 4, h - 4);
    }, { width: 512, height: 128, roughness: 0.62, metalness: 0.06, transparent: false });

    const doorStencilMat = makeCanvasDecal('mat_decal_door_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(28, 33, 40, 0.86)';
        ctx.fillRect(10, 14, w - 20, h - 28);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 18, w - 28, h - 36);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(24, 28, w - 48, 28);
        ctx.fillStyle = '#1B1F26';
        ctx.font = 'bold 20px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION // BLAST DOOR', w * 0.5, 42, w - 60);
        ctx.fillStyle = '#E6EDF5';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('SEC-04', w * 0.5, 92, w - 60);
    }, { width: 256, height: 128, roughness: 0.52, metalness: 0.08, transparent: true });

    const keypadScreenMat = makeCanvasDecal('mat_decal_keypad_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0F1822';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = glowHex;
        ctx.fillRect(22, 22, w - 44, 48);
        ctx.fillStyle = '#0D131A';
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(openAmount > 0.15 ? 'UNLOCKED' : 'SEALED', w * 0.5, 46, w - 56);
        ctx.fillStyle = '#243648';
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 3; c++) {
                ctx.fillRect(28 + c * 68, 92 + r * 46, 54, 34);
                ctx.strokeStyle = glowHex;
                ctx.lineWidth = 2;
                ctx.strokeRect(28 + c * 68, 92 + r * 46, 54, 34);
            }
        }
    }, {
        width: 256, height: 256, roughness: 0.18, metalness: 0.06, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bunker_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_blast_hull) matByName.mat_blast_hull.color.set(p.hull);
        if (matByName.mat_blast_leaf) matByName.mat_blast_leaf.color.set(p.leaf);
        if (matByName.mat_blast_trim) matByName.mat_blast_trim.color.set(p.trim);
        if (matByName.mat_blast_steel) matByName.mat_blast_steel.color.set(p.steel);
        if (matByName.mat_blast_hazard) matByName.mat_blast_hazard.color.set(p.hazard);
        if (matByName.mat_blast_glow) {
            matByName.mat_blast_glow.color.set(g);
            setDayEmissive(matByName.mat_blast_glow, g, 0.45);
            setNightEmissive(matByName.mat_blast_glow, g, 1.65);
        }
        if (matByName.mat_decal_keypad_ui) {
            setDayEmissive(matByName.mat_decal_keypad_ui, g, 0.35);
            setNightEmissive(matByName.mat_decal_keypad_ui, g, 1.15);
        }
    });

    // 1. Floor Threshold & Recessed Slide Guide Track
    const threshold = markNamedPart(makeMesh(
        'wall_threshold',
        makeRoundedBox(L.wallW, L.thresholdH, L.wallD + 0.06, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    threshold.position.set(0, L.thresholdH * 0.5, 0);
    animGroup.add(threshold);

    const trackRailGeo = makeRoundedBox(L.wallW - 0.04, 0.016, 0.036, 0.004, 1, smooth);
    const trackRail = makeMesh('threshold_guide_rail', trackRailGeo, matSteel);
    trackRail.position.set(0, L.thresholdH + 0.004, 0);
    animGroup.add(trackRail);
    trackRailGeo.dispose();

    mountSurfaceDecal('decal_threshold_hazard_f', threshold, hazardStripeMat, [L.doorW - 0.08, 0.085], {
        face: '+y', offsetUV: [0, -0.135], surfaceOffset: 0.0045
    });
    mountSurfaceDecal('decal_threshold_hazard_b', threshold, hazardStripeMat, [L.doorW - 0.08, 0.085], {
        face: '+y', offsetUV: [0, 0.135], surfaceOffset: 0.0045
    });

    // 2. Pocketed Side Bulkhead Piers (Front + Rear Slabs Leaving Hollow Door Pocket)
    const pierH = L.doorH - L.thresholdH;
    const pierSlabGeo = makeRoundedBox(L.pierW, pierH, L.pierSlabD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const pocketStopGeo = makeRoundedBox(0.028, pierH, L.pocketHalfD * 2 - 0.004, 0.004, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.016, L.dadoH, 0.032, 0.008, 1, smooth));
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, pierH, L.wallD + 0.036, 0.010, 1, smooth));
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0], [0.22, 0], [0, -0.22]],
        L.wallD + 0.044, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);
        const pierY = L.thresholdH + pierH * 0.5;

        const pierF = markNamedPart(makeMesh(`wall_pier_front_${tag}`, pierSlabGeo, matHull));
        pierF.position.set(pierX, pierY, L.pocketHalfD + L.pierSlabD * 0.5);
        const pierB = markNamedPart(makeMesh(`wall_pier_rear_${tag}`, pierSlabGeo, matHull));
        pierB.position.set(pierX, pierY, -(L.pocketHalfD + L.pierSlabD * 0.5));
        const pocketStop = makeMesh(`wall_pocket_stop_${tag}`, pocketStopGeo, matTrim);
        pocketStop.position.set(sgn * (L.wallW * 0.5 - 0.014), pierY, 0);
        animGroup.add(pierF, pierB, pocketStop);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const dado = makeMesh(`wall_dado_${tag}_${zTag}`, dadoGeo, matTrim);
            dado.position.set(pierX, L.thresholdH + L.dadoH * 0.5, zSgn * (L.wallD * 0.5 + 0.012));
            animGroup.add(dado);

            for (const [bi, by] of [[1, 0.72], [2, 1.36], [3, 1.88]]) {
                const bolt = makeMesh(`jamb_bolt_${tag}_${zTag}_${bi}`, boltGeo, matSteel);
                bolt.rotation.x = Math.PI * 0.5;
                bolt.position.set(sgn * (L.doorW * 0.5 + 0.056), by, zSgn * (L.wallD * 0.5 + 0.022));
                animGroup.add(bolt);
            }
        }

        const jamb = markNamedPart(makeMesh(`door_jamb_${tag}`, jambGeo, matTrim));
        jamb.position.set(sgn * (L.doorW * 0.5 + 0.034), pierY, 0);
        animGroup.add(jamb);

        const gusset = makeMesh(`door_corner_gusset_${tag}`, gussetGeo, matTrim);
        gusset.position.set(sgn * (L.doorW * 0.5), L.doorH, 0);
        if (sgn > 0) gusset.rotation.y = Math.PI;
        animGroup.add(gusset);
    }
    pierSlabGeo.dispose();
    pocketStopGeo.dispose();
    dadoGeo.dispose();
    jambGeo.dispose();
    gussetGeo.dispose();
    boltGeo.dispose();

    // 3. Header Bulkhead, Cornice, Overhead Linear Actuator & Top-Down Conduits
    const headerH = L.wallH - L.corniceH - L.doorH;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.wallW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matHull
    ));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const lintelTrim = markNamedPart(makeMesh(
        'door_lintel_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.16, 0.10, L.wallD + 0.056, 0.012, 1, smooth)),
        matTrim
    ));
    lintelTrim.position.set(0, L.doorH + 0.04, 0);
    animGroup.add(lintelTrim);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.072, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const actuatorGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.36, 0.14, 0.088, 0.012, 1, smooth));
    const railCylGeo = new THREE.CylinderGeometry(L.rRail, L.rRail, 1.56, 8);
    const collarGeo = makeRoundedBox(0.08, 0.16, 0.104, 0.010, 1, smooth);
    const actuatorY = L.doorH + Math.min(headerH * 0.52, 0.36);

    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        const actHousing = markNamedPart(makeMesh(`actuator_housing_${zTag}`, actuatorGeo, matTrim));
        actHousing.position.set(0, actuatorY, zSgn * (L.wallD * 0.5 + 0.036));
        animGroup.add(actHousing);

        const driveRail = makeMesh(`actuator_drive_rail_${zTag}`, railCylGeo, matSteel);
        driveRail.rotation.z = Math.PI * 0.5;
        driveRail.position.set(0, actuatorY - 0.025, zSgn * (L.wallD * 0.5 + 0.076));
        animGroup.add(driveRail);

        for (const sgn of [-1, 1]) {
            const cTag = sgn > 0 ? 'l' : 'r';
            const collar = makeMesh(`actuator_clamp_${cTag}_${zTag}`, collarGeo, matSteel);
            collar.position.set(sgn * 0.72, actuatorY, zSgn * (L.wallD * 0.5 + 0.042));
            animGroup.add(collar);
        }
    }
    actuatorGeo.dispose();
    railCylGeo.dispose();
    collarGeo.dispose();

    // Top-down mechanical detail (conduit pipes & central junction box)
    const topJunction = makeMesh('top_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.075, 0.24, 0.012, 1, smooth)), matSteel);
    topJunction.position.set(0, L.wallH + 0.028, 0);
    animGroup.add(topJunction);

    const conduitGeo = new THREE.CylinderGeometry(0.024, 0.024, 1.88, 8);
    for (const [ci, cz] of [[1, -0.09], [2, 0.09]]) {
        const pipe = makeMesh(`top_conduit_${ci}`, conduitGeo, matSteel);
        pipe.rotation.z = Math.PI * 0.5;
        pipe.position.set(0, L.wallH + 0.022, cz);
        animGroup.add(pipe);
    }
    conduitGeo.dispose();

    // 4. Twin Prismatic Sliding Blast Door Leaves
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5, L.thresholdH, 0], {
        role: 'door_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['x'],
        slideAxis: [-1, 0, 0], limitsMeters: { x: [-L.maxSlide, 0] }, defaultOpenRatio: openAmount
    }));
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.doorW * 0.5, L.thresholdH, 0], {
        role: 'door_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['x'],
        slideAxis: [1, 0, 0], limitsMeters: { x: [0, L.maxSlide] }, defaultOpenRatio: openAmount
    }));

    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, 0, 0], pos: [-openAmount * L.maxSlide, 0, 0] });
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, 0, 0], pos: [openAmount * L.maxSlide, 0, 0] });

    const leafCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.008, L.leafH, L.leafD, 0.010, 2, smooth));
    const seamSealGeo = makeRoundedBox(0.024, L.leafH - 0.04, L.leafD + 0.012, 0.006, 1, smooth);
    const ledStripGeo = makeRoundedBox(0.014, 0.42, L.leafD + 0.018, 0.004, 1, smooth);
    const leafRecessGeo = makeRecessedPanel(L.leafW - 0.14, 0.68, 0.032, 0.042, 0.018, 0.006, { face: '+z' });
    const chevronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.14, -0.055], [0.06, -0.055], [0.14, 0], [0.06, 0.055], [-0.14, 0.055], [-0.06, 0]],
        0.028, 0.006, { axis: 'z', cornerRadius: 0.005 }
    ));
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.10, 0.085, 0.034, 0.008, 1, smooth));
    const lockBoltGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.11, 8);
    const vpFrameGeo = makeRecessedPanel(0.32, 0.24, 0.044, 0.036, 0.022, 0.008, { face: '+z' });
    const vpGlassGeo = makeRoundedBox(0.25, 0.17, 0.016, 0.003, 1, smooth);
    const vpBarGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.18, 6);
    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.016, 8, 16);
    const wheelSpokeGeo = new THREE.CylinderGeometry(0.010, 0.010, L.rWheel * 1.9, 6);

    for (const side of ['l', 'r']) {
        const isLeft = side === 'l';
        const host = isLeft ? doorLOff : doorROff;
        const leafCenterX = isLeft ? L.leafW * 0.5 : -L.leafW * 0.5;
        const seamX = isLeft ? L.leafW - 0.014 : -(L.leafW - 0.014);
        const dirInward = isLeft ? 1 : -1;

        const leafCore = markNamedPart(makeMesh(`blast_leaf_${side}`, leafCoreGeo, matLeaf));
        leafCore.position.set(leafCenterX, L.leafH * 0.5 + 0.004, 0);
        host.add(leafCore);

        const seamSeal = makeMesh(`leaf_seam_gasket_${side}`, seamSealGeo, matRubber);
        seamSeal.position.set(seamX, L.leafH * 0.5 + 0.004, 0);
        host.add(seamSeal);

        const ledStrip = makeMesh(`leaf_lock_led_${side}`, ledStripGeo, matGlow, false);
        ledStrip.position.set(seamX - dirInward * 0.026, L.leafH * 0.56, 0);
        host.add(ledStrip);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const faceZ = zSgn * (L.leafD * 0.5 + 0.010);

            const lowerBay = makeMesh(`leaf_lower_bay_${side}_${zTag}`, leafRecessGeo, matTrim);
            lowerBay.position.set(leafCenterX, 0.52, zSgn * (L.leafD * 0.5 + 0.008));
            if (zSgn < 0) lowerBay.rotation.y = Math.PI;
            host.add(lowerBay);

            if (doorStyle === 'interlock_chevron') {
                for (const [ci, cy] of [[1, 1.18], [2, 1.44]]) {
                    const chev = makeMesh(`leaf_chevron_${side}_${zTag}_${ci}`, chevronGeo, matHazard);
                    chev.position.set(leafCenterX, cy, faceZ);
                    if (!isLeft) chev.rotation.z = Math.PI;
                    host.add(chev);
                }
                const lBolt = makeMesh(`leaf_lock_bolt_${side}_${zTag}`, lockBoltGeo, matSteel);
                lBolt.rotation.z = Math.PI * 0.5;
                lBolt.position.set(seamX - dirInward * 0.06, 1.02, zSgn * (L.leafD * 0.5 + 0.016));
                host.add(lBolt);
            } else if (doorStyle === 'viewport_armored') {
                const vpFrame = makeMesh(`leaf_viewport_frame_${side}_${zTag}`, vpFrameGeo, matTrim);
                vpFrame.position.set(leafCenterX, 1.46, zSgn * (L.leafD * 0.5 + 0.010));
                if (zSgn < 0) vpFrame.rotation.y = Math.PI;
                host.add(vpFrame);

                const vpGlass = makeMesh(`leaf_viewport_glass_${side}_${zTag}`, vpGlassGeo, matGlass, false);
                vpGlass.position.set(leafCenterX, 1.46, zSgn * (L.leafD * 0.5 + 0.014));
                host.add(vpGlass);

                for (const [bi, bx] of [[1, -0.055], [2, 0.055]]) {
                    const vBar = makeMesh(`leaf_viewport_bar_${side}_${zTag}_${bi}`, vpBarGeo, matSteel);
                    vBar.position.set(leafCenterX + bx, 1.46, zSgn * (L.leafD * 0.5 + 0.024));
                    host.add(vBar);
                }
            } else {
                for (const [ri, ry] of [[1, 1.06], [2, 1.38], [3, 1.70]]) {
                    const rib = makeMesh(`leaf_blast_rib_${side}_${zTag}_${ri}`, ribGeo, matTrim);
                    rib.position.set(leafCenterX, ry, zSgn * (L.leafD * 0.5 + 0.012));
                    host.add(rib);
                }
                if (isLeft) {
                    const wheelRim = makeMesh(`leaf_manual_wheel_${zTag}`, wheelRimGeo, matSteel);
                    wheelRim.position.set(leafCenterX + 0.04, 1.06, zSgn * (L.leafD * 0.5 + 0.042));
                    host.add(wheelRim);
                    for (let si = 0; si < 2; si++) {
                        const spoke = makeMesh(`leaf_wheel_spoke_${zTag}_${si + 1}`, wheelSpokeGeo, matSteel);
                        spoke.position.set(leafCenterX + 0.04, 1.06, zSgn * (L.leafD * 0.5 + 0.042));
                        spoke.rotation.z = si * Math.PI * 0.5;
                        host.add(spoke);
                    }
                }
            }
        }

        if (doorStyle === 'interlock_chevron') {
            mountSurfaceDecal(`decal_leaf_stencil_${side}`, leafCore, doorStencilMat, [0.36, 0.18], {
                face: '+z', offsetUV: [0, 0.72], surfaceOffset: 0.005
            });
        }
    }
    leafCoreGeo.dispose();
    seamSealGeo.dispose();
    ledStripGeo.dispose();
    leafRecessGeo.dispose();
    chevronGeo.dispose();
    ribGeo.dispose();
    lockBoltGeo.dispose();
    vpFrameGeo.dispose();
    vpGlassGeo.dispose();
    vpBarGeo.dispose();
    wheelRimGeo.dispose();
    wheelSpokeGeo.dispose();

    // 5. Optional Access Keypads & Overhead Warning Beacons (Front & Back)
    if (hasKeypadsAndBeacon) {
        const keypadBoxGeo = makeRecessedPanel(0.20, 0.30, 0.064, 0.026, 0.018, 0.008, { face: '+z' });
        const beaconBaseGeo = new THREE.CylinderGeometry(L.rBeacon * 1.24, L.rBeacon * 1.38, 0.055, 12);
        const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.58);
        const beaconGuardGeo = new THREE.TorusGeometry(L.rBeacon * 1.18, 0.008, 6, 12);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const keypad = markNamedPart(makeMesh(`access_keypad_${zTag}`, keypadBoxGeo, matTrim));
            keypad.position.set(0.78, 1.32, zSgn * (L.wallD * 0.5 + 0.028));
            if (zSgn < 0) keypad.rotation.y = Math.PI;
            animGroup.add(keypad);

            mountSurfaceDecal(`decal_keypad_screen_${zTag}`, keypad, keypadScreenMat, [0.14, 0.22], {
                face: '+z', insideRecess: true, recessDepth: 0.018, surfaceOffset: 0.004
            });

            const beaconBase = markNamedPart(makeMesh(`warning_beacon_base_${zTag}`, beaconBaseGeo, matTrim));
            beaconBase.rotation.x = zSgn * Math.PI * 0.5;
            beaconBase.position.set(0, actuatorY + 0.14, zSgn * (L.wallD * 0.5 + 0.022));
            animGroup.add(beaconBase);

            const beaconDome = makeMesh(`warning_beacon_dome_${zTag}`, beaconDomeGeo, matGlow, false);
            beaconDome.rotation.x = zSgn * Math.PI * 0.5;
            beaconDome.position.set(0, actuatorY + 0.14, zSgn * (L.wallD * 0.5 + 0.044));
            animGroup.add(beaconDome);

            const beaconGuard = makeMesh(`warning_beacon_guard_${zTag}`, beaconGuardGeo, matSteel);
            beaconGuard.position.set(0, actuatorY + 0.14, zSgn * (L.wallD * 0.5 + 0.062));
            animGroup.add(beaconGuard);
        }
        keypadBoxGeo.dispose();
        beaconBaseGeo.dispose();
        beaconDomeGeo.dispose();
        beaconGuardGeo.dispose();
    }

    // 6. Modular 2m Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-0.78, 1.54, L.wallD * 0.5 + 0.012], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [-(L.wallW * 0.5 - L.pierW * 0.5), L.doorH * 0.5, 0],
        halfExtents: [L.pierW * 0.5, L.doorH * 0.5, L.wallD * 0.5]
    });
    addCollider({
        name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [L.wallW * 0.5 - L.pierW * 0.5, L.doorH * 0.5, 0],
        halfExtents: [L.pierW * 0.5, L.doorH * 0.5, L.wallD * 0.5]
    });
    addCollider({
        name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.doorH + (L.wallH - L.doorH) * 0.5, 0],
        halfExtents: [L.wallW * 0.5, (L.wallH - L.doorH) * 0.5, L.wallD * 0.5 + 0.03]
    });
    addCollider({
        name: 'col_door_l', type: 'box', parentNode: doorLOff, layer: 'mechanism',
        center: [L.leafW * 0.5, L.leafH * 0.5, 0],
        halfExtents: [L.leafW * 0.5, L.leafH * 0.5, L.leafD * 0.5 + 0.01]
    });
    addCollider({
        name: 'col_door_r', type: 'box', parentNode: doorROff, layer: 'mechanism',
        center: [-L.leafW * 0.5, L.leafH * 0.5, 0],
        halfExtents: [L.leafW * 0.5, L.leafH * 0.5, L.leafD * 0.5 + 0.01]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}