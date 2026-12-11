// Asset: gothic_hedge_maze | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Miniature Victorian Gothic Hedge Maze Diorama with carved boxwood corridors, iron archway, gas lanterns & central pavilion.

export const meta = {
    id: 'gothic_hedge_maze',
    name: 'Gothic Hedge Maze',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['gothic', 'victorian', 'hedge', 'maze', 'labyrinth', 'garden', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'midnight_yew', options: ['midnight_yew', 'autumn_manor', 'moonlit_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mazeSpan: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        hasCenterGazebo: { type: 'boolean', group: 'structure', default: true },
        hasLanternAndArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Midnight Yew Labyrinth', values: { colorway: 'midnight_yew', accentColor: '', mazeSpan: 5.6, hasCenterGazebo: true, hasLanternAndArch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Courtyard Maze', values: { colorway: 'midnight_yew', accentColor: '', mazeSpan: 4.8, hasCenterGazebo: false, hasLanternAndArch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Autumn Estate Maze', values: { colorway: 'autumn_manor', accentColor: '', mazeSpan: 6.4, hasCenterGazebo: true, hasLanternAndArch: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Lantern Labyrinth', values: { colorway: 'moonlit_frost', accentColor: '#3BF0D8', mazeSpan: 6.0, hasCenterGazebo: true, hasLanternAndArch: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Sundial Hedge Garden', values: { colorway: 'autumn_manor', accentColor: '#FF9E2C', mazeSpan: 5.2, hasCenterGazebo: false, hasLanternAndArch: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_wrought_iron_gate', 'victorian_gas_streetlamp', 'gothic_stone_gargoyle_statue', 'victorian_manor_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['midnight_yew', 'autumn_manor', 'moonlit_frost'], 'midnight_yew');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mazeSpan = clamp(options.mazeSpan, 4.8, 6.4, 5.6);
    const hasCenterGazebo = options.hasCenterGazebo !== undefined ? Boolean(options.hasCenterGazebo) : true;
    const hasLanternAndArch = options.hasLanternAndArch !== undefined ? Boolean(options.hasLanternAndArch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, mazeSpan, hasCenterGazebo, hasLanternAndArch, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        midnight_yew: {
            hedge: '#234F37', hedgeTop: '#316A49', stone: '#68707C', gravel: '#8D8F96',
            roof: '#343D4B', iron: '#2A3038', brass: '#C99A49', rose: '#9E263D', glow: '#FFAE38'
        },
        autumn_manor: {
            hedge: '#4A5D31', hedgeTop: '#6C7A3A', stone: '#76706A', gravel: '#A69886',
            roof: '#4D383D', iron: '#2F2C2D', brass: '#D4A24C', rose: '#C4452B', glow: '#FF9E2C'
        },
        moonlit_frost: {
            hedge: '#274B54', hedgeTop: '#46737D', stone: '#768291', gravel: '#9FAAB8',
            roof: '#2A3548', iron: '#272E3A', brass: '#B6C4D4', rose: '#6F4FA8', glow: '#3BF0D8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.midnight_yew;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanS = mazeSpan * S;
    const outerHalf = spanS * 0.44;
    const innerHalf = spanS * 0.245;
    const hedgeThick = 0.46 * S;
    const hedgeH = 1.48 * S;
    const plinthH = 0.28 * S;
    const groundY = plinthH + 0.024 * S;

    const L = strictLayout({
        S,
        plinthW: spanS + 0.56 * S,
        plinthD: spanS + 0.56 * S,
        plinthH,
        groundY,
        outerHalf,
        innerHalf,
        hedgeThick,
        hedgeH,
        innerHedgeH: 1.32 * S,
        curbH: 0.14 * S,
        entryGap: 1.18 * S,
        pierW: 0.52 * S,
        pierH: 1.92 * S,
        daisR: innerHalf * 0.68,
        daisH: 0.20 * S,
        gazeboR: innerHalf * 0.52,
        gazeboColH: 1.88 * S,
        gazeboRoofH: 1.32 * S,
        archTopY: groundY + 2.68 * S
    });

    const matStone = makeMat('mat_maze_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matGravel = makeMat('mat_maze_gravel', 'stone_mineral', { color: pal.gravel, roughness: 0.92, metalness: 0.01 });
    const matHedge = makeMat('mat_maze_hedge', 'primary_surface', { color: pal.hedge, roughness: 0.82, metalness: 0.02, microKind: 'bark', aoMode: 'warm' });
    const matHedgeTop = makeMat('mat_maze_hedge_top', 'secondary_trim', { color: pal.hedgeTop, roughness: 0.76, metalness: 0.02, aoMode: 'warm' });
    const matRoof = makeMat('mat_maze_roof', 'primary_surface', { color: pal.roof, roughness: 0.58, metalness: 0.08, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_maze_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_maze_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matRose = makeMat('mat_maze_rose', 'cloth_accent', { color: pal.rose, roughness: 0.62, metalness: 0.02 });
    const matGlow = makeMat('mat_maze_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.midnight_yew;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_maze_hedge) matByName.mat_maze_hedge.color.set(p.hedge);
        if (matByName.mat_maze_hedge_top) matByName.mat_maze_hedge_top.color.set(p.hedgeTop);
        if (matByName.mat_maze_stone) matByName.mat_maze_stone.color.set(p.stone);
        if (matByName.mat_maze_gravel) matByName.mat_maze_gravel.color.set(p.gravel);
        if (matByName.mat_maze_roof) matByName.mat_maze_roof.color.set(p.roof);
        if (matByName.mat_maze_iron) matByName.mat_maze_iron.color.set(p.iron);
        if (matByName.mat_maze_brass) matByName.mat_maze_brass.color.set(p.brass);
        if (matByName.mat_maze_rose) matByName.mat_maze_rose.color.set(p.rose);
        if (matByName.mat_maze_lantern_glow) {
            matByName.mat_maze_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_maze_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_maze_lantern_glow, g, 1.55);
        }
    });

    // 1. Stepped Stone Plinth, Gravel Courtyard Bed & Front Entry Steps
    const plinth = markNamedPart(makeMesh('maze_stone_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, roleProfile.smoothness || 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const gravelBed = markNamedPart(makeMesh('maze_gravel_bed', makeRoundedBox(L.plinthW - 0.36 * S, 0.048 * S, L.plinthD - 0.36 * S, 0.02 * S, 2, 2.5), matGravel));
    gravelBed.position.set(0, L.plinthH + 0.004 * S, 0);
    animGroup.add(gravelBed);

    const stepLower = makeMesh('entry_step_lower', makeRoundedBox(L.entryGap + 0.36 * S, 0.14 * S, 0.42 * S, 0.03 * S, 2, 2.45), matStone);
    stepLower.position.set(0, 0.07 * S, L.plinthD * 0.5 - 0.12 * S);
    const stepUpper = makeMesh('entry_step_upper', makeRoundedBox(L.entryGap + 0.16 * S, 0.16 * S, 0.30 * S, 0.03 * S, 2, 2.45), matStone);
    stepUpper.position.set(0, L.plinthH - 0.06 * S, L.plinthD * 0.5 - 0.28 * S);
    animGroup.add(stepLower, stepUpper);

    // Cobblestone trail leading through front entrance toward central courtyard
    const cobbleGeo = makeRoundedBox(0.36 * S, 0.042 * S, 0.26 * S, 0.015 * S, 1, 2.5);
    const trailPts = [
        [0, L.outerHalf + 0.04 * S, 0.03],
        [0.06 * S, L.outerHalf - 0.46 * S, -0.05],
        [-0.08 * S, L.innerHalf + 0.42 * S, 0.06],
        [0.44 * S, L.innerHalf + 0.40 * S, -0.04],
        [L.innerHalf + 0.36 * S, 0.28 * S, 0.04],
        [L.innerHalf + 0.34 * S, -0.32 * S, -0.05],
        [0, -(L.innerHalf + 0.44 * S), 0.02]
    ];
    for (let i = 0; i < trailPts.length; i++) {
        const [cx, cz, tiltY] = trailPts[i];
        const stone = makeMesh(`maze_cobble_${i + 1}`, cobbleGeo, matStone);
        stone.position.set(cx, L.groundY + 0.012 * S, cz);
        stone.rotation.y = tiltY;
        animGroup.add(stone);
    }
    cobbleGeo.dispose();

    // 2. Helper to build tapered boxwood hedge wall segments with stone curb + sculpted cloud-puff topiary trim
    const puffGeo = makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.11, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.05 });
    const roseGeo = makeSmoothBlob(0.085 * S, { wSeg: 6, hSeg: 5, amp: 0.14, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1 });

    const addHedgeSegment = (name, x, z, lenX, lenZ, h, addTrimCount = 2) => {
        const curb = makeMesh(`${name}_curb`, makeRoundedBox(lenX + 0.08 * S, L.curbH, lenZ + 0.08 * S, 0.025 * S, 1, 2.5), matStone);
        curb.position.set(x, L.groundY + L.curbH * 0.5 - 0.015 * S, z);
        animGroup.add(curb);

        const wall = makeMesh(name, makeRoundedBox(lenX, h, lenZ, 0.09 * S, 2, 2.35, 0.91), matHedge);
        wall.position.set(x, L.groundY + L.curbH - 0.03 * S + h * 0.5, z);
        animGroup.add(wall);

        const isAlongX = lenX >= lenZ;
        const span = Math.max(lenX, lenZ);
        for (let k = 0; k < addTrimCount; k++) {
            const frac = addTrimCount === 1 ? 0 : (k / (addTrimCount - 1) - 0.5) * 0.72;
            const px = x + (isAlongX ? frac * span : (rand() - 0.5) * 0.06 * S);
            const pz = z + (isAlongX ? (rand() - 0.5) * 0.06 * S : frac * span);
            const puff = makeMesh(`${name}_puff_${k + 1}`, puffGeo, matHedgeTop);
            puff.position.set(px, L.groundY + L.curbH + h - 0.08 * S, pz);
            puff.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
            const sc = 0.88 + rand() * 0.24;
            puff.scale.set(sc, sc * 0.85, sc);
            animGroup.add(puff);
        }
    };

    // Outer perimeter hedge walls (with +Z front gateway opening and -Z rear gothic stone niche)
    const frontWingLen = Math.max(0.75 * S, L.outerHalf - L.entryGap * 0.5 - L.pierW * 0.45);
    const frontWingCenterX = L.entryGap * 0.5 + frontWingLen * 0.5 + 0.04 * S;
    addHedgeSegment('hedge_outer_front_l', frontWingCenterX, L.outerHalf, frontWingLen, L.hedgeThick, L.hedgeH, 2);
    addHedgeSegment('hedge_outer_front_r', -frontWingCenterX, L.outerHalf, frontWingLen, L.hedgeThick, L.hedgeH, 2);

    const sideFullLen = L.outerHalf * 2 - L.pierW * 0.65;
    addHedgeSegment('hedge_outer_east', L.outerHalf, 0, L.hedgeThick, sideFullLen, L.hedgeH, 4);
    addHedgeSegment('hedge_outer_west', -L.outerHalf, 0, L.hedgeThick, sideFullLen, L.hedgeH, 4);

    const rearWingLen = L.outerHalf - 0.56 * S;
    const rearWingX = 0.48 * S + rearWingLen * 0.5;
    addHedgeSegment('hedge_outer_back_l', rearWingX, -L.outerHalf, rearWingLen, L.hedgeThick, L.hedgeH, 2);
    addHedgeSegment('hedge_outer_back_r', -rearWingX, -L.outerHalf, rearWingLen, L.hedgeThick, L.hedgeH, 2);

    // Inner labyrinth ring (staggered openings: front-left entry, right corridor, rear-right turn, west inner pocket)
    const innerSpan = L.innerHalf * 2;
    addHedgeSegment('hedge_inner_front_r', -L.innerHalf * 0.34, L.innerHalf, innerSpan * 0.68, L.hedgeThick * 0.86, L.innerHedgeH, 2);
    addHedgeSegment('hedge_inner_back_l', L.innerHalf * 0.32, -L.innerHalf, innerSpan * 0.68, L.hedgeThick * 0.86, L.innerHedgeH, 2);
    addHedgeSegment('hedge_inner_east_n', L.innerHalf, -L.innerHalf * 0.28, L.hedgeThick * 0.86, innerSpan * 0.54, L.innerHedgeH, 2);
    addHedgeSegment('hedge_inner_west_s', -L.innerHalf, L.innerHalf * 0.22, L.hedgeThick * 0.86, innerSpan * 0.58, L.innerHedgeH, 2);

    // Transverse baffle spurs for true labyrinth readability from top-down view
    const baffleLen = Math.max(0.55 * S, (L.outerHalf - L.innerHalf) - L.hedgeThick * 0.72);
    const midRing = (L.outerHalf + L.innerHalf) * 0.5;
    addHedgeSegment('hedge_baffle_east', midRing, 0.32 * S, baffleLen, L.hedgeThick * 0.82, L.innerHedgeH, 1);
    addHedgeSegment('hedge_baffle_west', -midRing, -0.38 * S, baffleLen, L.hedgeThick * 0.82, L.innerHedgeH, 1);

    // Gothic rose clusters tucked along front & inner hedge flanks
    for (const [ri, rx, ry, rz] of [
        [1, frontWingCenterX - 0.18 * S, L.groundY + 0.92 * S, L.outerHalf + L.hedgeThick * 0.45],
        [2, -frontWingCenterX + 0.22 * S, L.groundY + 1.05 * S, L.outerHalf + L.hedgeThick * 0.45],
        [3, -L.innerHalf * 0.38, L.groundY + 0.88 * S, L.innerHalf + L.hedgeThick * 0.40],
        [4, L.outerHalf + L.hedgeThick * 0.44, L.groundY + 0.96 * S, 0.45 * S]
    ]) {
        const rose = makeMesh(`gothic_rose_cluster_${ri}`, roseGeo, matRose);
        rose.position.set(rx, ry, rz);
        animGroup.add(rose);
    }
    puffGeo.dispose();
    roseGeo.dispose();

    // 3. Four Outer Corner Gothic Stone Piers + Sculpted Spiral Topiary Urns
    const pierShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierW, 0.045 * S, 2, 2.45, 0.92));
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.14 * S, 0.16 * S, L.pierW + 0.14 * S, 0.03 * S, 2, 2.45));
    const topiaryGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.16 * S, 0.08 * S], [0.10 * S, 0.16 * S],
        [0.24 * S, 0.28 * S], [0.22 * S, 0.44 * S], [0.14 * S, 0.52 * S],
        [0.18 * S, 0.64 * S], [0.11 * S, 0.78 * S], [0.05 * S, 0.92 * S], [0, 0.98 * S]
    ], 14);
    const urnBaseGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.13 * S, 0.07 * S], [0.09 * S, 0.12 * S], [0.17 * S, 0.22 * S], [0, 0.22 * S]
    ], 12);

    for (const [idx, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const px = sx * L.outerHalf;
        const pz = sz * L.outerHalf;
        const pier = makeMesh(`corner_pier_${idx}`, pierShaftGeo, matStone);
        pier.position.set(px, L.groundY + L.pierH * 0.5 - 0.02 * S, pz);
        const cap = makeMesh(`corner_pier_cap_${idx}`, pierCapGeo, matStone);
        cap.position.set(px, L.groundY + L.pierH + 0.04 * S, pz);
        const urn = makeMesh(`corner_urn_${idx}`, urnBaseGeo, matStone);
        urn.position.set(px, L.groundY + L.pierH + 0.11 * S, pz);
        const topiary = makeMesh(`corner_topiary_${idx}`, topiaryGeo, matHedgeTop);
        topiary.position.set(px, L.groundY + L.pierH + 0.29 * S, pz);
        animGroup.add(pier, cap, urn, topiary);
    }
    pierShaftGeo.dispose();
    pierCapGeo.dispose();
    topiaryGeo.dispose();
    urnBaseGeo.dispose();

    // 4. Rear (-Z) Gothic Stone Wall Alcove & Hero Asymmetry Props (Back_34 & Side Storytelling)
    const rearAlcove = markNamedPart(makeMesh('rear_gothic_alcove', makeRoundedBox(1.06 * S, L.hedgeH + 0.42 * S, 0.48 * S, 0.05 * S, 2, 2.45, 0.94), matStone));
    rearAlcove.position.set(0, L.groundY + (L.hedgeH + 0.42 * S) * 0.5 - 0.02 * S, -L.outerHalf);
    const rearCap = makeMesh('rear_alcove_cap', makeRoundedBox(1.22 * S, 0.18 * S, 0.62 * S, 0.03 * S, 2, 2.45), matStone);
    rearCap.position.set(0, L.groundY + L.hedgeH + 0.44 * S, -L.outerHalf);
    const rearFinial = makeMesh('rear_alcove_finial', makeLatheProfile([
        [0, 0], [0.12 * S, 0], [0.09 * S, 0.18 * S], [0.13 * S, 0.26 * S], [0.04 * S, 0.52 * S], [0, 0.56 * S]
    ], 10), matIron);
    rearFinial.position.set(0, L.groundY + L.hedgeH + 0.51 * S, -L.outerHalf);
    animGroup.add(rearAlcove, rearCap, rearFinial);

    // Asymmetric Gothic Stone Bench on front-right corridor edge (clamped strictly inside plinth)
    const benchX = -L.outerHalf + 0.96 * S;
    const benchZ = L.innerHalf + (L.outerHalf - L.innerHalf) * 0.5;
    const benchSeat = markNamedPart(makeMesh('gothic_stone_bench_seat', makeRoundedBox(0.86 * S, 0.10 * S, 0.34 * S, 0.025 * S, 2, 2.5), matStone));
    benchSeat.position.set(benchX, L.groundY + 0.38 * S, benchZ);
    animGroup.add(benchSeat);
    for (const sgn of [-1, 1]) {
        const leg = makeMesh(`gothic_bench_leg_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.38 * S, 0.28 * S, 0.02 * S, 1, 2.5), matStone);
        leg.position.set(benchX + sgn * 0.30 * S, L.groundY + 0.18 * S, benchZ);
        animGroup.add(leg);
    }

    // Asymmetric Weathered Obelisk Monolith in back-left corridor pocket
    const obeliskX = L.innerHalf + (L.outerHalf - L.innerHalf) * 0.52;
    const obeliskZ = -L.innerHalf - 0.14 * S;
    const obeliskBase = makeMesh('gothic_obelisk_base', makeRoundedBox(0.46 * S, 0.26 * S, 0.46 * S, 0.03 * S, 2, 2.5), matStone);
    obeliskBase.position.set(obeliskX, L.groundY + 0.12 * S, obeliskZ);
    const obeliskShaft = markNamedPart(makeMesh('gothic_obelisk_shaft', makeRoundedBox(0.30 * S, 1.38 * S, 0.30 * S, 0.03 * S, 2, 2.5, 0.52), matStone));
    obeliskShaft.position.set(obeliskX, L.groundY + 0.22 * S + 0.69 * S, obeliskZ);
    obeliskShaft.rotation.z = -0.04;
    animGroup.add(obeliskBase, obeliskShaft);

    // 5. Central Courtyard Stepped Dais + Compass Medallion Decal
    const daisBot = markNamedPart(makeMesh('maze_center_dais_bot', makeLatheProfile([
        [0, 0], [L.daisR, 0], [L.daisR, L.daisH * 0.55], [L.daisR - 0.04 * S, L.daisH * 0.6], [0, L.daisH * 0.6]
    ], 8), matStone));
    daisBot.position.set(0, L.groundY - 0.015 * S, 0);
    const daisTop = makeMesh('maze_center_dais_top', makeLatheProfile([
        [0, 0], [L.daisR * 0.86, 0], [L.daisR * 0.86, L.daisH * 0.45], [L.daisR * 0.83, L.daisH * 0.50], [0, L.daisH * 0.50]
    ], 8), matStone);
    daisTop.position.set(0, L.groundY + L.daisH * 0.54, 0);
    animGroup.add(daisBot, daisTop);

    const compassMat = makeCanvasDecal('mat_maze_compass_floor', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.stone, primaryColor: pal.brass, accentColor: pal.iron });
    }, { width: 512, height: 512, roughness: 0.55, metalness: 0.22, clipCircle: true });
    const compassDiam = L.daisR * 1.16;
    mountSurfaceDecal('maze_center_compass_decal', daisTop, compassMat, [compassDiam, compassDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    const daisSurfaceY = L.groundY + L.daisH + 0.01 * S;
    let roofMountY = daisSurfaceY + 1.15 * S;

    // 6. Central Gothic Pavilion Gazebo OR Sculpted Stone Sundial Altar (Structure Knob)
    if (hasCenterGazebo) {
        const gazeboGroupY = daisSurfaceY;
        const colTopY = gazeboGroupY + L.gazeboColH;
        const colAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
        const colCoords = colAngles.map(a => [Math.cos(a) * L.gazeboR, Math.sin(a) * L.gazeboR]);

        for (let i = 0; i < 4; i++) {
            const [cx, cz] = colCoords[i];
            const plinthCol = makeMesh(`gazebo_col_plinth_${i + 1}`, makeRoundedBox(0.22 * S, 0.24 * S, 0.22 * S, 0.025 * S, 1, 2.5), matStone);
            plinthCol.position.set(cx, gazeboGroupY + 0.10 * S, cz);
            animGroup.add(plinthCol);

            makeStrutBetween(`gazebo_iron_col_${i + 1}`, [cx, gazeboGroupY + 0.20 * S, cz], [cx, colTopY, cz], 0.052 * S, matIron, { parent: animGroup, embed: 0.03 * S });

            const [nx, nz] = colCoords[(i + 1) % 4];
            makeStrutBetween(`gazebo_eave_beam_${i + 1}`, [cx, colTopY - 0.06 * S, cz], [nx, colTopY - 0.06 * S, nz], 0.048 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        }

        const gazeboRoof = markNamedPart(makeMesh('gazebo_gothic_roof', makeLatheProfile([
            [0, 0], [L.gazeboR * 1.32, 0], [L.gazeboR * 1.28, 0.14 * S],
            [L.gazeboR * 0.92, L.gazeboRoofH * 0.34], [L.gazeboR * 0.56, L.gazeboRoofH * 0.66],
            [L.gazeboR * 0.22, L.gazeboRoofH * 0.90], [0.06 * S, L.gazeboRoofH], [0, L.gazeboRoofH + 0.04 * S]
        ], 8), matRoof));
        gazeboRoof.position.set(0, colTopY - 0.04 * S, 0);
        animGroup.add(gazeboRoof);

        const gazeboSpire = makeMesh('gazebo_spire_finial', makeLatheProfile([
            [0, 0], [0.10 * S, 0], [0.06 * S, 0.14 * S], [0.11 * S, 0.22 * S],
            [0.04 * S, 0.54 * S], [0, 0.62 * S]
        ], 10), matBrass);
        gazeboSpire.position.set(0, colTopY + L.gazeboRoofH - 0.02 * S, 0);
        animGroup.add(gazeboSpire);

        // Suspended central gazebo crystal lantern
        const lanternY = colTopY - 0.52 * S;
        makeStrutBetween('gazebo_lantern_rod', [0, colTopY + 0.05 * S, 0], [0, lanternY + 0.16 * S, 0], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const centerLanternCap = makeMesh('gazebo_lantern_cap', makeLatheProfile([
            [0, 0], [0.18 * S, 0], [0.12 * S, 0.12 * S], [0, 0.18 * S]
        ], 8), matIron);
        centerLanternCap.position.set(0, lanternY + 0.14 * S, 0);
        const centerLanternCore = markNamedPart(makeMesh('gazebo_lantern_glow', makeLatheProfile([
            [0, -0.14 * S], [0.10 * S, -0.08 * S], [0.12 * S, 0.04 * S], [0.08 * S, 0.14 * S], [0, 0.14 * S]
        ], 8), matGlow, false));
        centerLanternCore.position.set(0, lanternY, 0);
        animGroup.add(centerLanternCap, centerLanternCore);

        roofMountY = colTopY + L.gazeboRoofH + 0.58 * S;
    } else {
        const sundialPedestal = markNamedPart(makeMesh('maze_sundial_pedestal', makeLatheProfile([
            [0, 0], [0.34 * S, 0], [0.30 * S, 0.14 * S], [0.18 * S, 0.24 * S],
            [0.15 * S, 0.68 * S], [0.24 * S, 0.80 * S], [0.28 * S, 0.90 * S], [0, 0.90 * S]
        ], 12), matStone));
        sundialPedestal.position.set(0, daisSurfaceY - 0.015 * S, 0);
        const dialPlate = makeMesh('maze_sundial_plate', makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.24 * S, 0.04 * S], [0, 0.04 * S]
        ], 14), matBrass);
        dialPlate.position.set(0, daisSurfaceY + 0.88 * S, 0);
        const gnomon = makeMesh('maze_sundial_gnomon', makeRoundedBox(0.03 * S, 0.24 * S, 0.18 * S, 0.008 * S, 1, 2.5), matBrass);
        gnomon.position.set(0, daisSurfaceY + 1.00 * S, 0.02 * S);
        gnomon.rotation.x = -0.32;
        animGroup.add(sundialPedestal, dialPlate, gnomon);
        roofMountY = daisSurfaceY + 1.14 * S;
    }

    // 7. Front Entrance Wrought-Iron Gothic Archway, Gate Leaves & Corner Gas Lanterns (Structure Knob)
    if (hasLanternAndArch) {
        const postHalfX = L.entryGap * 0.5 + 0.18 * S;
        const postH = 2.08 * S;
        const gatePostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, postH, 0.36 * S, 0.04 * S, 2, 2.45, 0.94));
        const gateCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.15 * S, 0.46 * S, 0.03 * S, 2, 2.45));

        for (const sgn of [-1, 1]) {
            const gx = sgn * postHalfX;
            const gp = makeMesh(`entry_gatepost_${sgn > 0 ? 'l' : 'r'}`, gatePostGeo, matStone);
            gp.position.set(gx, L.groundY + postH * 0.5 - 0.02 * S, L.outerHalf);
            const gc = makeMesh(`entry_gatecap_${sgn > 0 ? 'l' : 'r'}`, gateCapGeo, matStone);
            gc.position.set(gx, L.groundY + postH + 0.04 * S, L.outerHalf);
            animGroup.add(gp, gc);
        }
        gatePostGeo.dispose();
        gateCapGeo.dispose();

        // Pointed gothic iron arch spanning cleanly between the two gateposts
        const archBaseY = L.groundY + postH - 0.08 * S;
        const archPeakY = L.archTopY;
        const archPts = [
            [-postHalfX, archBaseY, L.outerHalf],
            [-postHalfX * 0.82, archBaseY + (archPeakY - archBaseY) * 0.58, L.outerHalf],
            [-postHalfX * 0.36, archBaseY + (archPeakY - archBaseY) * 0.90, L.outerHalf],
            [0, archPeakY, L.outerHalf],
            [postHalfX * 0.36, archBaseY + (archPeakY - archBaseY) * 0.90, L.outerHalf],
            [postHalfX * 0.82, archBaseY + (archPeakY - archBaseY) * 0.58, L.outerHalf],
            [postHalfX, archBaseY, L.outerHalf]
        ];
        const archOuter = markNamedPart(makeMesh('gothic_entry_arch', makeTaperedTube(archPts, 0.055 * S, 20, 8), matIron));
        animGroup.add(archOuter);

        const archFinial = makeMesh('gothic_arch_finial', makeLatheProfile([
            [0, 0], [0.06 * S, 0], [0.04 * S, 0.16 * S], [0.08 * S, 0.24 * S], [0.025 * S, 0.44 * S], [0, 0.48 * S]
        ], 8), matBrass);
        archFinial.position.set(0, archPeakY - 0.02 * S, L.outerHalf);
        animGroup.add(archFinial);

        // Heraldic manor crest plaque mounted at the arch keystone
        const crestPlate = makeMesh('gothic_arch_crest_plate', makeRoundedBox(0.46 * S, 0.44 * S, 0.07 * S, 0.02 * S, 2, 2.5), matIron);
        crestPlate.position.set(0, archPeakY - 0.28 * S, L.outerHalf);
        animGroup.add(crestPlate);
        const crestMat = makeCanvasDecal('mat_maze_heraldry', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.iron, primaryColor: pal.brass, accentColor: pal.rose });
        }, { width: 512, height: 512, roughness: 0.38, metalness: 0.22 });
        mountSurfaceDecal('gothic_arch_crest_decal', crestPlate, crestMat, [0.36 * S, 0.36 * S], {
            face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
        });

        // Partially ajar wrought-iron entrance gate leaves
        for (const sgn of [-1, 1]) {
            const hingeX = sgn * (postHalfX - 0.16 * S);
            const leafW = L.entryGap * 0.42;
            const swingAngle = sgn * -0.42;
            const dx = -sgn * Math.cos(swingAngle) * leafW;
            const dz = -Math.sin(Math.abs(swingAngle)) * leafW;
            const endX = hingeX + dx;
            const endZ = L.outerHalf + dz;
            makeStrutBetween(`gate_rail_bot_${sgn > 0 ? 'l' : 'r'}`, [hingeX, L.groundY + 0.26 * S, L.outerHalf], [endX, L.groundY + 0.26 * S, endZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween(`gate_rail_top_${sgn > 0 ? 'l' : 'r'}`, [hingeX, L.groundY + 1.38 * S, L.outerHalf], [endX, L.groundY + 1.38 * S, endZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            for (let p = 1; p <= 3; p++) {
                const f = p / 3;
                const px = hingeX + dx * f;
                const pz = L.outerHalf + dz * f;
                makeStrutBetween(`gate_picket_${sgn > 0 ? 'l' : 'r'}_${p}`, [px, L.groundY + 0.24 * S, pz], [px, L.groundY + 1.54 * S, pz], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            }
        }

        // 4 Gothic Gas Lanterns (2 atop entrance gateposts + 2 on inner maze pedestals)
        const lanternGlassGeo = makeLatheProfile([
            [0, 0], [0.09 * S, 0], [0.12 * S, 0.18 * S], [0.08 * S, 0.26 * S], [0, 0.26 * S]
        ], 6);
        const lanternHoodGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.09 * S, 0.12 * S], [0.03 * S, 0.22 * S], [0, 0.24 * S]
        ], 6);
        const lanternPositions = [
            [postHalfX, L.groundY + postH + 0.11 * S, L.outerHalf, false],
            [-postHalfX, L.groundY + postH + 0.11 * S, L.outerHalf, false],
            [L.innerHalf + 0.02 * S, L.groundY, L.innerHalf + 0.02 * S, true],
            [-L.innerHalf - 0.02 * S, L.groundY, -L.innerHalf - 0.02 * S, true]
        ];
        for (let i = 0; i < lanternPositions.length; i++) {
            const [lx, ly, lz, hasPost] = lanternPositions[i];
            let headY = ly;
            if (hasPost) {
                const base = makeMesh(`lantern_post_base_${i + 1}`, makeRoundedBox(0.24 * S, 0.20 * S, 0.24 * S, 0.025 * S, 1, 2.5), matStone);
                base.position.set(lx, ly + 0.09 * S, lz);
                animGroup.add(base);
                makeStrutBetween(`lantern_post_shaft_${i + 1}`, [lx, ly + 0.16 * S, lz], [lx, ly + 1.58 * S, lz], 0.036 * S, matIron, { parent: animGroup, embed: 0.03 * S });
                headY = ly + 1.56 * S;
            } else {
                const collar = makeMesh(`lantern_collar_${i + 1}`, makeRoundedBox(0.18 * S, 0.10 * S, 0.18 * S, 0.02 * S, 1, 2.5), matIron);
                collar.position.set(lx, ly + 0.04 * S, lz);
                animGroup.add(collar);
                headY = ly + 0.08 * S;
            }
            const glass = makeMesh(`gothic_lantern_glow_${i + 1}`, lanternGlassGeo, matGlow, false);
            glass.position.set(lx, headY, lz);
            const hood = makeMesh(`gothic_lantern_hood_${i + 1}`, lanternHoodGeo, matIron);
            hood.position.set(lx, headY + 0.24 * S, lz);
            animGroup.add(glass, hood);
        }
        lanternGlassGeo.dispose();
        lanternHoodGeo.dispose();
    }

    // 8. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, daisSurfaceY, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_maze_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_maze_bounds', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}