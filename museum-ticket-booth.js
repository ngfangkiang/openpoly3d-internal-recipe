// Asset: museum_ticket_booth | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Royal Curator Gilded vinyl_chibi ticket booth with rear service door, sliding ticket drawer, glazed window & backlit marquee.
export const meta = {
    id: 'museum_ticket_booth',
    name: 'Museum Ticket Booth',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ticket_kiosk', 'openable_door', 'openable_drawer', 'surface_placement', 'illuminated_signage'],
    sceneTags: ['museum', 'gallery', 'ticket_booth', 'kiosk', 'reception', 'brass', 'mahogany', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'marble_gold', 'emerald_curatorial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.60, min: 1.30, max: 1.90, step: 0.10 },
        hasCrownMarquee: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Grand Mahogany Booth', values: { colorway: 'mahogany_brass', accentColor: '', widthSpan: 1.60, hasCrownMarquee: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Marble Kiosk', values: { colorway: 'marble_gold', accentColor: '', widthSpan: 1.30, hasCrownMarquee: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Curatorial Pavilion', values: { colorway: 'emerald_curatorial', accentColor: '', widthSpan: 1.90, hasCrownMarquee: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Gala Admission', values: { colorway: 'mahogany_brass', accentColor: '#FF9E2C', widthSpan: 1.70, hasCrownMarquee: true, openAmount: 0.35, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Modern Gallery Desk', values: { colorway: 'marble_gold', accentColor: '#00E5FF', widthSpan: 1.50, hasCrownMarquee: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['museum_display_vitrine', 'velvet_rope_stanchion', 'gallery_audio_guide_stand', 'marble_sculpture_plinth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'marble_gold', 'emerald_curatorial'], 'mahogany_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.30, 1.90, 1.60);
    const hasCrownMarquee = options.hasCrownMarquee !== undefined ? Boolean(options.hasCrownMarquee) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCrownMarquee, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: {
            wood: '#6E3B26', woodDark: '#4B2718', brass: '#D4A24C', stone: '#DDD3C2',
            marble: '#F2ECE1', roof: '#3B6E5C', velvet: '#A82638', glow: '#FF9E2C', uiBg: '#1F1B18'
        },
        marble_gold: {
            wood: '#E6DFD3', woodDark: '#B9B0A0', brass: '#D9AE54', stone: '#C5C9CF',
            marble: '#F7F5F0', roof: '#46515E', velvet: '#2F5FA8', glow: '#FFF0B8', uiBg: '#1A2433'
        },
        emerald_curatorial: {
            wood: '#244A3D', woodDark: '#173128', brass: '#D4A24C', stone: '#CFD5CE',
            marble: '#EDE9DF', roof: '#2E3B38', velvet: '#C93B4B', glow: '#FFB84D', uiBg: '#152621'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const boothW = widthSpan * S;
    const boothD = 1.18 * S;
    const plinthH = 0.085 * S;
    const waistH = 0.90 * S;
    const counterY = plinthH + waistH;
    const upperH = 1.02 * S;
    const eaveY = counterY + upperH;
    const corniceH = 0.13 * S;
    const roofH = 0.24 * S;
    const roofTopY = eaveY + corniceH + roofH;

    const L = strictLayout({
        S,
        boothW,
        boothD,
        plinthH,
        waistH,
        counterY,
        deskY: 0.78 * S,
        upperH,
        eaveY,
        corniceH,
        roofH,
        roofTopY,
        wallThick: 0.068 * S,
        colW: 0.095 * S,
        doorW: clamp(boothW * 0.44, 0.56 * S, 0.72 * S, 0.64 * S),
        doorH: 1.78 * S,
        doorThick: 0.044 * S,
        drawerW: clamp(boothW * 0.36, 0.42 * S, 0.58 * S, 0.50 * S),
        drawerH: 0.105 * S,
        drawerD: 0.42 * S,
        drawerStroke: 0.24 * S,
        rGlobe: 0.056 * S,
        rPost: 0.022 * S,
        rSpeaker: 0.088 * S,
        rFinial: 0.042 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_booth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_booth_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02
    });
    const matBrass = makeMat('mat_booth_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinthStone = makeMat('mat_booth_plinth', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02
    });
    const matMarble = makeMat('mat_booth_marble', 'primary_surface', {
        color: pal.marble, roughness: 0.32, metalness: 0.04, clearcoat: 0.25, clearcoatRoughness: 0.25
    });
    const matRoof = makeMat('mat_booth_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.46, metalness: 0.40, hdrMetalness: 0.74
    });
    const matVelvet = makeMat('mat_booth_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matDarkSlate = makeMat('mat_booth_slate', 'metal_hardware', {
        color: '#2A2F38', roughness: 0.40, metalness: 0.48, hdrMetalness: 0.78
    });
    const matGlass = makeMat('mat_booth_glass', 'glass_clear', {
        color: '#C8E8F8', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_booth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matTicketPaper = makeMat('mat_booth_ticket', 'decal_ui', {
        color: '#FFF6E5', roughness: 0.78, metalness: 0.0
    });

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1C1814';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#9E7834';
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#F5D487';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.fillText('ADMISSION', w * 0.5, h * 0.28, w - 80);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = '600 28px sans-serif';
        ctx.fillText('GENERAL GALLERY  •  FREE', w * 0.5, h * 0.54, w - 90);
        ctx.fillText('SPECIAL EXHIBITION  •  PASS', w * 0.5, h * 0.70, w - 90);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'italic 24px Georgia, serif';
        ctx.fillText('Audio Guides Available Inside', w * 0.5, h * 0.85, w - 90);
    }, { width: 512, height: 320, roughness: 0.34, metalness: 0.18 });

    const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF5DC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#B88936';
        ctx.lineWidth = 12;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#2B1F16';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 78px Georgia, serif';
        ctx.fillText('TICKETS', w * 0.5, h * 0.44, w - 64);
        ctx.fillStyle = '#8C5E22';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('NATIONAL GALLERY  •  INFORMATION', w * 0.5, h * 0.78, w - 64);
    }, {
        width: 512, height: 192, roughness: 0.28, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const matPosDecal = makeCanvasDecal('mat_pos_screen', (ctx, w, h) => {
        ctx.fillStyle = pal.uiBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2D4858';
        ctx.fillRect(16, 16, w - 32, 46);
        ctx.fillStyle = '#FFF6E5';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('GALLERY POS v2.4', 28, 39, w - 60);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(20, 82, w * 0.44, 72);
        ctx.fillStyle = '#3B8C5A';
        ctx.fillRect(w * 0.50, 82, w * 0.44, 72);
        ctx.fillStyle = '#1A1614';
        ctx.textAlign = 'center';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('ADULT PASS', 20 + w * 0.22, 118, w * 0.40);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText('PRINT TICKET', w * 0.50 + w * 0.22, 118, w * 0.40);
        ctx.fillStyle = '#8FD3F4';
        ctx.textAlign = 'left';
        ctx.font = '20px monospace';
        ctx.fillText('VISITORS TODAY: 1,248', 24, 198, w - 48);
        ctx.fillText('AUDIO SETS AVAIL: 42', 24, 228, w - 48);
    }, {
        width: 384, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        emissive: '#8FD3F4', emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: '#8FD3F4', dayEmissiveIntensity: 0.35,
        nightEmissive: '#8FD3F4', nightEmissiveIntensity: 0.95
    });

    const matStaffSignDecal = makeCanvasDecal('mat_staff_sign', (ctx, w, h) => {
        ctx.fillStyle = '#241D18';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F5D487';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.fillText('STAFF ONLY', w * 0.5, h * 0.5, w - 40);
    }, { width: 256, height: 96, roughness: 0.32, metalness: 0.20 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_booth_wood) matByName.mat_booth_wood.color.set(p.wood);
        if (matByName.mat_booth_wood_dark) matByName.mat_booth_wood_dark.color.set(p.woodDark);
        if (matByName.mat_booth_brass) matByName.mat_booth_brass.color.set(p.brass);
        if (matByName.mat_booth_plinth) matByName.mat_booth_plinth.color.set(p.stone);
        if (matByName.mat_booth_marble) matByName.mat_booth_marble.color.set(p.marble);
        if (matByName.mat_booth_roof) matByName.mat_booth_roof.color.set(p.roof);
        if (matByName.mat_booth_velvet) matByName.mat_booth_velvet.color.set(p.velvet);
        if (matByName.mat_booth_glow) {
            matByName.mat_booth_glow.color.set(g);
            setDayEmissive(matByName.mat_booth_glow, g, 0.25);
            setNightEmissive(matByName.mat_booth_glow, g, 1.55);
        }
        if (matByName.mat_marquee_decal) {
            setDayEmissive(matByName.mat_marquee_decal, g, 0.14);
            setNightEmissive(matByName.mat_marquee_decal, g, 1.15);
        }
        if (matByName.mat_pos_screen) {
            setDayEmissive(matByName.mat_pos_screen, '#8FD3F4', 0.35);
            setNightEmissive(matByName.mat_pos_screen, '#8FD3F4', 0.95);
        }
    });

    // 1. Stepped Stone Plinth & Brass Kickplate
    const plinthBase = markNamedPart(makeMesh('booth_plinth_base', makeRoundedBox(L.boothW + 0.14 * S, L.plinthH * 0.62, L.boothD + 0.14 * S, 0.018 * S, 2, L.smooth), matPlinthStone));
    plinthBase.position.set(0, L.plinthH * 0.31, 0);
    const plinthKick = makeMesh('booth_plinth_kick', makeRoundedBox(L.boothW + 0.05 * S, L.plinthH * 0.44, L.boothD + 0.05 * S, 0.012 * S, 2, L.smooth), matBrass);
    plinthKick.position.set(0, L.plinthH * 0.62 + L.plinthH * 0.19, 0);
    const floorDeck = makeMesh('booth_interior_floor', makeRoundedBox(L.boothW - 0.12 * S, 0.028 * S, L.boothD - 0.12 * S, 0.008 * S, 1, 2.5), matWoodDark);
    floorDeck.position.set(0, L.plinthH + 0.014 * S, 0);
    animGroup.add(plinthBase, plinthKick, floorDeck);

    // 2. Hollow Lower Wainscoted Walls (Front +Z, Sides ±X, Rear Jambs -Z)
    const waistCenterY = L.plinthH + L.waistH * 0.5;
    const frontWall = markNamedPart(makeMesh('booth_front_wainscot', makeRecessedPanel(L.boothW - 0.10 * S, L.waistH, L.wallThick, 0.085 * S, 0.026 * S, 0.010 * S, { upAxis: '+z' }), matWood));
    frontWall.position.set(0, waistCenterY, L.boothD * 0.5 - L.wallThick * 0.5);
    frontWall.userData.aoOccluder = false;
    animGroup.add(frontWall);

    const plaqueW = clamp(L.boothW * 0.42, 0.46 * S, 0.68 * S, 0.58 * S);
    const plaqueH = 0.36 * S;
    const plaqueFrame = markNamedPart(makeMesh('booth_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.008 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, frontWall, '+z', 0.004 * S, [0, -0.04 * S, 0], animGroup);
    mountSurfaceDecal('booth_front_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.84], { face: '+z', surfaceOffset: 0.0045 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = markNamedPart(makeMesh(`booth_side_wainscot_${tag}`, makeRecessedPanel(L.wallThick, L.waistH, L.boothD - 0.14 * S, 0.08 * S, 0.024 * S, 0.010 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matWood));
        sideWall.position.set(sgn * (L.boothW * 0.5 - L.wallThick * 0.5), waistCenterY, 0);
        sideWall.userData.aoOccluder = false;
        animGroup.add(sideWall);
    }

    const rearSideJambW = Math.max(0.14 * S, (L.boothW - L.doorW - 0.12 * S) * 0.5);
    const rearWallZ = -L.boothD * 0.5 + L.wallThick * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jambX = sgn * (L.doorW * 0.5 + rearSideJambW * 0.5);
        const jambLow = makeMesh(`booth_rear_jamb_low_${tag}`, makeRecessedPanel(rearSideJambW, L.waistH, L.wallThick, 0.045 * S, 0.018 * S, 0.008 * S, { upAxis: '-z' }), matWood);
        jambLow.position.set(jambX, waistCenterY, rearWallZ);
        jambLow.userData.aoOccluder = false;
        const jambUp = makeMesh(`booth_rear_jamb_up_${tag}`, makeRoundedBox(rearSideJambW - 0.012 * S, L.upperH, L.wallThick - 0.010 * S, 0.008 * S, 2, 2.5), matWood);
        jambUp.position.set(jambX, L.counterY + L.upperH * 0.5, rearWallZ);
        jambUp.userData.aoOccluder = false;
        animGroup.add(jambLow, jambUp);
    }
    const rearTransomH = Math.max(0.12 * S, L.eaveY - (L.plinthH + L.doorH));
    const rearTransom = makeMesh('booth_rear_transom', makeRoundedBox(L.doorW + 0.04 * S, rearTransomH, L.wallThick - 0.008 * S, 0.008 * S, 2, 2.5), matWoodDark);
    rearTransom.position.set(0, L.plinthH + L.doorH + rearTransomH * 0.5, rearWallZ);
    animGroup.add(rearTransom);

    // 3. Four Architectural Corner Pilasters
    const pilasterH = L.eaveY - L.plinthH;
    const pilasterY = L.plinthH + pilasterH * 0.5;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * (L.boothW * 0.5 - 0.025 * S);
            const pz = sz * (L.boothD * 0.5 - 0.025 * S);
            const pilaster = markNamedPart(makeMesh(`booth_pilaster_${tag}`, makeRoundedBox(L.colW, pilasterH, L.colW, 0.014 * S, 2, L.smooth), matWoodDark));
            pilaster.position.set(px, pilasterY, pz);
            const baseCollar = makeMesh(`booth_pilaster_base_${tag}`, makeRoundedBox(L.colW + 0.024 * S, 0.075 * S, L.colW + 0.024 * S, 0.010 * S, 2, 2.5), matBrass);
            baseCollar.position.set(px, L.plinthH + 0.036 * S, pz);
            const midCollar = makeMesh(`booth_pilaster_mid_${tag}`, makeRoundedBox(L.colW + 0.026 * S, 0.055 * S, L.colW + 0.026 * S, 0.009 * S, 2, 2.5), matBrass);
            midCollar.position.set(px, L.counterY, pz);
            const capCollar = makeMesh(`booth_pilaster_cap_${tag}`, makeRoundedBox(L.colW + 0.030 * S, 0.065 * S, L.colW + 0.030 * S, 0.010 * S, 2, 2.5), matBrass);
            capCollar.position.set(px, L.eaveY - 0.032 * S, pz);
            animGroup.add(pilaster, baseCollar, midCollar, capCollar);
        }
    }

    // 4. Guest Marble Transaction Counter & Pass-Through Coin Tray
    const counterSlab = markNamedPart(makeMesh('booth_marble_counter', makeRoundedBox(L.boothW + 0.16 * S, 0.056 * S, 0.34 * S, 0.018 * S, 2, 2.3), matMarble));
    counterSlab.position.set(0, L.counterY, L.boothD * 0.5 - 0.02 * S);
    const coinTray = makeMesh('booth_coin_tray', makeRecessedPanel(0.26 * S, 0.022 * S, 0.18 * S, 0.024 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' }), matBrass);
    coinTray.position.set(0, L.counterY + 0.030 * S, L.boothD * 0.5 + 0.02 * S);
    animGroup.add(counterSlab, coinTray);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideSill = makeMesh(`booth_side_sill_${tag}`, makeRoundedBox(0.11 * S, 0.046 * S, L.boothD - 0.20 * S, 0.012 * S, 2, 2.4), matMarble);
        sideSill.position.set(sgn * (L.boothW * 0.5 - 0.015 * S), L.counterY - 0.008 * S, -0.04 * S);
        animGroup.add(sideSill);
    }

    // 5. Interior Attendant Desk (y = 0.78m), POS Terminal & Banker's Lamp
    const deskTop = markNamedPart(makeMesh('booth_interior_desk', makeRoundedBox(L.boothW - 0.18 * S, 0.040 * S, 0.46 * S, 0.012 * S, 2, 2.5), matWoodDark));
    deskTop.position.set(0, L.deskY, L.boothD * 0.5 - 0.31 * S);
    animGroup.add(deskTop);

    const posGroup = makeGroup('booth_pos_terminal');
    posGroup.position.set(-L.boothW * 0.20, L.deskY + 0.020 * S, L.boothD * 0.5 - 0.28 * S);
    posGroup.rotation.y = Math.PI - 0.18;
    const posBase = makeMesh('pos_base', makeRoundedBox(0.16 * S, 0.024 * S, 0.14 * S, 0.008 * S, 1, 2.5), matDarkSlate);
    posBase.position.set(0, 0.012 * S, 0);
    const posNeck = makeMesh('pos_neck', makeRoundedBox(0.05 * S, 0.11 * S, 0.04 * S, 0.006 * S, 1, 2.5), matBrass);
    posNeck.position.set(0, 0.072 * S, -0.02 * S);
    const posHousing = makeMesh('pos_screen_housing', makeRoundedBox(0.28 * S, 0.19 * S, 0.032 * S, 0.009 * S, 2, 2.5), matDarkSlate);
    posHousing.position.set(0, 0.17 * S, 0.01 * S);
    posHousing.rotation.x = -0.22;
    posGroup.add(posBase, posNeck, posHousing);
    animGroup.add(posGroup);
    mountSurfaceDecal('pos_screen_decal', posHousing, matPosDecal, [0.24 * S, 0.155 * S], { face: '+z', surfaceOffset: 0.004 });

    const lampX = L.boothW * 0.24;
    const lampZ = L.boothD * 0.5 - 0.30 * S;
    const bLampBaseGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.056 * S, 0.018 * S], [0.020 * S, 0.034 * S], [0.012 * S, 0.22 * S], [0, 0.22 * S]], 12);
    const bLampBase = makeMesh('booth_desk_lamp_base', bLampBaseGeo, matBrass);
    bLampBase.position.set(lampX, L.deskY + 0.020 * S, lampZ);
    const bLampShade = makeMesh('booth_desk_lamp_shade', makeRoundedBox(0.16 * S, 0.068 * S, 0.085 * S, 0.024 * S, 2, 2.2), matRoof);
    bLampShade.position.set(lampX, L.deskY + 0.245 * S, lampZ);
    bLampShade.rotation.x = 0.22;
    const bLampBulb = makeMesh('booth_desk_lamp_bulb', new THREE.SphereGeometry(0.028 * S, 8, 6), matGlow, false);
    bLampBulb.position.set(lampX, L.deskY + 0.222 * S, lampZ);
    animGroup.add(bLampBase, bLampShade, bLampBulb);
    bLampBaseGeo.dispose();

    // 6. Sliding Ticket & Pass Drawer (Prismatic Slide +Z under Front Counter)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_ticket_pivot', animGroup, [0, L.counterY - 0.095 * S, L.boothD * 0.5 - 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_ticket_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('booth_ticket_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.74, 0.006 * S, { upAxis: '+y' }), matWoodDark));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('booth_ticket_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('booth_ticket_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, 0, 0.026 * S);
    const ticketStackA = makeMesh('booth_ticket_stack_a', makeRoundedBox(0.14 * S, 0.036 * S, 0.08 * S, 0.004 * S, 1, 2.6), matTicketPaper);
    ticketStackA.position.set(-0.08 * S, 0.005 * S, -0.14 * S);
    ticketStackA.rotation.y = (rand() - 0.5) * 0.06;
    const ticketStackB = makeMesh('booth_ticket_stack_b', makeRoundedBox(0.14 * S, 0.028 * S, 0.08 * S, 0.004 * S, 1, 2.6), matVelvet);
    ticketStackB.position.set(0.09 * S, 0.002 * S, -0.16 * S);
    ticketStackB.rotation.y = (rand() - 0.5) * 0.08;
    drawerOff.add(drawerBox, drawerFront, drawerPull, ticketStackA, ticketStackB);

    // 7. Rear Service Door (-Z Face, Hinged at +X, Swings Outward -Z with +Y Rotation)
    const doorPivot = markNamedPart(mountPivotAtLocal('door_rear_pivot', animGroup, [L.doorW * 0.5, L.plinthH + L.doorH * 0.5, -L.boothD * 0.5 + 0.022 * S], {
        role: 'door_hinge', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_rear_offset', { rot: [0, openAmount * 1.45, 0] });
    const doorLeaf = markNamedPart(makeMesh('booth_rear_door_leaf', makeRecessedPanel(L.doorW - 0.012 * S, L.doorH - 0.014 * S, L.doorThick, 0.075 * S, 0.014 * S, 0.007 * S, { upAxis: '-z' }), matWood));
    doorLeaf.position.set(-L.doorW * 0.5, 0, 0);
    const doorHandle = makeMesh('booth_rear_door_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.024 * S, 0.044 * S, 0.006 * S, 1, 2.6)), matBrass);
    doorHandle.position.set(-L.doorW + 0.09 * S, -0.02 * S, -L.doorThick * 0.5 - 0.020 * S);
    const doorPlate = makeMesh('booth_rear_staff_plate', makeRoundedBox(0.24 * S, 0.085 * S, 0.014 * S, 0.004 * S, 1, 2.6), matBrass);
    doorPlate.position.set(-L.doorW * 0.5, 0.34 * S, -L.doorThick * 0.5 - 0.008 * S);
    doorOff.add(doorLeaf, doorHandle, doorPlate);
    mountSurfaceDecal('booth_rear_staff_decal', doorPlate, matStaffSignDecal, [0.21 * S, 0.068 * S], { face: '-z', surfaceOffset: 0.004 });

    for (const hy of [-0.55 * S, 0.55 * S]) {
        const hingeKnuckle = makeMesh(`booth_door_hinge_${hy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.024 * S, 0.08 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
        hingeKnuckle.position.set(-0.004 * S, hy, -L.doorThick * 0.5 - 0.008 * S);
        doorOff.add(hingeKnuckle);
    }

    // 8. Glazed Upper Ticketing Window Enclosure & Brass Speak-Through Grille
    const winW = L.boothW - 0.16 * S;
    const winH = L.upperH - 0.06 * S;
    const winCenterY = L.counterY + L.upperH * 0.5 + 0.01 * S;
    const frontGlassZ = L.boothD * 0.5 - 0.032 * S;

    const frontGlass = markNamedPart(makeMesh('booth_front_glass', makeRoundedBox(winW - 0.08 * S, winH - 0.16 * S, 0.012 * S, 0.003 * S, 1, 2.6), matGlass, false));
    frontGlass.position.set(0, winCenterY + 0.06 * S, frontGlassZ);
    animGroup.add(frontGlass);

    const brassTopBar = makeMesh('booth_front_transom_bar', makeRoundedBox(winW, 0.038 * S, 0.044 * S, 0.008 * S, 1, 2.5), matBrass);
    brassTopBar.position.set(0, L.eaveY - 0.028 * S, frontGlassZ);
    const brassMidBar = makeMesh('booth_front_slot_bar', makeRoundedBox(winW, 0.030 * S, 0.040 * S, 0.007 * S, 1, 2.5), matBrass);
    brassMidBar.position.set(0, L.counterY + 0.15 * S, frontGlassZ);
    animGroup.add(brassTopBar, brassMidBar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mullion = makeMesh(`booth_front_mullion_${tag}`, makeRoundedBox(0.034 * S, winH, 0.042 * S, 0.007 * S, 1, 2.5), matBrass);
        mullion.position.set(sgn * (winW * 0.28), winCenterY, frontGlassZ);
        animGroup.add(mullion);
    }

    const speakerRingGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rSpeaker, -0.014 * S], [L.rSpeaker + 0.012 * S, 0],
        [L.rSpeaker, 0.016 * S], [L.rSpeaker * 0.68, 0.016 * S], [L.rSpeaker * 0.68, 0.004 * S],
        [0, 0.004 * S]
    ], 16);
    const speakerRing = markNamedPart(makeMesh('booth_speak_grille', speakerRingGeo, matBrass));
    speakerRing.rotation.x = Math.PI * 0.5;
    speakerRing.position.set(0, L.counterY + 0.50 * S, frontGlassZ + 0.008 * S);
    animGroup.add(speakerRing);
    speakerRingGeo.dispose();

    const sideWinD = L.boothD - 0.22 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.boothW * 0.5 - 0.032 * S);
        const sideGlass = makeMesh(`booth_side_glass_${tag}`, makeRoundedBox(0.012 * S, winH - 0.04 * S, sideWinD - 0.04 * S, 0.003 * S, 1, 2.6), matGlass, false);
        sideGlass.position.set(sx, winCenterY, 0);
        const sideMidBar = makeMesh(`booth_side_mullion_${tag}`, makeRoundedBox(0.036 * S, winH, 0.032 * S, 0.007 * S, 1, 2.5), matBrass);
        sideMidBar.position.set(sx, winCenterY, 0);
        animGroup.add(sideGlass, sideMidBar);
    }

    // 9. Stepped Architectural Cornice & Sculpted Copper/Slate Roof Cap
    const corniceLow = markNamedPart(makeMesh('booth_cornice_low', makeRoundedBox(L.boothW + 0.14 * S, L.corniceH * 0.55, L.boothD + 0.14 * S, 0.016 * S, 2, L.smooth), matWoodDark));
    corniceLow.position.set(0, L.eaveY + L.corniceH * 0.275, 0);
    const corniceCap = makeMesh('booth_cornice_cap', makeRoundedBox(L.boothW + 0.22 * S, L.corniceH * 0.52, L.boothD + 0.22 * S, 0.016 * S, 2, L.smooth), matBrass);
    corniceCap.position.set(0, L.eaveY + L.corniceH * 0.76, 0);
    const roofTier1 = markNamedPart(makeMesh('booth_roof_tier1', makeRoundedBox(L.boothW + 0.04 * S, L.roofH * 0.68, L.boothD + 0.04 * S, 0.022 * S, { segments: 2, smoothness: 2.3, taper: 0.72 }), matRoof));
    roofTier1.position.set(0, L.eaveY + L.corniceH + L.roofH * 0.34, 0);
    const roofCap = makeMesh('booth_roof_cap', makeRoundedBox(L.boothW * 0.64, L.roofH * 0.38, L.boothD * 0.64, 0.016 * S, { segments: 2, smoothness: 2.4, taper: 0.78 }), matBrass);
    roofCap.position.set(0, L.eaveY + L.corniceH + L.roofH * 0.80, 0);
    animGroup.add(corniceLow, corniceCap, roofTier1, roofCap);

    // 10. Optional Grand Crown Marquee, Globe Sconces & Brass Finial (Structure Knob)
    if (hasCrownMarquee) {
        const marqueeW = clamp(L.boothW * 0.74, 0.90 * S, 1.30 * S, 1.12 * S);
        const marqueeH = 0.34 * S;
        const marqueeY = L.eaveY + L.corniceH + marqueeH * 0.5 + 0.04 * S;
        const marqueeZ = L.boothD * 0.5 + 0.06 * S;
        const marqueeFrame = markNamedPart(makeMesh('booth_crown_marquee', bakeConvexEdgeHighlight(makeRoundedBox(marqueeW, marqueeH, 0.075 * S, 0.018 * S, 2, 2.3)), matBrass));
        marqueeFrame.position.set(0, marqueeY, marqueeZ);
        animGroup.add(marqueeFrame);
        mountSurfaceDecal('booth_marquee_decal', marqueeFrame, matMarqueeDecal, [marqueeW * 0.88, marqueeH * 0.78], { face: '+z', surfaceOffset: 0.0045 });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`booth_marquee_strut_${tag}`, [sgn * marqueeW * 0.36, L.eaveY + L.corniceH, marqueeZ - 0.08 * S], [sgn * marqueeW * 0.36, marqueeY, marqueeZ - 0.01 * S], 0.016 * S, matBrass, { parent: animGroup });

            const lampXPos = sgn * (L.boothW * 0.5 - 0.025 * S);
            const lampYPos = L.eaveY - 0.14 * S;
            const lampZPos = L.boothD * 0.5 + 0.11 * S;
            makeStrutBetween(`booth_sconce_arm_${tag}`, [lampXPos, lampYPos - 0.02 * S, L.boothD * 0.5 - 0.01 * S], [lampXPos, lampYPos, lampZPos], 0.012 * S, matBrass, { parent: animGroup });
            const sconceCupGeo = makeLatheProfile([[0, -0.024 * S], [0.024 * S, -0.024 * S], [0.036 * S, 0.008 * S], [0, 0.008 * S]], 10);
            const sconceCup = makeMesh(`booth_sconce_cup_${tag}`, sconceCupGeo, matBrass);
            sconceCup.position.set(lampXPos, lampYPos - 0.042 * S, lampZPos);
            const sconceGlobe = markNamedPart(makeMesh(`booth_sconce_globe_${tag}`, new THREE.SphereGeometry(L.rGlobe, 12, 10), matGlow, false));
            sconceGlobe.position.set(lampXPos, lampYPos + 0.018 * S, lampZPos);
            animGroup.add(sconceCup, sconceGlobe);
            sconceCupGeo.dispose();
        }

        const finialGeo = makeLatheProfile([
            [0, 0], [L.rFinial * 1.4, 0], [L.rFinial * 1.1, 0.04 * S],
            [L.rFinial * 0.55, 0.07 * S], [L.rFinial * 0.95, 0.13 * S],
            [L.rFinial * 0.25, 0.20 * S], [0, 0.28 * S]
        ], 12);
        const finial = markNamedPart(makeMesh('booth_roof_finial', finialGeo, matBrass));
        finial.position.set(0, L.roofTopY - 0.01 * S, 0);
        animGroup.add(finial);
        finialGeo.dispose();
    }

    // 11. Hero Asymmetry: Right-Side Brochure Rack (-X) & Left-Front Velvet Rope Stanchion (+X)
    const rackX = -L.boothW * 0.5 - 0.032 * S;
    const rackBox = markNamedPart(makeMesh('booth_brochure_rack', makeRecessedPanel(0.064 * S, 0.28 * S, 0.44 * S, 0.016 * S, 0.044 * S, 0.006 * S, { upAxis: '+y' }), matBrass));
    rackBox.position.set(rackX, L.counterY - 0.28 * S, 0.04 * S);
    animGroup.add(rackBox);
    const brochureColors = [matVelvet, matTicketPaper, matRoof];
    for (let i = 0; i < 3; i++) {
        const bz = -0.11 * S + i * 0.11 * S;
        const leaflet = makeMesh(`booth_brochure_${i + 1}`, makeRoundedBox(0.014 * S, 0.22 * S, 0.095 * S, 0.003 * S, 1, 2.6), brochureColors[i]);
        leaflet.position.set(rackX - 0.004 * S, L.counterY - 0.21 * S, 0.04 * S + bz);
        leaflet.rotation.z = 0.08 + (rand() - 0.5) * 0.04;
        animGroup.add(leaflet);
    }

    const stanX = L.boothW * 0.5 + 0.24 * S;
    const stanZ = L.boothD * 0.5 + 0.06 * S;
    const stanH = 0.86 * S;
    const stanGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.13 * S, 0.024 * S], [0.055 * S, 0.056 * S],
        [L.rPost, 0.08 * S], [L.rPost, stanH - 0.06 * S], [0.042 * S, stanH - 0.02 * S],
        [0.036 * S, stanH + 0.02 * S], [0, stanH + 0.036 * S]
    ], 14);
    const stanchion = markNamedPart(makeMesh('booth_velvet_stanchion', stanGeo, matBrass));
    stanchion.position.set(stanX, 0, stanZ);
    animGroup.add(stanchion);
    stanGeo.dispose();

    const ropePts = [
        [L.boothW * 0.5 + 0.015 * S, stanH - 0.07 * S, L.boothD * 0.5 - 0.02 * S],
        [L.boothW * 0.5 + 0.125 * S, stanH - 0.19 * S, L.boothD * 0.5 + 0.02 * S],
        [stanX - 0.015 * S, stanH - 0.07 * S, stanZ]
    ];
    const velvetRope = makeMesh('booth_velvet_rope', makeTaperedTube(ropePts, 0.018 * S, 12, 8), matVelvet);
    animGroup.add(velvetRope);

    // 12. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskY + 0.020 * S, L.boothD * 0.5 - 0.31 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, 0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [0, L.counterY + 0.028 * S, L.boothD * 0.5 + 0.04 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.roofTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_booth_main', type: 'box', parentNode: animGroup,
        center: [0, L.roofTopY * 0.5, 0],
        halfExtents: [L.boothW * 0.5 + 0.08 * S, L.roofTopY * 0.5, L.boothD * 0.5 + 0.08 * S],
        layer: 'prop'
    });
    addCollider({
        name: 'col_booth_rear_door', type: 'box', parentNode: doorOff,
        center: [-L.doorW * 0.5, 0, 0],
        halfExtents: [L.doorW * 0.5, L.doorH * 0.5, L.doorThick * 0.5 + 0.01 * S],
        layer: 'prop'
    });
    addCollider({
        name: 'col_booth_stanchion', type: 'capsule', parentNode: animGroup,
        center: [stanX, stanH * 0.5, stanZ], radius: 0.135 * S, height: stanH, axis: 'y',
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}