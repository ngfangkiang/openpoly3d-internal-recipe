// Asset: floating_citadel_archipelago | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | 3-Tier Layered Floating Citadel Sky-Archipelago

export const meta = {
    id: 'floating_citadel_archipelago',
    name: 'Layered Floating Citadel Sky-Archipelago',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 9.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'sky_harbor'],
    sceneTags: ['landmark', 'citadel', 'floating_island', 'archipelago', 'steampunk', 'tower', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_brass', options: ['ivory_brass', 'slate_aether', 'sandstone_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 },
        tierSegments: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ivory Brass Sky-Citadel',
            values: { colorway: 'ivory_brass', accentColor: '', spireRatio: 1.0, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Copper Outpost',
            values: { colorway: 'sandstone_copper', accentColor: '', spireRatio: 0.88, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Imperial Archipelago',
            values: { colorway: 'ivory_brass', accentColor: '#FF9E2C', spireRatio: 1.12, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Nocturne Aether Beacon',
            values: { colorway: 'slate_aether', accentColor: '#00E5FF', spireRatio: 1.04, tierSegments: 3, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Obsidian Twin-Islet Spire',
            values: { colorway: 'slate_aether', accentColor: '#FF3B6B', spireRatio: 1.08, tierSegments: 2, hasFloodlights: true, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: [
        'aether_airship_frigate',
        'sky_harbor_mooring_crane',
        'brass_astrolabe_observatory',
        'floating_garden_islet_bridge'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted, makeFlaredRoof, makeSmoothBlob,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_brass', 'slate_aether', 'sandstone_copper'], 'ivory_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.88, 1.12, 1.0);
    const tierSegments = clampInt(options.tierSegments, 2, 3, 3);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        ivory_brass: {
            stone: '#E8E0D2', rock: '#6A717D', dark: '#424854', brass: '#D4A24C',
            roof: '#2F6FD6', turf: '#56A846', wood: '#8B5E34', glass: '#8FD3F4', glow: '#00E5FF'
        },
        slate_aether: {
            stone: '#485263', rock: '#323844', dark: '#222630', brass: '#B8C4D0',
            roof: '#2E5C7A', turf: '#3B8C5A', wood: '#5A3A22', glass: '#7CE4FF', glow: '#00E5FF'
        },
        sandstone_copper: {
            stone: '#D6B78A', rock: '#7A6352', dark: '#4A3A2E', brass: '#C87A45',
            roof: '#A8423B', turf: '#6E9B47', wood: '#6E4726', glass: '#A7DFEA', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const midKeepH = 6.8 * S * spireRatio;
    const lowerTopY = 7.2 * S;
    const midTopY = lowerTopY + midKeepH;
    const crownDeckY = midTopY + 1.8 * S;
    const crownKeepH = 3.6 * S;
    const crownRoofY = crownDeckY + crownKeepH;
    const spireH = 5.8 * S * spireRatio;
    const capH = 2.4 * S * spireRatio;
    const spireTopY = crownRoofY + spireH + capH;

    const L = strictLayout({
        S,
        spireRatio,
        tierSegments,
        plinthW: 11.4 * S,
        plinthH: 1.5 * S,
        lowerTopY,
        lowerCragTopR: 5.4 * S,
        lowerCragH: 4.8 * S,
        lowerWallW: 7.8 * S,
        lowerWallH: 2.5 * S,
        midKeepW: 5.4 * S,
        midKeepH,
        midTopY,
        crownDeckY,
        crownCragTopR: 3.4 * S,
        crownCragH: 3.0 * S,
        crownKeepW: 4.0 * S,
        crownKeepH,
        crownRoofY,
        spireW: 2.0 * S,
        spireH,
        capH,
        spireTopY,
        rWell: 2.2 * S,
        rBeacon: 0.36 * S,
        rGyroOuter: 2.65 * S,
        rGyroInner: 1.95 * S
    });

    const smoothVal = roleProfile.smoothness || 2.35;
    const matStone = makeMat('mat_citadel_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matRock = makeMat('mat_citadel_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matDark = makeMat('mat_citadel_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.88, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matBrass = makeMat('mat_citadel_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
    });
    const matRoof = makeMat('mat_citadel_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.52, metalness: 0.06, microTexture: true, microKind: 'roof_tiles'
    });
    const matTurf = makeMat('mat_citadel_turf', 'primary_surface', {
        color: pal.turf, roughness: 0.88, metalness: 0.02
    });
    const matWood = makeMat('mat_citadel_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matGlass = makeMat('mat_citadel_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_citadel_aether', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_citadel_stone) matByName.mat_citadel_stone.color.set(p.stone);
        if (matByName.mat_citadel_rock) matByName.mat_citadel_rock.color.set(p.rock);
        if (matByName.mat_citadel_dark) matByName.mat_citadel_dark.color.set(p.dark);
        if (matByName.mat_citadel_brass) matByName.mat_citadel_brass.color.set(p.brass);
        if (matByName.mat_citadel_roof) matByName.mat_citadel_roof.color.set(p.roof);
        if (matByName.mat_citadel_turf) matByName.mat_citadel_turf.color.set(p.turf);
        if (matByName.mat_citadel_wood) matByName.mat_citadel_wood.color.set(p.wood);
        if (matByName.mat_citadel_glass) matByName.mat_citadel_glass.color.set(p.glass);
        if (matByName.mat_citadel_aether) {
            matByName.mat_citadel_aether.color.set(g);
            setDayEmissive(matByName.mat_citadel_aether, g, 0.38);
            setNightEmissive(matByName.mat_citadel_aether, g, 1.60);
        }
    });

    const baseNodes = [];
    const lowerNodes = [];
    const midNodes = [];
    const upperNodes = [];

    // ---- Ground Anchor Plinth & Aether Mooring Basin ----
    const baseStepGeo = makeRoundedBox(L.plinthW + 1.4 * S, 0.48 * S, L.plinthW + 1.4 * S, 0.10 * S, 1, smoothVal);
    const baseStep = makeMesh('citadel_plinth_step', baseStepGeo, matStone);
    baseStep.position.set(0, 0.24 * S, 0);
    animGroup.add(baseStep);
    baseNodes.push(baseStep);
    baseStepGeo.dispose();

    const plinth = markNamedPart(makeMesh('citadel_mooring_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.16 * S, 2, smoothVal, 0.94), matDark));
    plinth.position.set(0, L.plinthH * 0.5 + 0.18 * S, 0);
    animGroup.add(plinth);
    baseNodes.push(plinth);

    const wellRimGeo = makeLatheProfile([
        [0, 0], [L.rWell + 0.55 * S, 0], [L.rWell + 0.45 * S, 0.42 * S],
        [L.rWell - 0.08 * S, 0.42 * S], [L.rWell - 0.12 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);
    const wellRim = markNamedPart(makeMesh('citadel_aether_well_rim', wellRimGeo, matBrass));
    wellRim.position.set(0, L.plinthH + 0.12 * S, 0);
    animGroup.add(wellRim);
    wellRimGeo.dispose();

    const aetherCoreColGeo = makeLatheProfile([
        [0, 0], [0.95 * S, 0], [0.68 * S, L.lowerTopY - L.lowerCragH * 0.45],
        [0.85 * S, L.lowerTopY - L.lowerCragH * 0.2], [0, L.lowerTopY - L.lowerCragH * 0.2]
    ], 10);
    const aetherCoreCol = markNamedPart(makeMesh('citadel_aether_conduit_core', aetherCoreColGeo, matGlow, false));
    aetherCoreCol.position.set(0, L.plinthH + 0.20 * S, 0);
    animGroup.add(aetherCoreCol);
    aetherCoreColGeo.dispose();

    const entryDock = markNamedPart(makeMesh('citadel_front_dock_gate', makeRecessedPanel(3.2 * S, 2.2 * S, 0.85 * S, 0.34 * S, 0.48 * S, 0.06 * S), matStone));
    entryDock.position.set(0, L.plinthH + 0.92 * S, L.plinthW * 0.48);
    animGroup.add(entryDock);
    baseNodes.push(entryDock);

    const bollardGeo = makeRoundedBox(0.56 * S, 1.05 * S, 0.56 * S, 0.08 * S, 1, smoothVal);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bx = sx * (L.plinthW * 0.40);
            const bz = sz * (L.plinthW * 0.40);
            const bol = makeMesh(`citadel_mooring_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matBrass);
            bol.position.set(bx, L.plinthH + 0.60 * S, bz);
            animGroup.add(bol);

            const strut = makeStrutBetween(
                `citadel_mooring_strut_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [bx, L.plinthH + 0.85 * S, bz],
                [sx * 2.8 * S, L.lowerTopY - 1.35 * S, sz * 2.8 * S],
                [0.24 * S, 0.18 * S],
                matBrass,
                { embed: 0.22 * S, radialSeg: 8, parent: animGroup }
            );
            baseNodes.push(strut);
        }
    }
    bollardGeo.dispose();

    // ---- Layer 1: Lower Bastion Floating Island ----
    const lowerCragGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.lowerCragH],
        [1.15 * S, -L.lowerCragH * 0.72],
        [2.95 * S, -L.lowerCragH * 0.42],
        [4.55 * S, -L.lowerCragH * 0.16],
        [L.lowerCragTopR, 0],
        [L.lowerCragTopR - 0.18 * S, 0.28 * S],
        [0, 0.28 * S]
    ], 10)));
    const lowerCrag = markNamedPart(makeMesh('citadel_lower_island_crag', lowerCragGeo, matRock));
    lowerCrag.position.set(0, L.lowerTopY - 0.28 * S, 0);
    animGroup.add(lowerCrag);
    lowerNodes.push(lowerCrag);
    lowerCragGeo.dispose();

    const lowerTurfGeo = makeLatheProfile([
        [0, 0], [L.lowerCragTopR - 0.28 * S, 0], [L.lowerCragTopR - 0.42 * S, 0.34 * S], [0, 0.34 * S]
    ], 10);
    const lowerTurf = markNamedPart(makeMesh('citadel_lower_terrace_turf', lowerTurfGeo, matTurf));
    lowerTurf.position.set(0, L.lowerTopY - 0.04 * S, 0);
    animGroup.add(lowerTurf);
    lowerTurfGeo.dispose();

    const lowerWall = markNamedPart(makeMesh(
        'citadel_lower_bastion_wall',
        bakeConvexEdgeHighlight(makeRoundedBox(L.lowerWallW, L.lowerWallH, L.lowerWallW, 0.16 * S, 2, smoothVal, 0.94)),
        matStone
    ));
    lowerWall.position.set(0, L.lowerTopY + L.lowerWallH * 0.5 + 0.18 * S, 0);
    animGroup.add(lowerWall);
    lowerNodes.push(lowerWall);

    const lowerCornice = makeMesh(
        'citadel_lower_cornice',
        makeRoundedBox(L.lowerWallW + 0.38 * S, 0.32 * S, L.lowerWallW + 0.38 * S, 0.07 * S, 1, smoothVal),
        matBrass
    );
    lowerCornice.position.set(0, L.lowerTopY + L.lowerWallH + 0.26 * S, 0);
    animGroup.add(lowerCornice);

    const bastionPortal = markNamedPart(makeMesh(
        'citadel_bastion_portal',
        makeRecessedPanel(2.4 * S, 1.9 * S, 0.62 * S, 0.28 * S, 0.40 * S, 0.05 * S),
        matDark
    ));
    bastionPortal.position.set(0, L.lowerTopY + 1.25 * S, L.lowerWallW * 0.49 + 0.04 * S);
    animGroup.add(bastionPortal);

    const matCrest = makeCanvasDecal('mat_citadel_heraldic_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: '#222630', primaryColor: pal.brass, accentColor: glowHex
        });
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AETHER CITADEL', w * 0.5, h - 28, w - 72);
    }, {
        width: 512, height: 256,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('citadel_heraldic_plaque', lowerWall, matCrest, [2.8 * S, 1.15 * S], {
        face: '+z', offsetUV: [0, 0.62 * S], surfaceOffset: 0.025 * S, parent: animGroup
    });

    const towerGeo = makeLatheProfile([
        [0, 0], [0.95 * S, 0], [0.88 * S, 3.2 * S], [1.02 * S, 3.45 * S], [0, 3.45 * S]
    ], 8);
    const towerRoofGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(1.18 * S, 1.85 * S, 8)));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tx = sx * (L.lowerWallW * 0.48);
            const tz = sz * (L.lowerWallW * 0.48);
            const twr = makeMesh(`citadel_bastion_tower_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, towerGeo, matStone);
            twr.position.set(tx, L.lowerTopY + 0.10 * S, tz);
            animGroup.add(twr);
            const trf = makeMesh(`citadel_bastion_roof_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, towerRoofGeo, matRoof);
            trf.position.set(tx, L.lowerTopY + 3.55 * S + 0.85 * S, tz);
            animGroup.add(trf);
        }
    }
    towerGeo.dispose();
    towerRoofGeo.dispose();

    // ---- Layer 2: Central Mid-Tier Keep & Asymmetric Satellite Archipelago ----
    const midKeep = markNamedPart(makeMesh(
        'citadel_mid_keep_drum',
        bakeConvexEdgeHighlight(makeRoundedBox(L.midKeepW, L.midKeepH, L.midKeepW, 0.16 * S, 2, smoothVal, 0.78)),
        matStone
    ));
    midKeep.position.set(0, L.lowerTopY + L.midKeepH * 0.5 + 0.30 * S, 0);
    animGroup.add(midKeep);
    midNodes.push(midKeep);

    const midRibbonGeo = wrapRibbonOnSurface(
        (y, t) => (L.midKeepW * 0.56) * (1 - 0.22 * t) + 0.06 * S,
        L.lowerTopY + 2.4 * S,
        L.midTopY - 0.5 * S,
        { turns: 1.25, samples: 24, thickness: 0.14 * S, width: 0.34 * S, embed: 0.02 * S }
    );
    animGroup.add(markNamedPart(makeMesh('citadel_mid_helical_band', midRibbonGeo, matBrass)));
    midRibbonGeo.dispose();

    const midCornice = makeMesh(
        'citadel_mid_cornice',
        makeRoundedBox(L.midKeepW * 0.86, 0.36 * S, L.midKeepW * 0.86, 0.08 * S, 1, smoothVal),
        matBrass
    );
    midCornice.position.set(0, L.midTopY + 0.18 * S, 0);
    animGroup.add(midCornice);

    const lancetGeo = makeRoundedBox(0.42 * S, 1.35 * S, 0.18 * S, 0.05 * S, 1, smoothVal);
    for (let wi = 0; wi < 2; wi++) {
        const wy = L.lowerTopY + 2.9 * S + wi * (L.midKeepH * 0.34);
        const t = (wy - L.lowerTopY) / L.midKeepH;
        const halfD = L.midKeepW * 0.5 * (1 - 0.22 * t) + 0.03 * S;
        for (const [tag, px, pz, ry] of [
            ['f', 0, halfD, 0],
            ['b', 0, -halfD, Math.PI],
            ['l', halfD, 0, Math.PI * 0.5],
            ['r', -halfD, 0, -Math.PI * 0.5]
        ]) {
            const win = makeMesh(`citadel_mid_lancet_${wi + 1}_${tag}`, lancetGeo, matGlow, false);
            win.position.set(px, wy, pz);
            win.rotation.y = ry;
            animGroup.add(win);
        }
    }
    lancetGeo.dispose();

    // Satellite Islet 1 (East +X, +Z): Brass Astrolabe Observatory Islet
    const eastPos = [7.6 * S, L.lowerTopY + 3.4 * S, 1.6 * S];
    const eastCragGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -3.2 * S], [0.85 * S, -2.0 * S], [2.15 * S, -0.7 * S], [2.45 * S, 0], [2.32 * S, 0.24 * S], [0, 0.24 * S]
    ], 8)));
    const eastCrag = markNamedPart(makeMesh('islet_east_observatory_crag', eastCragGeo, matRock));
    eastCrag.position.set(eastPos[0], eastPos[1], eastPos[2]);
    animGroup.add(eastCrag);
    midNodes.push(eastCrag);

    const eastTurfGeo = makeLatheProfile([[0, 0], [2.20 * S, 0], [2.05 * S, 0.26 * S], [0, 0.26 * S]], 8);
    const eastTurf = makeMesh('islet_east_turf', eastTurfGeo, matTurf);
    eastTurf.position.set(eastPos[0], eastPos[1] + 0.20 * S, eastPos[2]);
    animGroup.add(eastTurf);

    const obsBase = markNamedPart(makeMesh('islet_east_observatory_drum', makeLatheProfile([
        [0, 0], [1.45 * S, 0], [1.38 * S, 1.9 * S], [1.52 * S, 2.08 * S], [0, 2.08 * S]
    ], 10), matStone));
    obsBase.position.set(eastPos[0], eastPos[1] + 0.40 * S, eastPos[2]);
    animGroup.add(obsBase);

    const obsDomeGeo = new THREE.SphereGeometry(1.38 * S, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
    const obsDome = markNamedPart(makeMesh('islet_east_observatory_dome', obsDomeGeo, matRoof));
    obsDome.position.set(eastPos[0], eastPos[1] + 2.40 * S, eastPos[2]);
    animGroup.add(obsDome);
    obsDomeGeo.dispose();

    makeStrutBetween(
        'islet_east_telescope_tube',
        [eastPos[0] + 0.25 * S, eastPos[1] + 2.95 * S, eastPos[2] + 0.20 * S],
        [eastPos[0] + 1.55 * S, eastPos[1] + 4.05 * S, eastPos[2] + 0.85 * S],
        [0.24 * S, 0.18 * S],
        matBrass,
        { embed: 0.18 * S, radialSeg: 8, parent: animGroup }
    );

    makeStrutBetween(
        'bridge_east_deck',
        [L.midKeepW * 0.44, eastPos[1] + 0.42 * S, eastPos[2] * 0.45],
        [eastPos[0] - 1.85 * S, eastPos[1] + 0.42 * S, eastPos[2]],
        [0.42 * S, 0.42 * S],
        matWood,
        { embed: 0.24 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
        'bridge_east_cable_top',
        [L.midKeepW * 0.42, eastPos[1] + 2.45 * S, eastPos[2] * 0.40],
        [eastPos[0] - 1.20 * S, eastPos[1] + 1.55 * S, eastPos[2]],
        [0.10 * S, 0.10 * S],
        matBrass,
        { embed: 0.16 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
        'bridge_east_under_arch',
        [L.lowerWallW * 0.42, L.lowerTopY + 1.45 * S, eastPos[2] * 0.55],
        [eastPos[0] - 0.85 * S, eastPos[1] - 1.35 * S, eastPos[2]],
        [0.22 * S, 0.18 * S],
        matBrass,
        { embed: 0.20 * S, radialSeg: 8, parent: animGroup }
    );

    // Satellite Islet 2 (West -X, +Z): Sky-Harbor & Airship Mooring Pier
    const westPos = [-7.8 * S, L.lowerTopY + 2.6 * S, 2.2 * S];
    const westCrag = markNamedPart(makeMesh('islet_west_harbor_crag', eastCragGeo, matRock));
    westCrag.position.set(westPos[0], westPos[1], westPos[2]);
    westCrag.rotation.y = 1.1;
    animGroup.add(westCrag);
    midNodes.push(westCrag);

    const westTurf = makeMesh('islet_west_turf', eastTurfGeo, matTurf);
    westTurf.position.set(westPos[0], westPos[1] + 0.20 * S, westPos[2]);
    animGroup.add(westTurf);

    const harborPier = markNamedPart(makeMesh(
        'islet_west_sky_pier',
        makeRoundedBox(3.4 * S, 0.36 * S, 1.9 * S, 0.06 * S, 1, smoothVal),
        matWood
    ));
    harborPier.position.set(westPos[0] - 1.25 * S, westPos[1] + 0.62 * S, westPos[2] + 0.55 * S);
    animGroup.add(harborPier);

    const rMast = 0.22 * S;
    const mooringMast = markNamedPart(makeMesh(
        'islet_west_mooring_mast',
        makeLatheProfile([[0, 0], [rMast * 1.6, 0], [rMast, 3.8 * S], [rMast * 1.4, 4.1 * S], [0, 4.35 * S]], 8),
        matBrass
    ));
    mooringMast.position.set(westPos[0] + 0.35 * S, westPos[1] + 0.42 * S, westPos[2] - 0.35 * S);
    animGroup.add(mooringMast);

    const mastLantern = makeMesh('islet_west_mast_beacon', new THREE.SphereGeometry(0.28 * S, 8, 6), matGlow, false);
    mastLantern.position.set(westPos[0] + 0.35 * S, westPos[1] + 4.82 * S, westPos[2] - 0.35 * S);
    animGroup.add(mastLantern);

    makeStrutBetween(
        'bridge_west_deck',
        [-L.midKeepW * 0.44, westPos[1] + 0.42 * S, westPos[2] * 0.45],
        [westPos[0] + 1.85 * S, westPos[1] + 0.42 * S, westPos[2]],
        [0.42 * S, 0.42 * S],
        matWood,
        { embed: 0.24 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
        'bridge_west_cable_top',
        [-L.midKeepW * 0.42, westPos[1] + 2.45 * S, westPos[2] * 0.40],
        [westPos[0] + 1.20 * S, westPos[1] + 1.55 * S, westPos[2]],
        [0.10 * S, 0.10 * S],
        matBrass,
        { embed: 0.16 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
        'bridge_west_under_arch',
        [-L.lowerWallW * 0.42, L.lowerTopY + 1.25 * S, westPos[2] * 0.55],
        [westPos[0] + 0.85 * S, westPos[1] - 1.25 * S, westPos[2]],
        [0.22 * S, 0.18 * S],
        matBrass,
        { embed: 0.20 * S, radialSeg: 8, parent: animGroup }
    );

    // Satellite Islet 3 (North 0, -Z back-3/4 focal garden islet, active when tierSegments === 3)
    if (L.tierSegments >= 3) {
        const northPos = [0.6 * S, L.lowerTopY + 4.6 * S, -7.2 * S];
        const northCrag = markNamedPart(makeMesh('islet_north_garden_crag', eastCragGeo, matRock));
        northCrag.position.set(northPos[0], northPos[1], northPos[2]);
        northCrag.rotation.y = 2.4;
        animGroup.add(northCrag);
        midNodes.push(northCrag);

        const northTurf = makeMesh('islet_north_turf', eastTurfGeo, matTurf);
        northTurf.position.set(northPos[0], northPos[1] + 0.20 * S, northPos[2]);
        animGroup.add(northTurf);

        const gazeboBase = makeMesh(
            'islet_north_pavilion_base',
            makeRoundedBox(2.4 * S, 0.42 * S, 2.4 * S, 0.08 * S, 1, smoothVal),
            matStone
        );
        gazeboBase.position.set(northPos[0], northPos[1] + 0.60 * S, northPos[2]);
        animGroup.add(gazeboBase);

        const gazeboRoof = makeMesh(
            'islet_north_pavilion_roof',
            makeFlaredRoof(2.85 * S, 1.35 * S, 2.85 * S, 0.22 * S, 0.24 * S, { ridgeAxis: 'x' }),
            matRoof
        );
        gazeboRoof.position.set(northPos[0], northPos[1] + 2.45 * S, northPos[2]);
        animGroup.add(gazeboRoof);

        for (const px of [-0.88 * S, 0.88 * S]) {
            for (const pz of [-0.88 * S, 0.88 * S]) {
                makeStrutBetween(
                    `islet_north_col_${px > 0 ? 'l' : 'r'}_${pz > 0 ? 'f' : 'b'}`,
                    [northPos[0] + px, northPos[1] + 0.72 * S, northPos[2] + pz],
                    [northPos[0] + px, northPos[1] + 2.52 * S, northPos[2] + pz],
                    [0.14 * S, 0.12 * S],
                    matBrass,
                    { embed: 0.12 * S, radialSeg: 6, parent: animGroup }
                );
            }
        }

        const canopyGeo = makeSmoothBlob(1.05 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.2, scaleY: 1.25, seed: 17 });
        const treeCanopy = makeMesh('islet_north_sky_tree_canopy', canopyGeo, matTurf);
        treeCanopy.position.set(northPos[0] - 1.35 * S, northPos[1] + 2.15 * S, northPos[2] - 0.85 * S);
        animGroup.add(treeCanopy);
        canopyGeo.dispose();

        makeStrutBetween(
            'islet_north_sky_tree_trunk',
            [northPos[0] - 1.35 * S, northPos[1] + 0.35 * S, northPos[2] - 0.85 * S],
            [northPos[0] - 1.35 * S, northPos[1] + 1.95 * S, northPos[2] - 0.85 * S],
            [0.24 * S, 0.16 * S],
            matWood,
            { embed: 0.15 * S, radialSeg: 6, parent: animGroup }
        );

        makeStrutBetween(
            'bridge_north_viaduct',
            [0, northPos[1] + 0.38 * S, -L.midKeepW * 0.42],
            [northPos[0], northPos[1] + 0.38 * S, northPos[2] + 1.85 * S],
            [0.44 * S, 0.44 * S],
            matStone,
            { embed: 0.24 * S, radialSeg: 6, parent: animGroup }
        );
        makeStrutBetween(
            'bridge_north_under_arch',
            [0, L.lowerTopY + 2.4 * S, -L.lowerWallW * 0.40],
            [northPos[0], northPos[1] - 1.15 * S, northPos[2] + 0.85 * S],
            [0.24 * S, 0.20 * S],
            matBrass,
            { embed: 0.22 * S, radialSeg: 8, parent: animGroup }
        );
    }

    eastCragGeo.dispose();
    eastTurfGeo.dispose();

    // ---- Layer 3: Upper Crown Sanctum, Flared Keep & Grand Aether Spire ----
    const crownCragGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.crownCragH],
        [0.90 * S, -L.crownCragH * 0.65],
        [2.25 * S, -L.crownCragH * 0.28],
        [L.crownCragTopR, 0],
        [L.crownCragTopR - 0.16 * S, 0.26 * S],
        [0, 0.26 * S]
    ], 10)));
    const crownCrag = markNamedPart(makeMesh('citadel_crown_island_crag', crownCragGeo, matRock));
    crownCrag.position.set(0, L.crownDeckY - 0.22 * S, 0);
    animGroup.add(crownCrag);
    upperNodes.push(crownCrag);
    crownCragGeo.dispose();

    const crownCoreShaft = makeMesh(
        'citadel_crown_aether_shaft',
        makeLatheProfile([[0, 0], [0.72 * S, 0], [0.58 * S, 2.2 * S], [0, 2.2 * S]], 8),
        matGlow,
        false
    );
    crownCoreShaft.position.set(0, L.midTopY - 0.10 * S, 0);
    animGroup.add(crownCoreShaft);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `citadel_crown_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.midKeepW * 0.38), L.midTopY - 0.25 * S, sz * (L.midKeepW * 0.38)],
                [sx * (L.crownCragTopR * 0.62), L.crownDeckY - 0.55 * S, sz * (L.crownCragTopR * 0.62)],
                [0.24 * S, 0.18 * S],
                matBrass,
                { embed: 0.22 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }

    const crownKeep = markNamedPart(makeMesh(
        'citadel_crown_sanctum_keep',
        bakeConvexEdgeHighlight(makeRoundedBox(L.crownKeepW, L.crownKeepH, L.crownKeepW, 0.14 * S, 2, smoothVal, 0.90)),
        matStone
    ));
    crownKeep.position.set(0, L.crownDeckY + L.crownKeepH * 0.5, 0);
    animGroup.add(crownKeep);
    upperNodes.push(crownKeep);

    const crownGlassBand = makeMesh(
        'citadel_crown_observatory_glass',
        makeRoundedBox(L.crownKeepW * 0.96, 0.85 * S, L.crownKeepW * 0.96, 0.08 * S, 1, smoothVal),
        matGlass
    );
    crownGlassBand.position.set(0, L.crownDeckY + L.crownKeepH * 0.62, 0);
    animGroup.add(crownGlassBand);

    const crownRoof = markNamedPart(makeMesh(
        'citadel_crown_flared_roof',
        makeFlaredRoof(L.crownKeepW + 1.25 * S, 1.85 * S, L.crownKeepW + 1.25 * S, 0.26 * S, 0.30 * S, { ridgeAxis: 'x' }),
        matRoof
    ));
    crownRoof.position.set(0, L.crownRoofY - 0.10 * S, 0);
    animGroup.add(crownRoof);
    upperNodes.push(crownRoof);

    const spireShaft = markNamedPart(makeMesh(
        'citadel_grand_aether_spire',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spireW, L.spireH, L.spireW, 0.12 * S, 2, smoothVal, 0.44)),
        matStone
    ));
    spireShaft.position.set(0, L.crownRoofY + 0.95 * S + L.spireH * 0.5, 0);
    animGroup.add(spireShaft);
    upperNodes.push(spireShaft);

    const spireRibbonGeo = wrapRibbonOnSurface(
        (y, t) => (L.spireW * 0.58) * (1 - 0.54 * t) + 0.06 * S,
        L.crownRoofY + 1.45 * S,
        L.crownRoofY + L.spireH + 0.55 * S,
        { turns: 1.5, samples: 24, thickness: 0.10 * S, width: 0.24 * S, embed: 0.02 * S }
    );
    animGroup.add(markNamedPart(makeMesh('citadel_spire_helical_trim', spireRibbonGeo, matBrass)));
    spireRibbonGeo.dispose();

    const spireCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.spireW * 0.48, L.capH, 4)));
    spireCapGeo.rotateY(Math.PI * 0.25);
    const spireCap = markNamedPart(makeMesh('citadel_spire_pyramidion', spireCapGeo, matBrass));
    spireCap.position.set(0, L.crownRoofY + 0.90 * S + L.spireH + L.capH * 0.5, 0);
    animGroup.add(spireCap);
    upperNodes.push(spireCap);
    spireCapGeo.dispose();

    const beacon = markNamedPart(makeMesh('citadel_apex_aether_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false));
    beacon.position.set(0, L.spireTopY + 0.95 * S, 0);
    animGroup.add(beacon);

    // Astrolabe Gyro-Rings around Upper Spire (bridged to spire collar with zero floating)
    if (L.tierSegments >= 3) {
        const gyroY = L.crownRoofY + 1.25 * S + L.spireH * 0.52;
        const outerRingGeo = new THREE.TorusGeometry(L.rGyroOuter, 0.13 * S, 8, 24);
        const outerRing = markNamedPart(makeMesh('citadel_astrolabe_ring_outer', outerRingGeo, matBrass));
        outerRing.position.set(0, gyroY, 0);
        outerRing.rotation.set(Math.PI * 0.36, 0, Math.PI * 0.12);
        animGroup.add(outerRing);
        outerRingGeo.dispose();

        const innerRingGeo = new THREE.TorusGeometry(L.rGyroInner, 0.11 * S, 8, 20);
        const innerRing = markNamedPart(makeMesh('citadel_astrolabe_ring_inner', innerRingGeo, matBrass));
        innerRing.position.set(0, gyroY, 0);
        innerRing.rotation.set(-Math.PI * 0.34, 0, -Math.PI * 0.16);
        animGroup.add(innerRing);
        innerRingGeo.dispose();

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `citadel_astrolabe_bracket_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.45 * S, gyroY, 0],
                [sx * L.rGyroOuter * 0.94, gyroY + sx * 0.32 * S, 0],
                [0.10 * S, 0.08 * S],
                matBrass,
                { embed: 0.14 * S, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // Optional Floodlights & Perimeter Beacons
    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.58 * S, 0.95 * S, 0.58 * S, 0.08 * S, 1, smoothVal);
        const lensGeo = new THREE.SphereGeometry(0.24 * S, 8, 6);
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const post = makeMesh(`citadel_floodlight_${fx}_${fz}`, lampGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.05 * S });
            animGroup.add(post);
            const lens = makeMesh(`citadel_flood_lens_${fx}_${fz}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.56 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();
    }

    // ---- Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.18 * S, L.plinthW * 0.5 + 0.65 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, L.spireTopY + 1.38 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('wall_mount', animGroup, [westPos[0] - 2.95 * S, westPos[1] + 0.80 * S, westPos[2] + 0.55 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('vfx_emitter', animGroup, [0, L.plinthH + 0.65 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_thruster']
    });

    addAutoCollider(baseNodes, { name: 'col_citadel_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(lowerNodes, { name: 'col_citadel_lower_island', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(midNodes, { name: 'col_citadel_mid_archipelago', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(upperNodes, { name: 'col_citadel_upper_spire', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}