// Asset: arena_column_ruin | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Sculpted Greco-Roman arena fluted column ruin diorama with stepped dais, wall stub, relief crest, moss vine & modular ruin attachments.

export const meta = {
    id: 'arena_column_ruin',
    name: 'Arena Column Ruin',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['architectural_ruin', 'cover_prop', 'night_brazier', 'equippable_sockets'],
    sceneTags: ['arena', 'column', 'ruin', 'greco_roman', 'colosseum', 'ancient', 'stone', 'vinyl_chibi'],
    region: ['mediterranean'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'travertine_gold', options: ['travertine_gold', 'weathered_marble', 'obsidian_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        columnHeight: { type: 'number', group: 'proportion', default: 3.8, min: 2.8, max: 4.8, step: 0.5 },
        ruinAttachments: { type: 'select', group: 'structure', default: 'brazier_and_fallen_drum', options: ['bare_ruin', 'brazier_and_fallen_drum', 'banner_and_architrave'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Travertine Arena Ruin', values: { colorway: 'travertine_gold', accentColor: '', columnHeight: 3.8, ruinAttachments: 'brazier_and_fallen_drum', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Stub', values: { colorway: 'weathered_marble', accentColor: '', columnHeight: 2.8, ruinAttachments: 'bare_ruin', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Architrave', values: { colorway: 'travertine_gold', accentColor: '', columnHeight: 4.8, ruinAttachments: 'banner_and_architrave', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Torchlit Basalt Arena', values: { colorway: 'obsidian_basalt', accentColor: '#FF9E2C', columnHeight: 4.3, ruinAttachments: 'brazier_and_fallen_drum', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Marble Banner Pillar', values: { colorway: 'weathered_marble', accentColor: '#C93B4B', columnHeight: 3.3, ruinAttachments: 'banner_and_architrave', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arena_gladiator_statue', 'roman_stone_archway', 'bronze_arena_brazier', 'gladiator_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeRecessedPanel, makeSubdividedSheet, makeStrutBetween,
        makeGroundFoliageClump, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['travertine_gold', 'weathered_marble', 'obsidian_basalt'], 'travertine_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const columnHeight = clamp(options.columnHeight, 2.8, 4.8, 3.8);
    const ruinAttachments = pick(options.ruinAttachments, ['bare_ruin', 'brazier_and_fallen_drum', 'banner_and_architrave'], 'brazier_and_fallen_drum');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, columnHeight, ruinAttachments, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        travertine_gold: { stone: '#D8C7AE', trimStone: '#B8A286', sand: '#E2C285', bronze: '#C89646', iron: '#3E444E', moss: '#4C8B42', cloth: '#B8343E', glow: '#FF9E2C' },
        weathered_marble: { stone: '#E4E2DC', trimStone: '#BFC2C8', sand: '#D9C9A8', bronze: '#B78C48', iron: '#434A54', moss: '#3E7D4A', cloth: '#2F5FA8', glow: '#FFB84D' },
        obsidian_basalt: { stone: '#585E69', trimStone: '#434852', sand: '#9C8E7A', bronze: '#D4A24C', iron: '#2D323A', moss: '#3B6E4C', cloth: '#9E2A3B', glow: '#FF7B29' }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_gold;
    const glowHex = resolveHex(accentColor, pal.glow);
    const clothHex = resolveHex(accentColor, pal.cloth);

    const plinthH = 0.24 * S;
    const daisH = 0.14 * S;
    const daisTopY = plinthH + daisH - 0.01 * S;
    const pedH = 0.42 * S;
    const pedTopY = daisTopY + pedH - 0.02 * S;
    const atticH = 0.28 * S;
    const shaftBaseY = pedTopY + atticH - 0.015 * S;
    const targetTopY = columnHeight * S;
    const shaftH = Math.max(1.25 * S, targetTopY - shaftBaseY - 0.28 * S);

    const L = strictLayout({
        S,
        plinthW: 3.24 * S, plinthH, plinthD: 3.04 * S,
        daisW: 2.86 * S, daisH, daisD: 2.66 * S, daisTopY,
        colX: -0.22 * S, colZ: -0.10 * S,
        pedW: 1.18 * S, pedH, pedTopY,
        atticH, shaftBaseY, shaftH, shaftTopY: shaftBaseY + shaftH,
        rShaftBot: 0.42 * S, rShaftTop: 0.35 * S,
        wallX: -0.96 * S, wallZ: -0.62 * S, wallW: 0.72 * S, wallH: 1.48 * S, wallD: 0.56 * S,
        rFallen: 0.34 * S, fallenLen: 0.84 * S,
        brazierX: -0.84 * S, brazierZ: 0.66 * S, rBrazier: 0.25 * S,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matTrimStone = makeMat('mat_ruin_trim_stone', 'secondary_trim', { color: pal.trimStone, roughness: 0.82, metalness: 0.03, microKind: 'stone' });
    const matSand = makeMat('mat_ruin_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.02 });
    const matBronze = makeMat('mat_ruin_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_ruin_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84 });
    const matMoss = makeMat('mat_ruin_moss', 'primary_surface', { color: pal.moss, roughness: 0.78, metalness: 0.02 });
    const matCloth = makeMat('mat_ruin_cloth', 'cloth_accent', { color: clothHex, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold' });
    const matEmber = makeMat('mat_ruin_ember', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.trimStone, primaryColor: pal.bronze, accentColor: pal.cloth });
        ctx2d.strokeStyle = '#F5DFB0';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(22, 22, w - 44, h - 44);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ARENA IV', w * 0.5, h * 0.82, w * 0.76);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_gold;
        const g = rHex(applied.accentColor, p.glow);
        const c = rHex(applied.accentColor, p.cloth);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_trim_stone) matByName.mat_ruin_trim_stone.color.set(p.trimStone);
        if (matByName.mat_ruin_sand) matByName.mat_ruin_sand.color.set(p.sand);
        if (matByName.mat_ruin_bronze) matByName.mat_ruin_bronze.color.set(p.bronze);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_cloth) matByName.mat_ruin_cloth.color.set(c);
        if (matByName.mat_ruin_ember) {
            matByName.mat_ruin_ember.color.set(g);
            setDayEmissive(matByName.mat_ruin_ember, g, 0.22);
            setNightEmissive(matByName.mat_ruin_ember, g, 1.55);
        }
    });

    // 1. Stepped Diorama Plinth, Sand Dais & Flagstones
    const plinth = markNamedPart(makeMesh('arena_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, L.smoothness), matTrimStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const dais = markNamedPart(makeMesh('arena_sand_dais', makeRoundedBox(L.daisW, L.daisH, L.daisD, 0.06 * S, 2, L.smoothness), matSand));
    dais.position.set(0, L.plinthH + L.daisH * 0.5 - 0.01 * S, 0);
    animGroup.add(dais);

    const slabSpecs = [
        [0.18 * S, 0.88 * S, 0.72 * S, 0.54 * S, 0.05],
        [0.92 * S, -0.52 * S, 0.64 * S, 0.68 * S, -0.04],
        [-0.95 * S, 0.06 * S, 0.52 * S, 0.58 * S, 0.03],
        [0.16 * S, -0.88 * S, 0.74 * S, 0.48 * S, -0.05]
    ];
    for (let i = 0; i < slabSpecs.length; i++) {
        const [sx, sz, sw, sd, syaw] = slabSpecs[i];
        const slab = makeMesh(`arena_flagstone_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(sw, 0.06 * S, sd, 0.02 * S, 1, 2.5)), matStone);
        slab.position.set(sx, L.daisTopY + 0.012 * S, sz);
        slab.rotation.set((rand() - 0.5) * 0.03, syaw, (rand() - 0.5) * 0.03);
        animGroup.add(slab);
    }

    // 2. Column Pedestal, Attic Torus Base & Relief Crest Tablet
    const pedestal = markNamedPart(makeMesh('column_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedW, 0.045 * S, 2, 2.45, 0.94)), matTrimStone));
    pedestal.position.set(L.colX, L.daisTopY + L.pedH * 0.5 - 0.02 * S, L.colZ);
    animGroup.add(pedestal);

    const pedPlinthRim = makeMesh('column_pedestal_rim', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.14 * S, 0.10 * S, L.pedW + 0.14 * S, 0.03 * S, 2, 2.5)), matStone);
    pedPlinthRim.position.set(L.colX, L.daisTopY + 0.035 * S, L.colZ);
    animGroup.add(pedPlinthRim);

    const atticPairs = [
        [0, 0],
        [0.52 * S, 0],
        [0.54 * S, 0.05 * S],
        [0.50 * S, 0.10 * S],
        [0.44 * S, 0.15 * S],
        [0.49 * S, 0.21 * S],
        [0.45 * S, L.atticH],
        [0, L.atticH]
    ];
    const atticBase = markNamedPart(makeMesh('column_attic_base', makeLatheProfile(atticPairs, 24), matStone));
    atticBase.position.set(L.colX, L.pedTopY - 0.015 * S, L.colZ);
    animGroup.add(atticBase);

    const crestTablet = markNamedPart(makeMesh('arena_crest_tablet', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.30 * S, 0.09 * S, 0.02 * S, 2, 2.5)), matTrimStone));
    crestTablet.position.set(L.colX, L.daisTopY + L.pedH * 0.52, L.colZ + L.pedW * 0.5 + 0.02 * S);
    animGroup.add(crestTablet);
    mountSurfaceDecal('arena_crest_decal', crestTablet, crestDecalMat, [0.46 * S, 0.24 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    // 3. Stacked Fluted Column Drums, Bronze Collar & Fractured Crown
    const evalColRadius = (y) => {
        const t = Math.max(0, Math.min(1, (y - L.shaftBaseY) / L.shaftH));
        const entasis = Math.sin(t * Math.PI) * 0.018 * S;
        return L.rShaftBot * (1 - t) + L.rShaftTop * t + entasis;
    };

    const drumFrac = [
        { name: 'column_drum_lower', t0: 0.0, t1: 0.38, dx: 0, dz: 0, rotY: 0 },
        { name: 'column_drum_mid', t0: 0.38, t1: 0.74, dx: 0.014 * S, dz: -0.008 * S, rotY: 0.06 },
        { name: 'column_drum_upper', t0: 0.74, t1: 1.0, dx: -0.008 * S, dz: 0.010 * S, rotY: -0.04 }
    ];
    for (let d = 0; d < drumFrac.length; d++) {
        const df = drumFrac[d];
        const y0 = L.shaftBaseY + df.t0 * L.shaftH;
        const y1 = L.shaftBaseY + df.t1 * L.shaftH;
        const hD = y1 - y0;
        const r0 = evalColRadius(y0);
        const r1 = evalColRadius(y1);
        const pairs = [
            [0, 0],
            [r0 * 0.96, 0],
            [r0, 0.025 * S],
            [(r0 + r1) * 0.5 + 0.006 * S, hD * 0.5],
            [r1, hD - 0.025 * S],
            [r1 * 0.96, hD],
            [0, hD]
        ];
        const drum = markNamedPart(makeMesh(df.name, makeLatheProfile(pairs, 20), matStone));
        drum.position.set(L.colX + df.dx, y0 - 0.008 * S, L.colZ + df.dz);
        drum.rotation.y = df.rotY;
        animGroup.add(drum);
    }

    const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.shaftH * 0.94, 0.075 * S, 0.022 * S, 1, 2.5, 0.86));
    const fluteTilt = Math.atan2(L.rShaftBot - L.rShaftTop, L.shaftH);
    const rMid = (L.rShaftBot + L.rShaftTop) * 0.5;
    for (let f = 0; f < 8; f++) {
        const ang = (f / 8) * Math.PI * 2 + Math.PI / 8;
        const fl = makeMesh(`column_flute_${f + 1}`, fluteGeo, matTrimStone);
        fl.position.set(L.colX + Math.sin(ang) * (rMid - 0.006 * S), L.shaftBaseY + L.shaftH * 0.49, L.colZ + Math.cos(ang) * (rMid - 0.006 * S));
        fl.rotation.set(0, ang, 0);
        fl.rotateX(-fluteTilt);
        animGroup.add(fl);
    }
    fluteGeo.dispose();

    const collarY = L.shaftBaseY + L.shaftH * 0.38;
    const rCollar = evalColRadius(collarY) + 0.042 * S;
    const collarPairs = [
        [0, 0],
        [rCollar, 0],
        [rCollar + 0.014 * S, 0.03 * S],
        [rCollar + 0.014 * S, 0.11 * S],
        [rCollar, 0.14 * S],
        [0, 0.14 * S]
    ];
    const bronzeCollar = markNamedPart(makeMesh('column_bronze_collar', makeLatheProfile(collarPairs, 20), matBronze));
    bronzeCollar.position.set(L.colX, collarY - 0.07 * S, L.colZ);
    animGroup.add(bronzeCollar);

    const rivetGeo = makeRoundedBox(0.045 * S, 0.045 * S, 0.045 * S, 0.015 * S, 1, 2.4);
    for (let r = 0; r < 6; r++) {
        const ang = (r / 6) * Math.PI * 2;
        const rv = makeMesh(`collar_rivet_${r + 1}`, rivetGeo, matBronze);
        rv.position.set(L.colX + Math.sin(ang) * (rCollar + 0.012 * S), collarY, L.colZ + Math.cos(ang) * (rCollar + 0.012 * S));
        rv.rotation.y = ang;
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // 4. Asymmetric Arena Wall Stub, Bridge & Rear Shackle (Back-3/4 Polish)
    const wallStub = markNamedPart(makeMesh('arena_wall_stub', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.04 * S, 2, 2.45, 0.94)), matStone));
    wallStub.position.set(L.wallX, L.daisTopY + L.wallH * 0.5 - 0.02 * S, L.wallZ);
    animGroup.add(wallStub);

    const wallBridge = makeMesh('arena_wall_bridge', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.96 * S, 0.44 * S, 0.035 * S, 2, 2.45)), matTrimStone);
    wallBridge.position.set(L.colX - 0.44 * S, L.daisTopY + 0.46 * S, L.colZ - 0.34 * S);
    wallBridge.rotation.y = 0.48;
    animGroup.add(wallBridge);

    const wallCapA = makeMesh('arena_wall_quoin_a', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.30 * S, 0.48 * S, 0.03 * S, 2, 2.4)), matTrimStone);
    wallCapA.position.set(L.wallX - 0.12 * S, L.daisTopY + L.wallH + 0.09 * S, L.wallZ - 0.02 * S);
    wallCapA.rotation.z = 0.06;
    const wallCapB = makeMesh('arena_wall_quoin_b', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.18 * S, 0.42 * S, 0.025 * S, 2, 2.4)), matStone);
    wallCapB.position.set(L.wallX + 0.16 * S, L.daisTopY + L.wallH + 0.04 * S, L.wallZ + 0.03 * S);
    wallCapB.rotation.z = -0.08;
    animGroup.add(wallCapA, wallCapB);

    const shacklePlate = makeMesh('arena_shackle_plate', makeRoundedBox(0.18 * S, 0.18 * S, 0.05 * S, 0.02 * S, 1, 2.5), matIron);
    shacklePlate.position.set(L.wallX, L.daisTopY + 0.88 * S, L.wallZ - L.wallD * 0.5 - 0.01 * S);
    const shackleRing = makeMesh('arena_shackle_ring', makeTaperedTube([
        [0, 0.02 * S, 0], [0.065 * S, -0.02 * S, -0.02 * S], [0.045 * S, -0.10 * S, -0.03 * S],
        [-0.045 * S, -0.10 * S, -0.03 * S], [-0.065 * S, -0.02 * S, -0.02 * S], [0, 0.02 * S, 0]
    ], 0.018 * S, 14, 8, { closed: true }), matIron);
    shackleRing.position.set(L.wallX, L.daisTopY + 0.85 * S, L.wallZ - L.wallD * 0.5 - 0.035 * S);
    animGroup.add(shacklePlate, shackleRing);

    const nicheFrame = markNamedPart(makeMesh('arena_wall_niche', makeRecessedPanel(0.36 * S, 0.46 * S, 0.16 * S, 0.055 * S, 0.10 * S, 0.015 * S), matTrimStone));
    nicheFrame.position.set(L.wallX, L.daisTopY + 0.86 * S, L.wallZ + L.wallD * 0.5 + 0.025 * S);
    const nicheLamp = makeMesh('arena_niche_lantern', makeRoundedBox(0.14 * S, 0.18 * S, 0.10 * S, 0.025 * S, 1, 2.4), matEmber, false);
    nicheLamp.position.set(L.wallX, L.daisTopY + 0.78 * S, L.wallZ + L.wallD * 0.5 + 0.04 * S);
    animGroup.add(nicheFrame, nicheLamp);

    // 5. Climbing Vinyl Ivy Vine, Moss Clumps, Rubble & Grass Tufts
    const ivyVineGeo = wrapRibbonOnSurface(evalColRadius, L.shaftBaseY + 0.16 * S, L.shaftTopY - 0.18 * S, {
        turns: 1.35, samples: 34, thickness: 0.032 * S, width: 0.055 * S, embed: 0.012 * S, startDeg: 35, profile: 'strap'
    });
    const ivyVine = markNamedPart(makeMesh('column_ivy_vine', ivyVineGeo, matMoss));
    ivyVine.position.set(L.colX, 0, L.colZ);
    animGroup.add(ivyVine);

    const mossGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.15, seed: 17 });
    const mossPositions = [
        [L.colX + L.rShaftBot * 0.92, L.shaftBaseY + 0.28 * S, L.colZ + 0.22 * S, 1.0],
        [L.colX - L.rShaftBot * 0.86, L.shaftBaseY + L.shaftH * 0.54, L.colZ + 0.24 * S, 0.88],
        [L.colX + 0.18 * S, L.shaftBaseY + L.shaftH * 0.78, L.colZ - L.rShaftTop * 0.88, 0.82],
        [L.wallX - 0.24 * S, L.daisTopY + 0.08 * S, L.wallZ + 0.30 * S, 1.15],
        [L.colX + 0.54 * S, L.daisTopY + 0.07 * S, L.colZ - 0.52 * S, 1.05]
    ];
    for (let m = 0; m < mossPositions.length; m++) {
        const [mx, my, mz, ms] = mossPositions[m];
        const mp = makeMesh(`arena_moss_clump_${m + 1}`, mossGeo, matMoss);
        mp.position.set(mx, my, mz);
        mp.scale.setScalar(ms);
        mp.rotation.y = rand() * Math.PI * 2;
        animGroup.add(mp);
    }
    mossGeo.dispose();

    const rubbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05, seed: 31 })));
    const rubbleCoords = [
        [0.42 * S, -0.78 * S, 1.15],
        [-0.28 * S, 0.86 * S, 0.95],
        [1.04 * S, -0.18 * S, 0.85],
        [-1.02 * S, 0.18 * S, 0.90]
    ];
    for (let r = 0; r < rubbleCoords.length; r++) {
        const [rx, rz, rs] = rubbleCoords[r];
        const rock = makeMesh(`arena_rubble_${r + 1}`, rubbleGeo, r % 2 === 0 ? matStone : matTrimStone);
        rock.position.set(rx, L.daisTopY + 0.055 * S * rs, rz);
        rock.scale.setScalar(rs);
        rock.rotation.set(rand() * 0.3, rand() * Math.PI * 2, rand() * 0.3);
        animGroup.add(rock);
    }
    rubbleGeo.dispose();

    for (const [gi, gx, gz] of [[1, 0.88 * S, -0.82 * S], [2, -0.52 * S, 0.92 * S]]) {
        const tuft = makeGroundFoliageClump(`arena_grass_tuft_${gi}`, matMoss, { blades: 7, width: 0.08 * S, height: 0.22 * S, tiltDeg: 28 });
        tuft.position.set(gx, L.daisTopY - 0.01 * S, gz);
        animGroup.add(tuft);
    }

    // 6. Crown Treatment & Structure Knob Assemblies
    let roofMountY = L.shaftTopY + 0.24 * S;

    if (ruinAttachments === 'banner_and_architrave') {
        const capPairs = [
            [0, 0],
            [L.rShaftTop * 0.98, 0],
            [L.rShaftTop * 1.18, 0.10 * S],
            [L.rShaftTop * 1.38, 0.22 * S],
            [0, 0.22 * S]
        ];
        const echinus = markNamedPart(makeMesh('column_capital_echinus', makeLatheProfile(capPairs, 20), matStone));
        echinus.position.set(L.colX, L.shaftTopY - 0.02 * S, L.colZ);
        animGroup.add(echinus);

        const abacus = markNamedPart(makeMesh('column_capital_abacus', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.16 * S, 1.06 * S, 0.03 * S, 2, 2.5)), matTrimStone));
        abacus.position.set(L.colX, L.shaftTopY + 0.24 * S, L.colZ);
        animGroup.add(abacus);

        const archY = L.shaftTopY + 0.54 * S;
        const architrave = markNamedPart(makeMesh('arena_architrave_lintel', bakeConvexEdgeHighlight(makeRoundedBox(1.84 * S, 0.46 * S, 0.86 * S, 0.04 * S, 2, 2.45)), matStone));
        architrave.position.set(L.colX + 0.34 * S, archY, L.colZ);
        animGroup.add(architrave);

        const cornice = makeMesh('arena_architrave_cornice', bakeConvexEdgeHighlight(makeRoundedBox(1.94 * S, 0.14 * S, 0.98 * S, 0.03 * S, 2, 2.5)), matTrimStone);
        cornice.position.set(L.colX + 0.34 * S, archY + 0.28 * S, L.colZ);
        animGroup.add(cornice);

        const dentilGeo = makeRoundedBox(0.14 * S, 0.10 * S, 0.12 * S, 0.015 * S, 1, 2.5);
        for (let k = 0; k < 5; k++) {
            const dx = L.colX - 0.32 * S + k * 0.32 * S;
            const dF = makeMesh(`architrave_dentil_f_${k + 1}`, dentilGeo, matTrimStone);
            dF.position.set(dx, archY + 0.16 * S, L.colZ + 0.44 * S);
            const dB = makeMesh(`architrave_dentil_b_${k + 1}`, dentilGeo, matTrimStone);
            dB.position.set(dx, archY + 0.16 * S, L.colZ - 0.44 * S);
            animGroup.add(dF, dB);
        }
        dentilGeo.dispose();

        const barX = L.colX + 0.94 * S;
        const barY = archY - 0.34 * S;
        makeStrutBetween('banner_crossbar', [barX - 0.34 * S, barY, L.colZ], [barX + 0.34 * S, barY, L.colZ], 0.028 * S, matBronze, { parent: animGroup, embed: 0.02 * S });
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`banner_chain_${sgn > 0 ? 'l' : 'r'}`, [barX + sgn * 0.24 * S, archY - 0.18 * S, L.colZ], [barX + sgn * 0.24 * S, barY, L.colZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }
        const bannerGeo = makeSubdividedSheet(0.56 * S, 1.38 * S, 0.026 * S, {
            segX: 8, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.84,
            curveZ: 0.08 * S, wrapCurvX: 0.35, pleatAmp: 0.018 * S, pleatCount: 3, centered: false
        });
        const banner = markNamedPart(makeMesh('arena_standard_banner', bannerGeo, matCloth));
        banner.position.set(barX, barY - 0.01 * S, L.colZ);
        animGroup.add(banner);
        mountSurfaceDecal('arena_banner_crest', banner, crestDecalMat, [0.34 * S, 0.34 * S], { face: '+z', offsetUV: [0, 0.12 * S], surfaceOffset: 0.018 * S, parent: animGroup });

        const sconceY = L.shaftBaseY + L.shaftH * 0.56;
        const sconceZ = L.colZ + evalColRadius(sconceY) + 0.12 * S;
        makeStrutBetween('torch_sconce_arm', [L.colX, sconceY - 0.12 * S, L.colZ + evalColRadius(sconceY) - 0.04 * S], [L.colX, sconceY, sconceZ], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const torchCup = makeMesh('arena_torch_cup', makeLatheProfile([[0, 0], [0.05 * S, 0], [0.10 * S, 0.16 * S], [0, 0.16 * S]], 12), matBronze);
        torchCup.position.set(L.colX, sconceY - 0.04 * S, sconceZ);
        const torchFlame = makeMesh('arena_torch_flame', makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 8, amp: 0.14, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 9 }), matEmber, false);
        torchFlame.position.set(L.colX, sconceY + 0.17 * S, sconceZ);
        animGroup.add(torchCup, torchFlame);

        roofMountY = archY + 0.36 * S;
    } else {
        const crownGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
            { op: 'add', pos: [0, 0.08 * S, 0], r: L.rShaftTop * 0.84 },
            { op: 'add', pos: [-0.12 * S, 0.24 * S, -0.06 * S], r: L.rShaftTop * 0.58 },
            { op: 'add', pos: [0.14 * S, 0.14 * S, 0.08 * S], r: L.rShaftTop * 0.46 },
            { op: 'sub', pos: [0.20 * S, 0.32 * S, 0.12 * S], r: L.rShaftTop * 0.44 }
        ], { resolution: 18, blend: 0.12 * S, noiseAmp: 0.025 * S, seed: 42 })));
        const crownMesh = markNamedPart(makeMesh('column_fractured_crown', crownGeo, matStone));
        crownMesh.position.set(L.colX, L.shaftTopY - 0.08 * S, L.colZ);
        animGroup.add(crownMesh);

        for (const [di, dx, dz, dh] of [[1, 0.06 * S, 0.05 * S, 0.22 * S], [2, -0.08 * S, -0.07 * S, 0.18 * S]]) {
            const dowel = makeMesh(`column_bronze_dowel_${di}`, makeRoundedBox(0.045 * S, dh, 0.045 * S, 0.01 * S, 1, 2.5), matBronze);
            dowel.position.set(L.colX + dx, L.shaftTopY + dh * 0.45, L.colZ + dz);
            dowel.rotation.set(0.08 * di, 0.3 * di, -0.10 * di);
            animGroup.add(dowel);
        }
        roofMountY = L.shaftTopY + 0.28 * S;
    }

    if (ruinAttachments === 'brazier_and_fallen_drum') {
        const fallenPairs = [
            [0, 0],
            [L.rFallen * 0.94, 0],
            [L.rFallen, 0.04 * S],
            [L.rFallen * 0.96, L.fallenLen * 0.5],
            [L.rFallen * 0.92, L.fallenLen - 0.04 * S],
            [L.rFallen * 0.86, L.fallenLen],
            [0, L.fallenLen]
        ];
        const fallenDrum = markNamedPart(makeMesh('fallen_column_drum', makeLatheProfile(fallenPairs, 18), matStone));
        fallenDrum.position.set(0.68 * S, L.daisTopY + L.rFallen * 0.82, 0.36 * S);
        fallenDrum.rotation.set(0, 0.42, -Math.PI * 0.5);
        animGroup.add(fallenDrum);

        const voluteGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.17 * S, 0.04 * S], [0.15 * S, 0.24 * S], [0.17 * S, 0.28 * S], [0, 0.28 * S]
        ], 14);
        const capBlock = markNamedPart(makeMesh('fallen_ionic_capital', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.26 * S, 0.54 * S, 0.03 * S, 2, 2.4)), matTrimStone));
        capBlock.position.set(0.76 * S, L.daisTopY + 0.11 * S, -0.42 * S);
        capBlock.rotation.set(0.12, -0.58, 0.08);
        animGroup.add(capBlock);
        for (const sgn of [-1, 1]) {
            const vol = makeMesh(`ionic_volute_${sgn > 0 ? 'l' : 'r'}`, voluteGeo, matStone);
            vol.position.set(0.76 * S + sgn * 0.22 * S, L.daisTopY + 0.14 * S, -0.42 * S + sgn * 0.14 * S);
            vol.rotation.set(Math.PI * 0.5, 0, -0.58);
            animGroup.add(vol);
        }
        voluteGeo.dispose();

        const bzBase = makeMesh('arena_brazier_base', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.10 * S, 0.46 * S, 0.03 * S, 2, 2.5)), matTrimStone);
        bzBase.position.set(L.brazierX, L.daisTopY + 0.04 * S, L.brazierZ);
        animGroup.add(bzBase);

        const bzBowlY = L.daisTopY + 0.56 * S;
        for (let t = 0; t < 3; t++) {
            const ang = (t / 3) * Math.PI * 2 + 0.35;
            makeStrutBetween(
                `brazier_leg_${t + 1}`,
                [L.brazierX + Math.sin(ang) * 0.18 * S, L.daisTopY + 0.08 * S, L.brazierZ + Math.cos(ang) * 0.18 * S],
                [L.brazierX + Math.sin(ang) * 0.14 * S, bzBowlY + 0.04 * S, L.brazierZ + Math.cos(ang) * 0.14 * S],
                [0.028 * S, 0.022 * S], matIron, { parent: animGroup, embed: 0.025 * S }
            );
        }
        const bzBowlPairs = [
            [0, 0],
            [0.10 * S, 0],
            [L.rBrazier * 0.92, 0.12 * S],
            [L.rBrazier + 0.03 * S, 0.20 * S],
            [L.rBrazier * 0.86, 0.22 * S],
            [0, 0.14 * S]
        ];
        const bzBowl = markNamedPart(makeMesh('arena_brazier_bowl', makeLatheProfile(bzBowlPairs, 18), matBronze));
        bzBowl.position.set(L.brazierX, bzBowlY, L.brazierZ);
        const bzEmbers = markNamedPart(makeMesh('arena_brazier_embers', makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15, seed: 55 }), matEmber, false));
        bzEmbers.position.set(L.brazierX, bzBowlY + 0.21 * S, L.brazierZ);
        animGroup.add(bzBowl, bzEmbers);
    }

    // 7. Standard Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.daisTopY, L.daisD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.colX, roofMountY, L.colZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallX, L.daisTopY + 0.88 * S, L.wallZ + L.wallD * 0.5 + 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_emitter'] });

    addAutoCollider([plinth, dais], { name: 'col_ruin_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([pedestal, atticBase], { name: 'col_ruin_pedestal', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([wallStub, wallBridge], { name: 'col_ruin_wall_stub', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}