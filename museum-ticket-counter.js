// Asset: museum_ticket_counter | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Royal curator museum admissions counter with articulated rear staff cash drawer,
// outward-swinging cabinet doors, optional brass-framed glass partition & 512px signage.

export const meta = {
    id: 'museum_ticket_counter',
    name: 'Museum Ticket Counter',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ticket_counter', 'openable_drawer', 'openable_cabinet', 'surface_placement'],
    sceneTags: ['museum', 'gallery', 'ticket_counter', 'reception', 'furniture', 'brass', 'marble', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'grand_mahogany', options: ['grand_mahogany', 'carrara_gilded', 'modern_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.00, min: 1.60, max: 2.40, step: 0.20 },
        hasGlassScreen: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Grand Mahogany Counter', values: { colorway: 'grand_mahogany', accentColor: '', widthSpan: 2.00, hasGlassScreen: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Open Desk', values: { colorway: 'carrara_gilded', accentColor: '', widthSpan: 1.60, hasGlassScreen: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Admissions Booth', values: { colorway: 'grand_mahogany', accentColor: '', widthSpan: 2.40, hasGlassScreen: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Gala Desk', values: { colorway: 'modern_slate', accentColor: '#FF9E2C', widthSpan: 2.00, hasGlassScreen: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Carrara Concierge Desk', values: { colorway: 'carrara_gilded', accentColor: '#00E5FF', widthSpan: 2.20, hasGlassScreen: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['museum_display_vitrine', 'museum_velvet_stanchion', 'museum_audio_guide_kiosk', 'museum_information_lectern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['grand_mahogany', 'carrara_gilded', 'modern_slate'], 'grand_mahogany');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.60, 2.40, 2.00);
    const hasGlassScreen = options.hasGlassScreen !== undefined ? Boolean(options.hasGlassScreen) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasGlassScreen, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        grand_mahogany: {
            wood: '#683824', marble: '#EFE8DC', brass: '#D4A24C',
            iron: '#2D3138', leather: '#244A3C', shade: '#1E6B4B',
            glow: '#FFAE42', brochureA: '#C93B4B', brochureB: '#2F6FD6'
        },
        carrara_gilded: {
            wood: '#D9CFC0', marble: '#F6F4EE', brass: '#DCAD52',
            iron: '#3E444E', leather: '#6E2B38', shade: '#B5842A',
            glow: '#FFF0A8', brochureA: '#2E6F40', brochureB: '#D48A3C'
        },
        modern_slate: {
            wood: '#363D47', marble: '#D8DDE4', brass: '#C0CAD6',
            iron: '#22262D', leather: '#2A4365', shade: '#2F6FD6',
            glow: '#00E5FF', brochureA: '#E07A3A', brochureB: '#3B8C5A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.grand_mahogany;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const W = widthSpan * S;
    const D = 0.86 * S;
    const plinthH = 0.11 * S;
    const deskH = 0.78 * S;
    const counterH = 1.06 * S;
    const topThick = 0.052 * S;
    const frontWallD = 0.30 * S;
    const shelfW = W + 0.08 * S;
    const shelfD = 0.36 * S;
    const frontWallZ = D * 0.5 - frontWallD * 0.5;
    const deskZoneD = D - frontWallD;
    const deskZoneZ = -D * 0.5 + deskZoneD * 0.5;
    const cabW = Math.min(0.76 * S, W * 0.42);
    const cabH = deskH - plinthH - topThick;
    const cabCenterX = W * 0.5 - cabW * 0.5 - 0.10 * S;
    const drawerW = Math.min(0.48 * S, W * 0.28);
    const drawerH = 0.125 * S;
    const drawerD = deskZoneD - 0.08 * S;
    const drawerCenterX = -W * 0.5 + drawerW * 0.5 + 0.12 * S;
    const screenH = 0.72 * S;

    const L = strictLayout({
        S, W, D, plinthH, deskH, counterH, topThick,
        frontWallD, shelfW, shelfD, frontWallZ, deskZoneD, deskZoneZ,
        cabW, cabH, cabCenterX,
        cabShelfY: plinthH + cabH * 0.46,
        rearCavZ: -D * 0.5 + 0.12 * S,
        drawerW, drawerH, drawerD, drawerCenterX,
        drawerY: deskH - topThick - drawerH * 0.5 - 0.015 * S,
        drawerStroke: 0.30 * S,
        screenH,
        marqueeY: counterH + screenH + 0.08 * S,
        passWinW: Math.min(0.54 * S, W * 0.28),
        passWinH: 0.26 * S,
        counterFrontZ: frontWallZ + 0.02 * S,
        rPost: 0.020 * S,
        rKnob: 0.014 * S,
        rTray: 0.095 * S,
        rBulb: 0.024 * S
    });

    const matWood = makeMat('mat_counter_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03,
        weathering: roleProfile.weatheringPreset
    });
    const matMarble = makeMat('mat_marble_top', 'stone_mineral', {
        color: pal.marble, roughness: 0.34, metalness: 0.04,
        clearcoat: 0.35, clearcoatRoughness: 0.22
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_dark_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.46, metalness: 0.42, hdrMetalness: 0.78
    });
    const matLeather = makeMat('mat_leather_pad', 'cloth_accent', {
        color: pal.leather, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matGlass = makeMat('mat_glass_screen', 'glass_clear', {
        color: '#B8E4F8', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.30, side: THREE.FrontSide, depthWrite: false
    });
    const matShade = makeMat('mat_lamp_shade', 'primary_surface', {
        color: pal.shade, roughness: 0.16, metalness: 0.06
    });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBrochureA = makeMat('mat_brochure_a', 'cloth_accent', { color: pal.brochureA, roughness: 0.86, metalness: 0.0 });
    const matBrochureB = makeMat('mat_brochure_b', 'primary_surface', { color: pal.brochureB, roughness: 0.86, metalness: 0.0 });
    const matPaper = makeMat('mat_ticket_paper', 'secondary_trim', { color: '#FAF6EC', roughness: 0.88, metalness: 0.0 });

    const matPlaqueDecal = makeCanvasDecal('mat_front_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A2218';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E3B963';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = 'rgba(227,185,99,0.45)';
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#F2CF7E';
        ctx.font = 'bold 58px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ADMISSIONS', w * 0.5, h * 0.40, w - 76);
        ctx.fillStyle = '#DFC48E';
        ctx.font = '600 26px Georgia, serif';
        ctx.fillText('TICKETS  •  GALLERY MAPS', w * 0.5, h * 0.72, w - 76);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.40, transparent: false });

    const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E242D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5BD67';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF3CE';
        ctx.font = 'bold 74px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TICKETS', w * 0.5, h * 0.52, w - 64);
    }, {
        width: 512, height: 160, roughness: 0.20, metalness: 0.08, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matPosDecal = makeCanvasDecal('mat_pos_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#142030';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1F3A56';
        ctx.fillRect(0, 0, w, 54);
        ctx.fillStyle = '#8FE4FF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('MUSEUM POS  ·  GATE A', 22, 28, w - 44);
        const rows = [
            ['Adult Pass', '$18.00', '#38B2AC'],
            ['Student / Senior', '$12.00', '#4299E1'],
            ['Audio Guide', '$6.00', '#ECC94B']
        ];
        rows.forEach(([label, price, col], idx) => {
            const ry = 82 + idx * 62;
            ctx.fillStyle = '#1C2E42';
            ctx.fillRect(20, ry, w - 40, 48);
            ctx.fillStyle = col;
            ctx.fillRect(20, ry, 10, 48);
            ctx.fillStyle = '#EBF8FF';
            ctx.font = '600 22px sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText(label, 42, ry + 25, w * 0.55);
            ctx.textAlign = 'right';
            ctx.fillStyle = '#FBD38D';
            ctx.fillText(price, w - 34, ry + 25, 120);
        });
        ctx.fillStyle = '#2F855A';
        ctx.fillRect(20, h - 66, w - 40, 46);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ISSUE TICKET', w * 0.5, h - 42, w - 60);
    }, {
        width: 512, height: 360, roughness: 0.14, metalness: 0.05, transparent: false,
        emissive: '#38B2AC', emissiveIntensity: nightMode ? 0.85 : 0.25,
        dayEmissive: '#38B2AC', dayEmissiveIntensity: 0.25,
        nightEmissive: '#38B2AC', nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.grand_mahogany;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_counter_wood) matByName.mat_counter_wood.color.set(p.wood);
        if (matByName.mat_marble_top) matByName.mat_marble_top.color.set(p.marble);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
        if (matByName.mat_leather_pad) matByName.mat_leather_pad.color.set(p.leather);
        if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
        if (matByName.mat_brochure_a) matByName.mat_brochure_a.color.set(p.brochureA);
        if (matByName.mat_brochure_b) matByName.mat_brochure_b.color.set(p.brochureB);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.22);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.55);
        }
        if (matByName.mat_marquee_decal) {
            setDayEmissive(matByName.mat_marquee_decal, g, 0.14);
            setNightEmissive(matByName.mat_marquee_decal, g, 1.15);
        }
    });

    const counterBodyGroup = makeGroup('counter_body_group');
    animGroup.add(counterBodyGroup);

    // 1. Stepped Toe-Kick Plinth & Brass Foot Rail
    const plinthBase = markNamedPart(makeMesh('counter_plinth_base', makeRoundedBox(L.W - 0.06 * S, L.plinthH, L.D - 0.08 * S, 0.012 * S, 2, smooth), matIron));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    const plinthMold = makeMesh('counter_plinth_molding', bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.02 * S, 0.032 * S, L.D - 0.02 * S, 0.008 * S, 2, smooth)), matBrass);
    plinthMold.position.set(0, L.plinthH + 0.012 * S, 0);
    counterBodyGroup.add(plinthBase, plinthMold);

    // Brass visitor foot rail along +Z front base
    const railY = 0.095 * S;
    const railZ = L.D * 0.5 + 0.055 * S;
    const railHalfW = L.W * 0.40;
    makeStrutBetween('visitor_foot_rail_bar', [-railHalfW, railY, railZ], [railHalfW, railY, railZ], 0.016 * S, matBrass, { parent: counterBodyGroup, embed: 0.004 * S });
    for (const [idx, bx] of [-railHalfW * 0.92, 0, railHalfW * 0.92].entries()) {
        makeStrutBetween(`foot_rail_bracket_${idx + 1}`, [bx, railY, L.D * 0.5 - 0.04 * S], [bx, railY, railZ], 0.012 * S, matBrass, { parent: counterBodyGroup, embed: 0.012 * S });
        makeStrutBetween(`foot_rail_post_${idx + 1}`, [bx, 0.005 * S, railZ], [bx, railY, railZ], 0.012 * S, matBrass, { parent: counterBodyGroup, embed: 0.008 * S });
    }

    // 2. Front Wainscoted Wall & Side Cheeks
    const frontWallH = L.counterH - L.plinthH - L.topThick;
    const frontWallY = L.plinthH + frontWallH * 0.5;
    const frontCore = markNamedPart(makeMesh('counter_front_core', makeRoundedBox(L.W, frontWallH, L.frontWallD, 0.012 * S, 2, smooth), matWood));
    frontCore.position.set(0, frontWallY, L.frontWallZ);
    counterBodyGroup.add(frontCore);

    // Side end walls spanning full counter depth
    const sideWallThick = 0.075 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.W * 0.5 - sideWallThick * 0.5);
        const sideLower = markNamedPart(makeMesh(`counter_side_wall_${tag}`, makeRoundedBox(sideWallThick, L.deskH - L.plinthH, L.D - 0.02 * S, 0.010 * S, 2, smooth), matWood));
        sideLower.position.set(sx, L.plinthH + (L.deskH - L.plinthH) * 0.5, 0);
        const sidePanel = makeMesh(`counter_side_recess_${tag}`, makeRecessedPanel(0.030 * S, L.deskH - L.plinthH - 0.14 * S, L.D - 0.22 * S, 0.036 * S, 0.014 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matWood);
        sidePanel.position.set(sgn * (L.W * 0.5 + 0.006 * S), L.plinthH + (L.deskH - L.plinthH) * 0.5, 0);
        const sideCap = makeMesh(`counter_side_cap_${tag}`, makeRoundedBox(sideWallThick + 0.024 * S, 0.036 * S, L.D + 0.01 * S, 0.008 * S, 2, smooth), matMarble);
        sideCap.position.set(sx, L.deskH + 0.010 * S, -0.02 * S);
        counterBodyGroup.add(sideLower, sidePanel, sideCap);
    }

    // 3 Front Wainscoting Bays + 4 Fluted Architectural Pilasters
    const bayCount = 3;
    const pilasterW = 0.085 * S;
    const usableW = L.W - 0.16 * S;
    const bayStep = usableW / bayCount;
    const bayW = bayStep - pilasterW - 0.025 * S;
    const bayH = frontWallH - 0.14 * S;
    let centerBayMesh = null;
    let leftBayMesh = null;

    for (let i = 0; i < bayCount; i++) {
        const bx = -usableW * 0.5 + bayStep * (i + 0.5);
        const bay = markNamedPart(makeMesh(`front_wainscot_bay_${i + 1}`, makeRecessedPanel(bayW, bayH, 0.036 * S, 0.040 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }), matWood));
        bay.position.set(bx, frontWallY, L.D * 0.5 + 0.006 * S);
        const bead = makeMesh(`front_bay_brass_trim_${i + 1}`, makeRecessedPanel(bayW - 0.056 * S, bayH - 0.056 * S, 0.018 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }), matBrass);
        bead.position.set(bx, frontWallY, L.D * 0.5 + 0.016 * S);
        counterBodyGroup.add(bay, bead);
        if (i === 1) centerBayMesh = bay;
        if (i === 2) leftBayMesh = bay;
    }

    const capGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.052 * S, 0.018 * S], [0.038 * S, 0.044 * S], [0, 0.044 * S]], 10);
    for (let p = 0; p <= bayCount; p++) {
        const px = -usableW * 0.5 + bayStep * p;
        const pil = makeMesh(`front_pilaster_${p + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(pilasterW, frontWallH - 0.02 * S, 0.048 * S, 0.010 * S, 2, smooth)), matWood);
        pil.position.set(px, frontWallY, L.D * 0.5 + 0.014 * S);
        const capTop = makeMesh(`pilaster_cap_top_${p + 1}`, capGeo, matBrass);
        capTop.position.set(px, frontWallY + frontWallH * 0.5 - 0.048 * S, L.D * 0.5 + 0.018 * S);
        const capBot = makeMesh(`pilaster_cap_bot_${p + 1}`, capGeo, matBrass);
        capBot.position.set(px, frontWallY - frontWallH * 0.5 + 0.004 * S, L.D * 0.5 + 0.018 * S);
        counterBodyGroup.add(pil, capTop, capBot);
    }
    capGeo.dispose();

    // Front "ADMISSIONS" Brass Plaque (mounted strictly proud of center wainscoting via mountOnBounds)
    const plaqueW = Math.min(bayW * 0.88, 0.50 * S);
    const plaqueH = Math.min(bayH * 0.38, 0.24 * S);
    const plaqueFrame = markNamedPart(makeMesh('front_admissions_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.007 * S, 2, smooth)), matBrass));
    mountOnBounds(plaqueFrame, centerBayMesh, '+z', -0.002 * S, [0, 0.04 * S, 0], counterBodyGroup);
    mountSurfaceDecal('decal_front_plaque', plaqueFrame, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.84], { face: '+z', surfaceOffset: 0.0045 });

    // Asymmetric Front-Left Brochure & Gallery Map Pocket
    if (leftBayMesh) {
        const pocketW = Math.min(bayW * 0.72, 0.34 * S);
        const pocketH = 0.22 * S;
        const pocketD = 0.055 * S;
        const pocket = markNamedPart(makeMesh('front_brochure_pocket', makeRecessedPanel(pocketW, pocketH, pocketD, 0.014 * S, pocketH * 0.78, 0.005 * S, { upAxis: '+y' }), matBrass));
        mountOnBounds(pocket, leftBayMesh, '+z', 0.006 * S, [0, -0.06 * S, 0], counterBodyGroup);
        const mapMats = [matBrochureA, matPaper, matBrochureB];
        for (let m = 0; m < 3; m++) {
            const pamphlet = makeMesh(`gallery_map_brochure_${m + 1}`, makeRoundedBox(pocketW * 0.26, 0.20 * S, 0.008 * S, 0.002 * S, 1, 2.5), mapMats[m]);
            pamphlet.position.set(
                pocket.position.x + (m - 1) * (pocketW * 0.28),
                pocket.position.y + 0.055 * S,
                pocket.position.z + (m - 1) * 0.006 * S
            );
            pamphlet.rotation.set(0.08, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.08);
            counterBodyGroup.add(pamphlet);
        }
    }

    // 3. Two-Tier Marble Countertops (Lower Staff Desk @ 0.78m + Raised Visitor Transaction Shelf @ 1.06m)
    const staffDesk = markNamedPart(makeMesh('staff_work_desk', bakeConvexEdgeHighlight(makeRoundedBox(L.W - sideWallThick * 1.4, L.topThick, L.deskZoneD + 0.06 * S, 0.014 * S, 2, smooth)), matMarble));
    staffDesk.position.set(0, L.deskH - L.topThick * 0.5, L.deskZoneZ + 0.02 * S);
    const visitorLedge = markNamedPart(makeMesh('visitor_transaction_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.topThick, L.shelfD, 0.016 * S, 2, smooth)), matMarble));
    visitorLedge.position.set(0, L.counterH - L.topThick * 0.5, L.counterFrontZ);
    const ledgeUnderTrim = makeMesh('visitor_ledge_brass_lip', makeRoundedBox(L.shelfW - 0.03 * S, 0.018 * S, L.shelfD - 0.03 * S, 0.005 * S, 1, 2.5), matBrass);
    ledgeUnderTrim.position.set(0, L.counterH - L.topThick - 0.007 * S, L.counterFrontZ);
    counterBodyGroup.add(staffDesk, visitorLedge, ledgeUnderTrim);

    // Recessed Brass Coin / Ticket Pass-Through Tray on Visitor Ledge
    const trayGeo = makeLatheProfile([[0, 0], [L.rTray, 0], [L.rTray * 1.06, 0.014 * S], [L.rTray * 0.88, 0.016 * S], [L.rTray * 0.76, 0.006 * S], [0, 0.006 * S]], 16);
    const coinTray = markNamedPart(makeMesh('brass_coin_tray', trayGeo, matBrass));
    coinTray.position.set(0, L.counterH - 0.002 * S, L.counterFrontZ + 0.015 * S);
    counterBodyGroup.add(coinTray);
    trayGeo.dispose();

    // 4. Staff Desk Equipment (Leather Blotter, POS Ticketing Monitor, Ticket Printer & Banker's Lamp)
    const blotter = makeMesh('staff_leather_blotter', makeRoundedBox(L.W * 0.34, 0.008 * S, L.deskZoneD * 0.54, 0.004 * S, 1, 2.5), matLeather);
    blotter.position.set(-L.W * 0.06, L.deskH + 0.003 * S, L.deskZoneZ - 0.02 * S);
    counterBodyGroup.add(blotter);

    // POS Ticketing Monitor (angled toward staff -Z)
    const posX = L.W * 0.20;
    const posZ = L.deskZoneZ + 0.05 * S;
    const posGroup = makeGroup('pos_terminal_group');
    posGroup.position.set(posX, L.deskH, posZ);
    posGroup.rotation.y = Math.PI + 0.16;
    const posBase = makeMesh('pos_stand_base', makeRoundedBox(0.16 * S, 0.018 * S, 0.14 * S, 0.006 * S, 2, smooth), matIron);
    posBase.position.set(0, 0.009 * S, 0);
    const posNeck = makeMesh('pos_stand_neck', makeRoundedBox(0.044 * S, 0.16 * S, 0.036 * S, 0.008 * S, 1, 2.5), matIron);
    posNeck.position.set(0, 0.095 * S, -0.02 * S);
    posNeck.rotation.x = -0.18;
    const posScreenHost = markNamedPart(makeMesh('pos_monitor_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.030 * S, 0.010 * S, 2, smooth)), matIron));
    posScreenHost.position.set(0, 0.21 * S, 0.01 * S);
    posScreenHost.rotation.x = -0.22;
    posGroup.add(posBase, posNeck, posScreenHost);
    mountSurfaceDecal('decal_pos_screen', posScreenHost, matPosDecal, [0.285 * S, 0.188 * S], { face: '+z', surfaceOffset: 0.0045 });
    counterBodyGroup.add(posGroup);

    // Thermal Ticket Printer + Protruding Printed Ticket Stub
    const prtX = -L.W * 0.02;
    const prtZ = L.deskZoneZ + 0.11 * S;
    const printer = markNamedPart(makeMesh('ticket_printer_body', makeRoundedBox(0.15 * S, 0.11 * S, 0.17 * S, 0.014 * S, 2, smooth), matIron));
    printer.position.set(prtX, L.deskH + 0.052 * S, prtZ);
    const printerSlot = makeMesh('ticket_printer_slot', makeRoundedBox(0.09 * S, 0.012 * S, 0.020 * S, 0.003 * S, 1, 2.5), matBrass);
    printerSlot.position.set(prtX, L.deskH + 0.106 * S, prtZ - 0.04 * S);
    const ticketStub = makeMesh('printed_ticket_stub', makeRoundedBox(0.072 * S, 0.042 * S, 0.004 * S, 0.001 * S, 1, 2.5), matPaper);
    ticketStub.position.set(prtX, L.deskH + 0.122 * S, prtZ - 0.055 * S);
    ticketStub.rotation.x = -0.35;
    counterBodyGroup.add(printer, printerSlot, ticketStub);

    // Asymmetric Classic Museum Banker's Lamp (on staff desk left side)
    const lampX = -L.W * 0.34;
    const lampZ = L.deskZoneZ + 0.07 * S;
    const lampBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.062 * S, 0.020 * S], [0.026 * S, 0.036 * S], [0.016 * S, 0.050 * S], [0, 0.050 * S]], 14);
    const lampBase = markNamedPart(makeMesh('bankers_lamp_base', lampBaseGeo, matBrass));
    lampBase.position.set(lampX, L.deskH - 0.002 * S, lampZ);
    counterBodyGroup.add(lampBase);
    lampBaseGeo.dispose();
    makeStrutBetween('bankers_lamp_stem', [lampX, L.deskH + 0.035 * S, lampZ], [lampX, L.deskH + 0.255 * S, lampZ], 0.010 * S, matBrass, { parent: counterBodyGroup, embed: 0.010 * S });
    const lampShade = markNamedPart(makeMesh('bankers_lamp_shade', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.076 * S, 0.105 * S, 0.022 * S, 2, 2.3, 0.72)), matShade));
    lampShade.position.set(lampX, L.deskH + 0.275 * S, lampZ - 0.012 * S);
    lampShade.rotation.x = 0.22;
    const lampBulb = makeMesh('bankers_lamp_bulb', new THREE.SphereGeometry(L.rBulb, 10, 8), matGlow, false);
    lampBulb.position.set(lampX, L.deskH + 0.252 * S, lampZ - 0.015 * S);
    counterBodyGroup.add(lampShade, lampBulb);

    // 5. Rear Staff Cabinetry (Recessed Interior Bay + Outward-Swinging Doors + Sliding Cash Drawer)
    const cabDepth = L.deskZoneD - 0.04 * S;
    const cabY = L.plinthH + L.cabH * 0.5;
    const cabBody = markNamedPart(makeMesh('rear_storage_cabinet', makeRecessedPanel(L.cabW, L.cabH, cabDepth, 0.034 * S, cabDepth - 0.05 * S, 0.008 * S, { upAxis: '-z' }), matWood));
    cabBody.position.set(L.cabCenterX, cabY, -L.D * 0.5 + cabDepth * 0.5 + 0.02 * S);
    const cabShelf = makeMesh('rear_cabinet_inner_shelf', makeRoundedBox(L.cabW - 0.08 * S, 0.024 * S, cabDepth - 0.09 * S, 0.005 * S, 1, 2.5), matWood);
    cabShelf.position.set(L.cabCenterX, L.cabShelfY, -L.D * 0.5 + cabDepth * 0.5 + 0.035 * S);
    counterBodyGroup.add(cabBody, cabShelf);

    // Recessed Rear Cable Panel in Knee-Well
    const cablePanel = makeMesh('rear_knee_cable_panel', makeRecessedPanel(0.32 * S, 0.18 * S, 0.024 * S, 0.016 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' }), matIron);
    cablePanel.position.set(L.drawerCenterX, L.plinthH + 0.28 * S, L.frontWallZ - L.frontWallD * 0.5 - 0.004 * S);
    counterBodyGroup.add(cablePanel);

    // Outward-Swinging Rear Service Doors (-Z face: +X hinge swings -Y outward, -X hinge swings +Y outward)
    const doorBayInnerW = L.cabW - 0.06 * S;
    const doorW = doorBayInnerW * 0.5 - 0.006 * S;
    const doorH = L.cabH - 0.05 * S;
    const doorThick = 0.026 * S;
    const doorHingeZ = -L.D * 0.5 + 0.02 * S;
    const maxDoorRad = 1.65;

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.cabCenterX + doorBayInnerW * 0.5, cabY, doorHingeZ], {
        role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -openAmount * maxDoorRad, 0] });
    const doorLPanel = markNamedPart(makeMesh('rear_door_l_panel', makeRecessedPanel(doorW, doorH, doorThick, 0.030 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }), matWood));
    doorLPanel.position.set(-doorW * 0.5, 0, -doorThick * 0.5);
    const doorLKnob = makeMesh('rear_door_l_knob', new THREE.SphereGeometry(L.rKnob, 8, 6), matBrass);
    doorLKnob.position.set(-doorW + 0.036 * S, 0.04 * S, -doorThick - L.rKnob * 0.8);
    doorLOff.add(doorLPanel, doorLKnob);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.cabCenterX - doorBayInnerW * 0.5, cabY, doorHingeZ], {
        role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, openAmount * maxDoorRad, 0] });
    const doorRPanel = markNamedPart(makeMesh('rear_door_r_panel', makeRecessedPanel(doorW, doorH, doorThick, 0.030 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }), matWood));
    doorRPanel.position.set(doorW * 0.5, 0, -doorThick * 0.5);
    const doorRKnob = makeMesh('rear_door_r_knob', new THREE.SphereGeometry(L.rKnob, 8, 6), matBrass);
    doorRKnob.position.set(doorW - 0.036 * S, 0.04 * S, -doorThick - L.rKnob * 0.8);
    doorROff.add(doorRPanel, doorRKnob);

    // Articulated Rear Staff Cash / Ticket Drawer (prismatic_slide outward toward -Z)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [L.drawerCenterX, L.drawerY, -L.D * 0.5 + 0.035 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('cash_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerLiner = makeMesh('cash_drawer_velvet_liner', makeRoundedBox(L.drawerW - 0.044 * S, 0.010 * S, L.drawerD - 0.044 * S, 0.003 * S, 1, 2.5), matLeather);
    drawerLiner.position.set(0, -L.drawerH * 0.30, L.drawerD * 0.5);
    const drawerDiv = makeMesh('cash_drawer_divider', makeRoundedBox(0.014 * S, L.drawerH * 0.55, L.drawerD - 0.05 * S, 0.003 * S, 1, 2.5), matWood);
    drawerDiv.position.set(0, -0.01 * S, L.drawerD * 0.5);
    const drawerFront = makeMesh('cash_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, smooth)), matWood);
    drawerFront.position.set(0, 0, -0.008 * S);
    const drawerPull = makeMesh('cash_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, 0, -0.026 * S);
    drawerOff.add(drawerBox, drawerLiner, drawerDiv, drawerFront, drawerPull);

    // 6. Optional Brass-Framed Protective Glass Partition & Illuminated "TICKETS" Marquee
    let screenGroup = null;
    if (hasGlassScreen) {
        screenGroup = makeGroup('glass_partition_group');
        animGroup.add(screenGroup);

        const screenZ = L.counterFrontZ + 0.03 * S;
        const outerHalfW = L.W * 0.46;
        const innerHalfW = L.passWinW * 0.5;
        const postBaseGeo = makeLatheProfile([[0, 0], [0.040 * S, 0], [0.036 * S, 0.018 * S], [L.rPost * 1.15, 0.042 * S], [0, 0.042 * S]], 12);
        const finialGeo = makeLatheProfile([[0, 0], [L.rPost * 1.3, 0.015 * S], [L.rPost * 0.9, 0.048 * S], [0.012 * S, 0.072 * S], [0, 0.084 * S]], 12);

        const postXs = [-outerHalfW, -innerHalfW, innerHalfW, outerHalfW];
        for (const [idx, px] of postXs.entries()) {
            const pBase = makeMesh(`screen_post_base_${idx + 1}`, postBaseGeo, matBrass);
            pBase.position.set(px, L.counterH - 0.004 * S, screenZ);
            screenGroup.add(pBase);
            makeStrutBetween(`screen_post_${idx + 1}`, [px, L.counterH - 0.012 * S, screenZ], [px, L.counterH + L.screenH + 0.01 * S, screenZ], L.rPost, matBrass, { parent: screenGroup, embed: 0.008 * S });
            if (idx === 0 || idx === 3) {
                const fin = makeMesh(`screen_finial_${idx === 0 ? 'r' : 'l'}`, finialGeo, matBrass);
                fin.position.set(px, L.counterH + L.screenH + 0.025 * S, screenZ);
                screenGroup.add(fin);
            }
        }
        postBaseGeo.dispose();
        finialGeo.dispose();

        // Top brass transom header bar & center pass-through crossbar
        makeStrutBetween('screen_top_rail', [-outerHalfW - 0.02 * S, L.counterH + L.screenH, screenZ], [outerHalfW + 0.02 * S, L.counterH + L.screenH, screenZ], 0.018 * S, matBrass, { parent: screenGroup, embed: 0.008 * S });
        makeStrutBetween('screen_pass_transom', [-innerHalfW, L.counterH + L.passWinH, screenZ], [innerHalfW, L.counterH + L.passWinH, screenZ], 0.014 * S, matBrass, { parent: screenGroup, embed: 0.010 * S });

        // Tempered Glass Panes (left, right, and upper center above pass-through window)
        const sideGlassW = outerHalfW - innerHalfW - L.rPost * 1.4;
        const sideGlassH = L.screenH - 0.03 * S;
        const glassThick = 0.010 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const gx = sgn * (innerHalfW + outerHalfW) * 0.5;
            const pane = markNamedPart(makeMesh(`partition_glass_${tag}`, makeRoundedBox(sideGlassW, sideGlassH, glassThick, 0.003 * S, 1, 2.5), matGlass, false));
            pane.position.set(gx, L.counterH + sideGlassH * 0.5 + 0.01 * S, screenZ);
            screenGroup.add(pane);
        }

        const upperGlassW = L.passWinW - L.rPost * 1.4;
        const upperGlassH = L.screenH - L.passWinH - 0.03 * S;
        const centerPane = markNamedPart(makeMesh('partition_glass_center', makeRoundedBox(upperGlassW, upperGlassH, glassThick, 0.003 * S, 1, 2.5), matGlass, false));
        centerPane.position.set(0, L.counterH + L.passWinH + upperGlassH * 0.5 + 0.012 * S, screenZ);
        screenGroup.add(centerPane);

        // Circular Brass Acoustic Speak-Grille Medallion on Upper Center Glass
        const speakRingGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.018 * S], [0.044 * S, 0.018 * S], [0.044 * S, 0.004 * S], [0, 0.004 * S]], 16);
        const speakGrille = makeMesh('acoustic_speak_grille', speakRingGeo, matBrass);
        speakGrille.rotation.x = Math.PI * 0.5;
        speakGrille.position.set(0, L.counterH + L.passWinH + upperGlassH * 0.45, screenZ - 0.009 * S);
        screenGroup.add(speakGrille);
        speakRingGeo.dispose();

        // Crowned Illuminated "TICKETS" Marquee Signboard
        const marqW = Math.min(L.passWinW + 0.28 * S, L.W * 0.56);
        const marqH = 0.19 * S;
        const marqD = 0.075 * S;
        const marqueeBox = markNamedPart(makeMesh('tickets_marquee_box', bakeConvexEdgeHighlight(makeRoundedBox(marqW, marqH, marqD, 0.012 * S, 2, smooth)), matIron));
        marqueeBox.position.set(0, L.marqueeY, screenZ);
        const marqueeCap = makeMesh('tickets_marquee_cornice', bakeConvexEdgeHighlight(makeRoundedBox(marqW + 0.05 * S, 0.028 * S, marqD + 0.03 * S, 0.008 * S, 2, smooth)), matBrass);
        marqueeCap.position.set(0, L.marqueeY + marqH * 0.5 + 0.010 * S, screenZ);
        const marqueeGlowStrip = makeMesh('tickets_marquee_accent_strip', makeRoundedBox(marqW - 0.04 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5), matGlow, false);
        marqueeGlowStrip.position.set(0, L.marqueeY - marqH * 0.5 - 0.005 * S, screenZ + marqD * 0.32);
        screenGroup.add(marqueeBox, marqueeCap, marqueeGlowStrip);
        mountSurfaceDecal('decal_marquee_front', marqueeBox, matMarqueeDecal, [marqW * 0.90, marqH * 0.78], { face: '+z', surfaceOffset: 0.0045 });
    }

    // 7. Standard Sockets & Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, L.deskZoneZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.counterH, L.counterFrontZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, 0.01 * S, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.cabCenterX, L.cabShelfY + 0.015 * S, L.rearCavZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(counterBodyGroup, { name: 'col_counter_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (screenGroup) {
        addAutoCollider(screenGroup, { name: 'col_glass_partition', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}