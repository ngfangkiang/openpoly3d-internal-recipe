// Asset: wild_west_timber_saloon | Pack: wild_west | OpenPoly3D V1.0 Recipe
// Two-Story Timber Saloon with Balcony, Articulated Batwing Doors & False-Front Marquee

export const meta = {
    id: 'wild_west_timber_saloon',
    name: 'Two-Story Timber Saloon with Balcony',
    pack: 'wild_west',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'swinging_doors', 'equippable_sockets'],
    sceneTags: ['building', 'saloon', 'wild_west', 'timber', 'balcony', 'frontier', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frontier_cedar', options: ['frontier_cedar', 'redrock_saloon', 'sunbleached_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.0, min: 4.4, max: 5.6, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'false_front', options: ['false_front', 'stepped_parapet', 'gabled_frontier'] },
        hasPorchProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Frontier Cedar Saloon',
            values: { colorway: 'frontier_cedar', accentColor: '', footprintWidth: 5.0, roofStyle: 'false_front', hasPorchProps: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Trailside Outpost',
            values: { colorway: 'sunbleached_pine', accentColor: '', footprintWidth: 4.4, roofStyle: 'gabled_frontier', hasPorchProps: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Boomtown Grand Saloon',
            values: { colorway: 'redrock_saloon', accentColor: '', footprintWidth: 5.6, roofStyle: 'stepped_parapet', hasPorchProps: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Saloon',
            values: { colorway: 'frontier_cedar', accentColor: '#FF9E2C', footprintWidth: 5.0, roofStyle: 'stepped_parapet', hasPorchProps: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Redrock Gable Tavern',
            values: { colorway: 'redrock_saloon', accentColor: '#FFB84D', footprintWidth: 5.3, roofStyle: 'gabled_frontier', hasPorchProps: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['wild_west_sheriff_office', 'wild_west_stagecoach', 'wild_west_water_tower', 'wild_west_hitching_trough'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        mountPivotAtLocal, makeOffsetGroup,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frontier_cedar', 'redrock_saloon', 'sunbleached_pine'], 'frontier_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.4, 5.6, 5.0);
    const roofStyle = pick(options.roofStyle, ['false_front', 'stepped_parapet', 'gabled_frontier'], 'false_front');
    const hasPorchProps = options.hasPorchProps !== undefined ? Boolean(options.hasPorchProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasPorchProps, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        frontier_cedar: {
            wall: '#A96D3E', darkWood: '#5D391F', trim: '#EAD6B3', roof: '#4D423A',
            sand: '#C9A474', accentRed: '#9E3830', glow: '#FF9E2C'
        },
        redrock_saloon: {
            wall: '#9A4B38', darkWood: '#4E2C1A', trim: '#F0DEC0', roof: '#3E3A3C',
            sand: '#C48E65', accentRed: '#C93B4B', glow: '#FFB03B'
        },
        sunbleached_pine: {
            wall: '#BC9566', darkWood: '#6B4C30', trim: '#F4EAD6', roof: '#5A554E',
            sand: '#D4B688', accentRed: '#8F4632', glow: '#FFAD33'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.frontier_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = footprintWidth * S;
    const wallD = 3.55 * S;
    const porchD = 1.32 * S;
    const plinthH = 0.24 * S;
    const wallBaseY = plinthH - 0.02 * S;
    const floor1H = 2.22 * S;
    const floor2H = 1.96 * S;
    const porchTopY = wallBaseY + 0.16 * S;
    const balconyFloorY = wallBaseY + floor1H;
    const roofBaseY = balconyFloorY + floor2H - 0.06 * S;
    const pitchH = 1.38 * S;
    const roofW = wallW + 0.64 * S;
    const roofD = wallD + 0.68 * S;
    const roofSag = Math.min(0.08, roleProfile.roofSag || 0.06) * S;

    const L = strictLayout({
        S,
        plinthW: wallW + 1.48 * S,
        plinthH,
        plinthD: wallD + porchD + 1.25 * S,
        plinthCenterZ: 0.42 * S,
        wallW,
        wallD,
        wallBaseY,
        floor1H,
        floor2H,
        wall2W: wallW - 0.12 * S,
        wall2D: wallD - 0.12 * S,
        porchD,
        porchW: wallW + 0.24 * S,
        porchTopY,
        porchFrontZ: wallD * 0.5 + porchD,
        balconyFloorY,
        balconyFrontZ: wallD * 0.5 + porchD - 0.06 * S,
        roofBaseY,
        roofW,
        roofD,
        pitchH,
        roofThick: 0.15 * S,
        roofSag,
        roofRidgeTopY: roofBaseY + pitchH + 0.16 * S,
        parapetZ: wallD * 0.5 - 0.12 * S,
        chimneyX: -wallW * 0.32,
        chimneyZ: -wallD * 0.20,
        rChimney: 0.14 * S,
        rBarrel: 0.22 * S,
        rLantern: 0.095 * S,
        smooth: roleProfile.smoothness || 2.42
    });

    const matSand = makeMat('mat_saloon_plinth', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matWall = makeMat('mat_saloon_wall', 'wood_natural', { color: pal.wall, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
    const matDarkWood = makeMat('mat_saloon_timber', 'wood_natural', { color: pal.darkWood, roughness: 0.72, metalness: 0.03, weathering: 'subtle' });
    const matTrim = makeMat('mat_saloon_trim', 'secondary_trim', { color: pal.trim, roughness: 0.66, metalness: 0.03 });
    const matRoof = makeMat('mat_saloon_roof', 'primary_surface', { color: pal.roof, roughness: 0.80, metalness: 0.04, microKind: 'roof_tiles' });
    const matAccent = makeMat('mat_saloon_accent', 'cloth_accent', { color: pal.accentRed, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_saloon_iron', 'metal_hardware', { color: '#353B42', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_saloon_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matWater = makeMat('mat_saloon_water', 'glass_clear', { color: '#4E8EA8', roughness: 0.12, metalness: 0.12 });
    const matCactus = makeMat('mat_saloon_cactus', 'primary_surface', { color: '#4B8B4A', roughness: 0.64, metalness: 0.02 });
    const matTerracotta = makeMat('mat_saloon_pot', 'stone_mineral', { color: '#B55B3A', roughness: 0.84, metalness: 0.02 });
    const matInteriorDark = makeMat('mat_saloon_vestibule', 'secondary_trim', { color: '#2B1B12', roughness: 0.88, metalness: 0.02 });
    const matGlow = makeMat('mat_saloon_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frontier_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_saloon_plinth) matByName.mat_saloon_plinth.color.set(p.sand);
        if (matByName.mat_saloon_wall) matByName.mat_saloon_wall.color.set(p.wall);
        if (matByName.mat_saloon_timber) matByName.mat_saloon_timber.color.set(p.darkWood);
        if (matByName.mat_saloon_trim) matByName.mat_saloon_trim.color.set(p.trim);
        if (matByName.mat_saloon_roof) matByName.mat_saloon_roof.color.set(p.roof);
        if (matByName.mat_saloon_accent) matByName.mat_saloon_accent.color.set(p.accentRed);
        if (matByName.mat_saloon_window_glow) {
            matByName.mat_saloon_window_glow.color.set(g);
            setDayEmissive(matByName.mat_saloon_window_glow, g, 0.18);
            setNightEmissive(matByName.mat_saloon_window_glow, g, 1.48);
        }
    });

    // 1. Plinth & Front Timber Boardwalk Porch
    const plinthMesh = markNamedPart(makeMesh('saloon_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, L.smooth), matSand));
    plinthMesh.position.set(0, L.plinthH * 0.5, L.plinthCenterZ);
    animGroup.add(plinthMesh);

    const porchDeck = markNamedPart(makeMesh('saloon_porch_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.porchW, 0.18 * S, L.porchD + 0.12 * S, 0.03 * S, 2, 2.5)), matDarkWood));
    porchDeck.position.set(0, L.wallBaseY + 0.08 * S, L.wallD * 0.5 + L.porchD * 0.5 - 0.04 * S);
    animGroup.add(porchDeck);

    const stepW = 1.66 * S;
    const step1 = makeMesh('porch_step_lower', makeRoundedBox(stepW + 0.08 * S, 0.085 * S, 0.34 * S, 0.02 * S, 1, 2.5), matDarkWood);
    step1.position.set(0, L.wallBaseY + 0.042 * S, L.porchFrontZ + 0.22 * S);
    const step2 = makeMesh('porch_step_upper', makeRoundedBox(stepW, 0.085 * S, 0.24 * S, 0.02 * S, 1, 2.5), matDarkWood);
    step2.position.set(0, L.wallBaseY + 0.12 * S, L.porchFrontZ + 0.09 * S);
    animGroup.add(step1, step2);

    // 2. Two-Story Tapered Timber Main Massing
    const wall1Mesh = markNamedPart(makeMesh('saloon_ground_floor', makeRoundedBox(L.wallW, L.floor1H, L.wallD, 0.05 * S, 2, 2.48, 0.96), matWall));
    wall1Mesh.position.set(0, L.wallBaseY + L.floor1H * 0.5, 0);
    animGroup.add(wall1Mesh);

    const dadoBase = makeMesh('saloon_ground_dado', makeRoundedBox(L.wallW + 0.08 * S, 0.44 * S, L.wallD + 0.08 * S, 0.04 * S, 2, 2.5), matDarkWood);
    dadoBase.position.set(0, L.wallBaseY + 0.22 * S, 0);
    animGroup.add(dadoBase);

    const beltCornice = makeMesh('saloon_story_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.14 * S, 0.16 * S, L.wallD + 0.14 * S, 0.03 * S, 2, 2.5)), matDarkWood);
    beltCornice.position.set(0, L.balconyFloorY - 0.04 * S, 0);
    animGroup.add(beltCornice);

    const wall2Mesh = markNamedPart(makeMesh('saloon_upper_floor', makeRoundedBox(L.wall2W, L.floor2H, L.wall2D, 0.05 * S, 2, 2.48, 0.95), matWall));
    wall2Mesh.position.set(0, L.balconyFloorY + L.floor2H * 0.5, 0);
    animGroup.add(wall2Mesh);

    // Corner Timber Quoin Posts (Stories 1 & 2)
    const cornerPost1Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.floor1H + 0.02 * S, 0.20 * S, 0.025 * S, 1, 2.6));
    const cornerPost2Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.floor2H + 0.02 * S, 0.18 * S, 0.025 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p1 = makeMesh(`corner_post_f1_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPost1Geo, matDarkWood);
            p1.position.set(sx * (L.wallW * 0.48), L.wallBaseY + L.floor1H * 0.5, sz * (L.wallD * 0.48));
            const p2 = makeMesh(`corner_post_f2_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPost2Geo, matDarkWood);
            p2.position.set(sx * (L.wall2W * 0.48), L.balconyFloorY + L.floor2H * 0.5, sz * (L.wall2D * 0.48));
            animGroup.add(p1, p2);
        }
    }
    cornerPost1Geo.dispose();
    cornerPost2Geo.dispose();

    // 3. Recessed Entrance Vestibule + Articulated Swinging Batwing Doors
    const doorVestibule = markNamedPart(makeMesh('saloon_entry_vestibule', makeRecessedPanel(1.38 * S, 1.88 * S, 0.34 * S, 0.12 * S, 0.24 * S, 0.02 * S), matDarkWood));
    doorVestibule.position.set(0, L.porchTopY + 0.92 * S, L.wallD * 0.5 + 0.06 * S);
    animGroup.add(doorVestibule);

    const vestibuleBack = makeMesh('saloon_vestibule_interior', makeRoundedBox(1.12 * S, 1.62 * S, 0.04 * S, 0.01 * S, 1, 2.6), matInteriorDark, false);
    vestibuleBack.position.set(0, L.porchTopY + 0.90 * S, L.wallD * 0.5 - 0.04 * S);
    animGroup.add(vestibuleBack);

    const transomGlow = makeMesh('saloon_entry_transom', makeRoundedBox(1.06 * S, 0.26 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    transomGlow.position.set(0, L.porchTopY + 1.64 * S, L.wallD * 0.5 + 0.02 * S);
    animGroup.add(transomGlow);

    const doorHingeY = L.porchTopY + 0.88 * S;
    const doorHingeZ = L.wallD * 0.5 + 0.16 * S;
    const doorLeafW = 0.50 * S;
    const doorLeafH = 1.02 * S;
    const batwingPts = [
        [0, -doorLeafH * 0.5],
        [doorLeafW, -doorLeafH * 0.5],
        [doorLeafW, doorLeafH * 0.36],
        [doorLeafW * 0.72, doorLeafH * 0.48],
        [doorLeafW * 0.28, doorLeafH * 0.5],
        [0, doorLeafH * 0.46]
    ];
    const slatGeo = makeRoundedBox(doorLeafW * 0.72, 0.055 * S, 0.075 * S, 0.01 * S, 1, 2.5);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const doorPivot = mountPivotAtLocal(`door_${side}_pivot`, animGroup, [sgn * 0.53 * S, doorHingeY, doorHingeZ], {
            role: 'saloon_batwing_door',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-80, 80] }
        });
        const doorOff = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, sgn * -0.14, 0] });
        const leafPts = batwingPts.map(([u, v]) => [sgn > 0 ? -u : u, v]);
        const leafGeo = makeBeveledExtrude(leafPts, 0.055 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.015 * S });
        const leafMesh = markNamedPart(makeMesh(`saloon_batwing_${side}`, leafGeo, matWall));
        doorOff.add(leafMesh);
        for (let si = 0; si < 4; si++) {
            const slat = makeMesh(`batwing_slat_${side}_${si}`, slatGeo, matDarkWood);
            slat.position.set(-sgn * doorLeafW * 0.5, (-0.24 + si * 0.15) * S, 0);
            slat.rotation.x = 0.26;
            doorOff.add(slat);
        }
        const hingePin = makeMesh(`batwing_hinge_${side}`, makeRoundedBox(0.045 * S, 0.24 * S, 0.065 * S, 0.01 * S, 1, 2.5), matBrass);
        hingePin.position.set(-sgn * 0.02 * S, 0, 0);
        doorOff.add(hingePin);
    }
    slatGeo.dispose();

    // 4. Ground Porch Columns, Second-Story Balcony & Balustrade
    const porchPostXs = [-L.wallW * 0.46, -0.94 * S, 0.94 * S, L.wallW * 0.46];
    const porchPostZ = L.porchFrontZ - 0.14 * S;
    const porchPostH = L.balconyFloorY - L.porchTopY + 0.04 * S;
    const pColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, porchPostH, 0.16 * S, 0.025 * S, 1, 2.5));
    const pBaseGeo = makeRoundedBox(0.24 * S, 0.14 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    for (const [ci, px] of porchPostXs.entries()) {
        const col = makeMesh(`porch_column_${ci + 1}`, pColGeo, matDarkWood);
        col.position.set(px, L.porchTopY + porchPostH * 0.5 - 0.02 * S, porchPostZ);
        const colBase = makeMesh(`porch_col_base_${ci + 1}`, pBaseGeo, matTrim);
        colBase.position.set(px, L.porchTopY + 0.06 * S, porchPostZ);
        animGroup.add(col, colBase);
        makeStrutBetween(`porch_brace_z_${ci + 1}`, [px, L.balconyFloorY - 0.46 * S, porchPostZ], [px, L.balconyFloorY - 0.08 * S, porchPostZ - 0.36 * S], 0.035 * S, matDarkWood, { parent: animGroup, embed: 0.025 * S });
    }
    pColGeo.dispose();
    pBaseGeo.dispose();

    const balconyDeck = markNamedPart(makeMesh('saloon_balcony_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.porchW + 0.08 * S, 0.18 * S, L.porchD + 0.08 * S, 0.03 * S, 2, 2.5)), matDarkWood));
    balconyDeck.position.set(0, L.balconyFloorY + 0.02 * S, L.wallD * 0.5 + L.porchD * 0.5 - 0.05 * S);
    animGroup.add(balconyDeck);

    const balconyFascia = makeMesh('balcony_front_fascia', makeRoundedBox(L.porchW + 0.12 * S, 0.12 * S, 0.08 * S, 0.02 * S, 1, 2.5), matTrim);
    balconyFascia.position.set(0, L.balconyFloorY - 0.02 * S, L.balconyFrontZ + 0.04 * S);
    animGroup.add(balconyFascia);

    // Upper Veranda Posts (act as corner & mid structural newels — zero duplicate co-located posts)
    const upperPostH = L.floor2H - 0.12 * S;
    const upperPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, upperPostH, 0.14 * S, 0.02 * S, 1, 2.5));
    for (const [ui, px] of porchPostXs.entries()) {
        const up = makeMesh(`balcony_post_${ui + 1}`, upperPostGeo, matDarkWood);
        up.position.set(px, L.balconyFloorY + 0.08 * S + upperPostH * 0.5, porchPostZ);
        animGroup.add(up);
        makeStrutBetween(`balcony_brace_${ui + 1}`, [px, L.balconyFloorY + upperPostH - 0.34 * S, porchPostZ], [px, L.balconyFloorY + upperPostH - 0.02 * S, porchPostZ - 0.34 * S], 0.03 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });
    }
    upperPostGeo.dispose();

    // Balcony Balustrade Rails & Grounded Vertical Balusters (Front + Left/Right Returns)
    const railTopY = L.balconyFloorY + 0.86 * S;
    const railBotY = L.balconyFloorY + 0.22 * S;
    const frontRailSpan = L.wallW * 0.92;
    const frontTopRail = markNamedPart(makeMesh('balcony_rail_front_top', makeRoundedBox(frontRailSpan, 0.075 * S, 0.095 * S, 0.015 * S, 1, 2.5), matTrim));
    frontTopRail.position.set(0, railTopY, porchPostZ);
    const frontBotRail = makeMesh('balcony_rail_front_low', makeRoundedBox(frontRailSpan, 0.065 * S, 0.075 * S, 0.015 * S, 1, 2.5), matDarkWood);
    frontBotRail.position.set(0, railBotY, porchPostZ);
    animGroup.add(frontTopRail, frontBotRail);

    const balusterH = railTopY - (L.balconyFloorY + 0.08 * S);
    const balusterGeo = makeRoundedBox(0.055 * S, balusterH, 0.055 * S, 0.01 * S, 1, 2.5);
    const frontBays = [
        [-L.wallW * 0.46 + 0.18 * S, -0.94 * S - 0.18 * S],
        [-0.94 * S + 0.18 * S, 0.94 * S - 0.18 * S],
        [0.94 * S + 0.18 * S, L.wallW * 0.46 - 0.18 * S]
    ];
    let balIdx = 0;
    for (const [xA, xB] of frontBays) {
        const count = Math.max(2, Math.round((xB - xA) / (0.28 * S)));
        for (let k = 0; k <= count; k++) {
            const bx = xA + (k / count) * (xB - xA);
            const bal = makeMesh(`balcony_baluster_f_${++balIdx}`, balusterGeo, matTrim);
            bal.position.set(bx, L.balconyFloorY + 0.08 * S + balusterH * 0.5, porchPostZ);
            animGroup.add(bal);
        }
    }

    const sideRailLen = porchPostZ - L.wall2D * 0.5 + 0.04 * S;
    const sideRailCenterZ = (porchPostZ + L.wall2D * 0.5) * 0.5;
    const sideTopGeo = makeRoundedBox(0.085 * S, 0.075 * S, sideRailLen, 0.015 * S, 1, 2.5);
    const sideBotGeo = makeRoundedBox(0.065 * S, 0.065 * S, sideRailLen, 0.015 * S, 1, 2.5);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const sx = sgn * L.wallW * 0.46;
        const st = makeMesh(`balcony_rail_${side}_top`, sideTopGeo, matTrim);
        st.position.set(sx, railTopY, sideRailCenterZ);
        const sb = makeMesh(`balcony_rail_${side}_low`, sideBotGeo, matDarkWood);
        sb.position.set(sx, railBotY, sideRailCenterZ);
        animGroup.add(st, sb);
        for (let k = 1; k <= 3; k++) {
            const bz = L.wall2D * 0.5 + (k / 4) * (porchPostZ - L.wall2D * 0.5);
            const bSide = makeMesh(`balcony_baluster_${side}_${k}`, balusterGeo, matTrim);
            bSide.position.set(sx, L.balconyFloorY + 0.08 * S + balusterH * 0.5, bz);
            animGroup.add(bSide);
        }
    }
    balusterGeo.dispose();
    sideTopGeo.dispose();
    sideBotGeo.dispose();

    // Sloped Balcony Veranda Canopy Roof
    const verandaRoof = markNamedPart(makeMesh('saloon_balcony_canopy', makeRoundedBox(L.porchW + 0.24 * S, 0.13 * S, L.porchD + 0.34 * S, 0.03 * S, 2, 2.45), matRoof));
    verandaRoof.position.set(0, L.balconyFloorY + upperPostH + 0.14 * S, L.wallD * 0.5 + L.porchD * 0.5 + 0.02 * S);
    verandaRoof.rotation.x = 0.22;
    animGroup.add(verandaRoof);

    // 5. Main Flared Pitched Roof & Gable End Walls (ridgeAxis: 'x')
    const roofMesh = markNamedPart(makeMesh('saloon_main_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('saloon_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.18 * S, 0.20 * S, 0.03 * S, 2, 2.5)), matDarkWood);
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wall2D * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wall2W * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gMesh = makeMesh(`saloon_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWall);
        gMesh.position.set(sgn * (L.wall2W * 0.46), L.roofBaseY, 0);
        animGroup.add(gMesh);
    }
    gableGeo.dispose();

    // 6. Roof Style Variation & Iconic 512px SALOON Marquee Sign
    const saloonSignMat = makeCanvasDecal('mat_saloon_marquee_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: '#3D2414', primaryColor: '#E5B24C', accentColor: pal.accentRed });
        ctx2d.fillStyle = 'rgba(42, 22, 12, 0.86)';
        ctx2d.fillRect(w * 0.07, h * 0.16, w * 0.86, h * 0.68);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = Math.max(4, h * 0.03);
        ctx2d.strokeRect(w * 0.09, h * 0.20, w * 0.82, h * 0.60);
        ctx2d.fillStyle = '#FFF3D6';
        ctx2d.font = `900 ${Math.round(h * 0.42)}px Georgia, serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SALOON', w * 0.5, h * 0.52, w * 0.74);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12 });

    let marqueeHost = null;
    if (roofStyle === 'false_front' || roofStyle === 'stepped_parapet') {
        const parapetH = roofStyle === 'stepped_parapet' ? 1.52 * S : 1.32 * S;
        const parapetW = L.wall2W + 0.18 * S;
        const parapetY = L.roofBaseY + parapetH * 0.5 + 0.04 * S;
        const parapetWall = markNamedPart(makeMesh('saloon_false_front', bakeConvexEdgeHighlight(makeRoundedBox(parapetW, parapetH, 0.26 * S, 0.035 * S, 2, 2.5)), matWall));
        parapetWall.position.set(0, parapetY, L.parapetZ);
        animGroup.add(parapetWall);

        const corniceCap = makeMesh('saloon_parapet_cornice', bakeConvexEdgeHighlight(makeRoundedBox(parapetW + 0.24 * S, 0.18 * S, 0.42 * S, 0.03 * S, 2, 2.5)), matDarkWood);
        corniceCap.position.set(0, L.roofBaseY + parapetH + 0.08 * S, L.parapetZ + 0.04 * S);
        animGroup.add(corniceCap);

        const corbelGeo = makeRoundedBox(0.10 * S, 0.20 * S, 0.18 * S, 0.015 * S, 1, 2.5);
        for (let ci = -2; ci <= 2; ci++) {
            const corbel = makeMesh(`parapet_corbel_${ci + 3}`, corbelGeo, matTrim);
            corbel.position.set(ci * (parapetW * 0.20), L.roofBaseY + parapetH - 0.08 * S, L.parapetZ + 0.16 * S);
            animGroup.add(corbel);
        }
        corbelGeo.dispose();

        if (roofStyle === 'stepped_parapet') {
            const crownTier = markNamedPart(makeMesh('saloon_parapet_crown', bakeConvexEdgeHighlight(makeRoundedBox(parapetW * 0.56, 0.52 * S, 0.28 * S, 0.035 * S, 2, 2.5)), matAccent));
            crownTier.position.set(0, L.roofBaseY + parapetH + 0.36 * S, L.parapetZ);
            const crownCap = makeMesh('saloon_crown_cap', makeRoundedBox(parapetW * 0.64, 0.14 * S, 0.38 * S, 0.03 * S, 2, 2.5), matDarkWood);
            crownCap.position.set(0, L.roofBaseY + parapetH + 0.66 * S, L.parapetZ + 0.02 * S);
            animGroup.add(crownTier, crownCap);
            const finialGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.06 * S, 0.12 * S], [0.10 * S, 0.22 * S], [0.03 * S, 0.34 * S], [0, 0.38 * S]], 10);
            for (const sgn of [-1, 1]) {
                const fin = makeMesh(`parapet_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
                fin.position.set(sgn * (parapetW * 0.46), L.roofBaseY + parapetH + 0.16 * S, L.parapetZ + 0.02 * S);
                animGroup.add(fin);
            }
            finialGeo.dispose();
        }

        const signFrameW = Math.min(parapetW * 0.78, 3.15 * S);
        const signFrameH = 0.86 * S;
        marqueeHost = markNamedPart(makeMesh('saloon_marquee_board', bakeConvexEdgeHighlight(makeRoundedBox(signFrameW, signFrameH, 0.12 * S, 0.025 * S, 2, 2.5)), matDarkWood));
        marqueeHost.position.set(0, L.roofBaseY + parapetH * 0.54, L.parapetZ + 0.16 * S);
        animGroup.add(marqueeHost);
        mountSurfaceDecal('saloon_marquee_face', marqueeHost, saloonSignMat, [signFrameW * 0.90, signFrameH * 0.84], {
            face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
        });
    } else {
        const signFrameW = 2.45 * S;
        const signFrameH = 0.72 * S;
        marqueeHost = markNamedPart(makeMesh('saloon_marquee_board', bakeConvexEdgeHighlight(makeRoundedBox(signFrameW, signFrameH, 0.12 * S, 0.025 * S, 2, 2.5)), matDarkWood));
        marqueeHost.position.set(0, L.balconyFloorY + upperPostH + 0.56 * S, L.wall2D * 0.5 + 0.14 * S);
        animGroup.add(marqueeHost);
        mountSurfaceDecal('saloon_marquee_face', marqueeHost, saloonSignMat, [signFrameW * 0.90, signFrameH * 0.84], {
            face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
        });
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`gable_sign_strut_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.96 * S, L.balconyFloorY + upperPostH + 0.22 * S, L.wall2D * 0.5], [sgn * 0.96 * S, L.balconyFloorY + upperPostH + 0.56 * S, L.wall2D * 0.5 + 0.12 * S], 0.035 * S, matDarkWood, { parent: animGroup, embed: 0.025 * S });
        }
    }

    // 7. Windows, Balcony French Door & Back-3/4 Service Entry (Zero Z-Fighting)
    const balconyDoor = markNamedPart(makeMesh('saloon_balcony_door', makeRecessedPanel(1.16 * S, 1.56 * S, 0.22 * S, 0.09 * S, 0.12 * S, 0.02 * S), matDarkWood));
    balconyDoor.position.set(0, L.balconyFloorY + 0.88 * S, L.wall2D * 0.5 + 0.03 * S);
    const balconyDoorGlass = makeMesh('saloon_balcony_door_glass', makeRoundedBox(0.88 * S, 1.24 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    balconyDoorGlass.position.set(0, L.balconyFloorY + 0.88 * S, L.wall2D * 0.5 + 0.05 * S);
    const balconyDoorMullion = makeMesh('saloon_balcony_door_mullion', makeRoundedBox(0.06 * S, 1.28 * S, 0.05 * S, 0.01 * S, 1, 2.5), matTrim);
    balconyDoorMullion.position.set(0, L.balconyFloorY + 0.88 * S, L.wall2D * 0.5 + 0.08 * S);
    animGroup.add(balconyDoor, balconyDoorGlass, balconyDoorMullion);

    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.96 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.62 * S, 0.74 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.96 * S, 0.085 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const shutterGeo = makeRoundedBox(0.24 * S, 0.92 * S, 0.055 * S, 0.012 * S, 1, 2.5);

    const f1WinY = L.wallBaseY + 1.26 * S;
    const f2WinY = L.balconyFloorY + 1.04 * S;
    const winXOff = L.wallW * 0.30;
    const winList = [
        // Ground floor front flanking windows
        [1, -winXOff, f1WinY, L.wallD * 0.5 + 0.02 * S, 0, true],
        [2, winXOff, f1WinY, L.wallD * 0.5 + 0.02 * S, 0, true],
        // Upper floor front flanking windows
        [3, -winXOff * 0.96, f2WinY, L.wall2D * 0.5 + 0.02 * S, 0, true],
        [4, winXOff * 0.96, f2WinY, L.wall2D * 0.5 + 0.02 * S, 0, true],
        // Left & right side windows (stories 1 & 2)
        [5, L.wallW * 0.5 + 0.02 * S, f1WinY, 0.35 * S, Math.PI * 0.5, true],
        [6, -L.wallW * 0.5 - 0.02 * S, f1WinY, 0.35 * S, -Math.PI * 0.5, true],
        [7, L.wall2W * 0.5 + 0.02 * S, f2WinY, -0.25 * S, Math.PI * 0.5, true],
        [8, -L.wall2W * 0.5 - 0.02 * S, f2WinY, -0.25 * S, -Math.PI * 0.5, true],
        // Rear upper windows for 360° back-3/4 detail
        [9, -winXOff * 0.85, f2WinY, -L.wall2D * 0.5 - 0.02 * S, Math.PI, true],
        [10, winXOff * 0.85, f2WinY, -L.wall2D * 0.5 - 0.02 * S, Math.PI, false]
    ];
    for (const [wi, wx, wy, wz, ry, hasShutters] of winList) {
        const nx = Math.sin(ry), nz = Math.cos(ry);
        const tx = Math.cos(ry), tz = -Math.sin(ry);
        const wf = makeMesh(`saloon_win_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, wy, wz);
        wf.rotation.y = ry;
        const wg = makeMesh(`saloon_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + nx * 0.02 * S, wy, wz + nz * 0.02 * S);
        wg.rotation.y = ry;
        const ws = makeMesh(`saloon_win_sill_${wi}`, winSillGeo, matDarkWood);
        ws.position.set(wx + nx * 0.03 * S, wy - 0.48 * S, wz + nz * 0.03 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
        if (hasShutters) {
            for (const sgn of [-1, 1]) {
                const sh = makeMesh(`saloon_shutter_${wi}_${sgn > 0 ? 'l' : 'r'}`, shutterGeo, matAccent);
                sh.position.set(wx + tx * sgn * 0.54 * S + nx * 0.06 * S, wy, wz + tz * sgn * 0.54 * S + nz * 0.06 * S);
                sh.rotation.y = ry;
                animGroup.add(sh);
            }
        }
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winSillGeo.dispose();
    shutterGeo.dispose();

    // Rear Ground-Floor Service Door & Awning (Back-3/4 Storytelling)
    const rearDoor = makeMesh('saloon_rear_door', makeRecessedPanel(0.96 * S, 1.66 * S, 0.22 * S, 0.09 * S, 0.14 * S, 0.02 * S), matDarkWood);
    rearDoor.position.set(0.65 * S, L.wallBaseY + 0.84 * S, -L.wallD * 0.5 - 0.03 * S);
    rearDoor.rotation.y = Math.PI;
    const rearAwning = makeMesh('saloon_rear_awning', makeRoundedBox(1.36 * S, 0.10 * S, 0.58 * S, 0.025 * S, 2, 2.5), matRoof);
    rearAwning.position.set(0.65 * S, L.wallBaseY + 1.82 * S, -L.wallD * 0.5 - 0.26 * S);
    rearAwning.rotation.x = -0.26;
    animGroup.add(rearDoor, rearAwning);

    // 8. Hero Asymmetric Stovepipe Chimney & Hanging Corner Signboard
    const chimRoofY = L.roofBaseY + evalFlaredRoofY(L.chimneyX, L.chimneyZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
    const chimTopY = L.roofRidgeTopY + 0.62 * S;
    const chimH = chimTopY - (chimRoofY - 0.35 * S);
    const chimGeo = makeLatheProfile([
        [0, 0], [L.rChimney * 1.45, 0], [L.rChimney * 1.35, 0.14 * S],
        [L.rChimney, 0.18 * S], [L.rChimney, chimH - 0.16 * S],
        [L.rChimney * 1.18, chimH - 0.14 * S], [L.rChimney * 1.18, chimH - 0.08 * S],
        [L.rChimney * 0.92, chimH - 0.08 * S], [0, chimH - 0.08 * S]
    ], 12);
    const chimneyMesh = markNamedPart(makeMesh('saloon_stovepipe_chimney', chimGeo, matIron));
    chimneyMesh.position.set(L.chimneyX, chimRoofY - 0.35 * S, L.chimneyZ);
    animGroup.add(chimneyMesh);
    const chimCap = makeMesh('saloon_chimney_cap', makeLatheProfile([[0, 0], [L.rChimney * 1.65, 0], [L.rChimney * 1.55, 0.05 * S], [0, 0.18 * S]], 12), matIron);
    chimCap.position.set(L.chimneyX, chimTopY + 0.04 * S, L.chimneyZ);
    animGroup.add(chimCap);
    for (let k = 0; k < 3; k++) {
        const ang = (k / 3) * Math.PI * 2;
        makeStrutBetween(`chim_cap_pin_${k + 1}`, [L.chimneyX + Math.cos(ang) * L.rChimney * 0.8, chimTopY - 0.10 * S, L.chimneyZ + Math.sin(ang) * L.rChimney * 0.8], [L.chimneyX + Math.cos(ang) * L.rChimney * 1.1, chimTopY + 0.06 * S, L.chimneyZ + Math.sin(ang) * L.rChimney * 1.1], 0.015 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    }

    // Hanging Corner Iron Bracket Sign (Left Porch Corner — Twin Chains)
    const signArmX = L.wallW * 0.46;
    const signArmY = L.balconyFloorY - 0.30 * S;
    const signArmZ = porchPostZ;
    makeStrutBetween('hanging_sign_arm', [signArmX, signArmY, signArmZ], [signArmX + 0.68 * S, signArmY, signArmZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('hanging_sign_brace', [signArmX, signArmY - 0.28 * S, signArmZ], [signArmX + 0.36 * S, signArmY, signArmZ], 0.02 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const sideSignBoard = markNamedPart(makeMesh('saloon_hanging_sign', makeRoundedBox(0.52 * S, 0.36 * S, 0.075 * S, 0.018 * S, 2, 2.5), matTrim));
    sideSignBoard.position.set(signArmX + 0.38 * S, signArmY - 0.34 * S, signArmZ);
    animGroup.add(sideSignBoard);
    for (const dx of [-0.16 * S, 0.16 * S]) {
        makeStrutBetween(`hanging_sign_chain_${dx > 0 ? 'o' : 'i'}`, [signArmX + 0.38 * S + dx, signArmY, signArmZ], [signArmX + 0.38 * S + dx, signArmY - 0.16 * S, signArmZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    }

    // 9. Optional Porch, Plinth & Balcony Storytelling Props (Clamped Strictly Inside Plinth)
    if (hasPorchProps) {
        // Hitching Rail (Front-Left Plinth, safely inside bounds)
        const hitchX1 = L.wallW * 0.24;
        const hitchX2 = Math.min(L.plinthW * 0.5 - 0.32 * S, L.wallW * 0.48);
        const hitchZ = Math.min(L.plinthCenterZ + L.plinthD * 0.5 - 0.28 * S, L.porchFrontZ + 0.48 * S);
        const hitchH = 0.88 * S;
        const hPostGeo = makeRoundedBox(0.11 * S, hitchH, 0.11 * S, 0.02 * S, 1, 2.5);
        for (const [hi, hx] of [[1, hitchX1], [2, hitchX2]]) {
            const hp = makeMesh(`hitching_post_${hi}`, hPostGeo, matDarkWood);
            hp.position.set(hx, L.plinthH + hitchH * 0.5 - 0.03 * S, hitchZ);
            hp.rotation.z = (rand() - 0.5) * 0.04;
            animGroup.add(hp);
        }
        hPostGeo.dispose();
        makeStrutBetween('hitching_rail_bar', [hitchX1 - 0.14 * S, L.plinthH + hitchH - 0.14 * S, hitchZ], [hitchX2 + 0.14 * S, L.plinthH + hitchH - 0.14 * S, hitchZ], 0.042 * S, matWall, { parent: animGroup, embed: 0.02 * S });

        // Water Trough (Front-Right Plinth)
        const troughX = -L.wallW * 0.34;
        const troughZ = hitchZ;
        const troughMesh = markNamedPart(makeMesh('saloon_water_trough', makeRecessedPanel(1.06 * S, 0.42 * S, 0.46 * S, 0.07 * S, 0.28 * S, 0.018 * S, { upAxis: '+y' }), matDarkWood));
        troughMesh.position.set(troughX, L.plinthH + 0.19 * S, troughZ);
        const troughWater = makeMesh('saloon_trough_water', makeRoundedBox(0.88 * S, 0.04 * S, 0.30 * S, 0.01 * S, 1, 2.6), matWater, false);
        troughWater.position.set(troughX, L.plinthH + 0.31 * S, troughZ);
        animGroup.add(troughMesh, troughWater);

        // Pair of Oak Whiskey Barrels (Porch Right Corner)
        const barrelGeo = makeLatheProfile([
            [0, 0], [L.rBarrel * 0.84, 0], [L.rBarrel * 0.98, 0.18 * S],
            [L.rBarrel * 1.04, 0.34 * S], [L.rBarrel * 0.98, 0.50 * S],
            [L.rBarrel * 0.84, 0.66 * S], [0, 0.66 * S]
        ], 12);
        const hoopGeo = makeLatheProfile([
            [L.rBarrel * 0.98, 0], [L.rBarrel * 1.07, 0], [L.rBarrel * 1.07, 0.055 * S], [L.rBarrel * 0.98, 0.055 * S]
        ], 12);
        const barrelCoords = [
            [-L.wallW * 0.38, L.porchTopY - 0.01 * S, L.wallD * 0.5 + 0.42 * S],
            [-L.wallW * 0.38 + 0.46 * S, L.porchTopY - 0.01 * S, L.wallD * 0.5 + 0.36 * S]
        ];
        for (const [bi, [bx, by, bz]] of barrelCoords.entries()) {
            const bMesh = makeMesh(`saloon_barrel_${bi + 1}`, barrelGeo, matWall);
            bMesh.position.set(bx, by, bz);
            animGroup.add(bMesh);
            for (const hy of [0.16 * S, 0.46 * S]) {
                const hoop = makeMesh(`saloon_barrel_hoop_${bi + 1}_${hy > 0.3 * S ? 't' : 'b'}`, hoopGeo, matIron);
                hoop.position.set(bx, by + hy, bz);
                animGroup.add(hoop);
            }
        }
        barrelGeo.dispose();
        hoopGeo.dispose();

        // Twin Hanging Brass Porch Lanterns Flanking Entrance
        const lanBodyGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.72, 0.02 * S], [L.rLantern, 0.14 * S],
            [L.rLantern * 0.84, 0.24 * S], [0, 0.26 * S]
        ], 10);
        const lanCapGeo = makeLatheProfile([[0, 0], [L.rLantern * 1.35, 0], [L.rLantern * 0.35, 0.10 * S], [0, 0.12 * S]], 10);
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const lx = sgn * 0.94 * S;
            const lz = porchPostZ - 0.36 * S;
            const ly = L.balconyFloorY - 0.48 * S;
            makeStrutBetween(`porch_lantern_chain_${side}`, [lx, L.balconyFloorY - 0.04 * S, lz], [lx, ly + 0.30 * S, lz], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
            const lCore = makeMesh(`porch_lantern_core_${side}`, lanBodyGeo, matGlow, false);
            lCore.position.set(lx, ly, lz);
            const lCap = makeMesh(`porch_lantern_cap_${side}`, lanCapGeo, matBrass);
            lCap.position.set(lx, ly + 0.24 * S, lz);
            animGroup.add(lCore, lCap);
        }
        lanBodyGeo.dispose();
        lanCapGeo.dispose();

        // Balcony Asymmetric Supply Crate & Potted Desert Cactus
        const crateX = L.wallW * 0.34;
        const crateZ = L.wallD * 0.5 + 0.52 * S;
        const crateMesh = makeMesh('balcony_supply_crate', makeRoundedBox(0.56 * S, 0.46 * S, 0.48 * S, 0.025 * S, 1, 2.5), matWall);
        crateMesh.position.set(crateX, L.balconyFloorY + 0.32 * S, crateZ);
        crateMesh.rotation.y = 0.18;
        const potX = -L.wallW * 0.35;
        const potMesh = makeMesh('balcony_cactus_pot', makeLatheProfile([[0, 0], [0.14 * S, 0], [0.19 * S, 0.26 * S], [0.21 * S, 0.30 * S], [0, 0.30 * S]], 10), matTerracotta);
        potMesh.position.set(potX, L.balconyFloorY + 0.10 * S, crateZ);
        const cactusBlob = makeMesh('balcony_cactus', makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 0.92, scaleY: 1.55, scaleZ: 0.92 }), matCactus);
        cactusBlob.position.set(potX, L.balconyFloorY + 0.46 * S, crateZ);
        animGroup.add(crateMesh, potMesh, cactusBlob);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.porchTopY, L.porchFrontZ + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.roofRidgeTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wall2W * 0.34, L.balconyFloorY + 1.15 * S, L.wall2D * 0.5 + 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', animGroup, [L.chimneyX, chimTopY + 0.18 * S, L.chimneyZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_saloon_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([wall1Mesh, wall2Mesh, porchDeck, balconyDeck], { name: 'col_saloon_structure', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_saloon_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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