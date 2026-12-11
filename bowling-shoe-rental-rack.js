// Asset: bowling_shoe_rental_rack | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Blueprint: Multi-tier retro bowling shoe rental rack with cubbies, two-tone shoes, size strips, sliding return drawer, and optional marquee/sanitizer caddy.
// Rig: hinge_mechanism (prismatic_slide return drawer) | Pivot: bottom-center (bottom-only) | Facing: +Z

export const meta = {
    id: 'bowling_shoe_rental_rack',
    name: 'Bowling Shoe Rental Rack',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_rack', 'openable_drawer', 'surface_placement', 'retail_display'],
    sceneTags: ['bowling', 'shoe_rack', 'rental', 'retail', 'furniture', 'retro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'retro_lanes', options: ['retro_lanes', 'midnight_neon', 'classic_maple'] },
        columns: { type: 'number', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        shelfTiers: { type: 'number', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        hasTopSignCaddy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Retro Lanes Rack',
            values: { colorway: 'retro_lanes', columns: 4, shelfTiers: 4, hasTopSignCaddy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Maple Cubby',
            values: { colorway: 'classic_maple', columns: 3, shelfTiers: 3, hasTopSignCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Alley Wall',
            values: { colorway: 'midnight_neon', columns: 5, shelfTiers: 5, hasTopSignCaddy: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Cosmic Bowl Night',
            values: { colorway: 'midnight_neon', columns: 4, shelfTiers: 4, hasTopSignCaddy: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Low Wide Counter',
            values: { colorway: 'classic_maple', columns: 5, shelfTiers: 3, hasTopSignCaddy: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['bowling_ball_return_console', 'bowling_alley_seating_booth', 'retro_arcade_token_changer', 'bowling_pin_trophy_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['retro_lanes', 'midnight_neon', 'classic_maple'], 'retro_lanes');
    const columns = clampInt(options.columns, 3, 5, 4);
    const shelfTiers = clampInt(options.shelfTiers, 3, 5, 4);
    const hasTopSignCaddy = options.hasTopSignCaddy !== undefined ? Boolean(options.hasTopSignCaddy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, columns, shelfTiers, hasTopSignCaddy, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        retro_lanes: {
            wood: '#B57B45', trim: '#2E5A88', frame: '#363D47', brass: '#D4A24C',
            shoeA: '#C93B4B', shoeB: '#2F6FD6', shoeCream: '#F4EAD5', sole: '#2D3138',
            can: '#2FA67E', glow: '#FF9E2C', signBg: '#22354D'
        },
        midnight_neon: {
            wood: '#3D4452', trim: '#252B36', frame: '#232832', brass: '#C0CCD8',
            shoeA: '#D93B6A', shoeB: '#2898D8', shoeCream: '#ECEFF4', sole: '#1E2229',
            can: '#3A82D8', glow: '#00E5FF', signBg: '#192030'
        },
        classic_maple: {
            wood: '#D6AC78', trim: '#6E4726', frame: '#454C56', brass: '#D4A24C',
            shoeA: '#B8423B', shoeB: '#3B7A57', shoeCream: '#F7EFE0', sole: '#343840',
            can: '#D97B36', glow: '#FFAE42', signBg: '#4A311D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.retro_lanes;

    const cellW = 0.255 * S;
    const cellH = 0.205 * S;
    const divT = 0.020 * S;
    const wallT = 0.036 * S;
    const boardT = 0.036 * S;
    const footH = 0.085 * S;
    const drawerBayH = 0.215 * S;
    const rackW = columns * cellW + (columns - 1) * divT + wallT * 2;
    const rackD = 0.43 * S;
    const innerW = rackW - wallT * 2;
    const drawerBayBotY = footH + boardT;
    const cubbyStartY = drawerBayBotY + drawerBayH + boardT;
    const cubbyZoneH = shelfTiers * cellH + (shelfTiers - 1) * divT;
    const rackTopY = cubbyStartY + cubbyZoneH + boardT;
    const drawerW = innerW - 0.024 * S;
    const drawerH = drawerBayH - 0.024 * S;
    const drawerD = rackD - 0.075 * S;

    const L = strictLayout({
        S, columns, shelfTiers, hasTopSignCaddy,
        cellW, cellH, divT, wallT, boardT, footH, drawerBayH,
        rackW, rackD, innerW, drawerBayBotY, cubbyStartY, cubbyZoneH, rackTopY,
        drawerW, drawerH, drawerD, drawerStroke: 0.27 * S,
        backT: 0.024 * S, counterW: rackW + 0.044 * S, counterD: rackD + 0.036 * S
    });

    const matWood = makeMat('mat_rack_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_rack_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.05
    });
    const matMetal = makeMat('mat_rack_metal', 'metal_hardware', {
        color: pal.frame, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matShoeA = makeMat('mat_shoe_primary_a', 'cloth_accent', {
        color: pal.shoeA, roughness: 0.52, metalness: 0.02, microKind: 'leather'
    });
    const matShoeB = makeMat('mat_shoe_primary_b', 'cloth_accent', {
        color: pal.shoeB, roughness: 0.52, metalness: 0.02, microKind: 'leather'
    });
    const matShoeCream = makeMat('mat_shoe_cream', 'primary_surface', {
        color: pal.shoeCream, roughness: 0.58, metalness: 0.02, microKind: 'leather'
    });
    const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
        color: pal.sole, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matSprayCan = makeMat('mat_spray_can', 'primary_surface', {
        color: pal.can, roughness: 0.26, metalness: 0.22
    });
    const matGlow = makeMat('mat_marquee_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.24,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.retro_lanes;
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
        if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.frame);
        if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
        if (matByName.mat_shoe_primary_a) matByName.mat_shoe_primary_a.color.set(p.shoeA);
        if (matByName.mat_shoe_primary_b) matByName.mat_shoe_primary_b.color.set(p.shoeB);
        if (matByName.mat_shoe_cream) matByName.mat_shoe_cream.color.set(p.shoeCream);
        if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.sole);
        if (matByName.mat_spray_can) matByName.mat_spray_can.color.set(p.can);
        if (matByName.mat_marquee_glow) {
            matByName.mat_marquee_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_marquee_glow, p.glow, 0.24);
            setNightEmissive(matByName.mat_marquee_glow, p.glow, 1.55);
        }
    });

    const bodyCollTargets = [];

    // 1. Base Plinth Apron & 4 Turned Leveling Feet (continuous overhead support, zero orphaned legs)
    const plinthApron = markNamedPart(makeMesh(
        'rack_plinth_apron',
        makeRoundedBox(L.rackW - 0.08 * S, L.footH * 0.62, L.rackD - 0.08 * S, 0.010 * S, 1, 2.5),
        matMetal
    ));
    plinthApron.position.set(0, L.footH - L.footH * 0.31 + 0.008 * S, 0);
    animGroup.add(plinthApron);
    bodyCollTargets.push(plinthApron);

    const footGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.026 * S, 0.018 * S],
        [0.019 * S, 0.024 * S], [0.024 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
    ], 10);
    const footCollarGeo = makeLatheProfile([
        [0, 0.018 * S], [0.023 * S, 0.018 * S], [0.024 * S, 0.044 * S], [0, 0.044 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.rackW * 0.5 - 0.075 * S);
            const fz = sz * (L.rackD * 0.5 - 0.075 * S);
            const foot = markNamedPart(makeMesh(`rack_foot_${tag}`, footGeo, matRubber));
            foot.position.set(fx, 0, fz);
            const collar = makeMesh(`rack_foot_collar_${tag}`, footCollarGeo, matBrass);
            collar.position.set(fx, 0, fz);
            animGroup.add(foot, collar);
        }
    }
    footGeo.dispose();
    footCollarGeo.dispose();

    // 2. Primary Cabinet Shell (Bottom Deck, Mid Separator, Top Counter, Side Cheeks, Rear Panel)
    const botDeck = markNamedPart(makeMesh(
        'rack_bottom_deck',
        makeRoundedBox(L.rackW, L.boardT, L.rackD, 0.010 * S, 2, 2.5),
        matWood
    ));
    botDeck.position.set(0, L.footH + L.boardT * 0.5, 0);
    animGroup.add(botDeck);
    bodyCollTargets.push(botDeck);

    const midDeck = markNamedPart(makeMesh(
        'rack_mid_deck',
        makeRoundedBox(L.innerW + 0.008 * S, L.boardT, L.rackD - 0.012 * S, 0.008 * S, 2, 2.5),
        matWood
    ));
    midDeck.position.set(0, L.drawerBayBotY + L.drawerBayH + L.boardT * 0.5, 0);
    animGroup.add(midDeck);

    const topCounter = markNamedPart(makeMesh(
        'rack_top_counter',
        bakeConvexEdgeHighlight(makeRoundedBox(L.counterW, L.boardT + 0.008 * S, L.counterD, 0.014 * S, 2, 2.4)),
        matTrim
    ));
    topCounter.position.set(0, L.rackTopY - (L.boardT + 0.008 * S) * 0.5 + 0.004 * S, 0.006 * S);
    animGroup.add(topCounter);
    bodyCollTargets.push(topCounter);

    const sideH = L.rackTopY - L.footH - L.boardT * 1.4;
    const sideCenterY = L.footH + L.boardT * 0.7 + sideH * 0.5;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideWall = markNamedPart(makeMesh(
            `rack_side_wall_${tag}`,
            makeRoundedBox(L.wallT, sideH, L.rackD - 0.006 * S, 0.010 * S, 2, 2.5),
            matWood
        ));
        sideWall.position.set(sx * (L.rackW * 0.5 - L.wallT * 0.5), sideCenterY, 0);
        animGroup.add(sideWall);
        bodyCollTargets.push(sideWall);

        // Decorative side trim bumper stripe & brass corner brackets
        const sideStripe = makeMesh(
            `rack_side_bumper_${tag}`,
            makeRoundedBox(0.010 * S, 0.036 * S, L.rackD - 0.05 * S, 0.004 * S, 1, 2.6),
            matTrim
        );
        sideStripe.position.set(sx * (L.rackW * 0.5 + 0.002 * S), L.cubbyStartY - L.boardT * 0.5, 0);
        animGroup.add(sideStripe);
    }

    // Back Panel + Recessed Rear Service Wainscoting + Airflow Louvers (BACK 3/4 polish)
    const backH = L.rackTopY - L.footH - L.boardT;
    const backCenterY = L.footH + L.boardT * 0.5 + backH * 0.5;
    const backPanel = markNamedPart(makeMesh(
        'rack_back_panel',
        makeRecessedPanel(L.innerW + 0.012 * S, backH, L.backT, 0.042 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }),
        matWood
    ));
    backPanel.position.set(0, backCenterY, -L.rackD * 0.5 + L.backT * 0.5 + 0.004 * S);
    animGroup.add(backPanel);

    const louverW = L.innerW * 0.62;
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(
            `rack_rear_louver_${i + 1}`,
            makeRoundedBox(louverW, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.6),
            matMetal
        );
        louver.position.set(0, L.cubbyStartY + L.cubbyZoneH * (0.28 + i * 0.16), -L.rackD * 0.5 - 0.003 * S);
        louver.rotation.x = 0.28;
        animGroup.add(louver);
    }
    const conduit = makeMesh(
        'rack_rear_conduit',
        makeRoundedBox(0.026 * S, backH * 0.86, 0.018 * S, 0.006 * S, 1, 2.5),
        matMetal
    );
    conduit.position.set(-L.innerW * 0.38, backCenterY, -L.rackD * 0.5 - 0.006 * S);
    animGroup.add(conduit);

    // Localized Under-Counter LED Accent Strip (<= 10% emissive rule)
    const ledStrip = markNamedPart(makeMesh(
        'rack_underlip_led',
        makeRoundedBox(L.innerW - 0.04 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5),
        matGlow,
        false
    ));
    ledStrip.position.set(0, L.rackTopY - L.boardT - 0.006 * S, L.rackD * 0.5 - 0.010 * S);
    animGroup.add(ledStrip);

    // 3. Cubby Shelf Grid + Size Label Decals
    const shelfD = L.rackD - L.backT - 0.018 * S;
    const shelfCenterZ = L.backT * 0.5 + 0.002 * S;
    const sizeBase = 5;

    for (let r = 0; r < L.shelfTiers; r++) {
        const shelfBotY = L.cubbyStartY + r * (L.cellH + L.divT);
        if (r > 0) {
            const shelf = markNamedPart(makeMesh(
                `rack_shelf_tier_${r}`,
                makeRoundedBox(L.innerW - 0.006 * S, L.divT, shelfD, 0.005 * S, 1, 2.6),
                matWood
            ));
            shelf.position.set(0, shelfBotY - L.divT * 0.5, shelfCenterZ);
            animGroup.add(shelf);

            const tierIdx = r;
            const labelMat = makeCanvasDecal(`decal_size_strip_${r}`, (ctx, w, h) => {
                ctx.fillStyle = pal.signBg;
                ctx.fillRect(0, 0, w, h);
                ctx.fillStyle = pal.brass;
                ctx.fillRect(0, 0, w, 5);
                ctx.fillRect(0, h - 5, w, 5);
                const colStep = w / L.columns;
                ctx.font = 'bold 30px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                for (let c = 0; c < L.columns; c++) {
                    const szNum = sizeBase + tierIdx + c * 0.5;
                    const szStr = Number.isInteger(szNum) ? `SZ ${szNum}` : `SZ ${szNum.toFixed(1)}`;
                    ctx.fillStyle = '#FFF6E5';
                    ctx.fillText(szStr, colStep * (c + 0.5), h * 0.52, colStep * 0.84);
                    if (c > 0) {
                        ctx.fillStyle = pal.brass;
                        ctx.fillRect(colStep * c - 2, 10, 4, h - 20);
                    }
                }
            }, { width: 512, height: 64, roughness: 0.42, transparent: false });

            mountSurfaceDecal(`size_strip_decal_${r}`, shelf, labelMat, [L.innerW * 0.94, L.divT * 0.84], {
                face: '+z', surfaceOffset: 0.0035 * S, conformToSurface: false
            });
        }
    }

    // Vertical Cubby Dividers (cleanly inset from front shelf lip by 0.012*S to prevent coplanar Z-fighting)
    for (let c = 1; c < L.columns; c++) {
        const divX = -L.innerW * 0.5 + c * L.cellW + (c - 0.5) * L.divT;
        const divider = markNamedPart(makeMesh(
            `rack_divider_col_${c}`,
            makeRoundedBox(L.divT, L.cubbyZoneH - 0.006 * S, shelfD - 0.016 * S, 0.005 * S, 1, 2.6),
            matWood
        ));
        divider.position.set(divX, L.cubbyStartY + L.cubbyZoneH * 0.5, shelfCenterZ - 0.008 * S);
        animGroup.add(divider);
    }

    // 4. Stylized Two-Tone Retro Bowling Shoes inside Cubbies
    const shoeSoleGeo = makeRoundedBox(0.080 * S, 0.022 * S, 0.235 * S, 0.009 * S, 1, 2.4);
    const shoeUpperGeo = makeRoundedBox(0.074 * S, 0.062 * S, 0.195 * S, 0.022 * S, 1, 2.2, 0.86);
    const shoeToeGeo = makeRoundedBox(0.072 * S, 0.036 * S, 0.078 * S, 0.016 * S, 1, 2.3);

    for (let r = 0; r < L.shelfTiers; r++) {
        const floorY = L.cubbyStartY + r * (L.cellH + L.divT);
        for (let c = 0; c < L.columns; c++) {
            // Leave ~15% of cubbies rented-out for natural storytelling (keep bottom-left & top-right filled)
            const skipRoll = rand();
            if (skipRoll < 0.14 && !(r === 0 && c === 0) && !(r === L.shelfTiers - 1 && c === L.columns - 1)) {
                continue;
            }
            const cellCenterX = -L.innerW * 0.5 + (c + 0.5) * L.cellW + c * L.divT;
            const upperMat = (r + c) % 2 === 0 ? matShoeA : matShoeB;
            const pairZ = shelfCenterZ + 0.015 * S + (rand() - 0.5) * 0.024 * S;

            for (const sgn of [-1, 1]) {
                const shoeX = cellCenterX + sgn * 0.052 * S;
                const yawJitter = (rand() - 0.5) * 0.11;
                const shoeGrp = new THREE.Group();
                shoeGrp.name = `bowling_shoe_r${r}_c${c}_${sgn > 0 ? 'l' : 'r'}`;
                shoeGrp.position.set(shoeX, floorY + 0.001 * S, pairZ);
                shoeGrp.rotation.y = yawJitter;

                const sole = makeMesh(`shoe_sole_r${r}_c${c}_${sgn > 0 ? 'l' : 'r'}`, shoeSoleGeo, matRubber);
                sole.position.set(0, 0.011 * S, 0);
                const upper = makeMesh(`shoe_upper_r${r}_c${c}_${sgn > 0 ? 'l' : 'r'}`, shoeUpperGeo, upperMat);
                upper.position.set(0, 0.044 * S, -0.014 * S);
                const toe = makeMesh(`shoe_toe_r${r}_c${c}_${sgn > 0 ? 'l' : 'r'}`, shoeToeGeo, matShoeCream);
                toe.position.set(0, 0.032 * S, 0.072 * S);

                shoeGrp.add(sole, upper, toe);
                animGroup.add(shoeGrp);
            }
        }
    }
    shoeSoleGeo.dispose();
    shoeUpperGeo.dispose();
    shoeToeGeo.dispose();

    // 5. Articulated Bottom Return & Fresh-Sock Supply Drawer (prismatic_slide)
    const drawerCenterY = L.drawerBayBotY + L.drawerBayH * 0.5;
    // Recessed drawer bay side guide rails so opening reveals real mechanical depth
    for (const sx of [-1, 1]) {
        const rail = makeMesh(
            `drawer_guide_rail_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.010 * S, 0.022 * S, L.drawerD * 0.92, 0.003 * S, 1, 2.5),
            matMetal
        );
        rail.position.set(sx * (L.innerW * 0.5 - 0.006 * S), drawerCenterY, shelfCenterZ);
        animGroup.add(rail);
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_return_pivot',
        animGroup,
        [0, drawerCenterY, L.rackD * 0.5 - 0.024 * S],
        {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] },
            defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_return_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'drawer_return_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    drawerOff.add(drawerBox);

    const drawerFront = markNamedPart(makeMesh(
        'drawer_return_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.008 * S, 2, 2.5)),
        matTrim
    ));
    drawerFront.position.set(0, 0, 0.008 * S);
    drawerOff.add(drawerFront);

    // Brass label bezel + decal mounted cleanly on front of drawer
    const drawerPlaque = makeMesh(
        'drawer_label_bezel',
        makeRoundedBox(0.24 * S, 0.056 * S, 0.010 * S, 0.004 * S, 1, 2.6),
        matBrass
    );
    mountOnBounds(drawerPlaque, drawerFront, '+z', 0.002 * S, [0, 0.022 * S, 0], drawerOff);

    const drawerDecalMat = makeCanvasDecal('decal_drawer_label', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.signBg;
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = pal.signBg;
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SOCKS & RETURNS', w * 0.5, h * 0.52, w * 0.86);
    }, { width: 384, height: 96, roughness: 0.45, transparent: false });
    mountSurfaceDecal('drawer_label_decal', drawerPlaque, drawerDecalMat, [0.22 * S, 0.044 * S], {
        face: '+z', surfaceOffset: 0.003 * S, conformToSurface: false, parent: drawerOff
    });

    // Twin ergonomic drawer pull handles
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hx = sx * Math.min(L.drawerW * 0.32, 0.34 * S);
        const pullBar = makeMesh(
            `drawer_pull_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.6)),
            matBrass
        );
        pullBar.position.set(hx, -0.028 * S, 0.036 * S);
        drawerOff.add(pullBar);
        for (const px of [-0.052 * S, 0.052 * S]) {
            makeStrutBetween(`drawer_pull_post_${tag}_${px > 0 ? 'a' : 'b'}`, [hx + px, -0.028 * S, 0.016 * S], [hx + px, -0.028 * S, 0.036 * S], 0.007 * S, matMetal, { parent: drawerOff, embed: 0.005 * S });
        }
    }

    // Fresh rolled rental socks inside the sliding drawer
    const sockRollGeo = makeRoundedBox(0.068 * S, 0.052 * S, 0.115 * S, 0.022 * S, 1, 2.2);
    const sockCount = Math.min(L.columns + 1, 5);
    for (let i = 0; i < sockCount; i++) {
        const sx = -L.drawerW * 0.36 + (sockCount > 1 ? (i / (sockCount - 1)) * L.drawerW * 0.72 : 0);
        const sock = makeMesh(`drawer_sock_roll_${i + 1}`, sockRollGeo, i % 2 === 0 ? matShoeCream : matShoeA);
        sock.position.set(sx, -0.028 * S, -L.drawerD * 0.44 + (i % 2) * 0.05 * S);
        sock.rotation.y = (rand() - 0.5) * 0.18;
        drawerOff.add(sock);
    }
    sockRollGeo.dispose();

    // 6. Optional Top Marquee Sign, Disinfectant Spray Caddy & Brannock Foot Sizer (hasTopSignCaddy)
    if (L.hasTopSignCaddy) {
        const signW = Math.min(L.rackW * 0.72, 0.88 * S);
        const signH = 0.21 * S;
        const signD = 0.072 * S;
        const signY = L.rackTopY + 0.16 * S + signH * 0.5;
        const signZ = -L.rackD * 0.32;

        // Twin vertical brushed-metal marquee risers
        for (const sx of [-1, 1]) {
            const px = sx * (signW * 0.36);
            makeStrutBetween(`marquee_post_${sx > 0 ? 'l' : 'r'}`, [px, L.rackTopY - 0.008 * S, signZ], [px, signY - signH * 0.44, signZ], 0.016 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
            const flange = makeMesh(`marquee_flange_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.068 * S, 0.016 * S, 0.068 * S, 0.005 * S, 1, 2.5), matBrass);
            flange.position.set(px, L.rackTopY + 0.006 * S, signZ);
            animGroup.add(flange);
        }

        const marqueeBox = markNamedPart(makeMesh(
            'rack_marquee_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.018 * S, 2, 2.4)),
            matTrim
        ));
        marqueeBox.position.set(0, signY, signZ);
        animGroup.add(marqueeBox);
        bodyCollTargets.push(marqueeBox);

        // Localized top glow bar on marquee
        const marqueeGlow = makeMesh(
            'rack_marquee_glow_bar',
            makeRoundedBox(signW - 0.06 * S, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.5),
            matGlow,
            false
        );
        marqueeGlow.position.set(0, signY + signH * 0.5 + 0.004 * S, signZ + signD * 0.32);
        animGroup.add(marqueeGlow);

        // Rear service plate on marquee back
        const marqueeRearPlate = makeMesh(
            'rack_marquee_rear_plate',
            makeRoundedBox(signW * 0.72, signH * 0.62, 0.012 * S, 0.004 * S, 1, 2.5),
            matMetal
        );
        marqueeRearPlate.position.set(0, signY, signZ - signD * 0.5 - 0.003 * S);
        animGroup.add(marqueeRearPlate);

        const marqueeDecalMat = makeCanvasDecal('decal_marquee_sign', (ctx, w, h) => {
            ctx.fillStyle = pal.signBg;
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = pal.brass;
            ctx.lineWidth = 10;
            ctx.strokeRect(10, 10, w - 20, h - 20);
            ctx.fillStyle = pal.shoeA;
            ctx.beginPath();
            ctx.arc(62, h * 0.5, 24, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#FFF6E5';
            ctx.beginPath();
            ctx.arc(56, h * 0.44, 4, 0, Math.PI * 2);
            ctx.arc(68, h * 0.44, 4, 0, Math.PI * 2);
            ctx.arc(62, h * 0.56, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#FFF6E5';
            ctx.font = 'bold 46px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('RENTAL SHOES', w * 0.55, h * 0.39, w * 0.74);
            ctx.fillStyle = pal.glow;
            ctx.font = 'bold 24px sans-serif';
            ctx.fillText('SANITIZED • ALL SIZES', w * 0.55, h * 0.72, w * 0.72);
        }, {
            width: 512, height: 160, roughness: 0.36, transparent: false,
            dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.08,
            nightEmissive: pal.glow, nightEmissiveIntensity: 0.55
        });
        mountSurfaceDecal('marquee_sign_decal', marqueeBox, marqueeDecalMat, [signW * 0.90, signH * 0.80], {
            face: '+z', surfaceOffset: 0.004 * S, conformToSurface: false
        });

        // Asymmetric Hero Accent: Disinfectant Spray Caddy (Left Top)
        const caddyX = -L.rackW * 0.28;
        const caddyZ = 0.05 * S;
        const sprayTray = markNamedPart(makeMesh(
            'counter_spray_tray',
            makeRecessedPanel(0.24 * S, 0.036 * S, 0.16 * S, 0.014 * S, 0.024 * S, 0.005 * S, { upAxis: '+y' }),
            matMetal
        ));
        sprayTray.position.set(caddyX, L.rackTopY + 0.016 * S, caddyZ);
        animGroup.add(sprayTray);

        const canGeo = makeLatheProfile([
            [0, 0], [0.030 * S, 0], [0.032 * S, 0.145 * S],
            [0.020 * S, 0.168 * S], [0.012 * S, 0.172 * S], [0, 0.172 * S]
        ], 12);
        const capGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.018 * S, 0.034 * S], [0, 0.034 * S]
        ], 10);
        for (const [idx, ox] of [-0.048 * S, 0.036 * S].entries()) {
            const can = makeMesh(`disinfectant_can_${idx + 1}`, canGeo, idx === 0 ? matSprayCan : matShoeB);
            can.position.set(caddyX + ox, L.rackTopY + 0.010 * S, caddyZ + (idx === 0 ? -0.012 * S : 0.014 * S));
            const cap = makeMesh(`disinfectant_cap_${idx + 1}`, capGeo, matShoeCream);
            cap.position.set(caddyX + ox, L.rackTopY + 0.180 * S, caddyZ + (idx === 0 ? -0.012 * S : 0.014 * S));
            animGroup.add(can, cap);
        }
        canGeo.dispose();
        capGeo.dispose();

        // Asymmetric Hero Accent: Brannock Shoe-Size Measuring Plate (Right Top)
        const sizerX = L.rackW * 0.26;
        const sizerZ = 0.055 * S;
        const sizerPlate = markNamedPart(makeMesh(
            'brannock_sizer_plate',
            makeRoundedBox(0.115 * S, 0.012 * S, 0.275 * S, 0.005 * S, 1, 2.5),
            matBrass
        ));
        sizerPlate.position.set(sizerX, L.rackTopY + 0.006 * S, sizerZ);
        sizerPlate.rotation.y = -0.14;
        const heelCup = makeMesh(
            'brannock_heel_cup',
            makeRoundedBox(0.088 * S, 0.038 * S, 0.032 * S, 0.010 * S, 1, 2.4),
            matMetal
        );
        heelCup.position.set(sizerX - 0.016 * S, L.rackTopY + 0.024 * S, sizerZ - 0.105 * S);
        heelCup.rotation.y = -0.14;
        const slideTab = makeMesh(
            'brannock_slide_tab',
            makeRoundedBox(0.052 * S, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.5),
            matShoeA
        );
        slideTab.position.set(sizerX + 0.026 * S, L.rackTopY + 0.018 * S, sizerZ + 0.042 * S);
        slideTab.rotation.y = -0.14;
        animGroup.add(sizerPlate, heelCup, slideTab);
    }

    // 7. Standard Hardware Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.rackTopY, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [L.rackW * 0.24, L.rackTopY, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(bodyCollTargets, { name: 'col_rack_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_drawer_return', type: 'box', parentNode: drawerOff, layer: 'prop' });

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