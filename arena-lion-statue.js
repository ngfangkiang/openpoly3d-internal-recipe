// Asset: arena_lion_statue | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Sculpted seated Roman guardian lion atop a fluted inscribed arena pedestal with optional bronze tripod braziers and gladiator relics.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'arena_lion_statue',
    name: 'Arena Lion Statue',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['monument_statue', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['statue', 'lion', 'arena', 'colosseum', 'greco_roman', 'monument', 'pedestal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'travertine_gold', options: ['travertine_gold', 'imperial_marble', 'obsidian_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pedestalHeight: { type: 'number', group: 'proportion', default: 1.5, min: 1.1, max: 1.9, step: 0.2 },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        hasArenaRelics: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Travertine Arena Lion', values: { colorway: 'travertine_gold', accentColor: '', pedestalHeight: 1.5, hasBraziers: true, hasArenaRelics: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Plinth Lion', values: { colorway: 'travertine_gold', accentColor: '', pedestalHeight: 1.1, hasBraziers: false, hasArenaRelics: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Imperial Monument', values: { colorway: 'imperial_marble', accentColor: '#D4A24C', pedestalHeight: 1.9, hasBraziers: true, hasArenaRelics: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Torchlit Obsidian Lion', values: { colorway: 'obsidian_bronze', accentColor: '#FF9E2C', pedestalHeight: 1.5, hasBraziers: true, hasArenaRelics: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Marble Champion Shrine', values: { colorway: 'imperial_marble', accentColor: '#C93B4B', pedestalHeight: 1.7, hasBraziers: false, hasArenaRelics: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['greco_roman_colosseum_arch', 'greco_roman_victory_column', 'greco_roman_gladiator_rack', 'greco_roman_marble_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
        makeCurvedPatch, makeSubdividedSheet, makeDiamondBlade, makeStrutBetween,
        makeCreatureHeadLoft, makeSculptedPawOrHoof, bakeConvexEdgeHighlight,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['travertine_gold', 'imperial_marble', 'obsidian_bronze'], 'travertine_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pedestalHeight = clamp(options.pedestalHeight, 1.1, 1.9, 1.5);
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const hasArenaRelics = options.hasArenaRelics !== undefined ? Boolean(options.hasArenaRelics) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pedestalHeight, hasBraziers, hasArenaRelics, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        travertine_gold: { stone: '#DFD2BC', stoneDark: '#948774', lion: '#E9DEC8', bronze: '#D4A24C', iron: '#434A54', banner: '#B8333E', glow: '#FF9E2C' },
        imperial_marble: { stone: '#EEEAE2', stoneDark: '#8C929C', lion: '#F6F3EC', bronze: '#DCAD52', iron: '#4A515C', banner: '#9E2A3B', glow: '#FFAE38' },
        obsidian_bronze: { stone: '#3E434E', stoneDark: '#262A32', lion: '#4B515E', bronze: '#C88D42', iron: '#2F343D', banner: '#C43E32', glow: '#FF8A24' }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinth1W: 3.60 * S, plinth1H: 0.24 * S, plinth1D: 3.90 * S,
        plinth2W: 3.04 * S, plinth2H: 0.22 * S, plinth2D: 3.34 * S,
        dadoW: 2.24 * S, dadoH: 0.22 * S, dadoD: 2.52 * S,
        shaftW: 1.84 * S, shaftH: pedestalHeight * S, shaftD: 2.10 * S,
        cornice1W: 2.14 * S, cornice1H: 0.16 * S, cornice1D: 2.40 * S,
        cornice2W: 2.34 * S, cornice2H: 0.18 * S, cornice2D: 2.60 * S,
        lionPadH: 0.12 * S,
        rOrb: 0.20 * S,
        rBowl: 0.24 * S
    });

    const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_arena_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matLion = makeMat('mat_arena_lion_stone', 'stone_mineral', {
        color: pal.lion, roughness: 0.82, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matBronze = makeMat('mat_arena_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_arena_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBanner = makeMat('mat_arena_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_arena_flame', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
        if (matByName.mat_arena_stone_dark) matByName.mat_arena_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_arena_lion_stone) matByName.mat_arena_lion_stone.color.set(p.lion);
        if (matByName.mat_arena_bronze) matByName.mat_arena_bronze.color.set(p.bronze);
        if (matByName.mat_arena_iron) matByName.mat_arena_iron.color.set(p.iron);
        if (matByName.mat_arena_banner) matByName.mat_arena_banner.color.set(p.banner);
        if (matByName.mat_arena_flame) {
            matByName.mat_arena_flame.color.set(g);
            setDayEmissive(matByName.mat_arena_flame, g, 0.45);
            setNightEmissive(matByName.mat_arena_flame, g, 1.75);
        }
    });

    const pedestalGroup = makeGroup('pedestal_group');
    animGroup.add(pedestalGroup);

    const plinth1 = markNamedPart(makeMesh('arena_plinth_lower', makeRoundedBox(L.plinth1W, L.plinth1H, L.plinth1D, 0.07 * S, 2, 2.45), matStoneDark));
    plinth1.position.set(0, L.plinth1H * 0.5, 0);
    pedestalGroup.add(plinth1);

    const y2 = L.plinth1H - 0.01 * S;
    const plinth2 = markNamedPart(makeMesh('arena_plinth_upper', makeRoundedBox(L.plinth2W, L.plinth2H, L.plinth2D, 0.06 * S, 2, 2.45), matStone));
    plinth2.position.set(0, y2 + L.plinth2H * 0.5, 0);
    pedestalGroup.add(plinth2);

    const yDado = y2 + L.plinth2H - 0.01 * S;
    const dado = makeMesh('pedestal_dado_base', makeRoundedBox(L.dadoW, L.dadoH, L.dadoD, 0.05 * S, 2, 2.45, 0.92), matStoneDark);
    dado.position.set(0, yDado + L.dadoH * 0.5, 0);
    pedestalGroup.add(dado);

    const shaftBaseY = yDado + L.dadoH - 0.015 * S;
    const shaft = markNamedPart(makeMesh('pedestal_main_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.06 * S, 2, 2.5, 0.94)), matStone));
    shaft.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    pedestalGroup.add(shaft);

    const pilH = L.shaftH - 0.06 * S;
    const pilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, pilH, 0.24 * S, 0.035 * S, 1, 2.55));
    const pilCapGeo = makeRoundedBox(0.32 * S, 0.11 * S, 0.32 * S, 0.025 * S, 1, 2.5);
    const pilBaseGeo = makeRoundedBox(0.30 * S, 0.10 * S, 0.30 * S, 0.025 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * (L.shaftW * 0.47);
            const pz = sz * (L.shaftD * 0.47);
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pil = makeMesh(`pedestal_pilaster_${tag}`, pilGeo, matStoneDark);
            pil.position.set(px, shaftBaseY + L.shaftH * 0.5, pz);
            const pCap = makeMesh(`pedestal_pilaster_cap_${tag}`, pilCapGeo, matBronze);
            pCap.position.set(px, shaftBaseY + L.shaftH - 0.07 * S, pz);
            const pBase = makeMesh(`pedestal_pilaster_base_${tag}`, pilBaseGeo, matBronze);
            pBase.position.set(px, shaftBaseY + 0.06 * S, pz);
            pedestalGroup.add(pil, pCap, pBase);
        }
    }
    pilGeo.dispose(); pilCapGeo.dispose(); pilBaseGeo.dispose();

    const panelH = L.shaftH * 0.64;
    const panelMidY = shaftBaseY + L.shaftH * 0.50;
    const panelBotFrac = ((panelMidY - panelH * 0.5) - shaftBaseY) / L.shaftH;
    const taperAtPanel = 1 - 0.06 * panelBotFrac;
    const zWallPanel = L.shaftD * 0.5 * taperAtPanel;
    const xWallPanel = L.shaftW * 0.5 * taperAtPanel;

    const frontPanel = markNamedPart(makeMesh('pedestal_plaque_front', makeRecessedPanel(L.shaftW * 0.56, panelH, 0.14 * S, 0.09 * S, 0.075 * S, 0.018 * S, { face: '+z' }), matStoneDark));
    frontPanel.position.set(0, panelMidY, zWallPanel + 0.03 * S);
    const backPanel = makeMesh('pedestal_plaque_back', makeRecessedPanel(L.shaftW * 0.56, panelH, 0.14 * S, 0.09 * S, 0.075 * S, 0.018 * S, { face: '-z' }), matStoneDark);
    backPanel.position.set(0, panelMidY, -(zWallPanel + 0.03 * S));
    const sidePanelL = makeMesh('pedestal_plaque_l', makeRecessedPanel(0.14 * S, panelH, L.shaftD * 0.52, 0.09 * S, 0.075 * S, 0.018 * S, { face: '+x' }), matStoneDark);
    sidePanelL.position.set(xWallPanel + 0.03 * S, panelMidY, 0);
    const sidePanelR = makeMesh('pedestal_plaque_r', makeRecessedPanel(0.14 * S, panelH, L.shaftD * 0.52, 0.09 * S, 0.075 * S, 0.018 * S, { face: '-x' }), matStoneDark);
    sidePanelR.position.set(-(xWallPanel + 0.03 * S), panelMidY, 0);
    pedestalGroup.add(frontPanel, backPanel, sidePanelL, sidePanelR);

    const matPlaqueFront = makeCanvasDecal('mat_arena_plaque_front', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: '#2E2A24', primaryColor: pal.bronze, accentColor: pal.banner });
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(22, 22, w - 44, h - 44);
        ctx2d.fillStyle = '#F6E8C8';
        ctx2d.font = 'bold 74px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('S·P·Q·R', w * 0.5, h * 0.34, w * 0.78);
        ctx2d.fillStyle = pal.bronze;
        ctx2d.font = 'bold 46px Georgia, serif';
        ctx2d.fillText('ARENA REX', w * 0.5, h * 0.72, w * 0.74);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.24 });
    mountSurfaceDecal('pedestal_front_inscription', frontPanel, matPlaqueFront, [L.shaftW * 0.40, panelH * 0.70], {
        face: '+z', insideRecess: true, recessDepth: 0.075 * S, surfaceOffset: 0.008 * S, parent: pedestalGroup
    });

    const matPlaqueBack = makeCanvasDecal('mat_arena_plaque_back', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: '#2E2A24', primaryColor: pal.bronze, accentColor: pal.stone });
    }, { width: 512, height: 512, roughness: 0.46, metalness: 0.22 });
    mountSurfaceDecal('pedestal_back_emblem', backPanel, matPlaqueBack, [L.shaftW * 0.38, panelH * 0.66], {
        face: '-z', insideRecess: true, recessDepth: 0.075 * S, surfaceOffset: 0.008 * S, parent: pedestalGroup
    });

    const yTrim = shaftBaseY + L.shaftH - 0.01 * S;
    const bronzeBand = makeMesh('pedestal_bronze_band', makeRoundedBox(L.shaftW * 1.08, 0.09 * S, L.shaftD * 1.08, 0.025 * S, 1, 2.5), matBronze);
    bronzeBand.position.set(0, yTrim + 0.04 * S, 0);
    const cornice1 = makeMesh('pedestal_cornice_lower', makeRoundedBox(L.cornice1W, L.cornice1H, L.cornice1D, 0.04 * S, 2, 2.45, 1.06), matStoneDark);
    cornice1.position.set(0, yTrim + 0.08 * S + L.cornice1H * 0.5, 0);
    const cornice2 = markNamedPart(makeMesh('pedestal_cornice_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.cornice2W, L.cornice2H, L.cornice2D, 0.05 * S, 2, 2.45)), matStone));
    cornice2.position.set(0, yTrim + 0.08 * S + L.cornice1H + L.cornice2H * 0.5 - 0.015 * S, 0);
    pedestalGroup.add(bronzeBand, cornice1, cornice2);

    const pedTopY = yTrim + 0.08 * S + L.cornice1H + L.cornice2H - 0.015 * S;

    const lionGroup = makeGroup('lion_sculpture_group');
    animGroup.add(lionGroup);

    const padGeo = makeLatheProfile([
        [0, 0], [0.84 * S, 0], [0.88 * S, 0.04 * S], [0.84 * S, L.lionPadH], [0, L.lionPadH]
    ], 24, [1.0, 1.0, 1.18]);
    const lionPad = markNamedPart(makeMesh('lion_statue_pad', padGeo, matStoneDark));
    lionPad.position.set(0, pedTopY - 0.015 * S, 0.02 * S);
    lionGroup.add(lionPad);
    padGeo.dispose();

    const lionBaseY = pedTopY + L.lionPadH - 0.025 * S;

    const torsoGeo = makeLoftSurface(
        [
            [0, lionBaseY + 0.24 * S, -0.58 * S],
            [0, lionBaseY + 0.44 * S, -0.44 * S],
            [0, lionBaseY + 0.72 * S, -0.18 * S],
            [0, lionBaseY + 1.02 * S, 0.08 * S],
            [0, lionBaseY + 1.24 * S, 0.22 * S]
        ],
        [
            { t: 0.0, profile: 'circle', scaleX: 0.34 * S, scaleY: 0.28 * S },
            { t: 0.25, profile: 'circle', scaleX: 0.40 * S, scaleY: 0.34 * S },
            { t: 0.55, profile: 'circle', scaleX: 0.36 * S, scaleY: 0.33 * S },
            { t: 0.82, profile: 'circle', scaleX: 0.44 * S, scaleY: 0.40 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.36 * S, scaleY: 0.34 * S }
        ],
        { tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], smoothCapNormals: true }
    );
    const lionTorso = markNamedPart(makeMesh('lion_torso', bakeConvexEdgeHighlight(torsoGeo), matLion));
    lionGroup.add(lionTorso);
    torsoGeo.dispose();

    const chestGeo = makeSmoothBlob(0.36 * S, { wSeg: 12, hSeg: 10, amp: 0.05, scaleX: 1.15, scaleY: 1.05, scaleZ: 0.92, seed: 11 });
    const lionChest = makeMesh('lion_chest_pectoral', chestGeo, matLion);
    lionChest.position.set(0, lionBaseY + 1.06 * S, 0.26 * S);
    lionGroup.add(lionChest);
    chestGeo.dispose();

    const haunchGeo = makeSmoothBlob(0.32 * S, { wSeg: 12, hSeg: 10, amp: 0.05, scaleX: 0.82, scaleY: 1.12, scaleZ: 1.28, seed: 23 });
    const hindShinGeo = makeTaperedTube([
        [0, 0.28 * S, -0.12 * S],
        [0, 0.14 * S, 0.08 * S],
        [0, 0.06 * S, 0.26 * S]
    ], [0.14 * S, 0.11 * S, 0.10 * S], 10, 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const haunch = makeMesh(`lion_haunch_${tag}`, haunchGeo, matLion);
        haunch.position.set(sgn * 0.34 * S, lionBaseY + 0.34 * S, -0.34 * S);
        haunch.rotation.set(0.12, sgn * 0.16, 0);
        const hShin = makeMesh(`lion_hind_shin_${tag}`, hindShinGeo, matLion);
        hShin.position.set(sgn * 0.40 * S, lionBaseY + 0.02 * S, -0.20 * S);
        const hPaw = makeSculptedPawOrHoof(`lion_hind_paw_${tag}`, 'feline_paw', { primary: matLion, claw: matBronze, pad: matStoneDark }, { scale: 0.92 * S });
        hPaw.position.set(sgn * 0.42 * S, lionBaseY + 0.02 * S, 0.08 * S);
        hPaw.rotation.y = sgn * 0.18;
        lionGroup.add(haunch, hShin, hPaw);
    }
    haunchGeo.dispose(); hindShinGeo.dispose();

    const foreLegLGeo = makeTaperedTube([
        [0.32 * S, lionBaseY + 1.06 * S, 0.22 * S],
        [0.34 * S, lionBaseY + 0.62 * S, 0.36 * S],
        [0.32 * S, lionBaseY + 0.26 * S, 0.46 * S],
        [0.31 * S, lionBaseY + 0.08 * S, 0.54 * S]
    ], [0.17 * S, 0.14 * S, 0.12 * S, 0.11 * S], 12, 10);
    const foreLegL = markNamedPart(makeMesh('lion_foreleg_l', foreLegLGeo, matLion));
    const forePawL = makeSculptedPawOrHoof('lion_forepaw_l', 'feline_paw', { primary: matLion, claw: matBronze, pad: matStoneDark }, { scale: 1.02 * S });
    forePawL.position.set(0.31 * S, lionBaseY + 0.02 * S, 0.58 * S);
    lionGroup.add(foreLegL, forePawL);
    foreLegLGeo.dispose();

    const orbPos = [-0.30 * S, lionBaseY + L.rOrb - 0.02 * S, 0.56 * S];
    const orbMesh = markNamedPart(makeMesh('lion_imperial_orb', new THREE.SphereGeometry(L.rOrb, 16, 12), matBronze));
    orbMesh.position.set(orbPos[0], orbPos[1], orbPos[2]);
    const orbBandGeo = new THREE.TorusGeometry(L.rOrb * 1.02, 0.024 * S, 8, 20);
    const orbBandH = makeMesh('lion_orb_band_h', orbBandGeo, matIron);
    orbBandH.position.set(orbPos[0], orbPos[1], orbPos[2]);
    orbBandH.rotation.x = Math.PI * 0.5;
    const orbBandV = makeMesh('lion_orb_band_v', orbBandGeo, matIron);
    orbBandV.position.set(orbPos[0], orbPos[1], orbPos[2]);
    lionGroup.add(orbMesh, orbBandH, orbBandV);
    orbBandGeo.dispose();

    const foreLegRGeo = makeTaperedTube([
        [-0.32 * S, lionBaseY + 1.06 * S, 0.22 * S],
        [-0.36 * S, lionBaseY + 0.72 * S, 0.40 * S],
        [-0.32 * S, lionBaseY + 0.46 * S, 0.50 * S],
        [-0.30 * S, lionBaseY + L.rOrb * 2.0 + 0.02 * S, 0.54 * S]
    ], [0.17 * S, 0.14 * S, 0.12 * S, 0.11 * S], 12, 10);
    const foreLegR = markNamedPart(makeMesh('lion_foreleg_r', foreLegRGeo, matLion));
    const forePawR = makeSculptedPawOrHoof('lion_forepaw_r', 'feline_paw', { primary: matLion, claw: matBronze, pad: matStoneDark }, { scale: 1.02 * S });
    forePawR.position.set(-0.30 * S, lionBaseY + L.rOrb * 2.0 - 0.03 * S, 0.57 * S);
    forePawR.rotation.x = 0.22;
    lionGroup.add(foreLegR, forePawR);
    foreLegRGeo.dispose();

    const neckGeo = makeTaperedTube([
        [0, lionBaseY + 1.14 * S, 0.14 * S],
        [0, lionBaseY + 1.44 * S, 0.26 * S],
        [0, lionBaseY + 1.66 * S, 0.34 * S]
    ], [0.32 * S, 0.28 * S, 0.24 * S], 10, 12);
    const lionNeck = makeMesh('lion_neck', neckGeo, matLion);
    lionGroup.add(lionNeck);
    neckGeo.dispose();

    const headCenterY = lionBaseY + 1.72 * S;
    const headCenterZ = 0.38 * S;
    const headGroup = makeGroup('lion_head_group');
    headGroup.position.set(0, headCenterY, headCenterZ);
    headGroup.rotation.x = 0.08;
    lionGroup.add(headGroup);

    const headGeo = makeCreatureHeadLoft({
        headProfile: 'feline',
        headLen: 0.58 * S, craniumW: 0.46 * S, craniumH: 0.44 * S,
        snoutW: 0.28 * S, snoutH: 0.24 * S, snoutDrop: 0.03 * S,
        browRidge: 0.048 * S, cheekboneFlare: 0.045 * S,
        tubularSeg: 14, radialSeg: 14
    });
    const lionHead = markNamedPart(makeMesh('lion_head_skull', bakeConvexEdgeHighlight(headGeo), matLion));
    headGroup.add(lionHead);
    headGeo.dispose();

    const earGeo = makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.05, scaleY: 1.08, scaleZ: 0.52, seed: 31 });
    const eyeGeo = new THREE.SphereGeometry(0.044 * S, 10, 8);
    const whiskerGeo = makeSmoothBlob(0.088 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.08, scaleY: 0.85, scaleZ: 0.92, seed: 41 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ear = makeMesh(`lion_ear_${tag}`, earGeo, matLion);
        ear.position.set(sgn * 0.19 * S, 0.21 * S, 0.06 * S);
        ear.rotation.set(-0.18, sgn * 0.25, -sgn * 0.28);
        const eye = makeMesh(`lion_eye_${tag}`, eyeGeo, matBronze);
        eye.position.set(sgn * 0.115 * S, 0.055 * S, 0.29 * S);
        const whisker = makeMesh(`lion_whisker_pad_${tag}`, whiskerGeo, matLion);
        whisker.position.set(sgn * 0.082 * S, -0.068 * S, 0.40 * S);
        headGroup.add(ear, eye, whisker);
    }
    earGeo.dispose(); eyeGeo.dispose(); whiskerGeo.dispose();

    const noseGeo = makeRoundedBox(0.11 * S, 0.075 * S, 0.075 * S, 0.024 * S, 2, 2.5, 0.72);
    const lionNose = makeMesh('lion_nose', noseGeo, matBronze);
    lionNose.position.set(0, -0.015 * S, 0.465 * S);
    const chinGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.05, scaleY: 0.95, scaleZ: 1.1, seed: 53 });
    const lionChin = makeMesh('lion_chin_beard', chinGeo, matLion);
    lionChin.position.set(0, -0.155 * S, 0.36 * S);
    const browGeo = makeTaperedTube([
        [-0.17 * S, 0.105 * S, 0.28 * S],
        [0, 0.085 * S, 0.34 * S],
        [0.17 * S, 0.105 * S, 0.28 * S]
    ], [0.036 * S, 0.042 * S, 0.036 * S], 10, 8);
    const lionBrow = makeMesh('lion_brow_ridge', browGeo, matLion);
    headGroup.add(lionNose, lionChin, lionBrow);
    noseGeo.dispose(); chinGeo.dispose(); browGeo.dispose();

    const maneRuffGeo = new THREE.TorusGeometry(0.32 * S, 0.155 * S, 10, 20);
    const maneRuff = markNamedPart(makeMesh('lion_mane_ruff', maneRuffGeo, matLion));
    maneRuff.position.set(0, 0.02 * S, 0.04 * S);
    maneRuff.scale.set(1.06, 1.14, 1.18);
    headGroup.add(maneRuff);
    maneRuffGeo.dispose();

    const maneCount = 12;
    for (let mi = 0; mi < maneCount; mi++) {
        const ang = (mi / maneCount) * Math.PI * 2;
        const cx = Math.cos(ang), cy = Math.sin(ang);
        const lockLen = (cy < -0.2 ? 0.56 : 0.44) * S;
        const radOut = (cy < -0.2 ? 0.40 : 0.36) * S;
        const lockGeo = makeTaperedTube([
            [cx * 0.24 * S, cy * 0.25 * S, 0.08 * S],
            [cx * radOut, cy * radOut * 1.04 - 0.04 * S, -0.10 * S],
            [cx * (radOut * 0.82), cy * (radOut * 0.86) - (cy < 0 ? 0.26 : 0.10) * S, -0.10 * S - lockLen * 0.55]
        ], [0.115 * S, 0.105 * S, 0.032 * S], 8, 8);
        const lockMesh = makeMesh(`lion_mane_lock_${mi + 1}`, lockGeo, matLion);
        headGroup.add(lockMesh);
        lockGeo.dispose();
    }

    const crownLaurelGeo = new THREE.TorusGeometry(0.24 * S, 0.028 * S, 8, 20, Math.PI * 1.35);
    const crownLaurel = markNamedPart(makeMesh('lion_laurel_crown', crownLaurelGeo, matBronze));
    crownLaurel.position.set(0, 0.22 * S, 0.10 * S);
    crownLaurel.rotation.set(Math.PI * 0.42, 0, Math.PI * 0.82);
    headGroup.add(crownLaurel);
    crownLaurelGeo.dispose();

    const collarGeo = new THREE.TorusGeometry(0.38 * S, 0.036 * S, 8, 20);
    const lionCollar = makeMesh('lion_chest_torque', collarGeo, matBronze);
    lionCollar.position.set(0, lionBaseY + 1.24 * S, 0.24 * S);
    lionCollar.rotation.x = Math.PI * 0.36;
    const medallionGeo = makeLatheProfile([
        [0, -0.025 * S], [0.10 * S, -0.025 * S], [0.11 * S, 0], [0.095 * S, 0.028 * S], [0, 0.032 * S]
    ], 16);
    const medallion = makeMesh('lion_chest_medallion', medallionGeo, matBronze);
    medallion.position.set(0, lionBaseY + 1.06 * S, 0.58 * S);
    medallion.rotation.x = Math.PI * 0.44;
    lionGroup.add(lionCollar, medallion);
    collarGeo.dispose(); medallionGeo.dispose();

    const tailGeo = makeTaperedTube([
        [0, lionBaseY + 0.24 * S, -0.68 * S],
        [-0.34 * S, lionBaseY + 0.14 * S, -0.78 * S],
        [-0.64 * S, lionBaseY + 0.09 * S, -0.46 * S],
        [-0.62 * S, lionBaseY + 0.08 * S, 0.02 * S],
        [-0.54 * S, lionBaseY + 0.10 * S, 0.28 * S]
    ], [0.075 * S, 0.062 * S, 0.052 * S, 0.044 * S, 0.036 * S], 16, 8);
    const lionTail = markNamedPart(makeMesh('lion_sculpted_tail', tailGeo, matLion));
    const tuftGeo = makeLatheProfile([
        [0, 0], [0.04 * S, 0.03 * S], [0.095 * S, 0.10 * S], [0.07 * S, 0.19 * S], [0, 0.25 * S]
    ], 10);
    const lionTailTuft = makeMesh('lion_tail_tuft', tuftGeo, matLion);
    lionTailTuft.position.set(-0.54 * S, lionBaseY + 0.10 * S, 0.26 * S);
    lionTailTuft.rotation.set(Math.PI * 0.46, 0.25, 0);
    lionGroup.add(lionTail, lionTailTuft);
    tailGeo.dispose(); tuftGeo.dispose();

    if (hasBraziers) {
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.12 * S, 0.01 * S], [L.rBowl * 0.85, 0.08 * S], [L.rBowl, 0.22 * S],
            [L.rBowl * 1.12, 0.25 * S], [L.rBowl * 0.88, 0.25 * S], [L.rBowl * 0.72, 0.10 * S], [0, 0.09 * S]
        ], 16);
        const emberGeo = makeSmoothBlob(L.rBowl * 0.72, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0, seed: 67 });
        const flameGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0.06 * S], [0.09 * S, 0.20 * S], [0.04 * S, 0.34 * S], [0, 0.42 * S]
        ], 10);
        const bBaseGeo = makeRoundedBox(0.50 * S, 0.16 * S, 0.50 * S, 0.03 * S, 1, 2.5);

        for (const [bi, bxRatio] of [[0, -0.78], [1, 0.78]]) {
            const tag = bi === 0 ? 'r' : 'l';
            const bGroup = makeGroup(`arena_brazier_${tag}`);
            const bBase = makeMesh(`brazier_base_${tag}`, bBaseGeo, matStone);
            bBase.position.set(0, 0.08 * S, 0);
            bGroup.add(bBase);

            const bowlY = 0.78 * S;
            for (let li = 0; li < 3; li++) {
                const a = (li / 3) * Math.PI * 2 + Math.PI / 6;
                makeStrutBetween(
                    `brazier_leg_${tag}_${li + 1}`,
                    [Math.cos(a) * 0.18 * S, 0.14 * S, Math.sin(a) * 0.18 * S],
                    [Math.cos(a) * 0.15 * S, bowlY + 0.08 * S, Math.sin(a) * 0.15 * S],
                    [0.028 * S, 0.022 * S], matIron, { parent: bGroup, embed: 0.025 * S }
                );
            }
            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matBronze));
            bowl.position.set(0, bowlY, 0);
            const embers = makeMesh(`brazier_embers_${tag}`, emberGeo, matGlow, false);
            embers.position.set(0, bowlY + 0.16 * S, 0);
            const flame = makeMesh(`brazier_flame_${tag}`, flameGeo, matGlow, false);
            flame.position.set(0, bowlY + 0.18 * S, 0);
            bGroup.add(bowl, embers, flame);

            placeOnPlinth(bGroup, plinth1, { xRatio: bxRatio, zRatio: 0.76, margin: 0.08 * S, embed: 0.02 * S });
            animGroup.add(bGroup);
        }
        bowlGeo.dispose(); emberGeo.dispose(); flameGeo.dispose(); bBaseGeo.dispose();
    }

    if (hasArenaRelics) {
        const shieldGroup = makeGroup('arena_relic_shield');
        const shieldGeo = makeCurvedPatch(0.68 * S, 0.88 * S, 0.055 * S, 0.45, 0.10, { segX: 10, segY: 8, oval: 0.45 });
        const shieldBody = markNamedPart(makeMesh('relic_scutum_shield', shieldGeo, matBanner));
        const bossGeo = new THREE.SphereGeometry(0.11 * S, 12, 8);
        const shieldBoss = makeMesh('relic_shield_boss', bossGeo, matBronze);
        shieldBoss.scale.set(1.0, 1.0, 0.55);
        shieldBoss.position.set(0, 0, 0.045 * S);
        shieldGroup.add(shieldBody, shieldBoss);
        shieldGroup.position.set(0.92 * S, y2 + L.plinth2H + 0.40 * S, 1.18 * S);
        shieldGroup.rotation.set(-0.24, 0.34, 0.08);
        animGroup.add(shieldGroup);
        shieldGeo.dispose(); bossGeo.dispose();

        const swordGroup = makeGroup('arena_relic_gladius');
        const bladeGeo = makeDiamondBlade(0.64 * S, 0.085 * S, 0.075 * S, 0.022 * S, 0.28);
        const blade = makeMesh('relic_gladius_blade', bladeGeo, matIron);
        const guard = makeMesh('relic_gladius_guard', makeRoundedBox(0.18 * S, 0.055 * S, 0.065 * S, 0.015 * S, 1, 2.5), matBronze);
        guard.position.set(0, 0, 0);
        const grip = makeMesh('relic_gladius_grip', makeRoundedBox(0.042 * S, 0.18 * S, 0.042 * S, 0.012 * S, 1, 2.5), matStoneDark);
        grip.position.set(0, -0.10 * S, 0);
        const pommel = makeMesh('relic_gladius_pommel', new THREE.SphereGeometry(0.042 * S, 10, 8), matBronze);
        pommel.position.set(0, -0.20 * S, 0);
        swordGroup.add(blade, guard, grip, pommel);
        swordGroup.position.set(1.16 * S, y2 + L.plinth2H + 0.54 * S, 0.88 * S);
        swordGroup.rotation.set(Math.PI + 0.26, -0.25, 0.22);
        animGroup.add(swordGroup);
        bladeGeo.dispose();

        const poleH = L.shaftH + 1.85 * S;
        const vexX = -1.24 * S;
        const vexZ = -0.82 * S;
        const vexBaseY = y2 + L.plinth2H - 0.03 * S;
        const poleGeo = makeTaperedTube([
            [vexX, vexBaseY, vexZ],
            [vexX, vexBaseY + poleH, vexZ]
        ], [0.042 * S, 0.032 * S], 8, 8);
        const vexPole = markNamedPart(makeMesh('relic_vexillum_pole', poleGeo, matBronze));
        const crossGeo = makeTaperedTube([
            [vexX - 0.38 * S, vexBaseY + poleH - 0.18 * S, vexZ],
            [vexX + 0.38 * S, vexBaseY + poleH - 0.18 * S, vexZ]
        ], [0.024 * S, 0.024 * S], 6, 8);
        const vexCross = makeMesh('relic_vexillum_crossbar', crossGeo, matBronze);
        const finialGeo = makeLatheProfile([
            [0, 0], [0.065 * S, 0.06 * S], [0.05 * S, 0.18 * S], [0, 0.26 * S]
        ], 10);
        const vexFinial = makeMesh('relic_vexillum_finial', finialGeo, matBronze);
        vexFinial.position.set(vexX, vexBaseY + poleH - 0.02 * S, vexZ);
        const clothGeo = makeSubdividedSheet(0.68 * S, 1.05 * S, 0.028 * S, {
            segX: 8, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.88,
            curveZ: 0.07 * S, pleatAmp: 0.024 * S, pleatCount: 3, centered: false
        });
        const vexCloth = markNamedPart(makeMesh('relic_vexillum_banner', clothGeo, matBanner));
        vexCloth.position.set(vexX, vexBaseY + poleH - 0.20 * S, vexZ + 0.02 * S);
        animGroup.add(vexPole, vexCross, vexFinial, vexCloth);
        poleGeo.dispose(); crossGeo.dispose(); finialGeo.dispose(); clothGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinth1H, L.plinth1D * 0.5 + 0.25 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, headCenterY + 0.34 * S, headCenterZ + 0.04 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(pedestalGroup, { name: 'col_arena_pedestal', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(lionGroup, { name: 'col_arena_lion', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}