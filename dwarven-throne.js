// Asset: dwarven_throne | Pack: interior | OpenPoly3D V1.0 Recipe
// Monumental Dwarven Runestone Throne with recessed under-seat relic vault drawer,
// sculpted ram-horn armrests, stepped monolith backrest, rear buttresses, and optional rune braziers.

export const meta = {
    id: 'dwarven_throne',
    name: 'Dwarven Runestone Throne',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_throne', 'openable_drawer', 'surface_placement'],
    sceneTags: ['throne', 'dwarf', 'fantasy', 'furniture', 'seating', 'stone', 'gold', 'rune', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_gold', options: ['obsidian_gold', 'granite_bronze', 'mithril_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        backrestHeight: { type: 'number', group: 'proportion', default: 1.85, min: 1.55, max: 2.20, step: 0.10 },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian High King',
            values: { colorway: 'obsidian_gold', accentColor: '', backrestHeight: 1.85, hasBraziers: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Clan Seat',
            values: { colorway: 'granite_bronze', accentColor: '', backrestHeight: 1.55, hasBraziers: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Vault Throne',
            values: { colorway: 'obsidian_gold', accentColor: '', backrestHeight: 2.20, hasBraziers: true, openAmount: 0.8, nightMode: false, scale: 1.12 }
        },
        night_or_state: {
            label: 'Runefire Vigil',
            values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', backrestHeight: 1.95, hasBraziers: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Mithril Hall Seat',
            values: { colorway: 'mithril_cobalt', accentColor: '#00E5FF', backrestHeight: 1.75, hasBraziers: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['dwarven_war_anvil', 'dwarven_brazier_pillar', 'dwarven_stone_table', 'dwarven_king_crown'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_gold', 'granite_bronze', 'mithril_cobalt'], 'obsidian_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const backrestHeight = clamp(options.backrestHeight, 1.55, 2.20, 1.85);
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, backrestHeight, hasBraziers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_gold: {
            stone: '#4B505A', stoneDark: '#30343C', gold: '#D4A24C', iron: '#383E48',
            velvet: '#8F2432', gem: '#E63946', glow: '#FF9E2C', parchment: '#E8D6B5'
        },
        granite_bronze: {
            stone: '#7A808A', stoneDark: '#525862', gold: '#B87A44', iron: '#3C424A',
            velvet: '#2E6248', gem: '#3FB950', glow: '#FFB84D', parchment: '#E5D3B3'
        },
        mithril_cobalt: {
            stone: '#5E6878', stoneDark: '#3A4352', gold: '#B8C8D8', iron: '#2B323E',
            velvet: '#274E8E', gem: '#00C8FF', glow: '#00E5FF', parchment: '#DCE6F2'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW1: 1.38 * S, plinthD1: 1.12 * S, plinthH1: 0.08 * S,
        plinthW2: 1.24 * S, plinthD2: 0.98 * S, plinthH2: 0.07 * S,
        plinthTopY: 0.15 * S,
        seatW: 0.76 * S, seatD: 0.68 * S, seatH: 0.48 * S,
        deckThick: 0.065 * S, cushionH: 0.085 * S,
        armW: 0.20 * S, armH: 0.34 * S, armD: 0.78 * S,
        backW: 0.98 * S, backH: backrestHeight * S, backThick: 0.20 * S,
        backZ: -0.32 * S,
        drawerW: 0.56 * S, drawerH: 0.16 * S, drawerD: 0.50 * S, drawerStroke: 0.34 * S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.55, 2.35),
        hasBraziers
    });

    const matStone = makeMat('mat_throne_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_throne_stone_dark', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.84, metalness: 0.05, microKind: 'stone', weathering: 'subtle'
    });
    const matGold = makeMat('mat_throne_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_throne_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matVelvet = makeMat('mat_throne_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matParchment = makeMat('mat_throne_parchment', 'secondary_trim', {
        color: pal.parchment, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matGem = makeMat('mat_throne_gem', 'glass_clear', {
        color: pal.gem, roughness: 0.10, metalness: 0.22,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.12,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    const matRune = makeMat('mat_throne_rune', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_throne_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx.fillStyle = pal.stoneDark;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();

        // Dwarven geometric diamond knotwork
        ctx.save();
        ctx.translate(cx, cy);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.022;
        for (let i = 0; i < 8; i++) {
            ctx.rotate(Math.PI * 0.25);
            ctx.beginPath();
            ctx.moveTo(0, -w * 0.34);
            ctx.lineTo(w * 0.06, -w * 0.24);
            ctx.lineTo(0, -w * 0.18);
            ctx.lineTo(-w * 0.06, -w * 0.24);
            ctx.closePath();
            ctx.stroke();
        }
        ctx.restore();

        // Central stylized dwarven anvil emblem
        ctx.fillStyle = pal.gold;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.20, cy - h * 0.08);
        ctx.lineTo(cx + w * 0.20, cy - h * 0.08);
        ctx.lineTo(cx + w * 0.13, cy + h * 0.02);
        ctx.lineTo(cx + w * 0.08, cy + h * 0.02);
        ctx.lineTo(cx + w * 0.15, cy + h * 0.16);
        ctx.lineTo(cx - w * 0.15, cy + h * 0.16);
        ctx.lineTo(cx - w * 0.08, cy + h * 0.02);
        ctx.lineTo(cx - w * 0.13, cy + h * 0.02);
        ctx.closePath();
        ctx.fill();

        // Crown peaks above anvil
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.11, cy - h * 0.12);
        ctx.lineTo(cx - w * 0.06, cy - h * 0.20);
        ctx.lineTo(cx, cy - h * 0.14);
        ctx.lineTo(cx + w * 0.06, cy - h * 0.20);
        ctx.lineTo(cx + w * 0.11, cy - h * 0.12);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 512, clipCircle: true, roughness: 0.38, metalness: 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_throne_stone) matByName.mat_throne_stone.color.set(p.stone);
        if (matByName.mat_throne_stone_dark) matByName.mat_throne_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_throne_gold) matByName.mat_throne_gold.color.set(p.gold);
        if (matByName.mat_throne_iron) matByName.mat_throne_iron.color.set(p.iron);
        if (matByName.mat_throne_velvet) matByName.mat_throne_velvet.color.set(p.velvet);
        if (matByName.mat_throne_parchment) matByName.mat_throne_parchment.color.set(p.parchment);
        if (matByName.mat_throne_gem) {
            matByName.mat_throne_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_throne_gem, p.gem, 0.12);
            setNightEmissive(matByName.mat_throne_gem, g, 0.65);
        }
        if (matByName.mat_throne_rune) {
            matByName.mat_throne_rune.color.set(g);
            setDayEmissive(matByName.mat_throne_rune, g, 0.28);
            setNightEmissive(matByName.mat_throne_rune, g, 1.65);
        }
    });

    const baseGroup = [];

    // 1. Stepped Two-Tier Dwarven Stone Dais (non-overlapping tiers, zero Z-fighting)
    const plinth1 = markNamedPart(makeMesh(
        'throne_plinth_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW1, L.plinthH1, L.plinthD1, 0.016 * S, 2, L.smooth)),
        matStoneDark
    ));
    plinth1.position.set(0, L.plinthH1 * 0.5, 0.04 * S);
    animGroup.add(plinth1);
    baseGroup.push(plinth1);

    const plinth2 = markNamedPart(makeMesh(
        'throne_plinth_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW2, L.plinthH2, L.plinthD2, 0.014 * S, 2, L.smooth)),
        matStone
    ));
    plinth2.position.set(0, L.plinthH1 + L.plinthH2 * 0.5, 0.02 * S);
    animGroup.add(plinth2);
    baseGroup.push(plinth2);

    // Front step runner carpet
    const runner = makeMesh(
        'throne_step_runner',
        makeRoundedBox(0.46 * S, 0.014 * S, 0.24 * S, 0.005 * S, 1, 2.5),
        matVelvet
    );
    runner.position.set(0, L.plinthH1 + 0.006 * S, L.plinthD1 * 0.5 - 0.09 * S);
    animGroup.add(runner);

    // Corner gold bumper guards on lower plinth
    const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.plinthH1 * 0.88, 0.11 * S, 0.012 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cg = makeMesh(`throne_plinth_guard_${tag}`, cornerGuardGeo, matGold);
            cg.position.set(sx * (L.plinthW1 * 0.5 - 0.045 * S), L.plinthH1 * 0.48, 0.04 * S + sz * (L.plinthD1 * 0.5 - 0.045 * S));
            animGroup.add(cg);
        }
    }
    cornerGuardGeo.dispose();

    // 2. Pedestal Cavity Walls & Seat Deck (open front bay for secret vault drawer)
    const deckY = L.seatH - L.cushionH - L.deckThick * 0.5 + 0.012 * S;
    const cavityH = (deckY - L.deckThick * 0.5) - L.plinthTopY + 0.02 * S;
    const cavityCenterY = L.plinthTopY + cavityH * 0.5 - 0.01 * S;
    const seatCenterZ = 0.04 * S;

    const seatDeck = markNamedPart(makeMesh(
        'throne_seat_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.06 * S, L.deckThick, L.seatD + 0.04 * S, 0.014 * S, 2, L.smooth)),
        matStoneDark
    ));
    seatDeck.position.set(0, deckY, seatCenterZ);
    animGroup.add(seatDeck);
    baseGroup.push(seatDeck);

    const pedBack = makeMesh(
        'throne_pedestal_back',
        makeRoundedBox(L.seatW - 0.02 * S, cavityH, 0.08 * S, 0.010 * S, 1, 2.4),
        matStoneDark
    );
    pedBack.position.set(0, cavityCenterY, seatCenterZ - L.seatD * 0.5 + 0.04 * S);
    animGroup.add(pedBack);

    const cheekW = (L.seatW - L.drawerW) * 0.5 - 0.012 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(
            `throne_pedestal_cheek_${tag}`,
            makeRoundedBox(cheekW, cavityH, L.seatD - 0.04 * S, 0.010 * S, 1, 2.4),
            matStone
        );
        cheek.position.set(sgn * (L.drawerW * 0.5 + cheekW * 0.5 + 0.012 * S), cavityCenterY, seatCenterZ);
        animGroup.add(cheek);
    }

    // 3. Articulated Secret Under-Seat Relic Vault Drawer (prismatic_slide, zeroed pivot)
    const drawerFrontZ = seatCenterZ + L.seatD * 0.5 - 0.02 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_vault_pivot', animGroup, [0, cavityCenterY, drawerFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_vault_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'throne_vault_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }),
        matIron
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5 - 0.01 * S);

    const drawerLiner = makeMesh(
        'throne_vault_liner',
        makeRoundedBox(L.drawerW - 0.06 * S, 0.016 * S, L.drawerD - 0.06 * S, 0.004 * S, 1, 2.5),
        matVelvet
    );
    drawerLiner.position.set(0, -L.drawerH * 0.32, -L.drawerD * 0.5 - 0.01 * S);

    const drawerFront = makeMesh(
        'throne_vault_fascia',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.016 * S, 0.032 * S, 0.010 * S, 2, L.smooth)),
        matStoneDark
    );
    drawerFront.position.set(0, 0, 0.006 * S);

    const drawerTrim = makeMesh(
        'throne_vault_gold_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW - 0.04 * S, 0.022 * S, 0.014 * S, 0.005 * S, 1, 2.4)),
        matGold
    );
    drawerTrim.position.set(0, L.drawerH * 0.34, 0.022 * S);

    const escutcheon = makeMesh(
        'throne_vault_escutcheon',
        bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.07 * S, 0.016 * S, 0.008 * S, 2, 2.4)),
        matGold
    );
    escutcheon.position.set(0, -0.008 * S, 0.024 * S);

    const ringPts = [];
    const rPull = 0.028 * S;
    for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ringPts.push([Math.cos(a) * rPull, Math.sin(a) * rPull - 0.018 * S, 0.036 * S]);
    }
    const pullRing = makeMesh(
        'throne_vault_pull_ring',
        makeTaperedTube(ringPts, 0.0065 * S, 14, 8, { closed: true }),
        matGold
    );
    drawerOff.add(drawerBox, drawerLiner, drawerFront, drawerTrim, escutcheon, pullRing);

    // 4. Ergonomic Royal Velvet Seat Cushion (top at L.seatH = 0.48 * S)
    const seatCushion = markNamedPart(makeMesh(
        'throne_seat_cushion',
        makeRoundedBox(L.seatW - 0.04 * S, L.cushionH, L.seatD - 0.05 * S, 0.034 * S, 3, 2.2),
        matVelvet
    ));
    seatCushion.position.set(0, L.seatH - L.cushionH * 0.5, seatCenterZ + 0.01 * S);
    animGroup.add(seatCushion);
    baseGroup.push(seatCushion);

    const seatPiping = makeMesh(
        'throne_seat_front_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW - 0.02 * S, 0.022 * S, 0.024 * S, 0.008 * S, 2, 2.5)),
        matGold
    );
    seatPiping.position.set(0, deckY + L.deckThick * 0.35, seatCenterZ + L.seatD * 0.5 + 0.016 * S);
    animGroup.add(seatPiping);

    // 5. Massive Dwarven Armrests with Recessed Side Panels & Sculpted Ram-Horn Scrolls
    const armTotalH = (L.seatH + L.armH) - L.plinthTopY;
    const armCenterY = L.plinthTopY + armTotalH * 0.5 - 0.008 * S;
    const armCenterX = L.seatW * 0.5 + L.armW * 0.5 - 0.01 * S;
    const armCapY = L.seatH + L.armH;
    const armFrontZ = seatCenterZ + L.armD * 0.5;
    const armRearZ = seatCenterZ - L.armD * 0.5;

    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * armCenterX;

        const armBlock = markNamedPart(makeMesh(
            `throne_arm_pier_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armW, armTotalH, L.armD, 0.018 * S, 2, L.smooth)),
            matStone
        ));
        armBlock.position.set(ax, armCenterY, seatCenterZ);
        animGroup.add(armBlock);
        baseGroup.push(armBlock);

        // Recessed geometric exterior side panel using native +/-x upAxis
        const sideRecess = makeMesh(
            `throne_arm_recess_${tag}`,
            makeRecessedPanel(0.036 * S, armTotalH * 0.62, L.armD * 0.64, 0.028 * S, 0.020 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matStoneDark
        );
        sideRecess.position.set(ax + sgn * (L.armW * 0.5 + 0.008 * S), armCenterY - 0.02 * S, seatCenterZ);
        animGroup.add(sideRecess);

        // Glowing rune bar inset inside armrest side panel
        const armRune = makeMesh(
            `throne_arm_rune_${tag}`,
            makeRoundedBox(0.012 * S, 0.024 * S, L.armD * 0.36, 0.004 * S, 1, 2.5),
            matRune, false
        );
        armRune.position.set(ax + sgn * (L.armW * 0.5 + 0.010 * S), armCenterY - 0.02 * S, seatCenterZ);
        animGroup.add(armRune);

        // Top sculpted gold-trimmed stone armrest cap
        const armCap = markNamedPart(makeMesh(
            `throne_arm_cap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armW + 0.045 * S, 0.052 * S, L.armD + 0.04 * S, 0.016 * S, 2, 2.4)),
            matStoneDark
        ));
        armCap.position.set(ax, armCapY + 0.018 * S, seatCenterZ + 0.01 * S);
        animGroup.add(armCap);

        const armGoldBand = makeMesh(
            `throne_arm_gold_band_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armW + 0.056 * S, 0.020 * S, L.armD * 0.78, 0.006 * S, 1, 2.4)),
            matGold
        );
        armGoldBand.position.set(ax, armCapY + 0.016 * S, seatCenterZ + 0.01 * S);
        animGroup.add(armGoldBand);

        // Sculpted curled dwarven ram-horn front finial
        const hornPts = [
            [ax, armCapY + 0.01 * S, armFrontZ - 0.03 * S],
            [ax, armCapY - 0.01 * S, armFrontZ + 0.07 * S],
            [ax + sgn * 0.015 * S, armCapY - 0.09 * S, armFrontZ + 0.11 * S],
            [ax + sgn * 0.024 * S, armCapY - 0.17 * S, armFrontZ + 0.06 * S],
            [ax + sgn * 0.020 * S, armCapY - 0.15 * S, armFrontZ - 0.01 * S]
        ];
        const horn = markNamedPart(makeMesh(
            `throne_arm_horn_${tag}`,
            makeTaperedTube(hornPts, [0.048 * S, 0.042 * S, 0.032 * S, 0.022 * S, 0.014 * S], 14, 10, { capEnds: true }),
            matGold
        ));
        animGroup.add(horn);

        // Iron strapping rivets on front face of armrest pier
        for (const ry of [0.28 * S, 0.50 * S, 0.70 * S]) {
            const riv = makeMesh(`throne_arm_rivet_${tag}_${Math.round(ry * 100)}`, rivetGeo, matGold);
            riv.position.set(ax, ry, armFrontZ + 0.004 * S);
            animGroup.add(riv);
        }
    }

    // Hero Asymmetry: Royal ceremonial scroll holder mounted on right (-X) armrest exterior
    const scrollX = -(armCenterX + L.armW * 0.5 + 0.042 * S);
    const scrollHolder = markNamedPart(makeMesh(
        'throne_side_scroll_bracket',
        bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.12 * S, 0.24 * S, 0.010 * S, 2, 2.4)),
        matIron
    ));
    scrollHolder.position.set(scrollX + 0.018 * S, armCenterY + 0.06 * S, seatCenterZ + 0.06 * S);
    animGroup.add(scrollHolder);

    const scrollGeo = makeLatheProfile([
        [0, -0.14 * S], [0.028 * S, -0.14 * S], [0.028 * S, 0.14 * S], [0, 0.14 * S]
    ], 10);
    const scrollRoll = markNamedPart(makeMesh('throne_royal_scroll', scrollGeo, matParchment));
    scrollRoll.rotation.set(Math.PI * 0.5, 0.05, 0.04);
    scrollRoll.position.set(scrollX - 0.008 * S, armCenterY + 0.06 * S, seatCenterZ + 0.06 * S);
    const scrollSeal = makeMesh('throne_scroll_seal', makeRoundedBox(0.014 * S, 0.062 * S, 0.034 * S, 0.005 * S, 1, 2.5), matGold);
    scrollSeal.position.set(scrollX - 0.028 * S, armCenterY + 0.06 * S, seatCenterZ + 0.06 * S);
    animGroup.add(scrollRoll, scrollSeal);
    scrollGeo.dispose();

    // 6. Towering Stepped Dwarven Backrest Stele + Crown Crest + Medallion Decal
    const backBaseY = L.plinthTopY - 0.01 * S;
    const steleH = L.backH - backBaseY;
    const bw = L.backW * 0.5;
    const stelePts = [
        [-bw, 0],
        [bw, 0],
        [bw, steleH * 0.62],
        [bw * 0.84, steleH * 0.72],
        [bw * 0.84, steleH * 0.86],
        [bw * 0.56, steleH * 0.96],
        [bw * 0.32, steleH],
        [-bw * 0.32, steleH],
        [-bw * 0.56, steleH * 0.96],
        [-bw * 0.84, steleH * 0.86],
        [-bw * 0.84, steleH * 0.72],
        [-bw, steleH * 0.62]
    ];
    const backStele = markNamedPart(makeMesh(
        'throne_back_stele',
        bakeConvexEdgeHighlight(makeBeveledExtrude(stelePts, L.backThick, 0.018 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.012 * S })),
        matStone
    ));
    backStele.position.set(0, backBaseY, L.backZ);
    animGroup.add(backStele);

    const backFrontZ = L.backZ + L.backThick * 0.5;
    const backRearZ = L.backZ - L.backThick * 0.5;

    // Front recessed gothic-dwarven stone bay
    const frontBayH = steleH * 0.56;
    const frontBay = makeMesh(
        'throne_back_front_bay',
        makeRecessedPanel(L.backW * 0.76, frontBayH, 0.042 * S, 0.042 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' }),
        matStoneDark
    );
    frontBay.position.set(0, L.seatH + frontBayH * 0.5 - 0.02 * S, backFrontZ + 0.012 * S);
    animGroup.add(frontBay);

    // Tufted lumbar velvet backrest cushion
    const backCushionH = Math.min(0.62 * S, frontBayH * 0.64);
    const backCushion = markNamedPart(makeMesh(
        'throne_back_cushion',
        makeRoundedBox(L.seatW * 0.78, backCushionH, 0.075 * S, 0.028 * S, 3, 2.2),
        matVelvet
    ));
    backCushion.position.set(0, L.seatH + backCushionH * 0.5 + 0.03 * S, backFrontZ + 0.045 * S);
    animGroup.add(backCushion);

    // Gold tufting buttons on velvet backrest
    for (const bx of [-0.15 * S, 0, 0.15 * S]) {
        for (const by of [-0.10 * S, 0.10 * S]) {
            const btn = makeMesh(`throne_tuft_${Math.round((bx + 1) * 100)}_${Math.round((by + 1) * 100)}`, rivetGeo, matGold);
            btn.position.set(bx, L.seatH + backCushionH * 0.5 + 0.03 * S + by, backFrontZ + 0.082 * S);
            animGroup.add(btn);
        }
    }

    // Upper hammered-gold circular medallion + 512px Dwarven Runic Anvil Crest decal
    const rMed = 0.17 * S;
    const medGeo = makeLatheProfile([
        [0, -0.020 * S], [rMed, -0.020 * S], [rMed * 1.04, 0], [rMed * 0.94, 0.022 * S], [0, 0.022 * S]
    ], 18);
    const medallion = markNamedPart(makeMesh('throne_crest_medallion', medGeo, matGold));
    medallion.rotation.x = Math.PI * 0.5;
    const medY = Math.min(L.backH - 0.25 * S, L.seatH + backCushionH + 0.27 * S);
    medallion.position.set(0, medY, backFrontZ + 0.018 * S);
    animGroup.add(medallion);
    medGeo.dispose();

    const decalD = rMed * 1.72;
    mountSurfaceDecal('throne_crest_decal', medallion, matCrestDecal, [decalD, decalD], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // Flanking vertical gold rune pilasters on backrest
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pilaster = makeMesh(
            `throne_back_pilaster_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, steleH * 0.68, 0.055 * S, 0.010 * S, 2, 2.4)),
            matGold
        );
        pilaster.position.set(sgn * (L.backW * 0.44), backBaseY + steleH * 0.42, backFrontZ + 0.016 * S);
        animGroup.add(pilaster);

        const runeStrip = makeMesh(
            `throne_back_rune_strip_${tag}`,
            makeRoundedBox(0.018 * S, steleH * 0.46, 0.012 * S, 0.004 * S, 1, 2.5),
            matRune, false
        );
        runeStrip.position.set(sgn * (L.backW * 0.44), backBaseY + steleH * 0.44, backFrontZ + 0.044 * S);
        animGroup.add(runeStrip);
    }

    // Crowning Forged-Gold Dwarven Anvil & Twin-Peak Crown Crest atop the stele
    const crownPts = [
        [-0.24 * S, 0], [0.24 * S, 0],
        [0.30 * S, 0.14 * S], [0.16 * S, 0.10 * S],
        [0.09 * S, 0.20 * S], [0, 0.14 * S],
        [-0.09 * S, 0.20 * S], [-0.16 * S, 0.10 * S],
        [-0.30 * S, 0.14 * S]
    ];
    const crownCrest = markNamedPart(makeMesh(
        'throne_crown_crest',
        bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.09 * S, 0.012 * S, { axis: 'z', bevelSegments: 2 })),
        matGold
    ));
    crownCrest.position.set(0, L.backH - 0.025 * S, L.backZ + 0.01 * S);
    animGroup.add(crownCrest);

    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0));
    const crownGem = markNamedPart(makeMesh('throne_crown_gem', gemGeo, matGem));
    crownGem.scale.set(0.85, 1.25, 0.65);
    crownGem.position.set(0, L.backH + 0.065 * S, L.backZ + 0.062 * S);
    animGroup.add(crownGem);

    // 7. Monumental Back-3/4 Architectural Detail (Rear Buttresses, Recessed Rune Vault, Iron X-Braces)
    const rearBay = markNamedPart(makeMesh(
        'throne_rear_recess_bay',
        makeRecessedPanel(L.backW * 0.62, steleH * 0.54, 0.040 * S, 0.036 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' }),
        matStoneDark
    ));
    rearBay.position.set(0, backBaseY + steleH * 0.44, backRearZ - 0.012 * S);
    animGroup.add(rearBay);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const buttressPts = [
            [0, 0], [0.22 * S, 0], [0.16 * S, steleH * 0.42], [0.06 * S, steleH * 0.72], [0, steleH * 0.72]
        ];
        const buttress = markNamedPart(makeMesh(
            `throne_rear_buttress_${tag}`,
            bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.11 * S, 0.012 * S, { axis: 'x', bevelSegments: 2 })),
            matStoneDark
        ));
        buttress.rotation.y = Math.PI;
        buttress.position.set(sgn * (L.backW * 0.36), backBaseY, backRearZ + 0.02 * S);
        animGroup.add(buttress);
    }

    // Rear forged-iron X-bracing straps & clan boss
    const braceZ = backRearZ - 0.016 * S;
    const braceY0 = backBaseY + steleH * 0.22;
    const braceY1 = backBaseY + steleH * 0.64;
    makeStrutBetween('throne_rear_brace_a', [-L.backW * 0.26, braceY0, braceZ], [L.backW * 0.26, braceY1, braceZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.01 * S });
    makeStrutBetween('throne_rear_brace_b', [L.backW * 0.26, braceY0, braceZ - 0.012 * S], [-L.backW * 0.26, braceY1, braceZ - 0.012 * S], 0.016 * S, matIron, { parent: animGroup, embed: 0.01 * S });

    const rearBoss = makeMesh('throne_rear_clan_boss', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.036 * S, 0.014 * S, 2, 2.4)), matGold);
    rearBoss.rotation.z = Math.PI * 0.25;
    rearBoss.position.set(0, (braceY0 + braceY1) * 0.5, braceZ - 0.012 * S);
    animGroup.add(rearBoss);

    // 8. Optional Structure Knob: Twin Flanking Dwarven Rune-Brazier Pillars (hasBraziers)
    if (L.hasBraziers) {
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.055 * S, 0], [0.068 * S, 0.04 * S],
            [0.125 * S, 0.12 * S], [0.132 * S, 0.145 * S],
            [0.105 * S, 0.145 * S], [0.085 * S, 0.085 * S], [0, 0.085 * S]
        ], 14);
        const emberGeo = makeSmoothBlob(0.082 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.0, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 42 });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (armCenterX + 0.02 * S);
            const bz = armRearZ + 0.08 * S;
            const postH = 0.42 * S;

            const post = markNamedPart(makeMesh(
                `throne_brazier_post_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, postH, 0.12 * S, 0.014 * S, 2, L.smooth)),
                matStoneDark
            ));
            post.position.set(bx, armCapY + postH * 0.5 + 0.01 * S, bz);
            animGroup.add(post);

            const collar = makeMesh(
                `throne_brazier_collar_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.034 * S, 0.145 * S, 0.008 * S, 2, 2.4)),
                matGold
            );
            collar.position.set(bx, armCapY + postH + 0.015 * S, bz);
            animGroup.add(collar);

            const bowl = markNamedPart(makeMesh(`throne_brazier_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(bx, armCapY + postH + 0.025 * S, bz);
            animGroup.add(bowl);

            const ember = makeMesh(`throne_brazier_embers_${tag}`, emberGeo, matRune, false);
            ember.position.set(bx, armCapY + postH + 0.135 * S, bz);
            animGroup.add(ember);

            addSocket(`brazier_fx_${tag}`, animGroup, [bx, armCapY + postH + 0.18 * S, bz], [0, 0, 0], { accepts: ['vfx_status'] });
        }
        bowlGeo.dispose();
        emberGeo.dispose();
    }

    rivetGeo.dispose();

    // 9. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatH, seatCenterZ + 0.04 * S], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver', 'prop_small']
    });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.48], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('slot_1', animGroup, [0, L.backH + 0.16 * S, L.backZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(baseGroup, { name: 'col_throne_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([backStele, crownCrest], { name: 'col_throne_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([drawerBox, drawerFront], { name: 'col_throne_vault_drawer', type: 'box', parentNode: drawerOff, layer: 'mechanism' });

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