// Asset: steampunk_bookshelf | Pack: interior | OpenPoly3D V1.0 Recipe
// Victorian mahogany & brass steampunk bookcase with recessed double cabinet doors,
// sliding clockwork drawer, copper steam piping, exposed gear train, and optional boiler crown.

export const meta = {
    id: 'steampunk_bookshelf',
    name: 'Steampunk Bookshelf',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.90, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_bookshelf', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['steampunk', 'bookshelf', 'library', 'victorian', 'brass', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'obsidian_copper', 'verdigris_oak'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.24, min: 0.96, max: 1.56, step: 0.12 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBoilerCrown: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aether Library Hero', values: { colorway: 'mahogany_brass', widthSpan: 1.24, shelfTiers: 3, hasBoilerCrown: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Study Case', values: { colorway: 'verdigris_oak', widthSpan: 0.96, shelfTiers: 2, hasBoilerCrown: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Boiler Archive', values: { colorway: 'obsidian_copper', widthSpan: 1.56, shelfTiers: 4, hasBoilerCrown: true, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Workshop', values: { colorway: 'mahogany_brass', widthSpan: 1.36, shelfTiers: 3, hasBoilerCrown: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Verdigris Stack', values: { colorway: 'verdigris_oak', widthSpan: 1.44, shelfTiers: 4, hasBoilerCrown: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['steampunk_inventor_desk', 'brass_orrery_globe', 'victorian_steam_lamp', 'clockwork_reading_chair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeCogPoints, makeTaperedTube, makeStrutBetween, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, inferSpatialPropRoleProfile, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'obsidian_copper', 'verdigris_oak'], 'mahogany_brass');
    const widthSpan = clamp(options.widthSpan, 0.96, 1.56, 1.24);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasBoilerCrown = options.hasBoilerCrown !== undefined ? Boolean(options.hasBoilerCrown) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasBoilerCrown, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: {
            wood: '#6E3B26', woodDark: '#482417', brass: '#D4A24C', copper: '#C26A3E',
            iron: '#343A42', leatherA: '#8E2B32', leatherB: '#2E5E5A', leatherC: '#B87B32',
            glass: '#A8DFF5', glow: '#FF9E2C'
        },
        obsidian_copper: {
            wood: '#33363E', woodDark: '#202329', brass: '#C89246', copper: '#D47244',
            iron: '#242930', leatherA: '#9C333B', leatherB: '#3A4E7A', leatherC: '#9E6E38',
            glass: '#9CD8F2', glow: '#FFB03A'
        },
        verdigris_oak: {
            wood: '#8A633C', woodDark: '#5B3E23', brass: '#CFA052', copper: '#4A8E7A',
            iron: '#39454A', leatherA: '#7E352E', leatherB: '#366E5E', leatherC: '#C48A3B',
            glass: '#B2E8DC', glow: '#66F0D8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;

    const footH = 0.075 * S;
    const plinthH = 0.065 * S;
    const cabH = 0.48 * S;
    const drawerTierH = 0.155 * S;
    const ledgeH = 0.045 * S;
    const tierH = 0.29 * S;
    const upperBayH = shelfTiers * tierH + 0.06 * S;
    const corniceH = 0.075 * S;
    const cabBotY = footH + plinthH;
    const cabTopY = cabBotY + cabH;
    const drawerBotY = cabTopY;
    const ledgeBotY = drawerBotY + drawerTierH;
    const ledgeTopY = ledgeBotY + ledgeH;
    const upperTopY = ledgeTopY + upperBayH;
    const corniceTopY = upperTopY + corniceH;

    const L = strictLayout({
        S,
        shelfTiers,
        hasBoilerCrown: hasBoilerCrown ? 1 : 0,
        cabW: widthSpan * S,
        cabD: 0.44 * S,
        upperW: (widthSpan - 0.06) * S,
        upperD: 0.36 * S,
        wallT: 0.042 * S,
        footH,
        plinthH,
        cabH,
        drawerTierH,
        ledgeH,
        tierH,
        upperBayH,
        corniceH,
        cabBotY,
        cabTopY,
        drawerBotY,
        ledgeBotY,
        ledgeTopY,
        upperTopY,
        corniceTopY,
        drawerW: (widthSpan - 0.14) * S,
        drawerH: 0.118 * S,
        drawerD: 0.36 * S,
        drawerStroke: 0.26 * S,
        rPipe: 0.020 * S,
        rDrum: 0.088 * S,
        rGauge: 0.056 * S,
        rKnob: 0.017 * S,
        rRod: 0.008 * S
    });

    const smooth = roleProfile.smoothness || 2.35;
    const matWood = makeMat('mat_shelf_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matWoodDark = makeMat('mat_shelf_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02 });
    const matBrass = makeMat('mat_shelf_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matCopper = makeMat('mat_shelf_copper', 'metal_hardware', { color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_shelf_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82 });
    const matLeatherA = makeMat('mat_book_leather_a', 'cloth_accent', { color: pal.leatherA, roughness: 0.76, metalness: 0.02, microKind: 'leather' });
    const matLeatherB = makeMat('mat_book_leather_b', 'secondary_trim', { color: pal.leatherB, roughness: 0.74, metalness: 0.02, microKind: 'leather' });
    const matLeatherC = makeMat('mat_book_leather_c', 'secondary_trim', { color: pal.leatherC, roughness: 0.75, metalness: 0.02, microKind: 'leather' });
    const matPaper = makeMat('mat_book_paper', 'secondary_trim', { color: '#EADCC2', roughness: 0.86, metalness: 0.0 });
    const matGlass = makeMat('mat_shelf_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_shelf_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matGaugeDial = makeCanvasDecal('mat_pressure_gauge_dial', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#F5E7C8';
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#3B2818'; ctx.lineWidth = w * 0.035;
        ctx.beginPath(); ctx.arc(cx, cy, rad * 0.90, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const r0 = rad * (i % 3 === 0 ? 0.64 : 0.74);
            const r1 = rad * 0.86;
            ctx.strokeStyle = i >= 9 ? '#B22A22' : '#2C221A';
            ctx.lineWidth = i % 3 === 0 ? w * 0.028 : w * 0.015;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx.stroke();
        }
        ctx.fillStyle = '#3B2818';
        ctx.font = `bold ${Math.round(w * 0.11)}px serif`;
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + rad * 0.44, rad * 0.9);
        ctx.strokeStyle = '#B22A22'; ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx - rad * 0.14, cy + rad * 0.10);
        ctx.lineTo(cx + rad * 0.48, cy - rad * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath(); ctx.arc(cx, cy, rad * 0.12, 0, Math.PI * 2); ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.05,
        dayEmissive: '#FFF2CC', dayEmissiveIntensity: 0.05,
        nightEmissive: pal.glow, nightEmissiveIntensity: 0.45
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_wood_dark) matByName.mat_shelf_wood_dark.color.set(p.woodDark);
        if (matByName.mat_shelf_brass) matByName.mat_shelf_brass.color.set(p.brass);
        if (matByName.mat_shelf_copper) matByName.mat_shelf_copper.color.set(p.copper);
        if (matByName.mat_shelf_iron) matByName.mat_shelf_iron.color.set(p.iron);
        if (matByName.mat_book_leather_a) matByName.mat_book_leather_a.color.set(p.leatherA);
        if (matByName.mat_book_leather_b) matByName.mat_book_leather_b.color.set(p.leatherB);
        if (matByName.mat_book_leather_c) matByName.mat_book_leather_c.color.set(p.leatherC);
        if (matByName.mat_shelf_glass) matByName.mat_shelf_glass.color.set(p.glass);
        if (matByName.mat_shelf_glow) {
            matByName.mat_shelf_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_shelf_glow, p.glow, 0.28);
            setNightEmissive(matByName.mat_shelf_glow, p.glow, 1.55);
        }
    });

    // ---- 1. Turned Bun Feet & Stepped Base Plinth ----
    const baseGroup = makeGroup('bookshelf_base_group');
    animGroup.add(baseGroup);

    const footGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.044 * S, 0.028 * S],
        [0.038 * S, 0.056 * S], [0.028 * S, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
    ], 12);
    const footCollarGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.036 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.cabW * 0.5 - 0.08 * S);
            const fz = sz * (L.cabD * 0.5 - 0.075 * S);
            const foot = markNamedPart(makeMesh(`shelf_foot_${tag}`, footGeo, matWoodDark));
            foot.position.set(fx, 0, fz);
            const collar = makeMesh(`shelf_foot_collar_${tag}`, footCollarGeo, matBrass);
            collar.position.set(fx, L.footH - 0.016 * S, fz);
            baseGroup.add(foot, collar);
        }
    }
    footGeo.dispose();
    footCollarGeo.dispose();

    const plinth = markNamedPart(makeMesh(
        'shelf_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.028 * S, L.plinthH, L.cabD + 0.024 * S, 0.014 * S, 2, smooth)),
        matWoodDark
    ));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    baseGroup.add(plinth);

    const plinthTrim = makeMesh(
        'shelf_plinth_brass_band',
        makeRoundedBox(L.cabW + 0.036 * S, 0.016 * S, L.cabD + 0.032 * S, 0.005 * S, 1, 2.5),
        matBrass
    );
    plinthTrim.position.set(0, L.footH + 0.018 * S, 0);
    baseGroup.add(plinthTrim);

    // ---- 2. Lower Cabinet (True Recessed Cavity + Interior Accumulators) ----
    const cabCenterY = L.cabBotY + L.cabH * 0.5;
    const lowerCab = markNamedPart(makeMesh(
        'shelf_lower_cabinet',
        makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallT, L.cabD - 0.055 * S, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    lowerCab.position.set(0, cabCenterY, 0);
    baseGroup.add(lowerCab);

    const innerShelf = makeMesh(
        'cabinet_inner_shelf',
        makeRoundedBox(L.cabW - L.wallT * 2.1, 0.022 * S, L.cabD - 0.10 * S, 0.004 * S, 1, 2.4),
        matWoodDark
    );
    innerShelf.position.set(0, cabCenterY + 0.02 * S, -0.02 * S);
    baseGroup.add(innerShelf);

    const tankGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.062 * S, 0.018 * S], [0.062 * S, 0.16 * S],
        [0.044 * S, 0.19 * S], [0.022 * S, 0.205 * S], [0, 0.205 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const tank = makeMesh(`cabinet_accumulator_${sx > 0 ? 'l' : 'r'}`, tankGeo, matCopper);
        tank.position.set(sx * (L.cabW * 0.22), L.cabBotY + L.wallT - 0.004 * S, -0.04 * S);
        baseGroup.add(tank);
    }
    tankGeo.dispose();

    // ---- 3. Articulated Double Cabinet Doors (Outward +Z Swing via OffsetGroup) ----
    const innerCabW = L.cabW - L.wallT * 2;
    const doorW = innerCabW * 0.5 - 0.006 * S;
    const doorH = L.cabH - L.wallT * 2 - 0.008 * S;
    const doorT = 0.026 * S;
    const doorZ = L.cabD * 0.5 + 0.008 * S;
    const maxDoorDeg = 102;
    const openDoorRad = (openAmount * maxDoorDeg * Math.PI) / 180;

    const cogDoorGeo = makeBeveledExtrude(makeCogPoints(8, 0.052 * S, 0.036 * S, 0.45), 0.012 * S, 0.003 * S, { bevelSegments: 1 });
    const knobGeo = makeLatheProfile([
        [0, 0], [0.010 * S, 0], [0.010 * S, 0.014 * S],
        [L.rKnob, 0.024 * S], [L.rKnob * 0.85, 0.036 * S], [0, 0.038 * S]
    ], 10);

    for (const sgn of [-1, 1]) {
        const isLeft = sgn > 0;
        const tag = isLeft ? 'l' : 'r';
        const hingeX = sgn * (innerCabW * 0.5);
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, cabCenterY, doorZ], {
            role: 'cabinet_door',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: isLeft ? [0, maxDoorDeg] : [-maxDoorDeg, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, {
            rot: [0, isLeft ? openDoorRad : -openDoorRad, 0]
        });

        const panelCx = -sgn * (doorW * 0.5);
        const panel = markNamedPart(makeMesh(
            `cabinet_door_${tag}`,
            makeRecessedPanel(doorW, doorH, doorT, 0.036 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }),
            matWood
        ));
        panel.position.set(panelCx, 0, 0);
        doorOff.add(panel);

        const doorCog = makeMesh(`door_cog_${tag}`, cogDoorGeo, matBrass);
        doorCog.position.set(panelCx, 0, doorT * 0.5 - 0.006 * S);
        doorOff.add(doorCog);

        const knob = makeMesh(`door_knob_${tag}`, knobGeo, matBrass);
        knob.rotation.x = Math.PI * 0.5;
        knob.position.set(-sgn * (doorW - 0.042 * S), 0.02 * S, doorT * 0.5);
        doorOff.add(knob);

        for (const hy of [-doorH * 0.34, doorH * 0.34]) {
            const strap = makeMesh(`door_hinge_strap_${tag}_${hy > 0 ? 't' : 'b'}`, makeRoundedBox(0.055 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.4), matIron);
            strap.position.set(-sgn * 0.028 * S, hy, doorT * 0.5 + 0.004 * S);
            doorOff.add(strap);
        }
    }
    cogDoorGeo.dispose();
    knobGeo.dispose();

    // ---- 4. Mid Clockwork Drawer Tier (Prismatic Slide) ----
    const drawerCenterY = L.drawerBotY + L.drawerTierH * 0.5;
    const drawerHousing = markNamedPart(makeMesh(
        'shelf_drawer_housing',
        makeRecessedPanel(L.cabW, L.drawerTierH, L.cabD, 0.026 * S, L.cabD - 0.045 * S, 0.006 * S, { upAxis: '+z' }),
        matWoodDark
    ));
    drawerHousing.position.set(0, drawerCenterY, 0);
    baseGroup.add(drawerHousing);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, drawerCenterY, L.cabD * 0.5 - 0.01 * S], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'clockwork_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'clockwork_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, smooth)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.012 * S);
    const drawerPlate = makeMesh(
        'clockwork_drawer_plate',
        makeRoundedBox(0.14 * S, 0.044 * S, 0.010 * S, 0.003 * S, 1, 2.4),
        matBrass
    );
    drawerPlate.position.set(0, 0, 0.026 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPlate);

    for (const sx of [-1, 1]) {
        const pull = makeMesh(`drawer_pull_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.095 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.5), matBrass);
        pull.position.set(sx * (L.drawerW * 0.30), 0, 0.032 * S);
        drawerOff.add(pull);
    }

    const scrollGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.24 * S], [0, 0.24 * S]], 10);
    const scroll = makeMesh('drawer_parchment_scroll', scrollGeo, matPaper);
    scroll.rotation.z = Math.PI * 0.5;
    scroll.position.set(0.12 * S, -0.016 * S, -L.drawerD * 0.46);
    const compassDisc = makeMesh('drawer_astrolabe_disc', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.014 * S], [0, 0.014 * S]], 12), matBrass);
    compassDisc.position.set(-0.16 * S, -0.036 * S, -L.drawerD * 0.48);
    drawerOff.add(scroll, compassDisc);
    scrollGeo.dispose();

    // ---- 5. Stepped Waist Ledge ----
    const waistLedge = markNamedPart(makeMesh(
        'shelf_waist_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.046 * S, L.ledgeH, L.cabD + 0.042 * S, 0.012 * S, 2, smooth)),
        matWood
    ));
    waistLedge.position.set(0, L.ledgeBotY + L.ledgeH * 0.5, 0.008 * S);
    const waistTrim = makeMesh(
        'shelf_waist_brass_strip',
        makeRoundedBox(L.cabW + 0.054 * S, 0.014 * S, L.cabD + 0.050 * S, 0.004 * S, 1, 2.5),
        matBrass
    );
    waistTrim.position.set(0, L.ledgeBotY + L.ledgeH * 0.5, 0.008 * S);
    animGroup.add(waistLedge, waistTrim);

    // ---- 6. Upper Bookcase Carcass, Shelves, Gallery Rods & Steampunk Tomes ----
    const upperGroup = makeGroup('bookshelf_upper_group');
    animGroup.add(upperGroup);
    const upperZ = -(L.cabD - L.upperD) * 0.5;
    const upperCenterY = L.ledgeTopY + L.upperBayH * 0.5;

    const upperShell = markNamedPart(makeMesh(
        'shelf_upper_carcass',
        makeRecessedPanel(L.upperW, L.upperBayH, L.upperD, L.wallT, L.upperD - 0.038 * S, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    upperShell.position.set(0, upperCenterY, upperZ);
    upperGroup.add(upperShell);

    const pilasterW = 0.048 * S;
    const rivetGeo = new THREE.SphereGeometry(0.008 * S, 6, 5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * (L.upperW * 0.5 - pilasterW * 0.45);
        const pilaster = makeMesh(`shelf_pilaster_${tag}`, makeRoundedBox(pilasterW, L.upperBayH - 0.01 * S, 0.026 * S, 0.006 * S, 1, 2.5), matIron);
        pilaster.position.set(px, upperCenterY, upperZ + L.upperD * 0.5 + 0.008 * S);
        upperGroup.add(pilaster);
        for (let r = 0; r <= shelfTiers; r++) {
            const ry = L.ledgeTopY + 0.045 * S + r * (L.upperBayH - 0.09 * S) / shelfTiers;
            const rivet = makeMesh(`pilaster_rivet_${tag}_${r}`, rivetGeo, matBrass);
            rivet.position.set(px, ry, upperZ + L.upperD * 0.5 + 0.020 * S);
            upperGroup.add(rivet);
        }
    }
    rivetGeo.dispose();

    const innerUpperW = L.upperW - L.wallT * 2.15;
    const bookMats = [matLeatherA, matLeatherB, matLeatherC, matWoodDark];
    const shelfFrontZ = upperZ + L.upperD * 0.5 - 0.022 * S;

    for (let t = 0; t < shelfTiers; t++) {
        const boardTopY = t === 0
            ? L.ledgeTopY + L.wallT
            : L.ledgeTopY + 0.03 * S + t * L.tierH;
        if (t > 0) {
            const board = markNamedPart(makeMesh(
                `shelf_board_${t}`,
                makeRoundedBox(innerUpperW + 0.012 * S, 0.026 * S, L.upperD - 0.048 * S, 0.005 * S, 1, 2.5),
                matWood
            ));
            board.position.set(0, boardTopY - 0.013 * S, upperZ + 0.008 * S);
            upperGroup.add(board);
        }

        // Brass gallery retainer bar across each tier
        makeStrutBetween(
            `shelf_gallery_rod_${t}`,
            [-innerUpperW * 0.49, boardTopY + 0.034 * S, shelfFrontZ],
            [innerUpperW * 0.49, boardTopY + 0.034 * S, shelfFrontZ],
            L.rRod,
            matBrass,
            { parent: upperGroup, embed: 0.012 * S }
        );

        // Populate books & steampunk curios on each shelf
        let curX = -innerUpperW * 0.46;
        const maxX = innerUpperW * 0.44;
        let idx = 0;
        while (curX < maxX - 0.08 * S) {
            if (t === shelfTiers - 1 && idx === 3 && curX < maxX - 0.16 * S) {
                // Glowing aether vacuum phial on upper shelf
                const phialX = curX + 0.055 * S;
                const phialBase = makeMesh(`shelf_phial_base_${t}`, makeLatheProfile([[0, 0], [0.038 * S, 0], [0.034 * S, 0.026 * S], [0, 0.026 * S]], 10), matBrass);
                phialBase.position.set(phialX, boardTopY - 0.003 * S, upperZ + 0.02 * S);
                const phialCore = makeMesh(`shelf_phial_core_${t}`, makeLatheProfile([[0, 0], [0.022 * S, 0], [0.024 * S, 0.11 * S], [0, 0.125 * S]], 10), matGlow, false);
                phialCore.position.set(phialX, boardTopY + 0.020 * S, upperZ + 0.02 * S);
                const phialGlass = makeMesh(`shelf_phial_glass_${t}`, makeLatheProfile([[0, 0], [0.030 * S, 0], [0.032 * S, 0.125 * S], [0.016 * S, 0.155 * S], [0, 0.16 * S]], 12), matGlass, false);
                phialGlass.position.set(phialX, boardTopY + 0.020 * S, upperZ + 0.02 * S);
                upperGroup.add(phialBase, phialCore, phialGlass);
                curX += 0.14 * S;
                idx++;
                continue;
            }
            if (t === 0 && idx === 4 && curX < maxX - 0.18 * S) {
                // Brass mini-globe curio on bottom open shelf
                const gx = curX + 0.075 * S;
                const gStand = makeMesh('curio_globe_stand', makeLatheProfile([[0, 0], [0.044 * S, 0], [0.016 * S, 0.05 * S], [0.022 * S, 0.07 * S], [0, 0.07 * S]], 10), matBrass);
                gStand.position.set(gx, boardTopY - 0.003 * S, upperZ + 0.02 * S);
                const gOrb = makeMesh('curio_globe_orb', new THREE.SphereGeometry(0.056 * S, 12, 10), matCopper);
                gOrb.position.set(gx, boardTopY + 0.122 * S, upperZ + 0.02 * S);
                upperGroup.add(gStand, gOrb);
                curX += 0.17 * S;
                idx++;
                continue;
            }

            const bW = (0.032 + rand() * 0.022) * S;
            const bH = (0.175 + rand() * 0.058) * S;
            const bD = (0.18 + rand() * 0.045) * S;
            const tiltZ = (rand() - 0.5) * 0.06;
            const matBook = bookMats[(t * 3 + idx) % bookMats.length];
            const book = makeMesh(`shelf_book_${t}_${idx}`, makeRoundedBox(bW, bH, bD, 0.005 * S, 1, 2.4), matBook);
            book.position.set(curX + bW * 0.5, boardTopY + bH * 0.5 - 0.004 * S, upperZ + 0.02 * S + (rand() - 0.5) * 0.025 * S);
            book.rotation.z = tiltZ;
            upperGroup.add(book);

            if (idx % 3 === 0) {
                const band = makeMesh(`shelf_book_band_${t}_${idx}`, makeRoundedBox(bW + 0.004 * S, 0.018 * S, 0.014 * S, 0.002 * S, 1, 2.4), matBrass);
                band.position.set(book.position.x, boardTopY + bH * 0.72, book.position.z + bD * 0.5 + 0.002 * S);
                band.rotation.z = tiltZ;
                upperGroup.add(band);
            }
            curX += bW + (0.006 + rand() * 0.010) * S;
            idx++;
            if (idx % 4 === 0) curX += 0.035 * S;
        }
    }

    // ---- 7. Asymmetric Steampunk Side Hardware (Left Steam Pipe + Gauge, Right Gear Train + Sconce) ----
    const leftPipeX = L.upperW * 0.5 + 0.036 * S;
    const pipePath = [
        [L.cabW * 0.5 - 0.02 * S, L.cabBotY + 0.14 * S, upperZ],
        [leftPipeX, L.cabBotY + 0.14 * S, upperZ],
        [leftPipeX, L.ledgeTopY + 0.12 * S, upperZ],
        [leftPipeX, L.upperTopY - 0.08 * S, upperZ],
        [L.upperW * 0.5 - 0.03 * S, L.upperTopY - 0.08 * S, upperZ]
    ];
    const sidePipe = markNamedPart(makeMesh('side_steam_pipe_l', makeTaperedTube(pipePath, L.rPipe, 14, 8), matCopper));
    animGroup.add(sidePipe);

    const flangeGeo = makeLatheProfile([[0, 0], [L.rPipe * 1.65, 0], [L.rPipe * 1.65, 0.020 * S], [0, 0.020 * S]], 10);
    for (const fy of [L.ledgeTopY + 0.22 * S, L.upperTopY - 0.24 * S]) {
        const flange = makeMesh(`pipe_flange_l_${fy.toFixed(2)}`, flangeGeo, matBrass);
        flange.position.set(leftPipeX, fy, upperZ);
        animGroup.add(flange);
        makeStrutBetween(`pipe_clamp_l_${fy.toFixed(2)}`, [L.upperW * 0.5 - 0.01 * S, fy + 0.01 * S, upperZ], [leftPipeX, fy + 0.01 * S, upperZ], 0.010 * S, matIron, { parent: animGroup, embed: 0.01 * S });
    }
    flangeGeo.dispose();

    // Circular Brass Pressure Gauge mounted on Left Pipe
    const gaugeY = L.ledgeTopY + L.upperBayH * 0.55;
    const gaugeBody = markNamedPart(makeMesh(
        'side_pressure_gauge',
        makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge * 1.06, 0.014 * S], [L.rGauge * 1.06, 0.034 * S], [L.rGauge * 0.92, 0.040 * S], [0, 0.040 * S]], 16),
        matBrass
    ));
    gaugeBody.rotation.x = Math.PI * 0.5;
    gaugeBody.position.set(leftPipeX, gaugeY, upperZ + L.rPipe * 0.6);
    animGroup.add(gaugeBody);
    mountSurfaceDecal('pressure_gauge_face', gaugeBody, matGaugeDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    // Right Side (-X): Exposed Clockwork Gear Train + Warm Filament Sconce
    const rightPlateX = -L.upperW * 0.5 - 0.014 * S;
    const gearPlate = markNamedPart(makeMesh(
        'side_gear_plate_r',
        makeRoundedBox(0.024 * S, 0.42 * S, 0.24 * S, 0.008 * S, 1, 2.4),
        matIron
    ));
    gearPlate.position.set(rightPlateX, L.ledgeTopY + L.upperBayH * 0.46, upperZ);
    animGroup.add(gearPlate);

    const gearSpecs = [
        { name: 'side_gear_main_r', teeth: 12, rOut: 0.095 * S, rIn: 0.072 * S, dy: 0.04 * S, dz: 0.02 * S, mat: matBrass },
        { name: 'side_gear_mid_r', teeth: 9, rOut: 0.064 * S, rIn: 0.046 * S, dy: -0.095 * S, dz: -0.035 * S, mat: matCopper },
        { name: 'side_gear_top_r', teeth: 8, rOut: 0.052 * S, rIn: 0.036 * S, dy: 0.145 * S, dz: -0.045 * S, mat: matBrass }
    ];
    for (const g of gearSpecs) {
        const gGeo = makeBeveledExtrude(makeCogPoints(g.teeth, g.rOut, g.rIn, 0.46), 0.018 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 });
        const gMesh = makeMesh(g.name, gGeo, g.mat);
        gMesh.position.set(rightPlateX - 0.018 * S, L.ledgeTopY + L.upperBayH * 0.46 + g.dy, upperZ + g.dz);
        animGroup.add(gMesh);
        gGeo.dispose();
    }

    // Side Filament Sconce on Right Upper Side
    const sconceY = L.upperTopY - 0.14 * S;
    makeStrutBetween('side_sconce_arm', [-L.upperW * 0.5 + 0.01 * S, sconceY, upperZ + 0.04 * S], [-L.upperW * 0.5 - 0.095 * S, sconceY + 0.03 * S, upperZ + 0.04 * S], 0.010 * S, matBrass, { parent: animGroup, embed: 0.01 * S });
    const sconceCap = makeMesh('side_sconce_cap', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.044 * S, 0.022 * S], [0.018 * S, 0.040 * S], [0, 0.040 * S]], 10), matCopper);
    sconceCap.position.set(-L.upperW * 0.5 - 0.095 * S, sconceY + 0.015 * S, upperZ + 0.04 * S);
    const sconceBulb = makeMesh('side_sconce_bulb', new THREE.SphereGeometry(0.026 * S, 10, 8), matGlow, false);
    sconceBulb.position.set(-L.upperW * 0.5 - 0.095 * S, sconceY - 0.012 * S, upperZ + 0.04 * S);
    const sconceGlass = makeMesh('side_sconce_glass', makeLatheProfile([[0, 0], [0.032 * S, 0.012 * S], [0.036 * S, 0.055 * S], [0.026 * S, 0.078 * S], [0, 0.078 * S]], 12), matGlass, false);
    sconceGlass.position.set(-L.upperW * 0.5 - 0.095 * S, sconceY - 0.056 * S, upperZ + 0.04 * S);
    animGroup.add(sconceCap, sconceBulb, sconceGlass);

    // ---- 8. Crown Cornice & Optional Steampunk Boiler Crest ----
    const cornice = markNamedPart(makeMesh(
        'shelf_top_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.upperW + 0.075 * S, L.corniceH, L.upperD + 0.068 * S, 0.016 * S, 2, smooth)),
        matWoodDark
    ));
    cornice.position.set(0, L.upperTopY + L.corniceH * 0.5, upperZ + 0.012 * S);
    const corniceTrim = makeMesh(
        'shelf_cornice_brass_trim',
        makeRoundedBox(L.upperW + 0.084 * S, 0.018 * S, L.upperD + 0.076 * S, 0.005 * S, 1, 2.5),
        matBrass
    );
    corniceTrim.position.set(0, L.upperTopY + L.corniceH * 0.35, upperZ + 0.012 * S);
    animGroup.add(cornice, corniceTrim);

    if (hasBoilerCrown) {
        const crownGroup = makeGroup('shelf_boiler_crown_group');
        animGroup.add(crownGroup);
        const drumLen = L.upperW * 0.46;
        const drumY = L.corniceTopY + L.rDrum + 0.028 * S;
        const drumGeo = makeLatheProfile([
            [0, -drumLen * 0.5], [L.rDrum * 0.82, -drumLen * 0.5],
            [L.rDrum, -drumLen * 0.44], [L.rDrum, drumLen * 0.44],
            [L.rDrum * 0.82, drumLen * 0.5], [0, drumLen * 0.5]
        ], 16);
        const boilerDrum = markNamedPart(makeMesh('crown_boiler_drum', drumGeo, matCopper));
        boilerDrum.rotation.z = -Math.PI * 0.5;
        boilerDrum.position.set(0, drumY, upperZ);
        crownGroup.add(boilerDrum);
        drumGeo.dispose();

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const cradle = makeMesh(`crown_boiler_cradle_${tag}`, makeRoundedBox(0.036 * S, 0.065 * S, L.rDrum * 1.85, 0.008 * S, 1, 2.4), matIron);
            cradle.position.set(sx * drumLen * 0.32, L.corniceTopY + 0.024 * S, upperZ);
            crownGroup.add(cradle);

            const ringGeo = makeLatheProfile([[0, 0], [L.rDrum * 1.07, 0], [L.rDrum * 1.07, 0.020 * S], [0, 0.020 * S]], 16);
            const band = makeMesh(`crown_boiler_band_${tag}`, ringGeo, matBrass);
            band.rotation.z = -Math.PI * 0.5;
            band.position.set(sx * drumLen * 0.28, drumY, upperZ);
            crownGroup.add(band);
            ringGeo.dispose();

            const archPipe = makeMesh(`crown_steam_arch_${tag}`, makeTaperedTube([
                [sx * drumLen * 0.46, drumY, upperZ],
                [sx * (drumLen * 0.58 + 0.06 * S), drumY, upperZ],
                [sx * (drumLen * 0.62 + 0.07 * S), L.corniceTopY - 0.01 * S, upperZ]
            ], L.rPipe * 0.85, 10, 8), matCopper);
            crownGroup.add(archPipe);

            const lanternBase = makeMesh(`crown_lantern_base_${tag}`, makeLatheProfile([[0, 0], [0.036 * S, 0], [0.028 * S, 0.032 * S], [0, 0.032 * S]], 10), matBrass);
            lanternBase.position.set(sx * (L.upperW * 0.44), L.corniceTopY - 0.006 * S, upperZ + 0.04 * S);
            const lanternBulb = makeMesh(`crown_lantern_glow_${tag}`, new THREE.SphereGeometry(0.026 * S, 10, 8), matGlow, false);
            lanternBulb.position.set(sx * (L.upperW * 0.44), L.corniceTopY + 0.054 * S, upperZ + 0.04 * S);
            const lanternDome = makeMesh(`crown_lantern_glass_${tag}`, makeLatheProfile([[0, 0], [0.034 * S, 0.015 * S], [0.034 * S, 0.058 * S], [0.016 * S, 0.082 * S], [0, 0.084 * S]], 12), matGlass, false);
            lanternDome.position.set(sx * (L.upperW * 0.44), L.corniceTopY + 0.024 * S, upperZ + 0.04 * S);
            crownGroup.add(lanternBase, lanternBulb, lanternDome);
        }

        const crestCogGeo = makeBeveledExtrude(makeCogPoints(12, 0.115 * S, 0.084 * S, 0.46), 0.022 * S, 0.004 * S, { bevelSegments: 1 });
        const crestCog = markNamedPart(makeMesh('crown_cogwheel_crest', crestCogGeo, matBrass));
        crestCog.position.set(0, drumY + 0.02 * S, upperZ + L.rDrum + 0.010 * S);
        crownGroup.add(crestCog);
        crestCogGeo.dispose();

        const crownGauge = makeMesh('crown_chronometer_bezel', makeLatheProfile([[0, 0], [L.rGauge * 1.15, 0], [L.rGauge * 1.15, 0.024 * S], [0, 0.024 * S]], 16), matBrass);
        crownGauge.rotation.x = Math.PI * 0.5;
        crownGauge.position.set(0, drumY + 0.02 * S, upperZ + L.rDrum + 0.022 * S);
        crownGroup.add(crownGauge);
        mountSurfaceDecal('crown_chronometer_dial', crownGauge, matGaugeDial, [L.rGauge * 1.95, L.rGauge * 1.95], {
            face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: crownGroup
        });
    } else {
        const finialGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.028 * S, 0.024 * S], [0.016 * S, 0.055 * S],
            [0.028 * S, 0.088 * S], [0.010 * S, 0.120 * S], [0, 0.125 * S]
        ], 10);
        for (const sx of [-1, 1]) {
            const finial = makeMesh(`cornice_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            finial.position.set(sx * (L.upperW * 0.45), L.corniceTopY - 0.006 * S, upperZ + L.upperD * 0.36);
            animGroup.add(finial);
        }
        finialGeo.dispose();
    }

    // ---- 9. Back-3/4 Polish (Rear Wainscoting, Iron Braces, Steam Valve & Louver Vents) ----
    const rearUpperZ = upperZ - L.upperD * 0.5 - 0.008 * S;
    const rearPanel = markNamedPart(makeMesh(
        'shelf_rear_wainscot',
        makeRecessedPanel(L.upperW - 0.10 * S, L.upperBayH - 0.10 * S, 0.024 * S, 0.038 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    rearPanel.position.set(0, upperCenterY, rearUpperZ);
    animGroup.add(rearPanel);

    for (const sx of [-1, 1]) {
        const strap = makeMesh(`rear_iron_strap_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, L.upperBayH - 0.04 * S, 0.012 * S, 0.003 * S, 1, 2.4), matIron);
        strap.position.set(sx * (L.upperW * 0.36), upperCenterY, rearUpperZ - 0.012 * S);
        animGroup.add(strap);
    }

    const rearCabZ = -L.cabD * 0.5 - 0.008 * S;
    const rearVent = makeMesh(
        'rear_exhaust_louver',
        makeRecessedPanel(L.cabW * 0.42, L.cabH * 0.56, 0.022 * S, 0.022 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }),
        matIron
    );
    rearVent.position.set(-L.cabW * 0.18, cabCenterY, rearCabZ);
    animGroup.add(rearVent);

    const valveStem = makeMesh('rear_steam_valve_stem', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.055 * S], [0, 0.055 * S]], 8), matCopper);
    valveStem.rotation.x = -Math.PI * 0.5;
    valveStem.position.set(L.cabW * 0.22, cabCenterY + 0.04 * S, rearCabZ);
    const valveWheel = makeMesh('rear_steam_valve_wheel', makeBeveledExtrude(makeCogPoints(6, 0.064 * S, 0.048 * S, 0.38), 0.014 * S, 0.003 * S, { bevelSegments: 1 }), matBrass);
    valveWheel.position.set(L.cabW * 0.22, cabCenterY + 0.04 * S, rearCabZ - 0.052 * S);
    animGroup.add(valveStem, valveWheel);

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.ledgeTopY, L.cabD * 0.5 - 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [0, L.ledgeTopY + L.wallT, upperZ + 0.02 * S], [0, 0, 0], { accepts: ['tome', 'prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [0, L.ledgeTopY + 0.03 * S + L.tierH, upperZ + 0.02 * S], [0, 0, 0], { accepts: ['tome', 'prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.corniceTopY, upperZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseGroup, { name: 'col_bookshelf_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(upperGroup, { name: 'col_bookshelf_upper', type: 'box', parentNode: animGroup, layer: 'prop' });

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