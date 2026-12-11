// Asset: entryway_shoe_rack | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism (prismatic_slide care drawer)
// Features: Turned timber legs, tufted bench cushion, 2-3 slatted shoe tiers, side umbrella bay & warm welcome LED

export const meta = {
    id: 'entryway_shoe_rack',
    name: 'Entryway Shoe Rack',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['shoe_storage', 'entryway_bench', 'openable_drawer', 'surface_placement'],
    sceneTags: ['shoe_rack', 'bench', 'entryway', 'furniture', 'interior', 'wood', 'storage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_walnut', options: ['warm_walnut', 'nordic_oak', 'espresso_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.94, min: 0.74, max: 1.14, step: 0.08 },
        shelfTiers: { type: 'number', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.10, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Entry Bench', values: { colorway: 'warm_walnut', accentColor: '', widthSpan: 0.94, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Oak Rack', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 0.74, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: '3-Tier Espresso Open', values: { colorway: 'espresso_slate', accentColor: '', widthSpan: 1.14, shelfTiers: 3, openAmount: 0.8, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Evening Welcome Glow', values: { colorway: 'warm_walnut', accentColor: '#FF9E2C', widthSpan: 0.98, shelfTiers: 2, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Nordic 3-Tier Studio', values: { colorway: 'nordic_oak', accentColor: '#00E5FF', widthSpan: 0.86, shelfTiers: 3, openAmount: 0.2, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['entryway_coat_stand', 'wall_key_organizer', 'woven_laundry_hamper', 'hallway_console_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_walnut', 'nordic_oak', 'espresso_slate'], 'warm_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.74, 1.14, 0.94);
    const shelfTiers = clampInt(options.shelfTiers, 2, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.10, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, openAmount, nightMode, scale: S });

    const profile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_walnut: {
            wood: '#8A5A32', darkWood: '#5E3B1E', cushion: '#D9CDB8', leather: '#6A4125',
            brass: '#D4A24C', frame: '#3A414A', basket: '#C7A678', shoeMain: '#2F6FD6',
            shoeSole: '#F2EFE9', umbrella: '#C93B4B', glow: '#FF9E2C'
        },
        nordic_oak: {
            wood: '#CFA87A', darkWood: '#9C764B', cushion: '#5E7268', leather: '#7E5434',
            brass: '#C9A86A', frame: '#4C5562', basket: '#DFC7A0', shoeMain: '#3B8C5A',
            shoeSole: '#F5F4F0', umbrella: '#2F6FD6', glow: '#FFF0A8'
        },
        espresso_slate: {
            wood: '#4E392C', darkWood: '#33241B', cushion: '#8C949E', leather: '#2E333B',
            brass: '#C8B89A', frame: '#262B33', basket: '#9B8265', shoeMain: '#C93B4B',
            shoeSole: '#EAECEF', umbrella: '#3B8C5A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        shelfTiers,
        rackW: widthSpan * S,
        rackD: 0.36 * S,
        benchH: 0.44 * S,
        topThick: 0.036 * S,
        cushionH: 0.054 * S,
        seatTopY: (0.44 + 0.054 - 0.006) * S,
        apronH: 0.098 * S,
        legInsetX: 0.048 * S,
        legInsetZ: 0.044 * S,
        rLegBot: 0.015 * S,
        rLegTop: 0.023 * S,
        drawerW: Math.min(0.46, widthSpan * 0.50) * S,
        drawerH: 0.078 * S,
        drawerD: 0.27 * S,
        drawerStroke: 0.20 * S,
        umbBayW: 0.14 * S,
        umbTrayH: 0.034 * S,
        smooth: clamp(profile.smoothness, 2.2, 2.6, 2.45)
    });

    const matWood = makeMat('mat_rack_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matDarkWood = makeMat('mat_rack_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matCushion = makeMat('mat_rack_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_rack_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFrame = makeMat('mat_rack_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matBasket = makeMat('mat_rack_basket', 'secondary_trim', {
        color: pal.basket, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
    });
    const matShoeMain = makeMat('mat_rack_shoe_main', 'primary_surface', {
        color: pal.shoeMain, roughness: 0.64, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matShoeSole = makeMat('mat_rack_shoe_sole', 'secondary_trim', {
        color: pal.shoeSole, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
    });
    const matUmbrella = makeMat('mat_rack_umbrella', 'cloth_accent', {
        color: pal.umbrella, roughness: 0.58, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_rack_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_rack_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B2219';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, Math.floor(h * 0.08));
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5E6C4';
        ctx.font = `700 ${Math.floor(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER ENTRY', w * 0.5, h * 0.44, w * 0.82);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `600 ${Math.floor(h * 0.20)}px sans-serif`;
        ctx.fillText('EST. 1984', w * 0.5, h * 0.74, w * 0.72);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_dark_wood) matByName.mat_rack_dark_wood.color.set(p.darkWood);
        if (matByName.mat_rack_cushion) matByName.mat_rack_cushion.color.set(p.cushion);
        if (matByName.mat_rack_leather) matByName.mat_rack_leather.color.set(p.leather);
        if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
        if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
        if (matByName.mat_rack_basket) matByName.mat_rack_basket.color.set(p.basket);
        if (matByName.mat_rack_shoe_main) matByName.mat_rack_shoe_main.color.set(p.shoeMain);
        if (matByName.mat_rack_shoe_sole) matByName.mat_rack_shoe_sole.color.set(p.shoeSole);
        if (matByName.mat_rack_umbrella) matByName.mat_rack_umbrella.color.set(p.umbrella);
        if (matByName.mat_rack_led) {
            matByName.mat_rack_led.color.set(g);
            setDayEmissive(matByName.mat_rack_led, g, 0.15);
            setNightEmissive(matByName.mat_rack_led, g, 1.45);
        }
    });

    // ---- 1. Top Bench Deck & Tufted Seat Cushion ----
    const topDeckY = L.benchH - L.topThick * 0.5;
    const topDeck = markNamedPart(makeMesh(
        'rack_top_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW, L.topThick, L.rackD, 0.012 * S, 2, L.smooth)),
        matWood
    ));
    topDeck.position.set(0, topDeckY, 0);
    animGroup.add(topDeck);

    const cushionW = L.rackW - 0.044 * S;
    const cushionD = L.rackD - 0.036 * S;
    const cushionY = L.benchH + L.cushionH * 0.5 - 0.006 * S;
    const seatCushion = markNamedPart(makeMesh(
        'rack_seat_cushion',
        makeRoundedBox(cushionW, L.cushionH, cushionD, 0.022 * S, 3, 2.2),
        matCushion
    ));
    seatCushion.position.set(0, cushionY, 0);
    animGroup.add(seatCushion);

    const cushionPiping = makeMesh(
        'rack_cushion_piping',
        makeRoundedBox(cushionW + 0.008 * S, 0.012 * S, cushionD + 0.008 * S, 0.005 * S, 1, 2.5),
        matLeather
    );
    cushionPiping.position.set(0, L.benchH + 0.003 * S, 0);
    animGroup.add(cushionPiping);

    const tuftGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.012 * S, 0.005 * S], [0.008 * S, 0.010 * S], [0, 0.011 * S]], 10);
    for (let i = -1; i <= 1; i++) {
        const tuft = makeMesh(`rack_cushion_tuft_${i + 2}`, tuftGeo, matLeather);
        tuft.position.set(i * cushionW * 0.28, L.seatTopY - 0.006 * S, 0);
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    // ---- 2. Turned Timber Legs & Brass Ferrules ----
    const legSpanX = L.rackW * 0.5 - L.legInsetX;
    const legSpanZ = L.rackD * 0.5 - L.legInsetZ;
    const legTopH = L.benchH - L.topThick + 0.015 * S;
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.15, 0.045 * S],
        [L.rLegTop * 0.92, legTopH * 0.55], [L.rLegTop, legTopH], [0, legTopH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rLegBot + 0.002 * S, 0], [L.rLegBot * 1.18 + 0.002 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`rack_leg_${tag}`, legGeo, matWood));
            leg.position.set(sx * legSpanX, 0, sz * legSpanZ);
            const ferrule = makeMesh(`rack_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(sx * legSpanX, 0, sz * legSpanZ);
            animGroup.add(leg, ferrule);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // ---- 3. Upper Apron Box, Rear Louvered Guard & Front Drawer Housing ----
    const apronY = L.benchH - L.topThick - L.apronH * 0.5 + 0.004 * S;
    const apronBotY = apronY - L.apronH * 0.5;
    const innerSpanW = legSpanX * 2;
    const innerSpanD = legSpanZ * 2;

    const apronBack = markNamedPart(makeMesh(
        'rack_apron_back',
        makeRecessedPanel(innerSpanW - 0.02 * S, L.apronH, 0.028 * S, 0.018 * S, 0.012 * S, 0.005 * S),
        matDarkWood
    ));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, -legSpanZ);
    animGroup.add(apronBack);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(
            `rack_apron_side_${tag}`,
            makeRoundedBox(0.026 * S, L.apronH, innerSpanD - 0.016 * S, 0.006 * S, 1, 2.5),
            matDarkWood
        );
        sideApron.position.set(sgn * legSpanX, apronY, 0);
        animGroup.add(sideApron);

        const rearBracket = makeMesh(
            `rack_rear_bracket_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.042 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
            matBrass
        );
        rearBracket.position.set(sgn * (legSpanX - 0.036 * S), apronY, -legSpanZ - 0.016 * S);
        animGroup.add(rearBracket);
    }

    const frontStileW = Math.max(0.045 * S, (innerSpanW - L.drawerW - 0.040 * S) * 0.5);
    const stileOffsetX = L.drawerW * 0.5 + 0.014 * S + frontStileW * 0.5;
    let frontStileL = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stile = makeMesh(
            `rack_front_stile_${tag}`,
            makeRoundedBox(frontStileW, L.apronH, 0.028 * S, 0.006 * S, 1, 2.5),
            matDarkWood
        );
        stile.position.set(sgn * stileOffsetX, apronY, legSpanZ);
        animGroup.add(stile);
        if (sgn > 0) frontStileL = stile;
    }

    const drawerBottomRail = makeMesh(
        'rack_drawer_sill_rail',
        makeRoundedBox(L.drawerW + 0.032 * S, 0.014 * S, 0.032 * S, 0.004 * S, 1, 2.5),
        matDarkWood
    );
    drawerBottomRail.position.set(0, apronBotY + 0.007 * S, legSpanZ);
    animGroup.add(drawerBottomRail);

    const ledStrip = markNamedPart(makeMesh(
        'rack_welcome_led_strip',
        makeRoundedBox(innerSpanW * 0.72, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.5),
        matGlow,
        false
    ));
    ledStrip.position.set(0, apronBotY - 0.004 * S, legSpanZ - 0.022 * S);
    animGroup.add(ledStrip);

    if (frontStileL && frontStileW >= 0.08 * S) {
        const plaqueW = Math.min(0.088 * S, frontStileW * 0.76);
        const plaqueH = Math.min(0.044 * S, L.apronH * 0.54);
        const plaque = makeMesh(
            'rack_brand_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.009 * S, 0.003 * S, 1, 2.5)),
            matBrass
        );
        mountOnBounds(plaque, frontStileL, '+z', 0.002 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('rack_brand_decal', plaque, matPlaqueDecal, [plaqueW * 0.86, plaqueH * 0.78], {
            face: '+z', surfaceOffset: 0.0045
        });
    }

    // ---- 4. Articulated Pull-Out Care Drawer (prismatic_slide) ----
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_care_pivot', animGroup, [0, apronY + 0.004 * S, legSpanZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_care_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'rack_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.015 * S, L.drawerH * 0.76, 0.004 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5 + 0.004 * S);
    const drawerFront = makeMesh(
        'rack_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.010 * S, 0.020 * S, 0.006 * S, 2, 2.5)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerPullBar = makeMesh(
        'rack_drawer_pull_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.6)),
        matBrass
    );
    drawerPullBar.position.set(0, 0, 0.032 * S);
    for (const sgn of [-1, 1]) {
        const post = makeMesh(
            `rack_drawer_pull_post_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.012 * S, 0.012 * S, 0.020 * S, 0.003 * S, 1, 2.5),
            matBrass
        );
        post.position.set(sgn * 0.040 * S, 0, 0.022 * S);
        drawerOff.add(post);
    }

    const polishTinGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.027 * S, 0.018 * S], [0.024 * S, 0.020 * S], [0, 0.020 * S]], 12);
    const polishTin = makeMesh('rack_drawer_polish_tin', polishTinGeo, matBrass);
    polishTin.position.set(-L.drawerW * 0.24, -L.drawerH * 0.34, -L.drawerD * 0.46);
    polishTinGeo.dispose();

    const brushBlock = makeMesh('rack_drawer_shoe_brush', makeRoundedBox(0.095 * S, 0.022 * S, 0.036 * S, 0.007 * S, 1, 2.4), matLeather);
    brushBlock.position.set(L.drawerW * 0.16, -L.drawerH * 0.28, -L.drawerD * 0.42);
    brushBlock.rotation.y = 0.18;

    drawerOff.add(drawerBox, drawerFront, drawerPullBar, polishTin, brushBlock);

    // ---- 5. Slatted Breathable Shoe Shelf Tiers (Structure Knob: 2 or 3 Tiers) ----
    const tierYs = L.shelfTiers === 3
        ? [0.082 * S, 0.178 * S, 0.274 * S]
        : [0.095 * S, 0.228 * S];
    const slatCount = Math.max(5, Math.round(widthSpan * 7));
    const slatSpanW = innerSpanW - 0.070 * S;
    const slatStepX = slatSpanW / (slatCount - 1);

    for (let t = 0; t < tierYs.length; t++) {
        const ty = tierYs[t];
        for (const sz of [-1, 1]) {
            const rail = makeMesh(
                `rack_tier_${t + 1}_rail_${sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(innerSpanW, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5),
                matWood
            );
            rail.position.set(0, ty, sz * legSpanZ);
            animGroup.add(rail);
        }
        for (const sx of [-1, 1]) {
            const sideRail = makeMesh(
                `rack_tier_${t + 1}_side_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.022 * S, 0.022 * S, innerSpanD, 0.005 * S, 1, 2.5),
                matDarkWood
            );
            sideRail.position.set(sx * legSpanX, ty, 0);
            animGroup.add(sideRail);
        }
        for (let i = 0; i < slatCount; i++) {
            const sx = -slatSpanW * 0.5 + i * slatStepX;
            const slat = makeMesh(
                `rack_tier_${t + 1}_slat_${i + 1}`,
                makeRoundedBox(0.026 * S, 0.012 * S, innerSpanD + 0.012 * S, 0.004 * S, 1, 2.5),
                matWood
            );
            slat.position.set(sx, ty + 0.013 * S, 0);
            animGroup.add(slat);
        }
    }

    // Rear vertical shoe-stop spindles (polishes BACK 3/4 view)
    const rearSpindleBotY = tierYs[0];
    const rearSpindleTopY = apronBotY + 0.010 * S;
    const spindleCount = 4;
    for (let i = 0; i < spindleCount; i++) {
        const u = (i + 1) / (spindleCount + 1);
        const sx = -legSpanX + u * innerSpanW;
        makeStrutBetween(
            `rack_rear_spindle_${i + 1}`,
            [sx, rearSpindleBotY, -legSpanZ],
            [sx, rearSpindleTopY, -legSpanZ],
            0.008 * S,
            matFrame,
            { parent: animGroup, embed: 0.010 * S }
        );
    }

    // ---- 6. Hero Asymmetry: Side Umbrella Bay & Stylized Entryway Props ----
    const umbCenterX = -legSpanX - L.umbBayW * 0.5 - 0.018 * S;
    const umbTrayY = tierYs[0] + 0.010 * S;
    const umbTray = markNamedPart(makeMesh(
        'rack_umbrella_drip_tray',
        makeRecessedPanel(L.umbBayW, L.umbTrayH, innerSpanD * 0.82, 0.014 * S, L.umbTrayH * 0.72, 0.004 * S, { upAxis: '+y' }),
        matFrame
    ));
    umbTray.position.set(umbCenterX, umbTrayY, 0);
    animGroup.add(umbTray);

    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `rack_umb_tray_strut_${sz > 0 ? 'f' : 'b'}`,
            [-legSpanX, umbTrayY, sz * legSpanZ * 0.62],
            [umbCenterX + L.umbBayW * 0.42, umbTrayY, sz * legSpanZ * 0.62],
            0.009 * S,
            matBrass,
            { parent: animGroup, embed: 0.014 * S }
        );
        makeStrutBetween(
            `rack_umb_guide_arm_${sz > 0 ? 'f' : 'b'}`,
            [-legSpanX, apronY - 0.012 * S, sz * legSpanZ * 0.62],
            [umbCenterX - L.umbBayW * 0.42, apronY - 0.012 * S, sz * legSpanZ * 0.62],
            0.008 * S,
            matBrass,
            { parent: animGroup, embed: 0.014 * S }
        );
    }
    makeStrutBetween(
        'rack_umb_guide_outer_bar',
        [umbCenterX - L.umbBayW * 0.42, apronY - 0.012 * S, -legSpanZ * 0.62],
        [umbCenterX - L.umbBayW * 0.42, apronY - 0.012 * S, legSpanZ * 0.62],
        0.008 * S,
        matBrass,
        { parent: animGroup, embed: 0.010 * S }
    );

    // Stylized folded umbrella resting inside the side bay
    const umbBodyGeo = makeLatheProfile([
        [0, 0], [0.006 * S, 0], [0.010 * S, 0.04 * S], [0.026 * S, 0.14 * S],
        [0.032 * S, 0.34 * S], [0.022 * S, 0.44 * S], [0.010 * S, 0.46 * S], [0, 0.46 * S]
    ], 12);
    const umbBody = markNamedPart(makeMesh('rack_prop_umbrella_body', umbBodyGeo, matUmbrella));
    umbBody.position.set(umbCenterX, umbTrayY + 0.002 * S, 0.012 * S);
    umbBody.rotation.set(0.05, 0, -0.06);
    animGroup.add(umbBody);
    umbBodyGeo.dispose();

    const umbHandleGeo = makeTaperedTube([
        [umbCenterX + 0.026 * S, umbTrayY + 0.44 * S, 0.034 * S],
        [umbCenterX + 0.030 * S, umbTrayY + 0.53 * S, 0.038 * S],
        [umbCenterX + 0.012 * S, umbTrayY + 0.57 * S, 0.038 * S],
        [umbCenterX - 0.014 * S, umbTrayY + 0.55 * S, 0.038 * S],
        [umbCenterX - 0.020 * S, umbTrayY + 0.51 * S, 0.038 * S]
    ], 0.009 * S, 12, 8);
    const umbHandle = makeMesh('rack_prop_umbrella_handle', umbHandleGeo, matLeather);
    animGroup.add(umbHandle);

    // Stylized pair of sneakers on Tier 1 (left side)
    const shoeBaseY = tierYs[0] + 0.019 * S;
    for (const [idx, dx] of [-0.052 * S, 0.052 * S].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const sx = -legSpanX * 0.44 + dx;
        const yaw = (idx === 0 ? 0.06 : -0.04) + (rand() - 0.5) * 0.04;
        const sole = makeMesh(`rack_shoe_sole_${tag}`, makeRoundedBox(0.086 * S, 0.022 * S, 0.225 * S, 0.009 * S, 2, 2.4), matShoeSole);
        sole.position.set(sx, shoeBaseY + 0.009 * S, 0.01 * S);
        sole.rotation.y = yaw;
        const upper = makeMesh(`rack_shoe_upper_${tag}`, makeRoundedBox(0.076 * S, 0.056 * S, 0.195 * S, 0.018 * S, 2, 2.2), matShoeMain);
        upper.position.set(sx, shoeBaseY + 0.038 * S, -0.004 * S);
        upper.rotation.y = yaw;
        const collar = makeMesh(`rack_shoe_collar_${tag}`, makeRoundedBox(0.068 * S, 0.026 * S, 0.082 * S, 0.012 * S, 1, 2.4), matLeather);
        collar.position.set(sx, shoeBaseY + 0.062 * S, -0.052 * S);
        collar.rotation.y = yaw;
        animGroup.add(sole, upper, collar);
    }

    // Woven accessory basket on Tier 2 (right side)
    const basketTierY = tierYs[1] + 0.019 * S;
    const basketH = L.shelfTiers === 3 ? 0.068 * S : 0.092 * S;
    const basketW = Math.min(0.24 * S, innerSpanW * 0.32);
    const basket = markNamedPart(makeMesh(
        'rack_woven_basket',
        makeRecessedPanel(basketW, basketH, innerSpanD * 0.80, 0.016 * S, basketH * 0.74, 0.006 * S, { upAxis: '+y' }),
        matBasket
    ));
    basket.position.set(legSpanX * 0.46, basketTierY + basketH * 0.5 - 0.003 * S, 0);
    basket.rotation.y = -0.04;
    animGroup.add(basket);

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('tabletop_center', animGroup, [0, L.seatTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.010 * S, -L.drawerD * 0.46], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [legSpanX * 0.38, shoeBaseY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [-legSpanX * 0.38, basketTierY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_shoe_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_shoe_rack_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}