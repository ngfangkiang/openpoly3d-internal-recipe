// Asset: library_computer_station | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'library_computer_station',
    name: 'Library Computer Station',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'computer_terminal', 'surface_placement'],
    sceneTags: ['library', 'computer', 'carrel', 'desk', 'campus', 'workstation', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_library', options: ['oak_library', 'campus_birch', 'civic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.30, min: 1.10, max: 1.50, step: 0.10 },
        hasOverheadShelf: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Oak Carrel', values: { colorway: 'oak_library', accentColor: '', widthSpan: 1.30, hasOverheadShelf: true, openAmount: 0.2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Birch Terminal', values: { colorway: 'campus_birch', accentColor: '', widthSpan: 1.10, hasOverheadShelf: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Civic Workstation', values: { colorway: 'civic_slate', accentColor: '', widthSpan: 1.50, hasOverheadShelf: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late-Night Study Lamp', values: { colorway: 'oak_library', accentColor: '#FF9E2C', widthSpan: 1.30, hasOverheadShelf: true, openAmount: 0.6, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Top Birch Desk', values: { colorway: 'campus_birch', accentColor: '#00E5FF', widthSpan: 1.40, hasOverheadShelf: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['library_study_chair', 'library_book_return_kiosk', 'campus_wooden_bookshelf', 'study_carrel_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_library', 'campus_birch', 'civic_slate'], 'oak_library');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.10, 1.50, 1.30);
    const hasOverheadShelf = options.hasOverheadShelf !== undefined ? Boolean(options.hasOverheadShelf) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasOverheadShelf, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_library: {
            wood: '#9A6B3E', woodDark: '#6E4826', felt: '#3D5A52', frame: '#343B46',
            tech: '#2B313B', keycap: '#DCE3EA', brass: '#D4A24C', screen: '#38BDF8', glow: '#FF9E2C'
        },
        campus_birch: {
            wood: '#D6B68B', woodDark: '#9D7B52', felt: '#355B8C', frame: '#485260',
            tech: '#374151', keycap: '#EEF3F7', brass: '#B8C4D0', screen: '#22D3EE', glow: '#FFF0A8'
        },
        civic_slate: {
            wood: '#565F6D', woodDark: '#3B424E', felt: '#7C3E4A', frame: '#232830',
            tech: '#1E232B', keycap: '#CFD7E0', brass: '#C6D0DB', screen: '#00E5FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_library;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        deskW: widthSpan * S,
        deskH: 0.75 * S,
        deskD: 0.78 * S,
        topThick: 0.048 * S,
        gableThick: 0.042 * S,
        footH: 0.045 * S,
        carrelH: 0.44 * S,
        carrelThick: 0.032 * S,
        shelfY: 0.75 * S + 0.34 * S,
        shelfD: 0.24 * S,
        shelfThick: 0.028 * S,
        trayW: Math.min(0.64, widthSpan * 0.50) * S,
        trayD: 0.28 * S,
        trayThick: 0.020 * S,
        trayY: 0.75 * S - 0.048 * S - 0.058 * S,
        trayStroke: 0.24 * S,
        monW: 0.54 * S,
        monH: 0.34 * S,
        monD: 0.034 * S,
        monInnerW: 0.49 * S,
        monInnerH: 0.29 * S,
        monPivotY: 0.75 * S + 0.24 * S,
        monZ: -0.15 * S,
        cpuW: 0.19 * S,
        cpuH: 0.40 * S,
        cpuD: 0.42 * S,
        hasOverheadShelf
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matWood = makeMat('mat_carrel_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_carrel_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matFelt = makeMat('mat_carrel_felt', 'cloth_accent', { color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matFrame = makeMat('mat_steel_frame', 'metal_hardware', { color: pal.frame, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matTech = makeMat('mat_tech_shell', 'primary_surface', { color: pal.tech, roughness: 0.42, metalness: 0.08 });
    const matKeys = makeMat('mat_keycaps', 'secondary_trim', { color: pal.keycap, roughness: 0.50, metalness: 0.04 });
    const matGlass = makeMat('mat_screen_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.22, depthWrite: false });
    const matBookRed = makeMat('mat_book_red', 'cloth_accent', { color: '#B83B4B', roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matBookBlue = makeMat('mat_book_blue', 'cloth_accent', { color: '#2F63A8', roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matBookGreen = makeMat('mat_book_green', 'cloth_accent', { color: '#3B7D56', roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matPages = makeMat('mat_book_pages', 'secondary_trim', { color: '#F3EAD8', roughness: 0.90, metalness: 0.0 });
    const matGlow = makeMat('mat_station_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matPowerLed = makeMat('mat_power_led', 'emissive_core', {
        color: '#22C55E', roughness: 0.14, metalness: 0.05,
        emissive: '#22C55E', emissiveIntensity: nightMode ? 1.40 : 0.45,
        dayEmissive: '#22C55E', dayEmissiveIntensity: 0.45,
        nightEmissive: '#22C55E', nightEmissiveIntensity: 1.40
    });

    const matScreenDecal = makeCanvasDecal('decal_opac_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E3A5F';
        ctx.fillRect(0, 0, w, 46);
        ctx.fillStyle = '#38BDF8';
        ctx.fillRect(16, 12, 22, 22);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('OPAC LIBRARY CATALOG', 50, 30, w - 70);
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(20, 62, w - 40, 34);
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 2;
        ctx.strokeRect(20, 62, w - 40, 34);
        ctx.fillStyle = '#94A3B8';
        ctx.font = '15px sans-serif';
        ctx.fillText('Search title, author, ISBN, or Dewey class...', 32, 84, w - 120);
        ctx.fillStyle = '#0284C7';
        ctx.fillRect(w - 94, 66, 68, 26);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 13px sans-serif';
        ctx.fillText('FIND', w - 76, 84, 50);
        const rows = [
            ['QA76.7', 'Procedural 3D Systems', 'SHELF A2'],
            ['Z678.9', 'Digital Archive Guide', 'SHELF B4'],
            ['NA2750', 'Civic Library Design', 'AVAILABLE']
        ];
        rows.forEach((row, idx) => {
            const ry = 114 + idx * 54;
            ctx.fillStyle = idx === 0 ? '#1B2D45' : '#162032';
            ctx.fillRect(20, ry, w - 40, 44);
            ctx.fillStyle = '#38BDF8';
            ctx.font = 'bold 14px monospace';
            ctx.fillText(row[0], 32, ry + 27, 84);
            ctx.fillStyle = '#E2E8F0';
            ctx.font = '15px sans-serif';
            ctx.fillText(row[1], 122, ry + 27, 220);
            ctx.fillStyle = '#22C55E';
            ctx.font = 'bold 13px sans-serif';
            ctx.fillText(row[2], w - 124, ry + 27, 94);
        });
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(0, h - 28, w, 28);
        ctx.fillStyle = '#94A3B8';
        ctx.font = '12px monospace';
        ctx.fillText('STATION LIB-04  |  STATUS: ONLINE  |  PRESS F1 FOR HELP', 20, h - 10, w - 40);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.16, metalness: 0.04,
        emissive: pal.screen, emissiveIntensity: nightMode ? 1.05 : 0.34,
        dayEmissive: pal.screen, dayEmissiveIntensity: 0.34,
        nightEmissive: pal.screen, nightEmissiveIntensity: 1.05
    });

    const matPlaqueDecal = makeCanvasDecal('decal_station_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#1E242D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('LIB-04', w * 0.5, 68, w - 36);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('CATALOG TERMINAL', w * 0.5, 102, w - 36);
    }, { width: 256, height: 128, transparent: false, roughness: 0.30, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_library;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_carrel_wood) matByName.mat_carrel_wood.color.set(p.wood);
        if (matByName.mat_carrel_wood_dark) matByName.mat_carrel_wood_dark.color.set(p.woodDark);
        if (matByName.mat_carrel_felt) matByName.mat_carrel_felt.color.set(p.felt);
        if (matByName.mat_steel_frame) matByName.mat_steel_frame.color.set(p.frame);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_tech_shell) matByName.mat_tech_shell.color.set(p.tech);
        if (matByName.mat_keycaps) matByName.mat_keycaps.color.set(p.keycap);
        if (matByName.mat_station_glow) {
            matByName.mat_station_glow.color.set(g);
            setDayEmissive(matByName.mat_station_glow, g, 0.28);
            setNightEmissive(matByName.mat_station_glow, g, 1.55);
        }
        if (matByName.decal_opac_screen) {
            setDayEmissive(matByName.decal_opac_screen, p.screen, 0.34);
            setNightEmissive(matByName.decal_opac_screen, p.screen, 1.05);
        }
    });

    // Primary Desk Tabletop & Side Gables
    const topMesh = markNamedPart(makeMesh('desk_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.014 * S, 2, smooth)), matWood));
    topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const gableH = L.deskH - L.topThick - L.footH + 0.016 * S;
    const gableD = L.deskD - 0.06 * S;
    const gableX = L.deskW * 0.5 - L.gableThick * 0.5 - 0.025 * S;
    const gableY = L.footH + gableH * 0.5 - 0.008 * S;
    const gableL = markNamedPart(makeMesh('desk_gable_l', makeRoundedBox(L.gableThick, gableH, gableD, 0.010 * S, 2, smooth), matWoodDark));
    gableL.position.set(gableX, gableY, 0);
    const gableR = markNamedPart(makeMesh('desk_gable_r', makeRoundedBox(L.gableThick, gableH, gableD, 0.010 * S, 2, smooth), matWoodDark));
    gableR.position.set(-gableX, gableY, 0);
    animGroup.add(gableL, gableR);

    const footGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.030 * S, 0.012 * S], [0.020 * S, 0.022 * S],
        [0.020 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`desk_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFrame);
            foot.position.set(sx * gableX, 0, sz * (gableD * 0.5 - 0.08 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // Rear Modesty Panel, Service Louvers & Cable Management Tray (BACK 3/4 Detail)
    const innerSpanW = L.deskW - L.gableThick * 2 - 0.05 * S;
    const modestyH = 0.44 * S;
    const modestyY = L.deskH - L.topThick - modestyH * 0.5 + 0.006 * S;
    const modestyZ = -L.deskD * 0.5 + 0.08 * S;
    const modestyBack = markNamedPart(makeMesh('desk_modesty_back', makeRecessedPanel(innerSpanW + 0.02 * S, modestyH, 0.034 * S, 0.035 * S, 0.014 * S, 0.006 * S), matWoodDark));
    modestyBack.rotation.y = Math.PI;
    modestyBack.position.set(0, modestyY, modestyZ);
    const cableTray = markNamedPart(makeMesh('desk_cable_tray', makeRecessedPanel(innerSpanW * 0.68, 0.085 * S, 0.10 * S, 0.012 * S, 0.068 * S, 0.005 * S, { upAxis: '+y' }), matFrame));
    cableTray.position.set(0, modestyY + 0.08 * S, modestyZ - 0.055 * S);
    const powerBox = makeMesh('desk_rear_power_box', makeRoundedBox(0.24 * S, 0.055 * S, 0.048 * S, 0.008 * S, 1, 2.5), matTech);
    powerBox.position.set(-innerSpanW * 0.22, modestyY - 0.08 * S, modestyZ - 0.028 * S);
    animGroup.add(modestyBack, cableTray, powerBox);
    makeStrutBetween('desk_rear_stretcher', [-gableX, 0.14 * S, modestyZ + 0.04 * S], [gableX, 0.14 * S, modestyZ + 0.04 * S], 0.015 * S, matFrame, { parent: animGroup, embed: 0.015 * S });

    // Privacy Carrel Surround & Acoustic Felt Pinboard
    const carrelY = L.deskH + L.carrelH * 0.5 - 0.012 * S;
    const carrelBackZ = -L.deskD * 0.5 + L.carrelThick * 0.5 + 0.014 * S;
    const carrelBack = markNamedPart(makeMesh('carrel_back_wall', makeRoundedBox(L.deskW - 0.024 * S, L.carrelH, L.carrelThick, 0.010 * S, 2, smooth), matWood));
    carrelBack.position.set(0, carrelY, carrelBackZ);
    const wingD = L.deskD * 0.72;
    const wingX = L.deskW * 0.5 - L.carrelThick * 0.5 - 0.014 * S;
    const wingZ = carrelBackZ + wingD * 0.5 - L.carrelThick * 0.35;
    const wingL = markNamedPart(makeMesh('carrel_wing_l', makeRoundedBox(L.carrelThick, L.carrelH - 0.008 * S, wingD, 0.010 * S, 2, smooth), matWood));
    wingL.position.set(wingX, carrelY - 0.004 * S, wingZ);
    const wingR = markNamedPart(makeMesh('carrel_wing_r', makeRoundedBox(L.carrelThick, L.carrelH - 0.008 * S, wingD, 0.010 * S, 2, smooth), matWood));
    wingR.position.set(-wingX, carrelY - 0.004 * S, wingZ);
    const feltBoard = markNamedPart(makeMesh('carrel_felt_board', makeRoundedBox(innerSpanW - 0.06 * S, L.carrelH * 0.68, 0.016 * S, 0.006 * S, 1, 2.5), matFelt));
    feltBoard.position.set(0, L.deskH + L.carrelH * 0.44, carrelBackZ + L.carrelThick * 0.5 + 0.006 * S);
    animGroup.add(carrelBack, wingL, wingR, feltBoard);

    // Rear Carrel Trim Bar (adds back-view architectural polish)
    const rearTrimBar = makeMesh('carrel_rear_trim_bar', makeRoundedBox(L.deskW - 0.10 * S, 0.036 * S, 0.018 * S, 0.006 * S, 1, 2.5), matBrass);
    rearTrimBar.position.set(0, L.deskH + L.carrelH - 0.045 * S, carrelBackZ - L.carrelThick * 0.5 - 0.006 * S);
    animGroup.add(rearTrimBar);

    // Station Number Plaque (proud via mountOnBounds + mountSurfaceDecal)
    const plaqueFrame = markNamedPart(makeMesh('station_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.072 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, wingL, '+z', 0.002 * S, [0, L.carrelH * 0.30, 0], animGroup);
    mountSurfaceDecal('station_plaque_decal', plaqueFrame, matPlaqueDecal, [0.126 * S, 0.058 * S], { face: '+z', surfaceOffset: 0.0045 * S });

    // Desk Grommet & Felt Desk Mat
    const grommetGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.010 * S], [0.024 * S, 0.010 * S], [0.024 * S, 0.003 * S], [0, 0.003 * S]], 12);
    const grommet = makeMesh('desk_cable_grommet', grommetGeo, matFrame);
    grommet.position.set(L.deskW * 0.26, L.deskH - 0.002 * S, -L.deskD * 0.26);
    grommetGeo.dispose();
    const deskPad = makeMesh('desk_writing_pad', makeRoundedBox(L.deskW * 0.46, 0.008 * S, 0.30 * S, 0.004 * S, 1, 2.6), matFelt);
    deskPad.position.set(-0.04 * S, L.deskH + 0.004 * S, 0.14 * S);
    animGroup.add(grommet, deskPad);

    // Articulated Monitor Stand & Tilting OPAC Display (rigid_pivot)
    const monBase = markNamedPart(makeMesh('monitor_stand_base', makeRoundedBox(0.22 * S, 0.018 * S, 0.18 * S, 0.008 * S, 2, 2.5), matFrame));
    monBase.position.set(-0.04 * S, L.deskH + 0.009 * S, L.monZ);
    const monPillar = makeMesh('monitor_stand_pillar', makeRoundedBox(0.052 * S, 0.24 * S, 0.036 * S, 0.010 * S, 2, 2.5), matFrame);
    monPillar.position.set(-0.04 * S, L.deskH + 0.13 * S, L.monZ - 0.042 * S);
    animGroup.add(monBase, monPillar);

    const monPivot = markNamedPart(mountPivotAtLocal('monitor_tilt_pivot', animGroup, [-0.04 * S, L.monPivotY, L.monZ - 0.01 * S], {
        role: 'monitor_tilt', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-18, 20] }, defaultOpenRatio: openAmount
    }));
    const monOff = makeOffsetGroup(monPivot, 'monitor_tilt_offset', { rot: [-0.06 - openAmount * 0.12, 0, 0] });
    const monBezel = markNamedPart(makeMesh('monitor_bezel', makeRecessedPanel(L.monW, L.monH, L.monD, 0.022 * S, 0.012 * S, 0.008 * S, { face: '+z' }), matTech));
    monBezel.position.set(0, 0.03 * S, 0.018 * S);
    const screenBacking = makeMesh('monitor_screen_backing', makeRoundedBox(L.monInnerW, L.monInnerH, 0.008 * S, 0.002 * S, 1, 2.6), matTech, false);
    screenBacking.position.set(0, 0.03 * S, 0.025 * S);
    const screenGlass = makeMesh('monitor_screen_glass', makeRoundedBox(L.monInnerW - 0.004 * S, L.monInnerH - 0.004 * S, 0.004 * S, 0.001 * S, 1, 2.6), matGlass, false);
    screenGlass.position.set(0, 0.03 * S, 0.034 * S);
    const monVesa = makeMesh('monitor_rear_vesa', makeRoundedBox(0.18 * S, 0.14 * S, 0.028 * S, 0.008 * S, 2, 2.5), matFrame);
    monVesa.position.set(0, 0.02 * S, -0.004 * S);
    const monLed = makeMesh('monitor_power_led', makeRoundedBox(0.016 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.6), matPowerLed, false);
    monLed.position.set(L.monW * 0.38, 0.03 * S - L.monH * 0.45, 0.036 * S);
    monOff.add(monBezel, screenBacking, screenGlass, monVesa, monLed);
    mountSurfaceDecal('monitor_screen_decal', screenBacking, matScreenDecal, [L.monInnerW - 0.008 * S, L.monInnerH - 0.008 * S], { face: '+z', surfaceOffset: 0.0045 * S });

    // Sliding Keyboard Tray (prismatic_slide) + Keyboard & Mouse
    const trayX = -0.04 * S;
    const trayRestZ = L.deskD * 0.5 - L.trayD * 0.5 - 0.04 * S;
    const trayPivot = markNamedPart(mountPivotAtLocal('keyboard_tray_pivot', animGroup, [trayX, L.trayY, trayRestZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'keyboard_tray_offset', { pos: [0, 0, openAmount * L.trayStroke] });
    const trayBoard = markNamedPart(makeMesh('keyboard_tray_board', makeRoundedBox(L.trayW, L.trayThick, L.trayD, 0.008 * S, 2, smooth), matWoodDark));
    const kbBody = markNamedPart(makeMesh('keyboard_body', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.018 * S, 0.14 * S, 0.006 * S, 2, 2.5)), matTech));
    kbBody.position.set(-0.08 * S, L.trayThick * 0.5 + 0.009 * S, -0.01 * S);
    kbBody.rotation.x = 0.08;
    const kbKeysMain = makeMesh('keyboard_keybank_main', makeRoundedBox(0.26 * S, 0.010 * S, 0.095 * S, 0.003 * S, 1, 2.6), matKeys);
    kbKeysMain.position.set(-0.115 * S, L.trayThick * 0.5 + 0.019 * S, -0.015 * S);
    kbKeysMain.rotation.x = 0.08;
    const kbKeysNum = makeMesh('keyboard_keybank_num', makeRoundedBox(0.068 * S, 0.010 * S, 0.095 * S, 0.003 * S, 1, 2.6), matKeys);
    kbKeysNum.position.set(0.058 * S, L.trayThick * 0.5 + 0.019 * S, -0.015 * S);
    kbKeysNum.rotation.x = 0.08;
    const mouseBody = markNamedPart(makeMesh('mouse_body', makeRoundedBox(0.062 * S, 0.026 * S, 0.102 * S, 0.016 * S, 2, 2.2), matTech));
    mouseBody.position.set(0.20 * S, L.trayThick * 0.5 + 0.013 * S, 0.01 * S);
    const mouseWheel = makeMesh('mouse_wheel', makeRoundedBox(0.008 * S, 0.010 * S, 0.020 * S, 0.003 * S, 1, 2.5), matBrass);
    mouseWheel.position.set(0.20 * S, L.trayThick * 0.5 + 0.024 * S, -0.018 * S);
    trayOff.add(trayBoard, kbBody, kbKeysMain, kbKeysNum, mouseBody, mouseWheel);

    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`tray_slide_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.056 * S, L.trayD + 0.08 * S, 0.004 * S, 1, 2.6), matFrame);
        rail.position.set(trayX + sgn * (L.trayW * 0.5 + 0.010 * S), L.trayY + 0.024 * S, trayRestZ - 0.02 * S);
        animGroup.add(rail);
    }

    // Suspended Under-Desk CPU Tower Cradle (Zero Orphaned Legs)
    const cpuX = gableX - L.gableThick * 0.5 - L.cpuW * 0.5 - 0.03 * S;
    const cpuY = L.deskH - L.topThick - L.cpuH * 0.5 - 0.045 * S;
    const cpuZ = -0.04 * S;
    const cpuCradle = makeMesh('cpu_cradle_frame', makeRoundedBox(L.cpuW + 0.028 * S, 0.020 * S, L.cpuD + 0.02 * S, 0.006 * S, 1, 2.5), matFrame);
    cpuCradle.position.set(cpuX, cpuY - L.cpuH * 0.5 - 0.008 * S, cpuZ);
    const cpuTower = markNamedPart(makeMesh('cpu_tower_body', bakeConvexEdgeHighlight(makeRoundedBox(L.cpuW, L.cpuH, L.cpuD, 0.014 * S, 2, 2.5)), matTech));
    cpuTower.position.set(cpuX, cpuY, cpuZ);
    const cpuFrontBezel = makeMesh('cpu_front_vent', makeRecessedPanel(L.cpuW - 0.032 * S, L.cpuH * 0.45, 0.016 * S, 0.012 * S, 0.008 * S, 0.004 * S, { face: '+z' }), matFrame);
    cpuFrontBezel.position.set(cpuX, cpuY - 0.05 * S, cpuZ + L.cpuD * 0.5 + 0.004 * S);
    const cpuLed = makeMesh('cpu_power_led', makeRoundedBox(0.024 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.6), matPowerLed, false);
    cpuLed.position.set(cpuX, cpuY + L.cpuH * 0.34, cpuZ + L.cpuD * 0.5 + 0.006 * S);
    animGroup.add(cpuCradle, cpuTower, cpuFrontBezel, cpuLed);
    for (const sz of [-1, 1]) {
        makeStrutBetween(`cpu_hang_strap_${sz > 0 ? 'f' : 'b'}`, [cpuX, L.deskH - L.topThick, cpuZ + sz * 0.14 * S], [cpuX, cpuY - L.cpuH * 0.5, cpuZ + sz * 0.14 * S], 0.010 * S, matFrame, { parent: animGroup, embed: 0.010 * S });
    }

    // Barcode Scanner & Library Headphones (Asymmetric Focal Accents)
    const scanX = L.deskW * 0.34;
    const scanZ = 0.08 * S;
    const scanBase = makeMesh('barcode_scanner_base', makeRoundedBox(0.095 * S, 0.022 * S, 0.115 * S, 0.008 * S, 2, 2.5), matTech);
    scanBase.position.set(scanX, L.deskH + 0.011 * S, scanZ);
    makeStrutBetween('barcode_scanner_neck', [scanX, L.deskH + 0.018 * S, scanZ - 0.02 * S], [scanX, L.deskH + 0.14 * S, scanZ + 0.01 * S], 0.011 * S, matFrame, { parent: animGroup });
    const scanHead = markNamedPart(makeMesh('barcode_scanner_head', makeRoundedBox(0.068 * S, 0.044 * S, 0.092 * S, 0.012 * S, 2, 2.3), matTech));
    scanHead.position.set(scanX, L.deskH + 0.15 * S, scanZ + 0.02 * S);
    scanHead.rotation.x = 0.35;
    const scanLed = makeMesh('barcode_scanner_led', makeRoundedBox(0.040 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.6), matGlow, false);
    scanLed.position.set(scanX, L.deskH + 0.132 * S, scanZ + 0.048 * S);
    animGroup.add(scanBase, scanHead, scanLed);

    const hpX = -wingX + L.carrelThick * 0.5 + 0.028 * S;
    const hpY = L.deskH + 0.24 * S;
    const hpZ = 0.06 * S;
    const hpHook = makeMesh('headphone_hook', makeRoundedBox(0.044 * S, 0.018 * S, 0.032 * S, 0.005 * S, 1, 2.5), matBrass);
    hpHook.position.set(hpX - 0.012 * S, hpY, hpZ);
    const hpBand = makeMesh('headphones_band', makeRoundedBox(0.024 * S, 0.11 * S, 0.13 * S, 0.010 * S, 2, 2.2), matTech);
    hpBand.position.set(hpX + 0.008 * S, hpY - 0.04 * S, hpZ);
    const hpCupGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.038 * S, 0.014 * S], [0.032 * S, 0.030 * S], [0, 0.030 * S]], 10);
    const hpCupF = makeMesh('headphones_cup_f', hpCupGeo, matFelt);
    hpCupF.rotation.z = -Math.PI * 0.5;
    hpCupF.position.set(hpX - 0.002 * S, hpY - 0.092 * S, hpZ + 0.052 * S);
    const hpCupB = makeMesh('headphones_cup_b', hpCupGeo, matFelt);
    hpCupB.rotation.z = -Math.PI * 0.5;
    hpCupB.position.set(hpX - 0.002 * S, hpY - 0.092 * S, hpZ - 0.052 * S);
    hpCupGeo.dispose();
    animGroup.add(hpHook, hpBand, hpCupF, hpCupB);

    // Optional Overhead Reference Shelf, Library Books & Under-Shelf Reading Lamp
    const shelfZ = carrelBackZ + L.carrelThick * 0.5 + L.shelfD * 0.5 - 0.006 * S;
    if (L.hasOverheadShelf) {
        const shelfW = innerSpanW - 0.012 * S;
        const shelfMesh = markNamedPart(makeMesh('carrel_overhead_shelf', bakeConvexEdgeHighlight(makeRoundedBox(shelfW, L.shelfThick, L.shelfD, 0.008 * S, 2, smooth)), matWood));
        shelfMesh.position.set(0, L.shelfY, shelfZ);
        animGroup.add(shelfMesh);

        for (const sgn of [-1, 1]) {
            const brk = makeMesh(`shelf_bracket_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.072 * S, L.shelfD * 0.72, 0.004 * S, 1, 2.5), matBrass);
            brk.position.set(sgn * (shelfW * 0.42), L.shelfY - L.shelfThick * 0.5 - 0.032 * S, shelfZ - 0.02 * S);
            animGroup.add(brk);
        }

        // Under-Shelf LED Reading Light Bar
        const lampHousing = markNamedPart(makeMesh('shelf_lamp_housing', makeRoundedBox(shelfW * 0.56, 0.020 * S, 0.038 * S, 0.006 * S, 1, 2.5), matFrame));
        lampHousing.position.set(0, L.shelfY - L.shelfThick * 0.5 - 0.009 * S, shelfZ + L.shelfD * 0.24);
        const lampBar = makeMesh('shelf_lamp_diffuser', makeRoundedBox(shelfW * 0.50, 0.010 * S, 0.024 * S, 0.004 * S, 1, 2.6), matGlow, false);
        lampBar.position.set(0, L.shelfY - L.shelfThick * 0.5 - 0.018 * S, shelfZ + L.shelfD * 0.24);
        animGroup.add(lampHousing, lampBar);

        // Library Reference Books + Bookend
        const bookSpecs = [
            { x: -shelfW * 0.38, w: 0.034 * S, h: 0.22 * S, d: 0.16 * S, mat: matBookRed, tilt: 0.0 },
            { x: -shelfW * 0.34, w: 0.028 * S, h: 0.19 * S, d: 0.15 * S, mat: matBookBlue, tilt: 0.02 },
            { x: -shelfW * 0.305, w: 0.032 * S, h: 0.21 * S, d: 0.16 * S, mat: matBookGreen, tilt: -0.015 },
            { x: -shelfW * 0.26, w: 0.030 * S, h: 0.185 * S, d: 0.15 * S, mat: matBookRed, tilt: -0.14 }
        ];
        bookSpecs.forEach((bk, idx) => {
            const book = makeMesh(`library_book_${idx + 1}`, makeRoundedBox(bk.w, bk.h, bk.d, 0.004 * S, 1, 2.5), bk.mat);
            book.position.set(bk.x, L.shelfY + L.shelfThick * 0.5 + bk.h * 0.5 - 0.003 * S, shelfZ - 0.01 * S);
            book.rotation.set(0, (rand() - 0.5) * 0.05, bk.tilt);
            const pages = makeMesh(`library_book_pages_${idx + 1}`, makeRoundedBox(bk.w - 0.008 * S, bk.h - 0.010 * S, bk.d - 0.010 * S, 0.002 * S, 1, 2.6), matPages);
            pages.position.set(bk.x, L.shelfY + L.shelfThick * 0.5 + bk.h * 0.5 - 0.003 * S, shelfZ - 0.002 * S);
            pages.rotation.copy(book.rotation);
            animGroup.add(book, pages);
        });
        const bookend = makeMesh('shelf_bookend', makeRoundedBox(0.014 * S, 0.13 * S, 0.12 * S, 0.004 * S, 1, 2.5), matBrass);
        bookend.position.set(-shelfW * 0.215, L.shelfY + L.shelfThick * 0.5 + 0.062 * S, shelfZ);
        animGroup.add(bookend);

        addSocket('top_stack', animGroup, [shelfW * 0.18, L.shelfY + L.shelfThick * 0.5, shelfZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    }

    // Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [-0.04 * S, L.deskH, 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('monitor_slot', animGroup, [-0.04 * S, L.deskH, L.monZ], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('seat_point', animGroup, [0, 0.45 * S, L.deskD * 0.5 + 0.36 * S], [0, Math.PI, 0], { accepts: ['character_rider'] });

    addAutoCollider([topMesh, gableL, gableR, modestyBack], { name: 'col_station_desk', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([carrelBack, wingL, wingR], { name: 'col_station_carrel', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(trayOff, { name: 'col_keyboard_tray', type: 'box', parentNode: trayOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}