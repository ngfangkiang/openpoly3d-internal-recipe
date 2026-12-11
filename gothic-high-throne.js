// Asset: gothic_high_throne | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism (prismatic under-seat reliquary drawer)
// Style: vinyl_chibi royal gothic high-back throne with tufted velvet, lancet arch & optional candelabra

export const meta = {
    id: 'gothic_high_throne',
    name: 'Gothic High Throne',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_throne', 'openable_drawer', 'royal_furniture'],
    sceneTags: ['throne', 'gothic', 'chair', 'royal', 'castle', 'furniture', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_ebony', options: ['crimson_ebony', 'obsidian_gold', 'amethyst_silver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        backHeight: { type: 'number', group: 'proportion', default: 1.92, min: 1.52, max: 2.28, step: 0.10 },
        hasCandelabra: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.12, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Ebony Sovereign', values: { colorway: 'crimson_ebony', accentColor: '', backHeight: 1.92, hasCandelabra: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Chapel Chair', values: { colorway: 'amethyst_silver', accentColor: '', backHeight: 1.52, hasCandelabra: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Cathedral Throne', values: { colorway: 'obsidian_gold', accentColor: '', backHeight: 2.28, hasCandelabra: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Vigil', values: { colorway: 'crimson_ebony', accentColor: '#FF9E2C', backHeight: 2.02, hasCandelabra: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amethyst Court Seat', values: { colorway: 'amethyst_silver', accentColor: '#C06CFF', backHeight: 1.72, hasCandelabra: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_candelabra_stand', 'medieval_oak_banquet_table', 'royal_velvet_footstool', 'ornate_gothic_bookshelf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_ebony', 'obsidian_gold', 'amethyst_silver'], 'crimson_ebony');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const backHeight = clamp(options.backHeight, 1.52, 2.28, 1.92);
    const hasCandelabra = options.hasCandelabra !== undefined ? Boolean(options.hasCandelabra) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, backHeight, hasCandelabra, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_ebony: {
            wood: '#3E2B23', stone: '#5A5E68', velvet: '#8E1E2D',
            iron: '#2F343D', gold: '#D4A24C', wax: '#F2E8D5',
            glow: '#FF9E2C', crestBg: '#5C1420'
        },
        obsidian_gold: {
            wood: '#272930', stone: '#494E58', velvet: '#1F3A5F',
            iron: '#22262E', gold: '#E0B254', wax: '#EFE6D2',
            glow: '#FFB347', crestBg: '#162844'
        },
        amethyst_silver: {
            wood: '#3C3246', stone: '#686A76', velvet: '#5C2C78',
            iron: '#393E4A', gold: '#C4CDD8', wax: '#F4F1FA',
            glow: '#C06CFF', crestBg: '#3D1D54'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_ebony;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: 0.78 * S,
        seatD: 0.68 * S,
        seatTopY: 0.48 * S,
        deckThick: 0.062 * S,
        cushionH: 0.095 * S,
        apronH: 0.165 * S,
        legTopY: 0.385 * S,
        rLegBase: 0.048 * S,
        rLegNeck: 0.030 * S,
        armH: 0.73 * S,
        armW: 0.088 * S,
        backH: backHeight * S,
        backW: 0.74 * S,
        backThick: 0.078 * S,
        backZ: -0.30 * S,
        pillarX: 0.36 * S,
        rPillar: 0.044 * S,
        pillarTopY: (backHeight - 0.24) * S,
        drawerW: 0.50 * S,
        drawerH: 0.125 * S,
        drawerD: 0.50 * S,
        drawerStroke: 0.30 * S,
        rCrest: 0.125 * S
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
    const matWood = makeMat('mat_throne_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
    });
    const matStone = makeMat('mat_throne_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matVelvet = makeMat('mat_throne_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_throne_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
    });
    const matGold = makeMat('mat_throne_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matWax = makeMat('mat_throne_wax', 'secondary_trim', {
        color: pal.wax, roughness: 0.46, metalness: 0.02
    });
    const matFlame = makeMat('mat_throne_flame', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_throne_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg, primaryColor: pal.gold, accentColor: '#FFF6E5', transparentBg: false
        });
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 512, roughness: 0.34, metalness: 0.32, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_ebony;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_throne_wood) matByName.mat_throne_wood.color.set(p.wood);
        if (matByName.mat_throne_stone) matByName.mat_throne_stone.color.set(p.stone);
        if (matByName.mat_throne_velvet) matByName.mat_throne_velvet.color.set(p.velvet);
        if (matByName.mat_throne_iron) matByName.mat_throne_iron.color.set(p.iron);
        if (matByName.mat_throne_gold) matByName.mat_throne_gold.color.set(p.gold);
        if (matByName.mat_throne_wax) matByName.mat_throne_wax.color.set(p.wax);
        if (matByName.mat_throne_flame) {
            matByName.mat_throne_flame.color.set(g);
            setDayEmissive(matByName.mat_throne_flame, g, 0.32);
            setNightEmissive(matByName.mat_throne_flame, g, 1.65);
        }
    });

    const baseGroup = makeGroup('throne_base_assembly');
    const backGroup = makeGroup('throne_back_assembly');
    animGroup.add(baseGroup, backGroup);

    const deckY = L.seatTopY - L.cushionH - L.deckThick * 0.5 + 0.014 * S;
    const apronY = deckY - L.deckThick * 0.5 - L.apronH * 0.5 + 0.012 * S;
    const frontLegZ = L.seatD * 0.5 - 0.075 * S;
    const rearLegZ = L.backZ;

    // ---- 1. Turned Gothic Legs, Ferrules & Perimeter Stretchers ----
    const legGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBase, 0],
        [L.rLegBase * 0.96, 0.045 * S],
        [L.rLegNeck, 0.095 * S],
        [L.rLegBase * 0.88, 0.175 * S],
        [L.rLegNeck * 1.05, 0.255 * S],
        [L.rLegBase * 0.92, L.legTopY],
        [0, L.legTopY]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBase * 1.08, 0],
        [L.rLegBase * 1.04, 0.052 * S],
        [L.rLegNeck * 1.04, 0.075 * S],
        [0, 0.075 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const lx = sx * L.pillarX;
        for (const [zTag, lz] of [['f', frontLegZ], ['b', rearLegZ]]) {
            const leg = markNamedPart(makeMesh(`throne_leg_${sideTag}_${zTag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`throne_ferrule_${sideTag}_${zTag}`, ferruleGeo, matGold);
            fer.position.set(lx, 0, lz);
            baseGroup.add(leg, fer);
        }
        makeStrutBetween(
            `throne_stretcher_${sideTag}`,
            [lx, 0.13 * S, rearLegZ],
            [lx, 0.13 * S, frontLegZ],
            0.020 * S, matWood, { parent: baseGroup, embed: 0.018 * S }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    makeStrutBetween('throne_stretcher_rear', [-L.pillarX, 0.13 * S, rearLegZ], [L.pillarX, 0.13 * S, rearLegZ], 0.022 * S, matWood, { parent: baseGroup, embed: 0.018 * S });
    makeStrutBetween('throne_stretcher_mid', [-L.pillarX, 0.13 * S, 0.02 * S], [L.pillarX, 0.13 * S, 0.02 * S], 0.018 * S, matIron, { parent: baseGroup, embed: 0.018 * S });
    const stretcherBoss = makeMesh('throne_stretcher_boss', makeLatheProfile([[0, -0.026 * S], [0.038 * S, 0], [0, 0.026 * S]], 8), matGold);
    stretcherBoss.position.set(0, 0.13 * S, 0.02 * S);
    baseGroup.add(stretcherBoss);

    // ---- 2. Seat Apron Box & Secret Prismatic Reliquary Drawer ----
    const apronBack = makeMesh('throne_apron_back', makeRecessedPanel(L.seatW - 0.10 * S, L.apronH, 0.048 * S, 0.026 * S, 0.018 * S, 0.006 * S), matWood);
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, rearLegZ + 0.01 * S);
    baseGroup.add(apronBack);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = makeMesh(
            `throne_apron_side_${tag}`,
            makeRecessedPanel(0.046 * S, L.apronH, L.seatD - 0.12 * S, 0.024 * S, 0.016 * S, 0.006 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matWood
        );
        sideApron.position.set(sx * (L.seatW * 0.5 - 0.055 * S), apronY, 0.01 * S);
        baseGroup.add(sideApron);
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_reliquary_pivot', animGroup, [0, apronY, frontLegZ - 0.015 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'throne_reliquary_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerLining = makeMesh('throne_reliquary_lining', makeRoundedBox(L.drawerW - 0.055 * S, 0.014 * S, L.drawerD - 0.055 * S, 0.005 * S, 1, 2.4), matVelvet);
    drawerLining.position.set(0, -L.drawerH * 0.32, -L.drawerD * 0.5);
    const drawerFront = makeMesh('throne_reliquary_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.016 * S, 0.028 * S, 0.008 * S, 2, smooth)), matWood);
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerEscutcheon = makeMesh('throne_reliquary_escutcheon', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.058 * S, 0.012 * S, 0.005 * S, 1, 2.5)), matGold);
    drawerEscutcheon.position.set(0, 0, 0.026 * S);
    const pullRingGeo = makeLatheProfile([[0, -0.008 * S], [0.026 * S, -0.008 * S], [0.026 * S, 0.008 * S], [0, 0.008 * S]], 10);
    const drawerPull = makeMesh('throne_reliquary_pull', pullRingGeo, matIron);
    drawerPull.rotation.x = Math.PI * 0.5;
    drawerPull.position.set(0, -0.006 * S, 0.036 * S);
    pullRingGeo.dispose();
    drawerOff.add(drawerBox, drawerLining, drawerFront, drawerEscutcheon, drawerPull);

    // ---- 3. Seat Deck, Stepped Gold Molding & Tufted Velvet Cushion ----
    const seatDeck = markNamedPart(makeMesh('throne_seat_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.deckThick, L.seatD, 0.018 * S, 2, smooth)), matWood));
    seatDeck.position.set(0, deckY, 0.015 * S);
    const seatTrim = makeMesh('throne_seat_gold_trim', makeRoundedBox(L.seatW + 0.016 * S, 0.018 * S, L.seatD + 0.016 * S, 0.008 * S, 2, 2.5), matGold);
    seatTrim.position.set(0, deckY + L.deckThick * 0.34, 0.015 * S);
    const seatCushion = markNamedPart(makeMesh(
        'throne_seat_cushion',
        makeRoundedBox(L.seatW - 0.11 * S, L.cushionH, L.seatD - 0.09 * S, 0.040 * S, 3, 2.2),
        matVelvet
    ));
    seatCushion.position.set(0, L.seatTopY - L.cushionH * 0.5, 0.025 * S);
    baseGroup.add(seatDeck, seatTrim, seatCushion);

    const tuftGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const tx of [-0.18 * S, 0, 0.18 * S]) {
        for (const tz of [-0.10 * S, 0.13 * S]) {
            const tuft = makeMesh(`throne_seat_tuft_${tx > 0 ? 'l' : tx < 0 ? 'r' : 'c'}_${tz > 0 ? 'f' : 'b'}`, tuftGeo, matGold);
            tuft.scale.set(1, 0.55, 1);
            tuft.position.set(tx, L.seatTopY - 0.002 * S, tz);
            baseGroup.add(tuft);
        }
    }

    // ---- 4. Sculpted Gothic Armrests, Balusters & Side Tracery Panels ----
    const armPostGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [0.026 * S, 0.08 * S],
        [0.034 * S, 0.17 * S],
        [0.025 * S, 0.25 * S],
        [0.038 * S, L.armH - deckY - 0.02 * S],
        [0, L.armH - deckY - 0.02 * S]
    ], 10);
    const finialVoluteGeo = makeLatheProfile([
        [0, -0.024 * S],
        [0.042 * S, -0.014 * S],
        [0.048 * S, 0.004 * S],
        [0.034 * S, 0.024 * S],
        [0, 0.034 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ax = sx * L.pillarX;
        const armPost = markNamedPart(makeMesh(`throne_arm_post_${tag}`, armPostGeo, matWood));
        armPost.position.set(ax, deckY + 0.01 * S, frontLegZ);

        const armBeam = markNamedPart(makeMesh(
            `throne_arm_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armW, 0.056 * S, L.seatD + 0.05 * S, 0.018 * S, 2, smooth)),
            matWood
        ));
        armBeam.position.set(ax, L.armH, 0.015 * S);

        const armPad = makeMesh(`throne_arm_pad_${tag}`, makeRoundedBox(L.armW * 0.72, 0.028 * S, L.seatD * 0.56, 0.012 * S, 2, 2.2), matVelvet);
        armPad.position.set(ax, L.armH + 0.034 * S, 0.01 * S);

        const armScroll = makeMesh(`throne_arm_scroll_${tag}`, finialVoluteGeo, matGold);
        armScroll.rotation.x = Math.PI * 0.5;
        armScroll.position.set(ax, L.armH + 0.006 * S, frontLegZ + 0.055 * S);

        const sidePanelH = (L.armH - deckY) - 0.07 * S;
        const sidePanel = makeMesh(
            `throne_arm_panel_${tag}`,
            makeRecessedPanel(0.036 * S, sidePanelH, L.seatD - 0.14 * S, 0.024 * S, 0.012 * S, 0.006 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matStone
        );
        sidePanel.position.set(ax, deckY + 0.025 * S + sidePanelH * 0.5, 0.0);
        baseGroup.add(armPost, armBeam, armPad, armScroll, sidePanel);
    }
    armPostGeo.dispose();
    finialVoluteGeo.dispose();

    // ---- 5. Soaring Gothic Cathedral Backrest, Twin Spires & Lancet Arch ----
    const pillarLen = L.pillarTopY - (deckY - 0.02 * S);
    const pillarGeo = makeLatheProfile([
        [0, 0],
        [L.rPillar * 1.15, 0],
        [L.rPillar, 0.08 * S],
        [L.rPillar * 0.92, pillarLen * 0.55],
        [L.rPillar * 1.12, pillarLen * 0.60],
        [L.rPillar * 0.88, pillarLen * 0.94],
        [L.rPillar * 1.18, pillarLen],
        [0, pillarLen]
    ], 8);
    const spireGeo = makeLatheProfile([
        [0, 0],
        [L.rPillar * 1.25, 0],
        [L.rPillar * 1.05, 0.045 * S],
        [L.rPillar * 0.72, 0.13 * S],
        [L.rPillar * 0.32, 0.24 * S],
        [0.014 * S, 0.30 * S],
        [0.026 * S, 0.335 * S],
        [0, 0.365 * S]
    ], 8);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * L.pillarX;
        const pillar = markNamedPart(makeMesh(`throne_pillar_${tag}`, pillarGeo, matWood));
        pillar.position.set(px, deckY - 0.02 * S, L.backZ);
        const spire = markNamedPart(makeMesh(`throne_spire_${tag}`, spireGeo, matGold));
        spire.position.set(px, L.pillarTopY - 0.01 * S, L.backZ);
        backGroup.add(pillar, spire);
    }
    pillarGeo.dispose();
    spireGeo.dispose();

    // Pointed Gothic Ogival Backboard
    const archBotY = deckY;
    const archSpringY = L.pillarTopY - 0.16 * S;
    const archPeakY = L.backH;
    const hw = L.backW * 0.5;
    const archPts = [
        [-hw, archBotY],
        [hw, archBotY],
        [hw, archSpringY],
        [hw * 0.88, archSpringY + (archPeakY - archSpringY) * 0.34],
        [hw * 0.54, archSpringY + (archPeakY - archSpringY) * 0.72],
        [0, archPeakY],
        [-hw * 0.54, archSpringY + (archPeakY - archSpringY) * 0.72],
        [-hw * 0.88, archSpringY + (archPeakY - archSpringY) * 0.34],
        [-hw, archSpringY]
    ];
    const backArch = markNamedPart(makeMesh(
        'throne_back_arch',
        bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.backThick, 0.016 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.015 * S })),
        matWood
    ));
    backArch.position.set(0, 0, L.backZ);
    backGroup.add(backArch);

    // Gilded Gothic Lancet Trim Arch (stepped forward cleanly by 0.012*S)
    const innerHw = hw * 0.78;
    const trimPts = [
        [-innerHw, archBotY + 0.08 * S],
        [innerHw, archBotY + 0.08 * S],
        [innerHw, archSpringY - 0.02 * S],
        [innerHw * 0.82, archSpringY + (archPeakY - archSpringY) * 0.32],
        [innerHw * 0.44, archSpringY + (archPeakY - archSpringY) * 0.68],
        [0, archPeakY - 0.09 * S],
        [-innerHw * 0.44, archSpringY + (archPeakY - archSpringY) * 0.68],
        [-innerHw * 0.82, archSpringY + (archPeakY - archSpringY) * 0.32],
        [-innerHw, archSpringY - 0.02 * S]
    ];
    const lancetInlay = makeMesh(
        'throne_lancet_inlay',
        makeBeveledExtrude(trimPts, 0.024 * S, 0.008 * S, { axis: 'z', bevelSegments: 2 }),
        matStone
    );
    lancetInlay.position.set(0, 0, L.backZ + L.backThick * 0.5 + 0.006 * S);
    backGroup.add(lancetInlay);

    // Velvet Tufted Back Cushion
    const backCushH = Math.max(0.56 * S, archSpringY - L.seatTopY - 0.08 * S);
    const backCushY = L.seatTopY + backCushH * 0.5 + 0.02 * S;
    const backCushion = markNamedPart(makeMesh(
        'throne_back_cushion',
        makeRoundedBox(L.backW * 0.68, backCushH, 0.078 * S, 0.032 * S, 3, 2.2),
        matVelvet
    ));
    backCushion.position.set(0, backCushY, L.backZ + L.backThick * 0.5 + 0.042 * S);
    backGroup.add(backCushion);

    for (const bx of [-0.14 * S, 0.14 * S]) {
        for (const byFrac of [-0.26, 0.0, 0.26]) {
            const bTuft = makeMesh(`throne_back_tuft_${bx > 0 ? 'l' : 'r'}_${Math.round((byFrac + 1) * 10)}`, tuftGeo, matGold);
            bTuft.scale.set(1, 1, 0.55);
            bTuft.position.set(bx, backCushY + backCushH * byFrac, L.backZ + L.backThick * 0.5 + 0.079 * S);
            backGroup.add(bTuft);
        }
    }
    tuftGeo.dispose();

    // Crown Finial & Glowing Royal Cabochon Gem at Apex
    const apexFinial = markNamedPart(makeMesh(
        'throne_apex_finial',
        makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.036 * S, 0.055 * S], [0.048 * S, 0.095 * S],
            [0.020 * S, 0.175 * S], [0, 0.215 * S]
        ], 8),
        matGold
    ));
    apexFinial.position.set(0, L.backH - 0.015 * S, L.backZ);
    const apexGem = makeMesh('throne_apex_gem', new THREE.OctahedronGeometry(0.034 * S, 1), matFlame);
    apexGem.position.set(0, L.backH + 0.072 * S, L.backZ + 0.032 * S);
    backGroup.add(apexFinial, apexGem);

    // Heraldic Medallion Plaque & 512px Circle Decal
    const crestY = archSpringY + (archPeakY - archSpringY) * 0.36;
    const crestBezel = markNamedPart(makeMesh(
        'throne_crest_bezel',
        makeLatheProfile([
            [0, -0.016 * S], [L.rCrest * 1.08, -0.016 * S],
            [L.rCrest * 1.12, 0.008 * S], [L.rCrest * 0.98, 0.018 * S], [0, 0.018 * S]
        ], 16),
        matGold
    ));
    crestBezel.rotation.x = Math.PI * 0.5;
    mountOnBounds(crestBezel, lancetInlay, '+z', 0.004 * S, [0, crestY - (archBotY + archPeakY) * 0.44, 0], backGroup);
    crestBezel.position.set(0, crestY, L.backZ + L.backThick * 0.5 + 0.026 * S);
    mountSurfaceDecal('throne_crest_decal', crestBezel, matCrestDecal, [L.rCrest * 1.76, L.rCrest * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: backGroup
    });

    // ---- 6. Back-3/4 Architectural Polish (Wainscoting, Iron X-Bracing & Buttress Ribs) ----
    const rearPanelH = Math.max(0.70 * S, archSpringY - deckY - 0.10 * S);
    const rearPanelY = deckY + 0.06 * S + rearPanelH * 0.5;
    const rearWainscot = markNamedPart(makeMesh(
        'throne_rear_wainscot',
        makeRecessedPanel(L.backW * 0.72, rearPanelH, 0.032 * S, 0.036 * S, 0.016 * S, 0.006 * S),
        matStone
    ));
    rearWainscot.rotation.y = Math.PI;
    rearWainscot.position.set(0, rearPanelY, L.backZ - L.backThick * 0.5 - 0.010 * S);
    backGroup.add(rearWainscot);

    const braceZ = L.backZ - L.backThick * 0.5 - 0.028 * S;
    makeStrutBetween('throne_rear_brace_a', [-L.backW * 0.30, rearPanelY - rearPanelH * 0.38, braceZ], [L.backW * 0.30, rearPanelY + rearPanelH * 0.38, braceZ], 0.012 * S, matIron, { parent: backGroup, embed: 0.010 * S });
    makeStrutBetween('throne_rear_brace_b', [L.backW * 0.30, rearPanelY - rearPanelH * 0.38, braceZ], [-L.backW * 0.30, rearPanelY + rearPanelH * 0.38, braceZ], 0.012 * S, matIron, { parent: backGroup, embed: 0.010 * S });
    const rearBoss = makeMesh('throne_rear_iron_boss', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.022 * S, 0.008 * S, 2, 2.4)), matGold);
    rearBoss.rotation.z = Math.PI * 0.25;
    rearBoss.position.set(0, rearPanelY, braceZ - 0.008 * S);
    backGroup.add(rearBoss);

    // ---- 7. Optional Twin Gothic Wrought-Iron Candelabra Sconces (Structure Knob) ----
    if (hasCandelabra) {
        const sconceY = L.pillarTopY * 0.76;
        const dripPanGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.056 * S, 0.022 * S],
            [0.048 * S, 0.030 * S], [0.018 * S, 0.014 * S], [0, 0.014 * S]
        ], 10);
        const candleGeo = makeLatheProfile([
            [0, 0], [0.021 * S, 0], [0.020 * S, 0.125 * S], [0.016 * S, 0.140 * S], [0, 0.140 * S]
        ], 10);
        const flameGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0.018 * S], [0.011 * S, 0.042 * S], [0, 0.068 * S]
        ], 8);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const anchorX = sx * (L.pillarX + L.rPillar * 0.65);
            const tipX = sx * (L.pillarX + 0.185 * S);
            const tipZ = L.backZ + 0.075 * S;

            const bracketGeo = makeTaperedTube([
                [anchorX, sconceY - 0.09 * S, L.backZ],
                [anchorX + sx * 0.07 * S, sconceY - 0.08 * S, L.backZ + 0.03 * S],
                [tipX, sconceY - 0.01 * S, tipZ],
                [tipX, sconceY + 0.015 * S, tipZ]
            ], [0.014 * S, 0.011 * S, 0.010 * S, 0.012 * S], 12, 8);
            const bracket = markNamedPart(makeMesh(`throne_sconce_arm_${tag}`, bracketGeo, matIron));

            const pan = makeMesh(`throne_sconce_pan_${tag}`, dripPanGeo, matGold);
            pan.position.set(tipX, sconceY + 0.012 * S, tipZ);

            const tilt = (rand() - 0.5) * 0.05;
            const candle = markNamedPart(makeMesh(`throne_candle_${tag}`, candleGeo, matWax));
            candle.position.set(tipX, sconceY + 0.024 * S, tipZ);
            candle.rotation.z = tilt;

            const flame = markNamedPart(makeMesh(`throne_candle_flame_${tag}`, flameGeo, matFlame, false));
            flame.position.set(tipX - Math.sin(tilt) * 0.145 * S, sconceY + 0.166 * S, tipZ);
            backGroup.add(bracket, pan, candle, flame);
        }
        dripPanGeo.dispose();
        candleGeo.dispose();
        flameGeo.dispose();
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.04 * S], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver', 'prop_small']
    });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.48], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });

    addAutoCollider(baseGroup, { name: 'col_throne_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backGroup, { name: 'col_throne_back', type: 'box', parentNode: animGroup, layer: 'prop' });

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