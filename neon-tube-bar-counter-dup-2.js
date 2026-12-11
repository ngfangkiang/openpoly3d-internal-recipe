// Asset: neon_tube_bar_counter | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Two-tier cyberpunk lounge bar counter with bent neon tubes, chrome footrest rail,
// draft tap tower, outward-swinging rear service doors, sliding ice drawer, and optional overhead neon rack.

export const meta = {
    id: 'neon_tube_bar_counter',
    name: 'Neon Tube Bar Counter',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bar_counter', 'openable_cabinet', 'openable_drawer', 'surface_placement', 'neon_lighting'],
    sceneTags: ['bar', 'counter', 'neon', 'lounge', 'cyberpunk', 'furniture', 'retail_shop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyber_magenta', options: ['cyber_magenta', 'miami_teal', 'amber_lounge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.00, min: 1.60, max: 2.40, step: 0.20 },
        hasOverheadRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cyber Magenta Bar', values: { colorway: 'cyber_magenta', accentColor: '', widthSpan: 2.00, hasOverheadRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Teal Counter', values: { colorway: 'miami_teal', accentColor: '', widthSpan: 1.60, hasOverheadRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Amber Lounge', values: { colorway: 'amber_lounge', accentColor: '', widthSpan: 2.40, hasOverheadRack: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Neon Glow', values: { colorway: 'cyber_magenta', accentColor: '#00E5FF', widthSpan: 2.00, hasOverheadRack: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Top Miami Bar', values: { colorway: 'miami_teal', accentColor: '#FF3B6B', widthSpan: 2.20, hasOverheadRack: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['neon_chrome_barstool', 'cyber_jukebox_terminal', 'backbar_bottle_display_rack', 'neon_lounge_booth_sofa'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyber_magenta', 'miami_teal', 'amber_lounge'], 'cyber_magenta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.60, 2.40, 2.00);
    const hasOverheadRack = options.hasOverheadRack !== undefined ? Boolean(options.hasOverheadRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasOverheadRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cyber_magenta: {
            body: '#25293A',
            trim: '#373E56',
            top: '#1C202E',
            metal: '#C4D0DC',
            plinth: '#1A1D28',
            neonA: '#FF3B6B',
            neonB: '#00E5FF',
            bottleA: '#2F8F6B',
            bottleB: '#D97B29',
            bottleC: '#7D4AD8'
        },
        miami_teal: {
            body: '#233942',
            trim: '#355663',
            top: '#EDE6DA',
            metal: '#D4B06A',
            plinth: '#192930',
            neonA: '#00E5FF',
            neonB: '#FF5C93',
            bottleA: '#2E9FA8',
            bottleB: '#E2A03F',
            bottleC: '#D64F6C'
        },
        amber_lounge: {
            body: '#3C2A21',
            trim: '#5A3E2F',
            top: '#241B17',
            metal: '#D4A24C',
            plinth: '#211713',
            neonA: '#FF9E2C',
            neonB: '#FF4B5C',
            bottleA: '#3D7A4F',
            bottleB: '#C76D2C',
            bottleC: '#8E3E4B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cyber_magenta;
    const neonPrimaryHex = resolveHex(accentColor, pal.neonA);
    const neonSecondaryHex = pal.neonB;

    const L = strictLayout({
        S,
        barW: widthSpan * S,
        barH: 1.05 * S,
        prepH: 0.82 * S,
        barD: 0.78 * S,
        bodyW: (widthSpan - 0.10) * S,
        bodyD: 0.56 * S,
        plinthH: 0.11 * S,
        topThick: 0.062 * S,
        prepThick: 0.044 * S,
        topCenterZ: 0.08 * S,
        prepCenterZ: -0.19 * S,
        railY: 0.19 * S,
        railZ: 0.35 * S,
        rRail: 0.018 * S,
        rTube: 0.011 * S,
        rPost: 0.024 * S,
        rackTopY: 2.04 * S,
        rackBeamH: 0.11 * S,
        cabW: Math.min(0.86 * S, (widthSpan - 0.44) * 0.54 * S),
        cabH: 0.58 * S,
        cabD: 0.22 * S,
        drawerW: Math.min(0.54 * S, (widthSpan - 0.44) * 0.34 * S),
        drawerH: 0.14 * S,
        drawerD: 0.38 * S,
        drawerStroke: 0.26 * S,
        smooth: clamp(roleProfile.smoothness, 2.25, 2.60, 2.45),
        hasOverheadRack
    });

    const matBody = makeMat('mat_bar_body', 'primary_surface', {
        color: pal.body, roughness: 0.80, metalness: 0.04, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_bar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.08, microKind: 'leather'
    });
    const matTop = makeMat('mat_bar_top', 'stone_mineral', {
        color: pal.top, roughness: 0.36, metalness: 0.06, clearcoat: 0.35, clearcoatRoughness: 0.22
    });
    const matPlinth = makeMat('mat_bar_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_bar_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_bar_dark_metal', 'metal_hardware', {
        color: '#2A303B', roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84
    });
    const matGlass = makeMat('mat_bar_glass', 'glass_clear', {
        color: '#BCE6F8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matBottleA = makeMat('mat_bottle_a', 'glass_clear', {
        color: pal.bottleA, roughness: 0.14, metalness: 0.10
    });
    const matBottleB = makeMat('mat_bottle_b', 'glass_clear', {
        color: pal.bottleB, roughness: 0.14, metalness: 0.10
    });
    const matBottleC = makeMat('mat_bottle_c', 'glass_clear', {
        color: pal.bottleC, roughness: 0.14, metalness: 0.10
    });
    const matNeonA = makeMat('mat_neon_primary', 'emissive_core', {
        color: neonPrimaryHex, roughness: 0.10, metalness: 0.05,
        emissive: neonPrimaryHex, emissiveIntensity: nightMode ? 1.75 : 0.40,
        dayEmissive: neonPrimaryHex, dayEmissiveIntensity: 0.40,
        nightEmissive: neonPrimaryHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matNeonB = makeMat('mat_neon_secondary', 'emissive_core', {
        color: neonSecondaryHex, roughness: 0.10, metalness: 0.05,
        emissive: neonSecondaryHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: neonSecondaryHex, dayEmissiveIntensity: 0.35,
        nightEmissive: neonSecondaryHex, nightEmissiveIntensity: 1.55
    });

    const matSignDecal = makeCanvasDecal('decal_neon_bar_sign', (ctx, w, h) => {
        ctx.fillStyle = '#141724';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = neonPrimaryHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = neonSecondaryHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NEON LOUNGE', w * 0.5, h * 0.44, w - 84);
        ctx.fillStyle = neonSecondaryHex;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('CRAFT DRINKS • OPEN LATE', w * 0.5, h * 0.74, w - 96);
    }, {
        width: 512, height: 192, roughness: 0.24, metalness: 0.06, transparent: false,
        dayEmissive: neonPrimaryHex, dayEmissiveIntensity: 0.22,
        nightEmissive: neonPrimaryHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyber_magenta;
        const nA = rHex(applied.accentColor, p.neonA);
        const nB = p.neonB;
        if (matByName.mat_bar_body) matByName.mat_bar_body.color.set(p.body);
        if (matByName.mat_bar_trim) matByName.mat_bar_trim.color.set(p.trim);
        if (matByName.mat_bar_top) matByName.mat_bar_top.color.set(p.top);
        if (matByName.mat_bar_plinth) matByName.mat_bar_plinth.color.set(p.plinth);
        if (matByName.mat_bar_metal) matByName.mat_bar_metal.color.set(p.metal);
        if (matByName.mat_neon_primary) {
            matByName.mat_neon_primary.color.set(nA);
            setDayEmissive(matByName.mat_neon_primary, nA, 0.40);
            setNightEmissive(matByName.mat_neon_primary, nA, 1.75);
        }
        if (matByName.mat_neon_secondary) {
            matByName.mat_neon_secondary.color.set(nB);
            setDayEmissive(matByName.mat_neon_secondary, nB, 0.35);
            setNightEmissive(matByName.mat_neon_secondary, nB, 1.55);
        }
        if (matByName.decal_neon_bar_sign) {
            setDayEmissive(matByName.decal_neon_bar_sign, nA, 0.22);
            setNightEmissive(matByName.decal_neon_bar_sign, nA, 1.15);
        }
    });

    // --- 1. Base Plinth & Main Bar Carcass ---
    const plinth = markNamedPart(makeMesh(
        'bar_base_plinth',
        makeRoundedBox(L.bodyW - 0.04 * S, L.plinthH, L.bodyD - 0.04 * S, 0.014 * S, 2, L.smooth),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const kickGlowPts = [
        [-L.bodyW * 0.46, L.plinthH * 0.38, L.bodyD * 0.5 - 0.010 * S],
        [L.bodyW * 0.46, L.plinthH * 0.38, L.bodyD * 0.5 - 0.010 * S]
    ];
    const kickGlow = makeMesh('bar_kick_neon_strip', makeTaperedTube(kickGlowPts, L.rTube * 0.72, 12, 8), matNeonB, false);
    animGroup.add(kickGlow);

    const carcassH = L.barH - L.topThick - L.plinthH + 0.012 * S;
    const carcassY = L.plinthH + carcassH * 0.5 - 0.008 * S;
    const mainCarcass = markNamedPart(makeMesh(
        'bar_main_carcass',
        makeRoundedBox(L.bodyW, carcassH, L.bodyD, 0.022 * S, 2, L.smooth),
        matBody
    ));
    mainCarcass.position.set(0, carcassY, 0);
    animGroup.add(mainCarcass);

    // Side end-cap pilasters for chunky silhouette
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePilaster = makeMesh(
            `bar_side_pilaster_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, carcassH - 0.02 * S, L.bodyD + 0.024 * S, 0.014 * S, 2, L.smooth)),
            matTrim
        );
        sidePilaster.position.set(sgn * (L.bodyW * 0.5 - 0.012 * S), carcassY, 0);
        animGroup.add(sidePilaster);

        const sideNeonPts = [
            [sgn * (L.bodyW * 0.5 + 0.020 * S), L.plinthH + 0.08 * S, L.bodyD * 0.34],
            [sgn * (L.bodyW * 0.5 + 0.020 * S), L.barH - L.topThick - 0.08 * S, L.bodyD * 0.34]
        ];
        const sideNeon = makeMesh(`bar_side_neon_${tag}`, makeTaperedTube(sideNeonPts, L.rTube * 0.85, 8, 8), matNeonB, false);
        animGroup.add(sideNeon);
    }

    // --- 2. Two-Tier Countertops (Guest Bar Top +Z & Bartender Prep Deck -Z) ---
    const guestTopD = L.barD * 0.62;
    const guestTop = markNamedPart(makeMesh(
        'bar_guest_countertop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.barW, L.topThick, guestTopD, 0.020 * S, 3, 2.35)),
        matTop
    ));
    guestTop.position.set(0, L.barH - L.topThick * 0.5, L.topCenterZ);
    animGroup.add(guestTop);

    const underLipPts = [
        [-L.barW * 0.46, L.barH - L.topThick - 0.014 * S, L.topCenterZ + guestTopD * 0.5 - 0.042 * S],
        [L.barW * 0.46, L.barH - L.topThick - 0.014 * S, L.topCenterZ + guestTopD * 0.5 - 0.042 * S]
    ];
    const underLipNeon = makeMesh('bar_underlip_neon', makeTaperedTube(underLipPts, L.rTube * 0.85, 16, 8), matNeonA, false);
    animGroup.add(underLipNeon);

    const prepDeckD = 0.34 * S;
    const prepDeck = markNamedPart(makeMesh(
        'bar_prep_deck',
        makeRoundedBox(L.bodyW - 0.08 * S, L.prepThick, prepDeckD, 0.012 * S, 2, L.smooth),
        matDarkMetal
    ));
    prepDeck.position.set(0, L.prepH - L.prepThick * 0.5, L.prepCenterZ);
    animGroup.add(prepDeck);

    // Recessed stainless ice well on bartender prep deck
    const iceWell = markNamedPart(makeMesh(
        'bar_prep_ice_well',
        makeRecessedPanel(0.46 * S, 0.065 * S, 0.24 * S, 0.024 * S, 0.048 * S, 0.006 * S, { upAxis: '+y' }),
        matMetal
    ));
    iceWell.position.set(-L.bodyW * 0.22, L.prepH + 0.014 * S, L.prepCenterZ);
    animGroup.add(iceWell);

    // --- 3. Front Recessed Neon Bay & Bent Neon Tube Sculpture (+Z Face) ---
    const frontBayW = L.bodyW - 0.20 * S;
    const frontBayH = carcassH - 0.14 * S;
    const frontBayD = 0.068 * S;
    const frontBay = markNamedPart(makeMesh(
        'bar_front_neon_bay',
        makeRecessedPanel(frontBayW, frontBayH, frontBayD, 0.042 * S, 0.044 * S, 0.010 * S, { face: '+z' }),
        matTrim
    ));
    frontBay.position.set(0, carcassY, L.bodyD * 0.5 + 0.018 * S);
    animGroup.add(frontBay);

    // Vertical acoustic rib slats inside the front bay
    const ribCount = Math.max(7, Math.round(widthSpan * 5));
    const ribSpan = frontBayW - 0.14 * S;
    const ribZ = L.bodyD * 0.5 + 0.016 * S;
    for (let i = 0; i < ribCount; i++) {
        const u = ribCount > 1 ? (i / (ribCount - 1)) - 0.5 : 0;
        const rib = makeMesh(
            `bar_front_rib_${i}`,
            makeRoundedBox(0.018 * S, frontBayH - 0.11 * S, 0.016 * S, 0.004 * S, 1, 2.5),
            matBody
        );
        rib.position.set(u * ribSpan, carcassY, ribZ);
        animGroup.add(rib);
    }

    // Hero curved neon tubes (upper arch wave + lower wave + center diamond pulse)
    const neonZ = L.bodyD * 0.5 + 0.048 * S;
    const waveHalfW = frontBayW * 0.42;
    const upperWavePts = [];
    const lowerWavePts = [];
    for (let i = 0; i <= 12; i++) {
        const t = (i / 12) * 2 - 1;
        const x = t * waveHalfW;
        const yOff = Math.cos(t * Math.PI * 1.5) * 0.065 * S;
        upperWavePts.push([x, carcassY + 0.14 * S + yOff, neonZ]);
        lowerWavePts.push([x, carcassY - 0.14 * S - yOff, neonZ]);
    }
    const neonWaveTop = markNamedPart(makeMesh(
        'bar_neon_wave_upper',
        makeTaperedTube(upperWavePts, L.rTube * 1.15, 28, 8),
        matNeonA, false
    ));
    const neonWaveBot = markNamedPart(makeMesh(
        'bar_neon_wave_lower',
        makeTaperedTube(lowerWavePts, L.rTube * 1.05, 28, 8),
        matNeonB, false
    ));
    animGroup.add(neonWaveTop, neonWaveBot);

    // Horizontal center neon bars flanking the front emblem
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const barPts = [
            [sgn * 0.24 * S, carcassY, neonZ + 0.004 * S],
            [sgn * waveHalfW * 0.92, carcassY, neonZ + 0.004 * S]
        ];
        const barNeon = makeMesh(`bar_neon_midbar_${tag}`, makeTaperedTube(barPts, L.rTube * 0.95, 10, 8), matNeonA, false);
        animGroup.add(barNeon);
        makeStrutBetween(
            `bar_neon_standoff_${tag}`,
            [sgn * waveHalfW * 0.55, carcassY, ribZ - 0.006 * S],
            [sgn * waveHalfW * 0.55, carcassY, neonZ + 0.002 * S],
            0.007 * S, matMetal, { parent: animGroup, embed: 0.006 * S }
        );
    }

    // Center front sign plaque mounted cleanly in front of the bay (zero molding clipping)
    const frontPlaque = markNamedPart(makeMesh(
        'bar_front_sign_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.16 * S, 0.024 * S, 0.008 * S, 2, L.smooth)),
        matDarkMetal
    ));
    mountOnBounds(frontPlaque, frontBay, '+z', 0.004 * S, [0, 0, 0.004 * S], animGroup);
    mountSurfaceDecal('bar_front_sign_decal', frontPlaque, matSignDecal, [0.39 * S, 0.135 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    // --- 4. Chrome Footrest Rail (+Z Front) ---
    const railHalfW = L.bodyW * 0.45;
    const railPts = [
        [-railHalfW, L.railY, L.bodyD * 0.5 - 0.02 * S],
        [-railHalfW, L.railY, L.railZ],
        [railHalfW, L.railY, L.railZ],
        [railHalfW, L.railY, L.bodyD * 0.5 - 0.02 * S]
    ];
    const footRail = markNamedPart(makeMesh(
        'bar_footrest_rail',
        makeTaperedTube(railPts, L.rRail, 24, 10),
        matMetal
    ));
    animGroup.add(footRail);

    const bracketXs = [-railHalfW * 0.72, 0, railHalfW * 0.72];
    for (const [idx, bx] of bracketXs.entries()) {
        makeStrutBetween(
            `bar_rail_floor_post_${idx}`,
            [bx, 0.0, L.railZ],
            [bx, L.railY, L.railZ],
            0.013 * S, matMetal, { parent: animGroup, embed: 0.010 * S }
        );
        makeStrutBetween(
            `bar_rail_wall_brace_${idx}`,
            [bx, L.railY, L.bodyD * 0.5 - 0.015 * S],
            [bx, L.railY, L.railZ],
            0.012 * S, matMetal, { parent: animGroup, embed: 0.012 * S }
        );
        const footFlange = makeMesh(
            `bar_rail_flange_${idx}`,
            makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.014 * S], [0.016 * S, 0.024 * S], [0, 0.024 * S]], 10),
            matDarkMetal
        );
        footFlange.position.set(bx, 0, L.railZ);
        animGroup.add(footFlange);
    }

    // --- 5. Rear Service Cabinet (True Recessed -Z Cavity + Outward-Swinging Doors + Sliding Ice Drawer) ---
    const cabX = L.bodyW * 0.5 - L.cabW * 0.5 - 0.12 * S;
    const cabY = L.plinthH + L.cabH * 0.5 + 0.02 * S;
    const rearWallZ = -L.bodyD * 0.5;

    const rearCabRecess = markNamedPart(makeMesh(
        'bar_rear_cabinet_bay',
        makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.032 * S, L.cabD - 0.03 * S, 0.008 * S, { face: '-z' }),
        matDarkMetal
    ));
    rearCabRecess.position.set(cabX, cabY, rearWallZ + L.cabD * 0.5 - 0.010 * S);
    animGroup.add(rearCabRecess);

    const interiorShelf = makeMesh(
        'bar_rear_interior_shelf',
        makeRoundedBox(L.cabW - 0.08 * S, 0.018 * S, L.cabD - 0.05 * S, 0.004 * S, 1, 2.5),
        matMetal
    );
    interiorShelf.position.set(cabX, cabY, rearWallZ + L.cabD * 0.5 - 0.012 * S);
    animGroup.add(interiorShelf);

    // Chilled bottles inside the recessed rear cabinet
    const bottleGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.034 * S, 0.13 * S], [0.016 * S, 0.18 * S],
        [0.014 * S, 0.24 * S], [0.017 * S, 0.25 * S], [0, 0.25 * S]
    ], 10);
    const bottleMats = [matBottleA, matBottleB, matBottleC];
    for (let i = 0; i < 3; i++) {
        const b = makeMesh(`bar_shelf_bottle_${i}`, bottleGeo, bottleMats[i]);
        b.position.set(cabX + (i - 1) * 0.14 * S, cabY + 0.009 * S, rearWallZ + L.cabD * 0.42);
        animGroup.add(b);
    }
    bottleGeo.dispose();

    // Outward-swinging rear doors on -Z face (door_l at +X swings +Y, door_r at -X swings -Y)
    const doorW = (L.cabW - 0.044 * S) * 0.5;
    const doorH = L.cabH - 0.036 * S;
    const doorThick = 0.024 * S;
    const doorZ = rearWallZ - 0.018 * S;
    const maxDoorRad = (105 * Math.PI) / 180;

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [cabX + doorW, cabY, doorZ], {
        role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, openAmount * maxDoorRad, 0] });
    const doorLMesh = makeMesh('bar_rear_door_l', bakeConvexEdgeHighlight(makeRoundedBox(doorW - 0.008 * S, doorH, doorThick, 0.007 * S, 2, L.smooth)), matTrim);
    doorLMesh.position.set(-doorW * 0.5, 0, -doorThick * 0.5);
    const doorLPull = makeMesh('bar_rear_pull_l', makeRoundedBox(0.016 * S, 0.14 * S, 0.022 * S, 0.005 * S, 1, 2.5), matMetal);
    doorLPull.position.set(-doorW + 0.038 * S, 0.04 * S, -doorThick - 0.010 * S);
    doorLOff.add(doorLMesh, doorLPull);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [cabX - doorW, cabY, doorZ], {
        role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, -openAmount * maxDoorRad, 0] });
    const doorRMesh = makeMesh('bar_rear_door_r', bakeConvexEdgeHighlight(makeRoundedBox(doorW - 0.008 * S, doorH, doorThick, 0.007 * S, 2, L.smooth)), matTrim);
    doorRMesh.position.set(doorW * 0.5, 0, -doorThick * 0.5);
    const doorRPull = makeMesh('bar_rear_pull_r', makeRoundedBox(0.016 * S, 0.14 * S, 0.022 * S, 0.005 * S, 1, 2.5), matMetal);
    doorRPull.position.set(doorW - 0.038 * S, 0.04 * S, -doorThick - 0.010 * S);
    doorROff.add(doorRMesh, doorRPull);

    // Sliding rear ice/garnish drawer (prismatic_slide along -Z)
    const drawerX = -L.bodyW * 0.5 + L.drawerW * 0.5 + 0.14 * S;
    const drawerY = L.prepH - L.prepThick - L.drawerH * 0.5 - 0.045 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_ice_pivot', animGroup, [drawerX, drawerY, rearWallZ - 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_ice_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'bar_ice_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matMetal
    ));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFace = makeMesh(
        'bar_ice_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, L.smooth)),
        matTrim
    );
    drawerFace.position.set(0, 0, -0.010 * S);
    const drawerPull = makeMesh('bar_ice_drawer_pull', makeRoundedBox(0.14 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5), matMetal);
    drawerPull.position.set(0, 0, -0.026 * S);
    drawerOff.add(drawerBox, drawerFace, drawerPull);

    // Lower rear louver vent panel under the ice drawer
    const rearLouver = makeMesh(
        'bar_rear_vent_panel',
        makeRecessedPanel(L.drawerW, 0.34 * S, 0.04 * S, 0.024 * S, 0.022 * S, 0.006 * S, { face: '-z' }),
        matDarkMetal
    );
    rearLouver.position.set(drawerX, L.plinthH + 0.20 * S, rearWallZ + 0.010 * S);
    animGroup.add(rearLouver);

    // --- 6. Countertop Hero Details: Draft Tap Tower & Cocktail Props ---
    const tapX = L.barW * 0.30;
    const tapZ = L.topCenterZ - 0.04 * S;
    const tapGroup = makeGroup('bar_tap_tower_group');
    tapGroup.position.set(tapX, L.barH - 0.008 * S, tapZ);
    animGroup.add(tapGroup);

    const towerColGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.062 * S, 0.025 * S], [0.042 * S, 0.045 * S],
        [0.038 * S, 0.28 * S], [0.048 * S, 0.31 * S], [0, 0.32 * S]
    ], 12);
    const towerCol = markNamedPart(makeMesh('bar_tap_column', towerColGeo, matMetal));
    const towerCross = makeMesh('bar_tap_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.056 * S, 0.066 * S, 0.016 * S, 2, 2.4)), matMetal);
    towerCross.position.set(0, 0.275 * S, 0);
    const dripTray = makeMesh('bar_tap_drip_tray', makeRecessedPanel(0.24 * S, 0.026 * S, 0.14 * S, 0.014 * S, 0.018 * S, 0.005 * S, { upAxis: '+y' }), matDarkMetal);
    dripTray.position.set(0, 0.018 * S, -0.075 * S);
    tapGroup.add(towerCol, towerCross, dripTray);
    towerColGeo.dispose();

    const handleGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.016 * S, 0.095 * S], [0.012 * S, 0.115 * S], [0, 0.118 * S]], 10);
    for (const [idx, hx] of [-0.055 * S, 0.055 * S].entries()) {
        const faucet = makeMesh(`bar_tap_faucet_${idx}`, makeRoundedBox(0.022 * S, 0.024 * S, 0.056 * S, 0.006 * S, 1, 2.5), matMetal);
        faucet.position.set(hx, 0.275 * S, -0.048 * S);
        const handle = makeMesh(`bar_tap_handle_${idx}`, handleGeo, idx === 0 ? matNeonA : matNeonB);
        handle.position.set(hx, 0.285 * S, -0.058 * S);
        handle.rotation.x = -0.18;
        tapGroup.add(faucet, handle);
    }
    handleGeo.dispose();

    // Stylized cocktail glass & coasters on left guest bar top (asymmetric storytelling)
    const coasterGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.054 * S, 0.008 * S], [0, 0.008 * S]], 12);
    const glassGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.034 * S, 0.008 * S], [0.007 * S, 0.014 * S],
        [0.007 * S, 0.078 * S], [0.052 * S, 0.135 * S], [0.046 * S, 0.135 * S], [0, 0.088 * S]
    ], 12);
    const coaster1 = makeMesh('bar_coaster_1', coasterGeo, matTrim);
    coaster1.position.set(-L.barW * 0.28, L.barH, L.topCenterZ + 0.06 * S);
    const coaster2 = makeMesh('bar_coaster_2', coasterGeo, matTrim);
    coaster2.position.set(-L.barW * 0.15, L.barH, L.topCenterZ + 0.08 * S);
    const cocktailGlass = markNamedPart(makeMesh('bar_cocktail_glass', glassGeo, matGlass));
    cocktailGlass.position.set(-L.barW * 0.28, L.barH + 0.006 * S, L.topCenterZ + 0.06 * S);
    cocktailGlass.rotation.y = (rand() - 0.5) * 0.12;
    const cocktailLiquid = makeMesh('bar_cocktail_liquid', makeLatheProfile([[0, 0.088 * S], [0.038 * S, 0.124 * S], [0, 0.124 * S]], 10), matNeonA, false);
    cocktailLiquid.position.copy(cocktailGlass.position);
    animGroup.add(coaster1, coaster2, cocktailGlass, cocktailLiquid);
    coasterGeo.dispose();
    glassGeo.dispose();

    // --- 7. Optional Overhead Neon Arch & Hanging Glassware Rack (Structure Knob) ---
    let rackGroup = null;
    if (L.hasOverheadRack) {
        rackGroup = markNamedPart(makeGroup('bar_overhead_rack_group'));
        animGroup.add(rackGroup);
        const postX = L.barW * 0.43;
        const postZ = L.topCenterZ - 0.02 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `bar_rack_post_${tag}`,
                [sgn * postX, L.barH - 0.02 * S, postZ],
                [sgn * postX, L.rackTopY, postZ],
                L.rPost, matMetal, { parent: rackGroup, embed: 0.015 * S }
            );
            const collar = makeMesh(
                `bar_rack_collar_${tag}`,
                makeLatheProfile([[0, 0], [0.044 * S, 0], [0.040 * S, 0.024 * S], [0.028 * S, 0.042 * S], [0, 0.042 * S]], 10),
                matDarkMetal
            );
            collar.position.set(sgn * postX, L.barH - 0.004 * S, postZ);
            rackGroup.add(collar);
        }

        const headerBeam = markNamedPart(makeMesh(
            'bar_rack_header_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(L.barW * 0.94, L.rackBeamH, 0.18 * S, 0.018 * S, 2, L.smooth)),
            matDarkMetal
        ));
        headerBeam.position.set(0, L.rackTopY, postZ);
        rackGroup.add(headerBeam);

        // Overhead front neon halo tube
        const haloW = L.barW * 0.42;
        const haloPts = [
            [-haloW, L.rackTopY, postZ + 0.104 * S],
            [haloW, L.rackTopY, postZ + 0.104 * S]
        ];
        const headerNeon = makeMesh('bar_rack_header_neon', makeTaperedTube(haloPts, L.rTube * 1.1, 16, 8), matNeonB, false);
        rackGroup.add(headerNeon);

        // Hanging stemware rack rails under header
        for (const rz of [-0.045 * S, 0.045 * S]) {
            const rail = makeMesh(
                `bar_stemware_rail_${rz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(L.barW * 0.72, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5),
                matMetal
            );
            rail.position.set(0, L.rackTopY - L.rackBeamH * 0.5 - 0.022 * S, postZ + rz);
            rackGroup.add(rail);
        }

        // Overhead neon sign box + decal
        const topSign = makeMesh(
            'bar_rack_sign_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.20 * S, 0.044 * S, 0.010 * S, 2, L.smooth)),
            matDarkMetal
        );
        topSign.position.set(0, L.rackTopY + L.rackBeamH * 0.5 + 0.092 * S, postZ);
        rackGroup.add(topSign);
        mountSurfaceDecal('bar_rack_sign_decal', topSign, matSignDecal, [0.52 * S, 0.17 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
        });
    }

    // --- 8. Sockets & Analytical Colliders ---
    addSocket('tabletop_center', animGroup, [0, L.prepH, L.prepCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.barH, L.topCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot_1', animGroup, [-L.barW * 0.15, L.barH, L.topCenterZ + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot_2', animGroup, [L.barW * 0.08, L.barH, L.topCenterZ + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinth, mainCarcass, guestTop, prepDeck], { name: 'col_bar_counter_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (rackGroup) {
        addAutoCollider(rackGroup, { name: 'col_bar_overhead_rack', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}