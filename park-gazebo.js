// Asset: park_gazebo | Pack: nature | OpenPoly3D V1.0 Recipe
// Octagonal vinyl_chibi park gazebo with cupola/tiered roof, balustrades, benches & night lantern.
export const meta = {
    id: 'park_gazebo',
    name: 'Park Gazebo',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_lantern', 'seating_shelter', 'equippable_sockets'],
    sceneTags: ['gazebo', 'park', 'pavilion', 'garden', 'nature', 'architecture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_cedar', options: ['ivory_cedar', 'sage_verdigris', 'autumn_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pavilionRadius: { type: 'number', group: 'proportion', default: 2.0, min: 1.7, max: 2.4, step: 0.15 },
        roofStyle: { type: 'select', group: 'structure', default: 'cupola_dome', options: ['cupola_dome', 'tiered_pagoda'] },
        hasLanternAndPlanters: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ivory Cedar Gazebo',
            values: { colorway: 'ivory_cedar', accentColor: '', pavilionRadius: 2.0, roofStyle: 'cupola_dome', hasLanternAndPlanters: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Garden Arbour',
            values: { colorway: 'ivory_cedar', accentColor: '', pavilionRadius: 1.7, roofStyle: 'cupola_dome', hasLanternAndPlanters: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Verdigris Pavilion',
            values: { colorway: 'sage_verdigris', accentColor: '', pavilionRadius: 2.4, roofStyle: 'tiered_pagoda', hasLanternAndPlanters: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Twilight',
            values: { colorway: 'autumn_timber', accentColor: '#FF9E2C', pavilionRadius: 2.15, roofStyle: 'cupola_dome', hasLanternAndPlanters: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tiered Open Pagoda',
            values: { colorway: 'sage_verdigris', accentColor: '#FFB84D', pavilionRadius: 2.0, roofStyle: 'tiered_pagoda', hasLanternAndPlanters: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['park_wooden_bench', 'ornate_park_lamp', 'stone_garden_fountain', 'blossom_park_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_cedar', 'sage_verdigris', 'autumn_timber'], 'ivory_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pavilionRadius = clamp(options.pavilionRadius, 1.7, 2.4, 2.0);
    const roofStyle = pick(options.roofStyle, ['cupola_dome', 'tiered_pagoda'], 'cupola_dome');
    const hasLanternAndPlanters = options.hasLanternAndPlanters !== undefined ? Boolean(options.hasLanternAndPlanters) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pavilionRadius, roofStyle, hasLanternAndPlanters, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ivory_cedar: {
            paint: '#F3EBDC', timber: '#8F5E38', stone: '#858C96', roof: '#46685C',
            brass: '#D4A24C', turf: '#56A846', blossom: '#F07A94', glow: '#FF9E2C'
        },
        sage_verdigris: {
            paint: '#DCE6DC', timber: '#6E4C32', stone: '#7C848C', roof: '#3D7A72',
            brass: '#CFA254', turf: '#4E9E48', blossom: '#F5C451', glow: '#FFB84D'
        },
        autumn_timber: {
            paint: '#EDE0CA', timber: '#7A4624', stone: '#7A7672', roof: '#8B3E34',
            brass: '#D9A044', turf: '#6A9E3E', blossom: '#E8854A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rPlinth = pavilionRadius * S;
    const rTurf = rPlinth + 0.56 * S;
    const rDeck = rPlinth - 0.08 * S;
    const rColRing = rDeck - 0.14 * S;
    const turfH = 0.14 * S;
    const plinthH = 0.28 * S;
    const deckH = 0.08 * S;
    const plinthBaseY = turfH - 0.02 * S;
    const deckBaseY = plinthBaseY + plinthH - 0.01 * S;
    const deckTopY = deckBaseY + deckH;
    const colH = 2.18 * S;
    const eaveBaseY = deckTopY + colH - 0.04 * S;
    const fasciaH = 0.26 * S;
    const roofBaseY = eaveBaseY + fasciaH - 0.03 * S;
    const mainRoofH = (roofStyle === 'tiered_pagoda' ? 0.96 : 1.18) * S;
    const rRoofEave = rPlinth + 0.44 * S;
    const cupolaH = (roofStyle === 'tiered_pagoda' ? 0.92 : 0.84) * S;
    const roofTopY = roofBaseY + mainRoofH + cupolaH;

    const L = strictLayout({
        S, rPlinth, rTurf, rDeck, rColRing,
        turfH, plinthH, deckH, plinthBaseY, deckBaseY, deckTopY,
        colH, eaveBaseY, fasciaH, roofBaseY, mainRoofH, rRoofEave, cupolaH, roofTopY,
        rColBase: 0.115 * S, rColShaft: 0.072 * S,
        railTopY: deckTopY + 0.78 * S, railBotY: deckTopY + 0.16 * S
    });

    const matTurf = makeMat('mat_gazebo_turf', 'primary_surface', { color: pal.turf, roughness: 0.88, metalness: 0.02 });
    const matStone = makeMat('mat_gazebo_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02 });
    const matTimber = makeMat('mat_gazebo_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03 });
    const matPaint = makeMat('mat_gazebo_paint', 'secondary_trim', { color: pal.paint, roughness: 0.46, metalness: 0.04 });
    const matRoof = makeMat('mat_gazebo_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.08, microKind: 'roof_tiles' });
    const matBrass = makeMat('mat_gazebo_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_gazebo_iron', 'metal_hardware', { color: '#39404A', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matBlossom = makeMat('mat_gazebo_blossom', 'cloth_accent', { color: pal.blossom, roughness: 0.44, metalness: 0.02 });
    const matGlow = makeMat('mat_gazebo_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gazebo_paint) matByName.mat_gazebo_paint.color.set(p.paint);
        if (matByName.mat_gazebo_timber) matByName.mat_gazebo_timber.color.set(p.timber);
        if (matByName.mat_gazebo_stone) matByName.mat_gazebo_stone.color.set(p.stone);
        if (matByName.mat_gazebo_roof) matByName.mat_gazebo_roof.color.set(p.roof);
        if (matByName.mat_gazebo_turf) matByName.mat_gazebo_turf.color.set(p.turf);
        if (matByName.mat_gazebo_blossom) matByName.mat_gazebo_blossom.color.set(p.blossom);
        if (matByName.mat_gazebo_lantern_glow) {
            matByName.mat_gazebo_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_gazebo_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_gazebo_lantern_glow, g, 1.55);
        }
    });

    const octRotY = Math.PI / 8;
    const turfGeo = makeLatheProfile([
        [0, 0], [L.rTurf * 0.96, 0], [L.rTurf, L.turfH * 0.45],
        [L.rTurf * 0.97, L.turfH * 0.88], [L.rTurf * 0.92, L.turfH], [0, L.turfH]
    ], 16, null, 34);
    const turfPlinth = markNamedPart(makeMesh('gazebo_turf_plinth', turfGeo, matTurf));
    animGroup.add(turfPlinth);

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth + 0.05 * S, 0], [L.rPlinth + 0.05 * S, L.plinthH * 0.32],
        [L.rPlinth, L.plinthH * 0.42], [L.rPlinth, L.plinthH * 0.86],
        [L.rPlinth + 0.03 * S, L.plinthH * 0.94], [L.rPlinth + 0.015 * S, L.plinthH], [0, L.plinthH]
    ], 8, null, 28));
    const stonePlinth = markNamedPart(makeMesh('gazebo_stone_plinth', plinthGeo, matStone));
    stonePlinth.position.y = L.plinthBaseY;
    stonePlinth.rotation.y = octRotY;
    animGroup.add(stonePlinth);

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rDeck, 0], [L.rDeck, L.deckH * 0.85], [L.rDeck - 0.02 * S, L.deckH], [0, L.deckH]
    ], 8, null, 28);
    const woodDeck = markNamedPart(makeMesh('gazebo_wood_deck', deckGeo, matTimber));
    woodDeck.position.y = L.deckBaseY;
    woodDeck.rotation.y = octRotY;
    animGroup.add(woodDeck);

    const compassMat = makeCanvasDecal('mat_gazebo_floor_compass', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.timber, primaryColor: '#E8C478', accentColor: pal.roof
        });
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.08, clipCircle: true });
    mountSurfaceDecal('gazebo_floor_medallion', woodDeck, compassMat, [L.rDeck * 0.68, L.rDeck * 0.68], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const entryApothem = L.rPlinth * Math.cos(octRotY);
    const stepW1 = L.rColRing * 2 * Math.sin(octRotY) - 0.18 * S;
    const step1 = markNamedPart(makeMesh('gazebo_entry_step_upper', bakeConvexEdgeHighlight(makeRoundedBox(stepW1, 0.16 * S, 0.30 * S, 0.025 * S, 2, 2.4)), matStone));
    step1.position.set(0, L.plinthBaseY + 0.18 * S, entryApothem + 0.12 * S);
    const step2 = makeMesh('gazebo_entry_step_lower', bakeConvexEdgeHighlight(makeRoundedBox(stepW1 + 0.14 * S, 0.14 * S, 0.28 * S, 0.025 * S, 2, 2.4)), matStone);
    step2.position.set(0, L.plinthBaseY + 0.07 * S, entryApothem + 0.34 * S);
    animGroup.add(step1, step2);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.34 * S, 0.56 * S, 0.03 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`gazebo_entry_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matStone);
        cheek.position.set(sgn * (stepW1 * 0.5 + 0.09 * S), L.plinthBaseY + 0.17 * S, entryApothem + 0.20 * S);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const colCoords = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI / 4);
        colCoords.push({ ang, x: Math.sin(ang) * L.rColRing, z: Math.cos(ang) * L.rColRing });
    }

    const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rColBase, 0], [L.rColBase, 0.14 * S],
        [L.rColBase * 0.78, 0.18 * S], [L.rColShaft, 0.26 * S],
        [L.rColShaft * 0.92, L.colH * 0.78], [L.rColShaft * 1.15, L.colH * 0.83],
        [L.rColShaft * 0.94, L.colH * 0.87], [L.rColBase * 0.96, L.colH * 0.94],
        [L.rColBase * 1.08, L.colH], [0, L.colH]
    ], 10, null, 34));

    const plinthPedGeo = makeRoundedBox(0.26 * S, 0.12 * S, 0.26 * S, 0.028 * S, 2, 2.4);
    for (let i = 0; i < 8; i++) {
        const c = colCoords[i];
        const col = makeMesh(`gazebo_col_${i}`, colGeo, matPaint);
        col.position.set(c.x, L.deckTopY - 0.015 * S, c.z);
        const ped = makeMesh(`gazebo_col_ped_${i}`, plinthPedGeo, matTimber);
        ped.position.set(c.x, L.deckTopY + 0.045 * S, c.z);
        ped.rotation.y = c.ang;
        animGroup.add(col, ped);
    }
    colGeo.dispose();
    plinthPedGeo.dispose();

    const sideLen = 2 * L.rColRing * Math.sin(octRotY);
    const railSpan = sideLen - L.rColBase * 1.65;
    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpan, 0.085 * S, 0.105 * S, 0.022 * S, 2, 2.4));
    const botRailGeo = makeRoundedBox(railSpan, 0.07 * S, 0.085 * S, 0.018 * S, 1, 2.5);
    const kneeLen = 0.34 * S;

    for (let i = 0; i < 8; i++) {
        const a = colCoords[i];
        const b = colCoords[(i + 1) % 8];
        const mx = (a.x + b.x) * 0.5;
        const mz = (a.z + b.z) * 0.5;
        const edgeAng = Math.atan2(b.x - a.x, b.z - a.z);
        const rotY = edgeAng - Math.PI * 0.5;

        const dx = (b.x - a.x) / sideLen;
        const dz = (b.z - a.z) / sideLen;
        const braceY0 = L.eaveBaseY - kneeLen;
        const braceY1 = L.eaveBaseY + 0.04 * S;
        makeStrutBetween(`gazebo_brace_a_${i}`, [a.x, braceY0, a.z], [a.x + dx * kneeLen, braceY1, a.z + dz * kneeLen], 0.032 * S, matPaint, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween(`gazebo_brace_b_${i}`, [b.x, braceY0, b.z], [b.x - dx * kneeLen, braceY1, b.z - dz * kneeLen], 0.032 * S, matPaint, { parent: animGroup, embed: 0.025 * S });

        if (i === 7) continue;

        const tr = makeMesh(`gazebo_rail_top_${i}`, topRailGeo, matTimber);
        tr.position.set(mx, L.railTopY, mz);
        tr.rotation.y = rotY;
        const br = makeMesh(`gazebo_rail_bot_${i}`, botRailGeo, matPaint);
        br.position.set(mx, L.railBotY, mz);
        br.rotation.y = rotY;
        animGroup.add(tr, br);

        for (let k = -1; k <= 1; k++) {
            const frac = 0.5 + k * 0.26;
            const bx = a.x + (b.x - a.x) * frac;
            const bz = a.z + (b.z - a.z) * frac;
            makeStrutBetween(`gazebo_baluster_${i}_${k + 1}`, [bx, L.deckTopY, bz], [bx, L.railTopY, bz], 0.026 * S, matPaint, { parent: animGroup, embed: 0.02 * S });
        }
    }
    topRailGeo.dispose();
    botRailGeo.dispose();

    const benchSeatGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpan * 0.86, 0.075 * S, 0.36 * S, 0.02 * S, 2, 2.4));
    for (const bi of [1, 3, 5]) {
        const a = colCoords[bi];
        const b = colCoords[(bi + 1) % 8];
        const mx = (a.x + b.x) * 0.5;
        const mz = (a.z + b.z) * 0.5;
        const nx = -mx / Math.hypot(mx, mz);
        const nz = -mz / Math.hypot(mx, mz);
        const edgeAng = Math.atan2(b.x - a.x, b.z - a.z);
        const rotY = edgeAng - Math.PI * 0.5;
        const seatX = mx + nx * 0.22 * S;
        const seatZ = mz + nz * 0.22 * S;
        const seatY = L.deckTopY + 0.44 * S;

        const seat = makeMesh(`gazebo_bench_${bi}`, benchSeatGeo, matTimber);
        seat.position.set(seatX, seatY, seatZ);
        seat.rotation.y = rotY;
        animGroup.add(seat);

        for (const frac of [0.24, 0.76]) {
            const lx = a.x + (b.x - a.x) * frac + nx * 0.22 * S;
            const lz = a.z + (b.z - a.z) * frac + nz * 0.22 * S;
            makeStrutBetween(`gazebo_bench_leg_${bi}_${frac < 0.5 ? 'a' : 'b'}`, [lx, L.deckTopY, lz], [lx, seatY, lz], 0.032 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }
    }
    benchSeatGeo.dispose();

    const rFascia = L.rColRing + 0.14 * S;
    const fasciaGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [rFascia - 0.06 * S, 0], [rFascia - 0.02 * S, 0.06 * S],
        [rFascia, 0.10 * S], [rFascia, L.fasciaH - 0.05 * S],
        [rFascia + 0.06 * S, L.fasciaH], [0, L.fasciaH]
    ], 8, null, 28));
    const eaveFascia = markNamedPart(makeMesh('gazebo_eave_fascia', fasciaGeo, matPaint));
    eaveFascia.position.y = L.eaveBaseY;
    eaveFascia.rotation.y = octRotY;
    animGroup.add(eaveFascia);

    const plaqueApothem = (rFascia + 0.02 * S) * Math.cos(octRotY);
    const entryPlaque = markNamedPart(makeMesh('gazebo_entry_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.34 * S, 0.10 * S, 0.025 * S, 2, 2.4)), matTimber));
    entryPlaque.position.set(0, L.eaveBaseY + L.fasciaH * 0.56, plaqueApothem + 0.03 * S);
    animGroup.add(entryPlaque);

    const crestMat = makeCanvasDecal('mat_gazebo_entry_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.timber, primaryColor: '#F2D27A', accentColor: pal.roof
        });
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.16 });
    mountSurfaceDecal('gazebo_entry_crest_decal', entryPlaque, crestMat, [0.64 * S, 0.24 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    const roofTopR = (roofStyle === 'tiered_pagoda' ? 0.58 : 0.44) * S;
    const roofPts = [[0, -0.04 * S], [L.rRoofEave, -0.04 * S], [L.rRoofEave + 0.03 * S, 0.08 * S]];
    for (let k = 1; k <= 7; k++) {
        const t = k / 7;
        const r = L.rRoofEave + (roofTopR - L.rRoofEave) * Math.pow(t, 0.86);
        const y = 0.08 * S + (L.mainRoofH - 0.08 * S) * (t * t * 0.34 + t * 0.66);
        roofPts.push([r, y]);
    }
    roofPts.push([0, L.mainRoofH]);
    const mainRoofGeo = bakeConvexEdgeHighlight(makeLatheProfile(roofPts, 8, null, 26));
    const mainRoof = markNamedPart(makeMesh('gazebo_main_roof', mainRoofGeo, matRoof));
    mainRoof.position.y = L.roofBaseY;
    mainRoof.rotation.y = octRotY;
    animGroup.add(mainRoof);

    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI / 4);
        const sx = Math.sin(ang);
        const cz = Math.cos(ang);
        const ribPts = [
            [sx * (L.rRoofEave + 0.03 * S), L.roofBaseY + 0.08 * S, cz * (L.rRoofEave + 0.03 * S)],
            [sx * (L.rRoofEave * 0.64 + roofTopR * 0.36), L.roofBaseY + L.mainRoofH * 0.44, cz * (L.rRoofEave * 0.64 + roofTopR * 0.36)],
            [sx * (roofTopR + 0.02 * S), L.roofBaseY + L.mainRoofH + 0.01 * S, cz * (roofTopR + 0.02 * S)]
        ];
        const rib = makeMesh(`gazebo_hip_rib_${i}`, makeTaperedTube(ribPts, [0.048 * S, 0.042 * S, 0.034 * S], 10, 6), matTimber);
        animGroup.add(rib);
    }

    const crownY = L.roofBaseY + L.mainRoofH - 0.04 * S;
    if (roofStyle === 'cupola_dome') {
        const rCupola = 0.44 * S;
        const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [rCupola + 0.04 * S, 0], [rCupola + 0.04 * S, 0.07 * S],
            [rCupola, 0.09 * S], [rCupola, 0.34 * S], [rCupola + 0.06 * S, 0.39 * S], [0, 0.39 * S]
        ], 8, null, 28));
        const cupolaDrum = markNamedPart(makeMesh('gazebo_cupola_drum', drumGeo, matPaint));
        cupolaDrum.position.y = crownY;
        cupolaDrum.rotation.y = octRotY;
        animGroup.add(cupolaDrum);

        const domeGeo = makeLatheProfile([
            [0, 0], [rCupola + 0.05 * S, 0], [rCupola + 0.02 * S, 0.14 * S],
            [rCupola * 0.72, 0.28 * S], [rCupola * 0.34, 0.36 * S], [0, 0.39 * S]
        ], 12, null, 38);
        const cupolaDome = markNamedPart(makeMesh('gazebo_cupola_dome', domeGeo, matRoof));
        cupolaDome.position.y = crownY + 0.37 * S;
        animGroup.add(cupolaDome);

        const finialGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.08 * S, 0.06 * S], [0.12 * S, 0.13 * S],
            [0.05 * S, 0.21 * S], [0.028 * S, 0.32 * S], [0, 0.36 * S]
        ], 10, null, 34);
        const finial = markNamedPart(makeMesh('gazebo_finial', finialGeo, matBrass));
        finial.position.y = crownY + 0.74 * S;
        animGroup.add(finial);
    } else {
        const rCollar = 0.56 * S;
        const collarGeo = makeLatheProfile([
            [0, 0], [rCollar, 0], [rCollar, 0.30 * S], [rCollar + 0.04 * S, 0.34 * S], [0, 0.34 * S]
        ], 8, null, 28);
        const upperCollar = markNamedPart(makeMesh('gazebo_upper_collar', collarGeo, matPaint));
        upperCollar.position.y = crownY;
        upperCollar.rotation.y = octRotY;
        animGroup.add(upperCollar);

        const rUpperEave = rCollar + 0.42 * S;
        const upperRoofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [rUpperEave, 0], [rUpperEave + 0.02 * S, 0.06 * S],
            [rUpperEave * 0.52, 0.22 * S], [0.14 * S, 0.42 * S], [0, 0.46 * S]
        ], 8, null, 26));
        const upperRoof = markNamedPart(makeMesh('gazebo_upper_roof', upperRoofGeo, matRoof));
        upperRoof.position.y = crownY + 0.31 * S;
        upperRoof.rotation.y = octRotY;
        animGroup.add(upperRoof);

        const pagFinialGeo = makeLatheProfile([
            [0, 0], [0.12 * S, 0], [0.07 * S, 0.08 * S], [0.10 * S, 0.16 * S],
            [0.03 * S, 0.26 * S], [0, 0.32 * S]
        ], 10, null, 34);
        const pagFinial = markNamedPart(makeMesh('gazebo_pagoda_finial', pagFinialGeo, matBrass));
        pagFinial.position.y = crownY + 0.75 * S;
        animGroup.add(pagFinial);
    }

    if (hasLanternAndPlanters) {
        const lanternTopY = L.eaveBaseY + 0.04 * S;
        const lanternCenterY = L.eaveBaseY - 0.48 * S;
        makeStrutBetween('gazebo_lantern_rod', [0, lanternTopY, 0], [0, lanternCenterY + 0.16 * S, 0], 0.018 * S, matIron, { parent: animGroup, embed: 0.03 * S });

        const capGeo = makeLatheProfile([
            [0, 0], [0.19 * S, 0], [0.16 * S, 0.05 * S], [0.09 * S, 0.11 * S], [0.04 * S, 0.15 * S], [0, 0.16 * S]
        ], 8, null, 30);
        const lanternCap = markNamedPart(makeMesh('gazebo_lantern_cap', capGeo, matBrass));
        lanternCap.position.set(0, lanternCenterY + 0.08 * S, 0);
        animGroup.add(lanternCap);

        const coreGeo = makeLatheProfile([
            [0, 0], [0.08 * S, 0], [0.13 * S, 0.06 * S], [0.14 * S, 0.16 * S], [0.11 * S, 0.22 * S], [0, 0.22 * S]
        ], 8, null, 32);
        const lanternCore = markNamedPart(makeMesh('gazebo_lantern_core', coreGeo, matGlow, false));
        lanternCore.position.set(0, lanternCenterY - 0.12 * S, 0);
        animGroup.add(lanternCore);

        const baseGeo = makeLatheProfile([
            [0, 0], [0.04 * S, 0.04 * S], [0.12 * S, 0.09 * S], [0.14 * S, 0.13 * S], [0, 0.13 * S]
        ], 8, null, 30);
        const lanternBase = makeMesh('gazebo_lantern_base', baseGeo, matBrass);
        lanternBase.position.set(0, lanternCenterY - 0.23 * S, 0);
        animGroup.add(lanternBase);

        const planterX = L.rPlinth * 0.94 + 0.18 * S;
        const planterZ = 0.26 * S;
        const planterBox = markNamedPart(makeMesh('gazebo_side_planter', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.30 * S, 0.86 * S, 0.03 * S, 2, 2.4)), matTimber));
        planterBox.position.set(planterX, L.turfH + 0.13 * S, planterZ);
        animGroup.add(planterBox);

        const bushGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.05, scaleY: 0.85, scaleZ: 1.15 });
        const budGeo = makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1 });
        for (const [pi, dz] of [[-0.24 * S], [0], [0.24 * S]].map((v, idx) => [idx, v[0]])) {
            const pBush = makeMesh(`gazebo_planter_foliage_${pi}`, bushGeo, matTurf);
            pBush.position.set(planterX, L.turfH + 0.30 * S, planterZ + dz);
            pBush.rotation.y = rand() * Math.PI;
            const bud = makeMesh(`gazebo_planter_blossom_${pi}`, budGeo, matBlossom);
            bud.position.set(planterX + 0.04 * S, L.turfH + 0.42 * S, planterZ + dz + 0.02 * S);
            animGroup.add(pBush, bud);
        }
        bushGeo.dispose();
        budGeo.dispose();

        const postX = -(L.rPlinth * 0.72 + 0.22 * S);
        const postZ = L.rPlinth * 0.72 + 0.18 * S;
        const bollardGeo = makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.11 * S, 0.18 * S], [0.06 * S, 0.24 * S],
            [0.045 * S, 1.05 * S], [0.085 * S, 1.12 * S], [0, 1.14 * S]
        ], 10, null, 34);
        const pathLampPost = markNamedPart(makeMesh('gazebo_path_lamp_post', bollardGeo, matIron));
        pathLampPost.position.set(postX, L.turfH - 0.02 * S, postZ);
        const pathLampGlobe = makeMesh('gazebo_path_lamp_globe', makeSmoothBlob(0.12 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matGlow, false);
        pathLampGlobe.position.set(postX, L.turfH + 1.20 * S, postZ);
        const pathLampCap = makeMesh('gazebo_path_lamp_cap', makeLatheProfile([[0, 0], [0.15 * S, 0], [0.08 * S, 0.06 * S], [0, 0.10 * S]], 8, null, 30), matBrass);
        pathLampCap.position.set(postX, L.turfH + 1.28 * S, postZ);
        animGroup.add(pathLampPost, pathLampGlobe, pathLampCap);
    }

    const shrubGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.13, scaleX: 1.22, scaleY: 0.78, scaleZ: 1.12 });
    const shrubSpots = [
        [L.rPlinth * 0.74 + 0.18 * S, L.rPlinth * 0.68 + 0.14 * S],
        [-(L.rPlinth * 0.88 + 0.14 * S), -(L.rPlinth * 0.42 + 0.12 * S)],
        [L.rPlinth * 0.45 + 0.10 * S, -(L.rPlinth * 0.88 + 0.14 * S)]
    ];
    for (let si = 0; si < shrubSpots.length; si++) {
        const [sx, sz] = shrubSpots[si];
        const shrub = makeMesh(`gazebo_hedge_shrub_${si}`, shrubGeo, matTurf);
        shrub.position.set(sx, L.turfH + 0.14 * S, sz);
        shrub.rotation.y = (si * 1.4) + (rand() - 0.5) * 0.3;
        animGroup.add(shrub);
    }
    shrubGeo.dispose();

    addSocket('front_entry', animGroup, [0, L.deckTopY, entryApothem + 0.42 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.roofTopY + 0.24 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([turfPlinth, stonePlinth, woodDeck], { name: 'col_gazebo_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([eaveFascia, mainRoof], { name: 'col_gazebo_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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