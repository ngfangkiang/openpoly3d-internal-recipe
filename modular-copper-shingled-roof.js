// Asset: modular_copper_shingled_roof | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m seamless pitched copper shingled roof bay with overlapping courses, dormer & cresting

export const meta = {
    id: 'modular_copper_shingled_roof',
    name: 'Modular Copper Shingled Roof',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.16, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_roof', 'architectural_cover'],
    sceneTags: ['roof', 'copper', 'shingled', 'modular', 'architecture', 'artisan'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'burnished_copper', options: ['burnished_copper', 'verdigris_patina', 'aged_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofPitch: { type: 'number', group: 'proportion', default: 1.1, min: 0.75, max: 1.45, step: 0.1 },
        shingleRows: { type: 'number', group: 'proportion', default: 5, min: 4, max: 7, step: 1 },
        hasDormer: { type: 'boolean', group: 'structure', default: true },
        crestStyle: { type: 'select', group: 'structure', default: 'ornate_crest', options: ['ornate_crest', 'ridge_roll', 'vent_cupola'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Artisan Copper Dormer', values: { colorway: 'burnished_copper', accentColor: '', roofPitch: 1.1, shingleRows: 5, hasDormer: true, crestStyle: 'ornate_crest', nightMode: false } },
        compact_min: { label: 'Low Bare Copper Roof', values: { colorway: 'burnished_copper', accentColor: '', roofPitch: 0.75, shingleRows: 4, hasDormer: false, crestStyle: 'ridge_roll', nightMode: false } },
        grand_max: { label: 'Steep Cupola Roof', values: { colorway: 'verdigris_patina', accentColor: '', roofPitch: 1.45, shingleRows: 7, hasDormer: true, crestStyle: 'vent_cupola', nightMode: false } },
        night_or_state: { label: 'Lit Dormer Night', values: { colorway: 'burnished_copper', accentColor: '#FF9E2C', roofPitch: 1.1, shingleRows: 6, hasDormer: true, crestStyle: 'ornate_crest', nightMode: true } },
        alt_silhouette: { label: 'Aged Bronze Crest', values: { colorway: 'aged_bronze', accentColor: '#FFE08A', roofPitch: 1.25, shingleRows: 5, hasDormer: false, crestStyle: 'ornate_crest', nightMode: false } }
    },
    relatedAssets: ['modular_copper_roof_corner', 'modular_timber_cornice_wall', 'modular_copper_chimney_bay', 'modular_copper_gable_end'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['burnished_copper', 'verdigris_patina', 'aged_bronze'], 'burnished_copper');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofPitch = clamp(options.roofPitch, 0.75, 1.45, 1.1);
    const shingleRows = clampInt(options.shingleRows, 4, 7, 5);
    const hasDormer = options.hasDormer !== undefined ? Boolean(options.hasDormer) : true;
    const crestStyle = pick(options.crestStyle, ['ornate_crest', 'ridge_roll', 'vent_cupola'], 'ornate_crest');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofPitch, shingleRows, hasDormer, crestStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        burnished_copper: { copper: '#C47247', patina: '#7FA895', trim: '#D98F5C', wood: '#6E4726', soffit: '#4B525C', glassDay: '#82BCD9', glow: '#FF9E2C' },
        verdigris_patina: { copper: '#5C9B88', patina: '#437A6B', trim: '#B97B4F', wood: '#593D26', soffit: '#454E56', glassDay: '#8BC9D9', glow: '#FFB347' },
        aged_bronze: { copper: '#7B5A42', patina: '#5E6E64', trim: '#B88754', wood: '#4D3422', soffit: '#3E444D', glassDay: '#79AEC7', glow: '#FFE08A' }
    };
    const pal = PALETTES[colorway] || PALETTES.burnished_copper;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseD = 1.84;
    const eaveOverhang = 0.24;
    const roofD = baseD + eaveOverhang * 2;
    const halfD = roofD * 0.5;
    const eaveH = 0.24;
    const ridgeY = eaveH + roofPitch;
    const slopeAngle = Math.atan2(roofPitch, halfD);
    const slopeLen = Math.hypot(halfD, roofPitch);
    const dormerBaseY = eaveH + roofPitch * 0.24;
    const dormerH = Math.min(0.52, roofPitch * 0.44);
    const dormerPeakH = Math.min(0.24, roofPitch * 0.20);
    const dormerFrontZ = halfD * 0.74;

    const L = strictLayout({
        wallW: 2.0,
        baseD,
        roofD,
        halfD,
        eaveH,
        pitchH: roofPitch,
        ridgeY,
        totalH: ridgeY + (crestStyle === 'vent_cupola' ? 0.54 : 0.24),
        slopeAngle,
        slopeLen,
        deckThick: 0.056,
        shingleRows,
        shingleThick: 0.022,
        rGutter: 0.052,
        rRail: 0.016,
        rFinial: 0.028,
        dormerW: 0.74,
        dormerH,
        dormerPeakH,
        dormerBaseY,
        dormerFrontZ,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
    });

    const isVerdigris = colorway === 'verdigris_patina';
    const matCopper = makeMat('mat_copper_main', 'primary_surface', {
        color: pal.copper,
        roughness: isVerdigris ? 0.46 : 0.30,
        metalness: isVerdigris ? 0.40 : 0.56,
        hdrMetalness: isVerdigris ? 0.66 : 0.88,
        microTexture: true, microKind: 'roof_tiles',
        aoYRange: [0, L.totalH]
    });
    const matPatina = makeMat('mat_copper_patina', 'secondary_trim', {
        color: pal.patina,
        roughness: 0.52, metalness: 0.34, hdrMetalness: 0.58,
        microTexture: true, microKind: 'roof_tiles',
        aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_copper_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90,
        aoYRange: [0, L.totalH]
    });
    const matWood = makeMat('mat_timber_eave', 'wood_natural', {
        color: pal.wood,
        roughness: 0.76, metalness: 0.02,
        microTexture: true, microKind: 'wood',
        aoYRange: [0, L.totalH]
    });
    const matSoffit = makeMat('mat_soffit_stone', 'stone_mineral', {
        color: pal.soffit,
        roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.totalH]
    });
    const matGlass = makeMat('mat_dormer_glass', 'emissive_core', {
        color: nightMode ? glowHex : pal.glassDay,
        roughness: 0.12, metalness: 0.14,
        emissive: nightMode ? glowHex : pal.glassDay,
        emissiveIntensity: nightMode ? 1.45 : 0.08,
        dayEmissive: pal.glassDay, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.burnished_copper;
        const gHex = rHex(applied.accentColor, p.glow);
        const verd = applied.colorway === 'verdigris_patina';
        if (matByName.mat_copper_main) {
            matByName.mat_copper_main.color.set(p.copper);
            setBasePbr(matByName.mat_copper_main, {
                roughness: verd ? 0.46 : 0.30,
                metalness: verd ? 0.40 : 0.56,
                hdrMetalness: verd ? 0.66 : 0.88
            });
        }
        if (matByName.mat_copper_patina) matByName.mat_copper_patina.color.set(p.patina);
        if (matByName.mat_copper_trim) matByName.mat_copper_trim.color.set(p.trim);
        if (matByName.mat_timber_eave) matByName.mat_timber_eave.color.set(p.wood);
        if (matByName.mat_soffit_stone) matByName.mat_soffit_stone.color.set(p.soffit);
        if (matByName.mat_dormer_glass) {
            matByName.mat_dormer_glass.color.set(applied.nightMode ? gHex : p.glassDay);
            setDayEmissive(matByName.mat_dormer_glass, p.glassDay, 0.08);
            setNightEmissive(matByName.mat_dormer_glass, gHex, 1.45);
        }
    });

    const evalSlopeY = (absZ) => L.eaveH + L.pitchH * (1 - absZ / L.halfD);

    // 1. Primary Structural Base: Wall-plate cornice & solid attic gable core (seamless 2.000m flat X ends)
    const wallPlate = markNamedPart(makeMesh(
        'roof_wall_plate',
        makeRoundedBox(L.wallW, L.eaveH, L.baseD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matWood
    ));
    wallPlate.position.set(0, L.eaveH * 0.5, 0);
    animGroup.add(wallPlate);

    const atticPts = [
        [-L.baseD * 0.5 + 0.03, L.eaveH - 0.02],
        [L.baseD * 0.5 - 0.03, L.eaveH - 0.02],
        [0, L.ridgeY - 0.06]
    ];
    const atticGeo = makeBeveledExtrude(atticPts, L.wallW - 0.004, 0, { axis: 'x' });
    const atticCore = markNamedPart(makeMesh('roof_attic_core', atticGeo, matSoffit));
    animGroup.add(atticCore);
    atticGeo.dispose();

    // 2. Pitched Timber Sheathing, Eave Fascia, Carved Rafter Tails & Half-Round Copper Gutters
    const deckGeo = makeRoundedBox(L.wallW, L.deckThick, L.slopeLen + 0.04, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const fasciaGeo = makeRoundedBox(L.wallW, 0.13, 0.046, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const gutterGeo = makeRoundedBox(L.wallW, L.rGutter * 1.45, L.rGutter * 1.65, 0.022, { segments: 2, smoothness: 2.2, flatAxes: ['x'] });
    const rafterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.11, 0.30, 0.012, 1, 2.5));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.088, 0.11, 0.006, 1, 2.5));
    const snowRailGeo = makeRoundedBox(L.wallW - 0.008, L.rRail * 2, L.rRail * 2, 0.008, { segments: 1, smoothness: 2.3, flatAxes: ['x'] });
    const snowPostGeo = makeRoundedBox(0.032, 0.072, 0.036, 0.006, 1, 2.5);

    const rafterXs = [-0.78, -0.26, 0.26, 0.78];
    const bracketXs = [-0.72, 0.0, 0.72];

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const deck = markNamedPart(makeMesh(`roof_deck_${tag}`, deckGeo, matWood));
        deck.position.set(0, L.eaveH + L.pitchH * 0.5, sgn * L.halfD * 0.5);
        deck.rotation.x = sgn * L.slopeAngle;
        animGroup.add(deck);

        const fascia = markNamedPart(makeMesh(`eave_fascia_${tag}`, fasciaGeo, matWood));
        fascia.position.set(0, L.eaveH - 0.035, sgn * (L.halfD - 0.02));
        animGroup.add(fascia);

        const gutter = markNamedPart(makeMesh(`eave_gutter_${tag}`, gutterGeo, matTrim));
        gutter.position.set(0, L.eaveH - 0.025, sgn * (L.halfD + L.rGutter * 0.65));
        animGroup.add(gutter);

        for (let ri = 0; ri < rafterXs.length; ri++) {
            const rt = makeMesh(`rafter_tail_${tag}_${ri + 1}`, rafterGeo, matWood);
            rt.position.set(rafterXs[ri], L.eaveH - 0.075, sgn * (L.baseD * 0.5 + 0.08));
            animGroup.add(rt);
        }

        for (let bi = 0; bi < bracketXs.length; bi++) {
            const br = makeMesh(`gutter_bracket_${tag}_${bi + 1}`, bracketGeo, matTrim);
            br.position.set(bracketXs[bi], L.eaveH - 0.04, sgn * (L.halfD + 0.02));
            animGroup.add(br);
        }

        // Snow guard rail & brackets near lower eave
        const snowT = 0.16;
        const snowZ = sgn * L.halfD * (1 - snowT);
        const snowY = evalSlopeY(Math.abs(snowZ));
        const nY = Math.cos(L.slopeAngle);
        const nZ = sgn * Math.sin(L.slopeAngle);
        const railLift = L.deckThick * 0.5 + L.shingleThick + 0.056;

        const rail = markNamedPart(makeMesh(`snow_guard_rail_${tag}`, snowRailGeo, matTrim));
        rail.position.set(0, snowY + nY * railLift, snowZ + nZ * railLift);
        animGroup.add(rail);

        for (let si = 0; si < bracketXs.length; si++) {
            const post = makeMesh(`snow_guard_post_${tag}_${si + 1}`, snowPostGeo, matTrim);
            const postLift = L.deckThick * 0.5 + L.shingleThick + 0.024;
            post.position.set(bracketXs[si], snowY + nY * postLift, snowZ + nZ * postLift);
            post.rotation.x = sgn * L.slopeAngle;
            animGroup.add(post);
        }
    }
    deckGeo.dispose();
    fasciaGeo.dispose();
    gutterGeo.dispose();
    rafterGeo.dispose();
    bracketGeo.dispose();
    snowRailGeo.dispose();
    snowPostGeo.dispose();

    // 3. Overlapping Copper Shingle Courses + Individual Artisan Patina Relief Shingles
    const courseStep = L.slopeLen / L.shingleRows;
    const courseLen = courseStep * 1.15;
    const courseGeo = makeRoundedBox(L.wallW, L.shingleThick, courseLen, 0.007, { segments: 1, smoothness: 2.4, flatAxes: ['x'] });
    const tileW = 0.27;
    const tileGeo = bakeConvexEdgeHighlight(makeRoundedBox(tileW, 0.015, courseLen * 0.88, 0.006, 1, 2.35));
    const seamGeo = makeRoundedBox(0.026, 0.018, courseLen * 0.96, 0.005, 1, 2.4);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const nY = Math.cos(L.slopeAngle);
        const nZ = sgn * Math.sin(L.slopeAngle);

        for (let row = 0; row < L.shingleRows; row++) {
            const tCenter = (row + 0.5) / L.shingleRows;
            const zPos = sgn * L.halfD * (1 - tCenter);
            const yPos = L.eaveH + L.pitchH * tCenter;
            const lift = L.deckThick * 0.5 + L.shingleThick * 0.5 + 0.006 + row * 0.0025;
            const courseMat = (row % 3 === 1) ? matPatina : matCopper;

            const course = makeMesh(`shingle_course_${tag}_${row + 1}`, courseGeo, courseMat);
            course.position.set(0, yPos + nY * lift, zPos + nZ * lift);
            course.rotation.x = sgn * (L.slopeAngle - 0.045);
            animGroup.add(course);

            // Staggered artisan copper relief tiles strictly inboard of x = ±1.0m
            const rowXs = (row % 2 === 0) ? [-0.66, 0.04, 0.70] : [-0.74, -0.18, 0.52];
            const tileLift = lift + L.shingleThick * 0.5 + 0.006;
            for (let ti = 0; ti < rowXs.length; ti++) {
                const tx = rowXs[ti];
                if (hasDormer && sgn > 0 && Math.abs(tx) < L.dormerW * 0.52 && tCenter > 0.20 && tCenter < 0.80) continue;
                const tileMat = ((row + ti) % 2 === 0) ? matPatina : matCopper;
                const tile = makeMesh(`shingle_tile_${tag}_${row + 1}_${ti + 1}`, tileGeo, tileMat);
                const jitterRot = (rand() - 0.5) * 0.035;
                tile.position.set(tx, yPos + nY * tileLift, zPos + nZ * tileLift);
                tile.rotation.set(sgn * (L.slopeAngle - 0.052), jitterRot, (rand() - 0.5) * 0.02);
                animGroup.add(tile);
            }

            // Standing seam copper ribs on alternating courses
            if (row % 2 === 0) {
                for (const sx of [-0.48, 0.48]) {
                    if (hasDormer && sgn > 0 && Math.abs(sx) < L.dormerW * 0.52 && tCenter > 0.22 && tCenter < 0.78) continue;
                    const seam = makeMesh(`shingle_seam_${tag}_${row + 1}_${sx > 0 ? 'l' : 'r'}`, seamGeo, matTrim);
                    seam.position.set(sx, yPos + nY * (tileLift - 0.002), zPos + nZ * (tileLift - 0.002));
                    seam.rotation.x = sgn * (L.slopeAngle - 0.045);
                    animGroup.add(seam);
                }
            }
        }
    }
    courseGeo.dispose();
    tileGeo.dispose();
    seamGeo.dispose();

    // 4. Copper Ridge Cap & Configurable Cresting / Vent Cupola
    const ridgeCap = markNamedPart(makeMesh(
        'roof_ridge_cap',
        makeRoundedBox(L.wallW, 0.095, 0.20, 0.032, { segments: 2, smoothness: 2.25, flatAxes: ['x'] }),
        matTrim
    ));
    ridgeCap.position.set(0, L.ridgeY + 0.032, 0);
    animGroup.add(ridgeCap);

    if (crestStyle === 'ornate_crest') {
        const crestRail = markNamedPart(makeMesh(
            'ridge_crest_rail',
            makeRoundedBox(L.wallW - 0.06, 0.034, 0.038, 0.008, 1, 2.4),
            matTrim
        ));
        crestRail.position.set(0, L.ridgeY + 0.14, 0);
        animGroup.add(crestRail);

        const finialGeo = makeLatheProfile([
            [0, 0], [L.rFinial * 1.1, 0], [L.rFinial * 0.75, 0.04],
            [L.rFinial * 1.25, 0.09], [L.rFinial * 0.5, 0.15], [0, 0.22]
        ], 8);
        const crestXs = [-0.76, -0.38, 0.0, 0.38, 0.76];
        for (let ci = 0; ci < crestXs.length; ci++) {
            const fin = makeMesh(`ridge_finial_${ci + 1}`, finialGeo, matTrim);
            fin.position.set(crestXs[ci], L.ridgeY + 0.055, 0);
            animGroup.add(fin);
        }
        finialGeo.dispose();
    } else if (crestStyle === 'ridge_roll') {
        const rollBar = markNamedPart(makeMesh(
            'ridge_roll_bar',
            makeRoundedBox(L.wallW, 0.056, 0.072, 0.024, { segments: 2, smoothness: 2.15, flatAxes: ['x'] }),
            matCopper
        ));
        rollBar.position.set(0, L.ridgeY + 0.088, 0);
        animGroup.add(rollBar);

        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.098, 0.224, 0.012, 1, 2.5));
        for (let si = 0; si < bracketXs.length; si++) {
            const st = makeMesh(`ridge_strap_${si + 1}`, strapGeo, matTrim);
            st.position.set(bracketXs[si], L.ridgeY + 0.04, 0);
            animGroup.add(st);
        }
        strapGeo.dispose();
    } else {
        // Louvered Copper Ridge Vent Cupola
        const cupolaBase = markNamedPart(makeMesh(
            'cupola_base',
            makeRoundedBox(0.56, 0.24, 0.52, 0.016, 2, 2.45),
            matWood
        ));
        cupolaBase.position.set(0, L.ridgeY + 0.06, 0);
        animGroup.add(cupolaBase);

        const cupolaBody = markNamedPart(makeMesh(
            'cupola_louver_body',
            makeRecessedPanel(0.48, 0.22, 0.44, 0.05, 0.05, 0.008),
            matPatina
        ));
        cupolaBody.position.set(0, L.ridgeY + 0.24, 0);
        animGroup.add(cupolaBody);

        const cupolaCapGeo = makeLatheProfile([
            [0, 0], [0.36, 0], [0.32, 0.04], [0.22, 0.12],
            [0.09, 0.22], [0.028, 0.30], [0, 0.38]
        ], 8);
        const cupolaCap = markNamedPart(makeMesh('cupola_copper_cap', cupolaCapGeo, matTrim));
        cupolaCap.position.set(0, L.ridgeY + 0.33, 0);
        cupolaCap.rotation.y = Math.PI * 0.25;
        animGroup.add(cupolaCap);
        cupolaCapGeo.dispose();
    }

    // 5. Front Gable Dormer Window (Optional Structure) + Back Copper Attic Vent
    if (hasDormer) {
        const dormerBackZ = 0.06;
        const dormerDepth = L.dormerFrontZ - dormerBackZ;
        const dormerMidZ = (L.dormerFrontZ + dormerBackZ) * 0.5;
        const dormerCenterY = L.dormerBaseY + L.dormerH * 0.5;

        const dormerBox = markNamedPart(makeMesh(
            'dormer_casing',
            makeRoundedBox(L.dormerW, L.dormerH, dormerDepth, 0.016, 2, 2.45),
            matPatina
        ));
        dormerBox.position.set(0, dormerCenterY, dormerMidZ);
        animGroup.add(dormerBox);

        const winFrame = markNamedPart(makeMesh(
            'dormer_window_frame',
            makeRecessedPanel(L.dormerW - 0.10, L.dormerH - 0.10, 0.10, 0.048, 0.068, 0.008),
            matWood
        ));
        winFrame.position.set(0, dormerCenterY, L.dormerFrontZ + 0.025);
        animGroup.add(winFrame);

        const glassPane = markNamedPart(makeMesh(
            'dormer_window_glass',
            makeRoundedBox(L.dormerW - 0.21, L.dormerH - 0.21, 0.022, 0.004, 1, 2.5),
            matGlass,
            false
        ));
        glassPane.position.set(0, dormerCenterY, L.dormerFrontZ + 0.022);
        animGroup.add(glassPane);

        const mullionV = makeMesh('dormer_mullion_v', makeRoundedBox(0.026, L.dormerH - 0.18, 0.028, 0.004, 1, 2.5), matWood);
        mullionV.position.set(0, dormerCenterY, L.dormerFrontZ + 0.042);
        const mullionH = makeMesh('dormer_mullion_h', makeRoundedBox(L.dormerW - 0.18, 0.026, 0.028, 0.004, 1, 2.5), matWood);
        mullionH.position.set(0, dormerCenterY + 0.02, L.dormerFrontZ + 0.046);
        animGroup.add(mullionV, mullionH);

        const sill = makeMesh('dormer_copper_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.dormerW + 0.06, 0.044, 0.12, 0.010, 1, 2.4)), matTrim);
        sill.position.set(0, L.dormerBaseY + 0.02, L.dormerFrontZ + 0.048);
        animGroup.add(sill);

        // Mini pitched copper roof over the dormer
        const dRoofHalfW = L.dormerW * 0.5 + 0.10;
        const dRoofLen = dormerDepth + 0.18;
        const dSlopeAng = Math.atan2(L.dormerPeakH, dRoofHalfW);
        const dSlopeW = Math.hypot(dRoofHalfW, L.dormerPeakH);
        const dRoofGeo = makeRoundedBox(dSlopeW, 0.042, dRoofLen, 0.010, 1, 2.4);

        for (const sgn of [-1, 1]) {
            const dSlope = makeMesh(`dormer_roof_${sgn > 0 ? 'l' : 'r'}`, dRoofGeo, matCopper);
            dSlope.position.set(sgn * dRoofHalfW * 0.5, L.dormerBaseY + L.dormerH + L.dormerPeakH * 0.5, dormerMidZ + 0.03);
            dSlope.rotation.z = -sgn * dSlopeAng;
            animGroup.add(dSlope);
        }
        dRoofGeo.dispose();

        const dRidge = makeMesh('dormer_ridge_cap', makeRoundedBox(0.088, 0.062, dRoofLen + 0.04, 0.018, 1, 2.3), matTrim);
        dRidge.position.set(0, L.dormerBaseY + L.dormerH + L.dormerPeakH + 0.02, dormerMidZ + 0.03);
        animGroup.add(dRidge);

        const dGablePts = [[-L.dormerW * 0.5 + 0.02, 0], [L.dormerW * 0.5 - 0.02, 0], [0, L.dormerPeakH - 0.02]];
        const dGableGeo = makeBeveledExtrude(dGablePts, 0.06, 0.008, { axis: 'z', cornerRadius: 0.006 });
        const dGable = makeMesh('dormer_gable_tympanum', dGableGeo, matWood);
        dGable.position.set(0, L.dormerBaseY + L.dormerH - 0.01, L.dormerFrontZ - 0.01);
        animGroup.add(dGable);
        dGableGeo.dispose();
    }

    // Back-slope copper hooded attic vent (asymmetric accent for back_34 & top_down silhouette)
    const ventT = 0.56;
    const ventZ = -L.halfD * (1 - ventT);
    const ventY = evalSlopeY(Math.abs(ventZ));
    const backVent = markNamedPart(makeMesh(
        'back_copper_vent',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.14, 0.24, 0.022, 2, 2.3)),
        matTrim
    ));
    backVent.position.set(0.46, ventY + 0.04, ventZ);
    backVent.rotation.x = -L.slopeAngle;
    animGroup.add(backVent);

    const backVentGrille = makeMesh(
        'back_vent_grille',
        makeRoundedBox(0.24, 0.08, 0.04, 0.006, 1, 2.5),
        matSoffit
    );
    backVentGrille.position.set(0.46, ventY + 0.02, ventZ - 0.11);
    backVentGrille.rotation.x = -L.slopeAngle;
    animGroup.add(backVentGrille);

    // 6. Standard Modular 2m Sockets & Analytical OBB Physics Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('roof_mount', animGroup, [0, L.ridgeY + 0.08, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_roof_base', type: 'box', parentNode: animGroup,
        center: [0, L.eaveH * 0.5, 0], halfExtents: [L.wallW * 0.5, L.eaveH * 0.5, L.baseD * 0.5],
        layer: 'architecture'
    });
    for (const sgn of [1, -1]) {
        addCollider({
            name: `col_roof_slope_${sgn > 0 ? 'f' : 'b'}`, type: 'box', parentNode: animGroup,
            center: [0, L.eaveH + L.pitchH * 0.5, sgn * L.halfD * 0.5],
            rot: [sgn * L.slopeAngle, 0, 0],
            halfExtents: [L.wallW * 0.5, 0.06, L.slopeLen * 0.5],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}