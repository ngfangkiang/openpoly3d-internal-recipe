// Asset: poker_felt_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism (sliding dealer chip drawer)
// Blueprint: Stadium mahogany racetrack, padded leather rail, recessed brass cup holders, baize felt decal, twin turned pedestals.

export const meta = {
    id: 'poker_felt_table',
    name: 'Poker Felt Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gaming_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['poker', 'table', 'felt', 'casino', 'lounge', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_emerald', options: ['classic_emerald', 'royal_crimson', 'midnight_sapphire'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.45, max: 2.15, step: 0.15 },
        hasTableProps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Club Table', values: { colorway: 'classic_emerald', accentColor: '', widthSpan: 1.80, hasTableProps: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Lounge Table', values: { colorway: 'royal_crimson', accentColor: '', widthSpan: 1.45, hasTableProps: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Tournament Open', values: { colorway: 'midnight_sapphire', accentColor: '', widthSpan: 2.15, hasTableProps: true, openAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours VIP Glow', values: { colorway: 'classic_emerald', accentColor: '#FF9E2C', widthSpan: 1.80, hasTableProps: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Crimson Felt', values: { colorway: 'royal_crimson', accentColor: '#00E5FF', widthSpan: 1.95, hasTableProps: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['casino_velvet_barstool', 'brass_dealer_lamp', 'mahogany_chip_cabinet', 'poker_chip_stack_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_emerald', 'royal_crimson', 'midnight_sapphire'], 'classic_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.45, 2.15, 1.80);
    const hasTableProps = options.hasTableProps !== undefined ? Boolean(options.hasTableProps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTableProps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_emerald: { felt: '#1E6B43', wood: '#6E3F22', leather: '#3B2316', trim: '#D4A24C', frame: '#2B3038', glow: '#FF9E2C', line: '#E8C97A' },
        royal_crimson: { felt: '#8C2332', wood: '#59311A', leather: '#2E1B18', trim: '#DFB15B', frame: '#262830', glow: '#FFB84D', line: '#F2D68A' },
        midnight_sapphire: { felt: '#1E467A', wood: '#4C3629', leather: '#1E2430', trim: '#C2CDD8', frame: '#22262E', glow: '#00E5FF', line: '#D4E6F8' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableD: 1.06 * S,
        tableH: 0.76 * S,
        deckThick: 0.056 * S,
        feltThick: 0.016 * S,
        feltTopY: (0.76 + 0.008) * S,
        rRail: 0.044 * S,
        apronH: 0.13 * S,
        pedX: Math.max(0.32, widthSpan * 0.25) * S,
        pedBaseH: 0.068 * S,
        stretcherY: 0.165 * S,
        drawerW: 0.46 * S,
        drawerH: 0.095 * S,
        drawerD: 0.34 * S,
        drawerStroke: 0.24 * S,
        rCup: 0.042 * S,
        rChip: 0.021 * S,
        rPuck: 0.036 * S
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matFelt = makeMat('mat_poker_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_poker_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03
    });
    const matLeather = makeMat('mat_poker_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.56, metalness: 0.04, microKind: 'leather'
    });
    const matTrim = makeMat('mat_poker_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFrame = makeMat('mat_poker_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.38, hdrMetalness: 0.68
    });
    const matChipRed = makeMat('mat_chip_red', 'primary_surface', { color: '#C93B4B', roughness: 0.36, metalness: 0.04 });
    const matChipBlue = makeMat('mat_chip_blue', 'secondary_trim', { color: '#2F6FD6', roughness: 0.36, metalness: 0.04 });
    const matChipCream = makeMat('mat_chip_cream', 'secondary_trim', { color: '#FFF6E5', roughness: 0.38, metalness: 0.02 });
    const matCard = makeMat('mat_card_stock', 'decal_ui', { color: '#FFF9EE', roughness: 0.32, metalness: 0.02 });
    const matGlow = makeMat('mat_poker_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const feltDecalMat = makeCanvasDecal('decal_poker_felt_lines', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 28;
        const r = (h - pad * 2) * 0.5;
        ctx.strokeStyle = pal.line;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, r);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255,246,229,0.42)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(pad + 12, pad + 12, w - (pad + 12) * 2, h - (pad + 12) * 2, Math.max(8, r - 12));
        ctx.stroke();

        const slotW = 36, slotH = 52, gap = 10;
        const startX = w * 0.5 - (slotW * 5 + gap * 4) * 0.5;
        const startY = h * 0.5 - slotH * 0.5;
        ctx.strokeStyle = pal.line;
        ctx.lineWidth = 2.5;
        for (let i = 0; i < 5; i++) {
            ctx.strokeRect(startX + i * (slotW + gap), startY, slotW, slotH);
        }

        ctx.fillStyle = pal.line;
        ctx.font = 'bold 20px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROYAL CLUB HOLDEM', w * 0.5, pad + 30, w - pad * 4);
        ctx.fillText('ROYAL CLUB HOLDEM', w * 0.5, h - pad - 30, w - pad * 4);

        ctx.font = 'bold 22px serif';
        ctx.fillText('\u2660  \u2665', pad + 56, h * 0.5, 80);
        ctx.fillText('\u2666  \u2663', w - pad - 56, h * 0.5, 80);
    }, { width: 512, height: 256, roughness: 0.86, metalness: 0.02, transparent: true });

    const plaqueDecalMat = makeCanvasDecal('decal_club_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B1D12';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#DFB15B';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5DF9E';
        ctx.font = 'bold 34px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TABLE NO. 07', w * 0.5, h * 0.42, w - 48);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('EST. 1928  \u2022  VIP LOUNGE', w * 0.5, h * 0.72, w - 48);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_poker_felt) matByName.mat_poker_felt.color.set(p.felt);
        if (matByName.mat_poker_wood) matByName.mat_poker_wood.color.set(p.wood);
        if (matByName.mat_poker_leather) matByName.mat_poker_leather.color.set(p.leather);
        if (matByName.mat_poker_brass) matByName.mat_poker_brass.color.set(p.trim);
        if (matByName.mat_poker_frame) matByName.mat_poker_frame.color.set(p.frame);
        if (matByName.mat_poker_glow) {
            matByName.mat_poker_glow.color.set(g);
            setDayEmissive(matByName.mat_poker_glow, g, 0.18);
            setNightEmissive(matByName.mat_poker_glow, g, 1.45);
        }
    });

    const makeStadium2D = (w, d, arcSegs) => {
        const pts = [];
        const r = d * 0.5;
        const halfFlat = Math.max(0.01, (w - d) * 0.5);
        for (let i = 0; i <= arcSegs; i++) {
            const a = -Math.PI * 0.5 + (Math.PI * i) / arcSegs;
            pts.push([halfFlat + Math.cos(a) * r, Math.sin(a) * r]);
        }
        for (let i = 0; i <= arcSegs; i++) {
            const a = Math.PI * 0.5 + (Math.PI * i) / arcSegs;
            pts.push([-halfFlat + Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const makeStadiumLoop3D = (w, d, y, arcSegs) => {
        const pts2 = makeStadium2D(w, d, arcSegs);
        return pts2.map(([x, z]) => [x, y, z]);
    };

    const segArc = lodSeg(14, 8);
    const deckW = L.tableW - 0.06 * S;
    const deckD = L.tableD - 0.06 * S;
    const deckGeo = makeBeveledExtrude(makeStadium2D(deckW, deckD, segArc), L.deckThick, 0.010 * S, {
        axis: 'y', bevelSegments: 2, smoothBevel: true
    });
    const deckMesh = markNamedPart(makeMesh('poker_racetrack_deck', deckGeo, matWood));
    deckMesh.position.set(0, L.tableH - L.deckThick * 0.5, 0);
    animGroup.add(deckMesh);

    const feltW = L.tableW - 0.36 * S;
    const feltD = L.tableD - 0.36 * S;
    const feltGeo = makeBeveledExtrude(makeStadium2D(feltW, feltD, segArc), L.feltThick, 0.004 * S, {
        axis: 'y', bevelSegments: 2, smoothBevel: true
    });
    const feltMesh = markNamedPart(makeMesh('poker_felt_playfield', feltGeo, matFelt));
    feltMesh.position.set(0, L.feltTopY - L.feltThick * 0.5, 0);
    animGroup.add(feltMesh);

    mountSurfaceDecal('poker_felt_betting_lines', feltMesh, feltDecalMat, [feltW * 0.86, feltD * 0.82], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const railLoop = makeStadiumLoop3D(L.tableW - L.rRail * 1.15, L.tableD - L.rRail * 1.15, L.tableH + L.rRail * 0.52, segArc);
    const railMesh = markNamedPart(makeMesh('poker_padded_rail', makeTaperedTube(railLoop, L.rRail, {
        closed: true, tubularSeg: lodSeg(48, 28), radialSeg: lodSeg(10, 6), profile: 'round', aspect: 0.82, normalHint: [0, 1, 0]
    }), matLeather));
    animGroup.add(railMesh);

    const inlayLoop = makeStadiumLoop3D(feltW + 0.014 * S, feltD + 0.014 * S, L.feltTopY + 0.002 * S, segArc);
    const inlayMesh = makeMesh('poker_brass_inlay_ring', makeTaperedTube(inlayLoop, 0.009 * S, {
        closed: true, tubularSeg: lodSeg(44, 24), radialSeg: lodSeg(8, 6), profile: 'round', normalHint: [0, 1, 0]
    }), matTrim);
    animGroup.add(inlayMesh);

    const ledLoop = makeStadiumLoop3D(L.tableW - L.rRail * 2.15, L.tableD - L.rRail * 2.15, L.tableH + 0.012 * S, segArc);
    const ledMesh = markNamedPart(makeMesh('poker_rail_led_strip', makeTaperedTube(ledLoop, 0.0055 * S, {
        closed: true, tubularSeg: lodSeg(40, 20), radialSeg: 6, profile: 'round', normalHint: [0, 1, 0]
    }), matGlow, false));
    animGroup.add(ledMesh);

    const cupRimGeo = makeLatheProfile([
        [0, 0], [L.rCup * 0.86, 0], [L.rCup * 0.90, 0.044 * S],
        [L.rCup * 1.12, 0.048 * S], [L.rCup * 1.12, 0.056 * S],
        [L.rCup * 0.82, 0.056 * S], [L.rCup * 0.78, 0.010 * S], [0, 0.010 * S]
    ], lodSeg(12, 8));
    const cupWellGeo = makeLatheProfile([
        [0, 0.008 * S], [L.rCup * 0.76, 0.008 * S], [L.rCup * 0.76, 0.018 * S], [0, 0.018 * S]
    ], lodSeg(10, 6));
    const cupTrackW = L.tableW - 0.22 * S;
    const cupTrackD = L.tableD - 0.22 * S;
    const cupAngles = [0.22, 0.78, Math.PI - 0.78, Math.PI - 0.22, Math.PI + 0.22, Math.PI + 0.78, Math.PI * 2 - 0.78, Math.PI * 2 - 0.22];
    const halfCupFlat = Math.max(0.05 * S, (cupTrackW - cupTrackD) * 0.5);
    const rCupEnd = cupTrackD * 0.5;
    cupAngles.forEach((ang, idx) => {
        const cx = Math.cos(ang) * (halfCupFlat * 0.78 + rCupEnd * 0.92);
        const cz = Math.sin(ang) * rCupEnd;
        const cup = makeMesh(`poker_cup_holder_${idx + 1}`, cupRimGeo, matTrim);
        cup.position.set(cx, L.tableH - 0.046 * S, cz);
        const well = makeMesh(`poker_cup_liner_${idx + 1}`, cupWellGeo, matFrame);
        well.position.set(cx, L.tableH - 0.046 * S, cz);
        animGroup.add(cup, well);
    });
    cupRimGeo.dispose();
    cupWellGeo.dispose();

    const apronW = L.tableW - 0.24 * S;
    const apronD = L.tableD - 0.24 * S;
    const apronY = L.tableH - L.deckThick - L.apronH * 0.5 + 0.012 * S;
    const apronGeo = makeBeveledExtrude(makeStadium2D(apronW, apronD, segArc), L.apronH, 0.008 * S, {
        axis: 'y', bevelSegments: 2, smoothBevel: true
    });
    const apronMesh = markNamedPart(makeMesh('poker_apron_skirt', apronGeo, matWood));
    apronMesh.position.set(0, apronY, 0);
    animGroup.add(apronMesh);

    const rearPanelW = Math.min(apronW * 0.46, 0.72 * S);
    const rearPanel = markNamedPart(makeMesh('poker_rear_wainscot_panel', makeRecessedPanel(
        rearPanelW, L.apronH * 0.82, 0.032 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }
    ), matWood));
    rearPanel.position.set(0, apronY, -apronD * 0.5 - 0.004 * S);
    animGroup.add(rearPanel);

    const plaqueFrame = makeMesh('poker_rear_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.068 * S, 0.014 * S, 0.004 * S, 1, smooth)), matTrim);
    mountOnBounds(plaqueFrame, rearPanel, '-z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('poker_rear_plaque_decal', plaqueFrame, plaqueDecalMat, [0.21 * S, 0.056 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const colTopY = apronY - L.apronH * 0.25;
    const colH = colTopY - L.pedBaseH + 0.024 * S;
    const pedColGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.03 * S], [0.088 * S, 0.065 * S],
        [0.064 * S, colH * 0.28], [0.092 * S, colH * 0.52], [0.062 * S, colH * 0.78],
        [0.098 * S, colH * 0.94], [0.118 * S, colH], [0, colH]
    ], lodSeg(14, 10));
    const pedRingGeo = makeLatheProfile([
        [0, 0], [0.098 * S, 0], [0.104 * S, 0.016 * S], [0.098 * S, 0.032 * S], [0, 0.032 * S]
    ], lodSeg(14, 10));
    const footPadGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.042 * S, 0.024 * S], [0.032 * S, 0.036 * S], [0, 0.036 * S]
    ], lodSeg(10, 6));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pedX;

        const col = markNamedPart(makeMesh(`poker_pedestal_${tag}`, pedColGeo, matWood));
        col.position.set(px, L.pedBaseH - 0.012 * S, 0);
        const colRing = makeMesh(`poker_pedestal_collar_${tag}`, pedRingGeo, matTrim);
        colRing.position.set(px, L.pedBaseH + colH * 0.49, 0);

        const baseZ = makeMesh(`poker_foot_beam_z_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.pedBaseH, L.tableD * 0.66, 0.016 * S, 2, smooth)), matWood);
        baseZ.position.set(px, L.pedBaseH * 0.5 + 0.018 * S, 0);
        const baseX = makeMesh(`poker_foot_beam_x_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, L.pedBaseH * 0.88, 0.13 * S, 0.014 * S, 2, smooth)), matWood);
        baseX.position.set(px, L.pedBaseH * 0.44 + 0.018 * S, 0);
        animGroup.add(col, colRing, baseZ, baseX);

        const footOffsets = [
            [0, L.tableD * 0.30], [0, -L.tableD * 0.30],
            [0.18 * S, 0], [-0.18 * S, 0]
        ];
        footOffsets.forEach(([fx, fz], fIdx) => {
            const pad = makeMesh(`poker_foot_ferrule_${tag}_${fIdx + 1}`, footPadGeo, matTrim);
            pad.position.set(px + fx, 0, fz);
            animGroup.add(pad);
        });

        for (const zDir of [-1, 1]) {
            makeStrutBetween(`poker_knee_brace_${tag}_${zDir > 0 ? 'f' : 'b'}`,
                [px, L.pedBaseH + colH * 0.58, zDir * 0.06 * S],
                [px, apronY - L.apronH * 0.22, zDir * (apronD * 0.34)],
                [0.018 * S, 0.015 * S], matFrame, { parent: animGroup, embed: 0.02 * S });
        }
    }
    pedColGeo.dispose();
    pedRingGeo.dispose();
    footPadGeo.dispose();

    const stretcherBar = markNamedPart(makeMesh('poker_center_stretcher', bakeConvexEdgeHighlight(
        makeRoundedBox(L.pedX * 2.04, 0.068 * S, 0.092 * S, 0.014 * S, 2, smooth)
    ), matWood));
    stretcherBar.position.set(0, L.stretcherY, 0);
    animGroup.add(stretcherBar);

    for (const zSgn of [-1, 1]) {
        const railZ = zSgn * 0.14 * S;
        makeStrutBetween(`poker_brass_footrail_${zSgn > 0 ? 'f' : 'b'}`,
            [-L.pedX, L.stretcherY + 0.015 * S, railZ],
            [L.pedX, L.stretcherY + 0.015 * S, railZ],
            0.016 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
        for (const xSgn of [-1, 1]) {
            makeStrutBetween(`poker_footrail_bracket_${xSgn > 0 ? 'l' : 'r'}_${zSgn > 0 ? 'f' : 'b'}`,
                [xSgn * (L.pedX - 0.06 * S), L.stretcherY + 0.015 * S, 0],
                [xSgn * (L.pedX - 0.06 * S), L.stretcherY + 0.015 * S, railZ],
                0.012 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
        }
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_chips_pivot', animGroup, [0, apronY - 0.008 * S, apronD * 0.5 - 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_chips_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('poker_drawer_box', makeRecessedPanel(
        L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }
    ), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('poker_drawer_front', bakeConvexEdgeHighlight(
        makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.014 * S, 0.026 * S, 0.007 * S, 2, smooth)
    ), matWood);
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerPull = makeMesh('poker_drawer_pull', bakeConvexEdgeHighlight(
        makeRoundedBox(0.115 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, smooth)
    ), matTrim);
    drawerPull.position.set(0, 0, 0.028 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    const rollGeo = makeLatheProfile([[0, 0], [L.rChip * 0.92, 0], [L.rChip * 0.92, L.drawerD * 0.68], [0, L.drawerD * 0.68]], lodSeg(10, 6));
    const rollMats = [matChipRed, matChipBlue, matChipCream, matChipRed, matChipBlue];
    for (let i = 0; i < 5; i++) {
        const rx = -L.drawerW * 0.34 + i * (L.drawerW * 0.17);
        const roll = makeMesh(`poker_drawer_chip_roll_${i + 1}`, rollGeo, rollMats[i]);
        roll.rotation.x = Math.PI * 0.5;
        roll.position.set(rx, -0.004 * S, -L.drawerD * 0.84);
        drawerOff.add(roll);
        if (i < 4) {
            const div = makeMesh(`poker_drawer_divider_${i + 1}`, makeRoundedBox(0.008 * S, L.drawerH * 0.58, L.drawerD * 0.82, 0.002 * S, 1, 2.5), matFrame);
            div.position.set(rx + L.drawerW * 0.085, -0.006 * S, -L.drawerD * 0.5);
            drawerOff.add(div);
        }
    }
    rollGeo.dispose();

    if (hasTableProps) {
        const chipStackGeo = makeLatheProfile([
            [0, 0], [L.rChip, 0], [L.rChip, 0.008 * S], [L.rChip * 0.95, 0.010 * S],
            [L.rChip, 0.012 * S], [L.rChip, 0.020 * S], [L.rChip * 0.95, 0.022 * S],
            [L.rChip, 0.024 * S], [L.rChip, 0.032 * S], [0, 0.032 * S]
        ], lodSeg(12, 8));
        const chipClusters = [
            { x: -feltW * 0.28, z: feltD * 0.22, mat: matChipRed, hScale: 1.35 },
            { x: -feltW * 0.24, z: feltD * 0.26, mat: matChipBlue, hScale: 0.95 },
            { x: feltW * 0.26, z: -feltD * 0.20, mat: matChipCream, hScale: 1.20 },
            { x: feltW * 0.30, z: -feltD * 0.15, mat: matChipRed, hScale: 0.85 },
            { x: -feltW * 0.04, z: -feltD * 0.24, mat: matChipBlue, hScale: 1.15 },
            { x: feltW * 0.05, z: feltD * 0.19, mat: matChipCream, hScale: 0.90 }
        ];
        chipClusters.forEach((c, idx) => {
            const st = makeMesh(`poker_chip_stack_${idx + 1}`, chipStackGeo, c.mat);
            st.position.set(c.x, L.feltTopY - 0.001 * S, c.z);
            st.scale.set(1, c.hScale, 1);
            st.rotation.y = (rand() - 0.5) * 0.6;
            animGroup.add(st);
        });
        chipStackGeo.dispose();

        const puckGeo = makeLatheProfile([
            [0, 0], [L.rPuck, 0], [L.rPuck, 0.011 * S], [L.rPuck * 0.88, 0.014 * S], [0, 0.014 * S]
        ], lodSeg(14, 8));
        const dealerPuck = markNamedPart(makeMesh('poker_dealer_button', puckGeo, matChipCream));
        dealerPuck.position.set(feltW * 0.14, L.feltTopY - 0.001 * S, feltD * 0.22);
        animGroup.add(dealerPuck);
        puckGeo.dispose();

        const cardGeo = makeRoundedBox(0.062 * S, 0.004 * S, 0.088 * S, 0.0015 * S, 1, 2.5);
        for (let i = 0; i < 5; i++) {
            const card = makeMesh(`poker_community_card_${i + 1}`, cardGeo, matCard);
            card.position.set((-2 + i) * 0.082 * S, L.feltTopY + 0.002 * S, (rand() - 0.5) * 0.008 * S);
            card.rotation.y = (rand() - 0.5) * 0.10;
            animGroup.add(card);
        }
        const holePairs = [
            [-feltW * 0.19, feltD * 0.23, 0.16],
            [feltW * 0.18, -feltD * 0.21, -0.22]
        ];
        holePairs.forEach(([hx, hz, yaw], pIdx) => {
            for (let k = 0; k < 2; k++) {
                const hc = makeMesh(`poker_hole_card_${pIdx + 1}_${k + 1}`, cardGeo, matCard);
                hc.position.set(hx + k * 0.036 * S, L.feltTopY + (0.002 + k * 0.003) * S, hz + k * 0.012 * S);
                hc.rotation.y = yaw + k * 0.22;
                animGroup.add(hc);
            }
        });
        cardGeo.dispose();

        const shoeX = -feltW * 0.34, shoeZ = feltD * 0.06;
        const shoeBody = markNamedPart(makeMesh('poker_dealer_card_shoe', bakeConvexEdgeHighlight(
            makeRoundedBox(0.092 * S, 0.072 * S, 0.21 * S, 0.008 * S, 2, smooth)
        ), matWood));
        shoeBody.position.set(shoeX, L.feltTopY + 0.034 * S, shoeZ);
        shoeBody.rotation.y = 0.42;
        const shoeLip = makeMesh('poker_shoe_brass_lip', makeRoundedBox(0.098 * S, 0.018 * S, 0.036 * S, 0.004 * S, 1, smooth), matTrim);
        shoeLip.position.set(shoeX + 0.038 * S, L.feltTopY + 0.018 * S, shoeZ + 0.082 * S);
        shoeLip.rotation.y = 0.42;
        animGroup.add(shoeBody, shoeLip);
    }

    addSocket('tabletop_center', animGroup, [0, L.feltTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [0, L.feltTopY, -feltD * 0.25], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('seat_point', animGroup, [0, 0.45 * S, L.tableD * 0.5 + 0.32 * S], [0, Math.PI, 0], { accepts: ['character_rider', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_poker_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_poker_drawer', type: 'box', parentNode: drawerOff, layer: 'mechanism' });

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