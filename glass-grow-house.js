// Asset: glass_grow_house | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl-chibi botanical glass grow house with iron-framed glazing, interior planter beds, overhead grow lights, and rainwater annex.

export const meta = {
    id: 'glass_grow_house',
    name: 'Glass Grow House',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'transparent_glazing', 'night_grow_lights', 'equippable_sockets'],
    sceneTags: ['greenhouse', 'grow_house', 'glass', 'botanical', 'garden', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'botanical_sage', options: ['botanical_sage', 'victorian_iron', 'copper_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.2 },
        roofStyle: { type: 'select', group: 'structure', default: 'clerestory', options: ['clerestory', 'classic_gable'] },
        hasGardenAnnex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sage Conservatory', values: { colorway: 'botanical_sage', accentColor: '', footprintWidth: 4.4, roofStyle: 'clerestory', hasGardenAnnex: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Seed House', values: { colorway: 'botanical_sage', accentColor: '', footprintWidth: 3.8, roofStyle: 'classic_gable', hasGardenAnnex: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Victorian House', values: { colorway: 'victorian_iron', accentColor: '', footprintWidth: 5.0, roofStyle: 'clerestory', hasGardenAnnex: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Grow Lamps', values: { colorway: 'victorian_iron', accentColor: '#FF9E2C', footprintWidth: 4.6, roofStyle: 'clerestory', hasGardenAnnex: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Copper Cedar Gable', values: { colorway: 'copper_cedar', accentColor: '#FF9E2C', footprintWidth: 4.2, roofStyle: 'classic_gable', hasGardenAnnex: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['botanical_potting_bench', 'ceramic_watering_can', 'raised_herb_planter', 'solar_garden_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['botanical_sage', 'victorian_iron', 'copper_cedar'], 'botanical_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.0, 4.4);
    const roofStyle = pick(options.roofStyle, ['clerestory', 'classic_gable'], 'clerestory');
    const hasGardenAnnex = options.hasGardenAnnex !== undefined ? Boolean(options.hasGardenAnnex) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasGardenAnnex, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        botanical_sage: { frame: '#3B6E5C', stone: '#8B8F96', wood: '#9C6B3F', brass: '#D4A24C', glass: '#9CE0F6', foliage: '#4AA84C', fruit: '#E85A4F', glow: '#FFBA52' },
        victorian_iron: { frame: '#2E3842', stone: '#767E8A', wood: '#7A502C', brass: '#DEB054', glass: '#8FD3F4', foliage: '#3B8C5A', fruit: '#FF8A80', glow: '#FF9E2C' },
        copper_cedar: { frame: '#4E6B62', stone: '#94897B', wood: '#A86638', brass: '#C87D4B', glass: '#A2E3EC', foliage: '#56A846', fruit: '#F29F3D', glow: '#FFD06A' }
    };
    const pal = PALETTES[colorway] || PALETTES.botanical_sage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.45) * S,
        plinthH: 0.24 * S,
        plinthD: 4.95 * S,
        wallW: footprintWidth * S,
        wallD: 3.45 * S,
        dwarfH: 0.74 * S,
        wallThick: 0.16 * S,
        eaveH: 2.38 * S,
        doorW: 1.08 * S,
        roofW: (footprintWidth + 0.56) * S,
        roofD: 4.02 * S,
        pitchH: 1.48 * S,
        roofThick: 0.055 * S,
        roofSag: clamp(roleProfile.roofSag || 0.06, 0.04, 0.09, 0.06) * S,
        hasClerestory: roofStyle === 'clerestory' ? 1 : 0,
        hasAnnex: hasGardenAnnex ? 1 : 0
    });

    const matStone = makeMat('mat_gh_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matFloor = makeMat('mat_gh_floor', 'stone_mineral', { color: '#A69D8E', roughness: 0.84, metalness: 0.02 });
    const matSoil = makeMat('mat_gh_soil', 'stone_mineral', { color: '#4B3729', roughness: 0.92, metalness: 0.0 });
    const matWood = makeMat('mat_gh_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03 });
    const matTerra = makeMat('mat_gh_terracotta', 'secondary_trim', { color: '#C96A42', roughness: 0.78, metalness: 0.02 });
    const matFrame = makeMat('mat_gh_frame', 'metal_hardware', { color: pal.frame, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.84 });
    const matBrass = makeMat('mat_gh_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matFoliage = makeMat('mat_gh_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.62, metalness: 0.02 });
    const matFoliageDeep = makeMat('mat_gh_foliage_deep', 'primary_surface', { color: '#2E6F40', roughness: 0.66, metalness: 0.02 });
    const matFruit = makeMat('mat_gh_fruit', 'cloth_accent', { color: pal.fruit, roughness: 0.40, metalness: 0.04 });
    const matGlass = makeMat('mat_gh_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.34, depthWrite: false, transparentLayer: 'outer', side: THREE.FrontSide
    });
    const matGrowGlow = makeMat('mat_gh_grow_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.botanical_sage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gh_frame) matByName.mat_gh_frame.color.set(p.frame);
        if (matByName.mat_gh_stone) matByName.mat_gh_stone.color.set(p.stone);
        if (matByName.mat_gh_wood) matByName.mat_gh_wood.color.set(p.wood);
        if (matByName.mat_gh_brass) matByName.mat_gh_brass.color.set(p.brass);
        if (matByName.mat_gh_glass) matByName.mat_gh_glass.color.set(p.glass);
        if (matByName.mat_gh_foliage) matByName.mat_gh_foliage.color.set(p.foliage);
        if (matByName.mat_gh_fruit) matByName.mat_gh_fruit.color.set(p.fruit);
        if (matByName.mat_gh_grow_glow) {
            matByName.mat_gh_grow_glow.color.set(g);
            setDayEmissive(matByName.mat_gh_grow_glow, g, 0.24);
            setNightEmissive(matByName.mat_gh_grow_glow, g, 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh('growhouse_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const floorY = L.plinthH;
    const innerFloor = makeMesh('growhouse_inner_floor', makeRoundedBox(L.wallW - 0.08 * S, 0.06 * S, L.wallD - 0.08 * S, 0.02 * S, 1, 2.5), matFloor);
    innerFloor.position.set(0, floorY + 0.02 * S, 0);
    animGroup.add(innerFloor);

    const wallBaseY = floorY - 0.015 * S;
    const halfW = L.wallW * 0.5;
    const halfD = L.wallD * 0.5;
    const frontSegW = (L.wallW - L.doorW) * 0.5;
    const dwarfCenterY = wallBaseY + L.dwarfH * 0.5;
    const sillY = wallBaseY + L.dwarfH + 0.035 * S;

    const dwarfRear = markNamedPart(makeMesh('dwarf_wall_rear', makeRoundedBox(L.wallW - 0.02 * S, L.dwarfH, L.wallThick, 0.03 * S, 2, 2.5), matStone));
    dwarfRear.position.set(0, dwarfCenterY, -halfD);
    const sillRear = makeMesh('dwarf_sill_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.06 * S, 0.08 * S, L.wallThick + 0.06 * S, 0.02 * S, 1, 2.5)), matStone);
    sillRear.position.set(0, sillY, -halfD);
    animGroup.add(dwarfRear, sillRear);

    const sideSpanD = L.wallD - L.wallThick - 0.02 * S;
    const dwarfLeft = markNamedPart(makeMesh('dwarf_wall_l', makeRoundedBox(L.wallThick, L.dwarfH, sideSpanD, 0.03 * S, 2, 2.5), matStone));
    dwarfLeft.position.set(halfW, dwarfCenterY, 0);
    const dwarfRight = markNamedPart(makeMesh('dwarf_wall_r', makeRoundedBox(L.wallThick, L.dwarfH, sideSpanD, 0.03 * S, 2, 2.5), matStone));
    dwarfRight.position.set(-halfW, dwarfCenterY, 0);
    const sillSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick + 0.06 * S, 0.08 * S, L.wallD - L.wallThick - 0.08 * S, 0.02 * S, 1, 2.5));
    const sillLeft = makeMesh('dwarf_sill_l', sillSideGeo, matStone);
    sillLeft.position.set(halfW, sillY, 0);
    const sillRight = makeMesh('dwarf_sill_r', sillSideGeo, matStone);
    sillRight.position.set(-halfW, sillY, 0);
    sillSideGeo.dispose();
    animGroup.add(dwarfLeft, dwarfRight, sillLeft, sillRight);

    const dwarfFrontGeo = makeRoundedBox(frontSegW - 0.02 * S, L.dwarfH, L.wallThick, 0.03 * S, 2, 2.5);
    const sillFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(frontSegW + 0.02 * S, 0.08 * S, L.wallThick + 0.06 * S, 0.02 * S, 1, 2.5));
    const dwarfFrontL = makeMesh('dwarf_wall_front_l', dwarfFrontGeo, matStone);
    dwarfFrontL.position.set(L.doorW * 0.5 + frontSegW * 0.5, dwarfCenterY, halfD);
    const dwarfFrontR = makeMesh('dwarf_wall_front_r', dwarfFrontGeo, matStone);
    dwarfFrontR.position.set(-(L.doorW * 0.5 + frontSegW * 0.5), dwarfCenterY, halfD);
    const sillFrontL = makeMesh('dwarf_sill_front_l', sillFrontGeo, matStone);
    sillFrontL.position.set(L.doorW * 0.5 + frontSegW * 0.5, sillY, halfD);
    const sillFrontR = makeMesh('dwarf_sill_front_r', sillFrontGeo, matStone);
    sillFrontR.position.set(-(L.doorW * 0.5 + frontSegW * 0.5), sillY, halfD);
    dwarfFrontGeo.dispose(); sillFrontGeo.dispose();
    animGroup.add(dwarfFrontL, dwarfFrontR, sillFrontL, sillFrontR);

    const glassBotY = sillY + 0.03 * S;
    const eaveY = wallBaseY + L.eaveH;
    const glassH = eaveY - glassBotY;
    const glassMidY = glassBotY + glassH * 0.5;

    const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.eaveH + 0.04 * S, 0.15 * S, 0.025 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const col = makeMesh(`iron_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matFrame);
            col.position.set(sx * halfW, wallBaseY + L.eaveH * 0.5, sz * halfD);
            animGroup.add(col);
        }
    }
    cornerPostGeo.dispose();

    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, glassH + 0.04 * S, 0.085 * S, 0.015 * S, 1, 2.5));
    const rearBays = Math.max(3, Math.round(footprintWidth / 1.15));
    for (let i = 1; i < rearBays; i++) {
        const mx = -halfW + (i / rearBays) * L.wallW;
        const mRear = makeMesh(`mullion_rear_${i}`, mullionGeo, matFrame);
        mRear.position.set(mx, glassMidY, -halfD);
        animGroup.add(mRear);
    }
    for (const sgn of [-1, 1]) {
        const mFront = makeMesh(`mullion_front_${sgn > 0 ? 'l' : 'r'}`, mullionGeo, matFrame);
        mFront.position.set(sgn * (L.doorW * 0.5 + frontSegW * 0.5), glassMidY, halfD);
        animGroup.add(mFront);
        for (const mz of [-0.62 * S, 0.62 * S]) {
            const mSide = makeMesh(`mullion_side_${sgn > 0 ? 'l' : 'r'}_${mz > 0 ? 'f' : 'b'}`, mullionGeo, matFrame);
            mSide.position.set(sgn * halfW, glassMidY, mz);
            mSide.rotation.y = Math.PI * 0.5;
            animGroup.add(mSide);
        }
    }
    mullionGeo.dispose();

    const eaveBeamXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.22 * S, 0.13 * S, 0.16 * S, 0.022 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        const eb = makeMesh(`eave_beam_${sz > 0 ? 'f' : 'b'}`, eaveBeamXGeo, matFrame);
        eb.position.set(0, eaveY, sz * halfD);
        animGroup.add(eb);
    }
    eaveBeamXGeo.dispose();

    const eaveBeamZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, L.wallD - 0.12 * S, 0.02 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const eb = makeMesh(`eave_beam_${sx > 0 ? 'l' : 'r'}`, eaveBeamZGeo, matFrame);
        eb.position.set(sx * halfW, eaveY - 0.005 * S, 0);
        animGroup.add(eb);
    }
    eaveBeamZGeo.dispose();

    const transY = glassBotY + glassH * 0.52;
    const transomRear = makeMesh('transom_rear', makeRoundedBox(L.wallW - 0.12 * S, 0.055 * S, 0.065 * S, 0.01 * S, 1, 2.5), matFrame);
    transomRear.position.set(0, transY, -halfD);
    const transomSideGeo = makeRoundedBox(0.065 * S, 0.055 * S, L.wallD - 0.14 * S, 0.01 * S, 1, 2.5);
    const transomL = makeMesh('transom_l', transomSideGeo, matFrame);
    transomL.position.set(halfW, transY, 0);
    const transomR = makeMesh('transom_r', transomSideGeo, matFrame);
    transomR.position.set(-halfW, transY, 0);
    transomSideGeo.dispose();
    animGroup.add(transomRear, transomL, transomR);

    const glassRear = markNamedPart(makeMesh('glass_wall_rear', makeRoundedBox(L.wallW - 0.14 * S, glassH - 0.02 * S, 0.028 * S, 0.006 * S, 1, 2.6), matGlass, false));
    glassRear.position.set(0, glassMidY, -halfD);
    const glassSideGeo = makeRoundedBox(0.028 * S, glassH - 0.02 * S, L.wallD - 0.16 * S, 0.006 * S, 1, 2.6);
    const glassLeft = markNamedPart(makeMesh('glass_wall_l', glassSideGeo, matGlass, false));
    glassLeft.position.set(halfW, glassMidY, 0);
    const glassRight = markNamedPart(makeMesh('glass_wall_r', glassSideGeo, matGlass, false));
    glassRight.position.set(-halfW, glassMidY, 0);
    glassSideGeo.dispose();

    const glassFrontGeo = makeRoundedBox(frontSegW - 0.12 * S, glassH - 0.02 * S, 0.028 * S, 0.006 * S, 1, 2.6);
    const glassFrontL = makeMesh('glass_wall_front_l', glassFrontGeo, matGlass, false);
    glassFrontL.position.set(L.doorW * 0.5 + frontSegW * 0.5, glassMidY, halfD);
    const glassFrontR = makeMesh('glass_wall_front_r', glassFrontGeo, matGlass, false);
    glassFrontR.position.set(-(L.doorW * 0.5 + frontSegW * 0.5), glassMidY, halfD);
    glassFrontGeo.dispose();
    animGroup.add(glassRear, glassLeft, glassRight, glassFrontL, glassFrontR);

    const roofBaseY = eaveY + 0.02 * S;
    const roofMesh = markNamedPart(makeMesh('growhouse_glass_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matGlass, false));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeY = roofBaseY + L.pitchH;
    const ridgeBeam = markNamedPart(makeMesh('growhouse_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.16 * S, 0.16 * S, 0.03 * S, 2, 2.5)), matFrame));
    ridgeBeam.position.set(0, ridgeY + 0.02 * S, 0);
    animGroup.add(ridgeBeam);

    const rafterCount = 5;
    for (let i = 0; i < rafterCount; i++) {
        const rx = -halfW + (i / (rafterCount - 1)) * L.wallW;
        for (const sz of [-1, 1]) {
            const zMid = sz * halfD * 0.52;
            const yMid = roofBaseY + evalFlaredRoofY(rx, zMid, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
            const yEave = roofBaseY + evalFlaredRoofY(rx, sz * L.roofD * 0.48, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
            makeStrutBetween(`roof_rafter_hi_${i}_${sz > 0 ? 'f' : 'b'}`, [rx, ridgeY, 0], [rx, yMid, zMid], 0.036 * S, matFrame, { parent: animGroup, embed: 0.025 * S });
            makeStrutBetween(`roof_rafter_lo_${i}_${sz > 0 ? 'f' : 'b'}`, [rx, yMid, zMid], [rx, yEave, sz * L.roofD * 0.48], 0.034 * S, matFrame, { parent: animGroup, embed: 0.025 * S });
        }
    }

    const gHalfD = halfD - 0.04 * S;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(halfW, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.02 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGlassGeo = makeBeveledExtrude(gablePts, 0.028 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.01 * S });
    for (const sgn of [-1, 1]) {
        const gg = makeMesh(`gable_glass_${sgn > 0 ? 'l' : 'r'}`, gableGlassGeo, matGlass, false);
        gg.position.set(sgn * (halfW - 0.01 * S), roofBaseY, 0);
        animGroup.add(gg);
        makeStrutBetween(`gable_kingpost_${sgn > 0 ? 'l' : 'r'}`, [sgn * halfW, eaveY, 0], [sgn * halfW, ridgeY, 0], 0.038 * S, matFrame, { parent: animGroup, embed: 0.025 * S });
    }
    gableGlassGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0.02 * S], [0.045 * S, 0.09 * S], [0.072 * S, 0.16 * S],
        [0.032 * S, 0.24 * S], [0.014 * S, 0.34 * S], [0, 0.38 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`ridge_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sgn * (L.roofW * 0.48), ridgeY + 0.08 * S, 0);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    let roofTopY = ridgeY + 0.14 * S;
    if (L.hasClerestory) {
        const clW = L.wallW * 0.56;
        const clD = 0.78 * S;
        const clH = 0.42 * S;
        const clBaseY = ridgeY - 0.08 * S;
        const clFrame = markNamedPart(makeMesh('clerestory_frame', makeRoundedBox(clW, 0.10 * S, clD, 0.02 * S, 1, 2.5), matFrame));
        clFrame.position.set(0, clBaseY + 0.05 * S, 0);
        const clGlass = makeMesh('clerestory_glass', makeRoundedBox(clW - 0.08 * S, clH - 0.06 * S, clD - 0.08 * S, 0.015 * S, 1, 2.6), matGlass, false);
        clGlass.position.set(0, clBaseY + 0.06 * S + (clH - 0.06 * S) * 0.5, 0);
        const clCap = markNamedPart(makeMesh('clerestory_roof', makeFlaredRoof(clW + 0.24 * S, 0.34 * S, clD + 0.26 * S, 0.065 * S, 0.02 * S, { ridgeAxis: 'x' }), matFrame));
        clCap.position.set(0, clBaseY + clH - 0.02 * S, 0);
        const clRidge = makeMesh('clerestory_ridge_trim', makeRoundedBox(clW + 0.30 * S, 0.09 * S, 0.10 * S, 0.02 * S, 1, 2.5), matBrass);
        clRidge.position.set(0, clBaseY + clH + 0.33 * S, 0);
        animGroup.add(clFrame, clGlass, clCap, clRidge);
        for (const sx of [-1, 0, 1]) {
            const cp = makeMesh(`clerestory_post_${sx + 1}`, makeRoundedBox(0.065 * S, clH, 0.065 * S, 0.012 * S, 1, 2.5), matFrame);
            cp.position.set(sx * (clW * 0.44), clBaseY + clH * 0.5, clD * 0.44);
            const cpb = makeMesh(`clerestory_post_b_${sx + 1}`, makeRoundedBox(0.065 * S, clH, 0.065 * S, 0.012 * S, 1, 2.5), matFrame);
            cpb.position.set(sx * (clW * 0.44), clBaseY + clH * 0.5, -clD * 0.44);
            animGroup.add(cp, cpb);
        }
        roofTopY = clBaseY + clH + 0.38 * S;
    }

    const doorH = 2.02 * S;
    const doorFrame = markNamedPart(makeMesh('growhouse_front_door', makeRecessedPanel(L.doorW + 0.14 * S, doorH, 0.26 * S, 0.10 * S, 0.18 * S, 0.02 * S), matFrame));
    doorFrame.position.set(0, wallBaseY + doorH * 0.5, halfD + 0.04 * S);
    const doorGlass = makeMesh('growhouse_door_glass', makeRoundedBox(L.doorW - 0.14 * S, doorH - 0.30 * S, 0.03 * S, 0.008 * S, 1, 2.6), matGlass, false);
    doorGlass.position.set(0, wallBaseY + doorH * 0.5 + 0.06 * S, halfD + 0.05 * S);
    const doorMullion = makeMesh('growhouse_door_center_bar', makeRoundedBox(0.065 * S, doorH - 0.16 * S, 0.075 * S, 0.012 * S, 1, 2.5), matFrame);
    doorMullion.position.set(0, wallBaseY + doorH * 0.5, halfD + 0.07 * S);
    const handleGeo = makeRoundedBox(0.035 * S, 0.18 * S, 0.06 * S, 0.012 * S, 1, 2.5);
    const handleL = makeMesh('door_handle_l', handleGeo, matBrass);
    handleL.position.set(0.08 * S, wallBaseY + 0.98 * S, halfD + 0.10 * S);
    const handleR = makeMesh('door_handle_r', handleGeo, matBrass);
    handleR.position.set(-0.08 * S, wallBaseY + 0.98 * S, halfD + 0.10 * S);
    handleGeo.dispose();
    const entryStep = makeMesh('growhouse_entry_step', makeRoundedBox(L.doorW + 0.34 * S, 0.11 * S, 0.42 * S, 0.025 * S, 2, 2.5), matStone);
    entryStep.position.set(0, floorY + 0.045 * S, halfD + 0.30 * S);
    animGroup.add(doorFrame, doorGlass, doorMullion, handleL, handleR, entryStep);

    const porchCanopy = markNamedPart(makeMesh('growhouse_porch_canopy', makeRoundedBox(L.doorW + 0.48 * S, 0.10 * S, 0.68 * S, 0.025 * S, 2, 2.45), matFrame));
    porchCanopy.position.set(0, wallBaseY + doorH + 0.14 * S, halfD + 0.34 * S);
    porchCanopy.rotation.x = 0.24;
    animGroup.add(porchCanopy);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`porch_bracket_${sgn > 0 ? 'l' : 'r'}`, [sgn * (L.doorW * 0.52), wallBaseY + doorH - 0.36 * S, halfD + 0.02 * S], [sgn * (L.doorW * 0.52), wallBaseY + doorH + 0.08 * S, halfD + 0.54 * S], 0.032 * S, matBrass, { parent: animGroup, embed: 0.025 * S });
    }

    const crestMat = makeCanvasDecal('mat_gh_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.frame, primaryColor: '#E8C568', accentColor: pal.foliage });
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BOTANICA', w * 0.5, h * 0.80, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.18, clipCircle: true });
    const crestPlaque = makeMesh('growhouse_crest_plaque', makeLatheProfile([
        [0, -0.02 * S], [0.22 * S, -0.02 * S], [0.22 * S, 0.025 * S], [0.19 * S, 0.035 * S], [0, 0.035 * S]
    ], 16), matBrass);
    crestPlaque.rotation.x = Math.PI * 0.5;
    crestPlaque.position.set(0, wallBaseY + doorH + 0.24 * S, halfD + 0.42 * S);
    animGroup.add(crestPlaque);
    mountSurfaceDecal('growhouse_crest_decal', crestPlaque, crestMat, [0.34 * S, 0.34 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup });

    const bedH = 0.56 * S;
    const bedW = 0.88 * S;
    const bedD = L.wallD - 0.86 * S;
    const bedOffsetX = Math.max(0.86 * S, halfW - bedW * 0.5 - 0.22 * S);
    const bedGeo = makeRoundedBox(bedW, bedH, bedD, 0.03 * S, 2, 2.5);
    const soilGeo = makeRoundedBox(bedW - 0.12 * S, 0.12 * S, bedD - 0.12 * S, 0.02 * S, 1, 2.5);
    const bushBigGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.12, scaleY: 0.88, scaleZ: 1.12 });
    const bushSmallGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05 });
    const fruitGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.06 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * bedOffsetX;
        const bed = markNamedPart(makeMesh(`planter_bed_${tag}`, bedGeo, matWood));
        bed.position.set(bx, floorY + 0.04 * S + bedH * 0.5, -0.06 * S);
        const soil = makeMesh(`planter_soil_${tag}`, soilGeo, matSoil);
        soil.position.set(bx, floorY + 0.04 * S + bedH - 0.02 * S, -0.06 * S);
        animGroup.add(bed, soil);

        const plantY = floorY + 0.04 * S + bedH + 0.18 * S;
        const zList = [-bedD * 0.30, 0.0, bedD * 0.28];
        for (let k = 0; k < zList.length; k++) {
            const pz = -0.06 * S + zList[k];
            const useDeep = (k + (sgn > 0 ? 1 : 0)) % 2 === 0;
            const plant = makeMesh(`crop_canopy_${tag}_${k}`, k === 1 ? bushBigGeo : bushSmallGeo, useDeep ? matFoliageDeep : matFoliage);
            plant.position.set(bx + (k === 1 ? -sgn * 0.04 * S : sgn * 0.04 * S), plantY + (k === 1 ? 0.06 * S : 0), pz);
            animGroup.add(plant);
            const fruit = makeMesh(`crop_fruit_${tag}_${k}`, fruitGeo, matFruit);
            fruit.position.set(bx - sgn * 0.12 * S, plantY + 0.14 * S, pz + 0.10 * S);
            animGroup.add(fruit);
        }
    }
    bedGeo.dispose(); soilGeo.dispose(); bushBigGeo.dispose(); bushSmallGeo.dispose(); fruitGeo.dispose();

    const benchW = Math.max(1.05 * S, L.wallW - bedW * 2 - 0.72 * S);
    const benchH = 0.76 * S;
    const benchTop = markNamedPart(makeMesh('interior_potting_bench', makeRoundedBox(benchW, 0.08 * S, 0.58 * S, 0.02 * S, 1, 2.5), matWood));
    benchTop.position.set(0, floorY + benchH, -halfD + 0.44 * S);
    animGroup.add(benchTop);
    for (const sx of [-1, 1]) {
        const leg = makeMesh(`bench_leg_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, benchH, 0.48 * S, 0.015 * S, 1, 2.5), matWood);
        leg.position.set(sx * (benchW * 0.42), floorY + benchH * 0.5, -halfD + 0.44 * S);
        animGroup.add(leg);
    }

    const potGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0], [0.13 * S, 0.16 * S], [0.145 * S, 0.17 * S],
        [0.145 * S, 0.21 * S], [0.11 * S, 0.21 * S], [0, 0.19 * S]
    ], 12);
    const heroSproutGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0 });
    for (const [pi, px] of [[1, -0.22 * S], [2, 0.22 * S]]) {
        const pot = makeMesh(`bench_pot_${pi}`, potGeo, matTerra);
        pot.position.set(px, floorY + benchH + 0.03 * S, -halfD + 0.44 * S);
        const sprout = makeMesh(`bench_sprout_${pi}`, heroSproutGeo, pi === 1 ? matFoliage : matFoliageDeep);
        sprout.position.set(px, floorY + benchH + 0.34 * S, -halfD + 0.44 * S);
        animGroup.add(pot, sprout);
    }
    heroSproutGeo.dispose();

    const lampY = eaveY + 0.14 * S;
    const lampLen = L.wallW * 0.64;
    const lampHood = markNamedPart(makeMesh('grow_lamp_hood', bakeConvexEdgeHighlight(makeRoundedBox(lampLen, 0.09 * S, 0.24 * S, 0.025 * S, 2, 2.5, 0.78)), matFrame));
    lampHood.position.set(0, lampY + 0.04 * S, 0);
    const lampTube = markNamedPart(makeMesh('grow_lamp_tube', makeRoundedBox(lampLen - 0.12 * S, 0.055 * S, 0.12 * S, 0.02 * S, 1, 2.5), matGrowGlow, false));
    lampTube.position.set(0, lampY - 0.02 * S, 0);
    animGroup.add(lampHood, lampTube);
    for (const sgn of [-1, 1]) {
        const rodX = sgn * (lampLen * 0.36);
        makeStrutBetween(`lamp_drop_rod_${sgn > 0 ? 'l' : 'r'}`, [rodX, ridgeY, 0], [rodX, lampY + 0.06 * S, 0], 0.018 * S, matBrass, { parent: animGroup, embed: 0.025 * S });
    }

    const porchLanternCap = makeMesh('porch_lantern_cap', makeLatheProfile([
        [0, 0], [0.11 * S, 0.01 * S], [0.06 * S, 0.09 * S], [0, 0.12 * S]
    ], 10), matBrass);
    porchLanternCap.position.set(L.doorW * 0.66, wallBaseY + 1.88 * S, halfD + 0.22 * S);
    const porchLanternCore = makeMesh('porch_lantern_glow', makeSmoothBlob(0.075 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.9, scaleY: 1.25, scaleZ: 0.9 }), matGrowGlow, false);
    porchLanternCore.position.set(L.doorW * 0.66, wallBaseY + 1.78 * S, halfD + 0.22 * S);
    makeStrutBetween('porch_lantern_arm', [L.doorW * 0.66, wallBaseY + 1.94 * S, halfD], [L.doorW * 0.66, wallBaseY + 1.94 * S, halfD + 0.24 * S], 0.022 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
    animGroup.add(porchLanternCap, porchLanternCore);

    const rearManifold = markNamedPart(makeMesh('rear_irrigation_manifold', makeRoundedBox(0.86 * S, 0.34 * S, 0.14 * S, 0.025 * S, 2, 2.5), matFrame));
    rearManifold.position.set(0.68 * S, wallBaseY + 0.44 * S, -halfD - 0.11 * S);
    const rearValve = makeMesh('rear_brass_valve', makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.065 * S, 0.04 * S], [0.025 * S, 0.04 * S], [0.025 * S, 0.09 * S], [0, 0.09 * S]
    ], 10), matBrass);
    rearValve.rotation.x = -Math.PI * 0.5;
    rearValve.position.set(0.68 * S, wallBaseY + 0.44 * S, -halfD - 0.16 * S);
    animGroup.add(rearManifold, rearValve);

    if (L.hasAnnex) {
        const rBarrel = 0.28 * S;
        const barrelX = -Math.min(halfW + 0.36 * S, L.plinthW * 0.5 - rBarrel - 0.08 * S);
        const barrelZ = -halfD + 0.52 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [rBarrel * 0.86, 0], [rBarrel, 0.38 * S], [rBarrel * 0.90, 0.78 * S], [0, 0.78 * S]
        ], 14);
        const barrel = markNamedPart(makeMesh('rainwater_barrel', barrelGeo, matWood));
        barrel.position.set(barrelX, floorY - 0.01 * S, barrelZ);
        barrelGeo.dispose();

        const hoopGeo = makeLatheProfile([
            [rBarrel * 0.94, 0], [rBarrel * 1.03, 0], [rBarrel * 1.03, 0.045 * S], [rBarrel * 0.94, 0.045 * S]
        ], 14);
        for (const hy of [0.18 * S, 0.58 * S]) {
            const hoop = makeMesh(`barrel_hoop_${hy > 0.3 * S ? 'hi' : 'lo'}`, hoopGeo, matFrame);
            hoop.position.set(barrelX, floorY + hy, barrelZ);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        const pipePts = [
            [-halfW - 0.06 * S, eaveY - 0.02 * S, barrelZ],
            [barrelX, eaveY - 0.18 * S, barrelZ],
            [barrelX, floorY + 0.74 * S, barrelZ]
        ];
        const downspout = markNamedPart(makeMesh('rainwater_downspout', makeTaperedTube(pipePts, 0.036 * S, 12, 8), matBrass));
        animGroup.add(barrel, downspout);

        const cfW = 0.46 * S;
        const cfD = 1.08 * S;
        const cfX = -Math.min(halfW + cfW * 0.5 + 0.08 * S, L.plinthW * 0.5 - cfW * 0.5 - 0.08 * S);
        const cfZ = 0.58 * S;
        const coldFrame = markNamedPart(makeMesh('side_cold_frame', makeRoundedBox(cfW, 0.34 * S, cfD, 0.025 * S, 2, 2.5), matWood));
        coldFrame.position.set(cfX, floorY + 0.16 * S, cfZ);
        const cfLid = makeMesh('side_cold_frame_glass', makeRoundedBox(cfW + 0.04 * S, 0.04 * S, cfD + 0.04 * S, 0.01 * S, 1, 2.6), matGlass, false);
        cfLid.position.set(cfX, floorY + 0.36 * S, cfZ);
        cfLid.rotation.z = 0.22;
        animGroup.add(coldFrame, cfLid);

        const potClusterX = Math.min(halfW + 0.34 * S, L.plinthW * 0.5 - 0.22 * S);
        for (const [oi, oz, oy] of [[1, 0.85 * S, 0], [2, 0.48 * S, 0], [3, 0.66 * S, 0.20 * S]]) {
            const op = makeMesh(`outdoor_pot_${oi}`, potGeo, matTerra);
            op.position.set(potClusterX, floorY - 0.01 * S + oy, oz);
            animGroup.add(op);
        }
        const shrub = makeMesh('outdoor_corner_shrub', makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.84, scaleZ: 1.15 }), matFoliage);
        shrub.position.set(potClusterX, floorY + 0.18 * S, -0.58 * S);
        animGroup.add(shrub);
    }
    potGeo.dispose();

    addSocket('front_entry', animGroup, [0, floorY, halfD + 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofTopY + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-L.doorW * 0.68, wallBaseY + 1.56 * S, halfD + 0.09 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(plinth, { name: 'col_growhouse_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([dwarfRear, dwarfLeft, dwarfRight, roofMesh], { name: 'col_growhouse_body', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}