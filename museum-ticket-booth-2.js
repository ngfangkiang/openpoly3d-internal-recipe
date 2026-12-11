// Asset: museum_ticket_booth | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Royal Curator Gilded Museum Ticket Booth with articulated prismatic ticket drawer, outward rear service door, brass speaking grille, marquee canopy, and draped velvet stanchion.

export const meta = {
    id: 'museum_ticket_booth',
    name: 'Museum Ticket Booth',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ticket_counter', 'openable_drawer', 'openable_door', 'surface_placement'],
    sceneTags: ['museum', 'ticket_booth', 'gallery', 'kiosk', 'counter', 'brass', 'mahogany', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_mahogany', options: ['royal_mahogany', 'marble_brass', 'emerald_curator'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.55, min: 1.30, max: 1.85, step: 0.05 },
        hasMarqueeCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Mahogany Booth', values: { colorway: 'royal_mahogany', accentColor: '', widthSpan: 1.55, hasMarqueeCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Gallery Desk', values: { colorway: 'marble_brass', accentColor: '', widthSpan: 1.30, hasMarqueeCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Museum Kiosk', values: { colorway: 'emerald_curator', accentColor: '', widthSpan: 1.85, hasMarqueeCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Gala Opening', values: { colorway: 'royal_mahogany', accentColor: '#FF9E2C', widthSpan: 1.65, hasMarqueeCanopy: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Top Curator Booth', values: { colorway: 'marble_brass', accentColor: '#FFD166', widthSpan: 1.50, hasMarqueeCanopy: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['museum_vitrine_case', 'museum_velvet_stanchion', 'museum_info_kiosk', 'museum_gallery_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_mahogany', 'marble_brass', 'emerald_curator'], 'royal_mahogany');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.30, 1.85, 1.55);
    const hasMarqueeCanopy = options.hasMarqueeCanopy !== undefined ? Boolean(options.hasMarqueeCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasMarqueeCanopy, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_mahogany: {
            wood: '#6B3426', dark: '#36201A', stone: '#E6DFD3', plinth: '#72757C',
            brass: '#D4A24C', velvet: '#9E2334', glass: '#B7E2F4', glow: '#FFAD42', signBg: '#231618'
        },
        marble_brass: {
            wood: '#D9D2C5', dark: '#464B54', stone: '#F4F1EA', plinth: '#686E78',
            brass: '#CFA049', velvet: '#274E8A', glass: '#C6E7F5', glow: '#FFE082', signBg: '#1E2A3A'
        },
        emerald_curator: {
            wood: '#254C3F', dark: '#182F28', stone: '#EAE3D5', plinth: '#5C636A',
            brass: '#D8AB54', velvet: '#A62B3C', glass: '#BCE4F2', glow: '#FFB84D', signBg: '#142B24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boothW: widthSpan * S,
        boothD: 1.16 * S,
        plinthH: 0.09 * S,
        plinthPad: 0.07 * S,
        counterY: 0.82 * S,
        counterThick: 0.056 * S,
        counterOverhang: 0.09 * S,
        cabinTopY: 2.08 * S,
        wallThick: 0.075 * S,
        pilasterW: 0.115 * S,
        mullionW: 0.068 * S,
        drawerW: 0.44 * S,
        drawerH: 0.11 * S,
        drawerD: 0.42 * S,
        drawerStroke: 0.28 * S,
        doorW: widthSpan * 0.52 * S,
        doorH: 1.88 * S,
        doorThick: 0.048 * S,
        canopyH: 0.24 * S,
        canopyOverhang: 0.24 * S,
        rGrille: 0.125 * S,
        rClock: 0.115 * S,
        rStanchionBase: 0.11 * S,
        rPost: 0.022 * S,
        hasMarqueeCanopy: hasMarqueeCanopy ? 1 : 0
    });

    const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
    const matWood = makeMat('mat_booth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
    });
    const matDark = makeMat('mat_booth_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.68, metalness: 0.06
    });
    const matPlinth = makeMat('mat_booth_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.02, weathering: 'subtle'
    });
    const matStone = makeMat('mat_booth_counter', 'primary_surface', {
        color: pal.stone, roughness: 0.36, metalness: 0.04
    });
    const matBrass = makeMat('mat_booth_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matVelvet = makeMat('mat_booth_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_booth_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_booth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5BE67';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.lineWidth = 2;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        for (const cx of [34, w - 34]) {
            ctx.fillStyle = '#E5BE67';
            ctx.beginPath();
            ctx.arc(cx, h * 0.5, 9, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#FFF5D6';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MUSEUM TICKETS', w * 0.5, h * 0.52, w - 104);
    }, {
        width: 512, height: 144, roughness: 0.34, metalness: 0.12, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.05 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    const matRatesDecal = makeCanvasDecal('mat_rates_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E1B1A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2CF7E';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('ADMISSION', w * 0.5, 62, w - 44);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(36, 80, w - 72, 3);
        ctx.fillStyle = '#F4EFE4';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('ADULT', 36, 134, 110);
        ctx.fillText('STUDENT', 36, 184, 110);
        ctx.fillText('CHILD', 36, 234, 110);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#FFE08A';
        ctx.fillText('$18', w - 36, 134, 70);
        ctx.fillText('$12', w - 36, 184, 70);
        ctx.fillText('FREE', w - 36, 234, 70);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#C7C1B5';
        ctx.font = '18px Georgia, serif';
        ctx.fillText('OPEN 09:00 - 18:00', w * 0.5, 286, w - 44);
    }, { width: 256, height: 320, roughness: 0.42, metalness: 0.10, transparent: false });

    const matClockDecal = makeCanvasDecal('mat_clock_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FAF4E4';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B88935';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = '#2B241E';
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const rIn = i % 3 === 0 ? r * 0.72 : r * 0.82;
            ctx.lineWidth = i % 3 === 0 ? 6 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
            ctx.lineTo(cx + Math.cos(a) * (r * 0.90), cy + Math.sin(a) * (r * 0.90));
            ctx.stroke();
        }
        ctx.lineCap = 'round';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - r * 0.36, cy - r * 0.24);
        ctx.stroke();
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.44, cy - r * 0.42);
        ctx.stroke();
        ctx.fillStyle = '#B88935';
        ctx.beginPath();
        ctx.arc(cx, cy, 10, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.08, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_booth_wood) matByName.mat_booth_wood.color.set(p.wood);
        if (matByName.mat_booth_dark) matByName.mat_booth_dark.color.set(p.dark);
        if (matByName.mat_booth_plinth) matByName.mat_booth_plinth.color.set(p.plinth);
        if (matByName.mat_booth_counter) matByName.mat_booth_counter.color.set(p.stone);
        if (matByName.mat_booth_brass) matByName.mat_booth_brass.color.set(p.brass);
        if (matByName.mat_booth_velvet) matByName.mat_booth_velvet.color.set(p.velvet);
        if (matByName.mat_booth_glass) matByName.mat_booth_glass.color.set(p.glass);
        if (matByName.mat_booth_glow) {
            matByName.mat_booth_glow.color.set(g);
            setDayEmissive(matByName.mat_booth_glow, g, 0.22);
            setNightEmissive(matByName.mat_booth_glow, g, 1.55);
        }
        if (matByName.mat_marquee_decal) {
            setDayEmissive(matByName.mat_marquee_decal, g, 0.14);
            setNightEmissive(matByName.mat_marquee_decal, g, 1.05);
        }
    });

    // 1. Stepped Limestone Plinth & Interior Floor
    const plinthBase = markNamedPart(makeMesh(
        'booth_plinth_base',
        makeRoundedBox(L.boothW + L.plinthPad * 2, L.plinthH * 0.62, L.boothD + L.plinthPad * 2, 0.016 * S, 2, smooth),
        matPlinth
    ));
    plinthBase.position.set(0, L.plinthH * 0.31, 0);
    const plinthStep = makeMesh(
        'booth_plinth_step',
        makeRoundedBox(L.boothW + L.plinthPad * 0.8, L.plinthH * 0.42, L.boothD + L.plinthPad * 0.8, 0.012 * S, 2, smooth),
        matDark
    );
    plinthStep.position.set(0, L.plinthH * 0.79, 0);
    const interiorFloor = makeMesh(
        'booth_interior_floor',
        makeRoundedBox(L.boothW - L.wallThick * 1.6, 0.024 * S, L.boothD - L.wallThick * 1.6, 0.006 * S, 1, 2.6),
        matDark
    );
    interiorFloor.position.set(0, L.plinthH + 0.006 * S, 0);
    animGroup.add(plinthBase, plinthStep, interiorFloor);

    // 2. Lower Wainscoted Booth Walls (Front, Left, Right) + Corner Pilasters
    const wainscotH = L.counterY - L.counterThick - L.plinthH;
    const wainscotMidY = L.plinthH + wainscotH * 0.5;
    const innerSpanW = L.boothW - L.pilasterW * 1.4;
    const innerSpanD = L.boothD - L.pilasterW * 1.4;

    const frontWainscot = markNamedPart(makeMesh(
        'booth_wainscot_front',
        makeRecessedPanel(innerSpanW, wainscotH, L.wallThick, 0.068 * S, 0.026 * S, 0.010 * S, { upAxis: '+z' }),
        matWood
    ));
    frontWainscot.position.set(0, wainscotMidY, L.boothD * 0.5 - L.wallThick * 0.5);
    frontWainscot.userData.aoOccluder = false;
    animGroup.add(frontWainscot);

    const brassKickFront = makeMesh(
        'booth_kickplate_front',
        bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW - 0.02 * S, 0.065 * S, 0.014 * S, 0.005 * S, 1, 2.5)),
        matBrass
    );
    brassKickFront.position.set(0, L.plinthH + 0.036 * S, L.boothD * 0.5 + 0.008 * S);
    animGroup.add(brassKickFront);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWainscot = markNamedPart(makeMesh(
            `booth_wainscot_${tag}`,
            makeRecessedPanel(L.wallThick, wainscotH, innerSpanD, 0.065 * S, 0.026 * S, 0.010 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        ));
        sideWainscot.position.set(sgn * (L.boothW * 0.5 - L.wallThick * 0.5), wainscotMidY, 0);
        sideWainscot.userData.aoOccluder = false;
        animGroup.add(sideWainscot);
    }

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, wainscotH + 0.012 * S, L.pilasterW, 0.014 * S, 2, smooth));
    const pilasterCapGeo = makeRoundedBox(L.pilasterW + 0.018 * S, 0.032 * S, L.pilasterW + 0.018 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * (L.boothW * 0.5 - L.pilasterW * 0.42);
            const pz = sz * (L.boothD * 0.5 - L.pilasterW * 0.42);
            const pil = makeMesh(`booth_pilaster_${tag}`, pilasterGeo, matWood);
            pil.position.set(px, wainscotMidY, pz);
            const cap = makeMesh(`booth_pilaster_cap_${tag}`, pilasterCapGeo, matBrass);
            cap.position.set(px, L.counterY - L.counterThick - 0.012 * S, pz);
            animGroup.add(pil, cap);
        }
    }
    pilasterGeo.dispose();
    pilasterCapGeo.dispose();

    // Admission Rates Plaque on Front-Left Wainscot (strictly proud of molding via mountOnBounds)
    const plaqueFrame = markNamedPart(makeMesh(
        'booth_rates_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.35 * S, 0.022 * S, 0.008 * S, 2, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, frontWainscot, '+z', 0.002 * S, [L.boothW * 0.24, -0.05 * S, 0], animGroup);
    mountSurfaceDecal('booth_rates_decal', plaqueFrame, matRatesDecal, [0.23 * S, 0.29 * S], { face: '+z', surfaceOffset: 0.0045 });

    // 3. Marble Countertop, Recessed Brass Deal Tray, Ticket Dispenser & Brochures
    const counterMesh = markNamedPart(makeMesh(
        'booth_marble_counter',
        makeRoundedBox(L.boothW + L.counterOverhang * 1.4, L.counterThick, L.boothD + L.counterOverhang * 1.2, 0.016 * S, 2, smooth),
        matStone
    ));
    counterMesh.position.set(0, L.counterY - L.counterThick * 0.5, L.counterOverhang * 0.35);
    animGroup.add(counterMesh);

    const dealTray = markNamedPart(makeMesh(
        'booth_deal_tray',
        makeRecessedPanel(0.32 * S, 0.022 * S, 0.20 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }),
        matBrass
    ));
    dealTray.position.set(0, L.counterY + 0.006 * S, L.boothD * 0.5 - 0.01 * S);
    animGroup.add(dealTray);

    // Ticket Roll Dispenser (interior counter right)
    const dispX = -L.boothW * 0.24, dispZ = L.boothD * 0.20;
    const dispBase = makeMesh('booth_ticket_disp_base', makeRoundedBox(0.14 * S, 0.026 * S, 0.16 * S, 0.008 * S, 1, 2.5), matBrass);
    dispBase.position.set(dispX, L.counterY + 0.013 * S, dispZ);
    const rollGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.065 * S], [0, 0.065 * S]], 12);
    const ticketRoll = makeMesh('booth_ticket_roll', rollGeo, matVelvet);
    ticketRoll.rotation.z = Math.PI * 0.5;
    ticketRoll.position.set(dispX + 0.032 * S, L.counterY + 0.085 * S, dispZ);
    animGroup.add(dispBase, ticketRoll);
    rollGeo.dispose();

    // 4. Articulated Prismatic Cash/Ticket Drawer (Front under counter)
    const drawerY = L.counterY - L.counterThick - L.drawerH * 0.5 - 0.024 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_ticket_pivot', animGroup, [0, drawerY, L.boothD * 0.5 - 0.01 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_ticket_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'booth_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerLiner = makeMesh('booth_drawer_velvet', makeRoundedBox(L.drawerW - 0.044 * S, 0.012 * S, L.drawerD - 0.044 * S, 0.003 * S, 1, 2.6), matVelvet);
    drawerLiner.position.set(0, -L.drawerH * 0.34, -L.drawerD * 0.5);
    const ticketStack = makeMesh('booth_ticket_stack', makeRoundedBox(0.14 * S, 0.026 * S, 0.085 * S, 0.004 * S, 1, 2.6), matStone);
    ticketStack.position.set(-0.07 * S, -L.drawerH * 0.16, -L.drawerD * 0.42);
    ticketStack.rotation.y = 0.06;
    const drawerFront = makeMesh('booth_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.018 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matDark);
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerPull = makeMesh('booth_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.022 * S, 0.026 * S, 0.007 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, 0.028 * S);
    drawerOff.add(drawerBox, drawerLiner, ticketStack, drawerFront, drawerPull);

    // 5. Upper Glazed Booth Enclosure, Corner Mullions & Brass Speaking Grille
    const upperH = L.cabinTopY - L.counterY;
    const upperMidY = L.counterY + upperH * 0.5;
    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mullionW, upperH + 0.02 * S, L.mullionW, 0.012 * S, 2, smooth));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const mx = sx * (L.boothW * 0.5 - L.mullionW * 0.65);
            const mz = sz * (L.boothD * 0.5 - L.mullionW * 0.65);
            const mul = makeMesh(`booth_mullion_${tag}`, mullionGeo, matWood);
            mul.position.set(mx, upperMidY, mz);
            animGroup.add(mul);
        }
    }
    mullionGeo.dispose();

    // Front Glazed Window + Lower Pass-Through Arch Frame + Circular Brass Speaking Grille
    const frontGlassW = L.boothW - L.mullionW * 2.1;
    const passSlotH = 0.20 * S;
    const frontGlassH = upperH - passSlotH - 0.05 * S;
    const frontGlassZ = L.boothD * 0.5 - L.mullionW * 0.65;
    const frontGlass = markNamedPart(makeMesh(
        'booth_front_glass',
        makeRoundedBox(frontGlassW, frontGlassH, 0.014 * S, 0.004 * S, 1, 2.6),
        matGlass, false
    ));
    frontGlass.position.set(0, L.counterY + passSlotH + frontGlassH * 0.5, frontGlassZ);
    const frontTransom = makeMesh('booth_front_transom', makeRoundedBox(frontGlassW + 0.02 * S, 0.036 * S, 0.038 * S, 0.008 * S, 1, 2.5), matBrass);
    frontTransom.position.set(0, L.counterY + passSlotH + 0.01 * S, frontGlassZ);
    animGroup.add(frontGlass, frontTransom);

    for (const sx of [-1, 1]) {
        const jamb = makeMesh(`booth_pass_jamb_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.034 * S, passSlotH + 0.02 * S, 0.036 * S, 0.007 * S, 1, 2.5), matBrass);
        jamb.position.set(sx * 0.19 * S, L.counterY + passSlotH * 0.5, frontGlassZ);
        animGroup.add(jamb);
    }

    const grilleY = 1.48 * S;
    const grilleRingGeo = makeLatheProfile([
        [L.rGrille * 0.78, 0], [L.rGrille, 0], [L.rGrille, 0.024 * S],
        [L.rGrille * 0.84, 0.030 * S], [L.rGrille * 0.78, 0.024 * S], [L.rGrille * 0.78, 0]
    ], 18);
    const grilleRing = markNamedPart(makeMesh('booth_speaking_grille_ring', grilleRingGeo, matBrass));
    grilleRing.rotation.x = Math.PI * 0.5;
    grilleRing.position.set(0, grilleY, frontGlassZ - 0.006 * S);
    const grilleHub = makeMesh('booth_speaking_grille_hub', new THREE.SphereGeometry(0.024 * S, 10, 8), matBrass);
    grilleHub.position.set(0, grilleY, frontGlassZ + 0.014 * S);
    animGroup.add(grilleRing, grilleHub);
    grilleRingGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI;
        const bar = makeMesh(`booth_grille_bar_${i}`, makeRoundedBox(L.rGrille * 1.62, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.6), matBrass);
        bar.position.set(0, grilleY, frontGlassZ + 0.010 * S + (i % 2) * 0.004 * S);
        bar.rotation.z = ang;
        animGroup.add(bar);
    }

    // Side Glazed Windows & Horizontal Transoms
    const sideGlassD = L.boothD - L.mullionW * 2.1;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.boothW * 0.5 - L.mullionW * 0.65);
        const sGlass = makeMesh(`booth_side_glass_${tag}`, makeRoundedBox(0.014 * S, upperH - 0.06 * S, sideGlassD, 0.004 * S, 1, 2.6), matGlass, false);
        sGlass.position.set(sx, upperMidY, 0);
        const sBar = makeMesh(`booth_side_transom_${tag}`, makeRoundedBox(0.036 * S, 0.032 * S, sideGlassD + 0.02 * S, 0.007 * S, 1, 2.5), matBrass);
        sBar.position.set(sx, L.cabinTopY - 0.28 * S, 0);
        animGroup.add(sGlass, sBar);
    }

    // 6. Rear Wall Framing (-Z) & Outward-Swinging Service Door (door_rear_pivot)
    const rearWallZ = -L.boothD * 0.5 + L.wallThick * 0.5;
    const rearPierW = Math.max(0.14 * S, (L.boothW - L.doorW) * 0.5 - 0.02 * S);
    const fullWallH = L.cabinTopY - L.plinthH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = makeMesh(`booth_rear_pier_${tag}`, makeRoundedBox(rearPierW, fullWallH, L.wallThick, 0.012 * S, 2, smooth), matWood);
        pier.position.set(sgn * (L.boothW * 0.5 - rearPierW * 0.5 - 0.01 * S), L.plinthH + fullWallH * 0.5, rearWallZ);
        animGroup.add(pier);
    }
    const rearLintelH = Math.max(0.10 * S, fullWallH - L.doorH);
    const rearLintel = makeMesh('booth_rear_lintel', makeRoundedBox(L.doorW + 0.06 * S, rearLintelH, L.wallThick + 0.008 * S, 0.010 * S, 1, 2.5), matWood);
    rearLintel.position.set(0, L.cabinTopY - rearLintelH * 0.5, rearWallZ);
    animGroup.add(rearLintel);

    // Hinge on -X edge of rear doorway; leaf extends +X; +Y rotation swings leaf OUTWARD into -Z!
    const doorPivot = markNamedPart(mountPivotAtLocal('door_rear_pivot', animGroup, [-L.doorW * 0.5, L.plinthH + L.doorH * 0.5, rearWallZ - L.wallThick * 0.45], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 100] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_rear_offset', { rot: [0, openAmount * 1.15, 0] });
    const doorLowerH = L.doorH * 0.52;
    const doorUpperH = L.doorH - doorLowerH;
    const doorLower = markNamedPart(makeMesh(
        'booth_rear_door_lower',
        makeRecessedPanel(L.doorW - 0.016 * S, doorLowerH, L.doorThick, 0.055 * S, 0.018 * S, 0.008 * S, { upAxis: '-z' }),
        matWood
    ));
    doorLower.position.set(L.doorW * 0.5, -L.doorH * 0.5 + doorLowerH * 0.5, 0);
    const doorUpperFrame = makeMesh(
        'booth_rear_door_upper',
        makeRecessedPanel(L.doorW - 0.016 * S, doorUpperH, L.doorThick, 0.065 * S, 0.022 * S, 0.008 * S, { upAxis: '-z', omitBack: true }),
        matWood
    );
    doorUpperFrame.position.set(L.doorW * 0.5, L.doorH * 0.5 - doorUpperH * 0.5, 0);
    const doorGlass = makeMesh('booth_rear_door_glass', makeRoundedBox(L.doorW - 0.14 * S, doorUpperH - 0.13 * S, 0.012 * S, 0.003 * S, 1, 2.6), matGlass, false);
    doorGlass.position.set(L.doorW * 0.5, L.doorH * 0.5 - doorUpperH * 0.5, 0);
    const doorHandle = makeMesh('booth_rear_door_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.13 * S, 0.042 * S, 0.008 * S, 1, 2.5)), matBrass);
    doorHandle.position.set(L.doorW - 0.075 * S, -0.02 * S, -L.doorThick * 0.5 - 0.018 * S);
    for (const hy of [-0.55 * S, 0.45 * S]) {
        const hinge = makeMesh(`booth_rear_hinge_${hy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.022 * S, 0.09 * S, 0.022 * S, 0.007 * S, 1, 2.5), matBrass);
        hinge.position.set(0.006 * S, hy, -L.doorThick * 0.48);
        doorOff.add(hinge);
    }
    doorOff.add(doorLower, doorUpperFrame, doorGlass, doorHandle);

    // 7. Interior Curator Stool & Ceiling Downlight (visible through glass & rear door)
    const stoolPedGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.15 * S, 0.025 * S], [0.032 * S, 0.07 * S],
        [0.026 * S, 0.48 * S], [0.09 * S, 0.50 * S], [0, 0.50 * S]
    ], 12);
    const stoolPed = makeMesh('booth_curator_stool_base', stoolPedGeo, matDark);
    stoolPed.position.set(0.14 * S, L.plinthH + 0.015 * S, -0.14 * S);
    const stoolSeat = makeMesh('booth_curator_stool_seat', makeRoundedBox(0.30 * S, 0.075 * S, 0.30 * S, 0.032 * S, 2, 2.2), matVelvet);
    stoolSeat.position.set(0.14 * S, L.plinthH + 0.54 * S, -0.14 * S);
    const ceilLamp = makeMesh('booth_ceiling_lamp', new THREE.SphereGeometry(0.055 * S, 10, 8), matGlow, false);
    ceilLamp.scale.set(1.2, 0.55, 1.2);
    ceilLamp.position.set(0, L.cabinTopY - 0.02 * S, 0);
    animGroup.add(stoolPed, stoolSeat, ceilLamp);
    stoolPedGeo.dispose();

    // 8. Crown Cornice, Stepped Mansard Roof Cap & Optional Marquee Canopy
    const cornice = markNamedPart(makeMesh(
        'booth_crown_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.14 * S, 0.11 * S, L.boothD + 0.14 * S, 0.018 * S, 2, smooth)),
        matWood
    ));
    cornice.position.set(0, L.cabinTopY + 0.055 * S, 0);
    const roofTrim = makeMesh(
        'booth_roof_brass_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.17 * S, 0.032 * S, L.boothD + 0.17 * S, 0.008 * S, 1, 2.5)),
        matBrass
    );
    roofTrim.position.set(0, L.cabinTopY + 0.118 * S, 0);
    const roofCap = markNamedPart(makeMesh(
        'booth_mansard_roof',
        makeRoundedBox(L.boothW + 0.02 * S, 0.16 * S, L.boothD + 0.02 * S, 0.035 * S, 2, 2.4, 0.78),
        matDark
    ));
    roofCap.position.set(0, L.cabinTopY + 0.20 * S, 0);
    const roofFinialGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.042 * S, 0.04 * S], [0.018 * S, 0.09 * S], [0.032 * S, 0.13 * S], [0, 0.17 * S]], 12);
    const roofFinial = makeMesh('booth_roof_finial', roofFinialGeo, matBrass);
    roofFinial.position.set(0, L.cabinTopY + 0.27 * S, 0);
    animGroup.add(cornice, roofTrim, roofCap, roofFinial);
    roofFinialGeo.dispose();

    if (hasMarqueeCanopy) {
        const marqueeY = L.cabinTopY + 0.11 * S;
        const marqueeZ = L.boothD * 0.5 + L.canopyOverhang * 0.55;
        const canopyDeck = markNamedPart(makeMesh(
            'booth_marquee_canopy',
            makeRoundedBox(L.boothW + 0.22 * S, L.canopyH, L.canopyOverhang + 0.14 * S, 0.020 * S, 2, smooth),
            matWood
        ));
        canopyDeck.position.set(0, marqueeY, marqueeZ);
        const marqueeFrame = markNamedPart(makeMesh(
            'booth_marquee_frame',
            makeRecessedPanel(L.boothW - 0.04 * S, L.canopyH - 0.035 * S, 0.042 * S, 0.024 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' }),
            matBrass
        ));
        marqueeFrame.position.set(0, marqueeY, marqueeZ + (L.canopyOverhang + 0.14 * S) * 0.5 + 0.012 * S);
        animGroup.add(canopyDeck, marqueeFrame);
        mountSurfaceDecal('booth_marquee_sign', marqueeFrame, matMarqueeDecal, [L.boothW - 0.11 * S, L.canopyH - 0.088 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.014 * S, surfaceOffset: 0.004
        });

        // Brass Pediment & Circular Gallery Clock above Marquee
        const clockBezelGeo = makeLatheProfile([
            [0, 0], [L.rClock + 0.022 * S, 0], [L.rClock + 0.022 * S, 0.046 * S],
            [L.rClock, 0.056 * S], [0, 0.056 * S]
        ], 20);
        const clockBezel = markNamedPart(makeMesh('booth_gallery_clock', clockBezelGeo, matBrass));
        clockBezel.rotation.x = Math.PI * 0.5;
        clockBezel.position.set(0, marqueeY + L.canopyH * 0.5 + L.rClock * 0.72, marqueeZ + 0.09 * S);
        animGroup.add(clockBezel);
        mountSurfaceDecal('booth_clock_face', clockBezel, matClockDecal, [L.rClock * 1.78, L.rClock * 1.78], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });
        clockBezelGeo.dispose();

        // Twin Corbel Struts + Flanking Brass Sconce Lanterns
        const lanternGlobeGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.052 * S, 0.045 * S], [0.048 * S, 0.105 * S], [0.024 * S, 0.135 * S], [0, 0.135 * S]
        ], 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (L.boothW * 0.5 - 0.04 * S);
            makeStrutBetween(`booth_canopy_corbel_${tag}`, [sx, L.cabinTopY - 0.16 * S, L.boothD * 0.5 - 0.02 * S], [sx, marqueeY - 0.08 * S, marqueeZ + 0.10 * S], 0.015 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
            const lx = sgn * (L.boothW * 0.5 + 0.08 * S);
            const ly = L.cabinTopY - 0.16 * S;
            const lz = L.boothD * 0.5 + 0.06 * S;
            makeStrutBetween(`booth_sconce_arm_${tag}`, [sgn * (L.boothW * 0.5 - 0.02 * S), ly, L.boothD * 0.5 - 0.01 * S], [lx, ly, lz], 0.012 * S, matBrass, { parent: animGroup, embed: 0.014 * S });
            const cap = makeMesh(`booth_sconce_cap_${tag}`, makeRoundedBox(0.095 * S, 0.026 * S, 0.095 * S, 0.009 * S, 1, 2.5), matBrass);
            cap.position.set(lx, ly + 0.015 * S, lz);
            const globe = makeMesh(`booth_sconce_globe_${tag}`, lanternGlobeGeo, matGlass, false);
            globe.position.set(lx, ly - 0.13 * S, lz);
            const bulb = makeMesh(`booth_sconce_bulb_${tag}`, new THREE.SphereGeometry(0.026 * S, 8, 6), matGlow, false);
            bulb.position.set(lx, ly - 0.065 * S, lz);
            animGroup.add(cap, globe, bulb);
        }
        lanternGlobeGeo.dispose();
    }

    // 9. Hero Asymmetric Accent: Brass Queue Stanchion & Draped Velvet Rope (+X Front)
    const stanchionX = L.boothW * 0.5 + 0.34 * S;
    const stanchionZ = L.boothD * 0.5 + 0.14 * S;
    const stanchionH = 0.88 * S;
    const stanchionGeo = makeLatheProfile([
        [0, 0], [L.rStanchionBase, 0], [L.rStanchionBase, 0.024 * S],
        [L.rStanchionBase * 0.72, 0.058 * S], [L.rPost, 0.09 * S],
        [L.rPost, stanchionH - 0.06 * S], [L.rPost * 1.85, stanchionH - 0.03 * S],
        [L.rPost * 1.45, stanchionH], [0, stanchionH]
    ], 14);
    const stanchionMesh = markNamedPart(makeMesh('booth_queue_stanchion', stanchionGeo, matBrass));
    stanchionMesh.position.set(stanchionX, 0, stanchionZ);
    animGroup.add(stanchionMesh);
    stanchionGeo.dispose();

    const ropeAnchorBooth = [L.boothW * 0.5 - 0.01 * S, 0.76 * S, L.boothD * 0.5 - 0.04 * S];
    const ropeAnchorPost = [stanchionX, 0.76 * S, stanchionZ];
    const wallRing = makeMesh('booth_rope_wall_ring', new THREE.SphereGeometry(0.024 * S, 8, 6), matBrass);
    wallRing.position.set(ropeAnchorBooth[0] + 0.018 * S, ropeAnchorBooth[1], ropeAnchorBooth[2]);
    animGroup.add(wallRing);

    const ropePts = [];
    for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        const sag = Math.sin(t * Math.PI) * 0.14 * S;
        ropePts.push([
            ropeAnchorBooth[0] + (ropeAnchorPost[0] - ropeAnchorBooth[0]) * t,
            ropeAnchorBooth[1] - sag,
            ropeAnchorBooth[2] + (ropeAnchorPost[2] - ropeAnchorBooth[2]) * t
        ]);
    }
    const velvetRope = markNamedPart(makeMesh(
        'booth_velvet_rope',
        makeTaperedTube(ropePts, 0.018 * S, { tubularSeg: 14, radialSeg: 8, capEnds: true }),
        matVelvet
    ));
    animGroup.add(velvetRope);

    // 10. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.counterY, L.boothD * 0.5 + 0.01 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-L.boothW * 0.28, L.counterY, L.boothD * 0.5 + 0.01 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinthBase, frontWainscot, counterMesh, cornice, roofCap], {
        name: 'col_booth_body', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    addAutoCollider(stanchionMesh, {
        name: 'col_booth_stanchion', type: 'capsule', parentNode: animGroup, layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}