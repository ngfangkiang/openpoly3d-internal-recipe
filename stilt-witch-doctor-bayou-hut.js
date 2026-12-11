// Asset: stilt_witch_doctor_bayou_hut | Pack: swamp_marsh | OpenPoly3D V1.0 Recipe
// Stilt-built bayou witch-doctor hut on a miniature swamp plinth with flared shingle roof, porch stairs, lantern & cauldron.

export const meta = {
    id: 'stilt_witch_doctor_bayou_hut',
    name: 'Stilt-Built Witch-Doctor Bayou Hut',
    pack: 'swamp_marsh',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'bayou', 'swamp', 'hut', 'witch_doctor', 'stilt', 'voodoo', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_cypress', options: ['moss_cypress', 'indigo_voodoo', 'ember_bayou'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stiltHeight: { type: 'number', group: 'proportion', default: 1.35, min: 0.95, max: 1.85, step: 0.15 },
        footprintWidth: { type: 'number', group: 'proportion', default: 3.8, min: 3.4, max: 4.4, step: 0.25 },
        hasCauldronAndTotem: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moss Cypress Hut', values: { colorway: 'moss_cypress', accentColor: '', stiltHeight: 1.35, footprintWidth: 3.8, hasCauldronAndTotem: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Marsh Shack', values: { colorway: 'moss_cypress', accentColor: '', stiltHeight: 0.95, footprintWidth: 3.4, hasCauldronAndTotem: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'High Bayou Sanctum', values: { colorway: 'indigo_voodoo', accentColor: '', stiltHeight: 1.85, footprintWidth: 4.4, hasCauldronAndTotem: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Spirit Night', values: { colorway: 'indigo_voodoo', accentColor: '#2BFF88', stiltHeight: 1.5, footprintWidth: 4.05, hasCauldronAndTotem: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ember Stilt Lodge', values: { colorway: 'ember_bayou', accentColor: '#FF9E2C', stiltHeight: 1.65, footprintWidth: 4.15, hasCauldronAndTotem: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bayou_airboat_skiff', 'swamp_cauldron_altar', 'cypress_lantern_pier', 'voodoo_totem_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_cypress', 'indigo_voodoo', 'ember_bayou'], 'moss_cypress');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stiltHeight = clamp(options.stiltHeight, 0.95, 1.85, 1.35);
    const footprintWidth = clamp(options.footprintWidth, 3.4, 4.4, 3.8);
    const hasCauldronAndTotem = options.hasCauldronAndTotem !== undefined ? Boolean(options.hasCauldronAndTotem) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stiltHeight, footprintWidth, hasCauldronAndTotem, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moss_cypress: {
            wall: '#8B6544', timber: '#573B25', roof: '#46583E', moss: '#4E7E42',
            mud: '#4C4337', water: '#2A5B52', bone: '#EAE0CC', cloth: '#9E3C4E',
            glow: '#FFAE38', brew: '#38F28A'
        },
        indigo_voodoo: {
            wall: '#6E5A68', timber: '#3D2E3B', roof: '#34415E', moss: '#3B6E5C',
            mud: '#3F3A42', water: '#244A59', bone: '#EDE4D5', cloth: '#7A3E9D',
            glow: '#4BF2A1', brew: '#B954FF'
        },
        ember_bayou: {
            wall: '#94623F', timber: '#52301C', roof: '#5C3A31', moss: '#5D7A3C',
            mud: '#504032', water: '#325448', bone: '#EFE3CE', cloth: '#C44736',
            glow: '#FF9E2C', brew: '#FF6A38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moss_cypress;
    const glowHex = resolveHex(accentColor, pal.glow);
    const brewHex = resolveHex(accentColor, pal.brew);

    const deckW = (footprintWidth + 0.55) * S;
    const deckD = 4.25 * S;
    const wallW = (footprintWidth - 0.55) * S;
    const wallD = 2.65 * S;
    const wallH = 2.15 * S;
    const plinthH = 0.28 * S;
    const deckY = plinthH + stiltHeight * S;
    const deckThick = 0.16 * S;
    const wallBaseY = deckY + deckThick * 0.5 - 0.02 * S;
    const cabinCenterZ = -0.58 * S;
    const roofBaseY = wallBaseY + wallH - 0.06 * S;
    const pitchH = 1.92 * S;
    const roofW = (footprintWidth + 0.78) * S;
    const roofD = 4.45 * S;

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.55) * S,
        plinthH,
        plinthD: 5.55 * S,
        stiltH: stiltHeight * S,
        deckW,
        deckD,
        deckThick,
        deckY,
        wallW,
        wallH,
        wallD,
        wallBaseY,
        wallTaper: 0.92,
        cabinCenterZ,
        porchFrontZ: deckD * 0.5,
        roofW,
        roofD,
        pitchH,
        roofThick: 0.17 * S,
        roofSag: Math.max(0.14 * S, (roleProfile.roofSag || 0.14) * S),
        roofBaseY,
        roofCenterZ: cabinCenterZ + 0.36 * S,
        rStilt: 0.125 * S,
        rCauldron: 0.34 * S,
        rChimney: 0.13 * S,
        rLantern: 0.11 * S,
        hasCauldronAndTotem: hasCauldronAndTotem ? 1 : 0
    });

    const matWall = makeMat('mat_bayou_wall', 'wood_natural', { color: pal.wall, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matTimber = makeMat('mat_bayou_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'bark', weathering: 'subtle' });
    const matRoof = makeMat('mat_bayou_roof', 'primary_surface', { color: pal.roof, roughness: 0.82, metalness: 0.02, microKind: 'roof_tiles', weathering: 'subtle' });
    const matMoss = makeMat('mat_bayou_moss', 'primary_surface', { color: pal.moss, roughness: 0.88, metalness: 0.01 });
    const matMud = makeMat('mat_bayou_mud', 'stone_mineral', { color: pal.mud, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matWater = makeMat('mat_bayou_water', 'glass_clear', { color: pal.water, roughness: 0.14, metalness: 0.14, clearcoat: 0.7, clearcoatRoughness: 0.12 });
    const matBone = makeMat('mat_bayou_bone', 'secondary_trim', { color: pal.bone, roughness: 0.80, metalness: 0.02, microKind: 'horn_bone' });
    const matCloth = makeMat('mat_bayou_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_bayou_iron', 'metal_hardware', { color: '#343A42', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_bayou_brass', 'metal_hardware', { color: '#C99846', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_bayou_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBrew = makeMat('mat_bayou_brew', 'emissive_core', {
        color: brewHex, roughness: 0.12, metalness: 0.06,
        emissive: brewHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: brewHex, dayEmissiveIntensity: 0.42,
        nightEmissive: brewHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_cypress;
        const gHex = rHex(applied.accentColor, p.glow);
        const bHex = rHex(applied.accentColor, p.brew);
        if (matByName.mat_bayou_wall) matByName.mat_bayou_wall.color.set(p.wall);
        if (matByName.mat_bayou_timber) matByName.mat_bayou_timber.color.set(p.timber);
        if (matByName.mat_bayou_roof) matByName.mat_bayou_roof.color.set(p.roof);
        if (matByName.mat_bayou_moss) matByName.mat_bayou_moss.color.set(p.moss);
        if (matByName.mat_bayou_mud) matByName.mat_bayou_mud.color.set(p.mud);
        if (matByName.mat_bayou_water) matByName.mat_bayou_water.color.set(p.water);
        if (matByName.mat_bayou_cloth) matByName.mat_bayou_cloth.color.set(p.cloth);
        if (matByName.mat_bayou_glow) {
            matByName.mat_bayou_glow.color.set(gHex);
            setDayEmissive(matByName.mat_bayou_glow, gHex, 0.28);
            setNightEmissive(matByName.mat_bayou_glow, gHex, 1.55);
        }
        if (matByName.mat_bayou_brew) {
            matByName.mat_bayou_brew.color.set(bHex);
            setDayEmissive(matByName.mat_bayou_brew, bHex, 0.42);
            setNightEmissive(matByName.mat_bayou_brew, bHex, 1.45);
        }
    });

    // 1. Swamp Diorama Plinth, Murky Water & Marsh Foliage
    const plinthNodes = [];
    const mudPlinth = markNamedPart(makeMesh('bayou_mud_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.35), matMud));
    mudPlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(mudPlinth);
    plinthNodes.push(mudPlinth);

    const waterSlab = markNamedPart(makeMesh('bayou_water_surface', makeRoundedBox(L.plinthW - 0.46 * S, 0.06 * S, L.plinthD - 0.46 * S, 0.03 * S, 2, 2.4), matWater, false));
    waterSlab.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(waterSlab);

    const bankSpecs = [
        ['mud_bank_bl', -L.plinthW * 0.34, -L.plinthD * 0.32, 0.58 * S, 1.45, 0.45, 1.35],
        ['mud_bank_br', L.plinthW * 0.33, -L.plinthD * 0.30, 0.54 * S, 1.35, 0.42, 1.25],
        ['mud_bank_fl', -L.plinthW * 0.35, L.plinthD * 0.28, 0.52 * S, 1.30, 0.38, 1.20]
    ];
    for (const [bName, bx, bz, bRad, sx, sy, sz] of bankSpecs) {
        const bank = makeMesh(bName, makeSmoothBlob(bRad, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz, seed: bx * 13 }), matMud);
        bank.position.set(bx, L.plinthH + 0.06 * S, bz);
        animGroup.add(bank);
    }

    const lilyGeo = makeLatheProfile([[0, 0], [0.22 * S, 0.008 * S], [0.24 * S, 0.022 * S], [0.16 * S, 0.028 * S], [0, 0.018 * S]], 12);
    for (const [li, lx, lz, lScale] of [
        [1, -0.85 * S, L.plinthD * 0.34, 1.05],
        [2, -0.32 * S, L.plinthD * 0.39, 0.78],
        [3, L.plinthW * 0.34, 0.45 * S, 0.92],
        [4, -L.plinthW * 0.32, -0.35 * S, 0.85]
    ]) {
        const pad = makeMesh(`bayou_lily_pad_${li}`, lilyGeo, matMoss, false);
        pad.position.set(lx, L.plinthH + 0.036 * S, lz);
        pad.scale.set(lScale, 1, lScale * 0.92);
        pad.rotation.y = rand() * Math.PI * 2;
        animGroup.add(pad);
    }
    lilyGeo.dispose();

    const reedHeadGeo = makeLatheProfile([[0, 0], [0.038 * S, 0.02 * S], [0.042 * S, 0.14 * S], [0.034 * S, 0.22 * S], [0, 0.24 * S]], 8);
    const reedClusters = [
        [-L.plinthW * 0.36, L.plinthD * 0.31],
        [L.plinthW * 0.37, -L.plinthD * 0.26],
        [-L.plinthW * 0.37, -L.plinthD * 0.29]
    ];
    for (let ci = 0; ci < reedClusters.length; ci++) {
        const [cx, cz] = reedClusters[ci];
        for (let ri = 0; ri < 3; ri++) {
            const ang = (ri / 3) * Math.PI * 2 + ci * 0.8;
            const ox = cx + Math.cos(ang) * 0.12 * S;
            const oz = cz + Math.sin(ang) * 0.12 * S;
            const hReed = (0.68 + ri * 0.14) * S;
            const leanX = Math.cos(ang) * 0.08 * S;
            const leanZ = Math.sin(ang) * 0.08 * S;
            const stalk = makeMesh(
                `bayou_reed_stalk_${ci}_${ri}`,
                makeTaperedTube([[ox, L.plinthH - 0.02 * S, oz], [ox + leanX * 0.5, L.plinthH + hReed * 0.55, oz + leanZ * 0.5], [ox + leanX, L.plinthH + hReed, oz + leanZ]], [0.022 * S, 0.016 * S, 0.012 * S], 6, 6),
                matMoss
            );
            animGroup.add(stalk);
            const head = makeMesh(`bayou_reed_head_${ci}_${ri}`, reedHeadGeo, matTimber);
            head.position.set(ox + leanX * 0.88, L.plinthH + hReed - 0.22 * S, oz + leanZ * 0.88);
            animGroup.add(head);
        }
    }
    reedHeadGeo.dispose();

    // Front stair landing dock strictly inside plinth
    const stairX = L.deckW * 0.24;
    const dockZ = L.porchFrontZ + 0.62 * S;
    const dockPad = markNamedPart(makeMesh('bayou_stair_dock', makeRoundedBox(1.16 * S, 0.14 * S, 0.82 * S, 0.03 * S, 2, 2.45), matTimber));
    dockPad.position.set(stairX, L.plinthH + 0.08 * S, dockZ);
    animGroup.add(dockPad);

    // 2. Cypress Timber Stilts & Diagonal X-Bracing
    const stiltTotalH = L.stiltH + 0.22 * S;
    const stiltGeo = makeLatheProfile([
        [0, 0],
        [L.rStilt * 1.48, 0.02 * S],
        [L.rStilt * 1.24, 0.22 * S],
        [L.rStilt * 1.02, stiltTotalH * 0.5],
        [L.rStilt * 0.94, stiltTotalH],
        [0, stiltTotalH]
    ], 10);

    const stiltXs = [-L.deckW * 0.43, 0, L.deckW * 0.43];
    const stiltZs = [-L.deckD * 0.42, 0.15 * S, L.deckD * 0.42];
    const stiltCoords = [];
    for (let ix = 0; ix < stiltXs.length; ix++) {
        for (let iz = 0; iz < stiltZs.length; iz++) {
            if (ix === 1 && iz === 2) continue;
            const sx = stiltXs[ix];
            const sz = stiltZs[iz];
            const stilt = makeMesh(`bayou_stilt_${ix}_${iz}`, stiltGeo, matTimber);
            stilt.position.set(sx, L.plinthH - 0.12 * S, sz);
            stilt.rotation.set((rand() - 0.5) * 0.045, rand() * Math.PI, (rand() - 0.5) * 0.045);
            animGroup.add(stilt);
            stiltCoords.push([sx, sz]);
            plinthNodes.push(stilt);
        }
    }
    stiltGeo.dispose();

    const braceLowY = L.plinthH + L.stiltH * 0.18;
    const braceHighY = L.deckY - 0.14 * S;
    const xBracePairs = [
        [[-L.deckW * 0.43, braceLowY, L.deckD * 0.42], [-L.deckW * 0.43, braceHighY, 0.15 * S]],
        [[-L.deckW * 0.43, braceHighY, L.deckD * 0.42], [-L.deckW * 0.43, braceLowY, 0.15 * S]],
        [[L.deckW * 0.43, braceLowY, L.deckD * 0.42], [L.deckW * 0.43, braceHighY, 0.15 * S]],
        [[L.deckW * 0.43, braceLowY, -L.deckD * 0.42], [L.deckW * 0.43, braceHighY, 0.15 * S]],
        [[-L.deckW * 0.43, braceLowY, -L.deckD * 0.42], [0, braceHighY, -L.deckD * 0.42]],
        [[L.deckW * 0.43, braceLowY, -L.deckD * 0.42], [0, braceHighY, -L.deckD * 0.42]],
        [[-L.deckW * 0.43, braceHighY, L.deckD * 0.42], [0, braceLowY, 0.15 * S]]
    ];
    for (let bi = 0; bi < xBracePairs.length; bi++) {
        makeStrutBetween(`stilt_xbrace_${bi}`, xBracePairs[bi][0], xBracePairs[bi][1], 0.048 * S, matTimber, { parent: animGroup, embed: 0.05 * S });
    }

    // Tethered swamp barrel under the deck for rich lower silhouette
    const barrelGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.28 * S, 0.28 * S], [0.26 * S, 0.54 * S], [0.21 * S, 0.60 * S], [0, 0.60 * S]
    ], 12);
    const underBarrel = makeMesh('under_deck_barrel', barrelGeo, matWall);
    underBarrel.position.set(-L.deckW * 0.24, L.plinthH + 0.02 * S, 0.35 * S);
    underBarrel.rotation.z = 0.06;
    animGroup.add(underBarrel);
    barrelGeo.dispose();

    // 3. Elevated Plank Deck, Stringers, Porch Railings & Stairs
    const cabinNodes = [];
    for (const sgn of [-1, 1]) {
        const beamZ = makeMesh(`deck_stringer_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.18 * S, 0.20 * S, L.deckD - 0.12 * S, 0.03 * S, 1, 2.5), matTimber);
        beamZ.position.set(sgn * (L.deckW * 0.43), L.deckY - 0.14 * S, 0);
        animGroup.add(beamZ);
    }
    const deckMain = markNamedPart(makeMesh('bayou_plank_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.deckD, 0.035 * S, 2, 2.45)), matTimber));
    deckMain.position.set(0, L.deckY, 0);
    animGroup.add(deckMain);
    cabinNodes.push(deckMain);

    // Chunky staggered porch planks proud of deck top
    const plankCount = 5;
    const plankSpanZ = (L.deckD * 0.5) - (L.cabinCenterZ + L.wallD * 0.5);
    const plankGeo = makeRoundedBox(L.deckW - 0.16 * S, 0.04 * S, 0.22 * S, 0.012 * S, 1, 2.5);
    for (let pi = 0; pi < plankCount; pi++) {
        const pz = (L.cabinCenterZ + L.wallD * 0.5) + 0.14 * S + (pi / Math.max(1, plankCount - 1)) * (plankSpanZ - 0.26 * S);
        const plank = makeMesh(`porch_plank_${pi}`, plankGeo, matWall);
        plank.position.set((rand() - 0.5) * 0.05 * S, L.deckY + L.deckThick * 0.5 + 0.014 * S, pz);
        plank.rotation.y = (rand() - 0.5) * 0.025;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    // Porch Railings (Left-front & Side porch sections with vertical balusters)
    const railH = 0.72 * S;
    const railTopY = L.deckY + L.deckThick * 0.5 + railH;
    const railLowY = L.deckY + L.deckThick * 0.5 + railH * 0.42;
    const porchZ = L.porchFrontZ - 0.12 * S;
    const railStopX = stairX - 0.52 * S;

    const railPostGeo = makeRoundedBox(0.11 * S, railH + 0.08 * S, 0.11 * S, 0.02 * S, 1, 2.5);
    const frontPostXs = [-L.deckW * 0.45, -L.deckW * 0.14, railStopX];
    for (let fi = 0; fi < frontPostXs.length; fi++) {
        const post = makeMesh(`porch_rail_post_f_${fi}`, railPostGeo, matTimber);
        post.position.set(frontPostXs[fi], L.deckY + L.deckThick * 0.5 + railH * 0.5, porchZ);
        animGroup.add(post);
    }
    makeStrutBetween('porch_rail_top_f', [-L.deckW * 0.45, railTopY - 0.04 * S, porchZ], [railStopX, railTopY - 0.04 * S, porchZ], 0.042 * S, matWall, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('porch_rail_mid_f', [-L.deckW * 0.45, railLowY, porchZ], [railStopX, railLowY, porchZ], 0.032 * S, matTimber, { parent: animGroup, embed: 0.03 * S });

    // Left porch side rail bridging corner post to cabin wall
    const leftRailX = -L.deckW * 0.45;
    const cabinFrontZ = L.cabinCenterZ + L.wallD * 0.5;
    makeStrutBetween('porch_rail_top_l', [leftRailX, railTopY - 0.04 * S, porchZ], [leftRailX, railTopY - 0.04 * S, cabinFrontZ], 0.042 * S, matWall, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('porch_rail_mid_l', [leftRailX, railLowY, porchZ], [leftRailX, railLowY, cabinFrontZ], 0.032 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    const midSideBaluster = makeMesh('porch_baluster_l', railPostGeo, matTimber);
    midSideBaluster.position.set(leftRailX, L.deckY + L.deckThick * 0.5 + railH * 0.5, (porchZ + cabinFrontZ) * 0.5);
    animGroup.add(midSideBaluster);
    railPostGeo.dispose();

    // Access Staircase (Front-Right Porch -> Dock Pad)
    const stairW = 0.88 * S;
    const stairStartZ = L.porchFrontZ - 0.04 * S;
    const stairEndZ = dockZ - 0.12 * S;
    const stairTopY = L.deckY + 0.02 * S;
    const stairBotY = L.plinthH + 0.14 * S;
    for (const sgn of [-1, 1]) {
        const sx = stairX + sgn * (stairW * 0.46);
        makeStrutBetween(`stair_stringer_${sgn > 0 ? 'l' : 'r'}`, [sx, stairTopY, stairStartZ], [sx, stairBotY, stairEndZ], 0.055 * S, matTimber, { parent: animGroup, embed: 0.06 * S });
    }
    const stepCount = Math.max(4, Math.round(L.stiltH / (0.28 * S)));
    const treadGeo = makeRoundedBox(stairW, 0.07 * S, 0.24 * S, 0.018 * S, 1, 2.5);
    for (let si = 0; si < stepCount; si++) {
        const t = (si + 0.5) / stepCount;
        const tread = makeMesh(`bayou_stair_tread_${si}`, treadGeo, matWall);
        tread.position.set(stairX, stairBotY + t * (stairTopY - stairBotY), stairEndZ + t * (stairStartZ - stairEndZ));
        tread.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(tread);
    }
    treadGeo.dispose();

    // 4. Tapered Shanty Cabin Walls, Recessed Door, Windows & Rear Herb Rack
    const wallMesh = markNamedPart(makeMesh('bayou_cabin_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matWall));
    wallMesh.position.set(0, L.wallBaseY + L.wallH * 0.5, L.cabinCenterZ);
    animGroup.add(wallMesh);
    cabinNodes.push(wallMesh);

    const wainscot = makeMesh('bayou_cabin_wainscot', makeRoundedBox(L.wallW + 0.08 * S, 0.54 * S, L.wallD + 0.08 * S, 0.04 * S, 2, 2.5), matTimber);
    wainscot.position.set(0, L.wallBaseY + 0.27 * S, L.cabinCenterZ);
    animGroup.add(wainscot);

    const cornerLogGeo = makeLatheProfile([[0, 0], [0.11 * S, 0.02 * S], [0.10 * S, L.wallH + 0.06 * S], [0, L.wallH + 0.06 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const log = makeMesh(`cabin_corner_log_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerLogGeo, matTimber);
            log.position.set(sx * (L.wallW * 0.47), L.wallBaseY, L.cabinCenterZ + sz * (L.wallD * 0.47));
            animGroup.add(log);
        }
    }
    cornerLogGeo.dispose();

    // Front Porch Support Posts (from Deck to Roof Eave)
    const porchPostH = L.roofBaseY - (L.deckY + L.deckThick * 0.5) + 0.20 * S;
    const porchPostGeo = makeLatheProfile([[0, 0], [0.11 * S, 0.04 * S], [0.085 * S, porchPostH * 0.55], [0.095 * S, porchPostH], [0, porchPostH]], 8);
    for (const [pname, px] of [['porch_pillar_l', -L.deckW * 0.42], ['porch_pillar_r', L.deckW * 0.42]]) {
        const pp = makeMesh(pname, porchPostGeo, matTimber);
        pp.position.set(px, L.deckY + L.deckThick * 0.5 - 0.02 * S, L.porchFrontZ - 0.24 * S);
        pp.rotation.z = (px < 0 ? 0.035 : -0.035);
        animGroup.add(pp);
    }
    porchPostGeo.dispose();

    // Recessed Front Door (+Z, asymmetric right-of-center near stairs)
    const doorX = 0.28 * S;
    const doorH = 1.56 * S;
    const doorZWall = L.cabinCenterZ + L.wallD * 0.5;
    const doorFrame = markNamedPart(makeMesh('bayou_front_door', makeRecessedPanel(0.96 * S, doorH, 0.24 * S, 0.10 * S, 0.16 * S, 0.02 * S), matTimber));
    doorFrame.position.set(doorX, L.wallBaseY + doorH * 0.5, doorZWall + 0.05 * S);
    animGroup.add(doorFrame);

    const doorKnocker = makeMesh('door_brass_knocker', makeLatheProfile([[0, 0], [0.065 * S, 0.02 * S], [0.05 * S, 0.045 * S], [0, 0.05 * S]], 10), matBrass);
    doorKnocker.rotation.x = Math.PI * 0.5;
    doorKnocker.position.set(doorX - 0.22 * S, L.wallBaseY + doorH * 0.52, doorZWall + 0.07 * S);
    animGroup.add(doorKnocker);

    // 512px Lintel Apothecary Plaque above front door
    const lintelMat = makeCanvasDecal('mat_bayou_lintel_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.timber, primaryColor: pal.bone, accentColor: glowHex });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0.25 * Math.PI, 1.75 * Math.PI);
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('bayou_lintel_plaque', doorFrame, lintelMat, [0.42 * S, 0.42 * S], { face: '+z', offsetUV: [0, 0.58 * S], surfaceOffset: 0.012 * S, parent: animGroup });

    // Glowing Shanty Windows (Front-left, Back, Left, Right)
    const winY = L.wallBaseY + 1.24 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - L.wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const winFrameGeo = makeRecessedPanel(0.72 * S, 0.76 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winPaneGeo = makeRoundedBox(0.54 * S, 0.58 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winSillGeo = makeRoundedBox(0.84 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winPlacements = [
        [1, -0.78 * S, L.cabinCenterZ + L.wallD * 0.5 * taperAtWin + 0.025 * S, 0, -slopeZ],
        [2, 0.18 * S, L.cabinCenterZ - L.wallD * 0.5 * taperAtWin - 0.025 * S, Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * taperAtWin + 0.025 * S, L.cabinCenterZ, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.025 * S), L.cabinCenterZ, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winPlacements) {
        const wf = makeMesh(`bayou_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`bayou_win_glass_${wi}`, winPaneGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.025 * S, winY, wz + Math.cos(ry) * 0.025 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`bayou_win_sill_${wi}`, winSillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.39 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winPaneGeo.dispose();
    winSillGeo.dispose();

    // Rear Herb-Drying Shelf & Potion Bottles (Back-3/4 Polish)
    const rearWallZ = L.cabinCenterZ - L.wallD * 0.5 - 0.02 * S;
    const rearShelf = makeMesh('rear_herb_shelf', makeRoundedBox(1.18 * S, 0.08 * S, 0.34 * S, 0.02 * S, 1, 2.5), matTimber);
    rearShelf.position.set(-0.55 * S, L.wallBaseY + 0.92 * S, rearWallZ - 0.14 * S);
    animGroup.add(rearShelf);
    for (const dx of [-0.42 * S, 0.42 * S]) {
        makeStrutBetween(`rear_shelf_brace_${dx > 0 ? 'l' : 'r'}`, [-0.55 * S + dx, L.wallBaseY + 0.62 * S, rearWallZ + 0.02 * S], [-0.55 * S + dx, L.wallBaseY + 0.90 * S, rearWallZ - 0.24 * S], 0.028 * S, matTimber, { parent: animGroup, embed: 0.025 * S });
    }
    const bottleGeo = makeLatheProfile([[0, 0], [0.075 * S, 0.01 * S], [0.085 * S, 0.11 * S], [0.032 * S, 0.19 * S], [0.042 * S, 0.24 * S], [0, 0.25 * S]], 10);
    for (let bi = 0; bi < 3; bi++) {
        const bot = makeMesh(`rear_potion_bottle_${bi}`, bottleGeo, bi === 1 ? matBrew : matCloth);
        bot.position.set(-0.82 * S + bi * 0.26 * S, L.wallBaseY + 0.96 * S, rearWallZ - 0.15 * S);
        animGroup.add(bot);
    }
    bottleGeo.dispose();

    // 5. Steep Flared Bayou Roof, Gable Infill, Horned Ridge & Spanish Moss
    const roofNodes = [];
    const roofMesh = markNamedPart(makeMesh('bayou_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, L.roofBaseY, L.roofCenterZ);
    animGroup.add(roofMesh);
    roofNodes.push(roofMesh);

    const ridgeBeam = makeMesh('bayou_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.22 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.06 * S, L.roofCenterZ);
    animGroup.add(ridgeBeam);
    roofNodes.push(ridgeBeam);

    // Bone-horn ridge finials at both gable peaks
    for (const sgn of [-1, 1]) {
        const fx = sgn * (L.roofW * 0.5 + 0.04 * S);
        const fy = L.roofBaseY + L.pitchH + 0.08 * S;
        const horn = makeMesh(
            `ridge_horn_finial_${sgn > 0 ? 'l' : 'r'}`,
            makeTaperedTube([
                [fx - sgn * 0.08 * S, fy, L.roofCenterZ],
                [fx + sgn * 0.22 * S, fy + 0.16 * S, L.roofCenterZ],
                [fx + sgn * 0.34 * S, fy + 0.42 * S, L.roofCenterZ]
            ], [0.065 * S, 0.048 * S, 0.014 * S], 8, 8),
            matBone
        );
        animGroup.add(horn);
    }

    // Matching Gable Walls (axis: 'x', evalFlaredRoofY with 'x' + 0.04*S embed)
    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.03 * S]];
    for (let k = 0; k <= 8; k++) {
        const gzLocal = -gHalfD + (k / 8) * gHalfD * 2;
        const gzRoof = (L.cabinCenterZ + gzLocal) - L.roofCenterZ;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gzRoof, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.04 * S;
        gablePts.push([gzLocal, gy]);
    }
    gablePts.push([gHalfD, -0.03 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gMesh = makeMesh(`bayou_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWall);
        gMesh.position.set(sgn * (L.wallW * 0.43), L.roofBaseY, L.cabinCenterZ);
        animGroup.add(gMesh);
    }
    gableGeo.dispose();

    // Draped Spanish Moss Puffs along roof eaves & porch brow
    const mossSpecs = [
        ['roof_moss_fl', -L.roofW * 0.34, L.roofBaseY + 0.18 * S, L.roofCenterZ + L.roofD * 0.46, 0.30 * S, 1.35, 0.85, 0.95],
        ['roof_moss_fr', L.roofW * 0.28, L.roofBaseY + 0.22 * S, L.roofCenterZ + L.roofD * 0.45, 0.26 * S, 1.20, 0.78, 0.90],
        ['roof_moss_top', -0.45 * S, L.roofBaseY + L.pitchH + 0.10 * S, L.roofCenterZ + 0.18 * S, 0.28 * S, 1.45, 0.65, 1.05],
        ['roof_moss_back', L.roofW * 0.24, L.roofBaseY + 0.26 * S, L.roofCenterZ - L.roofD * 0.44, 0.32 * S, 1.30, 0.80, 0.95]
    ];
    for (const [mName, mx, my, mz, mRad, sx, sy, sz] of mossSpecs) {
        const puff = makeMesh(mName, makeSmoothBlob(mRad, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: sx, scaleY: sy, scaleZ: sz, seed: mx * 7 }), matMoss);
        puff.position.set(mx, my, mz);
        animGroup.add(puff);
    }

    // Hanging Porch Lantern (Front-Right Eave)
    const lanX = L.deckW * 0.34;
    const lanZ = L.porchFrontZ - 0.18 * S;
    const lanTopY = L.roofBaseY + 0.08 * S;
    const lanCenterY = lanTopY - 0.46 * S;
    makeStrutBetween('porch_lantern_chain', [lanX, lanTopY, lanZ], [lanX, lanCenterY + 0.14 * S, lanZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lanCap = makeMesh('porch_lantern_cap', makeLatheProfile([[0, 0], [L.rLantern * 1.25, 0.02 * S], [L.rLantern * 0.65, 0.10 * S], [0, 0.13 * S]], 8), matIron);
    lanCap.position.set(lanX, lanCenterY + 0.10 * S, lanZ);
    const lanCore = markNamedPart(makeMesh('porch_lantern_core', makeLatheProfile([[0, 0], [L.rLantern * 0.92, 0.03 * S], [L.rLantern, 0.12 * S], [L.rLantern * 0.85, 0.22 * S], [0, 0.24 * S]], 10), matGlow, false));
    lanCore.position.set(lanX, lanCenterY - 0.12 * S, lanZ);
    const lanBase = makeMesh('porch_lantern_base', makeLatheProfile([[0, 0], [L.rLantern * 0.95, 0.02 * S], [L.rLantern * 1.05, 0.06 * S], [0, 0.07 * S]], 8), matIron);
    lanBase.position.set(lanX, lanCenterY - 0.17 * S, lanZ);
    animGroup.add(lanCap, lanCore, lanBase);

    // 6. Hero Asymmetric Witch-Doctor Extensions (hasCauldronAndTotem)
    let chimneyTopPos = null;
    if (hasCauldronAndTotem) {
        // Bubbling Witch-Doctor Cauldron on Front-Left Porch
        const caulX = -L.deckW * 0.28;
        const caulZ = L.porchFrontZ - 0.56 * S;
        const caulBaseY = L.deckY + L.deckThick * 0.5 + 0.02 * S;
        const caulBody = markNamedPart(makeMesh('witch_cauldron_body', makeLatheProfile([
            [0, 0.04 * S], [L.rCauldron * 0.68, 0.06 * S], [L.rCauldron, 0.24 * S],
            [L.rCauldron * 0.94, 0.44 * S], [L.rCauldron * 0.78, 0.54 * S],
            [L.rCauldron * 0.88, 0.59 * S], [L.rCauldron * 0.72, 0.59 * S], [0, 0.50 * S]
        ], 14), matIron));
        caulBody.position.set(caulX, caulBaseY + 0.08 * S, caulZ);
        animGroup.add(caulBody);

        const caulBrew = makeMesh('witch_cauldron_brew', makeLatheProfile([[0, 0], [L.rCauldron * 0.74, 0.01 * S], [L.rCauldron * 0.66, 0.05 * S], [0, 0.07 * S]], 12), matBrew, false);
        caulBrew.position.set(caulX, caulBaseY + 0.58 * S, caulZ);
        animGroup.add(caulBrew);

        for (let ti = 0; ti < 3; ti++) {
            const ang = (ti / 3) * Math.PI * 2 + 0.4;
            makeStrutBetween(`cauldron_leg_${ti}`, [caulX + Math.cos(ang) * L.rCauldron * 0.72, caulBaseY - 0.02 * S, caulZ + Math.sin(ang) * L.rCauldron * 0.72], [caulX + Math.cos(ang) * L.rCauldron * 0.52, caulBaseY + 0.20 * S, caulZ + Math.sin(ang) * L.rCauldron * 0.52], 0.026 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }
        makeStrutBetween('cauldron_stir_ladle', [caulX - 0.05 * S, caulBaseY + 0.44 * S, caulZ], [caulX + 0.24 * S, caulBaseY + 0.92 * S, caulZ - 0.08 * S], 0.022 * S, matTimber, { parent: animGroup, embed: 0.02 * S });

        // Crooked Iron Stovepipe Chimney (Left-Rear Roof)
        const chimX = -L.wallW * 0.30;
        const chimZ = L.cabinCenterZ - L.wallD * 0.20;
        const chimY0 = L.roofBaseY + L.pitchH * 0.42;
        const chimY1 = L.roofBaseY + L.pitchH + 0.72 * S;
        const chimneyPipe = markNamedPart(makeMesh(
            'bayou_stovepipe_chimney',
            makeTaperedTube([
                [chimX, chimY0 - 0.18 * S, chimZ],
                [chimX - 0.06 * S, chimY0 + 0.55 * S, chimZ],
                [chimX + 0.04 * S, chimY1, chimZ - 0.03 * S]
            ], [L.rChimney * 1.15, L.rChimney, L.rChimney * 1.18], 8, 10),
            matIron
        ));
        const chimCap = makeMesh('bayou_chimney_cap', makeLatheProfile([[0, 0], [L.rChimney * 1.75, 0.02 * S], [L.rChimney * 0.6, 0.14 * S], [0, 0.18 * S]], 10), matIron);
        chimCap.position.set(chimX + 0.04 * S, chimY1 + 0.12 * S, chimZ - 0.03 * S);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`chim_cap_strut_${sgn > 0 ? 'l' : 'r'}`, [chimX + 0.04 * S + sgn * L.rChimney * 0.9, chimY1 - 0.04 * S, chimZ - 0.03 * S], [chimX + 0.04 * S + sgn * L.rChimney * 0.9, chimY1 + 0.14 * S, chimZ - 0.03 * S], 0.015 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }
        animGroup.add(chimneyPipe, chimCap);
        chimneyTopPos = [chimX + 0.04 * S, chimY1 + 0.28 * S, chimZ - 0.03 * S];

        // Carved Bayou Totem Pole (Front-Right Plinth, clamped strictly inside mud plinth)
        const totX = L.plinthW * 0.36;
        const totZ = L.plinthD * 0.32;
        const totH = 1.68 * S;
        const totemPole = markNamedPart(makeMesh('bayou_totem_pole', makeLatheProfile([
            [0, 0], [0.22 * S, 0.02 * S], [0.18 * S, 0.35 * S], [0.20 * S, 0.72 * S],
            [0.16 * S, 1.05 * S], [0.21 * S, 1.38 * S], [0.14 * S, totH], [0, totH]
        ], 10), matTimber));
        totemPole.position.set(totX, L.plinthH - 0.04 * S, totZ);
        animGroup.add(totemPole);

        const totemMask = makeMesh('bayou_totem_mask', makeRoundedBox(0.38 * S, 0.46 * S, 0.14 * S, 0.03 * S, 2, 2.4), matBone);
        totemMask.position.set(totX, L.plinthH + 1.18 * S, totZ + 0.14 * S);
        totemMask.rotation.y = -0.35;
        animGroup.add(totemMask);

        const eyeGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.04 });
        for (const sgn of [-1, 1]) {
            const tEye = makeMesh(`totem_glow_eye_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matBrew, false);
            tEye.position.set(totX + sgn * 0.085 * S * Math.cos(-0.35) + 0.19 * S * Math.sin(-0.35), L.plinthH + 1.24 * S, totZ + 0.19 * S * Math.cos(-0.35) - sgn * 0.085 * S * Math.sin(-0.35));
            animGroup.add(tEye);
        }
        eyeGeo.dispose();

        // Hanging Voodoo Apothecary Signboard (Front-Left Porch Post Bracket)
        const signX = -L.deckW * 0.42;
        const signZ = L.porchFrontZ + 0.20 * S;
        const bracketY = L.roofBaseY - 0.18 * S;
        makeStrutBetween('sign_iron_bracket', [signX, bracketY, L.porchFrontZ - 0.24 * S], [signX, bracketY, signZ + 0.36 * S], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('bayou_sign_board', makeRoundedBox(0.10 * S, 0.42 * S, 0.58 * S, 0.02 * S, 2, 2.45), matWall));
        signBoard.position.set(signX, bracketY - 0.38 * S, signZ + 0.08 * S);
        animGroup.add(signBoard);
        for (const dz of [-0.16 * S, 0.16 * S]) {
            makeStrutBetween(`bayou_sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, bracketY, signZ + 0.08 * S + dz], [signX, bracketY - 0.18 * S, signZ + 0.08 * S + dz], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }
        const signDecalMat = makeCanvasDecal('mat_bayou_sign_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.timber;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.bone;
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(20, 20, w - 40, h - 40);
            ctx2d.fillStyle = brewHex;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.46, w * 0.18, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = pal.bone;
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAYOU BREW', w * 0.5, h * 0.82, w - 64);
        }, { width: 512, height: 384, roughness: 0.46, metalness: 0.08 });
        mountSurfaceDecal('bayou_sign_face_l', signBoard, signDecalMat, [0.50 * S, 0.34 * S], { face: '-x', surfaceOffset: 0.008 * S, parent: animGroup });
        mountSurfaceDecal('bayou_sign_face_r', signBoard, signDecalMat, [0.50 * S, 0.34 * S], { face: '+x', surfaceOffset: 0.008 * S, parent: animGroup });
    }

    // 7. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [doorX, L.deckY + L.deckThick * 0.5, L.porchFrontZ - 0.32 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.20 * S, L.roofCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-0.78 * S, L.wallBaseY + 0.58 * S, doorZWall + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    if (chimneyTopPos) {
        addSocket('vfx_exhaust', animGroup, chimneyTopPos, [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    }

    addAutoCollider(plinthNodes, { name: 'col_bayou_plinth_stilts', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(cabinNodes, { name: 'col_bayou_cabin', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofNodes, { name: 'col_bayou_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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