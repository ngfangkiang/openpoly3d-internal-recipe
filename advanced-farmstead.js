// Asset: advanced_farmstead | Pack: farm | OpenPoly3D V1.0 Recipe
// Vinyl-chibi miniature diorama farmstead with tapered timber farmhouse, flared roof,
// asymmetric grain silo + spinning wind-pump rotor, glass cold-frame garden, and warm lantern glow.

export const meta = {
    id: 'advanced_farmstead',
    name: 'Advanced Farmstead',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'rotary_windmill'],
    sceneTags: ['building', 'farmstead', 'farmhouse', 'silo', 'windmill', 'garden', 'farm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_red', options: ['heritage_red', 'golden_harvest', 'sage_meadow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.9, min: 4.2, max: 5.6, step: 0.35 },
        hasSiloAndWindmill: { type: 'boolean', group: 'structure', default: true },
        hasGreenhouseAndGarden: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Heritage Red Farmstead',
            values: { colorway: 'heritage_red', accentColor: '', footprintWidth: 4.9, hasSiloAndWindmill: true, hasGreenhouseAndGarden: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Starter Homestead',
            values: { colorway: 'sage_meadow', accentColor: '', footprintWidth: 4.2, hasSiloAndWindmill: false, hasGreenhouseAndGarden: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Harvest Estate',
            values: { colorway: 'golden_harvest', accentColor: '', footprintWidth: 5.6, hasSiloAndWindmill: true, hasGreenhouseAndGarden: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Farmstead',
            values: { colorway: 'heritage_red', accentColor: '#FF9E2C', footprintWidth: 4.55, hasSiloAndWindmill: true, hasGreenhouseAndGarden: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Silo Mill Barn',
            values: { colorway: 'sage_meadow', accentColor: '#FFBE42', footprintWidth: 5.25, hasSiloAndWindmill: true, hasGreenhouseAndGarden: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['farm_windmill_tower', 'farm_wooden_barn', 'farm_crop_plot', 'farm_tractor_wagon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        drawCivilizationMotif, mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_red', 'golden_harvest', 'sage_meadow'], 'heritage_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.6, 4.9);
    const hasSiloAndWindmill = options.hasSiloAndWindmill !== undefined ? Boolean(options.hasSiloAndWindmill) : true;
    const hasGreenhouseAndGarden = options.hasGreenhouseAndGarden !== undefined ? Boolean(options.hasGreenhouseAndGarden) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        colorway, accentColor, footprintWidth, hasSiloAndWindmill, hasGreenhouseAndGarden, nightMode, scale: S
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_red: {
            plaster: '#F3E9D8', timber: '#8D5B34', timberDark: '#5C381E', stone: '#7C838C',
            roof: '#B53B3E', siloWall: '#E6DBC6', grass: '#56A846', soil: '#5A3D28',
            hay: '#E2B857', canvas: '#FFF5E0', pumpkin: '#E87A24', brass: '#D4A24C', glow: '#FF9E2C'
        },
        golden_harvest: {
            plaster: '#F6EEDB', timber: '#7E4E28', timberDark: '#4D2F18', stone: '#9B8A74',
            roof: '#C47A2C', siloWall: '#EADEC6', grass: '#6BA344', soil: '#5E4029',
            hay: '#E8C25E', canvas: '#FFF7E6', pumpkin: '#DF6D1E', brass: '#D9A84E', glow: '#FFBE42'
        },
        sage_meadow: {
            plaster: '#EDF0E6', timber: '#7D5B3E', timberDark: '#4C3724', stone: '#737D82',
            roof: '#3B6E57', siloWall: '#DFE5D8', grass: '#4D9E49', soil: '#523927',
            hay: '#DEC064', canvas: '#F7F5E8', pumpkin: '#E47E2C', brass: '#CFA252', glow: '#FFAD3B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallWBase = footprintWidth * 0.66;
    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 2.15) * S,
        plinthH: 0.24 * S,
        turfH: 0.10 * S,
        plinthD: 5.50 * S,
        houseX: hasSiloAndWindmill ? -0.62 * S : 0,
        houseZ: -0.34 * S,
        wallW: wallWBase * S,
        wallH: 2.60 * S,
        wallD: 3.10 * S,
        wallTaper: 0.94,
        roofW: (wallWBase + 0.84) * S,
        roofD: 3.96 * S,
        pitchH: 1.88 * S,
        roofThick: 0.16 * S,
        roofSag: 0.11 * S,
        rSilo: 0.72 * S,
        siloH: 3.30 * S,
        siloRoofH: 1.24 * S,
        rRotor: 0.86 * S
    });

    const groundY = L.plinthH + L.turfH - 0.02 * S;
    const wallBaseY = groundY - 0.03 * S;
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;

    const matPlaster = makeMat('mat_farm_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.86, metalness: 0.02, weathering: 'subtle'
    });
    const matSiloWall = makeMat('mat_farm_silo_wall', 'primary_surface', {
        color: pal.siloWall, roughness: 0.84, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matTimber = makeMat('mat_farm_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
    });
    const matTimberDark = makeMat('mat_farm_timber_dark', 'wood_natural', {
        color: pal.timberDark, roughness: 0.76, metalness: 0.02
    });
    const matStone = makeMat('mat_farm_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matRoof = makeMat('mat_farm_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.58, metalness: 0.06, microKind: 'roof_tiles'
    });
    const matIron = makeMat('mat_farm_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_farm_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGrass = makeMat('mat_farm_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.84, metalness: 0.02
    });
    const matSoil = makeMat('mat_farm_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.01
    });
    const matHay = makeMat('mat_farm_hay', 'cloth_accent', {
        color: pal.hay, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
    });
    const matCanvas = makeMat('mat_farm_canvas', 'cloth_accent', {
        color: pal.canvas, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPumpkin = makeMat('mat_farm_pumpkin', 'organic_skin', {
        color: pal.pumpkin, roughness: 0.46, metalness: 0.02
    });
    const matGlass = makeMat('mat_farm_glass', 'glass_clear', {
        color: '#9ADBF6', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_farm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_farm_plaster) matByName.mat_farm_plaster.color.set(p.plaster);
        if (matByName.mat_farm_silo_wall) matByName.mat_farm_silo_wall.color.set(p.siloWall);
        if (matByName.mat_farm_timber) matByName.mat_farm_timber.color.set(p.timber);
        if (matByName.mat_farm_timber_dark) matByName.mat_farm_timber_dark.color.set(p.timberDark);
        if (matByName.mat_farm_stone) matByName.mat_farm_stone.color.set(p.stone);
        if (matByName.mat_farm_roof) matByName.mat_farm_roof.color.set(p.roof);
        if (matByName.mat_farm_grass) matByName.mat_farm_grass.color.set(p.grass);
        if (matByName.mat_farm_brass) matByName.mat_farm_brass.color.set(p.brass);
        if (matByName.mat_farm_glow) {
            matByName.mat_farm_glow.color.set(g);
            setDayEmissive(matByName.mat_farm_glow, g, 0.20);
            setNightEmissive(matByName.mat_farm_glow, g, 1.50);
        }
    });

    // 1. Tiered Diorama Plinth & Entry Cobblestones
    const plinthBase = markNamedPart(makeMesh(
        'farm_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45),
        matStone
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthTurf = markNamedPart(makeMesh(
        'farm_plinth_turf',
        makeRoundedBox(L.plinthW - 0.14 * S, L.turfH, L.plinthD - 0.14 * S, 0.05 * S, 2, 2.5),
        matGrass
    ));
    plinthTurf.position.set(0, L.plinthH + L.turfH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthTurf);

    const slabGeo = makeRoundedBox(0.56 * S, 0.05 * S, 0.34 * S, 0.02 * S, 1, 2.4);
    const porchCenterX = L.houseX - 0.18 * S;
    const maxSlabZ = L.plinthD * 0.5 - 0.36 * S;
    for (let i = 0; i < 3; i++) {
        const sz = Math.min(maxSlabZ, L.houseZ + L.wallD * 0.5 + 1.12 * S + i * 0.42 * S);
        const slab = makeMesh(`farm_path_slab_${i + 1}`, slabGeo, matStone);
        slab.position.set(porchCenterX + (i % 2 === 0 ? -0.06 : 0.07) * S, groundY + 0.012 * S, sz);
        slab.rotation.y = (rand() - 0.5) * 0.08;
        animGroup.add(slab);
    }
    slabGeo.dispose();

    // 2. Main Tapered Timber & Plaster Farmhouse
    const houseWalls = markNamedPart(makeMesh(
        'farm_house_walls',
        makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper),
        matPlaster
    ));
    houseWalls.position.set(L.houseX, wallBaseY + L.wallH * 0.5, L.houseZ);
    animGroup.add(houseWalls);

    const houseDado = makeMesh(
        'farm_house_dado',
        makeRoundedBox(L.wallW + 0.10 * S, 0.56 * S, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5),
        matStone
    );
    houseDado.position.set(L.houseX, wallBaseY + 0.28 * S, L.houseZ);
    animGroup.add(houseDado);

    const beltY = wallBaseY + 1.46 * S;
    const beltTaper = 1 - (1 - L.wallTaper) * ((beltY - wallBaseY) / L.wallH);
    const beltBeam = makeMesh(
        'farm_belt_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * beltTaper + 0.12 * S, 0.16 * S, L.wallD * beltTaper + 0.12 * S, 0.03 * S, 1, 2.5)),
        matTimberDark
    );
    beltBeam.position.set(L.houseX, beltY, L.houseZ);
    animGroup.add(beltBeam);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.04 * S, 0.20 * S, 0.03 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`farm_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimberDark);
            post.position.set(L.houseX + sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, L.houseZ + sz * (L.wallD * 0.48));
            animGroup.add(post);
        }
    }
    postGeo.dispose();

    // 3. Flared Roof, Ridge Beam, Gables, Dormer & Stone Chimney
    const houseRoof = markNamedPart(makeMesh(
        'farm_house_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    houseRoof.position.set(L.houseX, roofBaseY, L.houseZ);
    animGroup.add(houseRoof);

    const ridgeBeam = makeMesh(
        'farm_ridge_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)),
        matTimberDark
    );
    ridgeBeam.position.set(L.houseX, roofBaseY + L.pitchH + 0.05 * S, L.houseZ);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`farm_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        gable.position.set(L.houseX + sgn * (L.wallW * 0.45), roofBaseY, L.houseZ);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // Front Roof Dormer
    const dormerX = L.houseX + 0.62 * S;
    const dormerY = roofBaseY + 0.68 * S;
    const dormerZ = L.houseZ + L.wallD * 0.34;
    const dormerBody = markNamedPart(makeMesh(
        'farm_dormer_body',
        makeRoundedBox(0.92 * S, 0.86 * S, 0.96 * S, 0.04 * S, 2, 2.5),
        matPlaster
    ));
    dormerBody.position.set(dormerX, dormerY, dormerZ);
    animGroup.add(dormerBody);

    const dormerRoof = makeMesh(
        'farm_dormer_roof',
        makeFlaredRoof(1.16 * S, 0.46 * S, 1.18 * S, 0.09 * S, 0.04 * S, { ridgeAxis: 'z' }),
        matRoof
    );
    dormerRoof.position.set(dormerX, dormerY + 0.38 * S, dormerZ + 0.04 * S);
    animGroup.add(dormerRoof);

    const dormerWin = makeMesh(
        'farm_dormer_window',
        makeRecessedPanel(0.56 * S, 0.56 * S, 0.14 * S, 0.07 * S, 0.08 * S, 0.015 * S),
        matTimber
    );
    dormerWin.position.set(dormerX, dormerY, dormerZ + 0.48 * S);
    const dormerGlow = makeMesh('farm_dormer_glass', makeRoundedBox(0.40 * S, 0.40 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    dormerGlow.position.set(dormerX, dormerY, dormerZ + 0.49 * S);
    animGroup.add(dormerWin, dormerGlow);

    // Asymmetric Stone Chimney
    const chimX = L.houseX - L.wallW * 0.28;
    const chimZ = L.houseZ - L.wallD * 0.22;
    const chimH = L.wallH + L.pitchH + 0.44 * S;
    const chimney = markNamedPart(makeMesh(
        'farm_chimney',
        makeRoundedBox(0.66 * S, chimH, 0.66 * S, 0.05 * S, 2, 2.5, 0.88),
        matStone
    ));
    chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
    const chimCap = makeMesh('farm_chimney_cap', makeRoundedBox(0.82 * S, 0.16 * S, 0.82 * S, 0.04 * S, 2, 2.5), matStone);
    chimCap.position.set(chimX, wallBaseY + chimH + 0.04 * S, chimZ);
    const chimPot = makeMesh(
        'farm_chimney_pot',
        makeLatheProfile([[0, 0], [0.14 * S, 0], [0.16 * S, 0.22 * S], [0.19 * S, 0.26 * S], [0.14 * S, 0.28 * S], [0, 0.28 * S]], 12),
        matRoof
    );
    chimPot.position.set(chimX, wallBaseY + chimH + 0.10 * S, chimZ);
    animGroup.add(chimney, chimCap, chimPot);

    // 4. Deep Front Porch, Recessed Barn Door, Hanging Lantern & Harvest Crest Decal
    const porchDeck = markNamedPart(makeMesh(
        'farm_porch_deck',
        makeRoundedBox(1.88 * S, 0.18 * S, 0.94 * S, 0.03 * S, 2, 2.5),
        matTimber
    ));
    porchDeck.position.set(porchCenterX, groundY + 0.08 * S, L.houseZ + L.wallD * 0.5 + 0.44 * S);
    animGroup.add(porchDeck);

    const porchStep = makeMesh('farm_porch_step', makeRoundedBox(1.36 * S, 0.10 * S, 0.30 * S, 0.02 * S, 1, 2.5), matTimberDark);
    porchStep.position.set(porchCenterX, groundY + 0.04 * S, L.houseZ + L.wallD * 0.5 + 0.96 * S);
    animGroup.add(porchStep);

    const frontDoor = markNamedPart(makeMesh(
        'farm_front_door',
        makeRecessedPanel(1.04 * S, 1.66 * S, 0.24 * S, 0.10 * S, 0.18 * S, 0.02 * S),
        matTimber
    ));
    frontDoor.position.set(porchCenterX, wallBaseY + 0.92 * S, L.houseZ + L.wallD * 0.5 + 0.04 * S);
    animGroup.add(frontDoor);

    const doorCross = makeMesh('farm_door_brace', makeRoundedBox(0.76 * S, 0.11 * S, 0.06 * S, 0.015 * S, 1, 2.5), matTimberDark);
    doorCross.position.set(porchCenterX, wallBaseY + 0.90 * S, L.houseZ + L.wallD * 0.5 + 0.03 * S);
    const doorHandle = makeMesh('farm_door_handle', makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matBrass);
    doorHandle.position.set(porchCenterX + 0.28 * S, wallBaseY + 0.90 * S, L.houseZ + L.wallD * 0.5 + 0.09 * S);
    animGroup.add(doorCross, doorHandle);

    const porchAwning = makeMesh('farm_porch_awning', makeRoundedBox(2.06 * S, 0.12 * S, 1.08 * S, 0.03 * S, 2, 2.4), matRoof);
    porchAwning.position.set(porchCenterX, wallBaseY + 1.98 * S, L.houseZ + L.wallD * 0.5 + 0.46 * S);
    porchAwning.rotation.x = 0.24;
    animGroup.add(porchAwning);

    for (const sgn of [-1, 1]) {
        const px = porchCenterX + sgn * 0.80 * S;
        const pz = L.houseZ + L.wallD * 0.5 + 0.82 * S;
        makeStrutBetween(`farm_porch_post_${sgn > 0 ? 'l' : 'r'}`, [px, groundY + 0.14 * S, pz], [px, wallBaseY + 1.88 * S, pz], 0.065 * S, matTimberDark, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`farm_porch_brace_${sgn > 0 ? 'l' : 'r'}`, [px, wallBaseY + 1.46 * S, pz], [px - sgn * 0.34 * S, wallBaseY + 1.86 * S, pz], 0.04 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
    }

    // Hanging Porch Lantern
    const lanX = porchCenterX + 0.64 * S;
    const lanZ = L.houseZ + L.wallD * 0.5 + 0.66 * S;
    makeStrutBetween('farm_lantern_chain', [lanX, wallBaseY + 1.92 * S, lanZ], [lanX, wallBaseY + 1.62 * S, lanZ], 0.015 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lanCap = makeMesh('farm_lantern_cap', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.06 * S, 0.08 * S], [0, 0.10 * S]], 10), matBrass);
    lanCap.position.set(lanX, wallBaseY + 1.56 * S, lanZ);
    const lanGlow = makeMesh('farm_lantern_glow', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.03 * S, 1, 2.4), matGlow, false);
    lanGlow.position.set(lanX, wallBaseY + 1.48 * S, lanZ);
    animGroup.add(lanCap, lanGlow);

    // 512px Harvest Crest Decal
    const crestMat = makeCanvasDecal('mat_farm_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timberDark, primaryColor: '#E6B84C', accentColor: pal.roof });
        ctx2d.fillStyle = '#FFF5DC';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HARVEST', w * 0.5, h * 0.80, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.40, metalness: 0.14 });
    mountSurfaceDecal('farm_lintel_crest', frontDoor, crestMat, [0.46 * S, 0.46 * S], {
        face: '+z', offsetUV: [0, 0.56 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // 5. Four-View Windows & Rear Woodshed + Rain Barrel (Back-3/4 Storytelling)
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.82 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.58 * S, 0.64 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const sillGeo = makeRoundedBox(0.88 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.10 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const winConfigs = [
        [1, L.houseX + L.wallW * 0.30, L.houseZ + L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, L.houseX - L.wallW * 0.26, L.houseZ - (L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [3, L.houseX + L.wallW * 0.26, L.houseZ - (L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [4, L.houseX - (L.wallW * 0.5 * taperAtWin + 0.02 * S), L.houseZ + 0.10 * S, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winConfigs) {
        const wf = makeMesh(`farm_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`farm_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`farm_win_sill_${wi}`, sillGeo, matTimberDark);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.42 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    sillGeo.dispose();

    // Rear Woodshed Log Rack & Rain Barrel
    const rearZ = L.houseZ - L.wallD * 0.5 - 0.34 * S;
    const logGeo = makeLatheProfile([[0, -0.34 * S], [0.095 * S, -0.34 * S], [0.095 * S, 0.34 * S], [0, 0.34 * S]], 10);
    const logOffsets = [[-0.20, 0.10], [0, 0.10], [0.20, 0.10], [-0.10, 0.26], [0.10, 0.26]];
    for (let li = 0; li < logOffsets.length; li++) {
        const [lx, ly] = logOffsets[li];
        const logMesh = makeMesh(`farm_firewood_${li + 1}`, logGeo, matTimber);
        logMesh.position.set(L.houseX - 0.72 * S + lx * S, groundY + ly * S, rearZ);
        logMesh.rotation.set(Math.PI * 0.5, (rand() - 0.5) * 0.06, 0);
        animGroup.add(logMesh);
    }
    logGeo.dispose();

    const barrelX = L.houseX + 0.86 * S;
    const barrelMesh = markNamedPart(makeMesh(
        'farm_rain_barrel',
        makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.29 * S, 0.34 * S], [0.25 * S, 0.68 * S], [0, 0.68 * S]
        ], 14),
        matTimberDark
    ));
    barrelMesh.position.set(barrelX, groundY - 0.02 * S, rearZ);
    animGroup.add(barrelMesh);
    for (const hy of [0.16 * S, 0.52 * S]) {
        const hoop = makeMesh(
            `farm_barrel_hoop_${hy > 0.3 * S ? 'top' : 'bot'}`,
            makeLatheProfile([[0.275 * S, hy - 0.025 * S], [0.305 * S, hy - 0.025 * S], [0.305 * S, hy + 0.025 * S], [0.275 * S, hy + 0.025 * S]], 14),
            matIron
        );
        hoop.position.set(barrelX, groundY - 0.02 * S, rearZ);
        animGroup.add(hoop);
    }

    // 6. Hero Asymmetric Structure #1: Grain Silo & Articulated Spinning Wind-Pump Rotor
    let siloGroup = null;
    if (hasSiloAndWindmill) {
        siloGroup = animGroup;
        const maxSiloX = L.plinthW * 0.5 - L.rSilo - 0.22 * S;
        const siloX = Math.min(maxSiloX, L.houseX + L.wallW * 0.5 + L.rSilo + 0.26 * S);
        const siloZ = L.houseZ - 0.14 * S;

        const siloPlinth = makeMesh(
            'farm_silo_plinth',
            makeLatheProfile([[0, 0], [L.rSilo + 0.10 * S, 0], [L.rSilo + 0.08 * S, 0.36 * S], [0, 0.36 * S]], 18),
            matStone
        );
        siloPlinth.position.set(siloX, groundY - 0.02 * S, siloZ);
        animGroup.add(siloPlinth);

        const siloBody = markNamedPart(makeMesh(
            'farm_silo_body',
            makeLatheProfile([
                [0, 0], [L.rSilo, 0], [L.rSilo * 0.96, L.siloH * 0.5], [L.rSilo * 0.92, L.siloH], [0, L.siloH]
            ], 20),
            matSiloWall
        ));
        siloBody.position.set(siloX, groundY + 0.30 * S, siloZ);
        animGroup.add(siloBody);

        // Silo Iron Hoops
        for (let hi = 0; hi < 3; hi++) {
            const frac = 0.24 + hi * 0.28;
            const rAtH = L.rSilo * (1 - 0.08 * frac);
            const hoopY = groundY + 0.30 * S + L.siloH * frac;
            const siloHoop = makeMesh(
                `farm_silo_hoop_${hi + 1}`,
                makeLatheProfile([[rAtH - 0.01 * S, -0.04 * S], [rAtH + 0.035 * S, -0.04 * S], [rAtH + 0.035 * S, 0.04 * S], [rAtH - 0.01 * S, 0.04 * S]], 20),
                matIron
            );
            siloHoop.position.set(siloX, hoopY, siloZ);
            animGroup.add(siloHoop);
        }

        // Conical Flared Silo Roof & Brass Finial
        const siloRoofY = groundY + 0.30 * S + L.siloH - 0.06 * S;
        const siloRoof = markNamedPart(makeMesh(
            'farm_silo_roof',
            makeLatheProfile([
                [0, 0], [L.rSilo + 0.26 * S, 0], [L.rSilo + 0.22 * S, 0.12 * S],
                [L.rSilo * 0.56, L.siloRoofH * 0.58], [0.08 * S, L.siloRoofH], [0, L.siloRoofH + 0.04 * S]
            ], 20),
            matRoof
        ));
        siloRoof.position.set(siloX, siloRoofY, siloZ);
        const siloFinial = makeMesh(
            'farm_silo_finial',
            makeLatheProfile([[0, 0], [0.09 * S, 0], [0.05 * S, 0.16 * S], [0.09 * S, 0.26 * S], [0.03 * S, 0.44 * S], [0, 0.48 * S]], 10),
            matBrass
        );
        siloFinial.position.set(siloX, siloRoofY + L.siloRoofH - 0.02 * S, siloZ);
        animGroup.add(siloRoof, siloFinial);

        // Timber Grain Chute Bridging Silo to Farmhouse
        const bridgeX = (L.houseX + L.wallW * 0.5 + siloX - L.rSilo) * 0.5;
        const bridgeLen = Math.max(0.55 * S, (siloX - L.rSilo) - (L.houseX + L.wallW * 0.5) + 0.34 * S);
        const siloBridge = makeMesh('farm_silo_bridge', makeRoundedBox(bridgeLen, 0.88 * S, 0.78 * S, 0.04 * S, 2, 2.5), matTimber);
        siloBridge.position.set(bridgeX, wallBaseY + 1.56 * S, siloZ);
        animGroup.add(siloBridge);

        // Recessed Silo Hatch & Circular Grain Emblem Decal
        const siloHatch = makeMesh(
            'farm_silo_hatch',
            makeRecessedPanel(0.58 * S, 0.76 * S, 0.18 * S, 0.07 * S, 0.09 * S, 0.015 * S),
            matTimberDark
        );
        mountOnBounds(siloHatch, siloBody, '+z', 0.04 * S, [0, -L.siloH * 0.26, 0], animGroup);

        const wheatBadgeMat = makeCanvasDecal('mat_farm_silo_badge', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.roof;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E6B84C';
            ctx2d.lineWidth = 22;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFF5DC';
            ctx2d.font = 'bold 110px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('GRAIN', w * 0.5, h * 0.52, w * 0.68);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.16 });
        mountSurfaceDecal('farm_silo_badge', siloHatch, wheatBadgeMat, [0.36 * S, 0.36 * S], {
            face: '+z', shape: 'circle', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup
        });

        // Articulated Spinning 6-Blade Wind-Pump Rotor
        const rotorY = groundY + 0.30 * S + L.siloH * 0.78;
        const rotorZ = siloZ + L.rSilo * 0.94 + 0.24 * S;
        makeStrutBetween(
            'farm_windmill_axle',
            [siloX, rotorY, siloZ + L.rSilo * 0.75],
            [siloX, rotorY, rotorZ + 0.04 * S],
            0.065 * S,
            matIron,
            { parent: animGroup, embed: 0.04 * S }
        );

        const rotorPivot = markNamedPart(mountPivotAtLocal('windmill_rotor_pivot', animGroup, [siloX, rotorY, rotorZ], {
            role: 'windmill_rotor',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'z' }
        }));

        const rotorHub = makeMesh(
            'farm_windmill_hub',
            makeLatheProfile([[0, -0.08 * S], [0.15 * S, -0.08 * S], [0.17 * S, 0.04 * S], [0.10 * S, 0.14 * S], [0, 0.16 * S]], 12),
            matBrass
        );
        rotorHub.rotation.x = Math.PI * 0.5;
        rotorPivot.add(rotorHub);

        const sparGeo = makeRoundedBox(0.06 * S, L.rRotor, 0.05 * S, 0.015 * S, 1, 2.5);
        const sailGeo = makeRoundedBox(0.24 * S, L.rRotor * 0.72, 0.025 * S, 0.01 * S, 1, 2.4);
        for (let bi = 0; bi < 6; bi++) {
            const ang = (bi / 6) * Math.PI * 2;
            const armGroup = new THREE.Group();
            armGroup.name = `farm_windmill_blade_${bi + 1}`;
            armGroup.rotation.z = ang;
            const spar = makeMesh(`farm_blade_spar_${bi + 1}`, sparGeo, matTimberDark);
            spar.position.set(0, L.rRotor * 0.5, 0);
            const sail = makeMesh(`farm_blade_sail_${bi + 1}`, sailGeo, matCanvas);
            sail.position.set(0.11 * S, L.rRotor * 0.60, 0.025 * S);
            sail.rotation.y = 0.22;
            armGroup.add(spar, sail);
            rotorPivot.add(armGroup);
        }
        sparGeo.dispose();
        sailGeo.dispose();

        // Rolled Golden Hay Bales Near Silo Base (Clamped inside Plinth)
        const hayGeo = makeLatheProfile([[0, -0.26 * S], [0.24 * S, -0.26 * S], [0.26 * S, 0], [0.24 * S, 0.26 * S], [0, 0.26 * S]], 14);
        const hayPositions = [
            [Math.min(L.plinthW * 0.5 - 0.42 * S, siloX + 0.16 * S), groundY + 0.22 * S, Math.min(L.plinthD * 0.5 - 0.48 * S, siloZ + L.rSilo + 0.58 * S), 0.25],
            [Math.min(L.plinthW * 0.5 - 0.42 * S, siloX - 0.40 * S), groundY + 0.22 * S, Math.min(L.plinthD * 0.5 - 0.48 * S, siloZ + L.rSilo + 0.76 * S), -0.45]
        ];
        for (let hi = 0; hi < hayPositions.length; hi++) {
            const [hx, hy, hz, hry] = hayPositions[hi];
            const hay = makeMesh(`farm_hay_bale_${hi + 1}`, hayGeo, matHay);
            hay.position.set(hx, hy, hz);
            hay.rotation.set(0, hry, Math.PI * 0.5);
            animGroup.add(hay);
        }
        hayGeo.dispose();
    }

    // 7. Hero Asymmetric Structure #2: Glass Cold-Frame Greenhouse, Raised Crop Beds & Split-Rail Fence
    if (hasGreenhouseAndGarden) {
        const gardenZ = Math.min(L.plinthD * 0.5 - 0.76 * S, L.houseZ + L.wallD * 0.5 + 1.24 * S);
        const bedLeftX = Math.max(-L.plinthW * 0.5 + 0.96 * S, L.houseX - L.wallW * 0.42);
        const bedRightX = Math.min(L.plinthW * 0.5 - 1.05 * S, L.houseX + L.wallW * 0.40);

        // Cold-Frame Glass Mini-Greenhouse Bed (Front-Left)
        const cfBox = markNamedPart(makeMesh('farm_coldframe_bed', makeRoundedBox(1.36 * S, 0.28 * S, 0.88 * S, 0.03 * S, 2, 2.5), matTimber));
        cfBox.position.set(bedLeftX, groundY + 0.12 * S, gardenZ);
        const cfSoil = makeMesh('farm_coldframe_soil', makeRoundedBox(1.22 * S, 0.08 * S, 0.74 * S, 0.02 * S, 1, 2.5), matSoil);
        cfSoil.position.set(bedLeftX, groundY + 0.24 * S, gardenZ);
        animGroup.add(cfBox, cfSoil);

        const cfGlass = makeMesh('farm_coldframe_glass', makeRoundedBox(1.26 * S, 0.04 * S, 0.80 * S, 0.01 * S, 1, 2.5), matGlass, false);
        cfGlass.position.set(bedLeftX, groundY + 0.46 * S, gardenZ);
        cfGlass.rotation.x = 0.18;
        animGroup.add(cfGlass);

        for (const sx of [-0.62 * S, 0.62 * S]) {
            makeStrutBetween(`farm_cf_post_b_${sx > 0 ? 'l' : 'r'}`, [bedLeftX + sx, groundY + 0.24 * S, gardenZ - 0.38 * S], [bedLeftX + sx, groundY + 0.54 * S, gardenZ - 0.38 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween(`farm_cf_post_f_${sx > 0 ? 'l' : 'r'}`, [bedLeftX + sx, groundY + 0.24 * S, gardenZ + 0.38 * S], [bedLeftX + sx, groundY + 0.40 * S, gardenZ + 0.38 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween(`farm_cf_rafter_${sx > 0 ? 'l' : 'r'}`, [bedLeftX + sx, groundY + 0.54 * S, gardenZ - 0.38 * S], [bedLeftX + sx, groundY + 0.40 * S, gardenZ + 0.38 * S], 0.026 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }

        // Sprouts inside Cold-Frame
        const sproutGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.15 });
        for (let si = 0; si < 4; si++) {
            const sp = makeMesh(`farm_sprout_${si + 1}`, sproutGeo, matGrass);
            sp.position.set(bedLeftX - 0.39 * S + si * 0.26 * S, groundY + 0.30 * S, gardenZ + ((si % 2) - 0.5) * 0.14 * S);
            animGroup.add(sp);
        }
        sproutGeo.dispose();

        // Open Pumpkin & Harvest Bed (Front-Right)
        const pumpBed = makeMesh('farm_pumpkin_bed', makeRoundedBox(1.24 * S, 0.24 * S, 0.82 * S, 0.03 * S, 2, 2.5), matTimber);
        pumpBed.position.set(bedRightX, groundY + 0.10 * S, gardenZ);
        const pumpSoil = makeMesh('farm_pumpkin_soil', makeRoundedBox(1.10 * S, 0.08 * S, 0.68 * S, 0.02 * S, 1, 2.5), matSoil);
        pumpSoil.position.set(bedRightX, groundY + 0.20 * S, gardenZ);
        animGroup.add(pumpBed, pumpSoil);

        const pumpGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.18, scaleY: 0.78, scaleZ: 1.18 });
        for (let pi = 0; pi < 3; pi++) {
            const px = bedRightX - 0.34 * S + pi * 0.34 * S;
            const pz = gardenZ + (pi === 1 ? -0.10 : 0.08) * S;
            const pump = makeMesh(`farm_pumpkin_${pi + 1}`, pumpGeo, matPumpkin);
            pump.position.set(px, groundY + 0.30 * S, pz);
            pump.rotation.y = rand() * Math.PI;
            animGroup.add(pump);
        }
        pumpGeo.dispose();

        // Split-Rail Corner Fence (Clamped Strictly Inside Plinth)
        const fenceX = -L.plinthW * 0.5 + 0.28 * S;
        const fenceZStart = L.houseZ - 0.90 * S;
        const fenceZEnd = Math.min(L.plinthD * 0.5 - 0.30 * S, gardenZ + 0.38 * S);
        const fencePostsZ = [fenceZStart, (fenceZStart + fenceZEnd) * 0.5, fenceZEnd];
        for (let fi = 0; fi < fencePostsZ.length; fi++) {
            makeStrutBetween(`farm_fence_post_${fi + 1}`, [fenceX, groundY - 0.02 * S, fencePostsZ[fi]], [fenceX, groundY + 0.56 * S, fencePostsZ[fi]], 0.05 * S, matTimberDark, { parent: animGroup, embed: 0.02 * S });
        }
        for (const ry of [0.24 * S, 0.44 * S]) {
            makeStrutBetween(`farm_fence_rail_${ry > 0.3 * S ? 'top' : 'bot'}`, [fenceX, groundY + ry, fenceZStart], [fenceX, groundY + ry, fenceZEnd], 0.032 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }
    }

    // 8. Plump Cloud-Puff Vinyl Shrubs Flanking the Farmhouse
    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.24, scaleY: 0.84, scaleZ: 1.12 });
    const bushSpots = [
        [Math.max(-L.plinthW * 0.5 + 0.45 * S, L.houseX - L.wallW * 0.5 - 0.34 * S), groundY + 0.18 * S, L.houseZ + 0.95 * S],
        [Math.min(L.plinthW * 0.5 - 0.45 * S, L.houseX + L.wallW * 0.5 - 0.25 * S), groundY + 0.18 * S, L.houseZ + L.wallD * 0.5 + 0.32 * S]
    ];
    for (let bi = 0; bi < bushSpots.length; bi++) {
        const [bx, by, bz] = bushSpots[bi];
        const bush = makeMesh(`farm_shrub_${bi + 1}`, bushGeo, matGrass);
        bush.position.set(bx, by, bz);
        bush.rotation.y = rand() * Math.PI;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 9. Sockets & Analytical Physics Colliders
    addSocket('front_entry', animGroup, [porchCenterX, groundY, L.houseZ + L.wallD * 0.5 + 1.05 * S], [0, 0, 0], {
        accepts: ['character_npc', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [L.houseX, roofBaseY + L.pitchH + 0.18 * S, L.houseZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [L.houseX + L.wallW * 0.30, wallBaseY + 1.92 * S, L.houseZ + L.wallD * 0.5 + 0.06 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([houseWalls, houseRoof, porchDeck], {
        name: 'col_farmhouse_main', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([plinthBase, plinthTurf], {
        name: 'col_farm_plinth', type: 'box', parentNode: animGroup, layer: 'terrain'
    });
    if (siloGroup) {
        const siloNodes = animGroup.children.filter((c) => c.name && c.name.startsWith('farm_silo_'));
        if (siloNodes.length > 0) {
            addAutoCollider(siloNodes, {
                name: 'col_farm_silo', type: 'box', parentNode: animGroup, layer: 'architecture'
            });
        }
    }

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