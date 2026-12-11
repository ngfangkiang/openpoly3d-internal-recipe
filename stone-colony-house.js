// Asset: stone_colony_house | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi stone colony dwelling with tapered ashlar masonry, flared slate/terracotta roof,
// corner quoins, recessed porch & windows, optional front dormer, stone hearth chimney, and firewood lean-to shed.

export const meta = {
    id: 'stone_colony_house',
    name: 'Stone Colony House',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'house', 'stone', 'colony', 'settlement', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_slate', options: ['granite_slate', 'limestone_terracotta', 'moss_cobble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'gabled_slate', options: ['gabled_slate', 'steep_dormer'] },
        hasChimneyAndShed: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Granite Slate Homestead', values: { colorway: 'granite_slate', accentColor: '', footprintWidth: 4.2, roofStyle: 'gabled_slate', hasChimneyAndShed: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cobble Cottage', values: { colorway: 'moss_cobble', accentColor: '', footprintWidth: 3.6, roofStyle: 'gabled_slate', hasChimneyAndShed: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Limestone Manor', values: { colorway: 'limestone_terracotta', accentColor: '', footprintWidth: 4.8, roofStyle: 'steep_dormer', hasChimneyAndShed: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Hearth-Lit Colony House', values: { colorway: 'granite_slate', accentColor: '#FF9E2C', footprintWidth: 4.2, roofStyle: 'steep_dormer', hasChimneyAndShed: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dormer Terracotta Lodge', values: { colorway: 'limestone_terracotta', accentColor: '#FFBE42', footprintWidth: 4.5, roofStyle: 'steep_dormer', hasChimneyAndShed: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stone_colony_granary', 'colony_stone_well', 'colonial_timber_windmill', 'stone_watchtower_outpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_slate', 'limestone_terracotta', 'moss_cobble'], 'granite_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const roofStyle = pick(options.roofStyle, ['gabled_slate', 'steep_dormer'], 'gabled_slate');
    const hasChimneyAndShed = options.hasChimneyAndShed !== undefined ? Boolean(options.hasChimneyAndShed) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasChimneyAndShed, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_slate: { stone: '#8B929B', stoneDark: '#5F6670', timber: '#6B4628', roof: '#3B4F66', accent: '#B84A39', foliage: '#4E9A42', glow: '#FF9E2C' },
        limestone_terracotta: { stone: '#CFC4B0', stoneDark: '#9A8E7A', timber: '#5E3D22', roof: '#A64D34', accent: '#2F6FD6', foliage: '#5A9E44', glow: '#FFB84D' },
        moss_cobble: { stone: '#7C857D', stoneDark: '#555E57', timber: '#5C3F26', roof: '#335B49', accent: '#C48A36', foliage: '#3E8242', glow: '#FFAA3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isSteep = roofStyle === 'steep_dormer';
    const wallTaper = clamp(roleProfile.wallTaper, 0.90, 0.95, 0.93);
    const L = strictLayout({
        S,
        wallTaper,
        plinthW: (footprintWidth + 1.72) * S,
        plinthH: 0.24 * S,
        plinthD: 4.85 * S,
        wallW: footprintWidth * S,
        wallH: 2.48 * S,
        wallD: 3.35 * S,
        roofW: (footprintWidth + 0.92) * S,
        roofD: 4.25 * S,
        pitchH: (isSteep ? 2.18 : 1.78) * S,
        roofThick: 0.17 * S,
        roofSag: (isSteep ? 0.12 : 0.09) * S,
        shedW: 0.64 * S,
        shedD: 1.64 * S,
        shedH: 1.46 * S
    });

    const matStone = makeMat('mat_colony_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matStoneDark = makeMat('mat_colony_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matTimber = makeMat('mat_colony_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matRoof = makeMat('mat_colony_roof', 'primary_surface', { color: pal.roof, roughness: 0.60, metalness: 0.06, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_colony_iron', 'metal_hardware', { color: '#383E48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_colony_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matAccent = makeMat('mat_colony_accent', 'cloth_accent', { color: pal.accent, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matFoliage = makeMat('mat_colony_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_colony_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_colony_stone) matByName.mat_colony_stone.color.set(p.stone);
        if (matByName.mat_colony_stone_dark) matByName.mat_colony_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_colony_timber) matByName.mat_colony_timber.color.set(p.timber);
        if (matByName.mat_colony_roof) matByName.mat_colony_roof.color.set(p.roof);
        if (matByName.mat_colony_accent) matByName.mat_colony_accent.color.set(p.accent);
        if (matByName.mat_colony_foliage) matByName.mat_colony_foliage.color.set(p.foliage);
        if (matByName.mat_colony_glow) {
            matByName.mat_colony_glow.color.set(g);
            setDayEmissive(matByName.mat_colony_glow, g, 0.20);
            setNightEmissive(matByName.mat_colony_glow, g, 1.45);
        }
    });

    // 1. Foundation plinth & stepped front entry slabs
    const plinth = markNamedPart(makeMesh('colony_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCap = makeMesh('colony_plinth_cap', makeRoundedBox(L.plinthW - 0.14 * S, 0.06 * S, L.plinthD - 0.14 * S, 0.025 * S, 1, 2.5), matStone);
    plinthCap.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(plinthCap);

    const wallBaseY = L.plinthH + 0.03 * S;
    const doorX = -0.42 * S;
    const step1 = makeMesh('colony_entry_step_1', makeRoundedBox(1.36 * S, 0.14 * S, 0.42 * S, 0.03 * S, 2, 2.5), matStoneDark);
    step1.position.set(doorX, wallBaseY + 0.05 * S, L.wallD * 0.5 + 0.20 * S);
    const step2 = makeMesh('colony_entry_step_2', makeRoundedBox(1.52 * S, 0.09 * S, 0.34 * S, 0.025 * S, 2, 2.5), matStone);
    step2.position.set(doorX, L.plinthH + 0.05 * S, L.wallD * 0.5 + 0.48 * S);
    animGroup.add(step1, step2);

    // 2. Main tapered stone walls, dado skirt, cornice & chunky corner quoins
    const wallMesh = markNamedPart(makeMesh('colony_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.08 * S, 2, 2.4, L.wallTaper), matStone));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDado = makeMesh('colony_stone_dado', makeRoundedBox(L.wallW + 0.14 * S, 0.62 * S, L.wallD + 0.14 * S, 0.05 * S, 2, 2.45, 0.97), matStoneDark);
    stoneDado.position.set(0, wallBaseY + 0.30 * S, 0);
    animGroup.add(stoneDado);

    const topWallW = L.wallW * L.wallTaper;
    const topWallD = L.wallD * L.wallTaper;
    const cornice = makeMesh('colony_eave_cornice', bakeConvexEdgeHighlight(makeRoundedBox(topWallW + 0.18 * S, 0.16 * S, topWallD + 0.18 * S, 0.03 * S, 2, 2.5)), matTimber);
    cornice.position.set(0, wallBaseY + L.wallH - 0.05 * S, 0);
    animGroup.add(cornice);

    const quoinWideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.34 * S, 0.28 * S, 0.04 * S, 2, 2.45));
    const quoinTallGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, 0.36 * S, 0.04 * S, 2, 2.45));
    const quoinHeights = [0.84 * S, 1.32 * S, 1.80 * S];
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            quoinHeights.forEach((qh, qi) => {
                const tH = qh / L.wallH;
                const tap = 1 - (1 - L.wallTaper) * tH;
                const geo = qi % 2 === 0 ? quoinWideGeo : quoinTallGeo;
                const qm = makeMesh(`colony_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${qi + 1}`, geo, qi % 2 === 0 ? matStoneDark : matStone);
                qm.position.set(sx * (L.wallW * 0.5 * tap - 0.04 * S), wallBaseY + qh, sz * (L.wallD * 0.5 * tap - 0.04 * S));
                qm.rotation.y = (rand() - 0.5) * 0.04;
                animGroup.add(qm);
            });
        }
    }
    quoinWideGeo.dispose(); quoinTallGeo.dispose();

    // 3. Thick flared roof, ridge beam, turned finials & watertight gables
    const roofBaseY = wallBaseY + L.wallH - 0.07 * S;
    const roofMesh = markNamedPart(makeMesh('colony_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('colony_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.10 * S, 0.07 * S], [0.055 * S, 0.14 * S],
        [0.085 * S, 0.22 * S], [0.04 * S, 0.30 * S], [0, 0.34 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`colony_ridge_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matStoneDark);
        fin.position.set(sgn * (L.roofW * 0.5 + 0.02 * S), roofBaseY + L.pitchH + 0.14 * S, 0);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const gHalfD = topWallD * 0.49;
    const gablePts = [[-gHalfD, -0.04 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(topWallW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.04 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.22 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const gableBeamGeo = makeRoundedBox(0.14 * S, 0.16 * S, topWallD * 0.72, 0.025 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`colony_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matStone);
        g.position.set(sgn * (topWallW * 0.5 - 0.10 * S), roofBaseY, 0);
        const gb = makeMesh(`colony_gable_beam_${sgn > 0 ? 'l' : 'r'}`, gableBeamGeo, matTimber);
        gb.position.set(sgn * (topWallW * 0.5 + 0.02 * S), roofBaseY + L.pitchH * 0.36, 0);
        animGroup.add(g, gb);
    }
    gableGeo.dispose(); gableBeamGeo.dispose();

    // 4. Optional front dormer window assembly (structure knob: roofStyle === 'steep_dormer')
    if (isSteep) {
        const dormX = 0.62 * S;
        const dormY = roofBaseY + L.pitchH * 0.44;
        const dormZ = L.roofD * 0.28;
        const dormBody = markNamedPart(makeMesh('colony_dormer_body', makeRoundedBox(0.96 * S, 0.92 * S, 1.15 * S, 0.04 * S, 2, 2.5), matStone));
        dormBody.position.set(dormX, dormY, dormZ - 0.24 * S);
        const dormRoof = makeMesh('colony_dormer_roof', makeFlaredRoof(1.22 * S, 0.56 * S, 1.38 * S, 0.11 * S, 0.04 * S, { ridgeAxis: 'z' }), matRoof);
        dormRoof.position.set(dormX, dormY + 0.40 * S, dormZ - 0.18 * S);
        const dormFrame = makeMesh('colony_dormer_frame', makeRecessedPanel(0.64 * S, 0.66 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.015 * S), matTimber);
        dormFrame.position.set(dormX, dormY + 0.02 * S, dormZ + 0.34 * S);
        const dormGlass = makeMesh('colony_dormer_glass', makeRoundedBox(0.48 * S, 0.50 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
        dormGlass.position.set(dormX, dormY + 0.02 * S, dormZ + 0.36 * S);
        const dormSill = makeMesh('colony_dormer_sill', makeRoundedBox(0.76 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5), matStoneDark);
        dormSill.position.set(dormX, dormY - 0.34 * S, dormZ + 0.37 * S);
        animGroup.add(dormBody, dormRoof, dormFrame, dormGlass, dormSill);
    }

    // 5. Recessed front door, timber porch canopy, sconce lantern & heraldic lintel plaque
    const doorFrame = markNamedPart(makeMesh('colony_front_door_frame', makeRecessedPanel(1.12 * S, 1.76 * S, 0.28 * S, 0.12 * S, 0.18 * S, 0.022 * S), matStoneDark));
    doorFrame.position.set(doorX, wallBaseY + 0.88 * S, L.wallD * 0.5 + 0.05 * S);
    const doorLeaf = makeMesh('colony_front_door_leaf', makeRoundedBox(0.84 * S, 1.50 * S, 0.08 * S, 0.02 * S, 1, 2.5), matTimber);
    doorLeaf.position.set(doorX, wallBaseY + 0.86 * S, L.wallD * 0.5 + 0.06 * S);
    const doorHandle = makeMesh('colony_door_handle', makeRoundedBox(0.08 * S, 0.16 * S, 0.08 * S, 0.025 * S, 1, 2.4), matBrass);
    doorHandle.position.set(doorX + 0.28 * S, wallBaseY + 0.84 * S, L.wallD * 0.5 + 0.12 * S);
    animGroup.add(doorFrame, doorLeaf, doorHandle);

    const porchRoof = makeMesh('colony_porch_canopy', makeRoundedBox(1.58 * S, 0.13 * S, 0.78 * S, 0.03 * S, 2, 2.4), matRoof);
    porchRoof.position.set(doorX, wallBaseY + 1.92 * S, L.wallD * 0.5 + 0.36 * S);
    porchRoof.rotation.x = 0.26;
    animGroup.add(porchRoof);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`colony_porch_brace_${sgn > 0 ? 'l' : 'r'}`, [doorX + sgn * 0.60 * S, wallBaseY + 1.42 * S, L.wallD * 0.5 - 0.02 * S], [doorX + sgn * 0.60 * S, wallBaseY + 1.83 * S, L.wallD * 0.5 + 0.62 * S], 0.048 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    const lanternX = doorX - 0.76 * S;
    const lanternY = wallBaseY + 1.56 * S;
    const lanternZ = L.wallD * 0.5 + 0.22 * S;
    makeStrutBetween('colony_sconce_arm', [lanternX, lanternY + 0.16 * S, L.wallD * 0.5 - 0.03 * S], [lanternX, lanternY + 0.16 * S, lanternZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const sconceCap = makeMesh('colony_sconce_cap', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.08 * S, 0.08 * S], [0, 0.12 * S]], 8), matIron);
    sconceCap.position.set(lanternX, lanternY + 0.06 * S, lanternZ);
    const sconceCore = makeMesh('colony_sconce_glow', makeRoundedBox(0.13 * S, 0.18 * S, 0.13 * S, 0.03 * S, 1, 2.4), matGlow, false);
    sconceCore.position.set(lanternX, lanternY - 0.03 * S, lanternZ);
    const sconceBase = makeMesh('colony_sconce_base', makeRoundedBox(0.15 * S, 0.05 * S, 0.15 * S, 0.015 * S, 1, 2.5), matBrass);
    sconceBase.position.set(lanternX, lanternY - 0.13 * S, lanternZ);
    animGroup.add(sconceCap, sconceCore, sconceBase);

    const crestMat = makeCanvasDecal('mat_colony_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.stoneDark, primaryColor: '#E6B84C', accentColor: pal.accent });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('colony_lintel_crest', doorFrame, crestMat, [0.44 * S, 0.44 * S], { face: '+z', offsetUV: [0, 0.62 * S], surfaceOffset: 0.012 * S, parent: animGroup });

    // 6. Four-sided recessed windows with shutters & front planter box (360-deg detail)
    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.88 * S, 0.20 * S, 0.09 * S, 0.11 * S, 0.018 * S);
    const winGlassGeo = makeRoundedBox(0.62 * S, 0.66 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.98 * S, 0.10 * S, 0.26 * S, 0.025 * S, 1, 2.5);
    const shutterGeo = makeRoundedBox(0.24 * S, 0.80 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    const winY = wallBaseY + 1.44 * S;
    const taperWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const winConfigs = [
        { id: 1, x: 0.96 * S, y: winY, z: L.wallD * 0.5 * taperWin + 0.03 * S, ry: 0, tilt: -slopeZ, shutters: true },
        { id: 2, x: -0.78 * S, y: winY, z: -(L.wallD * 0.5 * taperWin + 0.03 * S), ry: Math.PI, tilt: -slopeZ, shutters: true },
        { id: 3, x: 0.82 * S, y: winY, z: -(L.wallD * 0.5 * taperWin + 0.03 * S), ry: Math.PI, tilt: -slopeZ, shutters: false },
        { id: 4, x: -(L.wallW * 0.5 * taperWin + 0.03 * S), y: winY, z: 0.18 * S, ry: -Math.PI * 0.5, tilt: -slopeX, shutters: true }
    ];
    for (const wc of winConfigs) {
        const wf = makeMesh(`colony_win_frame_${wc.id}`, winFrameGeo, matTimber);
        wf.position.set(wc.x, wc.y, wc.z);
        wf.rotation.set(0, wc.ry, 0);
        wf.rotateX(wc.tilt);
        const wg = makeMesh(`colony_win_glass_${wc.id}`, winGlassGeo, matGlow, false);
        wg.position.set(wc.x + Math.sin(wc.ry) * 0.02 * S, wc.y, wc.z + Math.cos(wc.ry) * 0.02 * S);
        wg.rotation.set(0, wc.ry, 0);
        wg.rotateX(wc.tilt);
        const ws = makeMesh(`colony_win_sill_${wc.id}`, sillGeo, matStoneDark);
        ws.position.set(wc.x + Math.sin(wc.ry) * 0.05 * S, wc.y - 0.45 * S, wc.z + Math.cos(wc.ry) * 0.05 * S);
        ws.rotation.y = wc.ry;
        animGroup.add(wf, wg, ws);
        if (wc.shutters) {
            for (const ss of [-1, 1]) {
                const sh = makeMesh(`colony_shutter_${wc.id}_${ss > 0 ? 'l' : 'r'}`, shutterGeo, matAccent);
                const perpX = Math.cos(wc.ry) * ss * 0.54 * S;
                const perpZ = -Math.sin(wc.ry) * ss * 0.54 * S;
                sh.position.set(wc.x + perpX + Math.sin(wc.ry) * 0.04 * S, wc.y, wc.z + perpZ + Math.cos(wc.ry) * 0.04 * S);
                sh.rotation.y = wc.ry + ss * 0.24;
                animGroup.add(sh);
            }
        }
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose(); shutterGeo.dispose();

    // 7. Back masonry buttresses, rain barrel & plinth cloud-puff shrubs
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 1.42 * S, 0.38 * S, 0.04 * S, 2, 2.45, 0.72));
    for (const [bi, bx] of [[1, -L.wallW * 0.38], [2, L.wallW * 0.36]]) {
        const bt = makeMesh(`colony_back_buttress_${bi}`, buttressGeo, matStoneDark);
        bt.position.set(bx, wallBaseY + 0.70 * S, -(L.wallD * 0.5 + 0.08 * S));
        animGroup.add(bt);
    }
    buttressGeo.dispose();

    const barrelGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.29 * S, 0.22 * S], [0.30 * S, 0.42 * S],
        [0.27 * S, 0.62 * S], [0.24 * S, 0.72 * S], [0, 0.72 * S]
    ], 12);
    const rainBarrel = markNamedPart(makeMesh('colony_rain_barrel', barrelGeo, matTimber));
    rainBarrel.position.set(-(L.wallW * 0.5 + 0.36 * S), wallBaseY - 0.01 * S, -L.wallD * 0.34);
    const barrelHoop = makeMesh('colony_barrel_hoop', makeRoundedBox(0.62 * S, 0.06 * S, 0.62 * S, 0.025 * S, 1, 2.5), matIron);
    barrelHoop.position.set(-(L.wallW * 0.5 + 0.36 * S), wallBaseY + 0.42 * S, -L.wallD * 0.34);
    animGroup.add(rainBarrel, barrelHoop);
    barrelGeo.dispose();

    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.28, scaleY: 0.80, scaleZ: 1.12 });
    const shrubCoords = [
        [1, 1.38 * S, L.wallD * 0.5 + 0.34 * S],
        [2, -1.52 * S, L.wallD * 0.5 + 0.32 * S],
        [3, 0.04 * S, -(L.wallD * 0.5 + 0.34 * S)]
    ];
    for (const [si, sx, sz] of shrubCoords) {
        const sh = makeMesh(`colony_shrub_${si}`, bushGeo, matFoliage);
        sh.position.set(sx, wallBaseY + 0.16 * S, sz);
        sh.rotation.y = si * 1.1;
        animGroup.add(sh);
    }
    bushGeo.dispose();

    // 8. Hero asymmetric extensions: tall stone hearth chimney (-X, -Z) & firewood lean-to shed (+X)
    if (hasChimneyAndShed) {
        const chimX = -L.wallW * 0.28;
        const chimZ = -L.wallD * 0.22;
        const chimH = L.wallH + L.pitchH + 0.56 * S;
        const chimney = markNamedPart(makeMesh('colony_stone_chimney', makeRoundedBox(0.74 * S, chimH, 0.74 * S, 0.05 * S, 2, 2.45, 0.86), matStoneDark));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCorbel = makeMesh('colony_chimney_corbel', makeRoundedBox(0.88 * S, 0.18 * S, 0.88 * S, 0.04 * S, 2, 2.5), matStone);
        chimCorbel.position.set(chimX, wallBaseY + chimH + 0.04 * S, chimZ);
        const chimPotGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.14 * S, 0.24 * S], [0.17 * S, 0.30 * S], [0, 0.30 * S]], 10);
        const chimPot = makeMesh('colony_chimney_pot', chimPotGeo, matAccent);
        chimPot.position.set(chimX, wallBaseY + chimH + 0.12 * S, chimZ);
        animGroup.add(chimney, chimCorbel, chimPot);
        chimPotGeo.dispose();

        const shedZ = -0.10 * S;
        const shedOuterX = L.wallW * 0.5 + L.shedW;
        const shedMidX = L.wallW * 0.5 + L.shedW * 0.5;
        const shedRoof = markNamedPart(makeMesh('colony_firewood_shed_roof', makeRoundedBox(L.shedW + 0.26 * S, 0.11 * S, L.shedD + 0.18 * S, 0.025 * S, 2, 2.45), matRoof));
        shedRoof.position.set(shedMidX + 0.04 * S, wallBaseY + L.shedH, shedZ);
        shedRoof.rotation.z = -0.26;
        animGroup.add(shedRoof);

        for (const sz of [-1, 1]) {
            const pz = shedZ + sz * (L.shedD * 0.44);
            makeStrutBetween(`colony_shed_post_${sz > 0 ? 'f' : 'b'}`, [shedOuterX - 0.06 * S, wallBaseY - 0.02 * S, pz], [shedOuterX - 0.06 * S, wallBaseY + L.shedH - 0.10 * S, pz], 0.055 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        }

        const logGeo = makeLatheProfile([[0, -0.24 * S], [0.095 * S, -0.24 * S], [0.10 * S, 0], [0.095 * S, 0.24 * S], [0, 0.24 * S]], 8);
        const logOffsets = [
            [-0.42 * S, 0.10 * S], [-0.14 * S, 0.10 * S], [0.14 * S, 0.10 * S], [0.42 * S, 0.10 * S],
            [-0.28 * S, 0.27 * S], [0.00 * S, 0.27 * S], [0.28 * S, 0.27 * S]
        ];
        logOffsets.forEach(([dz, dy], li) => {
            const log = makeMesh(`colony_firewood_log_${li + 1}`, logGeo, matTimber);
            log.position.set(shedMidX - 0.02 * S, wallBaseY + dy, shedZ + dz);
            log.rotation.z = Math.PI * 0.5;
            log.rotation.y = (rand() - 0.5) * 0.08;
            animGroup.add(log);
        });
        logGeo.dispose();

        const signX = L.wallW * 0.5 * L.wallTaper;
        const signY = wallBaseY + 2.02 * S;
        const signZ = L.wallD * 0.36;
        makeStrutBetween('colony_sign_bracket', [signX - 0.04 * S, signY, signZ], [signX + 0.62 * S, signY, signZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('colony_hanging_sign', makeRoundedBox(0.52 * S, 0.40 * S, 0.08 * S, 0.02 * S, 2, 2.5), matTimber));
        signBoard.position.set(signX + 0.34 * S, signY - 0.38 * S, signZ);
        animGroup.add(signBoard);
        for (const dx of [-0.14 * S, 0.14 * S]) {
            makeStrutBetween(`colony_sign_chain_${dx > 0 ? 'o' : 'i'}`, [signX + 0.34 * S + dx, signY, signZ], [signX + 0.34 * S + dx, signY - 0.18 * S, signZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }
    }

    // 9. Standard architectural sockets & analytical physics colliders
    addSocket('front_entry', animGroup, [doorX, wallBaseY, L.wallD * 0.5 + 0.32 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0.96 * S, wallBaseY + 2.08 * S, L.wallD * 0.5 * L.wallTaper + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill_1', animGroup, [0.96 * S, winY - 0.40 * S, L.wallD * 0.5 * taperWin + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(plinth, { name: 'col_colony_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallMesh, { name: 'col_colony_walls', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_colony_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}