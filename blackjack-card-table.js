// Asset: blackjack_card_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Semi-circular casino blackjack card table with padded leather rail, 512px felt layout,
// recessed chip float + hinged cover, sliding dealer reserve drawer, cup holders & casino props.

export const meta = {
    id: 'blackjack_card_table',
    name: 'Blackjack Card Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gaming_table', 'openable_drawer', 'hinged_cover', 'surface_placement'],
    sceneTags: ['blackjack', 'casino', 'card_table', 'furniture', 'interior', 'wood', 'felt', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_mahogany', options: ['emerald_mahogany', 'crimson_obsidian', 'royal_walnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.50, max: 2.10, step: 0.15 },
        hasCasinoProps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Vegas Emerald', values: { colorway: 'emerald_mahogany', accentColor: '', widthSpan: 1.80, hasCasinoProps: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Lounge Table', values: { colorway: 'royal_walnut', accentColor: '', widthSpan: 1.50, hasCasinoProps: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'VIP High-Roller Open', values: { colorway: 'crimson_obsidian', accentColor: '', widthSpan: 2.10, hasCasinoProps: true, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours VIP Glow', values: { colorway: 'crimson_obsidian', accentColor: '#FF9E2C', widthSpan: 1.80, hasCasinoProps: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Monte Carlo Deck', values: { colorway: 'royal_walnut', accentColor: '#00E5FF', widthSpan: 1.95, hasCasinoProps: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['casino_bar_stool', 'roulette_wheel_table', 'poker_chip_rack', 'velvet_lounge_booth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_mahogany', 'crimson_obsidian', 'royal_walnut'], 'emerald_mahogany');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.50, 2.10, 1.80);
    const hasCasinoProps = options.hasCasinoProps !== undefined ? Boolean(options.hasCasinoProps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCasinoProps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_mahogany: { wood: '#6B3624', felt: '#1E6B45', leather: '#2C201C', brass: '#D4A24C', dark: '#2A2F36', glow: '#FF9E2C' },
        crimson_obsidian: { wood: '#2B2428', felt: '#8C2232', leather: '#1E1A1E', brass: '#E0B256', dark: '#23262C', glow: '#FF3B6B' },
        royal_walnut: { wood: '#7D5130', felt: '#1E467A', leather: '#332822', brass: '#C4CFD8', dark: '#2E343E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_mahogany;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        halfW: widthSpan * 0.5 * S,
        tableH: 0.80 * S,
        zBack: -0.42 * S,
        zArcCenter: -0.14 * S,
        frontArcR: 0.68 * S,
        deckThick: 0.085 * S,
        feltThick: 0.018 * S,
        railRadius: 0.056 * S,
        apronH: 0.13 * S,
        pedX: Math.max(0.42, widthSpan * 0.27) * S,
        pedZ: 0.02 * S,
        plinthH: 0.065 * S,
        rPedestal: 0.095 * S,
        rCup: 0.036 * S,
        trayW: 0.44 * S,
        trayD: 0.16 * S,
        trayH: 0.042 * S,
        trayZ: -0.28 * S,
        drawerW: 0.44 * S,
        drawerH: 0.10 * S,
        drawerD: 0.34 * S,
        drawerStroke: 0.24 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.66, metalness: 0.03, weathering: 'subtle'
    });
    const matFelt = makeMat('mat_table_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_rail_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_table_dark', 'primary_surface', {
        color: pal.dark, roughness: 0.38, metalness: 0.46, hdrMetalness: 0.80
    });
    const matGlass = makeMat('mat_tray_glass', 'glass_clear', {
        color: '#D8F0FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_table_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matChipRed = makeMat('mat_chip_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.44, metalness: 0.05 });
    const matChipBlue = makeMat('mat_chip_blue', 'cloth_accent', { color: '#2F6FD6', roughness: 0.44, metalness: 0.05 });
    const matChipGold = makeMat('mat_chip_gold', 'secondary_trim', { color: '#E8B84B', roughness: 0.42, metalness: 0.08 });
    const matChipCream = makeMat('mat_chip_cream', 'secondary_trim', { color: '#F6EFE0', roughness: 0.46, metalness: 0.04 });

    const feltDecalMat = makeCanvasDecal('decal_blackjack_felt', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const arcCy = h * 0.18;
        ctx.strokeStyle = 'rgba(232, 194, 102, 0.92)';
        ctx.fillStyle = 'rgba(242, 212, 130, 0.95)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(cx, arcCy, w * 0.41, h * 0.54, 0, 0.12 * Math.PI, 0.88 * Math.PI);
        ctx.stroke();
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(cx, arcCy, w * 0.34, h * 0.44, 0, 0.14 * Math.PI, 0.86 * Math.PI);
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 26px Georgia, serif';
        ctx.fillText('BLACKJACK PAYS 3 TO 2', cx, h * 0.40, w * 0.62);
        ctx.font = 'bold 17px Georgia, serif';
        ctx.fillText('DEALER MUST STAND ON 17', cx, h * 0.48, w * 0.56);
        ctx.font = 'bold 18px Georgia, serif';
        ctx.fillText('INSURANCE PAYS 2 TO 1', cx, h * 0.60, w * 0.52);

        for (let i = 0; i < 5; i++) {
            const ang = (0.20 + i * 0.15) * Math.PI;
            const bx = cx + Math.cos(ang) * w * 0.385;
            const by = arcCy + Math.sin(ang) * h * 0.68;
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.arc(bx, by, 24, 0, Math.PI * 2);
            ctx.stroke();
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(bx, by, 18, 0, Math.PI * 2);
            ctx.stroke();
        }
    }, { width: 512, height: 512, roughness: 0.86, metalness: 0.02, transparent: true });

    const limitDecalMat = makeCanvasDecal('decal_table_limits', (ctx, w, h) => {
        ctx.fillStyle = '#181C22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8C266';
        ctx.textAlign = 'center';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('BLACKJACK', w * 0.5, h * 0.28, w * 0.82);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('MIN $25', w * 0.5, h * 0.58, w * 0.82);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('MAX $5,000', w * 0.5, h * 0.80, w * 0.82);
    }, {
        width: 256, height: 192, roughness: 0.25, metalness: 0.05, transparent: false,
        dayEmissive: '#FFE8B0', dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const cardFaceMat = makeCanvasDecal('decal_card_ace', (ctx, w, h) => {
        ctx.fillStyle = '#FFFDF8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D8CFC0';
        ctx.lineWidth = 6;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = '#181A1F';
        ctx.font = 'bold 52px Georgia, serif';
        ctx.textAlign = 'left';
        ctx.fillText('A', 18, 56, 48);
        ctx.textAlign = 'center';
        ctx.font = 'bold 110px Georgia, serif';
        ctx.fillText('\u2660', w * 0.5, h * 0.62, w * 0.7);
    }, { width: 128, height: 192, roughness: 0.35, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_mahogany;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_felt) matByName.mat_table_felt.color.set(p.felt);
        if (matByName.mat_rail_leather) matByName.mat_rail_leather.color.set(p.leather);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_table_dark) matByName.mat_table_dark.color.set(p.dark);
        if (matByName.mat_table_glow) {
            matByName.mat_table_glow.color.set(g);
            setDayEmissive(matByName.mat_table_glow, g, 0.18);
            setNightEmissive(matByName.mat_table_glow, g, 1.45);
        }
        if (matByName.decal_table_limits) {
            setNightEmissive(matByName.decal_table_limits, g, 0.85);
        }
    });

    const buildDShapePoints = (rx, rz, zArcC, zRear, arcSegs = 20) => {
        const pts = [];
        for (let i = 0; i <= arcSegs; i++) {
            const theta = Math.PI - (i / arcSegs) * Math.PI;
            const x = Math.cos(theta) * rx;
            const z = zArcC + Math.sin(theta) * rz;
            pts.push([x, -z]);
        }
        pts.push([rx, -zRear]);
        pts.push([-rx, -zRear]);
        return pts;
    };

    const topGroup = animGroup;
    const deckPts = buildDShapePoints(L.halfW, L.frontArcR, L.zArcCenter, L.zBack, 22);
    const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(deckPts, L.deckThick, 0.012 * S, { axis: 'y', bevelSegments: 2 }));
    const deckMesh = markNamedPart(makeMesh('blackjack_wood_deck', deckGeo, matWood));
    deckMesh.position.set(0, L.tableH - L.deckThick - 0.004 * S, 0);
    topGroup.add(deckMesh);

    const feltPts = buildDShapePoints(L.halfW - 0.075 * S, L.frontArcR - 0.075 * S, L.zArcCenter, L.zBack + 0.045 * S, 22);
    const feltGeo = makeBeveledExtrude(feltPts, L.feltThick, 0.004 * S, { axis: 'y', bevelSegments: 1 });
    const feltMesh = markNamedPart(makeMesh('blackjack_felt_surface', feltGeo, matFelt));
    feltMesh.position.set(0, L.tableH - L.feltThick, 0);
    topGroup.add(feltMesh);

    mountSurfaceDecal('blackjack_felt_layout_decal', feltMesh, feltDecalMat, [L.tableW * 0.78, (L.frontArcR + 0.24 * S) * 0.86], {
        face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.02 * S], parent: topGroup
    });

    const railPts = [];
    const railSegs = 24;
    const railRx = L.halfW - 0.032 * S;
    const railRz = L.frontArcR - 0.032 * S;
    const railY = L.tableH + 0.020 * S;
    railPts.push([-railRx, railY, L.zBack + 0.035 * S]);
    for (let i = 0; i <= railSegs; i++) {
        const theta = Math.PI - (i / railSegs) * Math.PI;
        railPts.push([Math.cos(theta) * railRx, railY, L.zArcCenter + Math.sin(theta) * railRz]);
    }
    railPts.push([railRx, railY, L.zBack + 0.035 * S]);
    const railGeo = makeTaperedTube(railPts, L.railRadius, 32, 12, { profile: 'round', aspect: 0.72, normalHint: [0, 1, 0], capEnds: true });
    const railMesh = markNamedPart(makeMesh('blackjack_padded_rail', railGeo, matLeather));
    topGroup.add(railMesh);

    const rearBumper = markNamedPart(makeMesh('dealer_rear_trim', bakeConvexEdgeHighlight(
        makeRoundedBox(L.tableW - 0.14 * S, 0.036 * S, 0.046 * S, 0.010 * S, 2, L.smoothness)
    ), matWood));
    rearBumper.position.set(0, L.tableH + 0.012 * S, L.zBack + 0.026 * S);
    topGroup.add(rearBumper);

    const ledPts = [];
    const ledRx = L.halfW - 0.015 * S;
    const ledRz = L.frontArcR - 0.015 * S;
    const ledY = L.tableH - L.deckThick - 0.008 * S;
    for (let i = 0; i <= 18; i++) {
        const theta = Math.PI - (i / 18) * Math.PI;
        ledPts.push([Math.cos(theta) * ledRx, ledY, L.zArcCenter + Math.sin(theta) * ledRz]);
    }
    const ledStrip = makeMesh('under_rail_led_strip', makeTaperedTube(ledPts, 0.008 * S, 24, 6, { capEnds: true }), matGlow, false);
    topGroup.add(ledStrip);

    const cupRimGeo = makeLatheProfile([
        [0, 0], [L.rCup * 0.88, 0], [L.rCup * 0.96, 0.026 * S],
        [L.rCup * 1.24, 0.028 * S], [L.rCup * 1.24, 0.035 * S], [L.rCup * 0.84, 0.035 * S], [0, 0.035 * S]
    ], 14);
    const cupWellGeo = makeLatheProfile([[0, 0], [L.rCup * 0.80, 0], [L.rCup * 0.80, 0.032 * S], [0, 0.032 * S]], 12);
    for (let i = 0; i < 5; i++) {
        const theta = (0.16 + i * 0.17) * Math.PI;
        const cx = Math.cos(theta) * railRx;
        const cz = L.zArcCenter + Math.sin(theta) * railRz;
        const rim = makeMesh(`cup_holder_brass_${i + 1}`, cupRimGeo, matBrass);
        rim.position.set(cx, railY + 0.014 * S, cz);
        const well = makeMesh(`cup_holder_well_${i + 1}`, cupWellGeo, matDark);
        well.position.set(cx, railY + 0.019 * S, cz);
        topGroup.add(rim, well);
    }
    cupRimGeo.dispose();
    cupWellGeo.dispose();

    const apronY = L.tableH - L.deckThick - L.apronH * 0.5 + 0.006 * S;
    const baseGroup = markNamedPart(makeMesh('table_apron_beam', makeRoundedBox(L.pedX * 2.0 + 0.20 * S, L.apronH, 0.42 * S, 0.014 * S, 2, L.smoothness), matWood));
    baseGroup.position.set(0, apronY, L.pedZ - 0.06 * S);
    topGroup.add(baseGroup);

    const dealerFascia = markNamedPart(makeMesh('dealer_rear_fascia', makeRecessedPanel(L.tableW * 0.72, L.apronH, 0.045 * S, 0.024 * S, 0.018 * S, 0.006 * S), matWood));
    dealerFascia.rotation.y = Math.PI;
    dealerFascia.position.set(0, apronY, L.zBack + 0.08 * S);
    topGroup.add(dealerFascia);

    const colTopY = apronY - L.apronH * 0.5 + 0.02 * S;
    const colH = colTopY - L.plinthH + 0.015 * S;
    const pedColGeo = makeLatheProfile([
        [0, 0], [L.rPedestal * 1.18, 0], [L.rPedestal * 1.12, colH * 0.10],
        [L.rPedestal * 0.86, colH * 0.24], [L.rPedestal * 0.74, colH * 0.55],
        [L.rPedestal * 0.94, colH * 0.85], [L.rPedestal * 1.14, colH], [0, colH]
    ], 14);
    const pedRingGeo = makeLatheProfile([
        [0, 0], [L.rPedestal * 1.24, 0], [L.rPedestal * 1.24, 0.026 * S], [0, 0.026 * S]
    ], 14);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pedX;
        const col = markNamedPart(makeMesh(`pedestal_column_${tag}`, pedColGeo, matWood));
        col.position.set(px, L.plinthH - 0.01 * S, L.pedZ);
        const ringBot = makeMesh(`pedestal_ring_bot_${tag}`, pedRingGeo, matBrass);
        ringBot.position.set(px, L.plinthH, L.pedZ);
        const ringTop = makeMesh(`pedestal_ring_top_${tag}`, pedRingGeo, matBrass);
        ringTop.position.set(px, colTopY - 0.032 * S, L.pedZ);
        const plinth = markNamedPart(makeMesh(`pedestal_plinth_${tag}`, bakeConvexEdgeHighlight(
            makeRoundedBox(0.30 * S, L.plinthH, 0.58 * S, 0.014 * S, 2, L.smoothness)
        ), matWood));
        plinth.position.set(px, L.plinthH * 0.5, L.pedZ);
        const footFront = makeMesh(`pedestal_shoe_f_${tag}`, makeRoundedBox(0.16 * S, 0.032 * S, 0.08 * S, 0.008 * S, 1, 2.5), matBrass);
        footFront.position.set(px, 0.016 * S, L.pedZ + 0.27 * S);
        const footBack = makeMesh(`pedestal_shoe_b_${tag}`, makeRoundedBox(0.16 * S, 0.032 * S, 0.08 * S, 0.008 * S, 1, 2.5), matBrass);
        footBack.position.set(px, 0.016 * S, L.pedZ - 0.27 * S);
        topGroup.add(col, ringBot, ringTop, plinth, footFront, footBack);
    }
    pedColGeo.dispose();
    pedRingGeo.dispose();

    const stretcher = markNamedPart(makeMesh('pedestal_stretcher_beam', bakeConvexEdgeHighlight(
        makeRoundedBox(L.pedX * 2.0, 0.075 * S, 0.11 * S, 0.014 * S, 2, L.smoothness)
    ), matWood));
    stretcher.position.set(0, 0.18 * S, L.pedZ);
    const stretcherCrest = makeMesh('stretcher_brass_crest', bakeConvexEdgeHighlight(
        makeRoundedBox(0.18 * S, 0.092 * S, 0.125 * S, 0.012 * S, 2, 2.5)
    ), matBrass);
    stretcherCrest.position.set(0, 0.18 * S, L.pedZ);
    topGroup.add(stretcher, stretcherCrest);

    const footRailPts = [];
    const footRx = L.halfW * 0.80;
    const footRz = L.frontArcR * 0.72;
    const footY = 0.15 * S;
    for (let i = 0; i <= 16; i++) {
        const theta = (0.14 + (i / 16) * 0.72) * Math.PI;
        footRailPts.push([Math.cos(theta) * footRx, footY, L.zArcCenter + Math.sin(theta) * footRz]);
    }
    const footRail = markNamedPart(makeMesh('player_brass_footrest', makeTaperedTube(footRailPts, 0.018 * S, 24, 10, { capEnds: true }), matBrass));
    topGroup.add(footRail);

    makeStrutBetween('footrest_strut_l', [L.pedX, footY, L.pedZ + 0.05 * S], [Math.cos(0.22 * Math.PI) * footRx, footY, L.zArcCenter + Math.sin(0.22 * Math.PI) * footRz], 0.014 * S, matBrass, { parent: topGroup, embed: 0.018 * S });
    makeStrutBetween('footrest_strut_r', [-L.pedX, footY, L.pedZ + 0.05 * S], [Math.cos(0.78 * Math.PI) * footRx, footY, L.zArcCenter + Math.sin(0.78 * Math.PI) * footRz], 0.014 * S, matBrass, { parent: topGroup, embed: 0.018 * S });
    makeStrutBetween('footrest_strut_c', [0, 0.18 * S, L.pedZ + 0.04 * S], [0, footY, L.zArcCenter + footRz], 0.014 * S, matBrass, { parent: topGroup, embed: 0.018 * S });

    const dropBox = markNamedPart(makeMesh('dealer_cash_dropbox', makeRecessedPanel(0.18 * S, 0.22 * S, 0.14 * S, 0.016 * S, 0.014 * S, 0.006 * S), matDark));
    dropBox.rotation.y = Math.PI;
    dropBox.position.set(L.pedX * 0.62, apronY - 0.12 * S, L.zBack + 0.14 * S);
    const dropSlot = makeMesh('dealer_dropbox_slot', makeRoundedBox(0.10 * S, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.5), matBrass);
    dropSlot.position.set(L.pedX * 0.62, L.tableH + 0.006 * S, L.zBack + 0.14 * S);
    topGroup.add(dropBox, dropSlot);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_reserve_pivot', topGroup, [0, apronY, L.zBack + 0.08 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_reserve_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('dealer_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh('dealer_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, -0.010 * S);
    const drawerPull = makeMesh('dealer_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, 0, -0.026 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    const trayBezel = markNamedPart(makeMesh('dealer_chip_tray', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, L.trayH * 0.72, 0.005 * S, { upAxis: '+y' }), matDark));
    trayBezel.position.set(0, L.tableH + L.trayH * 0.35, L.trayZ);
    const trayRim = makeMesh('dealer_chip_tray_rim', makeRoundedBox(L.trayW + 0.018 * S, 0.012 * S, L.trayD + 0.018 * S, 0.005 * S, 1, 2.5), matBrass);
    trayRim.position.set(0, L.tableH + 0.004 * S, L.trayZ);
    topGroup.add(trayBezel, trayRim);

    const chipRowMats = [matChipCream, matChipRed, matChipBlue, matChipGold, matChipRed, matChipCream];
    const rTrayChip = 0.019 * S;
    const trayTubeGeo = makeLatheProfile([[0, 0], [rTrayChip, 0], [rTrayChip, L.trayD * 0.74], [0, L.trayD * 0.74]], 10);
    for (let c = 0; c < 6; c++) {
        const cx = (-0.155 + c * 0.062) * S;
        const tube = makeMesh(`tray_chip_stack_${c + 1}`, trayTubeGeo, chipRowMats[c]);
        tube.rotation.x = Math.PI * 0.5;
        tube.position.set(cx, L.tableH + 0.020 * S, L.trayZ - L.trayD * 0.37);
        topGroup.add(tube);
    }
    trayTubeGeo.dispose();

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', topGroup, [0, L.tableH + L.trayH * 0.85, L.trayZ - L.trayD * 0.5], {
        role: 'hinge_lid', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (80 * Math.PI / 180), 0, 0] });
    const lidFrame = markNamedPart(makeMesh('chip_tray_lid_frame', makeRecessedPanel(L.trayW + 0.006 * S, 0.022 * S, L.trayD + 0.006 * S, 0.016 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' }), matBrass));
    lidFrame.position.set(0, 0.008 * S, L.trayD * 0.5);
    const lidGlass = makeMesh('chip_tray_lid_glass', makeRoundedBox(L.trayW - 0.028 * S, 0.008 * S, L.trayD - 0.028 * S, 0.003 * S, 1, 2.5), matGlass, false);
    lidGlass.position.set(0, 0.016 * S, L.trayD * 0.5);
    const lidHandle = makeMesh('chip_tray_lid_handle', makeRoundedBox(0.08 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
    lidHandle.position.set(0, 0.022 * S, L.trayD - 0.014 * S);
    lidOff.add(lidFrame, lidGlass, lidHandle);

    if (hasCasinoProps) {
        const shoeX = -L.halfW * 0.52;
        const shoeZ = L.zBack + 0.18 * S;
        const shoeBody = markNamedPart(makeMesh('dealer_card_shoe', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.105 * S, 0.24 * S, 0.010 * S, 2, 2.5)), matDark));
        shoeBody.position.set(shoeX, L.tableH + 0.050 * S, shoeZ);
        shoeBody.rotation.y = 0.42;
        const shoeCover = makeMesh('dealer_card_shoe_cover', makeRoundedBox(0.088 * S, 0.016 * S, 0.22 * S, 0.005 * S, 1, 2.5), matGlass, false);
        shoeCover.position.set(shoeX, L.tableH + 0.102 * S, shoeZ);
        shoeCover.rotation.y = 0.42;
        const shoeDeck = makeMesh('dealer_shoe_deck', makeRoundedBox(0.072 * S, 0.078 * S, 0.16 * S, 0.004 * S, 1, 2.5), matChipCream);
        shoeDeck.position.set(shoeX + 0.012 * S, L.tableH + 0.044 * S, shoeZ + 0.026 * S);
        shoeDeck.rotation.y = 0.42;
        topGroup.add(shoeBody, shoeCover, shoeDeck);

        const discX = L.halfW * 0.52;
        const discZ = L.zBack + 0.18 * S;
        const discTray = markNamedPart(makeMesh('dealer_discard_tray', makeRecessedPanel(0.095 * S, 0.088 * S, 0.11 * S, 0.010 * S, 0.072 * S, 0.004 * S, { upAxis: '+y' }), matGlass, false));
        discTray.position.set(discX, L.tableH + 0.042 * S, discZ);
        discTray.rotation.y = -0.35;
        const discCards = makeMesh('dealer_discard_stack', makeRoundedBox(0.068 * S, 0.042 * S, 0.084 * S, 0.003 * S, 1, 2.5), matChipRed);
        discCards.position.set(discX, L.tableH + 0.026 * S, discZ);
        discCards.rotation.y = -0.35;
        topGroup.add(discTray, discCards);

        const rBetChip = 0.022 * S;
        const betStacks = [
            { x: -L.halfW * 0.42, z: L.zArcCenter + L.frontArcR * 0.56, h: 0.036 * S, mat: matChipRed },
            { x: 0.0, z: L.zArcCenter + L.frontArcR * 0.68, h: 0.048 * S, mat: matChipGold },
            { x: 0.052 * S, z: L.zArcCenter + L.frontArcR * 0.65, h: 0.026 * S, mat: matChipBlue },
            { x: L.halfW * 0.42, z: L.zArcCenter + L.frontArcR * 0.56, h: 0.030 * S, mat: matChipCream }
        ];
        betStacks.forEach((st, idx) => {
            const cGeo = makeLatheProfile([[0, 0], [rBetChip, 0], [rBetChip, st.h], [0, st.h]], 12);
            const cMesh = makeMesh(`player_chip_stack_${idx + 1}`, cGeo, st.mat);
            cMesh.position.set(st.x, L.tableH, st.z);
            topGroup.add(cMesh);
            cGeo.dispose();
        });

        const cardGeo = makeRoundedBox(0.064 * S, 0.004 * S, 0.090 * S, 0.002 * S, 1, 2.5);
        const dealtCards = [
            { x: -0.028 * S, z: L.zArcCenter + L.frontArcR * 0.44, ry: -0.14, isAce: true },
            { x: 0.032 * S, z: L.zArcCenter + L.frontArcR * 0.46, ry: 0.18, isAce: false },
            { x: -0.04 * S, z: L.zBack + 0.34 * S, ry: 0.06, isAce: true },
            { x: 0.03 * S, z: L.zBack + 0.34 * S, ry: -0.08, isAce: false }
        ];
        dealtCards.forEach((cd, idx) => {
            const card = makeMesh(`dealt_card_${idx + 1}`, cardGeo, idx === 3 ? matChipRed : matChipCream);
            card.position.set(cd.x, L.tableH + 0.003 * S + idx * 0.0005 * S, cd.z);
            card.rotation.y = cd.ry;
            topGroup.add(card);
            if (cd.isAce) {
                mountSurfaceDecal(`decal_ace_${idx + 1}`, card, cardFaceMat, [0.056 * S, 0.082 * S], {
                    face: '+y', surfaceOffset: 0.0025 * S, parent: topGroup
                });
            }
        });
        cardGeo.dispose();

        const signX = L.halfW * 0.70;
        const signZ = L.zBack + 0.16 * S;
        const signBase = makeMesh('limit_sign_base', makeRoundedBox(0.08 * S, 0.016 * S, 0.06 * S, 0.006 * S, 1, 2.5), matBrass);
        signBase.position.set(signX, L.tableH + 0.008 * S, signZ);
        makeStrutBetween('limit_sign_post', [signX, L.tableH + 0.012 * S, signZ], [signX, L.tableH + 0.12 * S, signZ], 0.009 * S, matBrass, { parent: topGroup });
        const signFrame = markNamedPart(makeMesh('table_limit_sign', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.12 * S, 0.022 * S, 0.006 * S, 2, 2.5)), matBrass));
        signFrame.position.set(signX, L.tableH + 0.16 * S, signZ);
        signFrame.rotation.y = -0.32;
        topGroup.add(signBase, signFrame);
        mountSurfaceDecal('table_limit_decal', signFrame, limitDecalMat, [0.14 * S, 0.102 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: topGroup
        });
    }

    addSocket('tabletop_center', topGroup, [0, L.tableH, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, 0, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', lidOff, [0, 0.024 * S, L.trayD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', topGroup, [-L.halfW * 0.42, L.tableH, L.zArcCenter + L.frontArcR * 0.56], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', topGroup, [0, L.tableH, L.zArcCenter + L.frontArcR * 0.68], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_3', topGroup, [L.halfW * 0.42, L.tableH, L.zArcCenter + L.frontArcR * 0.56], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([deckMesh, railMesh], { name: 'col_table_top', type: 'box', parentNode: topGroup, layer: 'prop' });
    addAutoCollider([baseGroup, stretcher, footRail], { name: 'col_table_base', type: 'box', parentNode: topGroup, layer: 'prop' });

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