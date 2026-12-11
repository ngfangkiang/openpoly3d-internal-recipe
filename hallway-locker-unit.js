// Asset: hallway_locker_unit | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Multi-bay institutional school hallway locker bank with recessed cavities, hinged doors, louvers, padlocks, and optional sloped hood.
export const meta = {
    id: 'hallway_locker_unit',
    name: 'Hallway Locker Unit',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.90, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_door', 'campus_locker', 'surface_placement'],
    sceneTags: ['locker', 'hallway', 'school', 'campus', 'storage', 'cabinet', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'campus_cobalt', options: ['campus_cobalt', 'varsity_crimson', 'sage_industrial', 'cream_retro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bayCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasSlopedHood: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Campus Cobalt 3-Bay', values: { colorway: 'campus_cobalt', accentColor: '', bayCount: 3, hasSlopedHood: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cream 2-Bay', values: { colorway: 'cream_retro', accentColor: '', bayCount: 2, hasSlopedHood: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Varsity Crimson 4-Bay Open', values: { colorway: 'varsity_crimson', accentColor: '', bayCount: 4, hasSlopedHood: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'After-Hours Hallway', values: { colorway: 'sage_industrial', accentColor: '#00E5FF', bayCount: 3, hasSlopedHood: false, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Varsity 2-Bay Sloped', values: { colorway: 'varsity_crimson', accentColor: '#FF9E2C', bayCount: 2, hasSlopedHood: true, openAmount: 0.6, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['classroom_student_desk', 'hallway_drinking_fountain', 'campus_notice_board', 'library_bookcase_unit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['campus_cobalt', 'varsity_crimson', 'sage_industrial', 'cream_retro'], 'campus_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bayCount = clampInt(options.bayCount, 2, 4, 3);
    const hasSlopedHood = options.hasSlopedHood !== undefined ? Boolean(options.hasSlopedHood) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bayCount, hasSlopedHood, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        campus_cobalt: { body: '#2F6FD6', interior: '#C7D3E3', plinth: '#2E343E', metal: '#B8C4D0', brass: '#D4A24C', propA: '#C93B4B', propB: '#E2A83B', glow: '#00E5FF' },
        varsity_crimson: { body: '#B83242', interior: '#DDD3C8', plinth: '#2A2D34', metal: '#C2CDD8', brass: '#D8A648', propA: '#2F6FD6', propB: '#3B8C5A', glow: '#FF9E2C' },
        sage_industrial: { body: '#4D7B6A', interior: '#CFD6D0', plinth: '#28302E', metal: '#B4BFC8', brass: '#C89B42', propA: '#D46A3C', propB: '#3C5F8C', glow: '#00E5FF' },
        cream_retro: { body: '#D9CEB8', interior: '#EAE4D8', plinth: '#4A433B', metal: '#BCC5CE', brass: '#CC9640', propA: '#C93B4B', propB: '#3B8C5A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.campus_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bayW = 0.36 * S;
    const totalW = bayCount * bayW + 0.044 * S;
    const L = strictLayout({
        S, bayCount, hasSlopedHood,
        bayW, totalW,
        cabD: 0.46 * S,
        footH: 0.024 * S,
        plinthH: 0.12 * S,
        bodyH: 1.66 * S,
        hoodH: hasSlopedHood ? 0.15 * S : 0.036 * S,
        sideWallT: 0.022 * S,
        deckT: 0.022 * S,
        doorW: bayW - 0.016 * S,
        doorH: 1.66 * S - 0.052 * S,
        doorThick: 0.022 * S,
        rFoot: 0.022 * S,
        rHinge: 0.0085 * S,
        rDial: 0.019 * S,
        rRod: 0.008 * S,
        smoothness: clamp(roleProfile.smoothness, 2.25, 2.60, 2.45)
    });

    const matBody = makeMat('mat_locker_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.28, hdrMetalness: 0.54,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matInterior = makeMat('mat_locker_interior', 'secondary_trim', {
        color: pal.interior, roughness: 0.62, metalness: 0.14, hdrMetalness: 0.32,
        microKind: 'metal', aoBottom: 0.65, aoTop: 1.0
    });
    const matPlinth = makeMat('mat_locker_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.72, metalness: 0.20, hdrMetalness: 0.42,
        microKind: 'metal'
    });
    const matRubber = makeMat('mat_locker_rubber', 'secondary_trim', {
        color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_locker_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_locker_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matPropA = makeMat('mat_prop_book_a', 'cloth_accent', {
        color: pal.propA, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPropB = makeMat('mat_prop_book_b', 'cloth_accent', {
        color: pal.propB, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPages = makeMat('mat_prop_pages', 'wood_natural', {
        color: '#F2EAD9', roughness: 0.86, metalness: 0.0
    });
    const matLed = makeMat('mat_locker_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.campus_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_locker_body) matByName.mat_locker_body.color.set(p.body);
        if (matByName.mat_locker_interior) matByName.mat_locker_interior.color.set(p.interior);
        if (matByName.mat_locker_plinth) matByName.mat_locker_plinth.color.set(p.plinth);
        if (matByName.mat_locker_metal) matByName.mat_locker_metal.color.set(p.metal);
        if (matByName.mat_locker_brass) matByName.mat_locker_brass.color.set(p.brass);
        if (matByName.mat_prop_book_a) matByName.mat_prop_book_a.color.set(p.propA);
        if (matByName.mat_prop_book_b) matByName.mat_prop_book_b.color.set(p.propB);
        if (matByName.mat_locker_led) {
            matByName.mat_locker_led.color.set(g);
            setDayEmissive(matByName.mat_locker_led, g, 0.22);
            setNightEmissive(matByName.mat_locker_led, g, 1.55);
        }
    });

    const bodyCenterY = L.plinthH + L.bodyH * 0.5;
    const bodyTopY = L.plinthH + L.bodyH;
    const frontZ = L.cabD * 0.5;
    const backZ = -L.cabD * 0.5;

    // 1. Leveling feet & recessed toe-kick plinth
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 0.92, L.footH * 0.55], [L.rFoot * 0.68, L.footH], [0, L.footH]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`locker_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.totalW * 0.5 - 0.06 * S), 0, sz * (L.cabD * 0.5 - 0.06 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthHNet = L.plinthH - L.footH * 0.5;
    const plinth = markNamedPart(makeMesh('locker_plinth_base', makeRoundedBox(L.totalW - 0.024 * S, plinthHNet, L.cabD - 0.032 * S, 0.008 * S, 2, L.smoothness), matPlinth));
    plinth.position.set(0, L.footH * 0.5 + plinthHNet * 0.5, -0.004 * S);
    animGroup.add(plinth);

    const toeKickStrip = makeMesh('locker_toekick_trim', makeRoundedBox(L.totalW - 0.06 * S, 0.026 * S, 0.012 * S, 0.004 * S, 1, 2.5), matMetal);
    toeKickStrip.position.set(0, L.footH + 0.026 * S, frontZ - 0.020 * S);
    animGroup.add(toeKickStrip);

    // 2. Outer cabinet frame (bottom deck, top deck, side walls, rear service panel & wall-mount rails)
    const bottomDeck = markNamedPart(makeMesh('locker_bottom_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.totalW, L.deckT, L.cabD, 0.007 * S, 2, L.smoothness)), matBody));
    bottomDeck.position.set(0, L.plinthH + L.deckT * 0.5, 0);
    const topDeck = markNamedPart(makeMesh('locker_top_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.totalW, L.deckT, L.cabD, 0.007 * S, 2, L.smoothness)), matBody));
    topDeck.position.set(0, bodyTopY - L.deckT * 0.5, 0);
    animGroup.add(bottomDeck, topDeck);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = markNamedPart(makeMesh(`locker_side_wall_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.sideWallT, L.bodyH - L.deckT * 1.4, L.cabD - 0.008 * S, 0.006 * S, 2, L.smoothness)), matBody));
        sideWall.position.set(sgn * (L.totalW * 0.5 - L.sideWallT * 0.5), bodyCenterY, 0);
        const sideBead = makeMesh(`locker_side_rib_${tag}`, makeRoundedBox(0.008 * S, L.bodyH * 0.78, L.cabD * 0.64, 0.003 * S, 1, 2.5), matBody);
        sideBead.position.set(sgn * (L.totalW * 0.5 + 0.002 * S), bodyCenterY, 0);
        animGroup.add(sideWall, sideBead);
    }

    // Detailed rear service panel (-Z) to prevent blank back view
    const rearPanel = markNamedPart(makeMesh('locker_rear_service_panel', makeRecessedPanel(L.totalW - 0.056 * S, L.bodyH - 0.056 * S, 0.030 * S, 0.032 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }), matBody));
    rearPanel.position.set(0, bodyCenterY, backZ + 0.015 * S);
    animGroup.add(rearPanel);

    const railGeo = makeRoundedBox(L.totalW - 0.09 * S, 0.042 * S, 0.016 * S, 0.004 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0, 0.008 * S]], 6);
    for (const [ri, ry] of [L.plinthH + L.bodyH * 0.22, L.plinthH + L.bodyH * 0.78].entries()) {
        const rail = makeMesh(`locker_rear_rail_${ri + 1}`, railGeo, matPlinth);
        rail.position.set(0, ry, backZ - 0.004 * S);
        animGroup.add(rail);
        for (const sx of [-1, 1]) {
            const bolt = makeMesh(`locker_rear_bolt_${ri + 1}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matMetal);
            bolt.rotation.x = -Math.PI * 0.5;
            bolt.position.set(sx * (L.totalW * 0.5 - 0.09 * S), ry, backZ - 0.011 * S);
            animGroup.add(bolt);
        }
    }
    railGeo.dispose();
    boltGeo.dispose();

    // 3. Individual recessed locker bays, interior shelves, hooks, props & articulated doors
    const bayOuterW = L.bayW - 0.012 * S;
    const bayInnerH = L.bodyH - L.deckT * 2 - 0.008 * S;
    const bayDepth = L.cabD - 0.044 * S;
    const bayRecessD = bayDepth - 0.022 * S;
    const bayCavityGeo = makeRecessedPanel(bayOuterW, bayInnerH, bayDepth, 0.016 * S, bayRecessD, 0.004 * S, { upAxis: '+z' });
    const mullionGeo = makeRoundedBox(0.016 * S, L.bodyH - L.deckT * 1.6, 0.028 * S, 0.004 * S, 1, 2.5);
    const shelfGeo = makeRoundedBox(bayOuterW - 0.036 * S, 0.016 * S, bayRecessD - 0.024 * S, 0.004 * S, 1, 2.5);
    const doorLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.006 * S, 2, L.smoothness));
    const louverGeo = makeRoundedBox(L.doorW * 0.58, 0.011 * S, 0.010 * S, 0.003 * S, 1, 2.4);
    const handleCupGeo = makeRecessedPanel(0.052 * S, 0.115 * S, 0.016 * S, 0.009 * S, 0.010 * S, 0.003 * S, { upAxis: '+z' });
    const latchGeo = makeRoundedBox(0.016 * S, 0.046 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    const hingeGeo = makeLatheProfile([[0, -0.024 * S], [L.rHinge, -0.024 * S], [L.rHinge, 0.024 * S], [0, 0.024 * S]], 8);
    const plateGeo = makeRoundedBox(0.088 * S, 0.042 * S, 0.008 * S, 0.003 * S, 1, 2.4);
    const lockBodyGeo = makeLatheProfile([[0, -0.008 * S], [L.rDial, -0.008 * S], [L.rDial, 0.008 * S], [0, 0.008 * S]], 12);
    const shackleGeo = makeTaperedTube([
        [-0.010 * S, 0.004 * S, 0], [-0.010 * S, 0.022 * S, 0],
        [0, 0.029 * S, 0], [0.010 * S, 0.022 * S, 0], [0.010 * S, 0.004 * S, 0]
    ], 0.0032 * S, 10, 6);

    const heroBayIdx = Math.floor(L.bayCount / 2);

    const drawNumberPlate = (numStr) => makeCanvasDecal(`decal_locker_num_${numStr}`, (ctx, w, h) => {
        ctx.fillStyle = '#1E242D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F7F3E8';
        ctx.font = 'bold 72px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(numStr, w * 0.5, h * 0.54, w - 40);
    }, { width: 256, height: 128, roughness: 0.35, metalness: 0.15 });

    const matClubSticker = makeCanvasDecal('decal_campus_sticker', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2F6FD6';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, h * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1E242D';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GO TEAM!', w * 0.5, h * 0.78, w - 28);
    }, { width: 256, height: 256, roughness: 0.45, metalness: 0.02 });

    for (let i = 0; i < L.bayCount; i++) {
        const bx = -((L.bayCount - 1) * 0.5) * L.bayW + i * L.bayW;
        const bayNum = 101 + i;

        const bayMesh = markNamedPart(makeMesh(`locker_bay_${i + 1}`, bayCavityGeo, matInterior));
        bayMesh.position.set(bx, bodyCenterY, 0.008 * S);
        animGroup.add(bayMesh);

        if (i < L.bayCount - 1) {
            const mul = makeMesh(`locker_mullion_${i + 1}`, mullionGeo, matBody);
            mul.position.set(bx + L.bayW * 0.5, bodyCenterY, frontZ - 0.018 * S);
            animGroup.add(mul);
        }

        // Interior upper book shelf, lower shoe shelf & coat rod
        const upShelfY = L.plinthH + L.bodyH * 0.76;
        const lowShelfY = L.plinthH + L.bodyH * 0.14;
        const upShelf = makeMesh(`locker_shelf_top_${i + 1}`, shelfGeo, matInterior);
        upShelf.position.set(bx, upShelfY, -0.004 * S);
        const lowShelf = makeMesh(`locker_shelf_bot_${i + 1}`, shelfGeo, matInterior);
        lowShelf.position.set(bx, lowShelfY, -0.004 * S);
        animGroup.add(upShelf, lowShelf);

        makeStrutBetween(
            `locker_coat_rod_${i + 1}`,
            [bx - bayOuterW * 0.42, upShelfY - 0.06 * S, -0.01 * S],
            [bx + bayOuterW * 0.42, upShelfY - 0.06 * S, -0.01 * S],
            L.rRod, matMetal, { parent: animGroup, embed: 0.008 * S }
        );

        // Interior storytelling props (textbooks & backpack/binder)
        const bookMat1 = i % 2 === 0 ? matPropA : matPropB;
        const bookMat2 = i % 2 === 0 ? matPropB : matPropA;
        const book1 = makeMesh(`locker_book_a_${i + 1}`, makeRoundedBox(0.18 * S, 0.036 * S, 0.22 * S, 0.005 * S, 1, 2.4), bookMat1);
        book1.position.set(bx - 0.02 * S, upShelfY + 0.026 * S, -0.01 * S);
        book1.rotation.y = (rand() - 0.5) * 0.14;
        const book2 = makeMesh(`locker_book_b_${i + 1}`, makeRoundedBox(0.16 * S, 0.030 * S, 0.20 * S, 0.004 * S, 1, 2.4), bookMat2);
        book2.position.set(bx + 0.01 * S, upShelfY + 0.058 * S, -0.015 * S);
        book2.rotation.y = (rand() - 0.5) * 0.22;
        animGroup.add(book1, book2);

        if (i === heroBayIdx) {
            const packBody = makeMesh('locker_interior_backpack', makeRoundedBox(0.21 * S, 0.30 * S, 0.14 * S, 0.032 * S, 2, 2.3), matPropA);
            packBody.position.set(bx, lowShelfY + 0.158 * S, -0.02 * S);
            packBody.rotation.y = 0.08;
            const packPocket = makeMesh('locker_backpack_pocket', makeRoundedBox(0.15 * S, 0.11 * S, 0.04 * S, 0.014 * S, 1, 2.3), matPropB);
            packPocket.position.set(bx + 0.005 * S, lowShelfY + 0.11 * S, 0.056 * S);
            packPocket.rotation.y = 0.08;
            animGroup.add(packBody, packPocket);
        } else {
            const binder = makeMesh(`locker_binder_${i + 1}`, makeRoundedBox(0.05 * S, 0.24 * S, 0.22 * S, 0.006 * S, 1, 2.4), matPages);
            binder.position.set(bx + (i === 0 ? -0.08 * S : 0.08 * S), lowShelfY + 0.128 * S, -0.02 * S);
            binder.rotation.z = i === 0 ? -0.06 : 0.06;
            animGroup.add(binder);
        }

        // Articulated locker door pivot on +X edge (swings outward toward +Z with +Y rotation)
        const pivotName = i === 0 ? 'door_l_pivot' : (i === L.bayCount - 1 ? 'door_r_pivot' : (i === 1 ? 'door_mid_pivot' : `door_bay_${i + 1}_pivot`));
        const bayOpenFactor = i === heroBayIdx ? 1.0 : (i === 0 ? 0.35 : 0.0);
        const maxDoorDeg = 105;
        const previewRad = THREE.MathUtils.degToRad(openAmount * bayOpenFactor * 88);

        const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [bx + L.doorW * 0.5, bodyCenterY, frontZ + 0.002 * S], {
            role: 'door_hinge', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: [0, maxDoorDeg] }, defaultOpenRatio: openAmount * bayOpenFactor
        }));
        const doorOff = makeOffsetGroup(doorPivot, `${pivotName}_offset`, { rot: [0, previewRad, 0] });

        const doorLeaf = markNamedPart(makeMesh(`locker_door_leaf_${i + 1}`, doorLeafGeo, matBody));
        doorLeaf.position.set(-L.doorW * 0.5, 0, L.doorThick * 0.5);
        doorOff.add(doorLeaf);

        // Top & bottom ventilation louvers
        for (const [gi, baseY] of [L.doorH * 0.28, -L.doorH * 0.34].entries()) {
            for (let li = 0; li < 3; li++) {
                const slat = makeMesh(`locker_louver_${i + 1}_${gi}_${li}`, louverGeo, matBody);
                slat.position.set(-L.doorW * 0.5, baseY - li * 0.026 * S, L.doorThick + 0.003 * S);
                slat.rotation.x = 0.28;
                doorOff.add(slat);
            }
        }

        // Recessed chrome handle cup, lift latch & combination padlock
        const handleX = -L.doorW + 0.052 * S;
        const handleY = 0.04 * S;
        const handleCup = makeMesh(`locker_handle_cup_${i + 1}`, handleCupGeo, matMetal);
        handleCup.position.set(handleX, handleY, L.doorThick + 0.005 * S);
        const latch = makeMesh(`locker_latch_${i + 1}`, latchGeo, matBrass);
        latch.position.set(handleX, handleY + 0.012 * S, L.doorThick + 0.012 * S);
        doorOff.add(handleCup, latch);

        const lockBody = makeMesh(`locker_padlock_${i + 1}`, lockBodyGeo, i === heroBayIdx ? matBrass : matPlinth);
        lockBody.rotation.x = Math.PI * 0.5;
        lockBody.position.set(handleX, handleY - 0.042 * S, L.doorThick + 0.017 * S);
        const shackle = makeMesh(`locker_shackle_${i + 1}`, shackleGeo, matMetal);
        shackle.position.set(handleX, handleY - 0.036 * S, L.doorThick + 0.015 * S);
        doorOff.add(lockBody, shackle);

        // External knuckle hinges on +X edge
        for (const [hi, hy] of [L.doorH * 0.34, -L.doorH * 0.34].entries()) {
            const hinge = makeMesh(`locker_hinge_${i + 1}_${hi + 1}`, hingeGeo, matMetal);
            hinge.position.set(0, hy, 0.002 * S);
            doorOff.add(hinge);
        }

        // Number plate + crisp canvas decal
        const numPlate = makeMesh(`locker_num_plate_${i + 1}`, plateGeo, matMetal);
        numPlate.position.set(-L.doorW * 0.5, L.doorH * 0.40, L.doorThick + 0.004 * S);
        doorOff.add(numPlate);
        const numDecalMat = drawNumberPlate(String(bayNum));
        mountSurfaceDecal(`locker_num_decal_${i + 1}`, numPlate, numDecalMat, [0.078 * S, 0.034 * S], { face: '+z', surfaceOffset: 0.0045 });

        // Hero asymmetric campus sticker on middle door
        if (i === heroBayIdx) {
            const stickerBacking = makeMesh('locker_club_sticker_pad', makeRoundedBox(0.088 * S, 0.088 * S, 0.004 * S, 0.002 * S, 1, 2.4), matPages);
            stickerBacking.position.set(-L.doorW * 0.46, L.doorH * 0.14, L.doorThick + 0.003 * S);
            stickerBacking.rotation.z = -0.09;
            doorOff.add(stickerBacking);
            mountSurfaceDecal('locker_club_sticker_decal', stickerBacking, matClubSticker, [0.082 * S, 0.082 * S], { face: '+z', surfaceOffset: 0.0045 });
        }

        // Sockets per bay
        addSocket(`slot_${i + 1}`, animGroup, [bx, upShelfY + 0.012 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
        if (i === heroBayIdx) {
            addSocket('interior_socket', animGroup, [bx, lowShelfY + 0.012 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
        }
    }

    bayCavityGeo.dispose(); mullionGeo.dispose(); shelfGeo.dispose();
    doorLeafGeo.dispose(); louverGeo.dispose(); handleCupGeo.dispose();
    latchGeo.dispose(); hingeGeo.dispose(); plateGeo.dispose();
    lockBodyGeo.dispose(); shackleGeo.dispose();

    // 4. Sloped anti-clutter institutional hood OR flat stackable top with hall props
    let topStackY = bodyTopY;
    if (L.hasSlopedHood) {
        const hoodProfile = [
            [-L.cabD * 0.49, 0],
            [L.cabD * 0.49, 0],
            [L.cabD * 0.49, 0.026 * S],
            [-L.cabD * 0.49, L.hoodH]
        ];
        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodProfile, L.totalW - 0.016 * S, 0.006 * S, { axis: 'x', bevelSegments: 2 }));
        const hoodMesh = markNamedPart(makeMesh('locker_sloped_hood', hoodGeo, matBody));
        hoodMesh.position.set(0, bodyTopY - 0.004 * S, 0);
        animGroup.add(hoodMesh);
        topStackY = bodyTopY + L.hoodH;
    } else {
        const crownCap = markNamedPart(makeMesh('locker_flat_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.016 * S, L.hoodH, L.cabD - 0.016 * S, 0.008 * S, 2, L.smoothness)), matPlinth));
        crownCap.position.set(0, bodyTopY + L.hoodH * 0.5 - 0.004 * S, 0);
        animGroup.add(crownCap);
        topStackY = bodyTopY + L.hoodH - 0.004 * S;

        // Asymmetric flat-top gym duffle & textbook stack
        const duffle = makeMesh('locker_top_gym_bag', makeRoundedBox(0.32 * S, 0.14 * S, 0.18 * S, 0.045 * S, 2, 2.2), matPropA);
        duffle.position.set(-L.totalW * 0.22, topStackY + 0.068 * S, 0.01 * S);
        duffle.rotation.y = 0.12;
        const bagStrap = makeMesh('locker_top_bag_strap', makeRoundedBox(0.14 * S, 0.148 * S, 0.026 * S, 0.006 * S, 1, 2.4), matPlinth);
        bagStrap.position.set(-L.totalW * 0.22, topStackY + 0.070 * S, 0.01 * S);
        bagStrap.rotation.y = 0.12;
        const topBook = makeMesh('locker_top_textbook', makeRoundedBox(0.19 * S, 0.036 * S, 0.24 * S, 0.005 * S, 1, 2.4), matPropB);
        topBook.position.set(L.totalW * 0.24, topStackY + 0.018 * S, 0.02 * S);
        topBook.rotation.y = -0.18;
        animGroup.add(duffle, bagStrap, topBook);
    }

    // Compact corridor bay beacon housing + localized night-safe LED bar
    const beaconY = L.hasSlopedHood ? bodyTopY + 0.042 * S : topStackY + 0.016 * S;
    const beaconHousing = markNamedPart(makeMesh('locker_corridor_beacon', makeRoundedBox(0.14 * S, 0.034 * S, 0.042 * S, 0.007 * S, 1, 2.5), matPlinth));
    beaconHousing.position.set(0, beaconY, frontZ - 0.036 * S);
    const beaconLed = makeMesh('locker_status_led', makeRoundedBox(0.095 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5), matLed, false);
    beaconLed.position.set(0, beaconY, frontZ - 0.013 * S);
    animGroup.add(beaconHousing, beaconLed);

    addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_locker_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}