// Asset: tribal_mud_hut | Pack: savanna_outback | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi battered circular adobe hut with 3-tier conical thatch roof, recessed arched entry, hearth & woven porch
// Rig: static_diorama | Sockets: front_entry, roof_mount, wall_mount | Colliders: col_hut_walls, col_hut_roof

export const meta = {
    id: 'tribal_mud_hut',
    name: 'Tribal Mud Hut',
    pack: 'savanna_outback',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'hut', 'tribal', 'mud', 'savanna', 'thatch', 'village', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ochre_thatch', options: ['ochre_thatch', 'terracotta_sun', 'chalk_savanna'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hutRadius: { type: 'number', group: 'proportion', default: 2.15, min: 1.85, max: 2.50, step: 0.15 },
        roofHeight: { type: 'number', group: 'proportion', default: 2.10, min: 1.70, max: 2.55, step: 0.15 },
        hasPorchAndHearth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ochre Savanna Hut',
            values: { colorway: 'ochre_thatch', accentColor: '', hutRadius: 2.15, roofHeight: 2.10, hasPorchAndHearth: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Nomad Hut',
            values: { colorway: 'chalk_savanna', accentColor: '', hutRadius: 1.85, roofHeight: 1.70, hasPorchAndHearth: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Chief Lodge',
            values: { colorway: 'terracotta_sun', accentColor: '', hutRadius: 2.50, roofHeight: 2.55, hasPorchAndHearth: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Hearthlit Night Hut',
            values: { colorway: 'ochre_thatch', accentColor: '#FF9E2C', hutRadius: 2.15, roofHeight: 2.25, hasPorchAndHearth: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Bare Dwelling',
            values: { colorway: 'terracotta_sun', accentColor: '#FF9E2C', hutRadius: 2.30, roofHeight: 1.85, hasPorchAndHearth: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['savanna_baobab_tree', 'tribal_totem_pole', 'savanna_campfire_ring', 'woven_grain_granary'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeSubdividedSheet, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ochre_thatch', 'terracotta_sun', 'chalk_savanna'], 'ochre_thatch');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hutRadius = clamp(options.hutRadius, 1.85, 2.50, 2.15);
    const roofHeight = clamp(options.roofHeight, 1.70, 2.55, 2.10);
    const hasPorchAndHearth = options.hasPorchAndHearth !== undefined ? Boolean(options.hasPorchAndHearth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hutRadius, roofHeight, hasPorchAndHearth, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ochre_thatch: {
            mud: '#C98A54', mudDado: '#A86D3E', thatch: '#D9B15F', timber: '#6B4423',
            stone: '#8B7968', cloth: '#C84630', clayPot: '#B85A32', foliage: '#6D8C3E', glow: '#FF9E2C'
        },
        terracotta_sun: {
            mud: '#BD6B46', mudDado: '#944D31', thatch: '#CFA04E', timber: '#59361C',
            stone: '#7E6E62', cloth: '#2B6E7D', clayPot: '#A64628', foliage: '#5D823A', glow: '#FFAA3B'
        },
        chalk_savanna: {
            mud: '#DFCDB4', mudDado: '#BDA484', thatch: '#CBB16A', timber: '#6E4A29',
            stone: '#8C8174', cloth: '#B84B39', clayPot: '#B9643C', foliage: '#6F8F44', glow: '#FFB84D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ochre_thatch;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthH: 0.24 * S,
        rPlinth: (hutRadius + 1.25) * S,
        rWallBot: hutRadius * S,
        rWallTop: hutRadius * 0.87 * S,
        wallH: 2.25 * S,
        rRoofBase: (hutRadius + 0.58) * S,
        roofH: roofHeight * S,
        hasPorchAndHearth: hasPorchAndHearth ? 1 : 0,
        wallTaper: roleProfile.wallTaper || 0.87
    });

    const matMud = makeMat('mat_hut_mud', 'primary_surface', {
        color: pal.mud, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matDado = makeMat('mat_hut_dado', 'stone_mineral', {
        color: pal.mudDado, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matThatch = makeMat('mat_hut_thatch', 'secondary_trim', {
        color: pal.thatch, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
    });
    const matTimber = makeMat('mat_hut_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.02, microKind: 'bark'
    });
    const matStone = makeMat('mat_hut_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02
    });
    const matCloth = makeMat('mat_hut_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTerracotta = makeMat('mat_hut_terracotta', 'primary_surface', {
        color: pal.clayPot, roughness: 0.44, metalness: 0.04
    });
    const matBrass = makeMat('mat_hut_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFoliage = makeMat('mat_hut_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.84, metalness: 0.02
    });
    const matGlow = makeMat('mat_hut_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ochre_thatch;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hut_mud) matByName.mat_hut_mud.color.set(p.mud);
        if (matByName.mat_hut_dado) matByName.mat_hut_dado.color.set(p.mudDado);
        if (matByName.mat_hut_thatch) matByName.mat_hut_thatch.color.set(p.thatch);
        if (matByName.mat_hut_timber) matByName.mat_hut_timber.color.set(p.timber);
        if (matByName.mat_hut_stone) matByName.mat_hut_stone.color.set(p.stone);
        if (matByName.mat_hut_cloth) matByName.mat_hut_cloth.color.set(p.cloth);
        if (matByName.mat_hut_terracotta) matByName.mat_hut_terracotta.color.set(p.clayPot);
        if (matByName.mat_hut_foliage) matByName.mat_hut_foliage.color.set(p.foliage);
        if (matByName.mat_hut_glow) {
            matByName.mat_hut_glow.color.set(g);
            setDayEmissive(matByName.mat_hut_glow, g, 0.24);
            setNightEmissive(matByName.mat_hut_glow, g, 1.50);
        }
    });

    const segC = lodSeg(26, 14);
    const evalWallRadiusAtY = (relY) => {
        const t = Math.max(0, Math.min(1, relY / L.wallH));
        const belly = Math.sin(t * Math.PI) * 0.06 * S;
        return L.rWallBot + (L.rWallTop - L.rWallBot) * t + belly;
    };

    // 1. Stepped Circular Earth Plinth
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 1.02, 0],
        [L.rPlinth * 1.03, L.plinthH * 0.45],
        [L.rPlinth * 0.98, L.plinthH * 0.92],
        [L.rPlinth * 0.94, L.plinthH],
        [0, L.plinthH]
    ], segC);
    const plinth = markNamedPart(makeMesh('hut_earth_plinth', plinthGeo, matStone));
    animGroup.add(plinth);

    const wallBaseY = L.plinthH - 0.03 * S;

    // 2. Battered Circular Adobe Wall & Molded Clay Dado Ring
    const wallPts = [[0, 0]];
    for (let i = 0; i <= 8; i++) {
        const y = (i / 8) * L.wallH;
        wallPts.push([evalWallRadiusAtY(y), y]);
    }
    wallPts.push([0, L.wallH]);
    const wallMesh = markNamedPart(makeMesh('hut_mud_walls', makeLatheProfile(wallPts, segC), matMud));
    wallMesh.position.set(0, wallBaseY, 0);
    animGroup.add(wallMesh);

    const dadoH = 0.48 * S;
    const dadoGeo = makeLatheProfile([
        [0, 0],
        [L.rWallBot + 0.11 * S, 0],
        [L.rWallBot + 0.09 * S, dadoH * 0.72],
        [L.rWallBot + 0.02 * S, dadoH],
        [0, dadoH]
    ], segC);
    const dadoMesh = makeMesh('hut_mud_dado', dadoGeo, matDado);
    dadoMesh.position.set(0, wallBaseY, 0);
    animGroup.add(dadoMesh);

    // Sculpted upper clay frieze relief band
    const friezeY = wallBaseY + L.wallH * 0.78;
    const rFrieze = evalWallRadiusAtY(L.wallH * 0.78);
    const friezeGeo = makeLatheProfile([
        [rFrieze - 0.04 * S, 0],
        [rFrieze + 0.055 * S, 0.04 * S],
        [rFrieze + 0.065 * S, 0.13 * S],
        [rFrieze + 0.055 * S, 0.22 * S],
        [rFrieze - 0.04 * S, 0.26 * S]
    ], segC);
    const friezeMesh = makeMesh('hut_clay_frieze', friezeGeo, matDado);
    friezeMesh.position.set(0, friezeY, 0);
    animGroup.add(friezeMesh);

    // 3. Three-Tier Conical Thatch Roof + Exposed Rafter Tails + Finial
    const roofBaseY = wallBaseY + L.wallH - 0.16 * S;
    const tierSpecs = [
        { name: 'hut_thatch_tier_1', y0: 0, h: L.roofH * 0.50, rBot: L.rRoofBase, rTop: L.rRoofBase * 0.62, flare: 0.14 * S },
        { name: 'hut_thatch_tier_2', y0: L.roofH * 0.36, h: L.roofH * 0.40, rBot: L.rRoofBase * 0.74, rTop: L.rRoofBase * 0.34, flare: 0.10 * S },
        { name: 'hut_thatch_tier_3', y0: L.roofH * 0.68, h: L.roofH * 0.34, rBot: L.rRoofBase * 0.44, rTop: 0.14 * S, flare: 0.07 * S }
    ];
    const roofMeshes = [];
    for (const ts of tierSpecs) {
        const tGeo = makeLatheProfile([
            [0, 0],
            [ts.rBot - 0.12 * S, 0.02 * S],
            [ts.rBot + ts.flare, 0.06 * S],
            [ts.rBot + ts.flare * 0.7, 0.18 * S],
            [ts.rBot * 0.86 + ts.rTop * 0.14, ts.h * 0.45],
            [ts.rTop + 0.04 * S, ts.h * 0.94],
            [ts.rTop, ts.h],
            [0, ts.h]
        ], segC);
        const tMesh = markNamedPart(makeMesh(ts.name, tGeo, matThatch));
        tMesh.position.set(0, roofBaseY + ts.y0, 0);
        animGroup.add(tMesh);
        roofMeshes.push(tMesh);
    }

    // Braided crown binding ring & carved timber roof finial
    const crownY = roofBaseY + L.roofH - 0.08 * S;
    const crownRingGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.26 * S, 0.08 * S], [0.22 * S, 0.16 * S], [0, 0.16 * S]
    ], lodSeg(16, 10));
    const crownRing = makeMesh('hut_roof_crown_ring', crownRingGeo, matTimber);
    crownRing.position.set(0, crownY, 0);
    animGroup.add(crownRing);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0], [0.12 * S, 0.14 * S], [0.06 * S, 0.24 * S],
        [0.14 * S, 0.38 * S], [0.07 * S, 0.50 * S], [0.03 * S, 0.66 * S], [0, 0.70 * S]
    ], lodSeg(14, 8));
    const roofFinial = markNamedPart(makeMesh('hut_roof_finial', finialGeo, matTimber));
    roofFinial.position.set(0, crownY + 0.12 * S, 0);
    animGroup.add(roofFinial);
    roofMeshes.push(roofFinial);

    // Protruding radial timber rafter tails under eaves
    const rafterCount = 10;
    for (let i = 0; i < rafterCount; i++) {
        const ang = (i / rafterCount) * Math.PI * 2 + 0.18;
        const rIn = L.rWallTop - 0.18 * S;
        const rOut = L.rRoofBase + 0.04 * S;
        makeStrutBetween(
            `hut_rafter_${i}`,
            [Math.sin(ang) * rIn, roofBaseY + 0.16 * S, Math.cos(ang) * rIn],
            [Math.sin(ang) * rOut, roofBaseY - 0.06 * S, Math.cos(ang) * rOut],
            [0.055 * S, 0.042 * S],
            matTimber,
            { parent: animGroup, embed: 0.04 * S }
        );
    }

    // 4. Recessed Arched Mud Entryway, Timber Door & Lintel Sunburst Motif
    const entryW = 1.24 * S;
    const entryH = 1.66 * S;
    const entryD = 0.62 * S;
    const entryZ = L.rWallBot - 0.08 * S;
    const entrySurround = markNamedPart(makeMesh(
        'hut_entry_surround',
        makeRecessedPanel(entryW, entryH, entryD, 0.16 * S, 0.24 * S, 0.04 * S),
        matMud
    ));
    entrySurround.position.set(0, wallBaseY + entryH * 0.5, entryZ);
    animGroup.add(entrySurround);

    const doorPanel = markNamedPart(makeMesh(
        'hut_door_panel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 1.32 * S, 0.09 * S, 0.025 * S, 2, 2.4)),
        matTimber
    ));
    doorPanel.position.set(0, wallBaseY + 0.72 * S, entryZ + entryD * 0.5 - 0.18 * S);
    animGroup.add(doorPanel);

    for (const [bi, by] of [[1, 0.36 * S], [2, 1.06 * S]]) {
        const brace = makeMesh(
            `hut_door_brace_${bi}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.82 * S, 0.11 * S, 0.045 * S, 0.015 * S, 1, 2.5)),
            matDado
        );
        brace.position.set(0, wallBaseY + by, entryZ + entryD * 0.5 - 0.12 * S);
        animGroup.add(brace);
    }

    const doorHandleGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.075 * S, 0.03 * S], [0.055 * S, 0.06 * S], [0, 0.06 * S]
    ], lodSeg(12, 8));
    const doorHandle = makeMesh('hut_door_handle', doorHandleGeo, matBrass);
    doorHandle.rotation.x = Math.PI * 0.5;
    doorHandle.position.set(-0.24 * S, wallBaseY + 0.74 * S, entryZ + entryD * 0.5 - 0.13 * S);
    animGroup.add(doorHandle);

    const entryStep = makeMesh(
        'hut_entry_step',
        makeRoundedBox(1.36 * S, 0.14 * S, 0.44 * S, 0.04 * S, 2, 2.4),
        matDado
    );
    entryStep.position.set(0, L.plinthH + 0.05 * S, entryZ + entryD * 0.5 + 0.14 * S);
    animGroup.add(entryStep);

    // Lintel plaque + 512px Civilization Motif Decal
    const lintelPlaque = makeMesh(
        'hut_lintel_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(1.34 * S, 0.34 * S, 0.22 * S, 0.04 * S, 2, 2.45)),
        matTimber
    );
    lintelPlaque.position.set(0, wallBaseY + entryH + 0.12 * S, entryZ + entryD * 0.5 - 0.06 * S);
    animGroup.add(lintelPlaque);

    const motifMat = makeCanvasDecal('mat_hut_sunburst_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.timber, primaryColor: '#F2C96B', accentColor: pal.cloth
        });
    }, { width: 512, height: 256, roughness: 0.46, metalness: 0.12 });
    mountSurfaceDecal('hut_lintel_motif', lintelPlaque, motifMat, [1.14 * S, 0.25 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 5. Recessed Clay Windows (Left, Right, Back — 360° polish + Night Glow)
    const winY = wallBaseY + 1.24 * S;
    const rWin = evalWallRadiusAtY(1.24 * S);
    const winFrameGeo = makeRecessedPanel(0.68 * S, 0.72 * S, 0.34 * S, 0.09 * S, 0.14 * S, 0.025 * S);
    const winPaneGeo = makeRoundedBox(0.46 * S, 0.50 * S, 0.05 * S, 0.015 * S, 1, 2.5);
    const winSillGeo = makeRoundedBox(0.78 * S, 0.09 * S, 0.24 * S, 0.025 * S, 1, 2.4);
    const winAngles = [
        { id: 'l', deg: 82 },
        { id: 'r', deg: -82 },
        { id: 'b', deg: 180 }
    ];
    for (const wa of winAngles) {
        const rad = (wa.deg * Math.PI) / 180;
        const wx = Math.sin(rad) * (rWin - 0.06 * S);
        const wz = Math.cos(rad) * (rWin - 0.06 * S);
        const wf = makeMesh(`hut_win_frame_${wa.id}`, winFrameGeo, matDado);
        wf.position.set(wx, winY, wz);
        wf.rotation.y = rad;
        const wp = makeMesh(`hut_win_glow_${wa.id}`, winPaneGeo, matGlow, false);
        wp.position.set(Math.sin(rad) * (rWin + 0.02 * S), winY, Math.cos(rad) * (rWin + 0.02 * S));
        wp.rotation.y = rad;
        const ws = makeMesh(`hut_win_sill_${wa.id}`, winSillGeo, matTimber);
        ws.position.set(Math.sin(rad) * (rWin + 0.06 * S), winY - 0.36 * S, Math.cos(rad) * (rWin + 0.06 * S));
        ws.rotation.y = rad;
        animGroup.add(wf, wp, ws);
    }
    winFrameGeo.dispose();
    winPaneGeo.dispose();
    winSillGeo.dispose();

    // 6. Decorative Tribal Shield Mounted on Front-Right Exterior Wall
    const shieldAng = (-40 * Math.PI) / 180;
    const shieldY = wallBaseY + 1.28 * S;
    const rShieldWall = evalWallRadiusAtY(1.28 * S);
    const shieldGeo = makeLatheProfile([
        [0, 0], [0.30 * S, 0.01 * S], [0.33 * S, 0.045 * S], [0.28 * S, 0.075 * S], [0, 0.085 * S]
    ], lodSeg(18, 10));
    const shieldMesh = markNamedPart(makeMesh('hut_tribal_shield', shieldGeo, matTimber));
    shieldMesh.position.set(Math.sin(shieldAng) * (rShieldWall + 0.01 * S), shieldY, Math.cos(shieldAng) * (rShieldWall + 0.01 * S));
    shieldMesh.rotation.set(0, shieldAng, 0);
    shieldMesh.rotateX(Math.PI * 0.5);
    animGroup.add(shieldMesh);

    const shieldDecalMat = makeCanvasDecal('mat_hut_shield_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.cloth;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#F7E3B5';
        ctx2d.lineWidth = w * 0.06;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.14, h * 0.5 + Math.sin(a) * h * 0.14);
            ctx2d.lineTo(w * 0.5 + Math.cos(a + 0.16) * w * 0.30, h * 0.5 + Math.sin(a + 0.16) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a - 0.16) * w * 0.30, h * 0.5 + Math.sin(a - 0.16) * h * 0.30);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.45, metalness: 0.08 });
    mountSurfaceDecal('hut_shield_decal', shieldMesh, shieldDecalMat, [0.52 * S, 0.52 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 7. Rear Savanna Hide Drying Rack & Ground Shrubs (Back-3/4 Polish, Clamped Inside Plinth)
    const rackAng = (138 * Math.PI) / 180;
    const rRack = L.rWallBot + 0.48 * S;
    const rackCx = Math.sin(rackAng) * rRack;
    const rackCz = Math.cos(rackAng) * rRack;
    const rackTx = Math.cos(rackAng);
    const rackTz = -Math.sin(rackAng);
    const rackHalfW = 0.44 * S;
    const rackTopY = L.plinthH + 1.18 * S;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `hut_rack_post_${sgn > 0 ? 'l' : 'r'}`,
            [rackCx + rackTx * sgn * rackHalfW, L.plinthH - 0.02 * S, rackCz + rackTz * sgn * rackHalfW],
            [rackCx + rackTx * sgn * rackHalfW, rackTopY, rackCz + rackTz * sgn * rackHalfW],
            0.042 * S,
            matTimber,
            { parent: animGroup, embed: 0.03 * S }
        );
    }
    makeStrutBetween(
        'hut_rack_crossbar',
        [rackCx - rackTx * (rackHalfW + 0.10 * S), rackTopY - 0.06 * S, rackCz - rackTz * (rackHalfW + 0.10 * S)],
        [rackCx + rackTx * (rackHalfW + 0.10 * S), rackTopY - 0.06 * S, rackCz + rackTz * (rackHalfW + 0.10 * S)],
        0.036 * S,
        matTimber,
        { parent: animGroup, embed: 0.02 * S }
    );
    const hideSheet = makeMesh(
        'hut_rack_drape',
        makeSubdividedSheet(0.68 * S, 0.78 * S, 0.03 * S, {
            segX: 8, segY: 6, topWidthRatio: 0.92, bottomWidthRatio: 1.06, pleatAmp: 0.03 * S, pleatCount: 3
        }),
        matCloth
    );
    hideSheet.position.set(rackCx, rackTopY - 0.46 * S, rackCz);
    hideSheet.rotation.y = rackAng;
    animGroup.add(hideSheet);

    const shrubGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.1 });
    for (const [si, deg] of [[1, -125], [2, -162], [3, 108]]) {
        const rad = (deg * Math.PI) / 180;
        const rShrub = L.rWallBot + 0.52 * S;
        const shrub = makeMesh(`hut_savanna_shrub_${si}`, shrubGeo, matFoliage);
        shrub.position.set(Math.sin(rad) * rShrub, L.plinthH + 0.15 * S, Math.cos(rad) * rShrub);
        shrub.rotation.y = (rand() - 0.5) * Math.PI;
        animGroup.add(shrub);
    }
    shrubGeo.dispose();

    // 8. Hero Asymmetric Porch Awning, Terracotta Jars & Stone Hearth (Structure Knob)
    if (hasPorchAndHearth) {
        // Woven cloth porch canopy over entry (asymmetric tilt)
        const porchZ = entryZ + entryD * 0.5 + 0.58 * S;
        const porchHalfW = 0.78 * S;
        const porchTopY = wallBaseY + entryH + 0.24 * S;
        const porchFrontY = wallBaseY + entryH - 0.04 * S;
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `hut_porch_post_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * porchHalfW, L.plinthH - 0.02 * S, porchZ],
                [sgn * porchHalfW, porchFrontY + 0.06 * S, porchZ],
                [0.055 * S, 0.046 * S],
                matTimber,
                { parent: animGroup, embed: 0.03 * S }
            );
            makeStrutBetween(
                `hut_porch_rafter_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * porchHalfW, porchTopY, entryZ + entryD * 0.2],
                [sgn * porchHalfW, porchFrontY, porchZ + 0.06 * S],
                0.040 * S,
                matTimber,
                { parent: animGroup, embed: 0.03 * S }
            );
        }
        makeStrutBetween(
            'hut_porch_front_beam',
            [-porchHalfW - 0.12 * S, porchFrontY, porchZ],
            [porchHalfW + 0.12 * S, porchFrontY, porchZ],
            0.042 * S,
            matTimber,
            { parent: animGroup, embed: 0.02 * S }
        );
        const awningMesh = markNamedPart(makeMesh(
            'hut_porch_awning',
            makeSubdividedSheet(porchHalfW * 2.15, 0.96 * S, 0.038 * S, {
                segX: 10, segY: 6, pleatAmp: 0.025 * S, pleatCount: 4, curveZ: 0.06 * S
            }),
            matCloth
        ));
        awningMesh.position.set(0, (porchTopY + porchFrontY) * 0.5 + 0.04 * S, (entryZ + entryD * 0.2 + porchZ) * 0.5);
        awningMesh.rotation.x = Math.PI * 0.5 + 0.26;
        animGroup.add(awningMesh);

        // Clustered Terracotta Amphora Jars (Front-Right Plinth, Strictly Inside Plinth)
        const jarSpecs = [
            { id: '1', deg: -36, rOff: 0.54 * S, rBody: 0.20 * S, h: 0.56 * S, tiltZ: 0.04 },
            { id: '2', deg: -54, rOff: 0.44 * S, rBody: 0.15 * S, h: 0.40 * S, tiltZ: -0.05 }
        ];
        for (const js of jarSpecs) {
            const rad = (js.deg * Math.PI) / 180;
            const rPos = L.rWallBot + js.rOff;
            const jarGeo = makeLatheProfile([
                [0, 0],
                [js.rBody * 0.55, 0],
                [js.rBody, js.h * 0.42],
                [js.rBody * 0.88, js.h * 0.68],
                [js.rBody * 0.46, js.h * 0.84],
                [js.rBody * 0.62, js.h],
                [0, js.h]
            ], lodSeg(16, 10));
            const jar = markNamedPart(makeMesh(`hut_terracotta_jar_${js.id}`, jarGeo, matTerracotta));
            jar.position.set(Math.sin(rad) * rPos, L.plinthH - 0.015 * S, Math.cos(rad) * rPos);
            jar.rotation.z = js.tiltZ;
            animGroup.add(jar);
        }

        // Stone-Ringed Hearth Firepit (Front-Left Plinth, Strictly Inside Plinth)
        const hearthAng = (44 * Math.PI) / 180;
        const rHearthCenter = L.rWallBot + 0.66 * S;
        const hx = Math.sin(hearthAng) * rHearthCenter;
        const hz = Math.cos(hearthAng) * rHearthCenter;
        const rHearth = 0.34 * S;

        const emberGeo = makeLatheProfile([
            [0, 0], [rHearth * 0.72, 0], [rHearth * 0.58, 0.10 * S], [0, 0.14 * S]
        ], lodSeg(14, 8));
        const emberBed = markNamedPart(makeMesh('hut_hearth_embers', emberGeo, matGlow, false));
        emberBed.position.set(hx, L.plinthH - 0.01 * S, hz);
        animGroup.add(emberBed);

        const stoneGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.0 });
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2 + 0.25;
            const st = makeMesh(`hut_hearth_stone_${k}`, stoneGeo, matStone);
            st.position.set(hx + Math.cos(a) * rHearth * 0.88, L.plinthH + 0.04 * S, hz + Math.sin(a) * rHearth * 0.88);
            st.rotation.y = a;
            animGroup.add(st);
        }
        stoneGeo.dispose();

        for (let k = 0; k < 2; k++) {
            const a = k * 1.15 + 0.35;
            const dx = Math.cos(a) * 0.22 * S;
            const dz = Math.sin(a) * 0.22 * S;
            makeStrutBetween(
                `hut_hearth_log_${k}`,
                [hx - dx, L.plinthH + 0.06 * S, hz - dz],
                [hx + dx, L.plinthH + 0.16 * S, hz + dz],
                0.036 * S,
                matTimber,
                { parent: animGroup, embed: 0.01 * S }
            );
        }

        // Woven rope trim collar around hearth base
        const ropePts = [];
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            ropePts.push([Math.sin(a) * (L.rWallTop + 0.04 * S), roofBaseY + 0.04 * S, Math.cos(a) * (L.rWallTop + 0.04 * S)]);
        }
        const ropeCollar = makeMesh(
            'hut_eaves_rope_band',
            makeTaperedTube(ropePts, 0.048 * S, { closed: true, tubularSeg: lodSeg(24, 14), radialSeg: 8 }),
            matTimber
        );
        animGroup.add(ropeCollar);
    }

    // 9. Standard Building Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, entryZ + entryD * 0.5 + 0.36 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, crownY + 0.82 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [
        Math.sin(shieldAng) * (rShieldWall + 0.10 * S),
        shieldY,
        Math.cos(shieldAng) * (rShieldWall + 0.10 * S)
    ], [0, shieldAng, 0], {
        accepts: ['shield', 'prop_small']
    });

    addAutoCollider([plinth, wallMesh, entrySurround], {
        name: 'col_hut_walls', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider(roofMeshes, {
        name: 'col_hut_roof', type: 'box', parentNode: animGroup, layer: 'architecture'
    });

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