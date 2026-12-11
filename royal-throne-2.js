// Asset: royal_throne | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Style: vinyl_chibi
// Features: High-back carved sovereign throne, tufted velvet cushion, recessed relic drawer, optional stepped dais & candelabra

export const meta = {
    id: 'royal_throne',
    name: 'Royal Sovereign Throne',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.90, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_throne', 'openable_drawer', 'royal_focal_piece'],
    sceneTags: ['throne', 'royal', 'chair', 'furniture', 'palace', 'interior', 'gilded', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_gold', options: ['crimson_gold', 'obsidian_iron', 'sapphire_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        backHeight: { type: 'number', group: 'proportion', default: 1.68, min: 1.35, max: 2.05, step: 0.10 },
        hasDaisAndCandelabra: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Sovereign',
            values: { colorway: 'crimson_gold', accentColor: '', backHeight: 1.68, hasDaisAndCandelabra: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Chamber Chair',
            values: { colorway: 'sapphire_ivory', accentColor: '', backHeight: 1.35, hasDaisAndCandelabra: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Imperial High Dais',
            values: { colorway: 'crimson_gold', accentColor: '#FF3B6B', backHeight: 2.05, hasDaisAndCandelabra: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Candlelit Audience',
            values: { colorway: 'obsidian_iron', accentColor: '#FF9E2C', backHeight: 1.75, hasDaisAndCandelabra: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Obsidian Council Seat',
            values: { colorway: 'obsidian_iron', accentColor: '#00E5FF', backHeight: 1.55, hasDaisAndCandelabra: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['royal_banquet_table', 'gilded_candelabra_stand', 'palace_velvet_banner', 'crown_relic_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_gold', 'obsidian_iron', 'sapphire_ivory'], 'crimson_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const backHeight = clamp(options.backHeight, 1.35, 2.05, 1.68);
    const hasDaisAndCandelabra = options.hasDaisAndCandelabra !== undefined ? Boolean(options.hasDaisAndCandelabra) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, backHeight, hasDaisAndCandelabra, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_gold: {
            wood: '#5C3420', velvet: '#9E1F2E', gold: '#D8A648',
            iron: '#3A3E48', stone: '#8B857B', gem: '#E02448', glow: '#FF9E2C'
        },
        obsidian_iron: {
            wood: '#2D3038', velvet: '#4A2246', gold: '#B8C4D0',
            iron: '#242830', stone: '#4E5460', gem: '#00C8FF', glow: '#FF9E2C'
        },
        sapphire_ivory: {
            wood: '#7A5434', velvet: '#244C96', gold: '#E0B85A',
            iron: '#4B5362', stone: '#DDD5C5', gem: '#2F88FF', glow: '#FFE082'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const daisH = hasDaisAndCandelabra ? 0.056 * S : 0;
    const L = strictLayout({
        S,
        daisH,
        daisW: 1.48 * S,
        daisD: 1.34 * S,
        seatW: 0.78 * S,
        seatD: 0.68 * S,
        seatDeckY: 0.39 * S,
        seatCushionH: 0.092 * S,
        seatTopY: 0.482 * S,
        apronH: 0.165 * S,
        legBaseY: daisH,
        armH: 0.72 * S,
        armThick: 0.088 * S,
        backW: 0.76 * S,
        backH: backHeight * S,
        backThick: 0.088 * S,
        backZ: -0.29 * S,
        drawerW: 0.46 * S,
        drawerH: 0.115 * S,
        drawerD: 0.46 * S,
        drawerStroke: 0.28 * S,
        hasDaisAndCandelabra
    });

    const matWood = makeMat('mat_throne_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matVelvet = makeMat('mat_throne_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matGold = makeMat('mat_throne_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_throne_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
    });
    const matStone = makeMat('mat_throne_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: 'subtle'
    });
    const matGem = makeMat('mat_throne_gem', 'glass_clear', {
        color: pal.gem, roughness: 0.10, metalness: 0.18,
        clearcoat: 0.85, clearcoatRoughness: 0.08
    });
    const matParchment = makeMat('mat_throne_parchment', 'primary_surface', {
        color: '#F2E5C8', roughness: 0.82, metalness: 0.0
    });
    const matGlow = makeMat('mat_throne_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_throne_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.velvet, primaryColor: pal.gold, accentColor: '#FFF6E5'
        });
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.14)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('REX', w * 0.5, h * 0.78, w * 0.52);
    }, {
        width: 256, height: 256, clipCircle: true,
        roughness: 0.34, metalness: 0.28,
        dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: pal.gold, nightEmissiveIntensity: 0.18
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_throne_wood) matByName.mat_throne_wood.color.set(p.wood);
        if (matByName.mat_throne_velvet) matByName.mat_throne_velvet.color.set(p.velvet);
        if (matByName.mat_throne_gold) matByName.mat_throne_gold.color.set(p.gold);
        if (matByName.mat_throne_iron) matByName.mat_throne_iron.color.set(p.iron);
        if (matByName.mat_throne_stone) matByName.mat_throne_stone.color.set(p.stone);
        if (matByName.mat_throne_gem) matByName.mat_throne_gem.color.set(p.gem);
        if (matByName.mat_throne_glow) {
            matByName.mat_throne_glow.color.set(g);
            setDayEmissive(matByName.mat_throne_glow, g, 0.25);
            setNightEmissive(matByName.mat_throne_glow, g, 1.55);
        }
    });

    const baseColliderTargets = [];
    const backColliderTargets = [];

    // 1. Optional Royal Stepped Dais, Velvet Runner & Flanking Candelabra
    if (L.hasDaisAndCandelabra) {
        const stepLow = markNamedPart(makeMesh(
            'throne_dais_lower',
            makeRoundedBox(L.daisW, 0.030 * S, L.daisD, 0.010 * S, 2, 2.4),
            matStone
        ));
        stepLow.position.set(0, 0.015 * S, 0.04 * S);

        const stepHigh = markNamedPart(makeMesh(
            'throne_dais_upper',
            makeRoundedBox(L.daisW - 0.20 * S, 0.028 * S, L.daisD - 0.20 * S, 0.010 * S, 2, 2.4),
            matStone
        ));
        stepHigh.position.set(0, 0.042 * S, -0.01 * S);

        const runnerTop = makeMesh(
            'throne_carpet_runner_top',
            makeRoundedBox(0.68 * S, 0.010 * S, L.daisD - 0.16 * S, 0.004 * S, 1, 2.5),
            matVelvet
        );
        runnerTop.position.set(0, L.daisH + 0.004 * S, 0.02 * S);

        const runnerDrop = makeMesh(
            'throne_carpet_runner_front',
            makeRoundedBox(0.68 * S, 0.048 * S, 0.014 * S, 0.004 * S, 1, 2.5),
            matVelvet
        );
        runnerDrop.position.set(0, 0.028 * S, L.daisD * 0.5 + 0.036 * S);

        const runnerTrim = makeMesh(
            'throne_carpet_gold_bar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.71 * S, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.6)),
            matGold
        );
        runnerTrim.position.set(0, 0.009 * S, L.daisD * 0.5 + 0.045 * S);

        animGroup.add(stepLow, stepHigh, runnerTop, runnerDrop, runnerTrim);
        baseColliderTargets.push(stepLow, stepHigh);

        const candStemGeo = makeLatheProfile([
            [0, 0], [0.085 * S, 0], [0.075 * S, 0.035 * S], [0.032 * S, 0.08 * S],
            [0.024 * S, 0.42 * S], [0.044 * S, 0.48 * S], [0.022 * S, 0.54 * S],
            [0.028 * S, 0.82 * S], [0.082 * S, 0.88 * S], [0.072 * S, 0.91 * S], [0, 0.91 * S]
        ], 12);
        const candleGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.024 * S, 0.13 * S], [0.020 * S, 0.14 * S], [0, 0.14 * S]
        ], 10);
        const flameGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0.018 * S], [0.024 * S, 0.045 * S], [0.012 * S, 0.085 * S], [0, 0.105 * S]
        ], 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cx = sgn * (L.daisW * 0.5 - 0.17 * S);
            const cz = -0.22 * S;
            const stand = markNamedPart(makeMesh(`throne_candelabra_${tag}`, candStemGeo, matGold));
            stand.position.set(cx, L.daisH - 0.012 * S, cz);
            const candle = makeMesh(`throne_candle_${tag}`, candleGeo, matParchment);
            candle.position.set(cx, L.daisH + 0.89 * S, cz);
            const flame = makeMesh(`throne_flame_${tag}`, flameGeo, matGlow, false);
            flame.position.set(cx, L.daisH + 1.02 * S, cz);
            animGroup.add(stand, candle, flame);
        }
        candStemGeo.dispose();
        candleGeo.dispose();
        flameGeo.dispose();
    }

    // 2. Throne Structural Frame, Carved Aprons, Turned Legs & Stretchers
    const legH = L.seatDeckY - L.legBaseY + 0.02 * S;
    const legGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.056 * S, 0.032 * S], [0.036 * S, 0.075 * S],
        [0.046 * S, legH * 0.45], [0.034 * S, legH * 0.72], [0.050 * S, legH * 0.92],
        [0.048 * S, legH], [0, legH]
    ], 12);
    const footRingGeo = makeLatheProfile([
        [0, 0], [0.054 * S, 0], [0.058 * S, 0.024 * S], [0.046 * S, 0.034 * S], [0, 0.034 * S]
    ], 12);

    const legX = L.seatW * 0.5 - 0.055 * S;
    const legZf = L.seatD * 0.5 - 0.055 * S;
    const legZb = -L.seatD * 0.5 + 0.055 * S;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * legX;
            const pz = sz > 0 ? legZf : legZb;
            const leg = markNamedPart(makeMesh(`throne_leg_${tag}`, legGeo, matWood));
            leg.position.set(px, L.legBaseY - 0.008 * S, pz);
            const foot = makeMesh(`throne_foot_brass_${tag}`, footRingGeo, matGold);
            foot.position.set(px, L.legBaseY - 0.006 * S, pz);
            animGroup.add(leg, foot);
            baseColliderTargets.push(leg);
        }
        makeStrutBetween(
            `throne_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [sx * legX, L.legBaseY + 0.11 * S, legZb],
            [sx * legX, L.legBaseY + 0.11 * S, legZf],
            0.020 * S, matWood, { parent: animGroup, embed: 0.015 * S }
        );
    }
    makeStrutBetween(
        'throne_stretcher_center',
        [-legX, L.legBaseY + 0.11 * S, 0],
        [legX, L.legBaseY + 0.11 * S, 0],
        0.022 * S, matGold, { parent: animGroup, embed: 0.015 * S }
    );
    legGeo.dispose();
    footRingGeo.dispose();

    const seatDeck = markNamedPart(makeMesh(
        'throne_seat_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.04 * S, 0.052 * S, L.seatD + 0.03 * S, 0.016 * S, 2, 2.4)),
        matWood
    ));
    seatDeck.position.set(0, L.seatDeckY, 0);
    animGroup.add(seatDeck);
    baseColliderTargets.push(seatDeck);

    const apronY = L.seatDeckY - L.apronH * 0.5 - 0.01 * S;
    const apronBack = markNamedPart(makeMesh(
        'throne_apron_rear',
        makeRecessedPanel(L.seatW - 0.06 * S, L.apronH, 0.048 * S, 0.026 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' }),
        matWood
    ));
    apronBack.position.set(0, apronY, legZb + 0.01 * S);
    animGroup.add(apronBack);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const apronSide = makeMesh(
            `throne_apron_side_${tag}`,
            makeRecessedPanel(0.048 * S, L.apronH, L.seatD - 0.08 * S, 0.026 * S, 0.018 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        );
        apronSide.position.set(sgn * (legX - 0.008 * S), apronY, 0);
        animGroup.add(apronSide);
    }

    // Recessed under-seat drawer housing bay (true cavity so open drawer never clips a blind wall)
    const drawerBay = makeMesh(
        'throne_drawer_bay',
        makeRecessedPanel(L.drawerW + 0.06 * S, L.apronH, L.drawerD + 0.04 * S, 0.024 * S, L.drawerD * 0.85, 0.006 * S, { upAxis: '+z' }),
        matIron
    );
    drawerBay.position.set(0, apronY, 0.06 * S);
    animGroup.add(drawerBay);

    // 3. Interactive Under-Seat Royal Relic Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_relic_pivot', animGroup,
        [0, apronY, legZf + 0.012 * S],
        {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_relic_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'throne_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerLiner = makeMesh(
        'throne_drawer_liner',
        makeRoundedBox(L.drawerW - 0.052 * S, 0.012 * S, L.drawerD - 0.052 * S, 0.004 * S, 1, 2.5),
        matVelvet
    );
    drawerLiner.position.set(0, -L.drawerH * 0.32, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'throne_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.018 * S, 0.028 * S, 0.009 * S, 2, 2.4)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.010 * S);

    const drawerPullPlate = makeMesh(
        'throne_drawer_pull_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, 0.014 * S, 0.006 * S, 1, 2.5)),
        matGold
    );
    drawerPullPlate.position.set(0, 0, 0.026 * S);

    const drawerRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 14);
    const drawerRing = makeMesh('throne_drawer_ring_pull', drawerRingGeo, matGold);
    drawerRing.position.set(0, -0.012 * S, 0.036 * S);
    drawerRingGeo.dispose();

    // Royal scroll & gold signet resting inside the openable drawer
    const scrollGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.24 * S], [0, 0.24 * S]
    ], 10);
    const royalScroll = makeMesh('throne_relic_scroll', scrollGeo, matParchment);
    royalScroll.rotation.z = Math.PI * 0.5;
    royalScroll.rotation.y = 0.12;
    royalScroll.position.set(0.11 * S, -0.016 * S, -L.drawerD * 0.52);
    const scrollSeal = makeMesh('throne_relic_wax_seal', makeRoundedBox(0.034 * S, 0.048 * S, 0.048 * S, 0.012 * S, 1, 2.4), matGem);
    scrollSeal.position.set(-0.01 * S, -0.012 * S, -L.drawerD * 0.50);
    scrollGeo.dispose();

    drawerOff.add(drawerBox, drawerLiner, drawerFront, drawerPullPlate, drawerRing, royalScroll, scrollSeal);

    // 4. Plush Tufted Seat Cushion & Sculpted Armrests
    const seatCushion = markNamedPart(makeMesh(
        'throne_seat_cushion',
        makeRoundedBox(L.seatW - 0.04 * S, L.seatCushionH, L.seatD - 0.05 * S, 0.042 * S, 3, 2.2),
        matVelvet
    ));
    seatCushion.position.set(0, L.seatDeckY + L.seatCushionH * 0.5 + 0.014 * S, 0.02 * S);

    const seatPiping = makeMesh(
        'throne_seat_gold_piping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW - 0.02 * S, 0.018 * S, L.seatD - 0.03 * S, 0.008 * S, 1, 2.5)),
        matGold
    );
    seatPiping.position.set(0, L.seatDeckY + 0.026 * S, 0.02 * S);
    animGroup.add(seatCushion, seatPiping);

    const rButton = 0.016 * S;
    const buttonGeo = new THREE.SphereGeometry(rButton, 8, 6);
    for (const bx of [-0.17 * S, 0.17 * S]) {
        for (const bz of [-0.10 * S, 0.14 * S]) {
            const btn = makeMesh(`throne_seat_tuft_${bx > 0 ? 'l' : 'r'}_${bz > 0 ? 'f' : 'b'}`, buttonGeo, matGold);
            btn.scale.set(1, 0.45, 1);
            btn.position.set(bx, L.seatTopY - 0.004 * S, bz);
            animGroup.add(btn);
        }
    }

    const frontBalusterH = L.armH - L.seatDeckY - 0.02 * S;
    const armBalusterGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.042 * S, 0.03 * S], [0.026 * S, frontBalusterH * 0.38],
        [0.040 * S, frontBalusterH * 0.65], [0.028 * S, frontBalusterH * 0.88],
        [0.044 * S, frontBalusterH], [0, frontBalusterH]
    ], 12);
    const voluteGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.054 * S, 0.015 * S], [0.054 * S, 0.075 * S],
        [0.048 * S, 0.090 * S], [0, 0.090 * S]
    ], 12);
    const armGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * (L.seatW * 0.5 - 0.035 * S);

        const frontPost = markNamedPart(makeMesh(`throne_arm_post_${tag}`, armBalusterGeo, matWood));
        frontPost.position.set(ax, L.seatDeckY + 0.01 * S, legZf - 0.01 * S);

        const armBeam = markNamedPart(makeMesh(
            `throne_armrest_beam_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armThick, 0.056 * S, L.seatD + 0.04 * S, 0.018 * S, 2, 2.3)),
            matWood
        ));
        armBeam.position.set(ax, L.armH, 0.02 * S);

        const armPad = makeMesh(
            `throne_armrest_pad_${tag}`,
            makeRoundedBox(L.armThick * 0.78, 0.028 * S, L.seatD * 0.62, 0.012 * S, 2, 2.2),
            matVelvet
        );
        armPad.position.set(ax, L.armH + 0.034 * S, -0.02 * S);

        const armVolute = makeMesh(`throne_armrest_scroll_${tag}`, voluteGeo, matGold);
        armVolute.rotation.z = Math.PI * 0.5;
        armVolute.position.set(ax + 0.045 * S, L.armH + 0.008 * S, legZf + 0.045 * S);

        const armGem = makeMesh(`throne_armrest_gem_${tag}`, armGemGeo, matGem);
        armGem.position.set(ax, L.armH + 0.012 * S, legZf + 0.092 * S);

        const sidePanel = makeMesh(
            `throne_arm_panel_${tag}`,
            makeRecessedPanel(0.036 * S, frontBalusterH - 0.04 * S, L.seatD - 0.14 * S, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        );
        sidePanel.position.set(ax, L.seatDeckY + frontBalusterH * 0.5 + 0.01 * S, -0.01 * S);

        animGroup.add(frontPost, armBeam, armPad, armVolute, armGem, sidePanel);
        baseColliderTargets.push(armBeam);
    }
    armBalusterGeo.dispose();
    voluteGeo.dispose();
    armGemGeo.dispose();

    // 5. Grand High-Back Arch Frame, Tufted Backrest, Finial Spires & Heraldic Crest
    const backBaseY = L.seatDeckY + 0.02 * S;
    const backSpanH = L.backH - backBaseY;
    const halfBW = L.backW * 0.5;
    const archPts = [
        [-halfBW, 0],
        [halfBW, 0],
        [halfBW * 1.04, backSpanH * 0.74],
        [halfBW * 0.72, backSpanH * 0.90],
        [halfBW * 0.28, backSpanH * 0.98],
        [0, backSpanH],
        [-halfBW * 0.28, backSpanH * 0.98],
        [-halfBW * 0.72, backSpanH * 0.90],
        [-halfBW * 1.04, backSpanH * 0.74]
    ];
    const backFrameGeo = makeBeveledExtrude(archPts, L.backThick, 0.016 * S, {
        axis: 'z', cornerRadius: 0.03 * S, bevelSegments: 2
    });
    const backFrame = markNamedPart(makeMesh('throne_backrest_frame', backFrameGeo, matWood));
    backFrame.position.set(0, backBaseY, L.backZ);
    animGroup.add(backFrame);
    backColliderTargets.push(backFrame);
    backFrameGeo.dispose();

    const cushionBackH = backSpanH * 0.76;
    const backCushion = markNamedPart(makeMesh(
        'throne_backrest_cushion',
        makeRoundedBox(L.backW * 0.78, cushionBackH, 0.068 * S, 0.032 * S, 3, 2.2),
        matVelvet
    ));
    backCushion.position.set(0, backBaseY + cushionBackH * 0.5 + 0.05 * S, L.backZ + L.backThick * 0.5 + 0.018 * S);

    const backGoldTrim = makeMesh(
        'throne_backrest_gold_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.backW * 0.84, cushionBackH + 0.04 * S, 0.024 * S, 0.010 * S, 2, 2.4)),
        matGold
    );
    backGoldTrim.position.set(0, backBaseY + cushionBackH * 0.5 + 0.05 * S, L.backZ + L.backThick * 0.5 + 0.002 * S);
    animGroup.add(backCushion, backGoldTrim);

    // Tufted backrest buttons
    for (const bx of [-0.15 * S, 0.15 * S]) {
        for (const rowFrac of [0.24, 0.52, 0.78]) {
            const bBtn = makeMesh(`throne_back_tuft_${bx > 0 ? 'l' : 'r'}_${Math.round(rowFrac * 100)}`, buttonGeo, matGold);
            bBtn.scale.set(1, 1, 0.45);
            bBtn.position.set(
                bx,
                backBaseY + 0.05 * S + cushionBackH * rowFrac,
                L.backZ + L.backThick * 0.5 + 0.050 * S
            );
            animGroup.add(bBtn);
        }
    }
    buttonGeo.dispose();

    // Twin fluted backrest spires & gilded finial orbs
    const spireH = backSpanH * 0.92;
    const spireGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.042 * S, spireH * 0.78], [0.056 * S, spireH * 0.84],
        [0.034 * S, spireH * 0.90], [0.052 * S, spireH * 0.96], [0.022 * S, spireH * 1.04], [0, spireH * 1.09]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const spire = markNamedPart(makeMesh(`throne_spire_${tag}`, spireGeo, matGold));
        spire.position.set(sgn * (halfBW + 0.02 * S), backBaseY - 0.02 * S, L.backZ);
        animGroup.add(spire);
        backColliderTargets.push(spire);
    }
    spireGeo.dispose();

    // Sculpted 5-Point Sovereign Crown Crest & Heraldic Medallion
    const crownPts = [
        [-0.19 * S, 0], [0.19 * S, 0],
        [0.23 * S, 0.16 * S], [0.12 * S, 0.09 * S],
        [0.08 * S, 0.21 * S], [0, 0.14 * S],
        [-0.08 * S, 0.21 * S], [-0.12 * S, 0.09 * S],
        [-0.23 * S, 0.16 * S]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.046 * S, 0.010 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    }));
    const crownMesh = markNamedPart(makeMesh('throne_crown_crest', crownGeo, matGold));
    crownMesh.position.set(0, L.backH - 0.02 * S, L.backZ + 0.008 * S);
    crownGeo.dispose();

    const crownGem = makeMesh('throne_crown_gem', makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)), matGem);
    crownGem.scale.set(0.85, 1.15, 0.65);
    crownGem.position.set(0, L.backH + 0.075 * S, L.backZ + 0.036 * S);

    const crownOrb = makeMesh('throne_crown_glow_orb', new THREE.SphereGeometry(0.026 * S, 10, 8), matGlow, false);
    crownOrb.position.set(0, L.backH + 0.205 * S, L.backZ + 0.008 * S);

    const medallionGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.122 * S, 0.014 * S], [0.112 * S, 0.026 * S], [0, 0.026 * S]
    ], 16);
    const medallion = markNamedPart(makeMesh('throne_heraldic_medallion', medallionGeo, matGold));
    medallion.rotation.x = Math.PI * 0.5;
    medallion.position.set(0, L.backH - 0.14 * S, L.backZ + L.backThick * 0.5 + 0.010 * S);
    medallionGeo.dispose();

    animGroup.add(crownMesh, crownGem, crownOrb, medallion);
    backColliderTargets.push(crownMesh);

    mountSurfaceDecal('throne_crest_decal', medallion, crestDecalMat, [0.19 * S, 0.19 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // 6. BACK 3/4 Polish — Recessed Rear Wainscoting, Iron Heraldic Straps & Rivets
    const rearPanel = markNamedPart(makeMesh(
        'throne_back_wainscoting',
        makeRecessedPanel(L.backW * 0.78, backSpanH * 0.72, 0.038 * S, 0.038 * S, 0.020 * S, 0.007 * S, { upAxis: '-z' }),
        matWood
    ));
    rearPanel.position.set(0, backBaseY + backSpanH * 0.42, L.backZ - L.backThick * 0.5 - 0.008 * S);
    animGroup.add(rearPanel);

    const rearZ = L.backZ - L.backThick * 0.5 - 0.026 * S;
    makeStrutBetween(
        'throne_rear_brace_a',
        [-L.backW * 0.30, backBaseY + backSpanH * 0.14, rearZ],
        [L.backW * 0.30, backBaseY + backSpanH * 0.68, rearZ],
        0.015 * S, matIron, { parent: animGroup, embed: 0.01 * S }
    );
    makeStrutBetween(
        'throne_rear_brace_b',
        [L.backW * 0.30, backBaseY + backSpanH * 0.14, rearZ],
        [-L.backW * 0.30, backBaseY + backSpanH * 0.68, rearZ],
        0.015 * S, matIron, { parent: animGroup, embed: 0.01 * S }
    );
    const rearBoss = makeMesh(
        'throne_rear_crest_boss',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.028 * S, 0.016 * S, 2, 2.4)),
        matGold
    );
    rearBoss.rotation.z = Math.PI * 0.25;
    rearBoss.position.set(0, backBaseY + backSpanH * 0.41, rearZ - 0.008 * S);
    animGroup.add(rearBoss);

    // 7. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.04 * S], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver', 'prop_small']
    });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.48], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(baseColliderTargets, { name: 'col_throne_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backColliderTargets, { name: 'col_throne_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_throne_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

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