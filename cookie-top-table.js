// Asset: cookie_top_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi scalloped cookie-top cafe table with optional cream sandwich layer,
// prismatic sliding biscuit drawer, turned splayed legs with X-stretcher, and tabletop bistro lamp.

export const meta = {
    id: 'cookie_top_table',
    name: 'Cookie Top Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cafe_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['table', 'furniture', 'cookie', 'interior', 'cafe', 'bakery', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_choco', options: ['golden_choco', 'matcha_cream', 'berry_macaron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableDiameter: { type: 'number', group: 'proportion', default: 0.98, min: 0.80, max: 1.20, step: 0.05 },
        hasCreamLayer: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Choco Sandwich Table', values: { colorway: 'golden_choco', accentColor: '', tableDiameter: 0.98, hasCreamLayer: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Matcha Biscuit', values: { colorway: 'matcha_cream', accentColor: '', tableDiameter: 0.80, hasCreamLayer: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Berry Patisserie', values: { colorway: 'berry_macaron', accentColor: '', tableDiameter: 1.20, hasCreamLayer: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Cozy Late-Night Cafe', values: { colorway: 'golden_choco', accentColor: '#FF9E2C', tableDiameter: 1.00, hasCreamLayer: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Single-Slab Berry Table', values: { colorway: 'berry_macaron', accentColor: '#FF6B9E', tableDiameter: 1.05, hasCreamLayer: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['macaron_cafe_stool', 'wafer_counter_bar', 'croissant_lounge_chair', 'biscuit_display_shelf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_choco', 'matcha_cream', 'berry_macaron'], 'golden_choco');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableDiameter = clamp(options.tableDiameter, 0.80, 1.20, 0.98);
    const hasCreamLayer = options.hasCreamLayer !== undefined ? Boolean(options.hasCreamLayer) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tableDiameter, hasCreamLayer, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_choco: {
            cookie: '#D59B5A', crust: '#B5773A', chip: '#3E2316', cream: '#FFF4DF',
            wood: '#8A5A33', brass: '#D4A24C', cup: '#FFF6E5', napkin: '#C93B4B', glow: '#FF9E2C'
        },
        matcha_cream: {
            cookie: '#83A864', crust: '#638448', chip: '#3A281E', cream: '#FFF8EB',
            wood: '#C9A77C', brass: '#CFA052', cup: '#F2E8D5', napkin: '#3B8C5A', glow: '#FFE082'
        },
        berry_macaron: {
            cookie: '#E48DA3', crust: '#C66A82', chip: '#5C2234', cream: '#FFF5F7',
            wood: '#7A5238', brass: '#E0B262', cup: '#FFF2F5', napkin: '#2F6FD6', glow: '#FF8A80'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_choco;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rTop = (tableDiameter * 0.5) * S;
    const tableH = 0.74 * S;
    const topThick = hasCreamLayer ? 0.044 * S : 0.068 * S;
    const creamThick = hasCreamLayer ? 0.024 * S : 0;
    const botThick = hasCreamLayer ? 0.036 * S : 0;
    const totalTopH = hasCreamLayer ? (topThick + creamThick + botThick - 0.008 * S) : topThick;
    const topBottomY = tableH - totalTopH;
    const apronW = Math.min(rTop * 1.18, 0.56 * S);
    const apronD = Math.min(rTop * 1.18, 0.56 * S);
    const apronH = 0.125 * S;
    const apronY = topBottomY - apronH * 0.5 + 0.010 * S;
    const apronBotY = apronY - apronH * 0.5;

    const L = strictLayout({
        S, rTop, tableH, topThick, creamThick, botThick, totalTopH, topBottomY,
        apronW, apronD, apronH, apronY, apronBotY,
        drawerW: apronW * 0.68, drawerH: apronH * 0.68, drawerD: apronD * 0.78, drawerStroke: 0.24 * S,
        legTopOffset: apronW * 0.42, legBotOffset: rTop * 0.66, stretcherY: 0.19 * S,
        plaqueW: 0.16 * S, plaqueH: 0.056 * S, hasCreamLayer: hasCreamLayer ? 1 : 0
    });

    const matCookie = makeMat('mat_cookie_dough', 'primary_surface', {
        color: pal.cookie, roughness: 0.84, metalness: 0.02, microKind: 'cork', weathering: roleProfile.weatheringPreset
    });
    const matCrust = makeMat('mat_cookie_crust', 'secondary_trim', {
        color: pal.crust, roughness: 0.80, metalness: 0.02, microKind: 'cork'
    });
    const matChip = makeMat('mat_choco_chip', 'secondary_trim', {
        color: pal.chip, roughness: 0.34, metalness: 0.06
    });
    const matCream = makeMat('mat_cream_fill', 'cloth_accent', {
        color: pal.cream, roughness: 0.56, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_table_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCup = makeMat('mat_ceramic_cup', 'primary_surface', {
        color: pal.cup, roughness: 0.22, metalness: 0.05
    });
    const matNapkin = makeMat('mat_cafe_napkin', 'cloth_accent', {
        color: pal.napkin, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
        color: '#E8F6FF', roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bakery_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#5E3D18';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#4A2E12';
        ctx.font = 'bold 26px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PATISSERIE NO.10', w * 0.5, h * 0.42, w - 36);
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('ARTISAN COOKIE TABLE', w * 0.5, h * 0.70, w - 40);
    }, { width: 256, height: 96, roughness: 0.34, metalness: 0.35, alphaTest: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_choco;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cookie_dough) matByName.mat_cookie_dough.color.set(p.cookie);
        if (matByName.mat_cookie_crust) matByName.mat_cookie_crust.color.set(p.crust);
        if (matByName.mat_choco_chip) matByName.mat_choco_chip.color.set(p.chip);
        if (matByName.mat_cream_fill) matByName.mat_cream_fill.color.set(p.cream);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_ceramic_cup) matByName.mat_ceramic_cup.color.set(p.cup);
        if (matByName.mat_cafe_napkin) matByName.mat_cafe_napkin.color.set(p.napkin);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.22);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.65);
        }
    });

    const topGroup = animGroup;
    const makeScallopPts = (rad, lobes, amp, ptsCount) => {
        const pts = [];
        for (let i = 0; i < ptsCount; i++) {
            const a = (i / ptsCount) * Math.PI * 2;
            const r = rad * (1 + amp * Math.sin(lobes * a));
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const topPts = makeScallopPts(L.rTop, 14, 0.024, 42);
    const topSlab = markNamedPart(makeMesh(
        'cookie_top_biscuit',
        makeBeveledExtrude(topPts, L.topThick, 0.014 * S, { axis: 'y', bevelSegments: 3, smoothBevel: true }),
        matCookie
    ));
    topSlab.position.set(0, L.tableH - L.topThick * 0.5, 0);
    topGroup.add(topSlab);

    if (hasCreamLayer) {
        const creamPts = makeScallopPts(L.rTop * 0.965, 14, 0.032, 42);
        const creamSlab = markNamedPart(makeMesh(
            'cookie_cream_filling',
            makeBeveledExtrude(creamPts, L.creamThick, 0.008 * S, { axis: 'y', bevelSegments: 2, smoothBevel: true }),
            matCream
        ));
        creamSlab.position.set(0, L.tableH - L.topThick - L.creamThick * 0.5 + 0.004 * S, 0);
        topGroup.add(creamSlab);

        const botPts = makeScallopPts(L.rTop * 0.985, 14, 0.022, 42);
        const botSlab = markNamedPart(makeMesh(
            'cookie_bottom_biscuit',
            makeBeveledExtrude(botPts, L.botThick, 0.012 * S, { axis: 'y', bevelSegments: 2, smoothBevel: true }),
            matCrust
        ));
        botSlab.position.set(0, L.topBottomY + L.botThick * 0.5, 0);
        topGroup.add(botSlab);

        const dollopGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0.002 * S], [0.024 * S, 0.012 * S], [0.014 * S, 0.022 * S], [0, 0.028 * S]
        ], 10);
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + 0.18;
            const rPos = L.rTop * 0.88;
            const dMesh = makeMesh(`cookie_cream_dollop_${i}`, dollopGeo, matCream);
            dMesh.position.set(Math.cos(a) * rPos, L.tableH - 0.004 * S, Math.sin(a) * rPos);
            dMesh.rotation.set((rand() - 0.5) * 0.08, a, (rand() - 0.5) * 0.08);
            topGroup.add(dMesh);
        }
        dollopGeo.dispose();
    } else {
        const rimGeo = makeLatheProfile([
            [0, 0], [L.rTop * 0.88, 0], [L.rTop * 0.92, 0.014 * S], [0, 0.014 * S]
        ], 24);
        const crustRim = markNamedPart(makeMesh('cookie_toasted_undertrim', rimGeo, matCrust));
        crustRim.position.set(0, L.topBottomY - 0.008 * S, 0);
        topGroup.add(crustRim);
        rimGeo.dispose();
    }

    const chipPlacements = [
        [0.16, 0.30, 1.15], [-0.28, 0.34, 1.00], [0.46, 0.14, 1.20], [-0.48, -0.06, 1.05],
        [0.34, -0.38, 1.10], [-0.08, -0.52, 0.95], [0.58, -0.22, 0.90], [-0.56, 0.24, 1.12],
        [0.08, 0.62, 1.02], [-0.30, 0.62, 0.92], [0.42, 0.50, 0.96], [-0.14, 0.16, 0.88]
    ];
    chipPlacements.forEach(([fx, fz, sc], idx) => {
        const rChip = (0.032 + (idx % 3) * 0.006) * sc * S;
        const chipGeo = makeSmoothBlob(rChip, {
            wSeg: 7, hSeg: 5, amp: 0.16, freq: 2.4, scaleX: 1.18, scaleY: 0.52, scaleZ: 0.96, seed: 101 + idx * 17
        });
        const chip = makeMesh(`cookie_choco_chip_${idx}`, chipGeo, matChip);
        chip.position.set(fx * L.rTop, L.tableH - 0.003 * S, fz * L.rTop);
        chip.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI * 2, (rand() - 0.5) * 0.10);
        topGroup.add(chip);
        chipGeo.dispose();
    });

    const underPlate = makeMesh('table_mounting_plate', makeRoundedBox(L.apronW + 0.04 * S, 0.020 * S, L.apronD + 0.04 * S, 0.006 * S, 1, 2.5), matWood);
    underPlate.position.set(0, L.topBottomY - 0.004 * S, 0);
    animGroup.add(underPlate);

    const apronFrontBay = markNamedPart(makeMesh(
        'table_apron_front_bay',
        makeRecessedPanel(L.apronW, L.apronH, L.apronD * 0.88, 0.045 * S, L.apronD * 0.72, 0.006 * S, { upAxis: '+z' }),
        matWood
    ));
    apronFrontBay.position.set(0, L.apronY, 0.012 * S);
    animGroup.add(apronFrontBay);

    const apronBack = markNamedPart(makeMesh(
        'table_apron_rear_panel',
        makeRecessedPanel(L.apronW, L.apronH, 0.036 * S, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }),
        matWood
    ));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, L.apronY, -L.apronD * 0.44);
    animGroup.add(apronBack);

    const rearPlaque = markNamedPart(makeMesh(
        'table_rear_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.012 * S, 0.004 * S, 1, 2.5)),
        matBrass
    ));
    mountOnBounds(rearPlaque, apronBack, '-z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('table_rear_plaque_decal', rearPlaque, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.80], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const hookGeo = makeTaperedTube([
        [0, 0, 0], [0, -0.022 * S, -0.024 * S], [0, -0.036 * S, -0.032 * S], [0, -0.024 * S, -0.044 * S]
    ], [0.008 * S, 0.007 * S, 0.006 * S, 0.005 * S], 10, 8);
    const bagHook = makeMesh('table_rear_bag_hook', hookGeo, matBrass);
    bagHook.position.set(L.apronW * 0.34, L.apronY + 0.008 * S, -L.apronD * 0.45);
    animGroup.add(bagHook);
    hookGeo.dispose();

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.apronY, L.apronD * 0.45], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'table_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = markNamedPart(makeMesh(
        'table_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.008 * S, 2, 2.5)),
        matCrust
    ));
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerPull = makeMesh(
        'table_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.6)),
        matBrass
    );
    drawerPull.position.set(0, 0, 0.028 * S);

    const napkin = makeMesh('drawer_folded_napkin', makeRoundedBox(0.13 * S, 0.018 * S, 0.13 * S, 0.006 * S, 1, 2.4), matNapkin);
    napkin.position.set(-0.055 * S, -L.drawerH * 0.22, -L.drawerD * 0.46);
    napkin.rotation.y = 0.14;
    const coasterGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.008 * S], [0, 0.008 * S]], 14);
    const drawerCoaster = makeMesh('drawer_biscuit_coaster', coasterGeo, matCookie);
    drawerCoaster.position.set(0.075 * S, -L.drawerH * 0.30, -L.drawerD * 0.42);
    drawerOff.add(drawerBox, drawerFront, drawerPull, napkin, drawerCoaster);

    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.025 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.042 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);

    const legBotPts = [];
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const topX = sx * L.legTopOffset;
            const topZ = sz * L.legTopOffset;
            const botX = sx * L.legBotOffset;
            const botZ = sz * L.legBotOffset;
            const midX = topX + (botX - topX) * 0.55;
            const midZ = topZ + (botZ - topZ) * 0.55;
            const legGeo = makeTaperedTube(
                [[botX, 0.040 * S, botZ], [midX, L.apronBotY * 0.46, midZ], [topX, L.apronBotY + 0.024 * S, topZ]],
                [0.021 * S, 0.029 * S, 0.036 * S],
                10, 10
            );
            const legMesh = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matWood));
            const ferrule = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(botX, 0, botZ);
            const collar = makeMesh(`table_leg_collar_${tag}`, collarGeo, matBrass);
            collar.position.set(topX, L.apronBotY - 0.014 * S, topZ);
            animGroup.add(legMesh, ferrule, collar);
            legGeo.dispose();

            const tStretch = (L.stretcherY - 0.040 * S) / (L.apronBotY + 0.024 * S - 0.040 * S);
            legBotPts.push([
                botX + (topX - botX) * tStretch,
                L.stretcherY,
                botZ + (topZ - botZ) * tStretch
            ]);
        }
    }
    ferruleGeo.dispose();
    collarGeo.dispose();

    const sA0 = [legBotPts[0][0], L.stretcherY + 0.007 * S, legBotPts[0][2]];
    const sA1 = [legBotPts[3][0], L.stretcherY + 0.007 * S, legBotPts[3][2]];
    const sB0 = [legBotPts[1][0], L.stretcherY - 0.007 * S, legBotPts[1][2]];
    const sB1 = [legBotPts[2][0], L.stretcherY - 0.007 * S, legBotPts[2][2]];
    makeStrutBetween('table_stretcher_diag_a', sA0, sA1, 0.015 * S, matWood, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('table_stretcher_diag_b', sB0, sB1, 0.015 * S, matWood, { parent: animGroup, embed: 0.018 * S });

    const hubGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0.004 * S], [0.052 * S, 0.036 * S], [0.032 * S, 0.048 * S], [0, 0.050 * S]
    ], 14);
    const centerHub = markNamedPart(makeMesh('table_stretcher_hub', hubGeo, matBrass));
    centerHub.position.set(0, L.stretcherY - 0.022 * S, 0);
    animGroup.add(centerHub);
    hubGeo.dispose();

    const lampX = -L.rTop * 0.42, lampZ = -L.rTop * 0.34;
    const lampBaseGeo = makeLatheProfile([
        [0, 0], [0.064 * S, 0], [0.058 * S, 0.018 * S], [0.044 * S, 0.028 * S], [0, 0.028 * S]
    ], 14);
    const lampBase = markNamedPart(makeMesh('table_lamp_base', lampBaseGeo, matBrass));
    lampBase.position.set(lampX, L.tableH - 0.004 * S, lampZ);

    const lampCoreGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0.008 * S], [0.026 * S, 0.048 * S], [0.016 * S, 0.088 * S], [0, 0.096 * S]
    ], 10);
    const lampCore = markNamedPart(makeMesh('table_lamp_glow_core', lampCoreGeo, matGlow, false));
    lampCore.position.set(lampX, L.tableH + 0.020 * S, lampZ);

    const lampGlassGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.058 * S, 0.048 * S], [0.050 * S, 0.112 * S], [0.030 * S, 0.132 * S], [0, 0.134 * S]
    ], 14);
    const lampGlass = markNamedPart(makeMesh('table_lamp_glass_dome', lampGlassGeo, matGlass, false));
    lampGlass.position.set(lampX, L.tableH + 0.022 * S, lampZ);

    const lampCapGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.032 * S, 0.014 * S], [0.012 * S, 0.026 * S], [0, 0.030 * S]
    ], 12);
    const lampCap = makeMesh('table_lamp_finial', lampCapGeo, matBrass);
    lampCap.position.set(lampX, L.tableH + 0.150 * S, lampZ);
    animGroup.add(lampBase, lampCore, lampGlass, lampCap);
    lampBaseGeo.dispose(); lampCoreGeo.dispose(); lampGlassGeo.dispose(); lampCapGeo.dispose();

    const mugX = L.rTop * 0.40, mugZ = -L.rTop * 0.24;
    const topCoaster = makeMesh('table_mug_coaster', coasterGeo, matWood);
    topCoaster.position.set(mugX, L.tableH - 0.002 * S, mugZ);
    const mugGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.042 * S, 0.044 * S], [0.044 * S, 0.084 * S],
        [0.036 * S, 0.084 * S], [0.034 * S, 0.064 * S], [0, 0.064 * S]
    ], 14);
    const mugMesh = markNamedPart(makeMesh('table_cafe_mug', mugGeo, matCup));
    mugMesh.position.set(mugX, L.tableH + 0.005 * S, mugZ);
    const coffeeGeo = makeLatheProfile([[0, 0], [0.035 * S, 0], [0.035 * S, 0.008 * S], [0, 0.008 * S]], 12);
    const coffeeMesh = makeMesh('table_mug_coffee', coffeeGeo, matChip);
    coffeeMesh.position.set(mugX, L.tableH + 0.066 * S, mugZ);
    const handleGeo = makeTaperedTube([
        [0.036 * S, 0.068 * S, 0], [0.062 * S, 0.062 * S, 0],
        [0.062 * S, 0.028 * S, 0], [0.034 * S, 0.022 * S, 0]
    ], 0.007 * S, 10, 8);
    const mugHandle = makeMesh('table_mug_handle', handleGeo, matCup);
    mugHandle.position.set(mugX, L.tableH + 0.005 * S, mugZ);
    mugHandle.rotation.y = 0.42;
    animGroup.add(topCoaster, mugMesh, coffeeMesh, mugHandle);
    coasterGeo.dispose(); mugGeo.dispose(); coffeeGeo.dispose(); handleGeo.dispose();

    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [-L.rTop * 0.24, L.tableH, L.rTop * 0.26], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.46], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([topSlab, apronFrontBay, apronBack], { name: 'col_cookie_table_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([centerHub], { name: 'col_cookie_table_base', type: 'box', parentNode: animGroup, pad: L.legBotOffset * 0.85, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}