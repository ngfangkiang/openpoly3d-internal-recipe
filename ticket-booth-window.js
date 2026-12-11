// Asset: ticket_booth_window | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked modular ticket booth window with twin hinged shutters, brass voice grille, deal tray & backlit marquee.
export const meta = {
    id: 'ticket_booth_window',
    name: 'Ticket Booth Window',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutter', 'service_counter', 'tiling_wall'],
    sceneTags: ['ticket_booth', 'window', 'modular', 'wall', 'cinema', 'station', 'kiosk'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cinema_crimson', options: ['cinema_crimson', 'metro_teal', 'brass_heritage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasMarqueeCanopy: { type: 'boolean', group: 'structure', default: true },
        hasSidePosterCase: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.8, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cinema Box Office', values: { colorway: 'cinema_crimson', accentColor: '', wallHeight: 3.0, hasMarqueeCanopy: true, hasSidePosterCase: true, openAmount: 0.8, nightMode: false } },
        compact_min: { label: 'Closed Metro Booth', values: { colorway: 'metro_teal', accentColor: '', wallHeight: 2.6, hasMarqueeCanopy: false, hasSidePosterCase: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Heritage Hall', values: { colorway: 'brass_heritage', accentColor: '', wallHeight: 3.4, hasMarqueeCanopy: true, hasSidePosterCase: true, openAmount: 1.0, nightMode: false } },
        night_or_state: { label: 'Evening Showtime', values: { colorway: 'cinema_crimson', accentColor: '#FF9E2C', wallHeight: 3.0, hasMarqueeCanopy: true, hasSidePosterCase: false, openAmount: 0.6, nightMode: true } },
        alt_silhouette: { label: 'Station Express Window', values: { colorway: 'metro_teal', accentColor: '#00E5FF', wallHeight: 3.2, hasMarqueeCanopy: false, hasSidePosterCase: true, openAmount: 0.4, nightMode: false } }
    },
    relatedAssets: ['cinema_velvet_stanchion', 'modular_corridor_arch_wall', 'vintage_ticket_dispenser', 'station_departure_board'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cinema_crimson', 'metro_teal', 'brass_heritage'], 'cinema_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasMarqueeCanopy = options.hasMarqueeCanopy !== undefined ? Boolean(options.hasMarqueeCanopy) : true;
    const hasSidePosterCase = options.hasSidePosterCase !== undefined ? Boolean(options.hasSidePosterCase) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.8);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasMarqueeCanopy, hasSidePosterCase, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cinema_crimson: { wall: '#8F2B38', trim: '#F2E5CF', wood: '#5E3622', stone: '#DED4C2', brass: '#D4A24C', iron: '#353B45', glow: '#FF9E2C' },
        metro_teal: { wall: '#2B6270', trim: '#D9E2E8', wood: '#5A4030', stone: '#BFC8D1', brass: '#C8A65E', iron: '#2F3640', glow: '#00E5FF' },
        brass_heritage: { wall: '#3D4B3E', trim: '#E8DAC2', wood: '#6E4726', stone: '#D5C7B2', brass: '#D9A74A', iron: '#343A42', glow: '#FFB84D' }
    };
    const pal = PALETTES[colorway] || PALETTES.cinema_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        winW: 1.06,
        winH: 1.12,
        winBotY: 0.96,
        winTopY: 2.08,
        corniceH: 0.20,
        counterD: 0.26,
        counterH: 0.068,
        kickH: 0.14,
        hasMarqueeCanopy,
        hasSidePosterCase
    });

    const smoothVal = roleProfile.smoothness || 2.5;
    const matWall = makeMat('mat_booth_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.86, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_booth_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_booth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood'
    });
    const matStone = makeMat('mat_booth_counter', 'stone_mineral', {
        color: pal.stone, roughness: 0.48, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matBrass = makeMat('mat_booth_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_booth_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_booth_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matBulb = makeMat('mat_booth_glow', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matMarqueeDecal = makeCanvasDecal('decal_marquee_sign', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9E2A2B';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#2B1B18';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TICKETS', w * 0.5, h * 0.53, w - 72);
    }, {
        width: 512, height: 160, transparent: false, roughness: 0.28, metalness: 0.02,
        dayEmissive: '#FFE8BA', dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matPosterDecal = makeCanvasDecal('decal_poster_menu', (ctx, w, h) => {
        ctx.fillStyle = '#1E2530';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BOX OFFICE', w * 0.5, 62, w - 44);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('ADULT ..... 12', w * 0.5, 134, w - 48);
        ctx.fillText('CHILD ...... 6', w * 0.5, 180, w - 48);
        ctx.fillText('PASS ...... 24', w * 0.5, 226, w - 48);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('NOW OPEN', w * 0.5, 314, w - 48);
    }, {
        width: 256, height: 384, transparent: false, roughness: 0.35, metalness: 0.02,
        dayEmissive: '#FFE6B8', dayEmissiveIntensity: 0.08,
        nightEmissive: '#FFD99E', nightEmissiveIntensity: 0.55
    });

    const matPlaqueDecal = makeCanvasDecal('decal_status_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2A2F38';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WINDOW 01', w * 0.5, h * 0.52, w - 40);
    }, { width: 256, height: 128, transparent: false, roughness: 0.36, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cinema_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_booth_wall) matByName.mat_booth_wall.color.set(p.wall);
        if (matByName.mat_booth_trim) matByName.mat_booth_trim.color.set(p.trim);
        if (matByName.mat_booth_wood) matByName.mat_booth_wood.color.set(p.wood);
        if (matByName.mat_booth_counter) matByName.mat_booth_counter.color.set(p.stone);
        if (matByName.mat_booth_brass) matByName.mat_booth_brass.color.set(p.brass);
        if (matByName.mat_booth_iron) matByName.mat_booth_iron.color.set(p.iron);
        if (matByName.mat_booth_glow) {
            setDayEmissive(matByName.mat_booth_glow, g, 0.30);
            setNightEmissive(matByName.mat_booth_glow, g, 1.55);
        }
        if (matByName.decal_marquee_sign) {
            setDayEmissive(matByName.decal_marquee_sign, '#FFE8BA', 0.22);
            setNightEmissive(matByName.decal_marquee_sign, g, 1.15);
        }
        if (matByName.decal_poster_menu) {
            setDayEmissive(matByName.decal_poster_menu, '#FFE6B8', 0.08);
            setNightEmissive(matByName.decal_poster_menu, '#FFD99E', 0.55);
        }
    });

    // Primary 2.000m flush-mating wall structure (non-overlapping courses, flatAxes: ['x'])
    const lowerWall = markNamedPart(makeMesh('wall_lower_base', makeRoundedBox(L.wallW, L.winBotY, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }), matWall));
    lowerWall.position.set(0, L.winBotY * 0.5, 0);
    animGroup.add(lowerWall);

    const sidePierW = (L.wallW - L.winW) * 0.5;
    const pierGeo = makeRoundedBox(sidePierW, L.winH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
        pier.position.set(sgn * (L.wallW * 0.5 - sidePierW * 0.5), L.winBotY + L.winH * 0.5, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.winTopY;
    const headerMesh = markNamedPart(makeMesh('wall_upper_header', makeRoundedBox(L.wallW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }), matWall));
    headerMesh.position.set(0, L.winTopY + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.07, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Front & back dado kickplates + recessed wainscot panels (inset |x| <= 0.992m)
    const kickFront = makeMesh('kickplate_front', makeRoundedBox(1.98, L.kickH, 0.032, 0.008, 1, 2.5), matIron);
    kickFront.position.set(0, L.kickH * 0.5, L.wallD * 0.5 + 0.008);
    const kickBack = makeMesh('kickplate_back', makeRoundedBox(1.98, L.kickH, 0.032, 0.008, 1, 2.5), matIron);
    kickBack.position.set(0, L.kickH * 0.5, -L.wallD * 0.5 - 0.008);
    animGroup.add(kickFront, kickBack);

    const wainscotGeo = makeRecessedPanel(0.56, 0.62, 0.044, 0.048, 0.020, 0.006);
    for (const [idx, wx] of [[-0.64], [0], [0.64]].map((v, i) => [i + 1, v[0]])) {
        const panel = makeMesh(`wainscot_panel_${idx}`, wainscotGeo, matWood);
        panel.position.set(wx, 0.50, L.wallD * 0.5 + 0.018);
        animGroup.add(panel);
    }
    wainscotGeo.dispose();

    const brassRailFront = makeMesh('wainscot_trim_rail', bakeConvexEdgeHighlight(makeRoundedBox(1.96, 0.034, 0.038, 0.008, 1, 2.6)), matBrass);
    brassRailFront.position.set(0, L.winBotY - 0.095, L.wallD * 0.5 + 0.012);
    animGroup.add(brassRailFront);

    // Sculpted window casing: jambs, lintel, counter ledge & corbel brackets
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.winH, L.wallD + 0.042, 0.010, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const jamb = markNamedPart(makeMesh(`window_jamb_${tag}`, jambGeo, matWood));
        jamb.position.set(sgn * (L.winW * 0.5 - 0.034), L.winBotY + L.winH * 0.5, 0);
        animGroup.add(jamb);
    }
    jambGeo.dispose();

    const lintel = markNamedPart(makeMesh('window_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.12, 0.078, L.wallD + 0.056, 0.012, 1, 2.6)), matWood));
    lintel.position.set(0, L.winTopY + 0.039, 0);
    animGroup.add(lintel);

    const counterLedge = markNamedPart(makeMesh('counter_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.24, L.counterH, L.wallD + L.counterD, 0.014, 2, 2.4)), matStone));
    counterLedge.position.set(0, L.winBotY, L.counterD * 0.5 - 0.02);
    animGroup.add(counterLedge);

    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.20, 0], [0.18, -0.06], [0.09, -0.14], [0.05, -0.22], [0, -0.22]
    ], 0.056, 0.008, { axis: 'x', cornerRadius: 0.012 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const corbel = makeMesh(`counter_corbel_${tag}`, corbelGeo, matWood);
        corbel.position.set(sgn * (L.winW * 0.44), L.winBotY - L.counterH * 0.5 + 0.01, L.wallD * 0.5 - 0.015);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // Recessed brass coin & ticket deal tray mounted into counter top
    const dealTray = markNamedPart(makeMesh('counter_deal_tray', makeRecessedPanel(0.36, 0.028, 0.22, 0.028, 0.016, 0.004, { upAxis: '+y' }), matBrass));
    dealTray.position.set(0, L.winBotY + L.counterH * 0.5 + 0.002, 0.08);
    animGroup.add(dealTray);

    // Glass partition + pass-through slot + brass speaking grille + security bars
    const glassH = L.winH - 0.17;
    const glassPane = markNamedPart(makeMesh('window_glass_pane', makeRoundedBox(L.winW - 0.14, glassH, 0.014, 0.003, 1, 2.2), matGlass, false));
    glassPane.position.set(0, L.winBotY + 0.13 + glassH * 0.5, 0.02);
    animGroup.add(glassPane);

    const slotArchBar = makeMesh('window_slot_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.winW - 0.14, 0.028, 0.036, 0.006, 1, 2.6)), matBrass);
    slotArchBar.position.set(0, L.winBotY + 0.13, 0.02);
    animGroup.add(slotArchBar);

    const rGrille = 0.095;
    const grilleRingGeo = new THREE.TorusGeometry(rGrille, 0.012, 8, 20);
    const grilleRing = markNamedPart(makeMesh('voice_grille_ring', grilleRingGeo, matBrass));
    grilleRing.position.set(0, L.winBotY + 0.56, 0.036);
    animGroup.add(grilleRing);
    grilleRingGeo.dispose();

    const grilleHubGeo = makeLatheProfile([[0, -0.008], [0.028, -0.008], [0.030, 0.006], [0.018, 0.014], [0, 0.014]], 14);
    grilleHubGeo.rotateX(Math.PI * 0.5);
    const grilleHub = makeMesh('voice_grille_hub', grilleHubGeo, matBrass);
    grilleHub.position.set(0, L.winBotY + 0.56, 0.038);
    animGroup.add(grilleHub);
    grilleHubGeo.dispose();

    const spokeGeo = makeRoundedBox(rGrille * 1.88, 0.011, 0.011, 0.003, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const spoke = makeMesh(`voice_grille_spoke_${i + 1}`, spokeGeo, matBrass);
        spoke.position.set(0, L.winBotY + 0.56, 0.036);
        spoke.rotation.z = (i * Math.PI) * 0.25;
        animGroup.add(spoke);
    }
    spokeGeo.dispose();

    const barGeo = makeLatheProfile([[0, 0], [0.010, 0], [0.010, L.winH - 0.06], [0, L.winH - 0.06]], 10);
    for (const [bi, bx] of [[-0.36], [0.36]].map((v, i) => [i + 1, v[0]])) {
        const bar = makeMesh(`window_brass_bar_${bi}`, barGeo, matBrass);
        bar.position.set(bx, L.winBotY + 0.03, 0.065);
        animGroup.add(bar);
    }
    barGeo.dispose();

    // Twin articulated front ticket shutters (Zeroed Rest Pose, outward sweep clear of counter & jambs)
    const shutterLeafW = (L.winW - 0.14) * 0.5 - 0.008;
    const shutterLeafH = L.winH - 0.09;
    const shutterPivotY = L.winBotY + L.counterH * 0.5 + 0.012;
    const shutterPivotZ = L.wallD * 0.5 + 0.022;

    const shutterSpecs = [
        { side: 'l', pivotName: 'door_l_pivot', x: -(L.winW * 0.5 - 0.068), dir: 1, rotY: -openAmount * 1.95, limits: [-125, 0] },
        { side: 'r', pivotName: 'door_r_pivot', x: (L.winW * 0.5 - 0.068), dir: -1, rotY: openAmount * 1.95, limits: [0, 125] }
    ];
    for (const s of shutterSpecs) {
        const sPivot = markNamedPart(mountPivotAtLocal(s.pivotName, animGroup, [s.x, shutterPivotY, shutterPivotZ], {
            role: 'shutter_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: s.limits }, defaultOpenRatio: openAmount
        }));
        const sOff = makeOffsetGroup(sPivot, `shutter_${s.side}_offset`, { rot: [0, s.rotY, 0] });
        const leaf = markNamedPart(makeMesh(`shutter_leaf_${s.side}`, makeRecessedPanel(shutterLeafW, shutterLeafH, 0.036, 0.048, 0.014, 0.005), matWood));
        leaf.position.set(s.dir * shutterLeafW * 0.5, shutterLeafH * 0.5, 0);
        sOff.add(leaf);

        for (const [hi, hy] of [[1, 0.18], [2, shutterLeafH - 0.18]]) {
            const hinge = makeMesh(`shutter_hinge_${s.side}_${hi}`, makeRoundedBox(0.064, 0.044, 0.046, 0.006, 1, 2.6), matBrass);
            hinge.position.set(s.dir * 0.032, hy, 0);
            sOff.add(hinge);
        }

        const knobGeo = makeLatheProfile([[0, 0], [0.014, 0], [0.010, 0.014], [0.020, 0.026], [0.014, 0.038], [0, 0.040]], 12);
        knobGeo.rotateX(Math.PI * 0.5);
        const knob = makeMesh(`shutter_knob_${s.side}`, knobGeo, matBrass);
        knob.position.set(s.dir * (shutterLeafW - 0.048), shutterLeafH * 0.48, 0.016);
        sOff.add(knob);
        knobGeo.dispose();
    }

    // Back-3/4 Interior Clerk Station: desk, sliding cash drawer (prismatic_slide), ticket reel & warm lamp
    const clerkDesk = markNamedPart(makeMesh('interior_clerk_desk', makeRoundedBox(1.56, 0.054, 0.28, 0.010, 1, 2.5), matWood));
    clerkDesk.position.set(0, L.winBotY - 0.06, -L.wallD * 0.5 - 0.13);
    animGroup.add(clerkDesk);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [0, L.winBotY - 0.145, -L.wallD * 0.5 - 0.14], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-0.14, 0] }, defaultOpenRatio: openAmount * 0.5
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { rot: [0, 0, 0], pos: [0, 0, -openAmount * 0.07] });
    const drawerBox = makeMesh('interior_cash_drawer', makeRoundedBox(0.46, 0.11, 0.24, 0.008, 1, 2.5), matWood);
    const drawerPull = makeMesh('interior_drawer_pull', makeRoundedBox(0.12, 0.024, 0.026, 0.005, 1, 2.5), matBrass);
    drawerPull.position.set(0, 0, -0.128);
    drawerOff.add(drawerBox, drawerPull);

    const rReel = 0.072;
    const reelGeo = makeLatheProfile([[0, -0.024], [rReel, -0.024], [rReel, 0.024], [0, 0.024]], 16);
    reelGeo.rotateZ(Math.PI * 0.5);
    const ticketReel = makeMesh('interior_ticket_reel', reelGeo, matTrim);
    ticketReel.position.set(-0.46, L.winBotY + 0.045, -L.wallD * 0.5 - 0.14);
    const reelStand = makeMesh('interior_reel_stand', makeRoundedBox(0.08, 0.09, 0.06, 0.008, 1, 2.4), matIron);
    reelStand.position.set(-0.46, L.winBotY + 0.005, -L.wallD * 0.5 - 0.14);
    animGroup.add(ticketReel, reelStand);
    reelGeo.dispose();

    const lampBase = makeMesh('interior_lamp_base', makeLatheProfile([[0, 0], [0.065, 0], [0.052, 0.024], [0.014, 0.036], [0.012, 0.22], [0, 0.22]], 12), matBrass);
    lampBase.position.set(0.52, L.winBotY - 0.035, -L.wallD * 0.5 - 0.14);
    const lampShade = makeMesh('interior_lamp_shade', makeLatheProfile([[0, 0], [0.095, 0], [0.052, 0.095], [0, 0.10]], 14), matBulb, false);
    lampShade.position.set(0.52, L.winBotY + 0.16, -L.wallD * 0.5 - 0.14);
    animGroup.add(lampBase, lampShade);

    // Optional Structure #1: Illuminated TICKETS Marquee Lightbox + Brass Wall Sconces
    if (L.hasMarqueeCanopy) {
        const marqueeY = L.winTopY + Math.min(headerH * 0.52, 0.34);
        const marqueeBox = markNamedPart(makeMesh('marquee_lightbox', bakeConvexEdgeHighlight(makeRoundedBox(1.36, 0.34, 0.16, 0.014, 2, 2.4)), matBrass));
        marqueeBox.position.set(0, marqueeY, L.wallD * 0.5 + 0.075);
        animGroup.add(marqueeBox);

        mountSurfaceDecal('marquee_sign_decal', marqueeBox, matMarqueeDecal, [1.26, 0.26], {
            face: '+z', surfaceOffset: 0.0045
        });

        const rBulb = 0.019;
        const bulbGeo = new THREE.SphereGeometry(rBulb, 10, 8);
        for (let i = 0; i < 7; i++) {
            const bx = -0.57 + i * 0.19;
            const bTop = makeMesh(`marquee_bulb_t_${i + 1}`, bulbGeo, matBulb, false);
            bTop.position.set(bx, marqueeY + 0.18, L.wallD * 0.5 + 0.14);
            animGroup.add(bTop);
        }
        bulbGeo.dispose();

        const sconceArmGeo = makeTaperedTube([[0, 0, 0], [0, -0.02, 0.075], [0, 0.055, 0.105]], [0.014, 0.011, 0.010], 10, 8);
        const globeGeo = new THREE.SphereGeometry(0.062, 12, 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'r' : 'l';
            const backplate = makeMesh(`sconce_plate_${tag}`, makeRoundedBox(0.085, 0.13, 0.024, 0.008, 1, 2.5), matBrass);
            backplate.position.set(sgn * 0.74, 1.94, L.wallD * 0.5 + 0.008);
            const arm = makeMesh(`sconce_arm_${tag}`, sconceArmGeo, matBrass);
            arm.position.set(sgn * 0.74, 1.94, L.wallD * 0.5 + 0.014);
            const globe = makeMesh(`sconce_globe_${tag}`, globeGeo, matBulb, false);
            globe.position.set(sgn * 0.74, 2.04, L.wallD * 0.5 + 0.118);
            animGroup.add(backplate, arm, globe);
        }
        sconceArmGeo.dispose();
        globeGeo.dispose();
    }

    // Optional Structure #2: Asymmetric Left Poster Display Case + Right Window Plaque
    if (L.hasSidePosterCase) {
        const posterCase = markNamedPart(makeMesh('side_poster_case', makeRecessedPanel(0.34, 0.52, 0.044, 0.032, 0.018, 0.005), matBrass));
        posterCase.position.set(-0.76, 1.44, L.wallD * 0.5 + 0.018);
        animGroup.add(posterCase);

        mountSurfaceDecal('side_poster_decal', posterCase, matPosterDecal, [0.26, 0.44], {
            face: '+z', insideRecess: true, recessDepth: 0.018, surfaceOffset: 0.004
        });

        const plaque = markNamedPart(makeMesh('window_status_plaque', makeRoundedBox(0.28, 0.14, 0.026, 0.006, 1, 2.5), matBrass));
        plaque.position.set(0.76, 1.56, L.wallD * 0.5 + 0.010);
        animGroup.add(plaque);

        mountSurfaceDecal('window_plaque_decal', plaque, matPlaqueDecal, [0.24, 0.11], {
            face: '+z', surfaceOffset: 0.0045
        });
    }

    // Modular 2.0m snap sockets + counter/interior service sockets
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.winBotY + L.counterH * 0.5 + 0.005, L.wallD * 0.5 + L.counterD * 0.45], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.winBotY - 0.03, -L.wallD * 0.5 - 0.13], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_ticket_booth_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(counterLedge, { name: 'col_counter_ledge', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}