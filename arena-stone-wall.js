// Asset: arena_stone_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | Grid-Locked 2.000m

export const meta = {
    id: 'arena_stone_wall',
    name: 'Arena Stone Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.0,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['modular_2m_snap', 'tiling_wall', 'arena_barrier'],
    sceneTags: ['arena', 'stone', 'wall', 'modular', 'colosseum', 'combat', 'dungeon', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'colosseum_travertine',
            options: ['colosseum_travertine', 'basalt_pit', 'sandstone_ring']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.6, step: 0.2 },
        topTrimStyle: {
            type: 'select',
            group: 'structure',
            default: 'battlements',
            options: ['battlements', 'spiked_rail', 'smooth_coping']
        },
        hasArenaFixtures: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Colosseum Battlement Wall',
            values: {
                colorway: 'colosseum_travertine',
                accentColor: '',
                wallHeight: 3.0,
                topTrimStyle: 'battlements',
                hasArenaFixtures: true,
                nightMode: false
            }
        },
        compact_min: {
            label: 'Low Bare Arena Wall',
            values: {
                colorway: 'colosseum_travertine',
                accentColor: '',
                wallHeight: 2.6,
                topTrimStyle: 'smooth_coping',
                hasArenaFixtures: false,
                nightMode: false
            }
        },
        grand_max: {
            label: 'Tall Sandstone Fortress Wall',
            values: {
                colorway: 'sandstone_ring',
                accentColor: '',
                wallHeight: 3.6,
                topTrimStyle: 'battlements',
                hasArenaFixtures: true,
                nightMode: false
            }
        },
        night_or_state: {
            label: 'Lit Basalt Pit Night',
            values: {
                colorway: 'basalt_pit',
                accentColor: '#FF9E2C',
                wallHeight: 3.0,
                topTrimStyle: 'spiked_rail',
                hasArenaFixtures: true,
                nightMode: true
            }
        },
        alt_silhouette: {
            label: 'Spiked Basalt Barrier',
            values: {
                colorway: 'basalt_pit',
                accentColor: '#C93B4B',
                wallHeight: 3.2,
                topTrimStyle: 'spiked_rail',
                hasArenaFixtures: false,
                nightMode: false
            }
        }
    },
    relatedAssets: [
        'arena_portcullis_gate',
        'arena_corner_pillar',
        'arena_weapon_rack',
        'arena_brazier_stand'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['colosseum_travertine', 'basalt_pit', 'sandstone_ring'], 'colosseum_travertine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.6, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['battlements', 'spiked_rail', 'smooth_coping'], 'battlements');
    const hasArenaFixtures = options.hasArenaFixtures !== undefined ? Boolean(options.hasArenaFixtures) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasArenaFixtures, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        colosseum_travertine: {
            stone: '#9C968B',
            trim: '#7C756A',
            darkStone: '#5B554D',
            iron: '#363C45',
            brass: '#D4A24C',
            banner: '#C93B4B',
            flame: '#FF9E2C'
        },
        basalt_pit: {
            stone: '#5E6672',
            trim: '#434A54',
            darkStone: '#323842',
            iron: '#282E36',
            brass: '#C99642',
            banner: '#B83242',
            flame: '#FF9E2C'
        },
        sandstone_ring: {
            stone: '#C8A97E',
            trim: '#A6875D',
            darkStone: '#7A6142',
            iron: '#3A3E46',
            brass: '#D8AB4F',
            banner: '#2F6FD6',
            flame: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.colosseum_travertine;
    const flameHex = resolveHex(accentColor, pal.flame);

    const dadoH = 0.46;
    const corniceH = 0.20;
    const shaftTopY = wallHeight - corniceH;
    const shaftH = shaftTopY - dadoH;
    const alcoveH = clamp(shaftH * 0.62, 1.12, 1.62, 1.38);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH,
        dadoD: 0.44,
        dadoCapH: 0.06,
        dadoCapD: 0.48,
        corniceH,
        corniceD: 0.48,
        friezeH: 0.07,
        friezeD: 0.42,
        shaftTopY,
        shaftH,
        pilasterX: 0.78,
        pilasterW: 0.18,
        pilasterD: 0.44,
        alcoveW: 0.96,
        alcoveH,
        alcoveD: 0.14,
        alcoveRecess: 0.08,
        alcoveCenterY: dadoH + shaftH * 0.48,
        merlonH: 0.36,
        merlonW: 0.42,
        merlonD: 0.34,
        railH: 0.38,
        rBoss: 0.14,
        rCup: 0.085,
        rRing: 0.058,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_arena_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matDarkStone = makeMat('mat_arena_dark_stone', 'stone_mineral', {
        color: pal.darkStone,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_arena_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_arena_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_arena_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_arena_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;

        ctx.fillStyle = pal.banner;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.save();
        ctx.translate(cx, cy);
        for (const sgn of [-1, 1]) {
            ctx.save();
            ctx.rotate(sgn * 0.62);
            ctx.fillStyle = '#E6ECF2';
            ctx.fillRect(-w * 0.032, -r * 0.56, w * 0.064, r * 0.88);
            ctx.fillStyle = pal.brass;
            ctx.fillRect(-w * 0.11, r * 0.18, w * 0.22, w * 0.045);
            ctx.fillStyle = '#5A3A22';
            ctx.fillRect(-w * 0.025, r * 0.22, w * 0.05, r * 0.24);
            ctx.restore();
        }
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.42,
        metalness: 0.18
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.colosseum_travertine;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
        if (matByName.mat_arena_trim) matByName.mat_arena_trim.color.set(p.trim);
        if (matByName.mat_arena_dark_stone) matByName.mat_arena_dark_stone.color.set(p.darkStone);
        if (matByName.mat_arena_iron) matByName.mat_arena_iron.color.set(p.iron);
        if (matByName.mat_arena_brass) matByName.mat_arena_brass.color.set(p.brass);
        if (matByName.mat_arena_flame) {
            matByName.mat_arena_flame.color.set(f);
            setDayEmissive(matByName.mat_arena_flame, f, 0.35);
            setNightEmissive(matByName.mat_arena_flame, f, 1.65);
        }
    });

    // 1. Primary 3-Tier Structural Mating Slabs (strictly 2.000m flat X mating faces)
    const dadoPlinth = markNamedPart(makeMesh(
        'wall_dado_plinth',
        makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    dadoPlinth.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoPlinth);

    const dadoCap = markNamedPart(makeMesh(
        'wall_dado_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, L.dadoCapH, L.dadoCapD, 0.012, { segments: 1, smoothness: L.smoothness })),
        matDarkStone
    ));
    dadoCap.position.set(0, L.dadoH + L.dadoCapH * 0.42, 0);
    animGroup.add(dadoCap);

    const coreMain = markNamedPart(makeMesh(
        'wall_core_main',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    coreMain.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(coreMain);

    const friezeBand = markNamedPart(makeMesh(
        'wall_cornice_frieze',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, L.friezeH, L.friezeD, 0.012, { segments: 1, smoothness: L.smoothness })),
        matDarkStone
    ));
    friezeBand.position.set(0, L.shaftTopY - L.friezeH * 0.5, 0);
    animGroup.add(friezeBand);

    const corniceLedge = markNamedPart(makeMesh(
        'wall_cornice_ledge',
        makeRoundedBox(L.wallW, L.corniceH, L.corniceD, 0.016, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    corniceLedge.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceLedge);

    // 2. Flanking Pilasters (strictly inset inside |x| <= 0.89m)
    const pilasterH = L.shaftH - L.dadoCapH - L.friezeH + 0.02;
    const pilasterCenterY = L.dadoH + L.dadoCapH + pilasterH * 0.5 - 0.01;
    const pilGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH, L.pilasterD, 0.014, 1, L.smoothness));
    const pilBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.04, 0.10, L.pilasterD + 0.04, 0.012, 1, L.smoothness));
    const pilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.05, 0.11, L.pilasterD + 0.05, 0.012, 1, L.smoothness));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;

        const pil = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilGeo, matTrim));
        pil.position.set(px, pilasterCenterY, 0);
        animGroup.add(pil);

        const pilBase = makeMesh(`wall_pilaster_base_${tag}`, pilBaseGeo, matDarkStone);
        pilBase.position.set(px, L.dadoH + L.dadoCapH + 0.03, 0);
        animGroup.add(pilBase);

        const pilCap = makeMesh(`wall_pilaster_cap_${tag}`, pilCapGeo, matDarkStone);
        pilCap.position.set(px, L.shaftTopY - L.friezeH - 0.04, 0);
        animGroup.add(pilCap);
    }
    pilGeo.dispose();
    pilBaseGeo.dispose();
    pilCapGeo.dispose();

    // 3. Front Recessed Arena Grate Alcove (back plane strictly proud of wall_core_main +Z face)
    const alcoveZ = L.wallD * 0.5 + 0.022;
    const alcovePanel = markNamedPart(makeMesh(
        'arena_alcove_panel',
        makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, 0.085, L.alcoveRecess, 0.012),
        matTrim
    ));
    alcovePanel.position.set(0, L.alcoveCenterY, alcoveZ);
    animGroup.add(alcovePanel);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.12, 0.12], [0.12, 0.12], [0.085, -0.11], [-0.085, -0.11]],
        0.11,
        0.012,
        { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('arena_alcove_keystone', keystoneGeo, matDarkStone));
    keystone.position.set(0, L.alcoveCenterY + L.alcoveH * 0.5 + 0.01, alcoveZ + 0.045);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    // Iron Arena Grate Bars seated inside alcove recess
    const grateZ = alcoveZ + L.alcoveD * 0.5 - L.alcoveRecess * 0.45;
    const barGeo = makeRoundedBox(0.032, L.alcoveH - 0.14, 0.032, 0.006, 1, 2.5);
    for (const [idx, bx] of [[-0.24], [0], [0.24]].entries()) {
        const bar = makeMesh(`alcove_grate_bar_${idx + 1}`, barGeo, matIron);
        bar.position.set(bx[0], L.alcoveCenterY, grateZ);
        animGroup.add(bar);
    }
    barGeo.dispose();

    const crossBarGeo = makeRoundedBox(L.alcoveW - 0.14, 0.036, 0.042, 0.006, 1, 2.5);
    for (const [idx, frac] of [-0.26, 0.26].entries()) {
        const cross = makeMesh(`alcove_grate_cross_${idx + 1}`, crossBarGeo, matIron);
        cross.position.set(0, L.alcoveCenterY + L.alcoveH * frac, grateZ + 0.008);
        animGroup.add(cross);
    }
    crossBarGeo.dispose();

    // 4. Back-3/4 Architectural Polish (Rear Buttress Ribs & Tie Lintel)
    const buttressH = L.shaftH * 0.84;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, buttressH, 0.14, 0.014, { segments: 1, smoothness: L.smoothness, taper: 0.78 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const buttress = markNamedPart(makeMesh(`rear_buttress_${tag}`, buttressGeo, matTrim));
        buttress.position.set(sgn * 0.52, L.dadoH + buttressH * 0.5, -(L.wallD * 0.5 + 0.045));
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    const rearLintel = markNamedPart(makeMesh(
        'rear_tie_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92, 0.14, 0.10, 0.012, 1, L.smoothness)),
        matDarkStone
    ));
    rearLintel.position.set(0, L.dadoH + buttressH - 0.14, -(L.wallD * 0.5 + 0.032));
    animGroup.add(rearLintel);

    // 5. Anti-Tiling Chiseled Ashlar Relief Stones (front & back, strictly inboard of |x| <= 0.86)
    const ashlarSpecs = [
        [-0.56, L.dadoH + L.shaftH * 0.24, L.wallD * 0.5 + 0.008, 0.24, 0.13],
        [0.54, L.dadoH + L.shaftH * 0.78, L.wallD * 0.5 + 0.010, 0.22, 0.12],
        [-0.54, L.dadoH + L.shaftH * 0.82, L.wallD * 0.5 + 0.009, 0.20, 0.11],
        [0.56, L.dadoH + L.shaftH * 0.20, L.wallD * 0.5 + 0.008, 0.22, 0.13],
        [-0.18, L.dadoH + L.shaftH * 0.36, -(L.wallD * 0.5 + 0.009), 0.26, 0.14],
        [0.16, L.dadoH + L.shaftH * 0.56, -(L.wallD * 0.5 + 0.010), 0.24, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aGeo = bakeConvexEdgeHighlight(makeRoundedBox(aw, ah, 0.028, 0.008, 1, 2.5));
        const aMesh = makeMesh(`wall_ashlar_${i + 1}`, aGeo, i % 2 === 0 ? matTrim : matDarkStone);
        aMesh.position.set(ax, ay, az);
        aMesh.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(aMesh);
    }

    // 6. Top Trim Structure Knob (battlements | spiked_rail | smooth_coping)
    if (topTrimStyle === 'battlements') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.merlonW, L.merlonH, L.merlonD, 0.016, 1, L.smoothness));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.merlonW + 0.05, 0.075, L.merlonD + 0.06, 0.012, 1, L.smoothness));
        for (const [idx, mx] of [-0.64, 0.0, 0.64].entries()) {
            const merlon = markNamedPart(makeMesh(`arena_merlon_${idx + 1}`, merlonGeo, matStone));
            merlon.position.set(mx, L.wallH + L.merlonH * 0.5 - 0.012, 0);
            animGroup.add(merlon);

            const cap = makeMesh(`arena_merlon_cap_${idx + 1}`, merlonCapGeo, matDarkStone);
            cap.position.set(mx, L.wallH + L.merlonH + 0.02, 0);
            animGroup.add(cap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();

        const crenelSillGeo = makeRoundedBox(0.24, 0.045, L.merlonD - 0.04, 0.008, 1, 2.5);
        for (const [idx, cx] of [-0.32, 0.32].entries()) {
            const sill = makeMesh(`arena_crenel_sill_${idx + 1}`, crenelSillGeo, matDarkStone);
            sill.position.set(cx, L.wallH + 0.012, 0);
            animGroup.add(sill);
        }
        crenelSillGeo.dispose();
    } else if (topTrimStyle === 'spiked_rail') {
        const baseRail = markNamedPart(makeMesh(
            'arena_spike_rail_base',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.04, 0.06, 0.10, 0.010, 1, 2.6)),
            matIron
        ));
        baseRail.position.set(0, L.wallH + 0.02, 0);
        animGroup.add(baseRail);

        const topRail = markNamedPart(makeMesh(
            'arena_spike_rail_top',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.06, 0.048, 0.08, 0.008, 1, 2.6)),
            matIron
        ));
        topRail.position.set(0, L.wallH + L.railH * 0.62, 0);
        animGroup.add(topRail);

        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.032, 0], [0.032, 0], [0.022, 0.14], [0, 0.24], [-0.022, 0.14]],
            0.032,
            0.006,
            { axis: 'z', cornerRadius: 0.004 }
        ));
        const collarGeo = new THREE.CylinderGeometry(0.028, 0.032, 0.032, 8);
        for (let i = 0; i < 7; i++) {
            const sx = -0.78 + i * 0.26;
            const shaft = makeMesh(`arena_rail_picket_${i + 1}`, makeRoundedBox(0.034, L.railH * 0.62, 0.034, 0.006, 1, 2.5), matIron);
            shaft.position.set(sx, L.wallH + L.railH * 0.31, 0);
            animGroup.add(shaft);

            const collar = makeMesh(`arena_spike_collar_${i + 1}`, collarGeo, matBrass);
            collar.position.set(sx, L.wallH + L.railH * 0.65, 0);
            animGroup.add(collar);

            const spike = makeMesh(`arena_rail_spike_${i + 1}`, spikeGeo, matIron);
            spike.position.set(sx, L.wallH + L.railH * 0.66, 0);
            animGroup.add(spike);
        }
        spikeGeo.dispose();
        collarGeo.dispose();
    } else {
        const copingLower = markNamedPart(makeMesh(
            'arena_coping_lower',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.09, L.wallD + 0.04, 0.014, 1, L.smoothness)),
            matStone
        ));
        copingLower.position.set(0, L.wallH + 0.035, 0);
        animGroup.add(copingLower);

        const copingUpper = markNamedPart(makeMesh(
            'arena_coping_upper',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.04, 0.075, L.wallD - 0.06, 0.014, 1, L.smoothness)),
            matDarkStone
        ));
        copingUpper.position.set(0, L.wallH + 0.11, 0);
        animGroup.add(copingUpper);

        const scupperGeo = makeRoundedBox(0.18, 0.055, L.wallD + 0.08, 0.008, 1, 2.4);
        for (const [idx, sx] of [-0.52, 0.52].entries()) {
            const scupper = makeMesh(`arena_coping_scupper_${idx + 1}`, scupperGeo, matTrim);
            scupper.position.set(sx, L.wallH + 0.045, 0);
            animGroup.add(scupper);
        }
        scupperGeo.dispose();
    }

    // 7. Arena Fixtures Structure Knob (Braziers, Heraldic Shield Crest, Mooring Rings)
    if (hasArenaFixtures) {
        const cupGeo = makeLatheProfile([
            [0.0, 0.0],
            [0.032, 0.0],
            [0.042, 0.035],
            [L.rCup, 0.11],
            [L.rCup * 1.12, 0.13],
            [L.rCup * 0.88, 0.13],
            [0.04, 0.06],
            [0.0, 0.06]
        ], 12);
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.036, 0.008, 1, 2.5));
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.062, 0));

        const sconceY = Math.min(L.shaftTopY - 0.36, L.dadoH + L.shaftH * 0.68);
        const plateZ = L.pilasterD * 0.5 + 0.012;
        const cupZ = plateZ + 0.13;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * L.pilasterX;

            const plate = markNamedPart(makeMesh(`arena_sconce_plate_${tag}`, plateGeo, matIron));
            plate.position.set(sx, sconceY, plateZ);
            animGroup.add(plate);

            makeStrutBetween(
                `arena_sconce_arm_${tag}`,
                [sx, sconceY - 0.06, plateZ + 0.005],
                [sx, sconceY + 0.03, cupZ],
                [0.016, 0.014],
                matIron,
                { embed: 0.015, radialSeg: 8, parent: animGroup }
            );

            const cup = markNamedPart(makeMesh(`arena_brazier_cup_${tag}`, cupGeo, matIron));
            cup.position.set(sx, sconceY + 0.02, cupZ);
            animGroup.add(cup);

            const ember = makeMesh(`arena_brazier_flame_${tag}`, flameGeo, matFlame, false);
            ember.position.set(sx, sconceY + 0.145, cupZ);
            ember.scale.set(0.95, 1.35, 0.95);
            animGroup.add(ember);
        }
        cupGeo.dispose();
        plateGeo.dispose();
        flameGeo.dispose();

        // Central Heraldic Arena Shield Boss + Circular Decal
        const bossGeo = makeLatheProfile([
            [0.0, 0.0],
            [L.rBoss, 0.0],
            [L.rBoss * 1.04, 0.024],
            [L.rBoss * 0.94, 0.044],
            [0.0, 0.046]
        ], 18);
        const shieldBoss = markNamedPart(makeMesh('arena_crest_boss', bossGeo, matBrass));
        shieldBoss.rotation.x = Math.PI * 0.5;
        const bossY = Math.min(L.shaftTopY - 0.22, L.alcoveCenterY + L.alcoveH * 0.5 + 0.18);
        shieldBoss.position.set(0, bossY, L.wallD * 0.5 + 0.004);
        animGroup.add(shieldBoss);
        bossGeo.dispose();

        mountSurfaceDecal('arena_crest_emblem', shieldBoss, matCrestDecal, [L.rBoss * 1.72, L.rBoss * 1.72], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0045
        });

        // Heavy Iron Mooring Rings on Front Dado
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.012, 6, 12);
        const stapleGeo = makeRoundedBox(0.068, 0.072, 0.044, 0.008, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * 0.58;
            const staple = makeMesh(`arena_ring_staple_${tag}`, stapleGeo, matIron);
            staple.position.set(rx, L.dadoH * 0.52, L.dadoD * 0.5 + 0.012);
            animGroup.add(staple);

            const ring = markNamedPart(makeMesh(`arena_mooring_ring_${tag}`, ringGeo, matIron));
            ring.position.set(rx, L.dadoH * 0.52 - 0.042, L.dadoD * 0.5 + 0.036);
            ring.rotation.x = 0.22;
            animGroup.add(ring);
        }
        ringGeo.dispose();
        stapleGeo.dispose();
    }

    // 8. Modular 2.000m Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.alcoveCenterY, alcoveZ + L.alcoveD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small', 'shield'] });

    addAutoCollider(animGroup, {
        name: 'col_arena_wall_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}