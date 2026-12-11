// Asset: holo_map_table | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Tactical 3D holographic map command table with recessed optical well, spinning terrain projection, and sliding data drawer.

export const meta = {
    id: 'holo_map_table',
    name: '3D Holo Map Table',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'hologram_display', 'surface_placement'],
    sceneTags: ['holo', 'map_table', 'command_console', 'tactical', 'office_tech', 'workstation', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobalt_command', options: ['cobalt_command', 'obsidian_amber', 'lunar_lab'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.20, max: 1.80, step: 0.10 },
        hasSideConsoles: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cobalt Command Table', values: { colorway: 'cobalt_command', accentColor: '', widthSpan: 1.50, hasSideConsoles: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Lab Console', values: { colorway: 'lunar_lab', accentColor: '', widthSpan: 1.20, hasSideConsoles: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Tactical War Room', values: { colorway: 'obsidian_amber', accentColor: '', widthSpan: 1.80, hasSideConsoles: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Ops Briefing', values: { colorway: 'cobalt_command', accentColor: '#00E5FF', widthSpan: 1.60, hasSideConsoles: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Obsidian Deck', values: { colorway: 'obsidian_amber', accentColor: '#FF9E2C', widthSpan: 1.40, hasSideConsoles: false, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_command_chair', 'holo_data_terminal', 'wall_telemetry_display', 'portable_field_server'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobalt_command', 'obsidian_amber', 'lunar_lab'], 'cobalt_command');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.80, 1.50);
    const hasSideConsoles = options.hasSideConsoles !== undefined ? Boolean(options.hasSideConsoles) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasSideConsoles, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cobalt_command: { chassis: '#3C4656', frame: '#262C36', trim: '#B8C4D0', pad: '#1E232B', holo: '#00E5FF', beacon: '#FF9E2C' },
        obsidian_amber: { chassis: '#2E323A', frame: '#1D2026', trim: '#D4A24C', pad: '#181A1F', holo: '#FF9E2C', beacon: '#00E5FF' },
        lunar_lab: { chassis: '#D8DFE8', frame: '#4A5464', trim: '#9AA8B8', pad: '#2E343E', holo: '#2F9BFF', beacon: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.cobalt_command;
    const holoHex = resolveHex(accentColor, pal.holo);
    const beaconHex = pal.beacon;

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.80 * S,
        tableD: 0.92 * S,
        deckH: 0.145 * S,
        rimW: 0.095 * S,
        wellDepth: 0.075 * S,
        apronH: 0.125 * S,
        legSpanX: (widthSpan * 0.5 - 0.16) * S,
        legBaseZ: 0.34 * S,
        footH: 0.042 * S,
        pedestalW: 0.34 * S,
        pedestalD: 0.36 * S,
        drawerW: 0.48 * S,
        drawerH: 0.105 * S,
        drawerD: 0.42 * S,
        drawerStroke: 0.28 * S,
        rEmitter: 0.11 * S,
        rOrbit: Math.min(widthSpan * 0.27, 0.42) * S,
        rDial: 0.036 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matChassis = makeMat('mat_holo_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.54, metalness: 0.14, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_holo_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.42, hdrMetalness: 0.78
    });
    const matTrim = makeMat('mat_holo_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_holo_rubber', 'secondary_trim', {
        color: pal.pad, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_holo_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
    });
    const matHolo = makeMat('mat_holo_proj', 'emissive_core', {
        color: holoHex, roughness: 0.14, metalness: 0.06,
        transparent: true, opacity: 0.68, depthWrite: false, side: THREE.FrontSide,
        emissive: holoHex, emissiveIntensity: nightMode ? 1.55 : 0.72,
        dayEmissive: holoHex, dayEmissiveIntensity: 0.72,
        nightEmissive: holoHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHoloCore = makeMat('mat_holo_core', 'emissive_core', {
        color: holoHex, roughness: 0.12, metalness: 0.08,
        emissive: holoHex, emissiveIntensity: nightMode ? 1.75 : 0.85,
        dayEmissive: holoHex, dayEmissiveIntensity: 0.85,
        nightEmissive: holoHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_holo_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.65,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.65,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65
    });

    const decalGridMat = makeCanvasDecal('decal_holo_grid', (ctx, w, h) => {
        ctx.fillStyle = '#0D1724';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.28)';
        ctx.lineWidth = 2;
        const step = w / 10;
        for (let i = 1; i < 10; i++) {
            ctx.beginPath(); ctx.moveTo(i * step, 14); ctx.lineTo(i * step, h - 14); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(14, i * (h / 10)); ctx.lineTo(w - 14, i * (h / 10)); ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.75)';
        ctx.lineWidth = 3;
        for (const rFrac of [0.16, 0.30, 0.42]) {
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.5, Math.min(w, h) * rFrac, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = '#7CEEFF';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('SECTOR 07 // TOPO-GRID', 24, 38, w - 48);
        ctx.fillText('LAT 03.14N  LON 101.69E', 24, h - 22, w - 48);
    }, {
        width: 512, height: 384, transparent: false, roughness: 0.32,
        dayEmissive: '#0C3B4A', dayEmissiveIntensity: 0.45,
        nightEmissive: '#00B8D4', nightEmissiveIntensity: 1.05
    });

    const decalConsoleMat = makeCanvasDecal('decal_console_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0B121D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('HOLO-SYNC ACTIVE', 26, 52, w - 52);
        const bars = [0.72, 0.45, 0.88, 0.60, 0.92, 0.52];
        bars.forEach((v, idx) => {
            const bx = 28 + idx * 74;
            const bh = Math.round(v * 115);
            ctx.fillStyle = idx === 4 ? '#FF9E2C' : '#26C6DA';
            ctx.fillRect(bx, h - 42 - bh, 46, bh);
        });
        ctx.fillStyle = '#B8E8F5';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('ALT 420M | ZOOM 2.4X', 26, h - 16, w - 52);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.25,
        dayEmissive: '#0E3545', dayEmissiveIntensity: 0.40,
        nightEmissive: '#00C4E0', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobalt_command;
        const hCol = rHex(applied.accentColor, p.holo);
        if (matByName.mat_holo_chassis) matByName.mat_holo_chassis.color.set(p.chassis);
        if (matByName.mat_holo_frame) matByName.mat_holo_frame.color.set(p.frame);
        if (matByName.mat_holo_trim) matByName.mat_holo_trim.color.set(p.trim);
        if (matByName.mat_holo_rubber) matByName.mat_holo_rubber.color.set(p.pad);
        if (matByName.mat_holo_proj) {
            matByName.mat_holo_proj.color.set(hCol);
            setDayEmissive(matByName.mat_holo_proj, hCol, 0.72);
            setNightEmissive(matByName.mat_holo_proj, hCol, 1.55);
        }
        if (matByName.mat_holo_core) {
            matByName.mat_holo_core.color.set(hCol);
            setDayEmissive(matByName.mat_holo_core, hCol, 0.85);
            setNightEmissive(matByName.mat_holo_core, hCol, 1.75);
        }
        if (matByName.mat_holo_beacon) {
            matByName.mat_holo_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_holo_beacon, p.beacon, 0.65);
            setNightEmissive(matByName.mat_holo_beacon, p.beacon, 1.65);
        }
    });

    // ---- 1. Tabletop Deck & Recessed Optical Projection Well ----
    const deckCenterY = L.tableH - L.deckH * 0.5;
    const deckFrame = markNamedPart(makeMesh(
        'table_deck_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.tableW, L.deckH, L.tableD, L.rimW, L.wellDepth, 0.014 * S, { upAxis: '+y' })),
        matChassis
    ));
    deckFrame.position.set(0, deckCenterY, 0);
    animGroup.add(deckFrame);

    // Metallic bevel trim collar wrapping the lower deck skirt
    const skirtTrim = makeMesh(
        'table_deck_skirt_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - 0.03 * S, 0.032 * S, L.tableD - 0.03 * S, 0.010 * S, 2, L.smooth)),
        matTrim
    );
    skirtTrim.position.set(0, L.tableH - L.deckH + 0.008 * S, 0);
    animGroup.add(skirtTrim);

    // Under-table optical projector chassis & structural apron
    const underY = L.tableH - L.deckH - L.apronH * 0.5 + 0.012 * S;
    const underChassis = markNamedPart(makeMesh(
        'projector_under_chassis',
        makeRoundedBox(L.tableW - 0.22 * S, L.apronH, L.tableD - 0.20 * S, 0.018 * S, 2, L.smooth, 0.94),
        matFrame
    ));
    underChassis.position.set(0, underY, -0.02 * S);
    animGroup.add(underChassis);

    // Recessed well optical grid floor + 512px topographic decal
    const wellW = L.tableW - L.rimW * 2 - 0.016 * S;
    const wellD = L.tableD - L.rimW * 2 - 0.016 * S;
    const wellFloorY = L.tableH - L.wellDepth + 0.006 * S;
    const wellGridPlate = markNamedPart(makeMesh(
        'well_grid_plate',
        makeRoundedBox(wellW, 0.012 * S, wellD, 0.004 * S, 1, 2.5),
        matFrame
    ));
    wellGridPlate.position.set(0, wellFloorY, 0);
    animGroup.add(wellGridPlate);
    mountSurfaceDecal('decal_well_grid', wellGridPlate, decalGridMat, [wellW * 0.94, wellD * 0.92], {
        face: '+y', surfaceOffset: 0.0045 * S
    });

    // Central sunken optical emitter lens bezel & glowing core
    const bezelGeo = makeLatheProfile([
        [0, 0], [L.rEmitter * 1.15, 0], [L.rEmitter * 1.08, 0.018 * S],
        [L.rEmitter * 0.78, 0.024 * S], [0, 0.024 * S]
    ], 18);
    const emitterBezel = markNamedPart(makeMesh('optical_emitter_bezel', bezelGeo, matTrim));
    emitterBezel.position.set(0, wellFloorY + 0.004 * S, 0);
    const emitterLensGeo = makeLatheProfile([
        [0, 0], [L.rEmitter * 0.72, 0], [L.rEmitter * 0.66, 0.016 * S], [0, 0.020 * S]
    ], 16);
    const emitterLens = makeMesh('optical_emitter_lens', emitterLensGeo, matHoloCore, false);
    emitterLens.position.set(0, wellFloorY + 0.012 * S, 0);
    animGroup.add(emitterBezel, emitterLens);
    bezelGeo.dispose(); emitterLensGeo.dispose();

    // Four corner micro-projector emitter pods inside the well
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * (wellW * 0.5 - 0.045 * S);
            const pz = sz * (wellD * 0.5 - 0.045 * S);
            const pod = makeMesh(`well_emitter_pod_${tag}`, makeRoundedBox(0.055 * S, 0.036 * S, 0.055 * S, 0.008 * S, 1, 2.5), matTrim);
            pod.position.set(px, wellFloorY + 0.016 * S, pz);
            pod.rotation.y = Math.atan2(-px, -pz);
            const lens = makeMesh(`well_emitter_led_${tag}`, new THREE.SphereGeometry(0.012 * S, 8, 6), matHoloCore, false);
            lens.position.set(px - sx * 0.018 * S, wellFloorY + 0.024 * S, pz - sz * 0.018 * S);
            animGroup.add(pod, lens);
        }
    }

    // Flush optical glass platen cover seated inside well rim
    const wellGlass = markNamedPart(makeMesh(
        'well_glass_cover',
        makeRoundedBox(wellW + 0.006 * S, 0.010 * S, wellD + 0.006 * S, 0.004 * S, 1, 2.6),
        matGlass, false
    ));
    wellGlass.position.set(0, L.tableH - 0.016 * S, 0);
    animGroup.add(wellGlass);

    // ---- 2. Heavy Sculpted Pedestal Base & Splayed Tactical Legs ----
    const legTopY = L.tableH - L.deckH - 0.01 * S;
    const legHeight = legTopY - L.footH;
    const legProfile = [
        [-0.08 * S, 0], [0.08 * S, 0], [0.11 * S, legHeight * 0.45],
        [0.09 * S, legHeight], [-0.09 * S, legHeight], [-0.11 * S, legHeight * 0.45]
    ];
    const legGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(legProfile, 0.075 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2 }));

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const lx = sx * L.legSpanX;
        const footSkid = markNamedPart(makeMesh(
            `table_foot_skid_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footH, L.legBaseZ * 2, 0.012 * S, 2, L.smooth)),
            matFrame
        ));
        footSkid.position.set(lx, L.footH * 0.5 + 0.012 * S, 0);
        animGroup.add(footSkid);

        for (const sz of [-1, 1]) {
            const pad = makeMesh(
                `table_rubber_pad_${tag}_${sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(0.11 * S, 0.016 * S, 0.14 * S, 0.005 * S, 1, 2.5),
                matRubber
            );
            pad.position.set(lx, 0.008 * S, sz * (L.legBaseZ - 0.09 * S));
            animGroup.add(pad);
        }

        const legCol = markNamedPart(makeMesh(`table_leg_column_${tag}`, legGeo, matChassis));
        legCol.position.set(lx, L.footH, 0);
        animGroup.add(legCol);

        makeStrutBetween(`leg_brace_f_${tag}`, [lx, L.footH + 0.02 * S, L.legBaseZ * 0.72], [lx, legTopY - 0.04 * S, 0.12 * S], 0.020 * S, matTrim, { parent: animGroup, embed: 0.018 * S });
        makeStrutBetween(`leg_brace_b_${tag}`, [lx, L.footH + 0.02 * S, -L.legBaseZ * 0.72], [lx, legTopY - 0.04 * S, -0.12 * S], 0.020 * S, matTrim, { parent: animGroup, embed: 0.018 * S });
    }
    legGeo.dispose();

    // Central power core pedestal & horizontal structural crossbeam
    const crossbeam = markNamedPart(makeMesh(
        'table_lower_crossbeam',
        makeRoundedBox(L.legSpanX * 2 + 0.04 * S, 0.068 * S, 0.15 * S, 0.012 * S, 2, L.smooth),
        matFrame
    ));
    crossbeam.position.set(0, 0.14 * S, -0.02 * S);
    const centerPedestal = markNamedPart(makeMesh(
        'table_center_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, legTopY - 0.10 * S, L.pedestalD, 0.020 * S, 2, L.smooth, 0.92)),
        matChassis
    ));
    centerPedestal.position.set(0, 0.10 * S + (legTopY - 0.10 * S) * 0.5, -0.04 * S);
    const coreStatusRing = makeMesh(
        'pedestal_status_ring',
        makeRoundedBox(L.pedestalW + 0.014 * S, 0.020 * S, L.pedestalD + 0.014 * S, 0.006 * S, 1, 2.5),
        matHoloCore, false
    );
    coreStatusRing.position.set(0, 0.34 * S, -0.04 * S);
    animGroup.add(crossbeam, centerPedestal, coreStatusRing);

    // ---- 3. Front Operator Control Console & 512px Telemetry Displays ----
    const frontConsoleZ = L.tableD * 0.5 + 0.032 * S;
    const frontPod = markNamedPart(makeMesh(
        'front_control_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW * 0.62, 0.068 * S, 0.125 * S, 0.012 * S, 2, L.smooth)),
        matFrame
    ));
    frontPod.position.set(0, L.tableH - 0.048 * S, frontConsoleZ);
    frontPod.rotation.x = 0.24;
    animGroup.add(frontPod);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const screenBezel = makeMesh(
            `console_screen_bezel_${tag}`,
            makeRoundedBox(L.tableW * 0.21, 0.016 * S, 0.088 * S, 0.005 * S, 1, 2.5),
            matTrim
        );
        screenBezel.position.set(sx * L.tableW * 0.17, 0.036 * S, 0.004 * S);
        frontPod.add(screenBezel);
        mountSurfaceDecal(`decal_console_screen_${tag}`, screenBezel, decalConsoleMat, [L.tableW * 0.19, 0.074 * S], {
            face: '+y', surfaceOffset: 0.0045 * S, parent: screenBezel
        });
    }

    const dialGeo = makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial * 0.94, 0.022 * S], [L.rDial * 0.72, 0.026 * S], [0, 0.026 * S]
    ], 16);
    const mainDial = markNamedPart(makeMesh('console_holo_dial', dialGeo, matTrim));
    mainDial.position.set(0, 0.030 * S, 0.004 * S);
    const dialLed = makeMesh('console_dial_led', new THREE.TorusGeometry(L.rDial * 0.76, 0.004 * S, 6, 16), matHoloCore, false);
    dialLed.rotation.x = Math.PI * 0.5;
    dialLed.position.set(0, 0.056 * S, 0.004 * S);
    frontPod.add(mainDial, dialLed);
    dialGeo.dispose();

    // ---- 4. Openable Tactical Data Drawer (prismatic_slide) ----
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, underY, L.tableD * 0.5 - 0.09 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'tactical_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }),
        matFrame
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'tactical_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.012 * S, 0.026 * S, 0.008 * S, 2, L.smooth)),
        matChassis
    );
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh(
        'tactical_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.5)),
        matTrim
    );
    drawerPull.position.set(0, 0, 0.028 * S);
    const datapad = makeMesh(
        'drawer_tactical_datapad',
        makeRoundedBox(0.18 * S, 0.014 * S, 0.24 * S, 0.005 * S, 1, 2.5),
        matTrim
    );
    datapad.position.set(-0.08 * S, -L.drawerH * 0.26, -L.drawerD * 0.48);
    datapad.rotation.y = 0.08;
    const holoCartridge = makeMesh(
        'drawer_holo_cartridge',
        makeRoundedBox(0.075 * S, 0.022 * S, 0.095 * S, 0.006 * S, 1, 2.5),
        matHoloCore, false
    );
    holoCartridge.position.set(0.11 * S, -L.drawerH * 0.22, -L.drawerD * 0.46);
    drawerOff.add(drawerBox, drawerFront, drawerPull, datapad, holoCartridge);

    // ---- 5. Rear Service Bay, Louver Vents & Braided Power Conduits (-Z Polish) ----
    const rearBay = markNamedPart(makeMesh(
        'rear_service_bay',
        makeRecessedPanel(L.tableW * 0.48, L.apronH * 0.88, 0.048 * S, 0.018 * S, 0.028 * S, 0.006 * S),
        matChassis
    ));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, underY, -L.tableD * 0.5 + 0.09 * S);
    animGroup.add(rearBay);

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(
            `rear_vent_louver_${i + 1}`,
            makeRoundedBox(L.tableW * 0.34, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.5),
            matTrim
        );
        louver.position.set(0, underY - 0.030 * S + i * 0.020 * S, -L.tableD * 0.5 + 0.082 * S);
        animGroup.add(louver);
    }

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const conduitGeo = makeTaperedTube([
            [sx * 0.14 * S, underY - 0.02 * S, -L.tableD * 0.5 + 0.12 * S],
            [sx * 0.19 * S, underY - 0.14 * S, -L.tableD * 0.5 + 0.07 * S],
            [sx * 0.12 * S, 0.28 * S, -L.pedestalD * 0.5 - 0.01 * S]
        ], 0.015 * S, 12, 8);
        const conduit = makeMesh(`rear_power_conduit_${tag}`, conduitGeo, matRubber);
        animGroup.add(conduit);
        conduitGeo.dispose();
    }

    // ---- 6. Optional Side Telemetry Wings & Asymmetric Sensor Mast (hasSideConsoles) ----
    if (hasSideConsoles) {
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const wingX = sx * (L.tableW * 0.5 + 0.095 * S);
            const wingTray = markNamedPart(makeMesh(
                `side_telemetry_wing_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.036 * S, 0.44 * S, 0.010 * S, 2, L.smooth)),
                matChassis
            ));
            wingTray.position.set(wingX, L.tableH - 0.042 * S, 0.02 * S);
            wingTray.rotation.z = -sx * 0.16;
            const wingAccent = makeMesh(
                `side_wing_led_${tag}`,
                makeRoundedBox(0.016 * S, 0.010 * S, 0.32 * S, 0.003 * S, 1, 2.5),
                matHoloCore, false
            );
            wingAccent.position.set(sx * 0.068 * S, 0.018 * S, 0);
            wingTray.add(wingAccent);
            animGroup.add(wingTray);

            makeStrutBetween(`side_wing_strut_f_${tag}`, [sx * (L.tableW * 0.5 - 0.04 * S), L.tableH - L.deckH, 0.16 * S], [wingX, L.tableH - 0.055 * S, 0.16 * S], 0.014 * S, matTrim, { parent: animGroup, embed: 0.014 * S });
            makeStrutBetween(`side_wing_strut_b_${tag}`, [sx * (L.tableW * 0.5 - 0.04 * S), L.tableH - L.deckH, -0.12 * S], [wingX, L.tableH - 0.055 * S, -0.12 * S], 0.014 * S, matTrim, { parent: animGroup, embed: 0.014 * S });
        }

        // Asymmetric corner holographic calibration sensor mast (-X, -Z)
        const mastX = -L.tableW * 0.5 + 0.055 * S;
        const mastZ = -L.tableD * 0.5 + 0.055 * S;
        const mastBase = makeMesh('sensor_mast_base', makeRoundedBox(0.075 * S, 0.034 * S, 0.075 * S, 0.008 * S, 1, 2.5), matFrame);
        mastBase.position.set(mastX, L.tableH + 0.014 * S, mastZ);
        animGroup.add(mastBase);
        makeStrutBetween('sensor_mast_arm_low', [mastX, L.tableH + 0.025 * S, mastZ], [mastX - 0.03 * S, L.tableH + 0.24 * S, mastZ - 0.03 * S], 0.012 * S, matTrim, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween('sensor_mast_arm_up', [mastX - 0.03 * S, L.tableH + 0.24 * S, mastZ - 0.03 * S], [mastX + 0.07 * S, L.tableH + 0.34 * S, mastZ + 0.07 * S], 0.010 * S, matTrim, { parent: animGroup, embed: 0.012 * S });
        const sensorHead = markNamedPart(makeMesh('sensor_scanner_head', makeRoundedBox(0.068 * S, 0.042 * S, 0.088 * S, 0.009 * S, 2, 2.4), matChassis));
        sensorHead.position.set(mastX + 0.085 * S, L.tableH + 0.34 * S, mastZ + 0.085 * S);
        sensorHead.lookAt(0, L.tableH + 0.14 * S, 0);
        const sensorEye = makeMesh('sensor_scanner_eye', new THREE.SphereGeometry(0.016 * S, 10, 8), matBeacon, false);
        sensorEye.position.set(0, 0, 0.044 * S);
        sensorHead.add(sensorEye);
        animGroup.add(sensorHead);
    }

    // ---- 7. 3D Holographic Terrain Map & Orbital Scan Rings (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.tableH + 0.022 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.65 }
    }));

    const contour1Pts = [
        [-0.24 * S, -0.14 * S], [-0.08 * S, -0.22 * S], [0.16 * S, -0.18 * S],
        [0.26 * S, -0.02 * S], [0.20 * S, 0.17 * S], [-0.04 * S, 0.21 * S], [-0.22 * S, 0.11 * S]
    ];
    const contour2Pts = [
        [-0.16 * S, -0.09 * S], [-0.04 * S, -0.14 * S], [0.11 * S, -0.11 * S],
        [0.17 * S, 0.02 * S], [0.10 * S, 0.12 * S], [-0.08 * S, 0.13 * S], [-0.15 * S, 0.04 * S]
    ];
    const holoTier1 = markNamedPart(makeMesh(
        'holo_terrain_tier_1',
        makeBeveledExtrude(contour1Pts, 0.018 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.03 * S }),
        matHolo, false
    ));
    holoTier1.position.set(0, 0.028 * S, 0);
    holoTier1.userData.allowFloat = true;

    const holoTier2 = makeMesh(
        'holo_terrain_tier_2',
        makeBeveledExtrude(contour2Pts, 0.022 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.024 * S }),
        matHolo, false
    );
    holoTier2.position.set(0.01 * S, 0.056 * S, -0.01 * S);
    holoTier2.userData.allowFloat = true;

    const peakGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.095 * S, {
        wSeg: 10, hSeg: 7, amp: 0.16, freq: 2.2, scaleX: 1.15, scaleY: 1.35, scaleZ: 0.95, seed: 42
    })));
    const holoPeak = markNamedPart(makeMesh('holo_mountain_peak', peakGeo, matHoloCore, false));
    holoPeak.position.set(-0.02 * S, 0.115 * S, -0.015 * S);
    holoPeak.userData.allowFloat = true;
    peakGeo.dispose();

    const orbitPts = [];
    const orbitSegs = 24;
    for (let i = 0; i < orbitSegs; i++) {
        const a = (i / orbitSegs) * Math.PI * 2;
        orbitPts.push([Math.cos(a) * L.rOrbit, 0.095 * S, Math.sin(a) * L.rOrbit]);
    }
    const orbitRingGeo = makeTaperedTube(orbitPts, 0.006 * S, 36, 8, { closed: true, profile: 'd_trim' });
    const holoOrbitRing = markNamedPart(makeMesh('holo_orbit_ring', orbitRingGeo, matHoloCore, false));
    holoOrbitRing.userData.allowFloat = true;
    orbitRingGeo.dispose();

    corePivot.add(holoTier1, holoTier2, holoPeak, holoOrbitRing);

    const beaconCoords = [
        [0.11 * S, 0.125 * S, 0.06 * S],
        [-0.12 * S, 0.105 * S, 0.08 * S],
        [0.05 * S, 0.135 * S, -0.10 * S]
    ];
    beaconCoords.forEach(([bx, by, bz], idx) => {
        const pin = makeMesh(`holo_beacon_pin_${idx + 1}`, new THREE.OctahedronGeometry(0.016 * S, 0), matBeacon, false);
        pin.position.set(bx, by, bz);
        pin.userData.allowFloat = true;
        const stem = makeMesh(`holo_beacon_stem_${idx + 1}`, new THREE.CylinderGeometry(0.003 * S, 0.003 * S, 0.048 * S, 6), matBeacon, false);
        stem.position.set(bx, by - 0.026 * S, bz);
        stem.userData.allowFloat = true;
        corePivot.add(pin, stem);
    });

    if (hasSideConsoles) {
        const upperRingPts = [];
        for (let i = 0; i < 20; i++) {
            const a = (i / 20) * Math.PI * 2;
            upperRingPts.push([Math.cos(a) * L.rOrbit * 0.68, 0.195 * S, Math.sin(a) * L.rOrbit * 0.68]);
        }
        const upperRingGeo = makeTaperedTube(upperRingPts, 0.0045 * S, 28, 6, { closed: true, profile: 'round' });
        const upperRing = makeMesh('holo_upper_scan_ring', upperRingGeo, matHolo, false);
        upperRing.rotation.z = 0.14;
        upperRing.userData.allowFloat = true;
        corePivot.add(upperRing);
        upperRingGeo.dispose();
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', corePivot, [0, 0.24 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([deckFrame, underChassis, frontPod], { name: 'col_holo_table_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([centerPedestal, crossbeam], { name: 'col_holo_table_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([drawerBox, drawerFront], { name: 'col_holo_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}