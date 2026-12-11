// Asset: shrine_of_the_mountain | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Sacred mountain shrine with tiered flared irimoya roofs, raised engawa veranda, stone lantern & gnarled mountain pine
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi miniature diorama

export const meta = {
    id: 'shrine_of_the_mountain',
    name: 'Shrine of the Mountain',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['shrine', 'mountain', 'temple', 'feudal_japan', 'building', 'sacred', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vermilion_cedar', options: ['vermilion_cedar', 'moss_slate', 'autumn_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        roofTier: { type: 'select', group: 'structure', default: 'double_eave', options: ['single_eave', 'double_eave'] },
        hasLanternAndPine: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vermilion Mountain Shrine',
            values: { colorway: 'vermilion_cedar', accentColor: '', footprintWidth: 4.2, roofTier: 'double_eave', hasLanternAndPine: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Secluded Wayside Chapel',
            values: { colorway: 'moss_slate', accentColor: '', footprintWidth: 3.6, roofTier: 'single_eave', hasLanternAndPine: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Summit Sanctuary',
            values: { colorway: 'autumn_gold', accentColor: '', footprintWidth: 4.8, roofTier: 'double_eave', hasLanternAndPine: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Vigil',
            values: { colorway: 'vermilion_cedar', accentColor: '#FF9E2C', footprintWidth: 4.5, roofTier: 'double_eave', hasLanternAndPine: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Mossy Single-Eave Shrine',
            values: { colorway: 'moss_slate', accentColor: '#00E5FF', footprintWidth: 4.2, roofTier: 'single_eave', hasLanternAndPine: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['torii_mountain_gate', 'carved_stone_lantern', 'sacred_mountain_pine', 'stone_guardian_fox'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeBranchingTree, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vermilion_cedar', 'moss_slate', 'autumn_gold'], 'vermilion_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const roofTier = pick(options.roofTier, ['single_eave', 'double_eave'], 'double_eave');
    const hasLanternAndPine = options.hasLanternAndPine !== undefined ? Boolean(options.hasLanternAndPine) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofTier, hasLanternAndPine, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        vermilion_cedar: {
            plaster: '#F2EADF',
            vermilion: '#C23B2B',
            timber: '#5C3B24',
            stone: '#707882',
            roof: '#2E3F52',
            brass: '#D8A848',
            foliage: '#2E6F40',
            glow: '#FF9E2C'
        },
        moss_slate: {
            plaster: '#E8E4D8',
            vermilion: '#8C4332',
            timber: '#4E3928',
            stone: '#626E68',
            roof: '#384D48',
            brass: '#C9A254',
            foliage: '#3B7A4B',
            glow: '#FFBE55'
        },
        autumn_gold: {
            plaster: '#F5ECDC',
            vermilion: '#B8342A',
            timber: '#684122',
            stone: '#7A7670',
            roof: '#3C3644',
            brass: '#E2B44C',
            foliage: '#C95A2E',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vermilion_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rockBaseW: (footprintWidth + 1.95) * S,
        rockBaseH: 0.42 * S,
        rockBaseD: 5.25 * S,
        plinthW: (footprintWidth + 1.35) * S,
        plinthH: 0.28 * S,
        plinthD: 4.55 * S,
        deckW: (footprintWidth + 0.65) * S,
        deckH: 0.16 * S,
        deckD: 3.75 * S,
        wallW: (footprintWidth - 0.55) * S,
        wallH: 2.05 * S,
        wallD: 2.65 * S,
        wallTaper: roleProfile.wallTaper || 0.94,
        roofW: (footprintWidth + 0.95) * S,
        roofD: 4.25 * S,
        pitchH: 1.48 * S,
        roofThick: 0.16 * S,
        roofSag: 0.15 * S,
        upperWallW: (footprintWidth - 1.55) * S,
        upperWallH: 0.72 * S,
        upperWallD: 1.68 * S,
        upperRoofW: (footprintWidth - 0.45) * S,
        upperRoofD: 2.55 * S,
        upperPitchH: 0.96 * S,
        stairW: 1.38 * S
    });

    const matPlaster = makeMat('mat_shrine_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matVermilion = makeMat('mat_shrine_vermilion', 'secondary_trim', {
        color: pal.vermilion, roughness: 0.48, metalness: 0.04, microKind: 'wood', weathering: 'subtle'
    });
    const matTimber = makeMat('mat_shrine_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matStone = makeMat('mat_shrine_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matRoof = makeMat('mat_shrine_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.44, metalness: 0.08, microKind: 'roof_tiles', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFoliage = makeMat('mat_shrine_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.82, metalness: 0.02
    });
    const matBark = makeMat('mat_shrine_bark', 'wood_natural', {
        color: '#5B402A', roughness: 0.88, metalness: 0.02, microKind: 'bark'
    });
    const matRope = makeMat('mat_shrine_rope', 'cloth_accent', {
        color: '#D9BE7E', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matPaper = makeMat('mat_shrine_paper', 'cloth_accent', {
        color: '#F7F4EC', roughness: 0.78, metalness: 0.01
    });
    const matGlow = makeMat('mat_shrine_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vermilion_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shrine_plaster) matByName.mat_shrine_plaster.color.set(p.plaster);
        if (matByName.mat_shrine_vermilion) matByName.mat_shrine_vermilion.color.set(p.vermilion);
        if (matByName.mat_shrine_timber) matByName.mat_shrine_timber.color.set(p.timber);
        if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
        if (matByName.mat_shrine_roof) matByName.mat_shrine_roof.color.set(p.roof);
        if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
        if (matByName.mat_shrine_foliage) matByName.mat_shrine_foliage.color.set(p.foliage);
        if (matByName.mat_shrine_glow) {
            matByName.mat_shrine_glow.color.set(g);
            setDayEmissive(matByName.mat_shrine_glow, g, 0.22);
            setNightEmissive(matByName.mat_shrine_glow, g, 1.48);
        }
    });

    // 1. Mountain Rock Base & Stepped Granite Terrace
    const rockBase = markNamedPart(makeMesh(
        'shrine_mountain_base',
        makeRoundedBox(L.rockBaseW, L.rockBaseH, L.rockBaseD, 0.14 * S, 2, 2.3, 0.92),
        matStone
    ));
    rockBase.position.set(0, L.rockBaseH * 0.5, 0);
    animGroup.add(rockBase);

    const plinthBotY = L.rockBaseH - 0.02 * S;
    const plinth = markNamedPart(makeMesh(
        'shrine_stone_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.45, 0.96),
        matStone
    ));
    plinth.position.set(0, plinthBotY + L.plinthH * 0.5, -0.06 * S);
    animGroup.add(plinth);
    const plinthTopY = plinthBotY + L.plinthH;

    // Front Stone Staircase (non-overlapping slabs with cheek walls)
    const deckBaseY = plinthTopY + 0.14 * S;
    const deckTopY = deckBaseY + L.deckH;
    const stairStartZ = L.deckD * 0.5 - 0.04 * S;
    const stairSteps = 4;
    const stepD = 0.24 * S;
    const stepH = (deckTopY - 0.04 * S) / stairSteps;
    for (let i = 0; i < stairSteps; i++) {
        const curH = stepH * (stairSteps - i);
        const curZ = stairStartZ + (i + 0.5) * stepD;
        const stepMesh = makeMesh(
            `shrine_stair_step_${i + 1}`,
            makeRoundedBox(L.stairW - i * 0.014 * S, curH, stepD - 0.008 * S, 0.025 * S, 1, 2.5),
            matStone
        );
        stepMesh.position.set(0, curH * 0.5, curZ);
        animGroup.add(stepMesh);
    }
    const stairTotalD = stairSteps * stepD;
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(
            `shrine_stair_cheek_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.18 * S, deckTopY * 0.72, stairTotalD + 0.06 * S, 0.03 * S, 1, 2.5),
            matStone
        );
        cheek.position.set(sgn * (L.stairW * 0.5 + 0.10 * S), deckTopY * 0.36, stairStartZ + stairTotalD * 0.5);
        animGroup.add(cheek);
    }

    // 2. Raised Timber Veranda (Engawa) & Balustrade
    const deck = markNamedPart(makeMesh(
        'shrine_veranda_deck',
        makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, 2.5),
        matTimber
    ));
    deck.position.set(0, deckBaseY + L.deckH * 0.5, -0.06 * S);
    animGroup.add(deck);

    const pierGeo = makeRoundedBox(0.24 * S, 0.20 * S, 0.24 * S, 0.03 * S, 1, 2.5);
    for (const px of [-L.deckW * 0.44, 0, L.deckW * 0.44]) {
        for (const pz of [-L.deckD * 0.44 - 0.06 * S, L.deckD * 0.44 - 0.06 * S]) {
            const pier = makeMesh(`veranda_pier_${px > 0 ? 'l' : px < 0 ? 'r' : 'c'}_${pz > 0 ? 'f' : 'b'}`, pierGeo, matStone);
            pier.position.set(px, plinthTopY + 0.07 * S, pz);
            animGroup.add(pier);
        }
    }
    pierGeo.dispose();

    // Balustrade posts, rails & brass giboshi finials
    const railH = 0.54 * S;
    const railPostGeo = makeRoundedBox(0.11 * S, railH, 0.11 * S, 0.02 * S, 1, 2.5);
    const giboshiGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.062 * S, 0.03 * S], [0.046 * S, 0.065 * S],
        [0.060 * S, 0.11 * S], [0.038 * S, 0.16 * S], [0.012 * S, 0.195 * S], [0, 0.21 * S]
    ], 10);
    const railX = L.deckW * 0.47;
    const railZf = L.deckD * 0.47 - 0.06 * S;
    const railZb = -L.deckD * 0.47 - 0.06 * S;
    const entryHalfX = L.stairW * 0.5 + 0.08 * S;

    const postCoords = [
        [-railX, railZf, true], [railX, railZf, true],
        [-entryHalfX, railZf, true], [entryHalfX, railZf, true],
        [-railX, railZb, true], [railX, railZb, true],
        [-railX, -0.06 * S, false], [railX, -0.06 * S, false],
        [0, railZb, false]
    ];
    for (const [idx, [px, pz, hasCap]] of postCoords.entries()) {
        const post = makeMesh(`veranda_rail_post_${idx + 1}`, railPostGeo, matVermilion);
        post.position.set(px, deckTopY + railH * 0.5 - 0.02 * S, pz);
        animGroup.add(post);
        if (hasCap) {
            const cap = makeMesh(`veranda_giboshi_${idx + 1}`, giboshiGeo, matBrass);
            cap.position.set(px, deckTopY + railH - 0.03 * S, pz);
            animGroup.add(cap);
        }
    }
    railPostGeo.dispose();
    giboshiGeo.dispose();

    // Horizontal rails (stepped cleanly in thickness to prevent crossing Z-fighting)
    const frontSegLen = railX - entryHalfX - 0.08 * S;
    for (const sgn of [-1, 1]) {
        const cx = sgn * (entryHalfX + frontSegLen * 0.5 + 0.04 * S);
        for (const [ri, ry] of [[1, 0.44 * S], [2, 0.22 * S]]) {
            const railF = makeMesh(`rail_front_${sgn > 0 ? 'l' : 'r'}_${ri}`, makeRoundedBox(frontSegLen, 0.065 * S, 0.065 * S, 0.015 * S, 1, 2.5), matVermilion);
            railF.position.set(cx, deckTopY + ry, railZf);
            animGroup.add(railF);
        }
        const balF = makeMesh(`baluster_front_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, 0.42 * S, 0.055 * S, 0.012 * S, 1, 2.5), matVermilion);
        balF.position.set(cx, deckTopY + 0.22 * S, railZf);
        animGroup.add(balF);
    }
    const sideRailLen = (railZf - railZb) - 0.10 * S;
    for (const sgn of [-1, 1]) {
        for (const [ri, ry] of [[1, 0.45 * S], [2, 0.23 * S]]) {
            const railS = makeMesh(`rail_side_${sgn > 0 ? 'l' : 'r'}_${ri}`, makeRoundedBox(0.06 * S, 0.065 * S, sideRailLen, 0.015 * S, 1, 2.5), matVermilion);
            railS.position.set(sgn * railX, deckTopY + ry, -0.06 * S);
            animGroup.add(railS);
        }
    }
    const backRailLen = railX * 2 - 0.10 * S;
    for (const [ri, ry] of [[1, 0.44 * S], [2, 0.22 * S]]) {
        const railB = makeMesh(`rail_back_${ri}`, makeRoundedBox(backRailLen, 0.065 * S, 0.065 * S, 0.015 * S, 1, 2.5), matVermilion);
        railB.position.set(0, deckTopY + ry, railZb);
        animGroup.add(railB);
    }

    // 3. Tapered Sanctuary Hall (Honden)
    const wallBaseY = deckTopY - 0.02 * S;
    const wallCenterZ = -0.14 * S;
    const wallMesh = markNamedPart(makeMesh(
        'shrine_sanctuary_walls',
        makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper),
        matPlaster
    ));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, wallCenterZ);
    animGroup.add(wallMesh);

    const wallDado = makeMesh(
        'shrine_wall_dado',
        makeRoundedBox(L.wallW + 0.07 * S, 0.36 * S, L.wallD + 0.07 * S, 0.04 * S, 2, 2.5),
        matTimber
    );
    wallDado.position.set(0, wallBaseY + 0.18 * S, wallCenterZ);
    animGroup.add(wallDado);

    // Vermilion Corner Pillars & Porch Columns
    const cornerPillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.04 * S, 0.20 * S, 0.035 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`corner_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPillarGeo, matVermilion);
            p.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, wallCenterZ + sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
    }
    cornerPillarGeo.dispose();

    const porchColZ = wallCenterZ + L.wallD * 0.5 + 0.44 * S;
    const porchColX = L.stairW * 0.5 + 0.08 * S;
    const porchColGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.12 * S], [0.085 * S, 0.14 * S],
        [0.080 * S, L.wallH - 0.14 * S], [0.105 * S, L.wallH - 0.08 * S], [0.105 * S, L.wallH], [0, L.wallH]
    ], 12);
    for (const sgn of [-1, 1]) {
        const col = makeMesh(`porch_column_${sgn > 0 ? 'l' : 'r'}`, porchColGeo, matVermilion);
        col.position.set(sgn * porchColX, wallBaseY, porchColZ);
        animGroup.add(col);
        const capCollar = makeMesh(`porch_collar_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.26 * S, 0.10 * S, 0.26 * S, 0.02 * S, 1, 2.5), matBrass);
        capCollar.position.set(sgn * porchColX, wallBaseY + L.wallH - 0.04 * S, porchColZ);
        animGroup.add(capCollar);
    }
    porchColGeo.dispose();

    const porchLintel = markNamedPart(makeMesh(
        'shrine_porch_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(porchColX * 2 + 0.46 * S, 0.22 * S, 0.20 * S, 0.03 * S, 2, 2.5)),
        matVermilion
    ));
    porchLintel.position.set(0, wallBaseY + L.wallH - 0.22 * S, porchColZ);
    animGroup.add(porchLintel);

    // Front Recessed Sanctuary Vestibule, Glowing Shoji & Offering Box
    const vestibule = markNamedPart(makeMesh(
        'shrine_front_vestibule',
        makeRecessedPanel(1.16 * S, 1.56 * S, 0.26 * S, 0.10 * S, 0.20 * S, 0.02 * S),
        matTimber
    ));
    vestibule.position.set(0, wallBaseY + 0.80 * S, wallCenterZ + L.wallD * 0.5 + 0.02 * S);
    animGroup.add(vestibule);

    const shojiDoor = makeMesh(
        'shrine_shoji_door',
        makeRoundedBox(0.92 * S, 1.32 * S, 0.04 * S, 0.01 * S, 1, 2.6),
        matGlow,
        false
    );
    shojiDoor.position.set(0, wallBaseY + 0.80 * S, wallCenterZ + L.wallD * 0.5 - 0.02 * S);
    animGroup.add(shojiDoor);

    for (const [mi, my] of [[1, 0.52 * S], [2, 0.80 * S], [3, 1.08 * S]]) {
        const barH = makeMesh(`shoji_mullion_h_${mi}`, makeRoundedBox(0.92 * S, 0.035 * S, 0.055 * S, 0.008 * S, 1, 2.5), matTimber);
        barH.position.set(0, wallBaseY + my, wallCenterZ + L.wallD * 0.5 + 0.01 * S);
        animGroup.add(barH);
    }
    const barV = makeMesh('shoji_mullion_v', makeRoundedBox(0.04 * S, 1.32 * S, 0.062 * S, 0.008 * S, 1, 2.5), matTimber);
    barV.position.set(0, wallBaseY + 0.80 * S, wallCenterZ + L.wallD * 0.5 + 0.012 * S);
    animGroup.add(barV);

    const offeringBox = markNamedPart(makeMesh(
        'shrine_offering_box',
        makeRecessedPanel(0.86 * S, 0.44 * S, 0.46 * S, 0.07 * S, 0.08 * S, 0.018 * S, { upAxis: '+y' }),
        matTimber
    ));
    offeringBox.position.set(0, deckTopY + 0.21 * S, porchColZ - 0.08 * S);
    animGroup.add(offeringBox);

    // Side & Back Shoji Windows (4-view polish)
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.78 * S, 0.18 * S, 0.075 * S, 0.10 * S, 0.015 * S);
    const winGlowGeo = makeRoundedBox(0.58 * S, 0.60 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.88 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.18 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const winSpecs = [
        [1, 0, wallCenterZ - (L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [2, L.wallW * 0.5 * taperAtWin + 0.02 * S, wallCenterZ, Math.PI * 0.5, -slopeX],
        [3, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), wallCenterZ, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const wf = makeMesh(`shrine_win_frame_${wi}`, winFrameGeo, matVermilion);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`shrine_win_glow_${wi}`, winGlowGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`shrine_win_sill_${wi}`, winSillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.39 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlowGeo.dispose();
    winSillGeo.dispose();

    // 4. Sweeping Flared Lower Roof + Exact Gable Infill + Porch Canopy
    const roofBaseY = wallBaseY + L.wallH - 0.05 * S;
    const mainRoof = markNamedPart(makeMesh(
        'shrine_main_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    mainRoof.position.set(0, roofBaseY, wallCenterZ);
    animGroup.add(mainRoof);

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`shrine_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sgn * (L.wallW * 0.44), roofBaseY, wallCenterZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Front Entrance Porch Canopy
    const porchCanopy = markNamedPart(makeMesh(
        'shrine_porch_canopy',
        makeFlaredRoof(porchColX * 2 + 0.96 * S, 0.56 * S, 1.35 * S, 0.11 * S, 0.07 * S, { ridgeAxis: 'x' }),
        matRoof
    ));
    porchCanopy.position.set(0, wallBaseY + L.wallH + 0.04 * S, porchColZ - 0.06 * S);
    animGroup.add(porchCanopy);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `porch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * porchColX, wallBaseY + L.wallH - 0.46 * S, wallCenterZ + L.wallD * 0.48],
            [sgn * porchColX, wallBaseY + L.wallH - 0.12 * S, porchColZ],
            0.05 * S,
            matVermilion,
            { parent: animGroup, embed: 0.03 * S }
        );
    }

    // 5. Roof Tier Structure Knob: Single-Eave vs Double-Eave Pagoda Clerestory
    let topRidgeY = roofBaseY + L.pitchH + 0.06 * S;
    let topRidgeW = L.roofW;

    if (roofTier === 'double_eave') {
        const upperWallBaseY = roofBaseY + L.pitchH * 0.56;
        const upperWalls = markNamedPart(makeMesh(
            'shrine_upper_tier_walls',
            makeRoundedBox(L.upperWallW, L.upperWallH, L.upperWallD, 0.05 * S, 2, 2.45, 0.94),
            matPlaster
        ));
        upperWalls.position.set(0, upperWallBaseY + L.upperWallH * 0.5, wallCenterZ);
        animGroup.add(upperWalls);

        const upperTrim = makeMesh(
            'shrine_upper_trim',
            makeRoundedBox(L.upperWallW + 0.10 * S, 0.14 * S, L.upperWallD + 0.10 * S, 0.03 * S, 1, 2.5),
            matVermilion
        );
        upperTrim.position.set(0, upperWallBaseY + L.upperWallH - 0.06 * S, wallCenterZ);
        animGroup.add(upperTrim);

        for (const sz of [-1, 1]) {
            const clerestoryGlow = makeMesh(
                `shrine_upper_glow_${sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(L.upperWallW * 0.62, 0.24 * S, 0.06 * S, 0.015 * S, 1, 2.5),
                matGlow,
                false
            );
            clerestoryGlow.position.set(0, upperWallBaseY + L.upperWallH * 0.48, wallCenterZ + sz * (L.upperWallD * 0.49));
            animGroup.add(clerestoryGlow);
        }

        const upperRoofBaseY = upperWallBaseY + L.upperWallH - 0.04 * S;
        const upperRoof = markNamedPart(makeMesh(
            'shrine_upper_roof',
            makeFlaredRoof(L.upperRoofW, L.upperPitchH, L.upperRoofD, 0.13 * S, 0.11 * S, { ridgeAxis: 'x' }),
            matRoof
        ));
        upperRoof.position.set(0, upperRoofBaseY, wallCenterZ);
        animGroup.add(upperRoof);

        const ugHalfD = L.upperWallD * 0.46;
        const uGablePts = [[-ugHalfD, -0.02 * S]];
        for (let k = 0; k <= 6; k++) {
            const gz = -ugHalfD + (k / 6) * ugHalfD * 2;
            const gy = evalFlaredRoofY(L.upperWallW * 0.46, gz, L.upperRoofW, L.upperPitchH, L.upperRoofD, 0.11 * S, 'x') + 0.025 * S;
            uGablePts.push([gz, gy]);
        }
        uGablePts.push([ugHalfD, -0.02 * S]);
        const uGableGeo = makeBeveledExtrude(uGablePts, 0.14 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.015 * S });
        for (const sgn of [-1, 1]) {
            const ug = makeMesh(`shrine_upper_gable_${sgn > 0 ? 'l' : 'r'}`, uGableGeo, matPlaster);
            ug.position.set(sgn * (L.upperWallW * 0.44), upperRoofBaseY, wallCenterZ);
            animGroup.add(ug);
        }
        uGableGeo.dispose();

        topRidgeY = upperRoofBaseY + L.upperPitchH + 0.05 * S;
        topRidgeW = L.upperRoofW;
    }

    // Sacred Ridge Beam, Ornate Brass Oni-Gawara End Caps & Katsuogi Billets
    const ridgeBeam = markNamedPart(makeMesh(
        'shrine_ridge_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(topRidgeW + 0.14 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)),
        matRoof
    ));
    ridgeBeam.position.set(0, topRidgeY, wallCenterZ);
    animGroup.add(ridgeBeam);

    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, 0.28 * S, 0.03 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`ridge_onigawara_${sgn > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
        cap.position.set(sgn * (topRidgeW * 0.5 + 0.06 * S), topRidgeY + 0.08 * S, wallCenterZ);
        cap.rotation.z = -sgn * 0.18;
        animGroup.add(cap);
    }
    endCapGeo.dispose();

    const katsuogiGeo = makeLatheProfile([
        [0, -0.22 * S], [0.065 * S, -0.22 * S], [0.085 * S, 0], [0.065 * S, 0.22 * S], [0, 0.22 * S]
    ], 10);
    for (const [ki, kx] of [[1, -0.58 * S], [2, 0], [3, 0.58 * S]]) {
        const billet = makeMesh(`ridge_katsuogi_${ki}`, katsuogiGeo, matBrass);
        billet.position.set(kx, topRidgeY + 0.16 * S, wallCenterZ);
        billet.rotation.x = Math.PI * 0.5;
        animGroup.add(billet);
    }
    katsuogiGeo.dispose();

    const hojuGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.12 * S, 0.05 * S], [0.07 * S, 0.10 * S],
        [0.105 * S, 0.20 * S], [0.075 * S, 0.30 * S], [0.02 * S, 0.40 * S], [0, 0.44 * S]
    ], 12);
    const hoju = markNamedPart(makeMesh('shrine_hoju_finial', hojuGeo, matBrass));
    hoju.position.set(0, topRidgeY + 0.20 * S, wallCenterZ);
    animGroup.add(hoju);
    hojuGeo.dispose();

    // 6. 512px Civilization Motif Medallion & Shrine Lintel Nameplate
    const crestPlaque = makeMesh(
        'shrine_crest_plaque',
        makeRoundedBox(0.52 * S, 0.52 * S, 0.08 * S, 0.02 * S, 1, 2.5),
        matTimber
    );
    crestPlaque.position.set(0, wallBaseY + L.wallH + 0.28 * S, porchColZ + 0.58 * S);
    animGroup.add(crestPlaque);

    const wadangMat = makeCanvasDecal('mat_shrine_wadang_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.vermilion,
            primaryColor: '#E6B84C',
            accentColor: '#FFF4D4'
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('shrine_wadang_decal', crestPlaque, wadangMat, [0.42 * S, 0.42 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const plaqueMat = makeCanvasDecal('mat_shrine_name_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B1B12';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D8A848';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#F2C96B';
        ctx2d.font = 'bold 96px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('山 社', w * 0.5, h * 0.52, w - 72);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('shrine_lintel_plaque', porchLintel, plaqueMat, [0.64 * S, 0.18 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 7. Hero Asymmetry: Sacred Mountain Pine (Left), Carved Stone Lantern (Right), Shimenawa & Suzu Bell
    if (hasLanternAndPine) {
        // Twisted Shimenawa Rope & Suzu Brass Bell under Porch Lintel
        const ropePts = [
            [-porchColX + 0.04 * S, wallBaseY + L.wallH - 0.34 * S, porchColZ],
            [-porchColX * 0.45, wallBaseY + L.wallH - 0.46 * S, porchColZ + 0.03 * S],
            [0, wallBaseY + L.wallH - 0.50 * S, porchColZ + 0.04 * S],
            [porchColX * 0.45, wallBaseY + L.wallH - 0.46 * S, porchColZ + 0.03 * S],
            [porchColX - 0.04 * S, wallBaseY + L.wallH - 0.34 * S, porchColZ]
        ];
        const shimenawa = markNamedPart(makeMesh(
            'shrine_shimenawa_rope',
            makeTaperedTube(ropePts, [0.045 * S, 0.085 * S, 0.105 * S, 0.085 * S, 0.045 * S], 18, 10),
            matRope
        ));
        animGroup.add(shimenawa);

        const shideGeo = makeRoundedBox(0.08 * S, 0.22 * S, 0.018 * S, 0.005 * S, 1, 2.5);
        for (const [si, sx] of [[1, -0.44 * S], [2, 0], [3, 0.44 * S]]) {
            const shide = makeMesh(`shrine_shide_${si}`, shideGeo, matPaper);
            shide.position.set(sx, wallBaseY + L.wallH - 0.62 * S, porchColZ + 0.04 * S);
            shide.rotation.z = (si - 2) * 0.08;
            animGroup.add(shide);
        }
        shideGeo.dispose();

        const bellY = wallBaseY + L.wallH - 0.72 * S;
        makeStrutBetween(
            'shrine_bell_cord',
            [0, wallBaseY + L.wallH - 0.28 * S, porchColZ - 0.04 * S],
            [0, bellY + 0.10 * S, porchColZ - 0.04 * S],
            0.022 * S,
            matRope,
            { parent: animGroup, embed: 0.02 * S }
        );
        const rBell = 0.13 * S;
        const bellGeo = makeLatheProfile([
            [0, -rBell], [rBell * 0.62, -rBell * 0.84], [rBell, -rBell * 0.15],
            [rBell * 0.94, rBell * 0.35], [rBell * 0.55, rBell * 0.85], [0, rBell]
        ], 12);
        const suzuBell = markNamedPart(makeMesh('shrine_suzu_bell', bellGeo, matBrass));
        suzuBell.position.set(0, bellY, porchColZ - 0.04 * S);
        animGroup.add(suzuBell);
        bellGeo.dispose();

        // Carved Stone Lantern (Ishi-doro) strictly clamped inside right terrace footprint
        const lanternX = Math.max(-(L.plinthW * 0.5 - 0.36 * S), -(L.deckW * 0.5 + 0.14 * S));
        const lanternZ = Math.min(L.plinthD * 0.5 - 0.42 * S, stairStartZ + 0.22 * S);
        const lanternBaseY = plinthTopY - 0.02 * S;

        const lanternBase = makeMesh('stone_lantern_base', makeRoundedBox(0.46 * S, 0.18 * S, 0.46 * S, 0.04 * S, 1, 2.4), matStone);
        lanternBase.position.set(lanternX, lanternBaseY + 0.09 * S, lanternZ);
        const lanternShaft = makeMesh('stone_lantern_shaft', makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.11 * S, 0.12 * S], [0.095 * S, 0.64 * S], [0.15 * S, 0.72 * S], [0, 0.72 * S]
        ], 8), matStone);
        lanternShaft.position.set(lanternX, lanternBaseY + 0.16 * S, lanternZ);
        const lanternDeck = makeMesh('stone_lantern_deck', makeRoundedBox(0.44 * S, 0.12 * S, 0.44 * S, 0.03 * S, 1, 2.4), matStone);
        lanternDeck.position.set(lanternX, lanternBaseY + 0.90 * S, lanternZ);
        const lanternCore = markNamedPart(makeMesh('stone_lantern_glow', makeRoundedBox(0.24 * S, 0.28 * S, 0.24 * S, 0.03 * S, 1, 2.5), matGlow, false));
        lanternCore.position.set(lanternX, lanternBaseY + 1.09 * S, lanternZ);
        const lanternCap = makeMesh('stone_lantern_cap', makeFlaredRoof(0.62 * S, 0.28 * S, 0.62 * S, 0.08 * S, 0.04 * S, { ridgeAxis: 'x' }), matStone);
        lanternCap.position.set(lanternX, lanternBaseY + 1.22 * S, lanternZ);
        const lanternTop = makeMesh('stone_lantern_finial', makeLatheProfile([
            [0, 0], [0.075 * S, 0], [0.08 * S, 0.06 * S], [0.03 * S, 0.14 * S], [0, 0.16 * S]
        ], 8), matStone);
        lanternTop.position.set(lanternX, lanternBaseY + 1.48 * S, lanternZ);
        animGroup.add(lanternBase, lanternShaft, lanternDeck, lanternCore, lanternCap, lanternTop);

        // Gnarled Sacred Mountain Pine strictly inside left terrace shoulder
        const pineX = Math.min(L.plinthW * 0.5 - 0.34 * S, L.deckW * 0.5 + 0.16 * S);
        const pineZ = Math.min(L.plinthD * 0.5 - 0.52 * S, wallCenterZ + L.wallD * 0.32);
        const pineTree = makeBranchingTree('sacred_mountain_pine_trunk', matBark, {
            trunkHeight: 2.35 * S,
            baseRadius: 0.16 * S,
            rootFlare: 1.6,
            branchCount: 4,
            subBranches: 1,
            lean: 0.16,
            seed: 42
        });
        pineTree.group.position.set(pineX, plinthTopY - 0.04 * S, pineZ);
        markNamedPart(pineTree.group);
        animGroup.add(pineTree.group);

        const puffSpecs = [
            [1, 0.08 * S, 2.48 * S, 0.05 * S, 0.62 * S, 1.38, 0.62, 1.26],
            [2, 0.44 * S, 2.12 * S, 0.24 * S, 0.48 * S, 1.32, 0.58, 1.18],
            [3, -0.34 * S, 2.22 * S, -0.22 * S, 0.46 * S, 1.28, 0.58, 1.22],
            [4, 0.18 * S, 1.72 * S, 0.38 * S, 0.38 * S, 1.35, 0.56, 1.15]
        ];
        for (const [pi, ox, oy, oz, rad, sx, sy, sz] of puffSpecs) {
            const puff = makeMesh(
                `mountain_pine_canopy_${pi}`,
                makeSmoothBlob(rad, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 100 + pi }),
                matFoliage
            );
            puff.position.set(pineX + ox, plinthTopY + oy, pineZ + oz);
            animGroup.add(puff);
        }

        // Flanking Mossy Mountain Boulders seated cleanly on rock base (y >= 0.04 * S)
        const boulderSpecs = [
            [1, L.plinthW * 0.44, -L.plinthD * 0.40, 0.36 * S, 1.3, 0.78, 1.1],
            [2, -L.plinthW * 0.44, -L.plinthD * 0.38, 0.32 * S, 1.18, 0.72, 1.25],
            [3, L.plinthW * 0.42, L.plinthD * 0.38, 0.26 * S, 1.22, 0.68, 1.1]
        ];
        for (const [bi, bx, bz, rad, sx, sy, sz] of boulderSpecs) {
            const rock = makeMesh(
                `mountain_boulder_${bi}`,
                makeSmoothBlob(rad, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 200 + bi }),
                matStone
            );
            rock.position.set(bx, plinthTopY + rad * sy * 0.42, bz);
            rock.rotation.y = (rand() - 0.5) * 0.6;
            animGroup.add(rock);
        }
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0, stairStartZ + stairTotalD + 0.18 * S], [0, 0, 0], {
        accepts: ['character_foot_ik', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, topRidgeY + 0.64 * S, wallCenterZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [porchColX, wallBaseY + 1.32 * S, porchColZ + 0.12 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([rockBase, plinth, deck, wallMesh], {
        name: 'col_shrine_sanctuary',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    addAutoCollider([mainRoof, ridgeBeam], {
        name: 'col_shrine_roof',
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
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}