// Asset: casino_poker_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Ergonomic stadium poker table with padded leather bolster rail, wooden racetrack,
// baize felt graphics, brass cup holders, dealer chip tray, and prismatic bank drawer.

export const meta = {
    id: 'casino_poker_table',
    name: 'Casino Poker Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gaming_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['poker', 'casino', 'table', 'furniture', 'lounge', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_walnut', options: ['emerald_walnut', 'crimson_mahogany', 'royal_velvet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableLength: { type: 'number', group: 'proportion', default: 2.10, min: 1.70, max: 2.40, step: 0.10 },
        hasTableProps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Walnut Club', values: { colorway: 'emerald_walnut', accentColor: '', tableLength: 2.10, hasTableProps: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Parlor Table', values: { colorway: 'crimson_mahogany', accentColor: '', tableLength: 1.70, hasTableProps: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand High-Roller', values: { colorway: 'royal_velvet', accentColor: '', tableLength: 2.40, hasTableProps: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Lounge', values: { colorway: 'emerald_walnut', accentColor: '#FF9E2C', tableLength: 2.20, hasTableProps: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Tournament Deck', values: { colorway: 'crimson_mahogany', accentColor: '#00E5FF', tableLength: 2.00, hasTableProps: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['casino_poker_chair', 'roulette_wheel_table', 'velvet_lounge_stool', 'vintage_drinks_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_walnut', 'crimson_mahogany', 'royal_velvet'], 'emerald_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableLength = clamp(options.tableLength, 1.70, 2.40, 2.10);
    const hasTableProps = options.hasTableProps !== undefined ? Boolean(options.hasTableProps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tableLength, hasTableProps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_walnut: { wood: '#6E4526', woodDark: '#4B2E19', felt: '#1F6A46', feltLine: '#E6C275', rail: '#2A2220', brass: '#D4A24C', iron: '#30363F', glow: '#FF9E2C' },
        crimson_mahogany: { wood: '#6B2D24', woodDark: '#471C17', felt: '#8C2332', feltLine: '#F0CFA0', rail: '#241E21', brass: '#D9AE5F', iron: '#2B2E36', glow: '#FF7043' },
        royal_velvet: { wood: '#3A3E4A', woodDark: '#262932', felt: '#234C8A', feltLine: '#D8E3F2', rail: '#1E222B', brass: '#C8D2DC', iron: '#232830', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tableW = tableLength * S;
    const tableD = clamp(tableLength * 0.54, 0.96, 1.18, 1.12) * S;
    const tableH = 0.76 * S;
    const deckThick = 0.042 * S;
    const apronH = 0.115 * S;
    const apronBotY = tableH - deckThick - apronH;
    const feltThick = 0.012 * S;
    const feltTopY = tableH + 0.008 * S;
    const straightHalfX = Math.max(0.28 * S, (tableW - tableD) * 0.5);
    const pedX = Math.max(0.32 * S, straightHalfX * 0.88);
    const apronD = tableD - 0.18 * S;

    const L = strictLayout({
        S, tableW, tableD, tableH, deckThick, apronH, apronBotY,
        feltThick, feltTopY, straightHalfX, pedX, apronD,
        rRail: 0.056 * S,
        rCup: 0.043 * S,
        rChip: 0.021 * S,
        rButton: 0.028 * S,
        drawerW: 0.42 * S,
        drawerH: 0.092 * S,
        drawerD: 0.34 * S,
        drawerStroke: 0.24 * S,
        smooth: roleProfile.smoothness || 2.4
    });

    const makeStadium2D = (lenX, widZ, arcSegs) => {
        const r = widZ * 0.5;
        const halfFlat = Math.max(0.02 * S, lenX * 0.5 - r);
        const pts = [];
        for (let i = 0; i <= arcSegs; i++) {
            const a = -Math.PI * 0.5 + (i / arcSegs) * Math.PI;
            pts.push([halfFlat + Math.cos(a) * r, Math.sin(a) * r]);
        }
        for (let i = 0; i <= arcSegs; i++) {
            const a = Math.PI * 0.5 + (i / arcSegs) * Math.PI;
            pts.push([-halfFlat + Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const makeStadiumLoop3D = (lenX, widZ, yPos, arcSegs) => {
        const pts2 = makeStadium2D(lenX, widZ, arcSegs);
        return pts2.map(([x, z]) => [x, yPos, z]);
    };

    const matWood = makeMat('mat_poker_wood', 'wood_natural', { color: pal.wood, roughness: 0.56, metalness: 0.03 });
    const matWoodDark = makeMat('mat_poker_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.64, metalness: 0.03 });
    const matFelt = makeMat('mat_poker_felt', 'cloth_accent', { color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matRail = makeMat('mat_poker_rail', 'secondary_trim', { color: pal.rail, roughness: 0.64, metalness: 0.02, microKind: 'leather' });
    const matBrass = makeMat('mat_poker_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_poker_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
    const matChipRed = makeMat('mat_chip_red', 'primary_surface', { color: '#C93B4B', roughness: 0.30, metalness: 0.05 });
    const matChipBlue = makeMat('mat_chip_blue', 'primary_surface', { color: '#2F6FD6', roughness: 0.30, metalness: 0.05 });
    const matChipGold = makeMat('mat_chip_gold', 'primary_surface', { color: '#E2B44F', roughness: 0.28, metalness: 0.10 });
    const matChipBlack = makeMat('mat_chip_black', 'primary_surface', { color: '#272C34', roughness: 0.32, metalness: 0.06 });
    const matCream = makeMat('mat_poker_cream', 'primary_surface', { color: '#F5EFE2', roughness: 0.36, metalness: 0.02 });
    const matAcrylic = makeMat('mat_shoe_glass', 'glass_clear', { color: '#CFE8F5', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.46, depthWrite: false });
    const matLed = makeMat('mat_poker_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const feltDecalMat = makeCanvasDecal('mat_felt_graphics', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 26;
        const r = (h - pad * 2) * 0.5;
        ctx.strokeStyle = pal.feltLine;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(pad + r, pad);
        ctx.lineTo(w - pad - r, pad);
        ctx.arc(w - pad - r, h * 0.5, r, -Math.PI * 0.5, Math.PI * 0.5);
        ctx.lineTo(pad + r, h - pad);
        ctx.arc(pad + r, h * 0.5, r, Math.PI * 0.5, -Math.PI * 0.5);
        ctx.closePath();
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255,244,210,0.45)';
        ctx.lineWidth = 2;
        const inPad = 40;
        const rIn = (h - inPad * 2) * 0.5;
        ctx.beginPath();
        ctx.moveTo(inPad + rIn, inPad);
        ctx.lineTo(w - inPad - rIn, inPad);
        ctx.arc(w - inPad - rIn, h * 0.5, rIn, -Math.PI * 0.5, Math.PI * 0.5);
        ctx.lineTo(inPad + rIn, h - inPad);
        ctx.arc(inPad + rIn, h * 0.5, rIn, Math.PI * 0.5, -Math.PI * 0.5);
        ctx.closePath();
        ctx.stroke();

        const boxW = 34, boxH = 48, gap = 10;
        const startX = w * 0.5 - (boxW * 5 + gap * 4) * 0.5;
        const boxY = h * 0.5 - boxH * 0.5;
        ctx.strokeStyle = pal.feltLine;
        ctx.lineWidth = 2.5;
        for (let i = 0; i < 5; i++) {
            ctx.strokeRect(startX + i * (boxW + gap), boxY, boxW, boxH);
        }

        ctx.fillStyle = pal.feltLine;
        ctx.font = 'bold 18px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROYAL CLUB HOLD\u2019EM', w * 0.5, boxY - 22, w * 0.55);
        ctx.font = 'bold 13px Georgia, serif';
        ctx.fillText('\u2660  \u2665  \u2666  \u2663', w * 0.5, boxY + boxH + 22, w * 0.40);
    }, { width: 512, height: 256, roughness: 0.86, metalness: 0.0, alphaTest: 0.15 });

    const dealerBtnMat = makeCanvasDecal('mat_dealer_btn_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F6F0E2';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2A2220';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#1E1A18';
        ctx.font = 'bold 92px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('D', w * 0.5, h * 0.53, w * 0.65);
    }, { width: 192, height: 192, clipCircle: true, roughness: 0.30, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_poker_wood) matByName.mat_poker_wood.color.set(p.wood);
        if (matByName.mat_poker_wood_dark) matByName.mat_poker_wood_dark.color.set(p.woodDark);
        if (matByName.mat_poker_felt) matByName.mat_poker_felt.color.set(p.felt);
        if (matByName.mat_poker_rail) matByName.mat_poker_rail.color.set(p.rail);
        if (matByName.mat_poker_brass) matByName.mat_poker_brass.color.set(p.brass);
        if (matByName.mat_poker_iron) matByName.mat_poker_iron.color.set(p.iron);
        if (matByName.mat_poker_led) {
            matByName.mat_poker_led.color.set(g);
            setDayEmissive(matByName.mat_poker_led, g, 0.18);
            setNightEmissive(matByName.mat_poker_led, g, 1.45);
        }
    });

    const arcSegs = lodSeg(10, 6);

    // 1. Primary Tabletop Assembly: Under-Apron, Racetrack Deck, Felt Playing Surface & Padded Bolster Rail
    const apronPts = makeStadium2D(L.tableW - 0.18 * S, L.apronD, arcSegs);
    const apronMesh = markNamedPart(makeMesh('table_apron_body', makeBeveledExtrude(apronPts, L.apronH + 0.012 * S, 0.008 * S, { axis: 'y', bevelSegments: 2 }), matWoodDark));
    apronMesh.position.set(0, L.apronBotY + (L.apronH + 0.012 * S) * 0.5, 0);
    animGroup.add(apronMesh);

    const deckPts = makeStadium2D(L.tableW - 0.04 * S, L.tableD - 0.04 * S, arcSegs);
    const deckMesh = markNamedPart(makeMesh('table_racetrack_deck', bakeConvexEdgeHighlight(makeBeveledExtrude(deckPts, L.deckThick, 0.009 * S, { axis: 'y', bevelSegments: 2 })), matWood));
    deckMesh.position.set(0, L.tableH - L.deckThick * 0.5, 0);
    animGroup.add(deckMesh);

    const feltW = L.tableW - 0.34 * S;
    const feltD = L.tableD - 0.34 * S;
    const feltPts = makeStadium2D(feltW, feltD, arcSegs);
    const feltMesh = markNamedPart(makeMesh('table_baize_felt', makeBeveledExtrude(feltPts, L.feltThick, 0.004 * S, { axis: 'y', bevelSegments: 1 }), matFelt));
    feltMesh.position.set(0, L.feltTopY - L.feltThick * 0.5, 0);
    animGroup.add(feltMesh);

    mountSurfaceDecal('felt_betting_decal', feltMesh, feltDecalMat, [feltW * 0.84, feltD * 0.78], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: false
    });

    const brassInlayLoop = makeStadiumLoop3D(feltW + 0.016 * S, feltD + 0.016 * S, L.feltTopY - 0.001 * S, arcSegs);
    const brassInlay = makeMesh('table_felt_brass_trim', makeTaperedTube(brassInlayLoop, 0.007 * S, lodSeg(36, 20), lodSeg(8, 6), { closed: true, normalHint: [0, 1, 0], aspect: 0.65 }), matBrass);
    animGroup.add(brassInlay);

    const railLoop = makeStadiumLoop3D(L.tableW - 0.055 * S, L.tableD - 0.055 * S, L.tableH + 0.028 * S, arcSegs);
    const railMesh = markNamedPart(makeMesh('table_padded_rail', makeTaperedTube(railLoop, L.rRail, lodSeg(42, 24), lodSeg(12, 8), { closed: true, normalHint: [0, 1, 0], aspect: 0.74 }), matRail));
    animGroup.add(railMesh);

    const ledLoop = makeStadiumLoop3D(L.tableW - 0.145 * S, L.tableD - 0.145 * S, L.tableH - L.deckThick - 0.006 * S, arcSegs);
    const ledStrip = makeMesh('table_under_rail_led', makeTaperedTube(ledLoop, 0.0075 * S, lodSeg(36, 20), 6, { closed: true, normalHint: [0, 1, 0] }), matLed, false);
    animGroup.add(ledStrip);

    // 2. Rear & Side Apron Wainscoting Detail (ensures rich Back 3/4 view)
    const rearPanelW = Math.min(L.straightHalfX * 1.65, 0.92 * S);
    const rearPanel = markNamedPart(makeMesh('table_rear_wainscoting', makeRecessedPanel(rearPanelW, L.apronH * 0.72, 0.022 * S, 0.018 * S, 0.012 * S, 0.004 * S), matWood));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.apronBotY + L.apronH * 0.5, -L.apronD * 0.5 - 0.006 * S);
    animGroup.add(rearPanel);

    const rearPlaque = makeMesh('table_rear_brass_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.5)), matBrass);
    rearPlaque.position.set(0, L.apronBotY + L.apronH * 0.5, -L.apronD * 0.5 - 0.016 * S);
    animGroup.add(rearPlaque);

    // 3. Twin Sculpted Pedestal Columns, Stepped Plinths & Brass Footrest Stretchers
    const colH = L.apronBotY - 0.072 * S + 0.028 * S;
    const colProfile = [
        [0, 0],
        [0.108 * S, 0],
        [0.104 * S, 0.035 * S],
        [0.078 * S, 0.075 * S],
        [0.094 * S, colH * 0.34],
        [0.068 * S, colH * 0.52],
        [0.088 * S, colH * 0.74],
        [0.072 * S, colH * 0.88],
        [0.108 * S, colH],
        [0, colH]
    ];
    const colGeo = makeLatheProfile(colProfile, lodSeg(14, 10));
    const colCollarGeo = makeLatheProfile([[0, 0], [0.096 * S, 0], [0.102 * S, 0.014 * S], [0.094 * S, 0.026 * S], [0, 0.026 * S]], lodSeg(14, 10));
    const glideGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.036 * S, 0.014 * S], [0.026 * S, 0.026 * S], [0, 0.026 * S]], 10);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * L.pedX;

        const plinthBot = markNamedPart(makeMesh(`pedestal_plinth_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.048 * S, 0.64 * S, 0.018 * S, 2, L.smooth)), matWoodDark));
        plinthBot.position.set(px, 0.042 * S, 0);
        const plinthTop = makeMesh(`pedestal_plinth_cap_${tag}`, makeRoundedBox(0.25 * S, 0.034 * S, 0.48 * S, 0.014 * S, 2, L.smooth), matWood);
        plinthTop.position.set(px, 0.078 * S, 0);

        const colMesh = markNamedPart(makeMesh(`pedestal_column_${tag}`, colGeo, matWood));
        colMesh.position.set(px, 0.082 * S, 0);
        const collarBot = makeMesh(`pedestal_collar_bot_${tag}`, colCollarGeo, matBrass);
        collarBot.position.set(px, 0.092 * S, 0);
        const collarMid = makeMesh(`pedestal_collar_mid_${tag}`, colCollarGeo, matBrass);
        collarMid.position.set(px, 0.082 * S + colH * 0.50, 0);
        animGroup.add(plinthBot, plinthTop, colMesh, collarBot, collarMid);

        for (const gz of [-0.24 * S, 0.24 * S]) {
            for (const gx of [-0.09 * S, 0.09 * S]) {
                const glide = makeMesh(`pedestal_glide_${tag}_${gx > 0 ? 'a' : 'b'}_${gz > 0 ? 'f' : 'b'}`, glideGeo, matBrass);
                glide.position.set(px + gx, 0, gz);
                animGroup.add(glide);
            }
        }
    }
    colGeo.dispose();
    colCollarGeo.dispose();
    glideGeo.dispose();

    const tieBeam = markNamedPart(makeMesh('table_under_tie_beam', makeRoundedBox(L.pedX * 2.15, 0.068 * S, 0.22 * S, 0.012 * S, 2, 2.4), matWoodDark));
    tieBeam.position.set(0, L.apronBotY + 0.022 * S, 0);
    animGroup.add(tieBeam);

    const footRailY = 0.165 * S;
    for (const sz of [-1, 1]) {
        const fTag = sz > 0 ? 'front' : 'rear';
        makeStrutBetween(`table_footrest_${fTag}`, [-L.pedX, footRailY, sz * 0.13 * S], [L.pedX, footRailY, sz * 0.13 * S], 0.016 * S, matBrass, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween(`table_footrest_stay_l_${fTag}`, [-L.pedX, footRailY, 0], [-L.pedX, footRailY, sz * 0.13 * S], 0.014 * S, matIron, { parent: animGroup, embed: 0.018 * S });
        makeStrutBetween(`table_footrest_stay_r_${fTag}`, [L.pedX, footRailY, 0], [L.pedX, footRailY, sz * 0.13 * S], 0.014 * S, matIron, { parent: animGroup, embed: 0.018 * S });
    }
    const centerBrace = makeMesh('table_footrest_center_brace', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.044 * S, 0.30 * S, 0.010 * S, 2, 2.5)), matIron);
    centerBrace.position.set(0, footRailY, 0);
    animGroup.add(centerBrace);

    // 4. 8 Brass Cup Holders Recessed Around the Wooden Racetrack
    const cupBezelGeo = makeLatheProfile([
        [0, 0], [L.rCup * 0.84, 0], [L.rCup * 0.88, 0.012 * S],
        [L.rCup * 1.06, 0.014 * S], [L.rCup * 1.06, 0.020 * S],
        [L.rCup * 0.82, 0.020 * S], [L.rCup * 0.78, 0.008 * S], [0, 0.008 * S]
    ], lodSeg(12, 8));
    const cupWellGeo = makeLatheProfile([[0, 0], [L.rCup * 0.76, 0], [L.rCup * 0.76, 0.010 * S], [0, 0.010 * S]], 10);

    const trackHalfX = L.straightHalfX;
    const trackMidR = (L.tableD - 0.22 * S) * 0.5;
    const cupPositions = [
        [-trackHalfX * 0.82, trackMidR],
        [trackHalfX * 0.82, trackMidR],
        [-trackHalfX * 0.82, -trackMidR],
        [0, -trackMidR],
        [trackHalfX * 0.82, -trackMidR],
        [-(trackHalfX + trackMidR * 0.86), 0],
        [trackHalfX + trackMidR * 0.86, 0]
    ];
    cupPositions.forEach(([cx, cz], idx) => {
        const bezel = makeMesh(`cup_holder_bezel_${idx + 1}`, cupBezelGeo, matBrass);
        bezel.position.set(cx, L.tableH - 0.008 * S, cz);
        const well = makeMesh(`cup_holder_well_${idx + 1}`, cupWellGeo, matIron);
        well.position.set(cx, L.tableH - 0.007 * S, cz);
        animGroup.add(bezel, well);
    });
    cupBezelGeo.dispose();
    cupWellGeo.dispose();

    // 5. Dealer Station (+Z Front): Recessed Chip Tray, Drop-Box Slot & Prismatic Bank Drawer
    const trayZ = L.tableD * 0.5 - 0.24 * S;
    const chipTray = markNamedPart(makeMesh('dealer_chip_tray', makeRecessedPanel(0.38 * S, 0.032 * S, 0.16 * S, 0.018 * S, 0.024 * S, 0.005 * S, { upAxis: '+y' }), matIron));
    chipTray.position.set(0, L.feltTopY + 0.008 * S, trayZ);
    animGroup.add(chipTray);

    const dropSlot = makeMesh('dealer_drop_slot', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.010 * S, 0.036 * S, 0.003 * S, 1, 2.5)), matBrass);
    dropSlot.position.set(-0.26 * S, L.feltTopY + 0.004 * S, trayZ + 0.01 * S);
    animGroup.add(dropSlot);

    const trayChipMats = [matChipBlack, matChipRed, matChipBlue, matChipGold, matChipRed, matChipBlue];
    const trayChipGeo = makeLatheProfile([[0, 0], [L.rChip * 0.88, 0], [L.rChip * 0.88, 0.105 * S], [0, 0.105 * S]], 10);
    trayChipMats.forEach((cMat, idx) => {
        const colX = (-0.145 + idx * 0.058) * S;
        const tube = makeMesh(`dealer_tray_chips_${idx + 1}`, trayChipGeo, cMat);
        tube.rotation.x = Math.PI * 0.5;
        tube.position.set(colX, L.feltTopY + 0.016 * S, trayZ - 0.052 * S);
        animGroup.add(tube);
    });
    trayChipGeo.dispose();

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_dealer_pivot', animGroup, [0, L.apronBotY + L.apronH * 0.48, L.apronD * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_dealer_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('dealer_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('dealer_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('dealer_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, 0, 0.024 * S);
    const cashBundle = makeMesh('dealer_drawer_cash_bundle', makeRoundedBox(0.14 * S, 0.026 * S, 0.072 * S, 0.004 * S, 1, 2.6), matFelt);
    cashBundle.position.set(-0.08 * S, -0.012 * S, -L.drawerD * 0.45);
    const cashBand = makeMesh('dealer_drawer_cash_band', makeRoundedBox(0.024 * S, 0.029 * S, 0.075 * S, 0.003 * S, 1, 2.6), matCream);
    cashBand.position.set(-0.08 * S, -0.012 * S, -L.drawerD * 0.45);
    drawerOff.add(drawerBox, drawerFront, drawerPull, cashBundle, cashBand);

    // 6. Optional Hero Table Props: Community Cards, Chip Stacks, Dealer Button & Dealing Shoe
    if (hasTableProps) {
        const cardGeo = makeRoundedBox(0.056 * S, 0.005 * S, 0.082 * S, 0.002 * S, 1, 2.6);
        for (let i = 0; i < 5; i++) {
            const card = makeMesh(`community_card_${i + 1}`, cardGeo, matCream);
            card.position.set((-0.14 + i * 0.070) * S, L.feltTopY + 0.0025 * S, -0.01 * S);
            card.rotation.y = (rand() - 0.5) * 0.07;
            animGroup.add(card);
        }
        cardGeo.dispose();

        const btnGeo = makeLatheProfile([[0, 0], [L.rButton, 0], [L.rButton, 0.012 * S], [L.rButton * 0.92, 0.014 * S], [0, 0.014 * S]], 14);
        const dealerBtn = markNamedPart(makeMesh('poker_dealer_button', btnGeo, matCream));
        dealerBtn.position.set(-0.24 * S, L.feltTopY, 0.14 * S);
        animGroup.add(dealerBtn);
        mountSurfaceDecal('dealer_button_face', dealerBtn, dealerBtnMat, [L.rButton * 1.65, L.rButton * 1.65], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });
        btnGeo.dispose();

        const shoeX = 0.30 * S;
        const shoeZ = trayZ - 0.02 * S;
        const shoeBase = makeMesh('dealer_card_shoe_base', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.064 * S, 0.20 * S, 0.010 * S, 2, 2.5)), matIron);
        shoeBase.position.set(shoeX, L.feltTopY + 0.032 * S, shoeZ);
        shoeBase.rotation.y = -0.32;
        const shoeCover = makeMesh('dealer_card_shoe_cover', makeRoundedBox(0.098 * S, 0.028 * S, 0.17 * S, 0.008 * S, 2, 2.5), matAcrylic, false);
        shoeCover.position.set(shoeX, L.feltTopY + 0.068 * S, shoeZ);
        shoeCover.rotation.y = -0.32;
        animGroup.add(shoeBase, shoeCover);

        const stackSpecs = [
            { x: -0.46 * S, z: 0.20 * S, h: 0.052 * S, mat: matChipRed },
            { x: -0.41 * S, z: 0.18 * S, h: 0.034 * S, mat: matChipGold },
            { x: 0.44 * S, z: -0.22 * S, h: 0.060 * S, mat: matChipBlue },
            { x: 0.39 * S, z: -0.20 * S, h: 0.038 * S, mat: matChipBlack },
            { x: -0.18 * S, z: -0.24 * S, h: 0.044 * S, mat: matChipGold },
            { x: -0.13 * S, z: -0.25 * S, h: 0.028 * S, mat: matChipRed },
            { x: -0.62 * S, z: -0.02 * S, h: 0.048 * S, mat: matChipBlue },
            { x: 0.60 * S, z: 0.03 * S, h: 0.042 * S, mat: matChipBlack }
        ];
        stackSpecs.forEach((st, idx) => {
            const sGeo = makeLatheProfile([[0, 0], [L.rChip, 0], [L.rChip, st.h], [0, st.h]], 10);
            const stack = makeMesh(`poker_chip_stack_${idx + 1}`, sGeo, st.mat);
            stack.position.set(st.x, L.feltTopY, st.z);
            animGroup.add(stack);
            sGeo.dispose();
        });
    }

    // 7. Standard Sockets & Analytical Physics Colliders
    addSocket('tabletop_center', animGroup, [0, L.feltTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cup_slot', animGroup, [cupPositions[0][0], L.tableH + 0.008 * S, cupPositions[0][1]], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([deckMesh, railMesh, apronMesh], { name: 'col_poker_table_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_poker_table_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}