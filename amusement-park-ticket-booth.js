// Asset: amusement_park_ticket_booth | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Miniature Amusement Park Ticket Booth with Dual Roof Styles & Marquee Sign
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'amusement_park_ticket_booth',
    name: 'Amusement Park Ticket Booth',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'marquee_signage'],
    sceneTags: ['building', 'ticket_booth', 'amusement_park', 'carnival', 'kiosk', 'fairground', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carnival_crimson', options: ['carnival_crimson', 'royal_fairground', 'mint_boardwalk'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boothWidth: { type: 'number', group: 'proportion', default: 2.4, min: 2.0, max: 2.8, step: 0.2 },
        roofStyle: { type: 'select', group: 'structure', default: 'circus_dome', options: ['circus_dome', 'flared_marquee'] },
        hasPosterAndStanchion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Carnival Big-Top Booth',
            values: { colorway: 'carnival_crimson', accentColor: '', boothWidth: 2.4, roofStyle: 'circus_dome', hasPosterAndStanchion: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Park Kiosk',
            values: { colorway: 'carnival_crimson', accentColor: '', boothWidth: 2.0, roofStyle: 'circus_dome', hasPosterAndStanchion: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Fairground Marquee',
            values: { colorway: 'royal_fairground', accentColor: '', boothWidth: 2.8, roofStyle: 'flared_marquee', hasPosterAndStanchion: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Boardwalk Night Lights',
            values: { colorway: 'mint_boardwalk', accentColor: '#FF9E2C', boothWidth: 2.4, roofStyle: 'flared_marquee', hasPosterAndStanchion: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Bare Marquee Booth',
            values: { colorway: 'royal_fairground', accentColor: '#FF3B6B', boothWidth: 2.6, roofStyle: 'flared_marquee', hasPosterAndStanchion: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['carnival_popcorn_cart', 'amusement_entrance_arch', 'fairground_balloon_stand', 'theme_park_carousel_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carnival_crimson', 'royal_fairground', 'mint_boardwalk'], 'carnival_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boothWidth = clamp(options.boothWidth, 2.0, 2.8, 2.4);
    const roofStyle = pick(options.roofStyle, ['circus_dome', 'flared_marquee'], 'circus_dome');
    const hasPosterAndStanchion = options.hasPosterAndStanchion !== undefined ? Boolean(options.hasPosterAndStanchion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boothWidth, roofStyle, hasPosterAndStanchion, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        carnival_crimson: {
            body: '#FFF3DF',
            stripe: '#C93B4B',
            dado: '#2E4C6D',
            wood: '#8A5632',
            stone: '#7E848E',
            brass: '#D8A648',
            rope: '#B82E42',
            glow: '#FFAE42',
            bulb: '#FFE082',
            signBg: '#23334A'
        },
        royal_fairground: {
            body: '#FBF4E4',
            stripe: '#2F6FD6',
            dado: '#6B2D5C',
            wood: '#6E4726',
            stone: '#767D89',
            brass: '#E0B24C',
            rope: '#C93B4B',
            glow: '#FF9E2C',
            bulb: '#FFF0A8',
            signBg: '#1D2944'
        },
        mint_boardwalk: {
            body: '#FFF8EC',
            stripe: '#2FA68C',
            dado: '#D95D67',
            wood: '#9C6B3F',
            stone: '#8C8B84',
            brass: '#D4A24C',
            rope: '#E0607E',
            glow: '#FFBE55',
            bulb: '#FFE8A0',
            signBg: '#1E4A4B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.carnival_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);
    const bulbHex = resolveHex(accentColor, pal.bulb);

    const wallTaper = 0.94;
    const L = strictLayout({
        S,
        boothWidth,
        plinthW: (boothWidth + 1.56) * S,
        plinthH: 0.20 * S,
        plinthD: 3.30 * S,
        wallW: boothWidth * S,
        wallH: 2.35 * S,
        wallD: 1.92 * S,
        dadoH: 0.94 * S,
        corniceH: 0.24 * S,
        marqueeW: (boothWidth + 0.28) * S,
        marqueeH: 0.56 * S,
        marqueeD: 0.28 * S,
        roofW: (boothWidth + 0.72) * S,
        roofD: 2.64 * S,
        pitchH: 1.18 * S,
        roofThick: 0.14 * S,
        roofSag: 0.08 * S,
        domeH: 1.32 * S,
        rDome: (boothWidth * 0.5 + 0.28) * S,
        rFinial: 0.065 * S,
        rPost: 0.042 * S,
        rBulb: 0.036 * S,
        rGrille: 0.13 * S,
        wallTaper
    });

    const matStone = makeMat('mat_booth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matBody = makeMat('mat_booth_body', 'primary_surface', {
        color: pal.body, roughness: 0.54, metalness: 0.04, weathering: 'subtle'
    });
    const matDado = makeMat('mat_booth_dado', 'secondary_trim', {
        color: pal.dado, roughness: 0.52, metalness: 0.06, microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_booth_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_booth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02
    });
    const matBrass = makeMat('mat_booth_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkIron = makeMat('mat_booth_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matRope = makeMat('mat_booth_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGrass = makeMat('mat_booth_foliage', 'primary_surface', {
        color: '#56A846', roughness: 0.84, metalness: 0.02
    });
    const matGlass = makeMat('mat_booth_glass', 'glass_clear', {
        color: '#9AD8F5', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.34, depthWrite: false
    });
    const matInteriorGlow = makeMat('mat_booth_interior_glow', 'emissive_core', {
        color: glowHex, roughness: 0.24, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    const matBulbGlow = makeMat('mat_booth_bulb_glow', 'emissive_core', {
        color: bulbHex, roughness: 0.14, metalness: 0.06,
        emissive: bulbHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: bulbHex, dayEmissiveIntensity: 0.32,
        nightEmissive: bulbHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matMarqueeDecal = makeCanvasDecal('mat_booth_marquee_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.signBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(28, 28, w - 56, h - 56);
        for (const sx of [66, w - 66]) {
            ctx2d.fillStyle = pal.brass;
            ctx2d.beginPath();
            for (let i = 0; i < 10; i++) {
                const rad = i % 2 === 0 ? 22 : 10;
                const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
                const px = sx + Math.cos(ang) * rad;
                const py = h * 0.5 + Math.sin(ang) * rad;
                if (i === 0) ctx2d.moveTo(px, py);
                else ctx2d.lineTo(px, py);
            }
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TICKETS', w * 0.5, h * 0.52, w - 180);
    }, {
        width: 512, height: 192, roughness: 0.34, metalness: 0.14, transparent: false,
        emissive: '#FFF0C8', emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: '#FFF0C8', dayEmissiveIntensity: 0.08,
        nightEmissive: '#FFF0C8', nightEmissiveIntensity: 0.55
    });

    const matPosterDecal = makeCanvasDecal('mat_booth_poster_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(0, 0, w, 92);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PARK PASSES', w * 0.5, 48, w - 36);
        ctx2d.strokeStyle = pal.dado;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        const rows = [
            ['ALL-DAY RIDE', '$25'],
            ['FAMILY PACK', '$80'],
            ['FERRIS WHEEL', '$8'],
            ['FAST TRACK', '$15']
        ];
        ctx2d.font = 'bold 28px sans-serif';
        rows.forEach(([label, price], idx) => {
            const ry = 154 + idx * 78;
            ctx2d.fillStyle = idx % 2 === 0 ? '#F2E5CF' : '#FFF6E5';
            ctx2d.fillRect(32, ry - 26, w - 64, 56);
            ctx2d.fillStyle = '#2A3442';
            ctx2d.textAlign = 'left';
            ctx2d.fillText(label, 48, ry + 4, 260);
            ctx2d.fillStyle = pal.stripe;
            ctx2d.textAlign = 'right';
            ctx2d.fillText(price, w - 48, ry + 4, 120);
        });
    }, { width: 384, height: 512, roughness: 0.48, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carnival_crimson;
        const g = rHex(applied.accentColor, p.glow);
        const b = rHex(applied.accentColor, p.bulb);
        if (matByName.mat_booth_body) matByName.mat_booth_body.color.set(p.body);
        if (matByName.mat_booth_dado) matByName.mat_booth_dado.color.set(p.dado);
        if (matByName.mat_booth_stripe) matByName.mat_booth_stripe.color.set(p.stripe);
        if (matByName.mat_booth_wood) matByName.mat_booth_wood.color.set(p.wood);
        if (matByName.mat_booth_stone) matByName.mat_booth_stone.color.set(p.stone);
        if (matByName.mat_booth_brass) matByName.mat_booth_brass.color.set(p.brass);
        if (matByName.mat_booth_rope) matByName.mat_booth_rope.color.set(p.rope);
        if (matByName.mat_booth_interior_glow) {
            matByName.mat_booth_interior_glow.color.set(g);
            setDayEmissive(matByName.mat_booth_interior_glow, g, 0.18);
            setNightEmissive(matByName.mat_booth_interior_glow, g, 1.25);
        }
        if (matByName.mat_booth_bulb_glow) {
            matByName.mat_booth_bulb_glow.color.set(b);
            setDayEmissive(matByName.mat_booth_bulb_glow, b, 0.32);
            setNightEmissive(matByName.mat_booth_bulb_glow, b, 1.65);
        }
    });

    // ---- 1. Plinth & Entry Pad ----
    const plinth = markNamedPart(makeMesh(
        'booth_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const stepPad = makeMesh(
        'booth_entry_pad',
        makeRoundedBox(L.wallW * 0.74, 0.04 * S, 0.58 * S, 0.016 * S, 1, 2.5),
        matDado
    );
    stepPad.position.set(0, L.plinthH + 0.014 * S, L.wallD * 0.5 + 0.36 * S);
    animGroup.add(stepPad);

    // ---- 2. Main Booth Body, Dado & Corner Pilasters ----
    const bodyGroup = makeGroup('booth_body_group');
    animGroup.add(bodyGroup);

    const wallBaseY = L.plinthH - 0.02 * S;
    const zWallAt = (y) => L.wallD * 0.5 * (1 - (1 - L.wallTaper) * Math.max(0, Math.min(1, (y - wallBaseY) / L.wallH)));
    const xWallAt = (y) => L.wallW * 0.5 * (1 - (1 - L.wallTaper) * Math.max(0, Math.min(1, (y - wallBaseY) / L.wallH)));

    const wallMesh = markNamedPart(makeMesh(
        'booth_main_walls',
        makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.05 * S, 2, 2.45, L.wallTaper),
        matBody
    ));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    bodyGroup.add(wallMesh);

    const dadoMesh = markNamedPart(makeMesh(
        'booth_dado_base',
        makeRoundedBox(L.wallW + 0.08 * S, L.dadoH, L.wallD + 0.08 * S, 0.04 * S, 2, 2.5, 0.98),
        matDado
    ));
    dadoMesh.position.set(0, wallBaseY + L.dadoH * 0.5, 0);
    bodyGroup.add(dadoMesh);

    const dadoTrim = makeMesh(
        'booth_dado_trim_band',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.14 * S, 0.09 * S, L.wallD + 0.14 * S, 0.025 * S, 2, 2.5)),
        matWood
    );
    dadoTrim.position.set(0, wallBaseY + L.dadoH + 0.02 * S, 0);
    bodyGroup.add(dadoTrim);

    // Front decorative recessed dado wainscot panel
    const frontDadoPanel = makeMesh(
        'booth_front_dado_panel',
        makeRecessedPanel(L.wallW * 0.68, L.dadoH * 0.66, 0.08 * S, 0.07 * S, 0.04 * S, 0.012 * S),
        matStripe
    );
    frontDadoPanel.position.set(0, wallBaseY + L.dadoH * 0.48, (L.wallD + 0.08 * S) * 0.5 + 0.025 * S);
    bodyGroup.add(frontDadoPanel);

    // 4 Chunky Corner Pilasters + Brass Capitals
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.04 * S, 0.20 * S, 0.035 * S, 2, 2.5));
    const capGeo = makeRoundedBox(0.26 * S, 0.10 * S, 0.26 * S, 0.025 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * (L.wallW * 0.5 - 0.02 * S);
            const pz = sz * (L.wallD * 0.5 - 0.02 * S);
            const pil = makeMesh(`booth_pilaster_${tag}`, pilasterGeo, matStripe);
            pil.position.set(px, wallBaseY + L.wallH * 0.5, pz);
            const cap = makeMesh(`booth_pilaster_cap_${tag}`, capGeo, matBrass);
            cap.position.set(px, wallBaseY + L.wallH - 0.02 * S, pz);
            bodyGroup.add(pil, cap);
        }
    }
    pilasterGeo.dispose();
    capGeo.dispose();

    // ---- 3. Front Ticket Window, Brass Grille, Counter & Dispenser (+Z) ----
    const winW = Math.min(L.wallW * 0.64, 1.56 * S);
    const winH = 1.06 * S;
    const winBotY = wallBaseY + L.dadoH + 0.08 * S;
    const winMidY = winBotY + winH * 0.5;
    const frontWallZ = zWallAt(winBotY);

    const frontWinFrame = markNamedPart(makeMesh(
        'booth_ticket_window_frame',
        makeRecessedPanel(winW, winH, 0.22 * S, 0.09 * S, 0.14 * S, 0.018 * S),
        matWood
    ));
    frontWinFrame.position.set(0, winMidY, frontWallZ + 0.09 * S);
    bodyGroup.add(frontWinFrame);

    const frontWinBack = makeMesh(
        'booth_ticket_window_interior',
        makeRoundedBox(winW - 0.19 * S, winH - 0.19 * S, 0.03 * S, 0.008 * S, 1, 2.6),
        matInteriorGlow,
        false
    );
    frontWinBack.position.set(0, winMidY, frontWallZ + 0.075 * S);
    bodyGroup.add(frontWinBack);

    const frontWinGlass = makeMesh(
        'booth_ticket_window_glass',
        makeRoundedBox(winW - 0.18 * S, winH - 0.18 * S, 0.024 * S, 0.006 * S, 1, 2.6),
        matGlass,
        false
    );
    frontWinGlass.position.set(0, winMidY, frontWallZ + 0.145 * S);
    bodyGroup.add(frontWinGlass);

    // Brass Speak-Through Medallion Grille mounted on glass front
    const grilleProfile = [
        [0, -0.018 * S],
        [L.rGrille, -0.018 * S],
        [L.rGrille, 0.016 * S],
        [L.rGrille * 0.72, 0.024 * S],
        [0, 0.024 * S]
    ];
    const grilleMesh = markNamedPart(makeMesh(
        'booth_speak_grille',
        makeLatheProfile(grilleProfile, 16),
        matBrass
    ));
    grilleMesh.rotation.x = Math.PI * 0.5;
    grilleMesh.position.set(0, winMidY + 0.08 * S, frontWallZ + 0.165 * S);
    bodyGroup.add(grilleMesh);

    const slotPlate = makeMesh(
        'booth_ticket_slot_plate',
        makeRoundedBox(0.36 * S, 0.09 * S, 0.04 * S, 0.015 * S, 1, 2.5),
        matBrass
    );
    slotPlate.position.set(0, winBotY + 0.14 * S, frontWallZ + 0.165 * S);
    bodyGroup.add(slotPlate);

    // Counter Shelf & Corbel Brackets
    const counterY = wallBaseY + L.dadoH + 0.05 * S;
    const counterZ = frontWallZ + 0.24 * S;
    const counterShelf = markNamedPart(makeMesh(
        'booth_counter_shelf',
        bakeConvexEdgeHighlight(makeRoundedBox(winW + 0.24 * S, 0.09 * S, 0.44 * S, 0.028 * S, 2, 2.5)),
        matWood
    ));
    counterShelf.position.set(0, counterY, counterZ);
    bodyGroup.add(counterShelf);

    for (const sgn of [-1, 1]) {
        const bx = sgn * (winW * 0.38);
        makeStrutBetween(
            `counter_corbel_${sgn > 0 ? 'l' : 'r'}`,
            [bx, counterY - 0.34 * S, frontWallZ - 0.02 * S],
            [bx, counterY - 0.03 * S, counterZ + 0.12 * S],
            0.034 * S,
            matBrass,
            { parent: bodyGroup, embed: 0.025 * S }
        );
    }

    // Counter Props: Brass Ticket Roll Dispenser + Vintage Service Bell
    const dispX = winW * 0.26;
    const dispBase = markNamedPart(makeMesh(
        'booth_ticket_dispenser',
        makeRoundedBox(0.16 * S, 0.20 * S, 0.16 * S, 0.03 * S, 2, 2.4),
        matBrass
    ));
    dispBase.position.set(dispX, counterY + 0.135 * S, counterZ + 0.03 * S);
    bodyGroup.add(dispBase);

    const ticketStub = makeMesh(
        'booth_ticket_stub',
        makeRoundedBox(0.08 * S, 0.016 * S, 0.12 * S, 0.004 * S, 1, 2.6),
        matStripe
    );
    ticketStub.position.set(dispX, counterY + 0.14 * S, counterZ + 0.13 * S);
    ticketStub.rotation.x = 0.28;
    bodyGroup.add(ticketStub);

    const bellProfile = [
        [0, 0],
        [0.068 * S, 0],
        [0.064 * S, 0.028 * S],
        [0.044 * S, 0.064 * S],
        [0.014 * S, 0.082 * S],
        [0, 0.086 * S]
    ];
    const serviceBell = makeMesh('booth_service_bell', makeLatheProfile(bellProfile, 12), matBrass);
    serviceBell.position.set(-winW * 0.28, counterY + 0.04 * S, counterZ + 0.04 * S);
    bodyGroup.add(serviceBell);

    // ---- 4. Side Windows (+X / -X) & Rear Staff Door (-Z) ----
    const sideWinW = 0.86 * S;
    const sideWinH = 0.94 * S;
    const sideX = xWallAt(winBotY);
    const sideFrameGeo = makeRecessedPanel(0.18 * S, sideWinH, sideWinW, 0.08 * S, 0.10 * S, 0.015 * S, { upAxis: '+x' });
    const sideFrameNegGeo = makeRecessedPanel(0.18 * S, sideWinH, sideWinW, 0.08 * S, 0.10 * S, 0.015 * S, { upAxis: '-x' });
    const sideGlowGeo = makeRoundedBox(0.03 * S, sideWinH - 0.18 * S, sideWinW - 0.18 * S, 0.008 * S, 1, 2.6);
    const sideSillGeo = makeRoundedBox(0.24 * S, 0.08 * S, sideWinW + 0.14 * S, 0.02 * S, 1, 2.5);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sf = makeMesh(`booth_side_win_${tag}`, sgn > 0 ? sideFrameGeo : sideFrameNegGeo, matWood);
        sf.position.set(sgn * (sideX + 0.07 * S), winMidY, 0);
        const sg = makeMesh(`booth_side_glow_${tag}`, sideGlowGeo, matInteriorGlow, false);
        sg.position.set(sgn * (sideX + 0.065 * S), winMidY, 0);
        const ss = makeMesh(`booth_side_sill_${tag}`, sideSillGeo, matWood);
        ss.position.set(sgn * (sideX + 0.09 * S), winBotY - 0.02 * S, 0);
        bodyGroup.add(sf, sg, ss);
    }
    sideFrameGeo.dispose();
    sideFrameNegGeo.dispose();
    sideGlowGeo.dispose();
    sideSillGeo.dispose();

    // Rear Staff Door & Electrical Conduit (-Z for Back-3/4 Polish)
    const rearWallZ = -zWallAt(wallBaseY + 0.10 * S);
    const rearDoor = markNamedPart(makeMesh(
        'booth_rear_staff_door',
        makeRecessedPanel(0.92 * S, 1.78 * S, 0.18 * S, 0.09 * S, 0.11 * S, 0.016 * S, { upAxis: '-z' }),
        matWood
    ));
    rearDoor.position.set(-0.22 * S, wallBaseY + 0.90 * S, rearWallZ - 0.06 * S);
    bodyGroup.add(rearDoor);

    const doorKnob = makeMesh('booth_rear_doorknob', makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.0 }), matBrass);
    doorKnob.position.set(-0.22 * S + 0.28 * S, wallBaseY + 0.94 * S, rearWallZ - 0.13 * S);
    bodyGroup.add(doorKnob);

    const meterBox = makeMesh(
        'booth_rear_meter_box',
        makeRoundedBox(0.32 * S, 0.42 * S, 0.16 * S, 0.025 * S, 1, 2.5),
        matDarkIron
    );
    meterBox.position.set(L.wallW * 0.30, wallBaseY + 1.24 * S, rearWallZ - 0.06 * S);
    bodyGroup.add(meterBox);
    makeStrutBetween(
        'booth_rear_conduit',
        [L.wallW * 0.30, wallBaseY + 0.05 * S, rearWallZ - 0.06 * S],
        [L.wallW * 0.30, wallBaseY + 1.08 * S, rearWallZ - 0.06 * S],
        0.024 * S,
        matDarkIron,
        { parent: bodyGroup, embed: 0.02 * S }
    );

    // ---- 5. Cornice, Illuminated Marquee Fascia & Chase Bulbs ----
    const corniceY = wallBaseY + L.wallH + L.corniceH * 0.5 - 0.04 * S;
    const cornice = markNamedPart(makeMesh(
        'booth_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.30 * S, L.corniceH, L.wallD + 0.30 * S, 0.04 * S, 2, 2.4)),
        matDado
    ));
    cornice.position.set(0, corniceY, 0);
    bodyGroup.add(cornice);

    const marqueeY = corniceY + L.corniceH * 0.5 + L.marqueeH * 0.42;
    const marqueeZ = L.wallD * 0.5 + 0.16 * S;
    const marqueeBox = markNamedPart(makeMesh(
        'booth_marquee_header',
        bakeConvexEdgeHighlight(makeRoundedBox(L.marqueeW, L.marqueeH, L.marqueeD, 0.04 * S, 2, 2.45)),
        matBrass
    ));
    marqueeBox.position.set(0, marqueeY, marqueeZ);
    bodyGroup.add(marqueeBox);

    mountSurfaceDecal('booth_marquee_sign', marqueeBox, matMarqueeDecal, [L.marqueeW * 0.90, L.marqueeH * 0.78], {
        face: '+z',
        surfaceOffset: 0.008 * S,
        parent: bodyGroup
    });

    // Marquee Chase Bulbs (top & bottom rows along front header)
    const bulbGeo = makeSmoothBlob(L.rBulb, { wSeg: 8, hSeg: 6, amp: 0.0 });
    const bulbCount = 7;
    for (let i = 0; i < bulbCount; i++) {
        const bx = -L.marqueeW * 0.42 + (i / (bulbCount - 1)) * (L.marqueeW * 0.84);
        for (const [rowTag, dy] of [['top', L.marqueeH * 0.44], ['bot', -L.marqueeH * 0.44]]) {
            const bulb = makeMesh(`marquee_bulb_${rowTag}_${i + 1}`, bulbGeo, matBulbGlow, false);
            bulb.position.set(bx, marqueeY + dy, marqueeZ + L.marqueeD * 0.5 + 0.015 * S);
            bodyGroup.add(bulb);
        }
    }
    bulbGeo.dispose();

    // ---- 6. Dual Roof Styles (circus_dome | flared_marquee) ----
    const roofGroup = makeGroup('booth_roof_group');
    animGroup.add(roofGroup);
    const roofBaseY = corniceY + L.corniceH * 0.5 - 0.02 * S;
    let roofTopY = roofBaseY + L.domeH;

    if (roofStyle === 'circus_dome') {
        const domeProfile = [];
        const steps = 10;
        domeProfile.push([0, 0]);
        domeProfile.push([L.rDome, 0]);
        for (let i = 1; i <= steps; i++) {
            const t = i / steps;
            const rad = L.rDome * Math.pow(1 - t, 1.38);
            const yy = L.domeH * Math.pow(t, 0.84);
            domeProfile.push([Math.max(0.02 * S, rad), yy]);
        }
        domeProfile.push([0, L.domeH]);
        const domeMesh = markNamedPart(makeMesh(
            'booth_circus_dome',
            makeLatheProfile(domeProfile, 24, [1.0, 1.0, L.roofD / (L.rDome * 2)]),
            matBody
        ));
        domeMesh.position.set(0, roofBaseY, 0);
        roofGroup.add(domeMesh);

        // Alternating radial circus stripes hugging the dome profile
        const zScale = L.roofD / (L.rDome * 2);
        for (let k = 0; k < 8; k++) {
            const ang = (k / 8) * Math.PI * 2 + Math.PI / 8;
            const pts = [];
            for (let s = 0; s <= 6; s++) {
                const t = s / 6;
                const rad = L.rDome * Math.pow(1 - t, 1.38) + 0.022 * S;
                const yy = roofBaseY + L.domeH * Math.pow(t, 0.84);
                pts.push([Math.cos(ang) * rad, yy, Math.sin(ang) * rad * zScale]);
            }
            const rib = makeMesh(
                `dome_stripe_rib_${k + 1}`,
                makeTaperedTube(pts, [0.068 * S, 0.048 * S, 0.022 * S], 12, 6, { profile: 'd_trim' }),
                matStripe
            );
            roofGroup.add(rib);
        }

        // Scalloped Eaves Valance Skirt
        const valance = makeMesh(
            'booth_dome_valance',
            makeRoundedBox(L.rDome * 1.98, 0.16 * S, L.roofD * 0.99, 0.04 * S, 2, 2.4),
            matStripe
        );
        valance.position.set(0, roofBaseY - 0.04 * S, 0);
        roofGroup.add(valance);

        // Brass Spire Finial & Fluttering Pennant Flag
        const finialProfile = [
            [0, 0],
            [L.rFinial * 2.2, 0],
            [L.rFinial * 1.4, 0.12 * S],
            [L.rFinial * 1.7, 0.24 * S],
            [L.rFinial * 0.45, 0.34 * S],
            [L.rFinial * 0.42, 0.72 * S],
            [L.rFinial * 1.05, 0.82 * S],
            [0, 0.90 * S]
        ];
        const finial = markNamedPart(makeMesh('booth_spire_finial', makeLatheProfile(finialProfile, 12), matBrass));
        finial.position.set(0, roofBaseY + L.domeH - 0.04 * S, 0);
        roofGroup.add(finial);

        const pennant = makeMesh(
            'booth_spire_pennant',
            makeSubdividedSheet(0.46 * S, 0.18 * S, 0.018 * S, { segX: 6, segY: 2, bottomWidthRatio: 0.18, curveZ: 0.05 * S }),
            matStripe
        );
        pennant.rotation.z = -Math.PI * 0.5;
        pennant.position.set(0.24 * S, roofBaseY + L.domeH + 0.56 * S, 0);
        roofGroup.add(pennant);

        roofTopY = roofBaseY + L.domeH + 0.86 * S;
    } else {
        const flaredRoof = markNamedPart(makeMesh(
            'booth_flared_roof',
            makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
            matStripe
        ));
        flaredRoof.position.set(0, roofBaseY, 0);
        roofGroup.add(flaredRoof);

        const ridgeBeam = makeMesh(
            'booth_ridge_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.14 * S, 0.16 * S, 0.18 * S, 0.03 * S, 2, 2.5)),
            matBrass
        );
        ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.04 * S, 0);
        roofGroup.add(ridgeBeam);

        const gHalfD = L.wallD * 0.48;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.wallW * 0.48, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const g = makeMesh(`booth_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matBody);
            g.position.set(sgn * (L.wallW * 0.46), roofBaseY, 0);
            roofGroup.add(g);
        }
        gableGeo.dispose();

        // Roof-Top 5-Point Brass Star Crest
        const starPts = [];
        for (let i = 0; i < 10; i++) {
            const rad = i % 2 === 0 ? 0.34 * S : 0.15 * S;
            const ang = Math.PI * 0.5 + (i * Math.PI) / 5;
            starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        const starCrest = markNamedPart(makeMesh(
            'booth_star_crest',
            makeBeveledExtrude(starPts, 0.09 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.015 * S }),
            matBrass
        ));
        starCrest.position.set(0, roofBaseY + L.pitchH + 0.34 * S, 0);
        roofGroup.add(starCrest);

        const starCore = makeMesh('booth_star_core', makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.0 }), matBulbGlow, false);
        starCore.position.set(0, roofBaseY + L.pitchH + 0.34 * S, 0);
        roofGroup.add(starCore);

        // Striped Front Awning Canopy + Support Struts
        const awning = makeMesh(
            'booth_front_awning',
            makeRoundedBox(L.wallW * 0.88, 0.09 * S, 0.56 * S, 0.025 * S, 2, 2.4),
            matStripe
        );
        awning.position.set(0, corniceY - 0.14 * S, L.wallD * 0.5 + 0.32 * S);
        awning.rotation.x = 0.28;
        roofGroup.add(awning);
        for (const sgn of [-1, 1]) {
            const ax = sgn * (L.wallW * 0.36);
            makeStrutBetween(
                `awning_strut_${sgn > 0 ? 'l' : 'r'}`,
                [ax, corniceY - 0.56 * S, L.wallD * 0.5 - 0.02 * S],
                [ax, corniceY - 0.22 * S, L.wallD * 0.5 + 0.52 * S],
                0.026 * S,
                matBrass,
                { parent: roofGroup, embed: 0.02 * S }
            );
        }

        roofTopY = roofBaseY + L.pitchH + 0.68 * S;
    }

    // ---- 7. Plinth-Clamped Planters & Asymmetric Poster/Stanchion ----
    const maxPlinthX = L.plinthW * 0.5 - 0.28 * S;
    const maxPlinthZ = L.plinthD * 0.5 - 0.28 * S;

    const potGeo = makeRoundedBox(0.36 * S, 0.26 * S, 0.36 * S, 0.04 * S, 2, 2.4, 1.12);
    const bushGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.1 });
    for (const [pi, px, pz] of [
        [1, Math.min(L.wallW * 0.5 + 0.36 * S, maxPlinthX), -L.wallD * 0.32],
        [2, -Math.min(L.wallW * 0.5 + 0.36 * S, maxPlinthX), -L.wallD * 0.32]
    ]) {
        const pot = makeMesh(`booth_planter_pot_${pi}`, potGeo, matDado);
        pot.position.set(px, L.plinthH + 0.12 * S, pz);
        const bush = makeMesh(`booth_planter_bush_${pi}`, bushGeo, matGrass);
        bush.position.set(px, L.plinthH + 0.34 * S, pz);
        animGroup.add(pot, bush);
    }
    potGeo.dispose();
    bushGeo.dispose();

    if (hasPosterAndStanchion) {
        // Left-Front (+X): Park Prices Poster Stand strictly clamped inside plinth
        const standX = Math.min(L.wallW * 0.5 + 0.38 * S, L.plinthW * 0.5 - 0.34 * S);
        const standZ = Math.min(L.wallD * 0.5 + 0.12 * S, maxPlinthZ);
        const posterFrame = markNamedPart(makeMesh(
            'booth_poster_stand',
            makeRecessedPanel(0.56 * S, 0.78 * S, 0.10 * S, 0.05 * S, 0.04 * S, 0.012 * S),
            matWood
        ));
        posterFrame.position.set(standX, L.plinthH + 0.74 * S, standZ);
        posterFrame.rotation.y = -0.26;
        animGroup.add(posterFrame);

        mountSurfaceDecal('booth_poster_graphic', posterFrame, matPosterDecal, [0.44 * S, 0.66 * S], {
            face: '+z',
            insideRecess: true,
            surfaceOffset: 0.006 * S,
            parent: animGroup
        });

        const standPole = makeMesh(
            'booth_poster_pole',
            makeRoundedBox(0.08 * S, 0.42 * S, 0.08 * S, 0.02 * S, 1, 2.5),
            matBrass
        );
        standPole.position.set(standX, L.plinthH + 0.19 * S, standZ);
        const standFoot = makeMesh(
            'booth_poster_foot',
            makeRoundedBox(0.32 * S, 0.07 * S, 0.24 * S, 0.02 * S, 1, 2.5),
            matDado
        );
        standFoot.position.set(standX, L.plinthH + 0.025 * S, standZ);
        standFoot.rotation.y = -0.26;
        animGroup.add(standPole, standFoot);

        // Right-Front (-X): Twin Brass Queue Stanchions + Draped Velvet Rope
        const stX1 = -Math.min(L.wallW * 0.5 + 0.34 * S, L.plinthW * 0.5 - 0.24 * S);
        const stX2 = -Math.min(L.wallW * 0.24, L.plinthW * 0.5 - 0.24 * S);
        const stZ1 = Math.min(L.wallD * 0.5 + 0.10 * S, maxPlinthZ);
        const stZ2 = Math.min(L.wallD * 0.5 + 0.54 * S, maxPlinthZ);

        const stanchionProfile = [
            [0, 0],
            [0.14 * S, 0],
            [0.13 * S, 0.04 * S],
            [L.rPost, 0.08 * S],
            [L.rPost * 0.92, 0.78 * S],
            [L.rPost * 1.85, 0.86 * S],
            [L.rPost * 1.65, 0.94 * S],
            [0, 0.98 * S]
        ];
        const stanchionGeo = makeLatheProfile(stanchionProfile, 12);
        const st1 = markNamedPart(makeMesh('queue_stanchion_1', stanchionGeo, matBrass));
        st1.position.set(stX1, L.plinthH - 0.01 * S, stZ1);
        const st2 = markNamedPart(makeMesh('queue_stanchion_2', stanchionGeo, matBrass));
        st2.position.set(stX2, L.plinthH - 0.01 * S, stZ2);
        animGroup.add(st1, st2);
        stanchionGeo.dispose();

        const ropeY = L.plinthH + 0.78 * S;
        const ropePts = [
            [stX1, ropeY, stZ1],
            [(stX1 * 0.68 + stX2 * 0.32), ropeY - 0.16 * S, (stZ1 * 0.68 + stZ2 * 0.32)],
            [(stX1 * 0.32 + stX2 * 0.68), ropeY - 0.16 * S, (stZ1 * 0.32 + stZ2 * 0.68)],
            [stX2, ropeY, stZ2]
        ];
        const velvetRope = makeMesh(
            'queue_velvet_rope',
            makeTaperedTube(ropePts, 0.028 * S, 12, 8),
            matRope
        );
        animGroup.add(velvetRope);
    }

    // ---- 8. Standard Sockets & Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.wallD * 0.5 + 0.44 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, roofTopY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('window_sill_1', animGroup, [0, counterY + 0.045 * S, counterZ + 0.04 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(plinth, { name: 'col_booth_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(bodyGroup, { name: 'col_booth_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofGroup, { name: 'col_booth_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    void roleProfile;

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