// Asset: farm_wooden_well | Pack: farm | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (2m farm grid locked) | Rig: rotary_mechanism (windlass rotor_pivot)
// Proportions: vinyl_chibi miniature farm diorama with stave well curb, flared shingle roof, rotary crank, bucket, lantern & trough

export const meta = {
    id: 'farm_wooden_well',
    name: 'Farm Wooden Well',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_crank', 'water_source', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['farm', 'well', 'wooden_well', 'rural', 'village', 'water', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'weathered_pine', 'red_barn_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wellRadius: { type: 'number', group: 'proportion', default: 0.52, min: 0.44, max: 0.58, step: 0.02 },
        roofHeight: { type: 'number', group: 'proportion', default: 1.88, min: 1.65, max: 2.15, step: 0.05 },
        hasLanternAndTrough: { type: 'boolean', group: 'structure', default: true },
        crankAngle: { type: 'number', group: 'state', default: 0.45, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Warm Oak Farm Well',
            values: { colorway: 'warm_oak', accentColor: '', wellRadius: 0.52, roofHeight: 1.88, hasLanternAndTrough: true, crankAngle: 0.45, nightMode: false }
        },
        compact_min: {
            label: 'Compact Pine Well',
            values: { colorway: 'weathered_pine', accentColor: '', wellRadius: 0.44, roofHeight: 1.65, hasLanternAndTrough: false, crankAngle: 0.15, nightMode: false }
        },
        grand_max: {
            label: 'Grand Cedar Homestead Well',
            values: { colorway: 'red_barn_cedar', accentColor: '', wellRadius: 0.58, roofHeight: 2.15, hasLanternAndTrough: true, crankAngle: 0.75, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Lit Night Well',
            values: { colorway: 'warm_oak', accentColor: '#FF9E2C', wellRadius: 0.54, roofHeight: 1.95, hasLanternAndTrough: true, crankAngle: 0.30, nightMode: true }
        },
        alt_silhouette: {
            label: 'Tall Open Cedar Well',
            values: { colorway: 'red_barn_cedar', accentColor: '#FF9E2C', wellRadius: 0.50, roofHeight: 2.05, hasLanternAndTrough: false, crankAngle: 0.85, nightMode: false }
        }
    },
    relatedAssets: ['farm_wooden_windmill', 'farm_red_barn', 'farm_hay_wagon', 'farm_crop_plot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeBeveledExtrude, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'weathered_pine', 'red_barn_cedar'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wellRadius = clamp(options.wellRadius, 0.44, 0.58, 0.52);
    const roofHeight = clamp(options.roofHeight, 1.65, 2.15, 1.88);
    const hasLanternAndTrough = options.hasLanternAndTrough !== undefined ? Boolean(options.hasLanternAndTrough) : true;
    const crankAngle = clamp(options.crankAngle, 0.0, 1.0, 0.45);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wellRadius, roofHeight, hasLanternAndTrough, crankAngle, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_oak: {
            wood: '#9C6B3F',
            darkWood: '#6E4726',
            roof: '#5A3A22',
            stone: '#7A828E',
            soil: '#785A3C',
            grass: '#56A846',
            water: '#3EA8C9',
            rope: '#D2B484',
            iron: '#3A414A',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        weathered_pine: {
            wood: '#A68B6A',
            darkWood: '#6B5A48',
            roof: '#4C5B66',
            stone: '#848C94',
            soil: '#705D46',
            grass: '#629E48',
            water: '#469FB8',
            rope: '#CBB896',
            iron: '#3E454E',
            brass: '#C99E52',
            glow: '#FFAE38'
        },
        red_barn_cedar: {
            wood: '#A44638',
            darkWood: '#632E24',
            roof: '#3F4A56',
            stone: '#767D87',
            soil: '#75563B',
            grass: '#52A344',
            water: '#38A2C6',
            rope: '#D7BC8C',
            iron: '#363C44',
            brass: '#DCA848',
            glow: '#FF9624'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.14;
    const apronTopY = plinthH + 0.04;
    const wellH = 0.62;
    const wellTopY = apronTopY + wellH;
    const postHalfSpan = Math.min(0.60, wellRadius + 0.03);
    const roofBaseY = roofHeight - 0.56;
    const pitchH = 0.56;
    const roofW = Math.min(1.76, postHalfSpan * 2 + 0.52);
    const roofD = Math.min(1.54, wellRadius * 2 + 0.40);
    const axleY = wellTopY + (roofBaseY - wellTopY) * 0.56;

    const L = strictLayout({
        tileSize: 2.0,
        plinthH,
        apronTopY,
        rWell: wellRadius,
        rApron: Math.min(0.84, wellRadius + 0.22),
        wellH,
        wellTopY,
        postHalfSpan,
        postW: 0.13,
        postH: roofBaseY - plinthH + 0.10,
        roofHeight,
        roofBaseY,
        pitchH,
        roofW,
        roofD,
        roofThick: 0.10,
        roofSag: Math.min(0.08, roleProfile.roofSag || 0.06),
        axleY,
        rDrum: 0.095,
        rBucketTop: 0.145,
        rBucketBot: 0.105,
        bucketH: 0.24,
        crankAngle,
        crankAngleRad: crankAngle * Math.PI * 2,
        hasLanternAndTrough: hasLanternAndTrough ? 1 : 0
    });

    const matSoil = makeMat('mat_well_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matGrass = makeMat('mat_well_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.84, metalness: 0.02
    });
    const matStone = makeMat('mat_well_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matWood = makeMat('mat_well_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_well_dark_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.75, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matRoof = makeMat('mat_well_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.56, metalness: 0.06, microKind: 'roof_tiles'
    });
    const matRope = makeMat('mat_well_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.86, metalness: 0.01, microKind: 'woven_basket'
    });
    const matIron = makeMat('mat_well_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_well_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWater = makeMat('mat_well_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.22,
        emissive: pal.water, emissiveIntensity: nightMode ? 0.28 : 0.06,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.water, nightEmissiveIntensity: 0.28
    });
    const matGlow = makeMat('mat_well_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_well_wood) matByName.mat_well_wood.color.set(p.wood);
        if (matByName.mat_well_dark_wood) matByName.mat_well_dark_wood.color.set(p.darkWood);
        if (matByName.mat_well_roof) matByName.mat_well_roof.color.set(p.roof);
        if (matByName.mat_well_stone) matByName.mat_well_stone.color.set(p.stone);
        if (matByName.mat_well_grass) matByName.mat_well_grass.color.set(p.grass);
        if (matByName.mat_well_water) {
            matByName.mat_well_water.color.set(p.water);
            setDayEmissive(matByName.mat_well_water, p.water, 0.06);
            setNightEmissive(matByName.mat_well_water, p.water, 0.28);
        }
        if (matByName.mat_well_lantern_glow) {
            matByName.mat_well_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_well_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_well_lantern_glow, g, 1.55);
        }
    });

    // 1. Exact 2.0m x 2.0m Farm Ground Plinth & Stone Apron
    const plinth = markNamedPart(makeMesh(
        'well_ground_plinth',
        makeRoundedBox(L.tileSize, L.plinthH, L.tileSize, 0.035, 2, 2.45),
        matSoil
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const turfPad = makeMesh(
        'well_turf_border',
        makeRoundedBox(L.tileSize - 0.08, 0.032, L.tileSize - 0.08, 0.025, 2, 2.5),
        matGrass
    );
    turfPad.position.set(0, L.plinthH - 0.008, 0);
    animGroup.add(turfPad);

    const apronGeo = makeLatheProfile([
        [0, 0],
        [L.rApron, 0],
        [L.rApron, 0.036],
        [L.rApron - 0.04, 0.056],
        [0, 0.056]
    ], 16);
    const apronMesh = markNamedPart(makeMesh('well_stone_apron', apronGeo, matStone));
    apronMesh.position.set(0, L.plinthH - 0.016, 0);
    animGroup.add(apronMesh);

    const stepStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.055, 0.20, 0.02, 2, 2.45));
    const stepPositions = [
        [0.04, 0.78, 0.08],
        [-0.26, 0.80, -0.14],
        [0.32, 0.76, 0.22],
        [-0.08, -0.78, -0.06],
        [0.24, -0.76, 0.16]
    ];
    for (const [idx, [sx, sz, ry]] of stepPositions.entries()) {
        const stone = makeMesh(`well_step_stone_${idx + 1}`, stepStoneGeo, matStone);
        stone.position.set(sx, L.plinthH + 0.018, sz);
        stone.rotation.set((rand() - 0.5) * 0.04, ry, (rand() - 0.5) * 0.04);
        animGroup.add(stone);
    }
    stepStoneGeo.dispose();

    const tuftGeo = makeSmoothBlob(0.13, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.1 });
    const tuftCoords = [
        [0.74, 0.72, 1.0],
        [-0.76, -0.70, 1.12],
        [0.72, -0.74, 0.92],
        [-0.74, 0.68, 0.85]
    ];
    for (const [idx, [tx, tz, sc]] of tuftCoords.entries()) {
        const tuft = makeMesh(`well_grass_tuft_${idx + 1}`, tuftGeo, matGrass);
        tuft.position.set(tx, L.plinthH + 0.055 * sc, tz);
        tuft.scale.setScalar(sc);
        tuft.rotation.y = rand() * Math.PI * 2;
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    // 2. Wooden Stave Well Curb, Stone Footing, Iron Hoops & Recessed Water Basin
    const stoneBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rWell + 0.045, 0],
        [L.rWell + 0.045, 0.14],
        [L.rWell + 0.025, 0.18],
        [0, 0.18]
    ], 16);
    const stoneBase = markNamedPart(makeMesh('well_stone_base', stoneBaseGeo, matStone));
    stoneBase.position.set(0, L.apronTopY - 0.015, 0);
    animGroup.add(stoneBase);

    const innerShaftGeo = makeLatheProfile([
        [0, 0],
        [L.rWell - 0.075, 0],
        [L.rWell - 0.075, L.wellH - 0.16],
        [0, L.wellH - 0.16]
    ], 16);
    const innerShaft = makeMesh('well_inner_shaft', innerShaftGeo, matDarkWood);
    innerShaft.position.set(0, L.apronTopY, 0);
    animGroup.add(innerShaft);

    const waterDiscGeo = makeLatheProfile([
        [0, 0],
        [L.rWell - 0.082, 0],
        [L.rWell - 0.082, 0.03],
        [0, 0.03]
    ], 18);
    const waterDisc = markNamedPart(makeMesh('well_water_surface', waterDiscGeo, matWater, false));
    waterDisc.position.set(0, L.apronTopY + L.wellH - 0.17, 0);
    animGroup.add(waterDisc);

    const staveCount = 12;
    const staveW = (2 * Math.PI * L.rWell) / staveCount * 0.94;
    const staveGeo = bakeConvexEdgeHighlight(makeRoundedBox(staveW, L.wellH, 0.085, 0.016, 2, 2.45));
    for (let i = 0; i < staveCount; i++) {
        const ang = (i / staveCount) * Math.PI * 2 + Math.PI / staveCount;
        const stave = makeMesh(`well_stave_${i + 1}`, staveGeo, i % 3 === 0 ? matDarkWood : matWood);
        const hJitter = (rand() - 0.5) * 0.014;
        stave.position.set(
            Math.sin(ang) * (L.rWell - 0.032),
            L.apronTopY + L.wellH * 0.5 + hJitter,
            Math.cos(ang) * (L.rWell - 0.032)
        );
        stave.rotation.set((rand() - 0.5) * 0.025, ang, (rand() - 0.5) * 0.025);
        animGroup.add(stave);
    }
    staveGeo.dispose();

    // Forged iron hoop bands & chunky rivets
    const hoopSegs = 24;
    const rivetGeo = makeSmoothBlob(0.016, { wSeg: 6, hSeg: 5, amp: 0.03 });
    for (const [hi, hy] of [L.apronTopY + 0.24, L.apronTopY + L.wellH - 0.14].entries()) {
        const hoopPts = [];
        const rHoop = L.rWell + 0.016;
        for (let k = 0; k < hoopSegs; k++) {
            const a = (k / hoopSegs) * Math.PI * 2;
            hoopPts.push([Math.sin(a) * rHoop, hy, Math.cos(a) * rHoop]);
        }
        const hoopGeo = makeTaperedTube(hoopPts, 0.022, 24, 6, { profile: 'strap', aspect: 1.85, closed: true, normalHint: [0, 1, 0] });
        const hoop = markNamedPart(makeMesh(`well_iron_hoop_${hi + 1}`, hoopGeo, matIron));
        animGroup.add(hoop);

        for (let r = 0; r < 6; r++) {
            const a = (r / 6) * Math.PI * 2 + 0.25;
            const rivet = makeMesh(`well_hoop_${hi + 1}_rivet_${r + 1}`, rivetGeo, matBrass);
            rivet.position.set(Math.sin(a) * (rHoop + 0.016), hy, Math.cos(a) * (rHoop + 0.016));
            animGroup.add(rivet);
        }
    }
    rivetGeo.dispose();

    // Chunky octagonal wooden coping rim
    const rimSides = 8;
    const rimLen = 2 * (L.rWell + 0.04) * Math.tan(Math.PI / rimSides) + 0.05;
    const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimLen, 0.075, 0.14, 0.018, 2, 2.45));
    for (let i = 0; i < rimSides; i++) {
        const a = (i / rimSides) * Math.PI * 2;
        const rim = makeMesh(`well_rim_plank_${i + 1}`, rimGeo, matDarkWood);
        rim.position.set(
            Math.sin(a) * (L.rWell - 0.01),
            L.wellTopY + 0.028,
            Math.cos(a) * (L.rWell - 0.01)
        );
        rim.rotation.y = a;
        animGroup.add(rim);
    }
    rimGeo.dispose();

    // 3. Twin Support Posts, Shoes, Crossbeam & Diagonal Braces
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.024, 2, 2.5));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.05, 0.14, L.postW + 0.05, 0.02, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postHalfSpan;
        const post = markNamedPart(makeMesh(`well_post_${tag}`, postGeo, matDarkWood));
        post.position.set(px, L.plinthH + L.postH * 0.5 - 0.02, 0);
        animGroup.add(post);

        const shoe = makeMesh(`well_post_shoe_${tag}`, shoeGeo, matIron);
        shoe.position.set(px, L.apronTopY + 0.06, 0);
        animGroup.add(shoe);

        // Diagonal knee braces up to crossbeam
        makeStrutBetween(
            `well_brace_in_${tag}`,
            [px, L.roofBaseY - 0.34, 0],
            [px - sgn * 0.24, L.roofBaseY - 0.04, 0],
            0.036,
            matWood,
            { parent: animGroup, embed: 0.025 }
        );
        // Fore/aft eave braces
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `well_eave_brace_${tag}_${sz > 0 ? 'f' : 'b'}`,
                [px, L.roofBaseY - 0.28, 0],
                [px, L.roofBaseY + 0.02, sz * (L.roofD * 0.34)],
                0.032,
                matWood,
                { parent: animGroup, embed: 0.025 }
            );
        }
    }
    postGeo.dispose();
    shoeGeo.dispose();

    const tieBeam = markNamedPart(makeMesh(
        'well_tie_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.postHalfSpan * 2 + 0.24, 0.11, 0.12, 0.02, 2, 2.5)),
        matDarkWood
    ));
    tieBeam.position.set(0, L.roofBaseY - 0.02, 0);
    animGroup.add(tieBeam);

    // 4. Flared Shingle Roof Canopy, Gables & Ridge Beam
    const roofMesh = markNamedPart(makeMesh(
        'well_flared_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh(
        'well_ridge_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.10, 0.11, 0.12, 0.022, 2, 2.5)),
        matDarkWood
    ));
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.03, 0);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([
        [0, 0],
        [0.055, 0.01],
        [0.048, 0.06],
        [0.022, 0.11],
        [0, 0.12]
    ], 10);
    for (const sgn of [-1, 1]) {
        const finial = makeMesh(`well_ridge_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        finial.position.set(sgn * (L.roofW * 0.5 + 0.04), L.roofBaseY + L.pitchH + 0.03, 0);
        finial.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(finial);
    }
    finialGeo.dispose();

    const gHalfD = L.roofD * 0.42;
    const gablePts = [[-gHalfD, -0.02]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.postHalfSpan, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.025;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.08, 0.016, { axis: 'x', cornerRadius: 0.014 });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`well_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWood);
        gable.position.set(sgn * L.postHalfSpan, L.roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // Decorative 512px farm crest plaque on front tie beam
    const crestHost = makeMesh(
        'well_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.24, 0.045, 0.018, 2, 2.5)),
        matDarkWood
    );
    crestHost.position.set(0, L.roofBaseY - 0.02, 0.072);
    animGroup.add(crestHost);

    const farmCrestMat = makeCanvasDecal('mat_well_farm_crest', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#3C281A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        // Stylized water droplet
        ctx2d.fillStyle = '#4CC3E8';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - 115);
        ctx2d.bezierCurveTo(cx + 85, cy - 10, cx + 92, cy + 95, cx, cy + 112);
        ctx2d.bezierCurveTo(cx - 92, cy + 95, cx - 85, cy - 10, cx, cy - 115);
        ctx2d.fill();
        ctx2d.fillStyle = '#B8F0FF';
        ctx2d.beginPath();
        ctx2d.ellipse(cx - 26, cy + 18, 16, 36, -0.25, 0, Math.PI * 2);
        ctx2d.fill();
        // Framing golden wheat arcs
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 10;
        for (const sgn of [-1, 1]) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy + 10, 142, sgn > 0 ? -0.45 : Math.PI - 0.65, sgn > 0 ? 0.65 : Math.PI + 0.45);
            ctx2d.stroke();
        }
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('well_crest_decal', crestHost, farmCrestMat, [0.19, 0.19], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    // 5. Rotary Windlass Mechanism (rotor_pivot -> rotor_offset)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
        role: 'windlass_rotor',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'x' }
    }));
    const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_offset', { rot: [L.crankAngleRad, 0, 0] });

    const axleHalfLen = L.postHalfSpan + 0.11;
    const axleGeo = makeLatheProfile([
        [0, -axleHalfLen],
        [0.024, -axleHalfLen],
        [0.024, axleHalfLen],
        [0, axleHalfLen]
    ], 10);
    const axleMesh = markNamedPart(makeMesh('windlass_axle', axleGeo, matIron));
    axleMesh.rotation.z = -Math.PI * 0.5;
    rotorOffset.add(axleMesh);

    const drumHalfLen = L.postHalfSpan - 0.12;
    const drumGeo = makeLatheProfile([
        [0, -drumHalfLen],
        [L.rDrum + 0.022, -drumHalfLen],
        [L.rDrum + 0.022, -drumHalfLen + 0.05],
        [L.rDrum, -drumHalfLen + 0.06],
        [L.rDrum, drumHalfLen - 0.06],
        [L.rDrum + 0.022, drumHalfLen - 0.05],
        [L.rDrum + 0.022, drumHalfLen],
        [0, drumHalfLen]
    ], 14);
    const drumMesh = markNamedPart(makeMesh('windlass_drum', drumGeo, matWood));
    drumMesh.rotation.z = -Math.PI * 0.5;
    rotorOffset.add(drumMesh);

    // Coiled rope wraps around windlass drum
    const coilSegs = 16;
    for (let c = -2; c <= 2; c++) {
        const cx = c * 0.038;
        const rCoil = L.rDrum + 0.014;
        const coilPts = [];
        for (let k = 0; k < coilSegs; k++) {
            const a = (k / coilSegs) * Math.PI * 2;
            coilPts.push([cx, Math.cos(a) * rCoil, Math.sin(a) * rCoil]);
        }
        const coilGeo = makeTaperedTube(coilPts, 0.017, 16, 6, { profile: 'round', closed: true });
        rotorOffset.add(makeMesh(`windlass_rope_wrap_${c + 3}`, coilGeo, matRope));
    }

    // Forged iron S-crank handle on +X end (kept <= 0.88m)
    const crankX = Math.min(0.74, L.postHalfSpan + 0.10);
    const crankArm = makeStrutBetween('windlass_crank_arm', [crankX, 0, 0], [crankX, 0.19, 0], 0.018, matIron, { parent: rotorOffset, embed: 0.015 });
    markNamedPart(crankArm);
    const handleGeo = makeLatheProfile([
        [0, 0],
        [0.024, 0.01],
        [0.028, 0.07],
        [0.024, 0.13],
        [0, 0.14]
    ], 10);
    const crankHandle = markNamedPart(makeMesh('windlass_crank_handle', handleGeo, matDarkWood));
    crankHandle.position.set(crankX - 0.01, 0.19, 0);
    crankHandle.rotation.z = -Math.PI * 0.5;
    rotorOffset.add(crankHandle);

    // 6. Hanging Rope & Wooden Water Bucket
    const minBucketTopY = L.wellTopY + 0.18;
    const maxBucketTopY = L.axleY - 0.24;
    const bucketTopY = minBucketTopY + (maxBucketTopY - minBucketTopY) * L.crankAngle;
    const ropeTopY = L.axleY - L.rDrum * 0.6;
    const ropeDrop = makeStrutBetween(
        'well_hanging_rope',
        [0, ropeTopY, 0.04],
        [0, bucketTopY + 0.11, 0.04],
        0.014,
        matRope,
        { parent: animGroup, embed: 0.02 }
    );
    markNamedPart(ropeDrop);

    const bucketGroup = makeGroup('well_bucket_assembly');
    bucketGroup.position.set(0, bucketTopY - L.bucketH, 0.04);
    animGroup.add(bucketGroup);

    const bucketGeo = makeLatheProfile([
        [0, 0],
        [L.rBucketBot, 0],
        [L.rBucketTop, L.bucketH],
        [L.rBucketTop - 0.024, L.bucketH],
        [L.rBucketBot - 0.018, 0.035],
        [0, 0.035]
    ], 14);
    const bucketMesh = markNamedPart(makeMesh('well_wooden_bucket', bucketGeo, matWood));
    bucketGroup.add(bucketMesh);

    const bucketWaterGeo = makeLatheProfile([
        [0, 0],
        [L.rBucketTop - 0.034, 0],
        [L.rBucketTop - 0.034, 0.02],
        [0, 0.02]
    ], 12);
    const bucketWater = makeMesh('well_bucket_water', bucketWaterGeo, matWater, false);
    bucketWater.position.set(0, L.bucketH - 0.055, 0);
    bucketGroup.add(bucketWater);

    for (const [bi, frac] of [0.28, 0.76].entries()) {
        const by = L.bucketH * frac;
        const rBand = L.rBucketBot + (L.rBucketTop - L.rBucketBot) * frac + 0.008;
        const bandPts = [];
        for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            bandPts.push([Math.sin(a) * rBand, by, Math.cos(a) * rBand]);
        }
        bucketGroup.add(makeMesh(`well_bucket_hoop_${bi + 1}`, makeTaperedTube(bandPts, 0.012, 16, 6, { profile: 'strap', aspect: 1.7, closed: true, normalHint: [0, 1, 0] }), matIron));
    }

    const bailPts = [
        [-L.rBucketTop + 0.01, L.bucketH - 0.02, 0],
        [-L.rBucketTop * 0.72, L.bucketH + 0.09, 0],
        [0, L.bucketH + 0.13, 0],
        [L.rBucketTop * 0.72, L.bucketH + 0.09, 0],
        [L.rBucketTop - 0.01, L.bucketH - 0.02, 0]
    ];
    bucketGroup.add(makeMesh('well_bucket_bail', makeTaperedTube(bailPts, 0.010, 14, 6), matIron));

    // 7. Hero Asymmetric Accents: Farm Lantern & Wooden Water Trough (Structure Knob)
    if (hasLanternAndTrough) {
        const lanX = Math.min(0.76, L.postHalfSpan + 0.16);
        const lanBracketY = L.roofBaseY - 0.20;
        const lanZ = 0.16;

        makeStrutBetween('lantern_bracket_arm', [L.postHalfSpan, lanBracketY, 0.02], [lanX, lanBracketY, lanZ], 0.016, matIron, { parent: animGroup, embed: 0.025 });
        makeStrutBetween('lantern_bracket_brace', [L.postHalfSpan, lanBracketY - 0.14, 0.02], [lanX - 0.04, lanBracketY, lanZ - 0.04], 0.012, matIron, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('lantern_chain', [lanX, lanBracketY, lanZ], [lanX, lanBracketY - 0.12, lanZ], 0.010, matIron, { parent: animGroup, embed: 0.015 });

        const lanCenterY = lanBracketY - 0.24;
        const lanCapGeo = makeLatheProfile([
            [0, 0],
            [0.095, 0],
            [0.072, 0.055],
            [0.026, 0.095],
            [0, 0.105]
        ], 8);
        const lanCap = markNamedPart(makeMesh('well_lantern_cap', lanCapGeo, matIron));
        lanCap.position.set(lanX, lanCenterY + 0.055, lanZ);
        animGroup.add(lanCap);

        const lanBase = makeMesh('well_lantern_base', makeRoundedBox(0.15, 0.04, 0.15, 0.012, 2, 2.5), matIron);
        lanBase.position.set(lanX, lanCenterY - 0.075, lanZ);
        animGroup.add(lanBase);

        const lanCore = markNamedPart(makeMesh('well_lantern_glow_core', makeRoundedBox(0.11, 0.12, 0.11, 0.02, 2, 2.5), matGlow, false));
        lanCore.position.set(lanX, lanCenterY, lanZ);
        animGroup.add(lanCore);

        // Wooden farm water trough on front-right plinth apron (clamped strictly inside ±0.88m)
        const trX = -0.60;
        const trZ = 0.56;
        const troughW = 0.48;
        const troughH = 0.20;
        const troughD = 0.28;
        const troughChockGeo = makeRoundedBox(0.08, 0.06, troughD - 0.04, 0.014, 1, 2.5);
        for (const dx of [-0.15, 0.15]) {
            const chock = makeMesh(`trough_chock_${dx > 0 ? 'l' : 'r'}`, troughChockGeo, matDarkWood);
            chock.position.set(trX + dx, L.plinthH + 0.025, trZ);
            animGroup.add(chock);
        }
        troughChockGeo.dispose();

        const troughBody = markNamedPart(makeMesh(
            'well_water_trough',
            makeRecessedPanel(troughW, troughH, troughD, 0.04, 0.13, 0.014, { upAxis: '+y' }),
            matWood
        ));
        troughBody.position.set(trX, L.plinthH + 0.05 + troughH * 0.5, trZ);
        animGroup.add(troughBody);

        const troughWater = makeMesh(
            'well_trough_water',
            makeRoundedBox(troughW - 0.09, 0.025, troughD - 0.09, 0.008, 1, 2.5),
            matWater,
            false
        );
        troughWater.position.set(trX, L.plinthH + 0.05 + troughH - 0.045, trZ);
        animGroup.add(troughWater);

        const ladleHandle = makeStrutBetween(
            'well_water_ladle_handle',
            [trX - 0.10, L.plinthH + 0.05 + troughH + 0.015, trZ + 0.02],
            [trX + 0.16, L.plinthH + 0.05 + troughH + 0.025, trZ - 0.05],
            0.014,
            matDarkWood,
            { parent: animGroup, embed: 0.01 }
        );
        markNamedPart(ladleHandle);
    }

    // 8. Standard Sockets & Low-Poly Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, 0.88], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.10, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.wellTopY + 0.065, L.rWell - 0.02], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_well_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.tileSize * 0.5, L.plinthH * 0.5, L.tileSize * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_well_curb',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.apronTopY + L.wellH * 0.5, 0],
        halfExtents: [L.rWell + 0.06, L.wellH * 0.5 + 0.04, L.rWell + 0.06],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_well_roof',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.roofBaseY + L.pitchH * 0.5, 0],
        halfExtents: [L.roofW * 0.5, L.pitchH * 0.5 + 0.06, L.roofD * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}