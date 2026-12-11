// Asset: baccarat_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Luxury Midi-Baccarat casino table with stadium felt layout, padded leather rail, hinged chip-bank cover, sliding drop-box drawer, and optional dealing shoe + roadmap scoreboard.

export const meta = {
    id: 'baccarat_table',
    name: 'Baccarat Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gaming_table', 'openable_lid', 'openable_drawer', 'surface_placement'],
    sceneTags: ['baccarat', 'casino', 'table', 'furniture', 'lounge', 'luxury', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'macau_emerald', options: ['macau_emerald', 'monte_carlo_crimson', 'vip_obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.10, min: 1.70, max: 2.50, step: 0.20 },
        hasCardShoeAndBoard: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Macau Emerald VIP', values: { colorway: 'macau_emerald', accentColor: '', widthSpan: 2.10, hasCardShoeAndBoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Baccarat Lounge', values: { colorway: 'monte_carlo_crimson', accentColor: '', widthSpan: 1.70, hasCardShoeAndBoard: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand High-Roller Open', values: { colorway: 'vip_obsidian_gold', accentColor: '', widthSpan: 2.50, hasCardShoeAndBoard: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight VIP Salon', values: { colorway: 'macau_emerald', accentColor: '#FF9E2C', widthSpan: 2.30, hasCardShoeAndBoard: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Crimson Table', values: { colorway: 'monte_carlo_crimson', accentColor: '#00E5FF', widthSpan: 1.90, hasCardShoeAndBoard: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['velvet_casino_stool', 'brass_chandelier_lamp', 'roulette_wheel_table', 'vip_lounge_bar_counter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['macau_emerald', 'monte_carlo_crimson', 'vip_obsidian_gold'], 'macau_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.70, 2.50, 2.10);
    const hasCardShoeAndBoard = options.hasCardShoeAndBoard !== undefined ? Boolean(options.hasCardShoeAndBoard) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCardShoeAndBoard, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        macau_emerald: {
            wood: '#6B3E26', felt: '#1E6B47', leather: '#2C2320', brass: '#D4A24C',
            frame: '#2B3038', glow: '#FF9E2C', chipA: '#C93B4B', chipB: '#2F6FD6', chipC: '#E5B94C'
        },
        monte_carlo_crimson: {
            wood: '#5A2E1E', felt: '#8C2332', leather: '#3A2622', brass: '#DCAD56',
            frame: '#262A32', glow: '#FFD27A', chipA: '#2F6FD6', chipB: '#2E7D54', chipC: '#E8D5A8'
        },
        vip_obsidian_gold: {
            wood: '#2F2C2A', felt: '#263844', leather: '#1F2228', brass: '#E2B354',
            frame: '#1C1F26', glow: '#00E5FF', chipA: '#D4A24C', chipB: '#C93B4B', chipC: '#58C4DD'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.macau_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableD: 1.12 * S,
        tableH: 0.78 * S,
        deckThick: 0.075 * S,
        feltThick: 0.016 * S,
        halfW: widthSpan * 0.5 * S,
        halfD: 0.56 * S,
        feltHalfW: (widthSpan * 0.5 - 0.115) * S,
        feltHalfD: 0.445 * S,
        rRail: 0.062 * S,
        dealerGapHalfW: 0.34 * S,
        apronH: 0.125 * S,
        apronY: (0.78 - 0.075 - 0.062) * S,
        pedestalX: (widthSpan * 0.27) * S,
        pedW: 0.34 * S,
        pedD: 0.58 * S,
        pedH: (0.78 - 0.075 - 0.055) * S,
        plinthH: 0.065 * S,
        trayW: 0.50 * S,
        trayD: 0.21 * S,
        trayH: 0.044 * S,
        trayZ: (-0.445 + 0.105 + 0.045) * S,
        drawerW: 0.38 * S,
        drawerH: 0.10 * S,
        drawerD: 0.32 * S,
        drawerStroke: 0.24 * S,
        rCup: 0.042 * S,
        rChip: 0.021 * S,
        rFoot: 0.018 * S,
        rPost: 0.016 * S,
        hasCardShoeAndBoard
    });

    const smoothVal = roleProfile.smoothness || 2.4;
    const matWood = makeMat('mat_baccarat_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03, weathering: 'subtle'
    });
    const matFelt = makeMat('mat_baccarat_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_baccarat_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.50, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_baccarat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFrame = makeMat('mat_baccarat_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_baccarat_glass', 'glass_clear', {
        color: '#CFE8F5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false
    });
    const matCard = makeMat('mat_baccarat_card', 'primary_surface', {
        color: '#FBF7EE', roughness: 0.42, metalness: 0.02
    });
    const matChipA = makeMat('mat_baccarat_chip_a', 'secondary_trim', { color: pal.chipA, roughness: 0.38, metalness: 0.06 });
    const matChipB = makeMat('mat_baccarat_chip_b', 'secondary_trim', { color: pal.chipB, roughness: 0.38, metalness: 0.06 });
    const matChipC = makeMat('mat_baccarat_chip_c', 'secondary_trim', { color: pal.chipC, roughness: 0.34, metalness: 0.18 });
    const matGlow = makeMat('mat_baccarat_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matFeltDecal = makeCanvasDecal('mat_baccarat_felt_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        ctx.strokeStyle = '#E8C468';
        ctx.fillStyle = '#E8C468';

        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(22, 16, w - 44, h - 32, 86);
        ctx.stroke();

        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(32, 24, w - 64, h - 48, 78);
        ctx.stroke();

        ctx.fillStyle = 'rgba(232, 196, 104, 0.12)';
        ctx.beginPath();
        ctx.roundRect(cx - 125, 84, 250, 28, 14);
        ctx.fill();
        ctx.strokeStyle = '#E8C468';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#F5DF9B';
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TIE PAYS 8 TO 1', cx, 99, 220);

        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cx, 54, 108, 0.20 * Math.PI, 0.80 * Math.PI);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, 54, 146, 0.18 * Math.PI, 0.82 * Math.PI);
        ctx.stroke();

        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('BANKER', cx, 138, 160);
        ctx.fillText('PLAYER', cx, 178, 160);

        const seats = ['1', '2', '3', '5', '6', '7'];
        for (let i = 0; i < seats.length; i++) {
            const frac = (i / (seats.length - 1)) - 0.5;
            const ang = Math.PI * 0.5 + frac * 1.15;
            const sx = cx - Math.cos(ang) * 192;
            const sy = 44 + Math.sin(ang) * 176;
            ctx.fillStyle = 'rgba(20, 26, 22, 0.35)';
            ctx.beginPath();
            ctx.arc(sx, sy, 15, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#E8C468';
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.fillStyle = '#FFF4CC';
            ctx.font = 'bold 15px sans-serif';
            ctx.fillText(seats[i], sx, sy + 1, 24);
        }
    }, { width: 512, height: 256, roughness: 0.86, metalness: 0.04, transparent: true });

    const matBoardScreen = makeCanvasDecal('mat_baccarat_board_screen', (ctx, w, h) => {
        ctx.fillStyle = '#10151C';
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#1D2532';
        ctx.fillRect(0, 0, w, 46);
        ctx.fillStyle = '#E8C468';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('BACCARAT ROADMAP', 18, 24, 280);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#8FE3FF';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('MIN 100 · MAX 10K', w - 18, 24, 190);

        const cols = 12, rows = 6;
        const gx = 18, gy = 58, gw = w - 36, gh = h - 98;
        const cw = gw / cols, ch = gh / rows;
        ctx.strokeStyle = '#2B3647';
        ctx.lineWidth = 1.5;
        for (let c = 0; c <= cols; c++) {
            ctx.beginPath(); ctx.moveTo(gx + c * cw, gy); ctx.lineTo(gx + c * cw, gy + gh); ctx.stroke();
        }
        for (let r = 0; r <= rows; r++) {
            ctx.beginPath(); ctx.moveTo(gx, gy + r * ch); ctx.lineTo(gx + gw, gy + r * ch); ctx.stroke();
        }

        const pattern = [
            [0, 0, 'B'], [0, 1, 'B'], [0, 2, 'B'], [1, 0, 'P'], [1, 1, 'P'],
            [2, 0, 'B'], [3, 0, 'P'], [3, 1, 'P'], [3, 2, 'P'], [3, 3, 'P'],
            [4, 0, 'B'], [4, 1, 'B'], [5, 0, 'T'], [6, 0, 'B'], [6, 1, 'B'],
            [6, 2, 'B'], [7, 0, 'P'], [8, 0, 'B'], [8, 1, 'B'], [9, 0, 'P'], [9, 1, 'P']
        ];
        for (const [c, r, kind] of pattern) {
            const px = gx + (c + 0.5) * cw;
            const py = gy + (r + 0.5) * ch;
            const rad = Math.min(cw, ch) * 0.34;
            ctx.strokeStyle = kind === 'B' ? '#F05252' : (kind === 'P' ? '#3B82F6' : '#34D399');
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(px, py, rad, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.fillStyle = '#18202B';
        ctx.fillRect(0, h - 32, w, 32);
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#F05252'; ctx.fillText('BANKER: 11', w * 0.22, h - 15, 130);
        ctx.fillStyle = '#60A5FA'; ctx.fillText('PLAYER: 9', w * 0.52, h - 15, 130);
        ctx.fillStyle = '#34D399'; ctx.fillText('TIE: 1', w * 0.80, h - 15, 100);
    }, {
        width: 512, height: 256, roughness: 0.14, metalness: 0.05, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.macau_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_baccarat_wood) matByName.mat_baccarat_wood.color.set(p.wood);
        if (matByName.mat_baccarat_felt) matByName.mat_baccarat_felt.color.set(p.felt);
        if (matByName.mat_baccarat_leather) matByName.mat_baccarat_leather.color.set(p.leather);
        if (matByName.mat_baccarat_brass) matByName.mat_baccarat_brass.color.set(p.brass);
        if (matByName.mat_baccarat_frame) matByName.mat_baccarat_frame.color.set(p.frame);
        if (matByName.mat_baccarat_chip_a) matByName.mat_baccarat_chip_a.color.set(p.chipA);
        if (matByName.mat_baccarat_chip_b) matByName.mat_baccarat_chip_b.color.set(p.chipB);
        if (matByName.mat_baccarat_chip_c) matByName.mat_baccarat_chip_c.color.set(p.chipC);
        if (matByName.mat_baccarat_glow) {
            matByName.mat_baccarat_glow.color.set(g);
            setDayEmissive(matByName.mat_baccarat_glow, g, 0.22);
            setNightEmissive(matByName.mat_baccarat_glow, g, 1.45);
        }
    });

    const makeStadiumPoints = (rx, rz, arcSegs = 14) => {
        const pts = [];
        const straightHalf = Math.max(0.05 * S, rx - rz);
        for (let i = 0; i <= arcSegs; i++) {
            const a = -Math.PI * 0.5 + (i / arcSegs) * Math.PI;
            pts.push([straightHalf + Math.cos(a) * rz, Math.sin(a) * rz]);
        }
        for (let i = 0; i <= arcSegs; i++) {
            const a = Math.PI * 0.5 + (i / arcSegs) * Math.PI;
            pts.push([-straightHalf + Math.cos(a) * rz, Math.sin(a) * rz]);
        }
        return pts;
    };

    const deckMesh = markNamedPart(makeMesh(
        'baccarat_table_deck',
        bakeConvexEdgeHighlight(makeBeveledExtrude(makeStadiumPoints(L.halfW, L.halfD, 14), L.deckThick, 0.012 * S, { axis: 'y', bevelSegments: 2 })),
        matWood
    ));
    deckMesh.position.set(0, L.tableH - L.deckThick * 0.5, 0);
    animGroup.add(deckMesh);

    const trimBandMesh = makeMesh(
        'baccarat_brass_rim',
        makeBeveledExtrude(makeStadiumPoints(L.halfW + 0.008 * S, L.halfD + 0.008 * S, 14), 0.018 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 }),
        matBrass
    );
    trimBandMesh.position.set(0, L.tableH - L.deckThick * 0.45, 0);
    animGroup.add(trimBandMesh);

    const glowStripMesh = makeMesh(
        'baccarat_underrail_glow',
        makeBeveledExtrude(makeStadiumPoints(L.halfW - 0.025 * S, L.halfD - 0.025 * S, 14), 0.010 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }),
        matGlow,
        false
    );
    glowStripMesh.position.set(0, L.tableH - L.deckThick - 0.005 * S, 0);
    animGroup.add(glowStripMesh);

    const feltMesh = markNamedPart(makeMesh(
        'baccarat_felt_surface',
        makeBeveledExtrude(makeStadiumPoints(L.feltHalfW, L.feltHalfD, 14), L.feltThick, 0.004 * S, { axis: 'y', bevelSegments: 1 }),
        matFelt
    ));
    feltMesh.position.set(0, L.tableH - L.feltThick * 0.5 + 0.008 * S, 0);
    animGroup.add(feltMesh);

    mountSurfaceDecal(
        'baccarat_felt_layout',
        feltMesh,
        matFeltDecal,
        [L.feltHalfW * 1.72, L.feltHalfD * 1.76],
        { face: '+y', surfaceOffset: 0.0045 }
    );

    const railPts = [];
    const railRx = L.halfW - L.rRail * 0.65;
    const railRz = L.halfD - L.rRail * 0.65;
    const railStraight = Math.max(0.05 * S, railRx - railRz);
    const railY = L.tableH + L.rRail * 0.34;
    railPts.push([-L.dealerGapHalfW, railY, -railRz]);
    const railSideSegs = 12;
    for (let i = 0; i <= railSideSegs; i++) {
        const a = -Math.PI * 0.5 - (i / railSideSegs) * Math.PI;
        railPts.push([-railStraight + Math.cos(a) * railRz, railY, Math.sin(a) * railRz]);
    }
    for (let i = 0; i <= railSideSegs; i++) {
        const a = Math.PI * 0.5 - (i / railSideSegs) * Math.PI;
        railPts.push([railStraight + Math.cos(a) * railRz, railY, Math.sin(a) * railRz]);
    }
    railPts.push([L.dealerGapHalfW, railY, -railRz]);

    const leatherRail = markNamedPart(makeMesh(
        'baccarat_leather_armrest',
        makeTaperedTube(railPts, L.rRail, 36, 12, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0], capEnds: true }),
        matLeather
    ));
    animGroup.add(leatherRail);

    const railCapGeo = makeLatheProfile([[0, 0], [L.rRail * 0.85, 0], [L.rRail * 0.88, 0.022 * S], [0, 0.024 * S]], 10);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`baccarat_rail_cap_${sgn > 0 ? 'l' : 'r'}`, railCapGeo, matBrass);
        cap.position.set(sgn * L.dealerGapHalfW, railY, -railRz);
        cap.rotation.z = sgn * Math.PI * 0.5;
        animGroup.add(cap);
    }
    railCapGeo.dispose();

    const cupGeo = makeLatheProfile([
        [0, 0], [L.rCup * 0.82, 0], [L.rCup * 0.86, 0.036 * S],
        [L.rCup * 1.12, 0.038 * S], [L.rCup * 1.12, 0.044 * S],
        [L.rCup * 0.78, 0.044 * S], [L.rCup * 0.72, 0.008 * S], [0, 0.008 * S]
    ], 12);
    for (let i = 0; i < 6; i++) {
        const frac = (i / 5) - 0.5;
        const ang = Math.PI * 0.5 + frac * 1.38;
        const cx = -Math.cos(ang) * (L.halfW - 0.068 * S);
        const cz = Math.sin(ang) * (L.halfD - 0.068 * S);
        const cup = makeMesh(`baccarat_cup_holder_${i + 1}`, cupGeo, matBrass);
        cup.position.set(cx, L.tableH + 0.026 * S, cz);
        animGroup.add(cup);
    }
    cupGeo.dispose();

    const apronW = L.pedestalX * 2 + L.pedW * 0.65;
    const apronBeam = markNamedPart(makeMesh(
        'baccarat_under_apron',
        makeRoundedBox(apronW, L.apronH, L.pedD * 0.82, 0.014 * S, 2, smoothVal),
        matWood
    ));
    apronBeam.position.set(0, L.apronY, 0);
    animGroup.add(apronBeam);

    const rearServicePanel = markNamedPart(makeMesh(
        'baccarat_dealer_service_panel',
        makeRecessedPanel(L.pedestalX * 1.32, L.pedH * 0.62, 0.042 * S, 0.032 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' }),
        matWood
    ));
    rearServicePanel.position.set(0, L.plinthH + L.pedH * 0.38, -L.pedD * 0.34);
    animGroup.add(rearServicePanel);

    const dropSlotPlate = makeMesh(
        'baccarat_dropbox_slot',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.042 * S, 0.016 * S, 0.004 * S, 1, 2.5)),
        matBrass
    );
    dropSlotPlate.position.set(0.24 * S, L.apronY, -L.pedD * 0.41 - 0.006 * S);
    animGroup.add(dropSlotPlate);

    const pilasterGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.022 * S, 0.04 * S],
        [0.016 * S, L.pedH * 0.5], [0.022 * S, L.pedH - 0.04 * S],
        [0.026 * S, L.pedH], [0, L.pedH]
    ], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pedestalX;

        const plinth = markNamedPart(makeMesh(
            `baccarat_pedestal_plinth_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.09 * S, L.plinthH, L.pedD + 0.09 * S, 0.016 * S, 2, smoothVal)),
            matWood
        ));
        plinth.position.set(px, L.plinthH * 0.5, 0);

        const plinthTrim = makeMesh(
            `baccarat_plinth_brass_${tag}`,
            makeRoundedBox(L.pedW + 0.065 * S, 0.018 * S, L.pedD + 0.065 * S, 0.008 * S, 1, 2.5),
            matBrass
        );
        plinthTrim.position.set(px, L.plinthH + 0.008 * S, 0);

        const column = markNamedPart(makeMesh(
            `baccarat_pedestal_col_${tag}`,
            makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.024 * S, 2, smoothVal, 0.90),
            matWood
        ));
        column.position.set(px, L.plinthH + L.pedH * 0.5 - 0.008 * S, 0);

        const frontWainscot = makeMesh(
            `baccarat_ped_panel_front_${tag}`,
            makeRecessedPanel(L.pedW * 0.72, L.pedH * 0.72, 0.024 * S, 0.022 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' }),
            matWood
        );
        frontWainscot.position.set(px, L.plinthH + L.pedH * 0.48, L.pedD * 0.5 - 0.006 * S);

        const rearWainscot = makeMesh(
            `baccarat_ped_panel_rear_${tag}`,
            makeRecessedPanel(L.pedW * 0.72, L.pedH * 0.72, 0.024 * S, 0.022 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' }),
            matWood
        );
        rearWainscot.position.set(px, L.plinthH + L.pedH * 0.48, -L.pedD * 0.5 + 0.006 * S);

        const pilF = makeMesh(`baccarat_pilaster_${tag}_f`, pilasterGeo, matBrass);
        pilF.position.set(px + sgn * (L.pedW * 0.44), L.plinthH, L.pedD * 0.42);
        const pilB = makeMesh(`baccarat_pilaster_${tag}_b`, pilasterGeo, matBrass);
        pilB.position.set(px + sgn * (L.pedW * 0.44), L.plinthH, -L.pedD * 0.42);

        animGroup.add(plinth, plinthTrim, column, frontWainscot, rearWainscot, pilF, pilB);
    }
    pilasterGeo.dispose();

    const stretcher = makeMesh(
        'baccarat_base_stretcher',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalX * 2, 0.075 * S, 0.16 * S, 0.014 * S, 2, 2.5)),
        matWood
    );
    stretcher.position.set(0, L.plinthH + 0.045 * S, 0);
    animGroup.add(stretcher);

    const footY = 0.17 * S;
    const footZ = L.pedD * 0.5 + 0.075 * S;
    makeStrutBetween('baccarat_footrest_bar', [-L.pedestalX - 0.12 * S, footY, footZ], [L.pedestalX + 0.12 * S, footY, footZ], L.rFoot, matBrass, { parent: animGroup, embed: 0.012 * S });
    for (const bx of [-L.pedestalX, 0, L.pedestalX]) {
        const tag = bx > 0 ? 'l' : (bx < 0 ? 'r' : 'c');
        makeStrutBetween(`baccarat_footrest_arm_${tag}`, [bx, footY, footZ], [bx, footY, L.pedD * 0.35], L.rPost * 0.85, matBrass, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`baccarat_footrest_post_${tag}`, [bx, 0, footZ], [bx, footY, footZ], L.rPost * 0.85, matBrass, { parent: animGroup, embed: 0.010 * S });
    }

    const chipTray = markNamedPart(makeMesh(
        'baccarat_chip_bank_tray',
        makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, L.trayH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matFrame
    ));
    chipTray.position.set(0, L.tableH + 0.008 * S, L.trayZ);
    animGroup.add(chipTray);

    const chipGeo = new THREE.CylinderGeometry(L.rChip, L.rChip, 0.0055 * S, 10);
    const chipMats = [matChipA, matChipB, matChipC, matChipA, matChipB];
    for (let col = 0; col < 5; col++) {
        const cx = (col - 2) * (L.trayW * 0.17);
        for (let row = 0; row < 3; row++) {
            const cz = L.trayZ + (row - 1) * (L.rChip * 2.25);
            const stackH = (3 + ((col + row) % 3)) * 0.0052 * S;
            const stackGeo = new THREE.CylinderGeometry(L.rChip, L.rChip, stackH, 10);
            const stackMesh = makeMesh(`baccarat_bank_stack_${col}_${row}`, stackGeo, chipMats[col]);
            stackMesh.position.set(cx, L.tableH + 0.004 * S + stackH * 0.5, cz);
            animGroup.add(stackMesh);
        }
    }

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.tableH + 0.028 * S, L.trayZ - L.trayD * 0.5], {
        role: 'tray_cover_lid', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-82, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });
    const lidGlass = markNamedPart(makeMesh(
        'baccarat_tray_cover_glass',
        makeRoundedBox(L.trayW - 0.012 * S, 0.014 * S, L.trayD - 0.012 * S, 0.005 * S, 1, 2.5),
        matGlass,
        false
    ));
    lidGlass.position.set(0, 0.008 * S, L.trayD * 0.5);
    const lidFrame = makeMesh(
        'baccarat_tray_cover_trim',
        makeRoundedBox(L.trayW + 0.006 * S, 0.012 * S, 0.020 * S, 0.004 * S, 1, 2.5),
        matBrass
    );
    lidFrame.position.set(0, 0.008 * S, L.trayD - 0.008 * S);
    const lidHandle = makeMesh(
        'baccarat_tray_cover_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5)),
        matBrass
    );
    lidHandle.position.set(0, 0.018 * S, L.trayD - 0.012 * S);
    lidOff.add(lidGlass, lidFrame, lidHandle);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_dropbox_pivot', animGroup, [-0.14 * S, L.apronY, -L.pedD * 0.41], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'baccarat_dropbox_drawer',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matFrame
    ));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'baccarat_dropbox_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.006 * S, 2, 2.5)),
        matWood
    );
    drawerFront.position.set(0, 0, -0.008 * S);
    const drawerPull = makeMesh(
        'baccarat_dropbox_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.5)),
        matBrass
    );
    drawerPull.position.set(0, 0, -0.024 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    const cardGeo = makeRoundedBox(0.062 * S, 0.003 * S, 0.088 * S, 0.002 * S, 1, 2.4);
    const playerSpots = [[-0.46 * S, 0.22 * S], [0.0, 0.27 * S], [0.46 * S, 0.22 * S]];
    for (let i = 0; i < playerSpots.length; i++) {
        const [px, pz] = playerSpots[i];
        const stackCount = 3 + (i % 2);
        for (let k = 0; k < stackCount; k++) {
            const chip = makeMesh(`baccarat_bet_chip_${i}_${k}`, chipGeo, chipMats[(i + k) % 3]);
            chip.position.set(px + (rand() - 0.5) * 0.004 * S, L.tableH + 0.011 * S + k * 0.0055 * S, pz + (rand() - 0.5) * 0.004 * S);
            animGroup.add(chip);
        }
        const cardA = makeMesh(`baccarat_card_${i}_a`, cardGeo, matCard);
        cardA.position.set(px + 0.085 * S, L.tableH + 0.010 * S, pz - 0.04 * S);
        cardA.rotation.y = (rand() - 0.5) * 0.14;
        const cardB = makeMesh(`baccarat_card_${i}_b`, cardGeo, matCard);
        cardB.position.set(px + 0.145 * S, L.tableH + 0.011 * S, pz - 0.03 * S);
        cardB.rotation.y = 0.08 + (rand() - 0.5) * 0.12;
        animGroup.add(cardA, cardB);
    }
    chipGeo.dispose();
    cardGeo.dispose();

    if (L.hasCardShoeAndBoard) {
        const shoeX = L.trayW * 0.5 + 0.16 * S;
        const shoeZ = L.trayZ + 0.03 * S;
        const shoeBody = markNamedPart(makeMesh(
            'baccarat_dealing_shoe',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 0.25 * S, 0.012 * S, 2, 2.5)),
            matWood
        ));
        shoeBody.position.set(shoeX, L.tableH + 0.052 * S, shoeZ);
        shoeBody.rotation.y = -0.32;
        const shoeRoller = makeMesh(
            'baccarat_shoe_roller',
            makeRoundedBox(0.095 * S, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.5),
            matBrass
        );
        shoeRoller.position.set(shoeX - 0.034 * S, L.tableH + 0.036 * S, shoeZ + 0.105 * S);
        shoeRoller.rotation.y = -0.32;
        const shoeDeck = makeMesh(
            'baccarat_shoe_cards',
            makeRoundedBox(0.082 * S, 0.068 * S, 0.045 * S, 0.004 * S, 1, 2.4),
            matCard
        );
        shoeDeck.position.set(shoeX - 0.030 * S, L.tableH + 0.044 * S, shoeZ + 0.092 * S);
        shoeDeck.rotation.y = -0.32;
        animGroup.add(shoeBody, shoeRoller, shoeDeck);

        const discX = -L.trayW * 0.5 - 0.15 * S;
        const discZ = L.trayZ + 0.02 * S;
        const discardTray = markNamedPart(makeMesh(
            'baccarat_discard_tray',
            makeRecessedPanel(0.11 * S, 0.12 * S, 0.095 * S, 0.010 * S, 0.095 * S, 0.004 * S, { upAxis: '+y' }),
            matGlass,
            false
        ));
        discardTray.position.set(discX, L.tableH + 0.064 * S, discZ);
        discardTray.rotation.y = 0.28;
        const spentStack = makeMesh(
            'baccarat_discard_cards',
            makeRoundedBox(0.074 * S, 0.058 * S, 0.066 * S, 0.003 * S, 1, 2.4),
            matCard
        );
        spentStack.position.set(discX, L.tableH + 0.042 * S, discZ);
        spentStack.rotation.y = 0.28;
        animGroup.add(discardTray, spentStack);

        const bx = -L.halfW + 0.26 * S;
        const bz = -L.halfD + 0.18 * S;
        const boardH = 0.36 * S;
        const boardBase = makeMesh(
            'baccarat_board_base',
            makeLatheProfile([[0, 0], [0.052 * S, 0], [0.046 * S, 0.022 * S], [0.018 * S, 0.042 * S], [0, 0.042 * S]], 12),
            matBrass
        );
        boardBase.position.set(bx, L.tableH + 0.006 * S, bz);
        animGroup.add(boardBase);

        makeStrutBetween('baccarat_board_stanchion', [bx, L.tableH + 0.03 * S, bz], [bx, L.tableH + boardH, bz], L.rPost, matBrass, { parent: animGroup, embed: 0.012 * S });

        const boardFrame = markNamedPart(makeMesh(
            'baccarat_roadmap_board',
            bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.23 * S, 0.032 * S, 0.012 * S, 2, 2.5)),
            matFrame
        ));
        boardFrame.position.set(bx, L.tableH + boardH + 0.10 * S, bz);
        boardFrame.rotation.set(-0.10, 0.38, 0);
        animGroup.add(boardFrame);

        mountSurfaceDecal(
            'baccarat_roadmap_screen',
            boardFrame,
            matBoardScreen,
            [0.37 * S, 0.185 * S],
            { face: '+z', surfaceOffset: 0.0045 }
        );

        const boardBeacon = makeMesh(
            'baccarat_board_indicator',
            makeRoundedBox(0.10 * S, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.5),
            matGlow,
            false
        );
        boardBeacon.position.set(0, 0.118 * S, 0);
        boardFrame.add(boardBeacon);
    }

    addSocket('tabletop_center', animGroup, [0, L.tableH + 0.008 * S, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', lidOff, [0, 0.024 * S, L.trayD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-0.46 * S, L.tableH + 0.008 * S, 0.22 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [0, L.tableH + 0.008 * S, 0.27 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_3', animGroup, [0.46 * S, L.tableH + 0.008 * S, 0.22 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([deckMesh, leatherRail], { name: 'col_baccarat_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([apronBeam, stretcher], { name: 'col_baccarat_base', type: 'box', parentNode: animGroup, layer: 'prop' });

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