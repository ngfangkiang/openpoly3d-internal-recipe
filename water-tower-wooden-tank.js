// Asset: water_tower_wooden_tank | Pack: wild_west | OpenPoly3D V1.0 Recipe
// Blueprint: Wooden stave water tower on battered timber trestle with iron tension hoops,
// conical shingled roof, side ladder, frost-box riser, and articulated fill spout + lantern.

export const meta = {
    id: 'water_tower_wooden_tank',
    name: 'Wooden Tank Water Tower',
    pack: 'wild_west',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_beacon', 'equippable_sockets', 'water_supply'],
    sceneTags: ['water_tower', 'wooden_tank', 'wild_west', 'farm', 'railway', 'tower', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_iron', options: ['cedar_iron', 'redwood_brass', 'weathered_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 6.3, min: 5.2, max: 7.4, step: 0.55 },
        tankRadius: { type: 'number', group: 'proportion', default: 1.45, min: 1.25, max: 1.65, step: 0.1 },
        hasSpoutAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cedar Frontier Tower',
            values: { colorway: 'cedar_iron', accentColor: '', towerHeight: 6.3, tankRadius: 1.45, hasSpoutAndLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Ranch Tank',
            values: { colorway: 'weathered_pine', accentColor: '', towerHeight: 5.2, tankRadius: 1.25, hasSpoutAndLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Railway Tower',
            values: { colorway: 'redwood_brass', accentColor: '', towerHeight: 7.4, tankRadius: 1.65, hasSpoutAndLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Lit Depot',
            values: { colorway: 'cedar_iron', accentColor: '#FF9E2C', towerHeight: 6.85, tankRadius: 1.55, hasSpoutAndLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Wide Bare Cistern',
            values: { colorway: 'redwood_brass', accentColor: '#FFBE42', towerHeight: 5.75, tankRadius: 1.55, hasSpoutAndLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['wild_west_windmill_pump', 'wooden_railroad_trestle', 'frontier_horse_trough', 'ranch_corral_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, lodSeg, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, inferWorldTerrainRoleProfile,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_iron', 'redwood_brass', 'weathered_pine'], 'cedar_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 5.2, 7.4, 6.3);
    const tankRadius = clamp(options.tankRadius, 1.25, 1.65, 1.45);
    const hasSpoutAndLantern = options.hasSpoutAndLantern !== undefined ? Boolean(options.hasSpoutAndLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, towerHeight, tankRadius, hasSpoutAndLantern, nightMode });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_iron: {
            stave: '#A86E3E', timber: '#6E4726', stone: '#B59B7C',
            roof: '#5D4838', iron: '#3A414A', brass: '#D4A24C',
            plaqueBg: '#4E331D', plaqueText: '#F5E4C3', glow: '#FF9E2C'
        },
        redwood_brass: {
            stave: '#9B4B34', timber: '#5A3122', stone: '#A98A6B',
            roof: '#493A34', iron: '#343A44', brass: '#E0AC48',
            plaqueBg: '#3F2319', plaqueText: '#FCEAD2', glow: '#FFAE38'
        },
        weathered_pine: {
            stave: '#9E8B70', timber: '#685947', stone: '#9B9488',
            roof: '#525C64', iron: '#434A54', brass: '#C79B4B',
            plaqueBg: '#463F36', plaqueText: '#EFE8DA', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28;
    const tankH = 2.05 + (tankRadius - 1.25) * 0.65;
    const roofH = 1.18 + (tankRadius - 1.25) * 0.45;
    const deckThick = 0.22;
    const trestleH = Math.max(2.15, towerHeight - plinthH - deckThick - tankH - roofH);
    const deckY = plinthH + trestleH;
    const tankBotY = deckY + deckThick - 0.03;
    const tankTopY = tankBotY + tankH;
    const roofBotY = tankTopY - 0.06;
    const roofTopY = roofBotY + roofH;
    const rDeck = tankRadius + 0.40;
    const rRoof = tankRadius * 1.20;
    const legTopHalf = tankRadius * 0.66;
    const legBotHalf = legTopHalf + trestleH * 0.145;
    const plinthSize = (legBotHalf + 0.52) * 2;

    const L = strictLayout({
        plinthW: plinthSize,
        plinthH,
        plinthD: plinthSize,
        trestleH,
        deckY,
        deckThick,
        rDeck,
        rTank: tankRadius,
        rTankTop: tankRadius * 0.94,
        tankH,
        tankBotY,
        tankTopY,
        rRoof,
        roofH,
        roofBotY,
        roofTopY,
        finialTopY: roofTopY + 0.62,
        legTopHalf,
        legBotHalf,
        rLeg: 0.125,
        rBrace: 0.068,
        rPipe: 0.24,
        hasSpoutAndLantern
    });

    const matStone = makeMat('mat_wt_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matTimber = makeMat('mat_wt_timber', 'wood_natural', { color: pal.timber, roughness: 0.76, metalness: 0.02 });
    const matStave = makeMat('mat_wt_stave', 'primary_surface', { color: pal.stave, roughness: 0.70, metalness: 0.02, microKind: 'wood' });
    const matRoof = makeMat('mat_wt_roof', 'secondary_trim', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_wt_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_wt_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matFoliage = makeMat('mat_wt_scrub', 'primary_surface', { color: '#6E8F4E', roughness: 0.86, metalness: 0.02 });
    const matGlass = makeMat('mat_wt_glass', 'glass_clear', {
        color: '#C8E8F8', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_wt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wt_stone) matByName.mat_wt_stone.color.set(p.stone);
        if (matByName.mat_wt_timber) matByName.mat_wt_timber.color.set(p.timber);
        if (matByName.mat_wt_stave) matByName.mat_wt_stave.color.set(p.stave);
        if (matByName.mat_wt_roof) matByName.mat_wt_roof.color.set(p.roof);
        if (matByName.mat_wt_iron) matByName.mat_wt_iron.color.set(p.iron);
        if (matByName.mat_wt_brass) matByName.mat_wt_brass.color.set(p.brass);
        if (matByName.mat_wt_glow) {
            matByName.mat_wt_glow.color.set(g);
            setDayEmissive(matByName.mat_wt_glow, g, 0.22);
            setNightEmissive(matByName.mat_wt_glow, g, 1.55);
        }
    });

    // 1. Grounded Miniature Plinth, Footing Piers & Desert Scrub
    const plinth = markNamedPart(makeMesh(
        'tower_stone_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10, 2, 2.4),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const valvePad = makeMesh(
        'tower_center_pad',
        makeRoundedBox(1.18, 0.10, 1.18, 0.04, 2, 2.5, 0.92),
        matStone
    );
    valvePad.position.set(0, L.plinthH + 0.03, 0);
    animGroup.add(valvePad);

    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.52, 0.34, 0.52, 0.05, 2, 2.45, 0.80));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.10, 0.32, 0.02, 1, 2.5));
    const legCorners = [
        [-1, -1, 'rb'], [1, -1, 'lb'], [1, 1, 'lf'], [-1, 1, 'rf']
    ];
    for (const [sx, sz, tag] of legCorners) {
        const px = sx * L.legBotHalf;
        const pz = sz * L.legBotHalf;
        const pier = makeMesh(`footing_pier_${tag}`, pierGeo, matStone);
        pier.position.set(px, L.plinthH + 0.14, pz);
        const shoe = makeMesh(`footing_shoe_${tag}`, shoeGeo, matIron);
        shoe.position.set(px, L.plinthH + 0.30, pz);
        animGroup.add(pier, shoe);
    }
    pierGeo.dispose();
    shoeGeo.dispose();

    const scrubGeo = makeSmoothBlob(0.28, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.15 });
    const scrubLim = L.plinthW * 0.5 - 0.38;
    for (const [si, sx, sz, sc] of [
        [1, -scrubLim, scrubLim * 0.85, 1.0],
        [2, scrubLim * 0.88, -scrubLim * 0.82, 0.88],
        [3, -scrubLim * 0.80, -scrubLim * 0.88, 0.76]
    ]) {
        const scrub = makeMesh(`plinth_scrub_${si}`, scrubGeo, matFoliage);
        scrub.position.set(sx, L.plinthH + 0.12 * sc, sz);
        scrub.scale.setScalar(sc);
        scrub.rotation.y = rand() * Math.PI;
        animGroup.add(scrub);
    }
    scrubGeo.dispose();

    // 2. Battered Timber Trestle Frame, Cross-Bracing & Central Frost-Box Riser
    const legBotY = L.plinthH + 0.28;
    const legTopY = L.deckY + 0.04;
    const evalLegXY = (sx, sz, y) => {
        const t = (y - legBotY) / (legTopY - legBotY);
        const h = L.legBotHalf + (L.legTopHalf - L.legBotHalf) * t;
        return [sx * h, sz * h];
    };

    const trestleGroup = markNamedPart(K.makeGroup('tower_trestle_frame'));
    animGroup.add(trestleGroup);

    for (const [sx, sz, tag] of legCorners) {
        makeStrutBetween(
            `trestle_leg_${tag}`,
            [sx * L.legBotHalf, legBotY, sz * L.legBotHalf],
            [sx * L.legTopHalf, legTopY, sz * L.legTopHalf],
            L.rLeg, matTimber, { parent: trestleGroup, embed: 0.04, radialSeg: lodSeg(8, 6) }
        );
    }

    const tier1Y = legBotY + (legTopY - legBotY) * 0.48;
    const tier2Y = legBotY + (legTopY - legBotY) * 0.90;
    const sidePairs = [
        [0, 1, 'back'], [1, 2, 'left'], [2, 3, 'front'], [3, 0, 'right']
    ];
    for (const [iA, iB, sTag] of sidePairs) {
        const [ax, az] = legCorners[iA];
        const [bx, bz] = legCorners[iB];
        const [a0x, a0z] = evalLegXY(ax, az, legBotY + 0.14);
        const [b0x, b0z] = evalLegXY(bx, bz, legBotY + 0.14);
        const [a1x, a1z] = evalLegXY(ax, az, tier1Y);
        const [b1x, b1z] = evalLegXY(bx, bz, tier1Y);
        const [a2x, a2z] = evalLegXY(ax, az, tier2Y);
        const [b2x, b2z] = evalLegXY(bx, bz, tier2Y);

        makeStrutBetween(`girt_mid_${sTag}`, [a1x, tier1Y, a1z], [b1x, tier1Y, b1z], 0.085, matTimber, { parent: trestleGroup, embed: 0.03, radialSeg: lodSeg(8, 6) });
        makeStrutBetween(`girt_top_${sTag}`, [a2x, tier2Y, a2z], [b2x, tier2Y, b2z], 0.085, matTimber, { parent: trestleGroup, embed: 0.03, radialSeg: lodSeg(8, 6) });

        // Offset crossing X-braces slightly outward/inward to eliminate coplanar overlap
        const nx = (ax === bx) ? ax * 0.028 : 0;
        const nz = (az === bz) ? az * 0.028 : 0;
        makeStrutBetween(`xbrace_lo_a_${sTag}`, [a0x + nx, legBotY + 0.14, a0z + nz], [b1x + nx, tier1Y, b1z + nz], L.rBrace, matTimber, { parent: trestleGroup, embed: 0.03, radialSeg: lodSeg(6, 6) });
        makeStrutBetween(`xbrace_lo_b_${sTag}`, [b0x - nx, legBotY + 0.14, b0z - nz], [a1x - nx, tier1Y, a1z - nz], L.rBrace, matTimber, { parent: trestleGroup, embed: 0.03, radialSeg: lodSeg(6, 6) });
        makeStrutBetween(`xbrace_hi_a_${sTag}`, [a1x + nx, tier1Y, a1z + nz], [b2x + nx, tier2Y, b2z + nz], L.rBrace, matTimber, { parent: trestleGroup, embed: 0.03, radialSeg: lodSeg(6, 6) });
        makeStrutBetween(`xbrace_hi_b_${sTag}`, [b1x - nx, tier1Y, b1z - nz], [a2x - nx, tier2Y, a2z - nz], L.rBrace, matTimber, { parent: trestleGroup, embed: 0.03, radialSeg: lodSeg(6, 6) });
    }

    // Central insulated standpipe riser + flanges + ground shut-off valve
    const pipeH = L.tankBotY - L.plinthH + 0.12;
    const riserPts = [
        [0, 0], [L.rPipe * 1.35, 0], [L.rPipe * 1.35, 0.16],
        [L.rPipe, 0.20], [L.rPipe, pipeH * 0.46],
        [L.rPipe * 1.18, pipeH * 0.47], [L.rPipe * 1.18, pipeH * 0.51],
        [L.rPipe, pipeH * 0.52], [L.rPipe, pipeH - 0.14],
        [L.rPipe * 1.30, pipeH - 0.10], [L.rPipe * 1.30, pipeH], [0, pipeH]
    ];
    const riserPipe = markNamedPart(makeMesh(
        'central_riser_pipe',
        makeLatheProfile(riserPts, lodSeg(14, 10)),
        matIron
    ));
    riserPipe.position.set(0, L.plinthH + 0.04, 0);
    animGroup.add(riserPipe);

    const valveStem = makeStrutBetween(
        'ground_valve_stem',
        [0, L.plinthH + 0.72, L.rPipe - 0.04],
        [0, L.plinthH + 0.72, L.rPipe + 0.24],
        0.045, matBrass, { parent: animGroup, embed: 0.02, radialSeg: 8 }
    );
    const valveWheelGeo = new THREE.TorusGeometry(0.14, 0.024, 8, lodSeg(14, 10));
    const valveWheel = makeMesh('ground_valve_wheel', valveWheelGeo, matBrass);
    valveWheel.position.set(0, L.plinthH + 0.72, L.rPipe + 0.24);
    animGroup.add(valveWheel);
    for (let s = 0; s < 4; s++) {
        const ang = (s / 4) * Math.PI * 2;
        makeStrutBetween(
            `valve_spoke_${s}`,
            [0, L.plinthH + 0.72, L.rPipe + 0.24],
            [Math.cos(ang) * 0.13, L.plinthH + 0.72 + Math.sin(ang) * 0.13, L.rPipe + 0.24],
            0.014, matBrass, { parent: animGroup, embed: 0.01, radialSeg: 6 }
        );
    }

    // 3. Timber Deck Platform, Joists & Catwalk Handrail
    const girderSpan = L.rDeck * 1.88;
    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(girderSpan, 0.20, 0.20, 0.03, 1, 2.5));
    for (const gz of [-L.legTopHalf, 0, L.legTopHalf]) {
        const g = makeMesh(`deck_girder_${gz.toFixed(2).replace('-', 'n')}`, girderGeo, matTimber);
        g.position.set(0, L.deckY - 0.08, gz);
        animGroup.add(g);
    }
    girderGeo.dispose();

    const deckPts = [
        [0, 0], [L.rDeck - 0.05, 0], [L.rDeck, 0.04],
        [L.rDeck, L.deckThick - 0.04], [L.rDeck - 0.04, L.deckThick], [0, L.deckThick]
    ];
    const deckPlatform = markNamedPart(makeMesh(
        'catwalk_deck_platform',
        makeLatheProfile(deckPts, lodSeg(16, 12)),
        matTimber
    ));
    deckPlatform.position.set(0, L.deckY, 0);
    animGroup.add(deckPlatform);

    // Perimeter catwalk safety handrail (8-sided ring with gap for ladder at front-right)
    const railCount = 8;
    const rRail = L.rDeck - 0.09;
    const railBotY = L.deckY + L.deckThick - 0.02;
    const railTopY = railBotY + 0.78;
    const railMidY = railBotY + 0.40;
    const postPos = [];
    for (let i = 0; i < railCount; i++) {
        const ang = (i / railCount) * Math.PI * 2 + Math.PI / 8;
        const rx = Math.cos(ang) * rRail;
        const rz = Math.sin(ang) * rRail;
        postPos.push([rx, rz]);
        makeStrutBetween(`rail_post_${i}`, [rx, railBotY, rz], [rx, railTopY, rz], 0.038, matTimber, { parent: animGroup, embed: 0.03, radialSeg: 6 });
    }
    for (let i = 0; i < railCount; i++) {
        // Leave segment i === 2 (front-right ladder entry) open
        if (i === 2) continue;
        const pA = postPos[i];
        const pB = postPos[(i + 1) % railCount];
        makeStrutBetween(`rail_top_${i}`, [pA[0], railTopY - 0.04, pA[1]], [pB[0], railTopY - 0.04, pB[1]], 0.032, matTimber, { parent: animGroup, embed: 0.02, radialSeg: 6 });
        makeStrutBetween(`rail_mid_${i}`, [pA[0], railMidY, pA[1]], [pB[0], railMidY, pB[1]], 0.024, matTimber, { parent: animGroup, embed: 0.02, radialSeg: 6 });
    }

    // 4. Wooden Stave Water Tank, Sculpted Stave Ribs & Iron Tension Hoops
    const tankPts = [
        [0, 0], [L.rTank * 0.96, 0], [L.rTank, 0.06],
        [L.rTank * 0.985, L.tankH * 0.35], [L.rTank * 0.965, L.tankH * 0.70],
        [L.rTankTop, L.tankH - 0.05], [L.rTankTop - 0.05, L.tankH], [0, L.tankH]
    ];
    const tankBody = markNamedPart(makeMesh(
        'wooden_tank_body',
        makeLatheProfile(tankPts, lodSeg(20, 14)),
        matStave
    ));
    tankBody.position.set(0, L.tankBotY, 0);
    animGroup.add(tankBody);

    const evalTankR = (frac) => L.rTank + (L.rTankTop - L.rTank) * frac;
    const staveSlope = Math.atan2(L.rTank - L.rTankTop, L.tankH);
    const staveCount = 12;
    const staveGeo = makeRoundedBox(0.24, L.tankH - 0.06, 0.075, 0.018, 1, 2.5);
    for (let i = 0; i < staveCount; i++) {
        const ang = (i / staveCount) * Math.PI * 2;
        const rMid = evalTankR(0.5) - 0.008 + (rand() - 0.5) * 0.008;
        const stave = makeMesh(`tank_stave_rib_${i}`, staveGeo, matStave);
        stave.position.set(Math.sin(ang) * rMid, L.tankBotY + L.tankH * 0.5, Math.cos(ang) * rMid);
        stave.rotation.set(0, ang, 0);
        stave.rotateX(-staveSlope);
        animGroup.add(stave);
    }
    staveGeo.dispose();

    // 5 iron tension hoops + turnbuckle tension lugs
    const hoopFracs = [0.10, 0.26, 0.46, 0.68, 0.88];
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.09, 0.14, 0.018, 1, 2.5));
    for (let h = 0; h < hoopFracs.length; h++) {
        const f = hoopFracs[h];
        const rH = evalTankR(f) + 0.042;
        const hoopGeo = new THREE.TorusGeometry(rH, 0.032, 8, lodSeg(24, 16));
        const hoop = makeMesh(`tank_iron_hoop_${h}`, hoopGeo, matIron);
        hoop.rotation.x = Math.PI * 0.5;
        hoop.position.set(0, L.tankBotY + L.tankH * f, 0);
        animGroup.add(hoop);

        const lugAng = (h % 2 === 0 ? 0.55 : -0.55) + Math.PI * 0.25;
        const lug = makeMesh(`hoop_turnbuckle_${h}`, lugGeo, matBrass);
        lug.position.set(Math.sin(lugAng) * (rH + 0.03), L.tankBotY + L.tankH * f, Math.cos(lugAng) * (rH + 0.03));
        lug.rotation.y = lugAng;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // Front Wooden Emblem Plaque + 512px Painted Water Tower Decal
    const plaqueY = L.tankBotY + L.tankH * 0.56;
    const plaqueZ = evalTankR(0.56) + 0.08;
    const plaqueW = Math.min(1.26, L.rTank * 0.84);
    const plaqueH = 0.56;
    const plaqueMesh = markNamedPart(makeMesh(
        'tank_front_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.08, 0.022, 2, 2.45)),
        matTimber
    ));
    plaqueMesh.position.set(0, plaqueY, plaqueZ);
    plaqueMesh.rotation.x = -staveSlope;
    animGroup.add(plaqueMesh);

    const emblemMat = makeCanvasDecal('mat_wt_emblem_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.plaqueBg, primaryColor: pal.brass, accentColor: pal.stave
        });
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.plaqueText;
        ctx2d.font = 'bold 104px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('WATER CO.', w * 0.5, h * 0.42, w - 80);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 58px monospace';
        ctx2d.fillText('EST. 1889', w * 0.5, h * 0.74, w - 110);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('tank_emblem_decal', plaqueMesh, emblemMat, [plaqueW * 0.90, plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.008, parent: animGroup
    });

    // Side Water-Level Depth Gauge Board (-X side for back_34 / side richness)
    const gaugeX = -(evalTankR(0.5) + 0.075);
    const gaugeBoard = markNamedPart(makeMesh(
        'water_level_gauge_board',
        makeRoundedBox(0.07, L.tankH * 0.82, 0.24, 0.016, 1, 2.5),
        matTimber
    ));
    gaugeBoard.position.set(gaugeX, L.tankBotY + L.tankH * 0.50, 0);
    gaugeBoard.rotation.z = staveSlope;
    animGroup.add(gaugeBoard);

    const gaugeMarker = makeMesh(
        'water_level_float_target',
        bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.14, 0.28, 0.02, 1, 2.5)),
        matBrass
    );
    gaugeMarker.position.set(gaugeX - 0.02, L.tankBotY + L.tankH * 0.64, 0);
    animGroup.add(gaugeMarker);

    const gaugeGlowDot = makeMesh(
        'water_level_indicator_glow',
        makeRoundedBox(0.03, 0.07, 0.16, 0.01, 1, 2.5),
        matGlow, false
    );
    gaugeGlowDot.position.set(gaugeX - 0.06, L.tankBotY + L.tankH * 0.64, 0);
    animGroup.add(gaugeGlowDot);

    // 5. Conical Shingled Roof, Eave Collar, Maintenance Hatch & Finial
    const roofPts = [
        [0, 0], [L.rRoof, 0], [L.rRoof, 0.08],
        [L.rRoof * 0.82, L.roofH * 0.22],
        [L.rRoof * 0.56, L.roofH * 0.52],
        [L.rRoof * 0.26, L.roofH * 0.84],
        [0.14, L.roofH], [0, L.roofH]
    ];
    const roofMesh = markNamedPart(makeMesh(
        'conical_shingled_roof',
        makeLatheProfile(roofPts, lodSeg(16, 12)),
        matRoof
    ));
    roofMesh.position.set(0, L.roofBotY, 0);
    animGroup.add(roofMesh);

    const fasciaPts = [
        [0, 0], [L.rTankTop + 0.14, 0], [L.rTankTop + 0.16, 0.12], [0, 0.12]
    ];
    const eaveFascia = makeMesh('roof_eave_fascia', makeLatheProfile(fasciaPts, lodSeg(16, 12)), matTimber);
    eaveFascia.position.set(0, L.roofBotY - 0.09, 0);
    animGroup.add(eaveFascia);

    // Roof inspection hatch on rear-right slope (top_down & back_34 detail)
    const roofSlopeAng = Math.atan2(L.roofH, L.rRoof - 0.14);
    const roofHatch = markNamedPart(makeMesh(
        'roof_access_hatch',
        makeRecessedPanel(0.56, 0.16, 0.56, 0.07, 0.08, 0.02, { face: '+y' }),
        matTimber
    ));
    roofHatch.position.set(-L.rRoof * 0.34, L.roofBotY + L.roofH * 0.52, -L.rRoof * 0.34);
    roofHatch.rotation.set(-roofSlopeAng * 0.68, Math.PI * 0.25, 0);
    animGroup.add(roofHatch);

    const finialPts = [
        [0, 0], [0.24, 0], [0.22, 0.09], [0.10, 0.16],
        [0.14, 0.26], [0.06, 0.36], [0.035, 0.56], [0.075, 0.60], [0, 0.64]
    ];
    const finialSpire = markNamedPart(makeMesh(
        'roof_finial_spire',
        makeLatheProfile(finialPts, lodSeg(12, 8)),
        matIron
    ));
    finialSpire.position.set(0, L.roofTopY - 0.04, 0);
    animGroup.add(finialSpire);

    // 6. Full-Height Side Access Ladder (Front-Right, Plinth to Catwalk)
    const ladAng = Math.PI * 0.36;
    const ladBotR = L.legBotHalf * 1.16;
    const ladTopR = L.rDeck - 0.04;
    const ladDirX = Math.cos(ladAng);
    const ladDirZ = Math.sin(ladAng);
    const ladTanX = -ladDirZ;
    const ladTanZ = ladDirX;
    const ladHalfW = 0.22;
    const ladBotY = L.plinthH - 0.02;
    const ladTopY = L.deckY + L.deckThick + 0.55;

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `ladder_rail_${sgn > 0 ? 'l' : 'r'}`,
            [ladDirX * ladBotR + ladTanX * sgn * ladHalfW, ladBotY, ladDirZ * ladBotR + ladTanZ * sgn * ladHalfW],
            [ladDirX * ladTopR + ladTanX * sgn * ladHalfW, ladTopY, ladDirZ * ladTopR + ladTanZ * sgn * ladHalfW],
            0.034, matTimber, { parent: animGroup, embed: 0.02, radialSeg: 6 }
        );
    }
    const rungCount = Math.max(7, Math.round((ladTopY - ladBotY) / 0.38));
    for (let r = 1; r < rungCount; r++) {
        const t = r / rungCount;
        const rr = ladBotR + (ladTopR - ladBotR) * t;
        const ry = ladBotY + (ladTopY - ladBotY) * t;
        makeStrutBetween(
            `ladder_rung_${r}`,
            [ladDirX * rr - ladTanX * ladHalfW, ry, ladDirZ * rr - ladTanZ * ladHalfW],
            [ladDirX * rr + ladTanX * ladHalfW, ry, ladDirZ * rr + ladTanZ * ladHalfW],
            0.022, matIron, { parent: animGroup, embed: 0.02, radialSeg: 6 }
        );
    }

    // 7. Hero Asymmetric Accents: Articulated Water Spout, Pulley Counterweight, Beacon Lantern & Vane
    if (hasSpoutAndLantern) {
        // Articulated Water Spout on +X side
        const spoutPivotY = L.tankBotY + 0.42;
        const spoutPivotX = evalTankR(0.20) + 0.06;
        const spoutPivot = markNamedPart(mountPivotAtLocal(
            'spout_pivot', animGroup, [spoutPivotX, spoutPivotY, 0],
            { role: 'hinge_spout', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-48, 16] } }
        ));
        const spoutCollar = makeMesh(
            'spout_hinge_collar',
            makeRoundedBox(0.26, 0.34, 0.34, 0.04, 2, 2.5),
            matIron
        );
        spoutCollar.position.set(spoutPivotX - 0.06, spoutPivotY, 0);
        animGroup.add(spoutCollar);

        const spoutOffset = makeOffsetGroup(spoutPivot, 'spout_offset', { rot: [0, 0, -0.34] });
        const spoutLen = 1.48;
        const spoutPts = [
            [0, 0], [0.16, 0], [0.15, spoutLen * 0.72],
            [0.125, spoutLen - 0.10], [0.175, spoutLen - 0.04],
            [0.175, spoutLen], [0, spoutLen]
        ];
        const spoutTube = markNamedPart(makeMesh(
            'water_discharge_spout',
            makeLatheProfile(spoutPts, lodSeg(14, 10)),
            matIron
        ));
        spoutTube.rotation.z = -Math.PI * 0.5;
        spoutOffset.add(spoutTube);

        // Roof-eave pulley bracket + counterweight cables
        const pulleyX = L.rRoof + 0.06;
        const pulleyY = L.roofBotY - 0.02;
        makeStrutBetween('pulley_bracket_arm', [L.rTankTop - 0.08, L.roofBotY - 0.14, 0], [pulleyX + 0.12, pulleyY, 0], 0.04, matIron, { parent: animGroup, embed: 0.03, radialSeg: 6 });
        const pulleyWheel = makeMesh('spout_pulley_wheel', new THREE.TorusGeometry(0.11, 0.026, 8, 12), matBrass);
        pulleyWheel.position.set(pulleyX, pulleyY - 0.08, 0);
        animGroup.add(pulleyWheel);

        const tipWorldX = spoutPivotX + Math.cos(-0.34) * (spoutLen * 0.78);
        const tipWorldY = spoutPivotY + Math.sin(-0.34) * (spoutLen * 0.78);
        makeStrutBetween('spout_lift_cable', [pulleyX + 0.04, pulleyY - 0.08, 0], [tipWorldX, tipWorldY, 0], 0.014, matIron, { parent: animGroup, embed: 0.02, radialSeg: 6 });

        const weightX = L.rDeck - 0.16;
        const weightY = L.deckY + 0.95;
        makeStrutBetween('counterweight_cable', [pulleyX - 0.08, pulleyY - 0.08, 0], [weightX, weightY + 0.22, 0], 0.014, matIron, { parent: animGroup, embed: 0.02, radialSeg: 6 });
        const weightPts = [[0, 0], [0.13, 0], [0.13, 0.44], [0.09, 0.48], [0, 0.48]];
        const counterWeight = makeMesh('spout_counterweight', makeLatheProfile(weightPts, 10), matIron);
        counterWeight.position.set(weightX, weightY - 0.22, 0);
        animGroup.add(counterWeight);

        // Asymmetric Catwalk Beacon Lantern Post (Front-Left corner)
        const lantAng = Math.PI * 0.72;
        const lx = Math.cos(lantAng) * rRail;
        const lz = Math.sin(lantAng) * rRail;
        const lantBaseY = railBotY;
        const lantTopY = railTopY + 1.05;
        makeStrutBetween('lantern_post_mast', [lx, lantBaseY, lz], [lx, lantTopY, lz], 0.042, matIron, { parent: animGroup, embed: 0.04, radialSeg: 8 });
        const armTipX = lx + Math.cos(lantAng) * 0.34;
        const armTipZ = lz + Math.sin(lantAng) * 0.34;
        makeStrutBetween('lantern_bracket_arm', [lx, lantTopY - 0.06, lz], [armTipX, lantTopY - 0.06, armTipZ], 0.028, matIron, { parent: animGroup, embed: 0.03, radialSeg: 6 });
        makeStrutBetween('lantern_bracket_brace', [lx, lantTopY - 0.38, lz], [armTipX - Math.cos(lantAng) * 0.10, lantTopY - 0.06, armTipZ - Math.sin(lantAng) * 0.10], 0.02, matIron, { parent: animGroup, embed: 0.02, radialSeg: 6 });

        const lantCap = makeMesh('beacon_lantern_cap', makeLatheProfile([[0, 0], [0.16, 0], [0.11, 0.09], [0, 0.12]], 10), matBrass);
        lantCap.position.set(armTipX, lantTopY - 0.18, armTipZ);
        const lantGlass = makeMesh('beacon_lantern_glass', makeLatheProfile([[0, 0], [0.11, 0], [0.125, 0.24], [0, 0.24]], 10), matGlass, false);
        lantGlass.position.set(armTipX, lantTopY - 0.42, armTipZ);
        const lantCore = markNamedPart(makeMesh('beacon_lantern_core', makeSmoothBlob(0.065, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 1.3 }), matGlow, false));
        lantCore.position.set(armTipX, lantTopY - 0.30, armTipZ);
        const lantFoot = makeMesh('beacon_lantern_base', makeLatheProfile([[0, 0], [0.09, 0], [0.13, 0.06], [0, 0.06]], 10), matBrass);
        lantFoot.position.set(armTipX, lantTopY - 0.47, armTipZ);
        animGroup.add(lantCap, lantGlass, lantCore, lantFoot);

        // Roof Weathervane Arrow
        const vaneY = L.roofTopY + 0.44;
        makeStrutBetween('weathervane_shaft', [-0.46, vaneY, 0.18], [0.46, vaneY, -0.18], 0.018, matBrass, { parent: animGroup, embed: 0.01, radialSeg: 6 });
        const vaneTail = makeMesh('weathervane_tail', makeRoundedBox(0.24, 0.16, 0.028, 0.008, 1, 2.5), matBrass);
        vaneTail.position.set(-0.38, vaneY, 0.15);
        vaneTail.rotation.y = 0.37;
        animGroup.add(vaneTail);
    }

    // Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.finialTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('pipe_outlet', animGroup, [0, L.plinthH + 0.72, L.rPipe + 0.28], [0, 0, 0], { accepts: ['pipe_port', 'vfx_impact'] });

    addAutoCollider([plinth, trestleGroup, riserPipe], { name: 'col_tower_trestle', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([deckPlatform, tankBody, roofMesh], { name: 'col_tower_tank', type: 'box', parentNode: animGroup, layer: 'architecture' });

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