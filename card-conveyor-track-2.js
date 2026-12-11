// Asset: card_conveyor_track | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Modular 8.0m arcade card-sorting conveyor track with scrolling belt, playing cards, side bumpers & scanner gantry.
// Grid-locked static_diorama with flush Z-mating seams, raised solid slats, and localized night LED channels.

export const meta = {
    id: 'card_conveyor_track',
    name: 'Card Conveyor Track',
    pack: 'casual_minigame_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'tiling_surface', 'conveyor_belt'],
    sceneTags: ['track', 'conveyor', 'card', 'arcade', 'minigame', 'modular', 'boost'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcade_royal', options: ['arcade_royal', 'casino_velvet', 'neon_cyber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.02 },
        cardCount: { type: 'number', group: 'structure', default: 3, min: 0, max: 5, step: 1 },
        hasScannerGate: { type: 'boolean', group: 'structure', default: true },
        hasSideBumpers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Arcade Royal Conveyor',
            values: { colorway: 'arcade_royal', accentColor: '', curbHeight: 0.24, cardCount: 3, hasScannerGate: true, hasSideBumpers: true, nightMode: false }
        },
        compact_min: {
            label: 'Open Flat Belt',
            values: { colorway: 'arcade_royal', accentColor: '', curbHeight: 0.16, cardCount: 1, hasScannerGate: false, hasSideBumpers: false, nightMode: false }
        },
        grand_max: {
            label: 'Full Casino Sorter',
            values: { colorway: 'casino_velvet', accentColor: '', curbHeight: 0.34, cardCount: 5, hasScannerGate: true, hasSideBumpers: true, nightMode: false }
        },
        night_or_state: {
            label: 'Neon Cyber Night Run',
            values: { colorway: 'neon_cyber', accentColor: '#00E5FF', curbHeight: 0.26, cardCount: 4, hasScannerGate: true, hasSideBumpers: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Velvet Bumper Lane',
            values: { colorway: 'casino_velvet', accentColor: '#FF9E2C', curbHeight: 0.22, cardCount: 2, hasScannerGate: false, hasSideBumpers: true, nightMode: false }
        }
    },
    relatedAssets: ['card_launcher_pad', 'card_shuffle_gate', 'poker_chip_bumper', 'arcade_prize_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcade_royal', 'casino_velvet', 'neon_cyber'], 'arcade_royal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.16, 0.34, 0.24);
    const cardCount = clampInt(options.cardCount, 0, 5, 3);
    const hasScannerGate = options.hasScannerGate !== undefined ? Boolean(options.hasScannerGate) : true;
    const hasSideBumpers = options.hasSideBumpers !== undefined ? Boolean(options.hasSideBumpers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, cardCount, hasScannerGate, hasSideBumpers, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        arcade_royal: {
            chassis: '#2F6FD6', curb: '#F4F6FA', belt: '#2B303A',
            slat: '#3D4452', steel: '#B8C4D0', brass: '#D4A24C',
            card: '#FFF8EC', bumper: '#E63946', glow: '#FF9E2C'
        },
        casino_velvet: {
            chassis: '#1E6B4B', curb: '#6E4726', belt: '#232830',
            slat: '#343B47', steel: '#C2CCD6', brass: '#DFAD4F',
            card: '#FFF9EE', bumper: '#C93B4B', glow: '#FFD166'
        },
        neon_cyber: {
            chassis: '#222836', curb: '#3A4356', belt: '#1B1F28',
            slat: '#2C3342', steel: '#8B98AB', brass: '#D4A24C',
            card: '#F2F7FF', bumper: '#FF3B6B', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arcade_royal;
    const glowHex = resolveHex(accentColor, pal.glow);
    const sm = roleProfile.smoothness || 2.45;

    const L = strictLayout({
        snap: 8.0,
        chassisW: 5.40,
        baseH: 0.26,
        beltW: 3.12,
        beltH: 0.08,
        beltTopY: 0.32,
        guideW: 0.12,
        guideH: 0.11,
        curbW: 0.96,
        curbH: curbHeight,
        curbTopY: 0.32 + curbHeight,
        curbCenterX: 2.14,
        slatCount: 12,
        slatH: 0.018,
        cardW: 0.92,
        cardH: 0.036,
        cardD: 1.28,
        gateClearY: 1.88,
        gateBeamH: 0.34,
        gatePillarW: 0.30,
        gatePillarD: 0.42,
        rRoller: 0.085,
        rBolt: 0.038
    });

    const matChassis = makeMat('mat_conveyor_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.46, metalness: 0.05, weathering: 'subtle'
    });
    const matCurb = makeMat('mat_conveyor_curb', 'secondary_trim', {
        color: pal.curb, roughness: 0.50, metalness: 0.04, weathering: 'subtle'
    });
    const matBelt = makeMat('mat_conveyor_belt', 'stone_mineral', {
        color: pal.belt, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matSlat = makeMat('mat_conveyor_slat', 'secondary_trim', {
        color: pal.slat, roughness: 0.78, metalness: 0.04, microTexture: true, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_conveyor_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_conveyor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBumper = makeMat('mat_conveyor_bumper', 'cloth_accent', {
        color: pal.bumper, roughness: 0.42, metalness: 0.04
    });
    const matCard = makeMat('mat_card_stock', 'primary_surface', {
        color: pal.card, roughness: 0.18, metalness: 0.04
    });
    const matScannerGlass = makeMat('mat_scanner_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matLed = makeMat('mat_conveyor_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matBeltDecal = makeCanvasDecal('mat_belt_arrows_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 12, w - 48, h - 24);
        const chevrons = 6;
        const stepY = h / chevrons;
        for (let i = 0; i < chevrons; i++) {
            const cy = stepY * (i + 0.5);
            ctx.fillStyle = i % 2 === 0 ? glowHex : 'rgba(255,255,255,0.72)';
            ctx.beginPath();
            ctx.moveTo(w * 0.5, cy + stepY * 0.26);
            ctx.lineTo(w * 0.78, cy - stepY * 0.18);
            ctx.lineTo(w * 0.68, cy - stepY * 0.26);
            ctx.lineTo(w * 0.5, cy + stepY * 0.06);
            ctx.lineTo(w * 0.32, cy - stepY * 0.26);
            ctx.lineTo(w * 0.22, cy - stepY * 0.18);
            ctx.closePath();
            ctx.fill();
        }
    }, {
        width: 256, height: 512, roughness: 0.55, metalness: 0.02,
        transparent: true, polygonOffset: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    registerMaterialEffect(matBeltDecal, { scrollUV: [0, 0.35] });

    const matGantrySign = makeCanvasDecal('mat_gantry_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141822';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CARD SORT  x2', w * 0.5, h * 0.44, w - 64);
        ctx.fillStyle = '#E8F1FF';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('CONVEYOR  LANE  01', w * 0.5, h * 0.77, w - 64);
    }, {
        width: 512, height: 160, roughness: 0.24, metalness: 0.06,
        transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_motor_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.fillStyle = '#F7F3E8';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B303A';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i < 9; i++) {
            const a = Math.PI * 0.8 + (i / 8) * Math.PI * 1.4;
            ctx.strokeStyle = i >= 6 ? '#E63946' : '#2B303A';
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
            ctx.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#E63946';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.55, cy - r * 0.35);
        ctx.stroke();
        ctx.fillStyle = '#2B303A';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('RPM', cx, cy + r * 0.52, r * 0.9);
    }, { size: 256, clipCircle: true, roughness: 0.18, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcade_royal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_conveyor_chassis) matByName.mat_conveyor_chassis.color.set(p.chassis);
        if (matByName.mat_conveyor_curb) matByName.mat_conveyor_curb.color.set(p.curb);
        if (matByName.mat_conveyor_belt) matByName.mat_conveyor_belt.color.set(p.belt);
        if (matByName.mat_conveyor_slat) matByName.mat_conveyor_slat.color.set(p.slat);
        if (matByName.mat_conveyor_bumper) matByName.mat_conveyor_bumper.color.set(p.bumper);
        if (matByName.mat_card_stock) matByName.mat_card_stock.color.set(p.card);
        if (matByName.mat_conveyor_led) {
            matByName.mat_conveyor_led.color.set(g);
            setDayEmissive(matByName.mat_conveyor_led, g, 0.25);
            setNightEmissive(matByName.mat_conveyor_led, g, 1.45);
        }
        if (matByName.mat_belt_arrows_decal) {
            setDayEmissive(matByName.mat_belt_arrows_decal, g, 0.15);
            setNightEmissive(matByName.mat_belt_arrows_decal, g, 0.85);
        }
        if (matByName.mat_gantry_sign_decal) {
            setDayEmissive(matByName.mat_gantry_sign_decal, g, 0.30);
            setNightEmissive(matByName.mat_gantry_sign_decal, g, 1.25);
        }
    });

    // 1. Primary Chassis Base & Conveyor Belt Deck (Flush Z=±4.0m seams)
    const chassisMesh = markNamedPart(makeMesh(
        'conveyor_chassis_base',
        makeRoundedBox(L.chassisW, L.baseH, L.snap, 0.024, { segments: 1, smoothness: sm, flatAxes: ['z'] }),
        matChassis
    ));
    chassisMesh.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(chassisMesh);

    const beltDeck = markNamedPart(makeMesh(
        'conveyor_belt_deck',
        makeRoundedBox(L.beltW, L.beltH, L.snap, 0.012, { segments: 1, smoothness: sm, flatAxes: ['z'] }),
        matBelt
    ));
    beltDeck.position.set(0, L.beltTopY - L.beltH * 0.5, 0);
    animGroup.add(beltDeck);

    mountSurfaceDecal('belt_arrows_decal', beltDeck, matBeltDecal, [L.beltW * 0.72, L.snap - 0.20], {
        face: '+y', surfaceOffset: 0.0045
    });

    // 2. Raised Solid Conveyor Cleat Slats (>= 0.015m proud, no polygonOffset)
    const slatGeo = makeRoundedBox(L.beltW - 0.22, L.slatH, 0.09, 0.004, 1, 2.5);
    for (let i = 0; i < L.slatCount; i++) {
        const sz = -L.snap * 0.5 + (i + 0.5) * (L.snap / L.slatCount);
        const slat = makeMesh(`conveyor_slat_${i + 1}`, slatGeo, matSlat);
        slat.position.set(0, L.beltTopY + L.slatH * 0.5 - 0.003, sz);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // 3. Left & Right Guide Channels, Curbs, LED Chase Strips, Side Rollers & Inspection Bays
    const guideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guideW, L.guideH, L.snap, 0.010, { segments: 1, smoothness: sm, flatAxes: ['z'] }));
    const curbHFull = L.curbTopY - 0.16;
    const curbGeo = makeRoundedBox(L.curbW, curbHFull, L.snap, 0.028, { segments: 1, smoothness: sm, flatAxes: ['z'] });
    const ledStripGeo = makeRoundedBox(0.055, 0.026, L.snap - 0.08, 0.006, { segments: 1, smoothness: 2.4, flatAxes: ['z'] });
    const rollerGeo = makeLatheProfile([
        [0, -0.07], [L.rRoller * 0.75, -0.07], [L.rRoller, -0.055],
        [L.rRoller, 0.055], [L.rRoller * 0.75, 0.07], [0, 0.07]
    ], 10);
    rollerGeo.rotateZ(Math.PI * 0.5);
    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.022], [L.rBolt * 0.72, 0.036], [0, 0.036]
    ], 8);
    const bumperRailGeo = makeRoundedBox(0.14, 0.16, L.snap, 0.042, { segments: 2, smoothness: 2.4, flatAxes: ['z'] });
    const bumperPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.34, 0.12, 0.014, 1, 2.5));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        const guide = markNamedPart(makeMesh(`conveyor_guide_rail_${tag}`, guideGeo, matSteel));
        guide.position.set(sgn * (L.beltW * 0.5 + L.guideW * 0.5 + 0.01), L.beltTopY - 0.02, 0);
        animGroup.add(guide);

        const curb = markNamedPart(makeMesh(`conveyor_curb_${tag}`, curbGeo, matCurb));
        curb.position.set(sgn * L.curbCenterX, 0.16 + curbHFull * 0.5, 0);
        animGroup.add(curb);

        const ledStrip = makeMesh(`conveyor_led_channel_${tag}`, ledStripGeo, matLed, false);
        ledStrip.position.set(sgn * (L.curbCenterX - L.curbW * 0.34), L.curbTopY + 0.008, 0);
        animGroup.add(ledStrip);

        const panelGeo = makeRecessedPanel(0.08, 0.16, 1.35, 0.03, 0.04, 0.006, { upAxis: sgn > 0 ? '+x' : '-x' });
        for (const pz of [-2.3, 2.3]) {
            const bay = makeMesh(`chassis_service_bay_${tag}_${pz > 0 ? 'f' : 'b'}`, panelGeo, matSteel);
            bay.position.set(sgn * (L.chassisW * 0.5 - 0.01), L.baseH * 0.52, pz);
            animGroup.add(bay);
        }
        panelGeo.dispose();

        for (const rz of [-3.2, -1.6, 0, 1.6, 3.2]) {
            const roller = makeMesh(`side_roller_${tag}_${rz}`, rollerGeo, matSteel);
            roller.position.set(sgn * (L.chassisW * 0.5 + 0.03), L.baseH * 0.52, rz);
            animGroup.add(roller);
        }

        for (const bz of [-3.4, -1.7, 1.7, 3.4]) {
            const bolt = makeMesh(`curb_bolt_${tag}_${bz}`, boltGeo, matBrass);
            bolt.position.set(sgn * (L.curbCenterX + L.curbW * 0.30), L.curbTopY - 0.006, bz);
            animGroup.add(bolt);
        }

        if (hasSideBumpers) {
            const railX = sgn * (L.curbCenterX + 0.14);
            const railY = L.curbTopY + 0.28;
            for (const pz of [-2.8, -0.95, 0.95, 2.8]) {
                const post = makeMesh(`bumper_post_${tag}_${pz}`, bumperPostGeo, matSteel);
                post.position.set(railX, L.curbTopY + 0.14, pz);
                animGroup.add(post);
            }
            const rail = markNamedPart(makeMesh(`side_bumper_rail_${tag}`, bumperRailGeo, matBumper));
            rail.position.set(railX - sgn * 0.04, railY, 0);
            animGroup.add(rail);
        }
    }
    guideGeo.dispose(); curbGeo.dispose(); ledStripGeo.dispose();
    rollerGeo.dispose(); boltGeo.dispose(); bumperRailGeo.dispose(); bumperPostGeo.dispose();

    // 4. Asymmetric Side Drive Motor Unit (on -X flank for 3/4 & back_34 visual richness)
    const motorHousing = markNamedPart(makeMesh(
        'drive_motor_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.34, 0.88, 0.04, 1, 2.4)),
        matSteel
    ));
    motorHousing.position.set(-(L.curbCenterX + L.curbW * 0.5 + 0.14), L.baseH + 0.14, -1.15);
    animGroup.add(motorHousing);

    const motorDialCap = makeMesh(
        'drive_motor_gauge_bezel',
        makeLatheProfile([[0, 0], [0.13, 0], [0.13, 0.04], [0.11, 0.05], [0, 0.05]], 12),
        matBrass
    );
    motorDialCap.position.set(-(L.curbCenterX + L.curbW * 0.5 + 0.14), L.baseH + 0.31, -1.15);
    animGroup.add(motorDialCap);

    mountSurfaceDecal('drive_motor_gauge_face', motorDialCap, matGaugeDecal, [0.20, 0.20], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // 5. Stylized Playing Cards on the Conveyor Belt (structure knob: cardCount 0..5)
    const CARD_SPECS = [
        { rank: 'A', suit: '♠', color: '#1E2430', bg: '#FFF8EC', xOff: -0.42 },
        { rank: 'K', suit: '♥', color: '#D62839', bg: '#FFF8EC', xOff: 0.38 },
        { rank: 'Q', suit: '♦', color: '#E63946', bg: '#FFF8EC', xOff: -0.10 },
        { rank: 'J', suit: '♣', color: '#1D3557', bg: '#FFF8EC', xOff: 0.44 },
        { rank: '★', suit: '★', color: '#D48C00', bg: '#FFF3C4', xOff: -0.36 }
    ];
    if (cardCount > 0) {
        const cardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.012, 1, 2.5);
        for (let i = 0; i < cardCount; i++) {
            const spec = CARD_SPECS[i % CARD_SPECS.length];
            const cz = cardCount === 1
                ? 0.0
                : -2.65 + (i / (cardCount - 1)) * 5.30;
            const yaw = (rand() - 0.5) * 0.14;
            const matFace = makeCanvasDecal(`mat_card_face_${i + 1}`, (ctx, w, h) => {
                ctx.fillStyle = spec.bg;
                ctx.fillRect(0, 0, w, h);
                ctx.strokeStyle = spec.color;
                ctx.lineWidth = 10;
                ctx.strokeRect(14, 14, w - 28, h - 28);
                ctx.fillStyle = spec.color;
                ctx.font = 'bold 54px sans-serif';
                ctx.textAlign = 'left';
                ctx.textBaseline = 'top';
                ctx.fillText(spec.rank, 28, 24, 90);
                ctx.font = 'bold 118px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(spec.suit, w * 0.5, h * 0.52, w - 60);
                ctx.font = 'bold 54px sans-serif';
                ctx.textAlign = 'right';
                ctx.textBaseline = 'bottom';
                ctx.fillText(spec.rank, w - 28, h - 24, 90);
            }, { width: 256, height: 320, roughness: 0.16, metalness: 0.04, transparent: false });

            const cardMesh = markNamedPart(makeMesh(`conveyor_card_${i + 1}`, cardGeo, matCard));
            cardMesh.position.set(spec.xOff, L.beltTopY + L.slatH + L.cardH * 0.5 - 0.005, cz);
            cardMesh.rotation.y = yaw;
            animGroup.add(cardMesh);

            mountSurfaceDecal(`conveyor_card_face_${i + 1}`, cardMesh, matFace, [L.cardW * 0.88, L.cardD * 0.88], {
                face: '+y', surfaceOffset: 0.0045, parent: cardMesh
            });
        }
        cardGeo.dispose();
    }

    // 6. Overhead Card Scanner / Sorting Gantry Arch (structure knob: hasScannerGate)
    if (hasScannerGate) {
        const pillarH = L.gateClearY - L.curbTopY + 0.18;
        const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gatePillarW, pillarH, L.gatePillarD, 0.032, 1, 2.5));
        const collarGeo = makeRoundedBox(L.gatePillarW + 0.10, 0.12, L.gatePillarD + 0.10, 0.022, 1, 2.5);
        const spanW = L.curbCenterX * 2 + L.gatePillarW + 0.12;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.curbCenterX;

            const collar = makeMesh(`scanner_pillar_base_${tag}`, collarGeo, matBrass);
            collar.position.set(px, L.curbTopY + 0.04, 0);
            animGroup.add(collar);

            const pillar = markNamedPart(makeMesh(`scanner_pillar_${tag}`, pillarGeo, matSteel));
            pillar.position.set(px, L.curbTopY + pillarH * 0.5 - 0.04, 0);
            animGroup.add(pillar);

            makeStrutBetween(
                `scanner_brace_${tag}`,
                [px, L.curbTopY + 0.42, -0.10],
                [px, L.curbTopY + 0.04, -0.68],
                0.045, matBrass, { embed: 0.03, radialSeg: 8, parent: animGroup }
            );
            makeStrutBetween(
                `scanner_brace_fwd_${tag}`,
                [px, L.curbTopY + 0.42, 0.10],
                [px, L.curbTopY + 0.04, 0.68],
                0.045, matBrass, { embed: 0.03, radialSeg: 8, parent: animGroup }
            );
        }
        pillarGeo.dispose();
        collarGeo.dispose();

        const beamPts = [
            [-spanW * 0.5, -L.gateBeamH * 0.5],
            [spanW * 0.5, -L.gateBeamH * 0.5],
            [spanW * 0.46, L.gateBeamH * 0.5],
            [-spanW * 0.46, L.gateBeamH * 0.5]
        ];
        const beamGeo = makeBeveledExtrude(beamPts, 0.54, 0.032, { axis: 'z', cornerRadius: 0.06, bevelSegments: 2 });
        const gantryBeam = markNamedPart(makeMesh('scanner_gantry_beam', beamGeo, matChassis));
        gantryBeam.position.set(0, L.gateClearY + L.gateBeamH * 0.5, 0);
        animGroup.add(gantryBeam);

        const signW = 2.65;
        const signH = 0.26;
        mountSurfaceDecal('gantry_marquee_front', gantryBeam, matGantrySign, [signW, signH], {
            face: '+z', surfaceOffset: 0.005
        });
        mountSurfaceDecal('gantry_marquee_back', gantryBeam, matGantrySign, [signW, signH], {
            face: '-z', surfaceOffset: 0.005
        });

        const podGeo = makeRoundedBox(0.38, 0.12, 0.24, 0.022, 1, 2.4);
        const lensGeo = makeRoundedBox(0.28, 0.03, 0.14, 0.008, 1, 2.4);
        for (const sx of [-0.95, 0, 0.95]) {
            const pod = makeMesh(`scanner_pod_${sx}`, podGeo, matSteel);
            pod.position.set(sx, L.gateClearY - 0.04, 0);
            animGroup.add(pod);

            const lens = makeMesh(`scanner_lens_${sx}`, lensGeo, matLed, false);
            lens.position.set(sx, L.gateClearY - 0.105, 0);
            animGroup.add(lens);
        }
        podGeo.dispose();
        lensGeo.dispose();

        const visorGlass = makeMesh(
            'scanner_visor_shield',
            makeRoundedBox(L.beltW * 0.92, 0.16, 0.04, 0.008, 1, 2.4),
            matScannerGlass,
            false
        );
        visorGlass.position.set(0, L.gateClearY - 0.08, 0.26);
        animGroup.add(visorGlass);
    }

    // 7. Standard Modular Track Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.beltTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.beltTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_conveyor_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.curbTopY * 0.5, 0],
        halfExtents: [L.chassisW * 0.5, L.curbTopY * 0.5, L.snap * 0.5],
        layer: 'terrain'
    });

    if (hasScannerGate) {
        const pillarColH = L.gateClearY - L.curbTopY;
        addCollider({
            name: 'col_gantry_pillar_l',
            type: 'box',
            parentNode: animGroup,
            center: [L.curbCenterX, L.curbTopY + pillarColH * 0.5, 0],
            halfExtents: [L.gatePillarW * 0.55, pillarColH * 0.5, L.gatePillarD * 0.55],
            layer: 'architecture'
        });
        addCollider({
            name: 'col_gantry_pillar_r',
            type: 'box',
            parentNode: animGroup,
            center: [-L.curbCenterX, L.curbTopY + pillarColH * 0.5, 0],
            halfExtents: [L.gatePillarW * 0.55, pillarColH * 0.5, L.gatePillarD * 0.55],
            layer: 'architecture'
        });
        addCollider({
            name: 'col_gantry_beam',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.gateClearY + L.gateBeamH * 0.5, 0],
            halfExtents: [L.curbCenterX + L.gatePillarW * 0.5, L.gateBeamH * 0.5, 0.30],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}