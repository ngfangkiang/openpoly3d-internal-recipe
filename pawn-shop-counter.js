// Asset: pawn_shop_counter | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center
// Vintage retail pawn shop showcase counter with glass vitrine, outward rear doors, sliding clerk drawer, brass register & optional security grille.

export const meta = {
    id: 'pawn_shop_counter',
    name: 'Pawn Shop Counter',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['retail_counter', 'display_vitrine', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['pawn_shop', 'counter', 'vitrine', 'retail', 'antique', 'wood', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'emerald_oak', 'noir_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.85, min: 1.50, max: 2.20, step: 0.15 },
        hasSecurityGrille: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Mahogany Pawn Counter', values: { colorway: 'mahogany_brass', accentColor: '', widthSpan: 1.85, hasSecurityGrille: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Open Showcase', values: { colorway: 'emerald_oak', accentColor: '', widthSpan: 1.50, hasSecurityGrille: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Secured Counter Open', values: { colorway: 'noir_steel', accentColor: '', widthSpan: 2.20, hasSecurityGrille: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Showcase Glow', values: { colorway: 'mahogany_brass', accentColor: '#FF9E2C', widthSpan: 2.00, hasSecurityGrille: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Vintage Appraisal Bar', values: { colorway: 'emerald_oak', accentColor: '#00E5FF', widthSpan: 1.70, hasSecurityGrille: false, openAmount: 0.4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['vintage_cash_register', 'pawn_shop_wall_rack', 'antique_display_vitrine', 'neon_pawn_sign'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeCanvasDecal,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'emerald_oak', 'noir_steel'], 'mahogany_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.50, 2.20, 1.85);
    const hasSecurityGrille = options.hasSecurityGrille !== undefined ? Boolean(options.hasSecurityGrille) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasSecurityGrille, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: { wood: '#6E3B26', trim: '#4A2517', brass: '#D4A24C', iron: '#343A42', velvet: '#8C2332', glow: '#FF9E2C', regBody: '#B8893A' },
        emerald_oak: { wood: '#8B5E38', trim: '#5B3B20', brass: '#CFA049', iron: '#2C3A36', velvet: '#1F5C46', glow: '#FFE08A', regBody: '#2D6B52' },
        noir_steel: { wood: '#3A3E47', trim: '#252830', brass: '#B8C4D0', iron: '#1E222A', velvet: '#7A283B', glow: '#00E5FF', regBody: '#464E5C' }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const counterW = widthSpan * S;
    const counterD = 0.68 * S;
    const plinthH = 0.10 * S;
    const baseCabH = 0.36 * S;
    const vitrineH = 0.34 * S;
    const topThick = 0.04 * S;
    const counterH = plinthH + baseCabH + vitrineH + topThick;
    const vitrineFloorY = plinthH + baseCabH;
    const vitrineTopY = vitrineFloorY + vitrineH;
    const drawerW = Math.min(0.46 * S, counterW * 0.28);
    const drawerH = 0.13 * S;
    const drawerD = counterD * 0.62;
    const drawerStroke = 0.30 * S;
    const grilleH = 0.42 * S;

    const L = strictLayout({
        S, counterW, counterD, counterH, plinthH, baseCabH, vitrineH, topThick,
        vitrineFloorY, vitrineTopY, drawerW, drawerH, drawerD, drawerStroke, grilleH,
        mullionW: 0.048 * S, glassThick: 0.010 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_counter_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matTrim = makeMat('mat_counter_trim', 'secondary_trim', { color: pal.trim, roughness: 0.76, metalness: 0.03 });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_dark_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82 });
    const matVelvet = makeMat('mat_velvet_liner', 'cloth_accent', { color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matGold = makeMat('mat_gold_prop', 'metal_hardware', { color: '#E2B857', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
    const matReg = makeMat('mat_register_body', 'primary_surface', { color: pal.regBody, roughness: 0.34, metalness: 0.46, hdrMetalness: 0.78 });
    const matPaper = makeMat('mat_price_tag', 'secondary_trim', { color: '#F2E7CF', roughness: 0.84, metalness: 0.01 });
    const matGlass = makeMat('mat_vitrine_glass', 'glass_clear', {
        color: '#BCE6F8', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.30, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_showcase_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_pawn_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#241811';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D8AA52';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.lineWidth = 3;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        const cx = 84, cy = h * 0.52;
        ctx.fillStyle = '#E6B85C';
        for (const [ox, oy] of [[0, -24], [-22, 16], [22, 16]]) {
            ctx.beginPath();
            ctx.arc(cx + ox, cy + oy, 15, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#F5DFB0';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PAWN & LOANS', w * 0.58, h * 0.42, w * 0.66);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('BUY • SELL • APPRAISALS', w * 0.58, h * 0.72, w * 0.64);
    }, {
        width: 512, height: 224, roughness: 0.36, metalness: 0.25,
        transparent: false, dayEmissive: '#3D2A10', dayEmissiveIntensity: 0.05,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    const matRegDecal = makeCanvasDecal('mat_register_readout', (ctx, w, h) => {
        ctx.fillStyle = '#141B18';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4B5B54';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#FFE08A';
        ctx.font = 'bold 52px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('$45.00', w * 0.5, h * 0.54, w * 0.84);
    }, {
        width: 256, height: 112, roughness: 0.18, metalness: 0.10,
        transparent: false, dayEmissive: '#FFCC66', dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_counter_wood) matByName.mat_counter_wood.color.set(p.wood);
        if (matByName.mat_counter_trim) matByName.mat_counter_trim.color.set(p.trim);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
        if (matByName.mat_velvet_liner) matByName.mat_velvet_liner.color.set(p.velvet);
        if (matByName.mat_register_body) matByName.mat_register_body.color.set(p.regBody);
        if (matByName.mat_showcase_led) {
            matByName.mat_showcase_led.color.set(g);
            setDayEmissive(matByName.mat_showcase_led, g, 0.22);
            setNightEmissive(matByName.mat_showcase_led, g, 1.45);
        }
        if (matByName.mat_pawn_plaque_decal) {
            setNightEmissive(matByName.mat_pawn_plaque_decal, g, 0.45);
        }
        if (matByName.mat_register_readout) {
            setNightEmissive(matByName.mat_register_readout, g, 1.10);
        }
    });

    const mainBodyGroup = makeGroup('counter_body_group');
    animGroup.add(mainBodyGroup);

    // 1. Recessed Kick-Plate Plinth + Brass Scuff Bar
    const plinth = markNamedPart(makeMesh('counter_plinth', makeRoundedBox(L.counterW - 0.04 * S, L.plinthH, L.counterD - 0.04 * S, 0.010 * S, 2, L.smooth), matTrim));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    const kickBar = makeMesh('counter_brass_kickbar', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW - 0.08 * S, 0.036 * S, 0.014 * S, 0.005 * S, 1, 2.6)), matBrass);
    kickBar.position.set(0, 0.034 * S, L.counterD * 0.5 - 0.018 * S);
    mainBodyGroup.add(plinth, kickBar);

    // 2. Lower Cabinet Carcass (Hollow Rear Clerk Storage + Front Wainscoting)
    const cabMidY = L.plinthH + L.baseCabH * 0.5;
    const frontCoreD = L.counterD * 0.44;
    const lowerCore = markNamedPart(makeMesh('counter_lower_core', makeRoundedBox(L.counterW, L.baseCabH, frontCoreD, 0.014 * S, 2, L.smooth), matWood));
    lowerCore.position.set(0, cabMidY, L.counterD * 0.5 - frontCoreD * 0.5);
    mainBodyGroup.add(lowerCore);

    // Rear clerk storage alcove (left & right bays behind lowerCore)
    const rearAlcoveD = L.counterD - frontCoreD;
    const rearAlcove = markNamedPart(makeMesh('counter_rear_alcove', makeRecessedPanel(L.counterW - 0.02 * S, L.baseCabH - 0.01 * S, rearAlcoveD + 0.01 * S, 0.038 * S, rearAlcoveD * 0.82, 0.008 * S, { upAxis: '-z' }), matTrim));
    rearAlcove.position.set(0, cabMidY, -L.counterD * 0.5 + rearAlcoveD * 0.5);
    const rearDivider = makeMesh('counter_rear_divider', makeRoundedBox(0.032 * S, L.baseCabH - 0.06 * S, rearAlcoveD - 0.03 * S, 0.006 * S, 1, 2.5), matWood);
    rearDivider.position.set(L.counterW * 0.14, cabMidY, -L.counterD * 0.5 + rearAlcoveD * 0.5);
    const rearShelf = makeMesh('counter_rear_shelf', makeRoundedBox(L.counterW * 0.56, 0.024 * S, rearAlcoveD - 0.04 * S, 0.006 * S, 1, 2.5), matWood);
    rearShelf.position.set(-L.counterW * 0.18, cabMidY - 0.02 * S, -L.counterD * 0.5 + rearAlcoveD * 0.5);
    mainBodyGroup.add(rearAlcove, rearDivider, rearShelf);

    // Clerk ledger books stacked on rear shelf (back_34 detail)
    for (let i = 0; i < 3; i++) {
        const bk = makeMesh(`clerk_ledger_${i + 1}`, makeRoundedBox(0.18 * S, 0.028 * S, 0.22 * S, 0.005 * S, 1, 2.5), i === 1 ? matVelvet : matPaper);
        bk.position.set(-L.counterW * 0.26 + (rand() - 0.5) * 0.02 * S, cabMidY + 0.006 * S + i * 0.029 * S, -L.counterD * 0.5 + rearAlcoveD * 0.54);
        bk.rotation.y = (rand() - 0.5) * 0.14;
        mainBodyGroup.add(bk);
    }

    // Front Wainscoting Bays (3 Recessed Panels on +Z) + Front Plaque Mounted Proud
    const bayGap = 0.045 * S;
    const bayW = (L.counterW - bayGap * 4) / 3;
    const bayH = L.baseCabH - 0.07 * S;
    let centerBayMesh = null;
    for (let i = 0; i < 3; i++) {
        const bx = (i - 1) * (bayW + bayGap);
        const bay = markNamedPart(makeMesh(`front_wainscot_${i + 1}`, makeRecessedPanel(bayW, bayH, 0.028 * S, 0.026 * S, 0.015 * S, 0.006 * S, { upAxis: '+z' }), matTrim));
        bay.position.set(bx, cabMidY, L.counterD * 0.5 + 0.006 * S);
        mainBodyGroup.add(bay);
        if (i === 1) centerBayMesh = bay;
    }

    // Side Wainscoting Panels (±X)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(`side_wainscot_${tag}`, makeRecessedPanel(0.026 * S, bayH, L.counterD - 0.10 * S, 0.026 * S, 0.014 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sidePanel.position.set(sgn * (L.counterW * 0.5 + 0.005 * S), cabMidY, 0);
        mainBodyGroup.add(sidePanel);
    }

    // Front Brass "PAWN & LOANS" Plaque mounted strictly IN FRONT of center wainscoting
    const plaqueW = Math.min(bayW * 0.84, 0.44 * S);
    const plaqueH = bayH * 0.66;
    const plaqueFrame = markNamedPart(makeMesh('front_pawn_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.020 * S, 0.006 * S, 2, 2.6)), matBrass));
    mountOnBounds(plaqueFrame, centerBayMesh, '+z', 0.002 * S, [0, 0, 0], mainBodyGroup);
    mountSurfaceDecal('front_pawn_plaque_face', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.82], {
        face: '+z', surfaceOffset: 0.0045, parent: mainBodyGroup
    });

    // Brass Corner Guards on Lower Cabinet
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const guard = makeMesh(`corner_guard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseCabH + 0.01 * S, 0.044 * S, 0.008 * S, 1, 2.6)), matBrass);
            guard.position.set(sx * (L.counterW * 0.5 - 0.010 * S), cabMidY, sz * (L.counterD * 0.5 - 0.010 * S));
            mainBodyGroup.add(guard);
        }
    }

    // 3. Vitrine Deck, Velvet Lining & Molded Beltline Ledge
    const beltLedge = markNamedPart(makeMesh('counter_belt_ledge', makeRoundedBox(L.counterW + 0.036 * S, 0.034 * S, L.counterD + 0.036 * S, 0.010 * S, 2, L.smooth), matWood));
    beltLedge.position.set(0, L.vitrineFloorY - 0.005 * S, 0);
    const velvetFloor = markNamedPart(makeMesh('vitrine_velvet_floor', makeRoundedBox(L.counterW - 0.09 * S, 0.018 * S, L.counterD - 0.09 * S, 0.006 * S, 1, 2.5), matVelvet));
    velvetFloor.position.set(0, L.vitrineFloorY + 0.018 * S, 0);
    mainBodyGroup.add(beltLedge, velvetFloor);

    // Interior Stepped Velvet Display Risers & Pawned Curiosities
    const riserW = L.counterW * 0.68;
    const riserBack = makeMesh('vitrine_velvet_riser', makeRoundedBox(riserW, 0.065 * S, 0.18 * S, 0.010 * S, 2, 2.4), matVelvet);
    riserBack.position.set(-0.04 * S, L.vitrineFloorY + 0.056 * S, -0.08 * S);
    const trimRiser = makeMesh('vitrine_riser_brass_lip', makeRoundedBox(riserW + 0.012 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.6), matBrass);
    trimRiser.position.set(-0.04 * S, L.vitrineFloorY + 0.086 * S, 0.012 * S);
    mainBodyGroup.add(riserBack, trimRiser);

    // Antique Golden Chalice inside vitrine
    const chaliceGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.030 * S, 0.014 * S], [0.011 * S, 0.036 * S],
        [0.013 * S, 0.072 * S], [0.042 * S, 0.112 * S], [0.045 * S, 0.145 * S], [0, 0.145 * S]
    ], 12);
    const chalice = makeMesh('vitrine_antique_chalice', chaliceGeo, matGold);
    chalice.position.set(-L.counterW * 0.22, L.vitrineFloorY + 0.086 * S, -0.07 * S);
    mainBodyGroup.add(chalice);
    chaliceGeo.dispose();

    // Two Angled Velvet Jewelry Display Trays + Pocket Watch & Rings
    const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 8, 14);
    for (let t = 0; t < 2; t++) {
        const tx = (-0.16 + t * 0.34) * L.counterW * 0.55;
        const tray = makeMesh(`vitrine_jewelry_tray_${t + 1}`, makeRoundedBox(0.24 * S, 0.022 * S, 0.16 * S, 0.006 * S, 2, 2.5), matTrim);
        tray.position.set(tx, L.vitrineFloorY + 0.044 * S, 0.11 * S);
        tray.rotation.set(0.22, (t === 0 ? 0.06 : -0.05), 0);
        const cushion = makeMesh(`vitrine_tray_pad_${t + 1}`, makeRoundedBox(0.21 * S, 0.014 * S, 0.13 * S, 0.005 * S, 1, 2.5), matVelvet);
        cushion.position.set(0, 0.012 * S, 0);
        tray.add(cushion);
        for (let r = 0; r < 3; r++) {
            const ring = makeMesh(`vitrine_ring_${t + 1}_${r + 1}`, ringGeo, matGold);
            ring.position.set((-0.06 + r * 0.06) * S, 0.028 * S, 0);
            ring.rotation.y = (rand() - 0.5) * 0.4;
            tray.add(ring);
        }
        const tag = makeMesh(`vitrine_price_tag_${t + 1}`, makeRoundedBox(0.042 * S, 0.026 * S, 0.006 * S, 0.002 * S, 1, 2.5), matPaper);
        tag.position.set(0.075 * S, 0.026 * S, 0.048 * S);
        tag.rotation.set(-0.35, -0.15, 0);
        tray.add(tag);
        mainBodyGroup.add(tray);
    }
    ringGeo.dispose();

    // Pocket Watch on Riser
    const watchGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.038 * S, 0.012 * S], [0.034 * S, 0.020 * S], [0, 0.020 * S]], 12);
    const pocketWatch = makeMesh('vitrine_pocket_watch', watchGeo, matGold);
    pocketWatch.position.set(L.counterW * 0.14, L.vitrineFloorY + 0.088 * S, -0.07 * S);
    pocketWatch.rotation.set(0.35, -0.22, 0);
    mainBodyGroup.add(pocketWatch);
    watchGeo.dispose();

    // 4. Vitrine Brass Mullions, Glass Showcase Panes & Warm LED Light Bar
    const vitMidY = L.vitrineFloorY + L.vitrineH * 0.5;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const post = markNamedPart(makeMesh(`vitrine_post_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.mullionW, L.vitrineH + 0.024 * S, L.mullionW, 0.008 * S, 2, 2.6)), matBrass));
            post.position.set(sx * (L.counterW * 0.5 - L.mullionW * 0.5), vitMidY, sz * (L.counterD * 0.5 - L.mullionW * 0.5));
            mainBodyGroup.add(post);
        }
    }
    const centerMullion = makeMesh('vitrine_front_mullion', makeRoundedBox(0.030 * S, L.vitrineH + 0.016 * S, 0.032 * S, 0.006 * S, 1, 2.6), matBrass);
    centerMullion.position.set(0, vitMidY, L.counterD * 0.5 - 0.022 * S);
    mainBodyGroup.add(centerMullion);

    // Front & Side Glass Panes (FrontSide, depthWrite: false)
    const frontGlass = markNamedPart(makeMesh('vitrine_glass_front', makeRoundedBox(L.counterW - L.mullionW * 1.8, L.vitrineH - 0.01 * S, L.glassThick, 0.003 * S, 1, 2.6), matGlass, false));
    frontGlass.position.set(0, vitMidY, L.counterD * 0.5 - 0.024 * S);
    mainBodyGroup.add(frontGlass);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideGlass = makeMesh(`vitrine_glass_${tag}`, makeRoundedBox(L.glassThick, L.vitrineH - 0.01 * S, L.counterD - L.mullionW * 1.8, 0.003 * S, 1, 2.6), matGlass, false);
        sideGlass.position.set(sgn * (L.counterW * 0.5 - 0.024 * S), vitMidY, 0);
        mainBodyGroup.add(sideGlass);
    }

    // Interior Warm Showcase LED Strip (localized accent <= 10%)
    const ledHousing = makeMesh('vitrine_led_housing', makeRoundedBox(L.counterW - 0.16 * S, 0.020 * S, 0.028 * S, 0.005 * S, 1, 2.6), matIron);
    ledHousing.position.set(0, L.vitrineTopY - 0.014 * S, L.counterD * 0.5 - 0.056 * S);
    const ledStrip = makeMesh('vitrine_led_strip', makeRoundedBox(L.counterW - 0.20 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.6), matGlow, false);
    ledStrip.position.set(0, L.vitrineTopY - 0.024 * S, L.counterD * 0.5 - 0.056 * S);
    mainBodyGroup.add(ledHousing, ledStrip);

    // 5. Countertop Perimeter Frame + Top Viewing Glass + Solid Appraisal Deck
    const topY = L.counterH - L.topThick * 0.5;
    const deckW = L.counterW * 0.34;
    const glassWinW = L.counterW - deckW - 0.12 * S;
    const topFrameFront = markNamedPart(makeMesh('counter_top_front', makeRoundedBox(L.counterW + 0.04 * S, L.topThick, 0.075 * S, 0.012 * S, 2, L.smooth), matWood));
    topFrameFront.position.set(0, topY, L.counterD * 0.5 - 0.018 * S);
    const topFrameBack = makeMesh('counter_top_back', makeRoundedBox(L.counterW + 0.04 * S, L.topThick, 0.075 * S, 0.012 * S, 2, L.smooth), matWood);
    topFrameBack.position.set(0, topY, -L.counterD * 0.5 + 0.018 * S);
    const topFrameLeft = makeMesh('counter_top_left', makeRoundedBox(0.08 * S, L.topThick, L.counterD - 0.09 * S, 0.010 * S, 2, L.smooth), matWood);
    topFrameLeft.position.set(L.counterW * 0.5 - 0.02 * S, topY, 0);
    const topDeckRight = markNamedPart(makeMesh('counter_appraisal_deck', makeRoundedBox(deckW + 0.04 * S, L.topThick, L.counterD - 0.08 * S, 0.012 * S, 2, L.smooth), matWood));
    topDeckRight.position.set(-L.counterW * 0.5 + deckW * 0.5, topY, 0);
    const topGlass = markNamedPart(makeMesh('counter_top_glass', makeRoundedBox(glassWinW, 0.014 * S, L.counterD - 0.11 * S, 0.004 * S, 1, 2.6), matGlass, false));
    topGlass.position.set(deckW * 0.5 - 0.02 * S, L.counterH - 0.012 * S, 0);
    mainBodyGroup.add(topFrameFront, topFrameBack, topFrameLeft, topDeckRight, topGlass);

    // 6. Hero Asymmetric Countertop Props: Chunky Vintage Cash Register + Brass Service Bell
    const regX = -L.counterW * 0.5 + deckW * 0.52;
    const regZ = -0.02 * S;
    const regGroup = makeGroup('counter_cash_register');
    regGroup.position.set(regX, L.counterH, regZ);
    regGroup.rotation.y = 0.14;
    mainBodyGroup.add(regGroup);

    const regBase = markNamedPart(makeMesh('register_base', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.09 * S, 0.28 * S, 0.014 * S, 2, 2.5)), matBrass));
    regBase.position.set(0, 0.045 * S, 0);
    const regTower = makeMesh('register_tower', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.18 * S, 0.17 * S, 0.018 * S, 2, 2.4)), matReg);
    regTower.position.set(0, 0.16 * S, -0.04 * S);
    const regKeySlope = makeMesh('register_key_deck', makeRoundedBox(0.25 * S, 0.055 * S, 0.12 * S, 0.010 * S, 2, 2.5), matIron);
    regKeySlope.position.set(0, 0.105 * S, 0.075 * S);
    regKeySlope.rotation.x = 0.42;
    const regDisplayHood = makeMesh('register_display_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.085 * S, 0.075 * S, 0.012 * S, 2, 2.5)), matBrass);
    regDisplayHood.position.set(0, 0.285 * S, -0.04 * S);
    regGroup.add(regBase, regTower, regKeySlope, regDisplayHood);
    mountSurfaceDecal('register_price_face', regDisplayHood, matRegDecal, [0.18 * S, 0.062 * S], {
        face: '+z', surfaceOffset: 0.0045, parent: regGroup
    });
    // Register crank handle on -X side
    makeStrutBetween('register_crank_arm', [-0.14 * S, 0.15 * S, -0.04 * S], [-0.19 * S, 0.20 * S, 0.02 * S], 0.010 * S, matBrass, { parent: regGroup });
    const crankKnob = makeMesh('register_crank_knob', makeRoundedBox(0.026 * S, 0.026 * S, 0.055 * S, 0.008 * S, 1, 2.5), matTrim);
    crankKnob.position.set(-0.20 * S, 0.20 * S, 0.03 * S);
    regGroup.add(crankKnob);

    // Brass Service Bell on Front Appraisal Zone
    const bellGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.010 * S], [0.046 * S, 0.016 * S],
        [0.044 * S, 0.036 * S], [0.026 * S, 0.052 * S], [0.008 * S, 0.058 * S],
        [0.012 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    const serviceBell = markNamedPart(makeMesh('counter_service_bell', bellGeo, matBrass));
    serviceBell.position.set(regX + 0.08 * S, L.counterH, L.counterD * 0.34);
    mainBodyGroup.add(serviceBell);
    bellGeo.dispose();

    // Velvet Appraisal Mat + Magnifying Loupe
    const appMat = makeMesh('counter_appraisal_mat', makeRoundedBox(0.28 * S, 0.008 * S, 0.20 * S, 0.004 * S, 1, 2.5), matVelvet);
    appMat.position.set(L.counterW * 0.22, L.counterH + 0.004 * S, 0.08 * S);
    const loupeBody = makeMesh('appraisal_loupe', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.022 * S, 0.030 * S], [0.026 * S, 0.036 * S], [0, 0.036 * S]], 10), matBrass);
    loupeBody.position.set(L.counterW * 0.26, L.counterH + 0.008 * S, 0.11 * S);
    mainBodyGroup.add(appMat, loupeBody);

    // 7. Optional Vintage Brass Teller Security Grille (Structure Knob)
    let grilleGroup = null;
    if (hasSecurityGrille) {
        grilleGroup = makeGroup('security_grille_group');
        animGroup.add(grilleGroup);
        const gz = L.counterD * 0.5 - 0.038 * S;
        const gSpan = L.counterW - 0.10 * S;
        const gTopY = L.counterH + L.grilleH;
        const passHalfW = 0.22 * S;
        const passH = 0.17 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`grille_post_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, L.grilleH + 0.02 * S, 0.040 * S, 0.008 * S, 2, 2.5)), matIron));
            post.position.set(sgn * (gSpan * 0.5), L.counterH + L.grilleH * 0.5 - 0.005 * S, gz);
            const finial = makeMesh(`grille_finial_${tag}`, new THREE.SphereGeometry(0.028 * S, 10, 8), matBrass);
            finial.position.set(sgn * (gSpan * 0.5), gTopY + 0.020 * S, gz);
            grilleGroup.add(post, finial);
        }
        const topRail = markNamedPart(makeMesh('grille_top_rail', bakeConvexEdgeHighlight(makeRoundedBox(gSpan + 0.04 * S, 0.038 * S, 0.040 * S, 0.008 * S, 2, 2.5)), matIron));
        topRail.position.set(0, gTopY - 0.015 * S, gz);
        const passArchBar = makeMesh('grille_pass_lintel', bakeConvexEdgeHighlight(makeRoundedBox(passHalfW * 2 + 0.04 * S, 0.026 * S, 0.030 * S, 0.006 * S, 1, 2.6)), matBrass);
        passArchBar.position.set(0, L.counterH + passH, gz);
        grilleGroup.add(topRail, passArchBar);

        const barCount = Math.max(8, Math.round(gSpan / (0.14 * S)));
        for (let i = 1; i < barCount; i++) {
            const bx = -gSpan * 0.5 + (i / barCount) * gSpan;
            const inPass = Math.abs(bx) < passHalfW - 0.01 * S;
            const botY = inPass ? (L.counterH + passH) : (L.counterH - 0.01 * S);
            makeStrutBetween(`grille_bar_${i}`, [bx, botY, gz], [bx, gTopY - 0.015 * S, gz], 0.008 * S, matBrass, { parent: grilleGroup, embed: 0.010 * S });
        }
        // Horizontal mid tie-bars flanking pass-through cutout
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`grille_mid_tie_${sgn > 0 ? 'l' : 'r'}`, [sgn * passHalfW, L.counterH + passH, gz], [sgn * (gSpan * 0.5), L.counterH + passH, gz], 0.009 * S, matIron, { parent: grilleGroup, embed: 0.010 * S });
        }
    }

    // 8. Articulated Rear Service Doors (-Z Face, Swinging OUTWARD toward -Z!)
    const doorSpanW = (L.counterW - L.mullionW * 2.2) * 0.5;
    const doorH = L.vitrineH - 0.016 * S;
    const doorZ = -L.counterD * 0.5 + 0.022 * S;
    const doorOpenRad = openAmount * (Math.PI * 0.48);

    // Left Rear Door (+X hinge, panel extends toward -X; negative Y rotation swings OUTWARD to -Z)
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.counterW * 0.5 - L.mullionW, vitMidY, doorZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -doorOpenRad, 0] });
    const doorLFrame = markNamedPart(makeMesh('rear_door_l_frame', makeRecessedPanel(doorSpanW - 0.008 * S, doorH, 0.024 * S, 0.034 * S, 0.016 * S, 0.005 * S, { upAxis: '-z', omitBack: true }), matWood));
    doorLFrame.position.set(-doorSpanW * 0.5, 0, 0);
    const doorLGlass = makeMesh('rear_door_l_glass', makeRoundedBox(doorSpanW - 0.072 * S, doorH - 0.068 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlass, false);
    doorLGlass.position.set(-doorSpanW * 0.5, 0, 0);
    const doorLKnob = makeMesh('rear_door_l_knob', new THREE.SphereGeometry(0.016 * S, 8, 6), matBrass);
    doorLKnob.position.set(-doorSpanW + 0.038 * S, 0, -0.022 * S);
    doorLOff.add(doorLFrame, doorLGlass, doorLKnob);

    // Right Rear Door (-X hinge, panel extends toward +X; positive Y rotation swings OUTWARD to -Z)
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.counterW * 0.5 + L.mullionW, vitMidY, doorZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, doorOpenRad, 0] });
    const doorRFrame = markNamedPart(makeMesh('rear_door_r_frame', makeRecessedPanel(doorSpanW - 0.008 * S, doorH, 0.024 * S, 0.034 * S, 0.016 * S, 0.005 * S, { upAxis: '-z', omitBack: true }), matWood));
    doorRFrame.position.set(doorSpanW * 0.5, 0, 0);
    const doorRGlass = makeMesh('rear_door_r_glass', makeRoundedBox(doorSpanW - 0.072 * S, doorH - 0.068 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlass, false);
    doorRGlass.position.set(doorSpanW * 0.5, 0, 0);
    const doorRKnob = makeMesh('rear_door_r_knob', new THREE.SphereGeometry(0.016 * S, 8, 6), matBrass);
    doorRKnob.position.set(doorSpanW - 0.038 * S, 0, -0.022 * S);
    doorROff.add(doorRFrame, doorRGlass, doorRKnob);

    // 9. Sliding Rear Clerk Cash / Appraisal Drawer (Prismatic Slide along -Z)
    const drawerX = L.counterW * 0.5 - L.drawerW * 0.5 - 0.06 * S;
    const drawerY = L.plinthH + L.baseCabH - L.drawerH * 0.5 - 0.045 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [drawerX, drawerY, -L.counterD * 0.5 + 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        slideAxis: [0, 0, -1], limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('clerk_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh('clerk_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matTrim);
    drawerFront.position.set(0, 0, -0.008 * S);
    const drawerPull = makeMesh('clerk_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, 0, -0.026 * S);
    const coinTray = makeMesh('clerk_drawer_divider', makeRoundedBox(L.drawerW - 0.05 * S, 0.055 * S, 0.016 * S, 0.004 * S, 1, 2.5), matVelvet);
    coinTray.position.set(0, -0.015 * S, L.drawerD * 0.35);
    drawerOff.add(drawerBox, drawerFront, drawerPull, coinTray);

    // 10. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.counterH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [L.counterW * 0.22, L.counterH, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.vitrineFloorY + 0.028 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-L.counterW * 0.22, L.vitrineFloorY + 0.028 * S, 0.06 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [L.counterW * 0.22, L.vitrineFloorY + 0.028 * S, 0.06 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(mainBodyGroup, { name: 'col_counter_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (grilleGroup) {
        addAutoCollider(grilleGroup, { name: 'col_security_grille', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}