// Asset: frontier_water_tower | Pack: wild_west | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Stylized Frontier Wooden Water Tower

export const meta = {
    id: 'frontier_water_tower',
    name: 'Frontier Water Tower',
    pack: 'wild_west',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'water_supply', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['water_tower', 'tower', 'wild_west', 'frontier', 'wood', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'redwood_iron', options: ['redwood_iron', 'weathered_cedar', 'canyon_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.4, max: 5.4, step: 0.5 },
        tankDiameter: { type: 'number', group: 'proportion', default: 3.1, min: 2.6, max: 3.6, step: 0.25 },
        hasSpoutAndCatwalk: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Redwood Frontier Tower',
            values: { colorway: 'redwood_iron', accentColor: '', towerHeight: 4.4, tankDiameter: 3.1, hasSpoutAndCatwalk: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Ranch Tank',
            values: { colorway: 'weathered_cedar', accentColor: '', towerHeight: 3.4, tankDiameter: 2.6, hasSpoutAndCatwalk: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Depot Tower',
            values: { colorway: 'canyon_ochre', accentColor: '', towerHeight: 5.4, tankDiameter: 3.6, hasSpoutAndCatwalk: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Depot',
            values: { colorway: 'redwood_iron', accentColor: '#FF9E2C', towerHeight: 4.9, tankDiameter: 3.1, hasSpoutAndCatwalk: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Bare Cistern',
            values: { colorway: 'weathered_cedar', accentColor: '#00E5FF', towerHeight: 3.9, tankDiameter: 3.35, hasSpoutAndCatwalk: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['frontier_windmill', 'western_train_depot', 'desert_saloon', 'wooden_water_trough'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['redwood_iron', 'weathered_cedar', 'canyon_ochre'], 'redwood_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.4, 5.4, 4.4);
    const tankDiameter = clamp(options.tankDiameter, 2.6, 3.6, 3.1);
    const hasSpoutAndCatwalk = options.hasSpoutAndCatwalk !== undefined ? Boolean(options.hasSpoutAndCatwalk) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, tankDiameter, hasSpoutAndCatwalk, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        redwood_iron: {
            stave: '#9C5E38', timber: '#6E4226', roof: '#4D3B32',
            stone: '#B88D68', earth: '#C79B6B', iron: '#3A414A', brass: '#D4A24C',
            scrub: '#6A8B42', glow: '#FF9E2C'
        },
        weathered_cedar: {
            stave: '#8E7864', timber: '#5B4D42', roof: '#3D4852',
            stone: '#9A8E80', earth: '#B8A286', iron: '#343B44', brass: '#C99E4E',
            scrub: '#5E8248', glow: '#FFBE42'
        },
        canyon_ochre: {
            stave: '#B2723E', timber: '#754624', roof: '#7D3B2E',
            stone: '#C4845C', earth: '#D49A6A', iron: '#383C42', brass: '#E0AF4E',
            scrub: '#738C45', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.redwood_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rTank = tankDiameter * 0.5 * S;
    const legTopSpread = rTank * 0.72;
    const legBaseSpread = legTopSpread + towerHeight * 0.145 * S;
    const plinthH = 0.28 * S;
    const pierH = 0.42 * S;
    const trestleH = towerHeight * S;
    const deckBotY = plinthH + pierH + trestleH;
    const bolsterH = 0.24 * S;
    const joistH = 0.16 * S;
    const deckTopY = deckBotY + bolsterH + joistH;
    const tankH = (2.35 + (tankDiameter - 2.6) * 0.35) * S;
    const tankBotY = deckTopY + 0.08 * S;
    const tankTopY = tankBotY + tankH;
    const roofH = (1.32 + (tankDiameter - 2.6) * 0.22) * S;

    const L = strictLayout({
        S,
        plinthH,
        rPlinth: legBaseSpread * 1.48 + 0.45 * S,
        pierH,
        pierTopY: plinthH + pierH,
        legBaseSpread,
        legTopSpread,
        trestleH,
        deckBotY,
        bolsterH,
        joistH,
        deckTopY,
        rTank,
        tankH,
        tankBotY,
        tankTopY,
        rRoof: rTank + 0.46 * S,
        roofH,
        roofTopY: tankTopY + roofH,
        rCatwalk: rTank + 0.62 * S,
        rRiser: 0.34 * S,
        rFinial: 0.14 * S,
        rValve: 0.20 * S
    });

    const matStave = makeMat('mat_wt_stave', 'wood_natural', {
        color: pal.stave, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matTimber = makeMat('mat_wt_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matRoof = makeMat('mat_wt_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.62, metalness: 0.05, microKind: 'roof_tiles', weathering: 'subtle'
    });
    const matStone = makeMat('mat_wt_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matEarth = makeMat('mat_wt_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matIron = makeMat('mat_wt_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_wt_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matScrub = makeMat('mat_wt_scrub', 'primary_surface', {
        color: pal.scrub, roughness: 0.84, metalness: 0.02
    });
    const matGlow = makeMat('mat_wt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.redwood_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wt_stave) matByName.mat_wt_stave.color.set(p.stave);
        if (matByName.mat_wt_timber) matByName.mat_wt_timber.color.set(p.timber);
        if (matByName.mat_wt_roof) matByName.mat_wt_roof.color.set(p.roof);
        if (matByName.mat_wt_stone) matByName.mat_wt_stone.color.set(p.stone);
        if (matByName.mat_wt_earth) matByName.mat_wt_earth.color.set(p.earth);
        if (matByName.mat_wt_iron) matByName.mat_wt_iron.color.set(p.iron);
        if (matByName.mat_wt_brass) matByName.mat_wt_brass.color.set(p.brass);
        if (matByName.mat_wt_scrub) matByName.mat_wt_scrub.color.set(p.scrub);
        if (matByName.mat_wt_glow) {
            matByName.mat_wt_glow.color.set(g);
            setDayEmissive(matByName.mat_wt_glow, g, 0.24);
            setNightEmissive(matByName.mat_wt_glow, g, 1.55);
        }
    });

    // 1. Miniature Diorama Desert-Stone Plinth & Footing Piers
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.22],
        [L.rPlinth * 0.985, L.plinthH * 0.78],
        [L.rPlinth * 0.92, L.plinthH],
        [0, L.plinthH]
    ], 16, null, 38);
    const plinth = markNamedPart(makeMesh('tower_plinth', plinthGeo, matEarth));
    animGroup.add(plinth);

    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, L.pierH + 0.04 * S, 0.62 * S, 0.05 * S, 2, 2.45, 0.80));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.14 * S, 0.36 * S, 0.03 * S, 1, 2.5));
    const corners = [
        { tag: 'fl', sx: 1, sz: 1 },
        { tag: 'fr', sx: -1, sz: 1 },
        { tag: 'bl', sx: 1, sz: -1 },
        { tag: 'br', sx: -1, sz: -1 }
    ];

    const baseColliderNodes = [plinth];
    for (const c of corners) {
        const px = c.sx * L.legBaseSpread;
        const pz = c.sz * L.legBaseSpread;
        const pier = makeMesh(`footing_pier_${c.tag}`, pierGeo, matStone);
        pier.position.set(px, L.plinthH + L.pierH * 0.5 - 0.02 * S, pz);
        animGroup.add(pier);
        baseColliderNodes.push(pier);

        const shoe = makeMesh(`iron_shoe_${c.tag}`, shoeGeo, matIron);
        shoe.position.set(px, L.pierTopY + 0.04 * S, pz);
        animGroup.add(shoe);
    }
    pierGeo.dispose();
    shoeGeo.dispose();

    const rockGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.1 });
    const scrubGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.2, scaleY: 0.85, scaleZ: 1.15 });
    for (const [ri, rx, rz, ryRot, sc] of [
        [1, -L.rPlinth * 0.66, L.rPlinth * 0.42, 0.5, 1.0],
        [2, L.rPlinth * 0.58, -L.rPlinth * 0.54, 1.9, 0.85],
        [3, -L.rPlinth * 0.48, -L.rPlinth * 0.60, 2.7, 0.72]
    ]) {
        const rock = makeMesh(`plinth_rock_${ri}`, rockGeo, matStone);
        rock.position.set(rx, L.plinthH + 0.11 * S * sc, rz);
        rock.rotation.y = ryRot;
        rock.scale.setScalar(sc);
        animGroup.add(rock);
    }
    for (const [si, sx, sz] of [
        [1, -L.rPlinth * 0.52, L.rPlinth * 0.54],
        [2, L.rPlinth * 0.64, -L.rPlinth * 0.36]
    ]) {
        const bush = makeMesh(`plinth_scrub_${si}`, scrubGeo, matScrub);
        bush.position.set(sx, L.plinthH + 0.14 * S, sz);
        animGroup.add(bush);
    }
    rockGeo.dispose();
    scrubGeo.dispose();

    // 2. Battered 4-Leg Timber Trestle, Horizontal Girths & X-Bracing
    const evalLegAtFrac = (sx, sz, frac) => {
        const spread = L.legBaseSpread + (L.legTopSpread - L.legBaseSpread) * frac;
        const y = L.pierTopY + L.trestleH * frac;
        return [sx * spread, y, sz * spread];
    };

    for (const c of corners) {
        const pBot = evalLegAtFrac(c.sx, c.sz, 0);
        const pTop = evalLegAtFrac(c.sx, c.sz, 1);
        const leg = markNamedPart(makeStrutBetween(
            `trestle_leg_${c.tag}`, pBot, pTop, [0.135 * S, 0.115 * S], matTimber,
            { embed: 0.06 * S, radialSeg: 8, parent: animGroup }
        ));
        baseColliderNodes.push(leg);
    }

    const facePairs = [
        { tag: 'front', a: [1, 1], b: [-1, 1], normal: [0, 0, 1] },
        { tag: 'back', a: [1, -1], b: [-1, -1], normal: [0, 0, -1] },
        { tag: 'left', a: [1, 1], b: [1, -1], normal: [1, 0, 0] },
        { tag: 'right', a: [-1, 1], b: [-1, -1], normal: [-1, 0, 0] }
    ];

    const tierFracs = [0.06, 0.50, 0.94];
    for (let ti = 0; ti < tierFracs.length; ti++) {
        const f = tierFracs[ti];
        for (const fp of facePairs) {
            const pA = evalLegAtFrac(fp.a[0], fp.a[1], f);
            const pB = evalLegAtFrac(fp.b[0], fp.b[1], f);
            makeStrutBetween(`girth_${fp.tag}_t${ti + 1}`, pA, pB, 0.082 * S, matTimber, {
                embed: 0.04 * S, radialSeg: 8, parent: animGroup
            });
        }
    }

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, 0.18 * S, 0.025 * S, 1, 2.5));
    const bayRanges = [[0.08, 0.48], [0.52, 0.92]];
    for (let bi = 0; bi < bayRanges.length; bi++) {
        const [f0, f1] = bayRanges[bi];
        for (const fp of facePairs) {
            const off1 = 0.016 * S;
            const off2 = -0.016 * S;
            const pA0 = evalLegAtFrac(fp.a[0], fp.a[1], f0);
            const pB1 = evalLegAtFrac(fp.b[0], fp.b[1], f1);
            const pB0 = evalLegAtFrac(fp.b[0], fp.b[1], f0);
            const pA1 = evalLegAtFrac(fp.a[0], fp.a[1], f1);

            const shift = (p, d) => [p[0] + fp.normal[0] * d, p[1], p[2] + fp.normal[2] * d];
            makeStrutBetween(`xbrace_${fp.tag}_b${bi + 1}_a`, shift(pA0, off1), shift(pB1, off1), 0.056 * S, matTimber, {
                embed: 0.03 * S, radialSeg: 6, parent: animGroup
            });
            makeStrutBetween(`xbrace_${fp.tag}_b${bi + 1}_b`, shift(pB0, off2), shift(pA1, off2), 0.056 * S, matTimber, {
                embed: 0.03 * S, radialSeg: 6, parent: animGroup
            });

            const mid = [
                (pA0[0] + pB1[0]) * 0.5,
                (pA0[1] + pB1[1]) * 0.5,
                (pA0[2] + pB1[2]) * 0.5
            ];
            const gus = makeMesh(`xbrace_gusset_${fp.tag}_b${bi + 1}`, gussetGeo, matIron);
            gus.position.set(mid[0], mid[1], mid[2]);
            animGroup.add(gus);
        }
    }
    gussetGeo.dispose();

    // 3. Central Frost-Box Riser Column & Valve Assembly
    const riserH = L.deckBotY - L.plinthH + 0.16 * S;
    const riserBox = markNamedPart(makeMesh(
        'riser_frost_box',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rRiser * 2, riserH, L.rRiser * 2, 0.045 * S, 2, 2.5)),
        matTimber
    ));
    riserBox.position.set(0, L.plinthH + riserH * 0.5 - 0.02 * S, 0);
    animGroup.add(riserBox);

    const riserCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRiser * 2.18, 0.10 * S, L.rRiser * 2.18, 0.025 * S, 1, 2.5));
    for (const [ci, cy] of [[1, L.plinthH + 0.22 * S], [2, L.plinthH + riserH * 0.5], [3, L.deckBotY - 0.24 * S]]) {
        const col = makeMesh(`riser_band_${ci}`, riserCollarGeo, matIron);
        col.position.set(0, cy, 0);
        animGroup.add(col);
    }
    riserCollarGeo.dispose();

    const valveHatch = makeMesh('valve_service_hatch', makeRecessedPanel(0.46 * S, 0.62 * S, 0.12 * S, 0.055 * S, 0.06 * S, 0.015 * S), matIron);
    valveHatch.position.set(0, L.plinthH + 0.96 * S, L.rRiser + 0.05 * S);
    animGroup.add(valveHatch);

    const valveStem = makeMesh('valve_stem', makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.055 * S, 0.22 * S], [0, 0.22 * S]
    ], 10), matBrass);
    valveStem.rotation.x = Math.PI * 0.5;
    valveStem.position.set(0, L.plinthH + 0.96 * S, L.rRiser + 0.04 * S);
    animGroup.add(valveStem);

    const valveRim = makeMesh('valve_wheel_rim', makeLatheProfile([
        [L.rValve * 0.78, -0.028 * S], [L.rValve, -0.028 * S],
        [L.rValve, 0.028 * S], [L.rValve * 0.78, 0.028 * S], [L.rValve * 0.78, -0.028 * S]
    ], 16), matIron);
    valveRim.rotation.x = Math.PI * 0.5;
    valveRim.position.set(0, L.plinthH + 0.96 * S, L.rRiser + 0.22 * S);
    animGroup.add(valveRim);
    for (let vi = 0; vi < 2; vi++) {
        const ang = vi * Math.PI * 0.5;
        const dx = Math.cos(ang) * L.rValve * 0.88;
        const dy = Math.sin(ang) * L.rValve * 0.88;
        makeStrutBetween(
            `valve_spoke_${vi + 1}`,
            [-dx, L.plinthH + 0.96 * S - dy, L.rRiser + 0.22 * S],
            [dx, L.plinthH + 0.96 * S + dy, L.rRiser + 0.22 * S],
            0.018 * S, matIron, { embed: 0.01 * S, radialSeg: 6, parent: animGroup }
        );
    }

    // 4. Heavy Timber Tank Deck Grillage (Bolsters + Cross Joists + Floor Slab)
    const bolsterSpan = L.rTank * 2.15;
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.bolsterH, bolsterSpan, 0.035 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const b = makeMesh(`deck_bolster_${sgn > 0 ? 'l' : 'r'}`, bolsterGeo, matTimber);
        b.position.set(sgn * L.legTopSpread, L.deckBotY + L.bolsterH * 0.5, 0);
        animGroup.add(b);
    }
    bolsterGeo.dispose();

    const joistGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTank * 2.18, L.joistH, 0.16 * S, 0.028 * S, 1, 2.5));
    for (let ji = -2; ji <= 2; ji++) {
        const jz = ji * (L.rTank * 0.42);
        const joist = makeMesh(`deck_joist_${ji + 3}`, joistGeo, matTimber);
        joist.position.set(0, L.deckBotY + L.bolsterH + L.joistH * 0.5 - 0.01 * S, jz);
        animGroup.add(joist);
    }
    joistGeo.dispose();

    const floorSlabGeo = makeLatheProfile([
        [0, 0],
        [L.rTank + 0.14 * S, 0],
        [L.rTank + 0.16 * S, 0.05 * S],
        [L.rTank + 0.12 * S, 0.12 * S],
        [0, 0.12 * S]
    ], 24, null, 35);
    const floorSlab = makeMesh('tank_floor_slab', floorSlabGeo, matTimber);
    floorSlab.position.set(0, L.deckTopY - 0.02 * S, 0);
    animGroup.add(floorSlab);

    // 5. Wooden-Stave Cylindrical Tank Drum, Relief Battens & Iron Tension Hoops
    const drumGeo = makeLatheProfile([
        [0, 0],
        [L.rTank * 1.01, 0],
        [L.rTank * 1.02, L.tankH * 0.04],
        [L.rTank * 1.005, L.tankH * 0.50],
        [L.rTank * 0.985, L.tankH * 0.96],
        [L.rTank * 0.96, L.tankH],
        [0, L.tankH]
    ], 24, null, 32);
    const tankDrum = markNamedPart(makeMesh('tank_stave_drum', drumGeo, matStave));
    tankDrum.position.set(0, L.tankBotY, 0);
    animGroup.add(tankDrum);

    const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, L.tankH * 0.94, 0.055 * S, 0.016 * S, 1, 2.5));
    for (let bi = 0; bi < 8; bi++) {
        const ang = (bi / 8) * Math.PI * 2 + Math.PI / 8;
        const bx = Math.sin(ang) * (L.rTank * 0.99);
        const bz = Math.cos(ang) * (L.rTank * 0.99);
        const batten = makeMesh(`tank_stave_batten_${bi + 1}`, battenGeo, matTimber);
        batten.position.set(bx, L.tankBotY + L.tankH * 0.5, bz);
        batten.rotation.y = ang;
        animGroup.add(batten);
    }
    battenGeo.dispose();

    const hoopFracs = [0.10, 0.24, 0.42, 0.64, 0.86];
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.09 * S, 0.16 * S, 0.02 * S, 1, 2.5));
    for (let hi = 0; hi < hoopFracs.length; hi++) {
        const f = hoopFracs[hi];
        const rAtH = L.rTank * (1.02 - 0.035 * f);
        const hoopGeo = makeLatheProfile([
            [rAtH - 0.02 * S, -0.036 * S],
            [rAtH + 0.038 * S, -0.032 * S],
            [rAtH + 0.038 * S, 0.032 * S],
            [rAtH - 0.02 * S, 0.036 * S],
            [rAtH - 0.02 * S, -0.036 * S]
        ], 24, null, 35);
        const hoop = makeMesh(`tank_iron_hoop_${hi + 1}`, hoopGeo, matIron);
        hoop.position.set(0, L.tankBotY + L.tankH * f, 0);
        animGroup.add(hoop);

        const lugAng = 0.72 + (hi % 2) * 0.18;
        const lug = makeMesh(`hoop_turnbuckle_${hi + 1}`, lugGeo, matBrass);
        lug.position.set(Math.sin(lugAng) * (rAtH + 0.04 * S), L.tankBotY + L.tankH * f, Math.cos(lugAng) * (rAtH + 0.04 * S));
        lug.rotation.y = lugAng;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 5B. Front Painted Water-Works Sign Plaque (512px Canvas Decal)
    const signPlaque = markNamedPart(makeMesh(
        'tank_front_sign_board',
        bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, 0.72 * S, 0.11 * S, 0.025 * S, 2, 2.5)),
        matTimber
    ));
    signPlaque.position.set(0, L.tankBotY + L.tankH * 0.56, L.rTank + 0.055 * S);
    animGroup.add(signPlaque);

    const signDecalMat = makeCanvasDecal('mat_wt_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3B2618';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = '#D8C3A5';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(26, 26, w - 52, h - 52);

        ctx2d.fillStyle = '#F7EBD5';
        ctx2d.font = 'bold 58px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MESA WATER CO.', w * 0.5, h * 0.40, w - 76);

        ctx2d.fillStyle = '#E6B84C';
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.fillText('RAIL DEPOT · EST. 1884', w * 0.5, h * 0.72, w - 84);
    }, { width: 512, height: 256, roughness: 0.46, metalness: 0.08 });
    mountSurfaceDecal('tank_front_sign_decal', signPlaque, signDecalMat, [1.44 * S, 0.62 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 5C. Asymmetric Water-Level Gauge Board & Sliding Counterweight Bob (-X flank)
    const gaugeBoard = markNamedPart(makeMesh(
        'water_level_gauge_board',
        bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.tankH * 0.86, 0.34 * S, 0.018 * S, 1, 2.5)),
        matTimber
    ));
    gaugeBoard.position.set(-(L.rTank + 0.07 * S), L.tankBotY + L.tankH * 0.50, 0.16 * S);
    animGroup.add(gaugeBoard);

    const gaugeDecalMat = makeCanvasDecal('mat_wt_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F2E7D3';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3B2A1E';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#2B211A';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'right';
        ctx2d.textBaseline = 'middle';
        for (let i = 1; i <= 7; i++) {
            const yy = h - (i / 8) * h;
            ctx2d.fillRect(16, yy - 3, i % 2 === 0 ? 74 : 46, 6);
            if (i % 2 === 0) ctx2d.fillText(`${i * 2}FT`, w - 20, yy, w - 104);
        }
    }, { width: 256, height: 512, roughness: 0.52, metalness: 0.04 });
    mountSurfaceDecal('water_level_gauge_decal', gaugeBoard, gaugeDecalMat, [0.28 * S, L.tankH * 0.80], {
        face: '-x', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const gaugeBob = makeMesh('water_level_bob', bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.16 * S, 0.26 * S, 0.025 * S, 2, 2.5)), matBrass);
    gaugeBob.position.set(-(L.rTank + 0.125 * S), L.tankBotY + L.tankH * 0.62, 0.16 * S);
    animGroup.add(gaugeBob);
    makeStrutBetween(
        'gauge_pulley_bracket',
        [-(L.rTank - 0.04 * S), L.tankTopY - 0.06 * S, 0.16 * S],
        [-(L.rTank + 0.15 * S), L.tankTopY - 0.06 * S, 0.16 * S],
        0.026 * S, matIron, { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
        'gauge_cable',
        [-(L.rTank + 0.13 * S), L.tankTopY - 0.06 * S, 0.16 * S],
        [-(L.rTank + 0.13 * S), L.tankBotY + L.tankH * 0.66, 0.16 * S],
        0.011 * S, matIron, { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );

    // 6. Conical Flared Shingled Roof, Eave Rafters, Inspection Hatch & Beacon Finial
    const roofGeo = makeLatheProfile([
        [0, 0],
        [L.rRoof * 0.94, 0],
        [L.rRoof, 0.08 * S],
        [L.rRoof * 0.86, L.roofH * 0.24],
        [L.rRoof * 0.66, L.roofH * 0.48],
        [L.rRoof * 0.44, L.roofH * 0.72],
        [L.rRoof * 0.22, L.roofH * 0.92],
        [0.09 * S, L.roofH],
        [0, L.roofH]
    ], 24, null, 34);
    const roofMesh = markNamedPart(makeMesh('tank_conical_roof', roofGeo, matRoof));
    roofMesh.position.set(0, L.tankTopY - 0.05 * S, 0);
    animGroup.add(roofMesh);

    for (let ri = 0; ri < 8; ri++) {
        const ang = (ri / 8) * Math.PI * 2;
        makeStrutBetween(
            `eave_rafter_${ri + 1}`,
            [Math.sin(ang) * (L.rTank * 0.94), L.tankTopY - 0.12 * S, Math.cos(ang) * (L.rTank * 0.94)],
            [Math.sin(ang) * (L.rRoof * 0.92), L.tankTopY + 0.01 * S, Math.cos(ang) * (L.rRoof * 0.92)],
            0.042 * S, matTimber, { embed: 0.03 * S, radialSeg: 6, parent: animGroup }
        );
    }

    const hatchY = L.tankTopY + L.roofH * 0.42;
    const hatchAng = -Math.PI * 0.75;
    const hatchR = L.rRoof * 0.56;
    const roofHatch = makeMesh('roof_inspection_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.24 * S, 0.58 * S, 0.03 * S, 2, 2.5)), matTimber);
    roofHatch.position.set(Math.sin(hatchAng) * hatchR, hatchY, Math.cos(hatchAng) * hatchR);
    roofHatch.rotation.set(0, hatchAng, 0);
    roofHatch.rotateX(0.42);
    animGroup.add(roofHatch);

    const finialGeo = makeLatheProfile([
        [0, 0],
        [L.rFinial * 1.45, 0],
        [L.rFinial * 1.15, 0.14 * S],
        [L.rFinial * 0.55, 0.26 * S],
        [L.rFinial * 0.95, 0.42 * S],
        [L.rFinial * 0.42, 0.58 * S],
        [0.025 * S, 0.92 * S],
        [0, 0.96 * S]
    ], 14, null, 32);
    const roofFinial = markNamedPart(makeMesh('roof_finial', finialGeo, matBrass));
    roofFinial.position.set(0, L.roofTopY - 0.08 * S, 0);
    animGroup.add(roofFinial);

    const beaconGlobe = markNamedPart(makeMesh('roof_beacon_globe', makeSmoothBlob(0.11 * S, { wSeg: 12, hSeg: 10, amp: 0.01 }), matGlow, false));
    beaconGlobe.position.set(0, L.roofTopY + 0.34 * S, 0);
    animGroup.add(beaconGlobe);

    // 7. Side Access Ladder (+X Face, Bridged to Trestle & Deck)
    const ladderTopY = L.deckTopY + 0.22 * S;
    const ladderBotY = L.plinthH;
    const ladderBotX = L.legBaseSpread + 0.26 * S;
    const ladderTopX = L.legTopSpread + 0.28 * S;
    const ladderHalfW = 0.20 * S;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `ladder_rail_${sgn > 0 ? 'f' : 'b'}`,
            [ladderBotX, ladderBotY, sgn * ladderHalfW],
            [ladderTopX, ladderTopY, sgn * ladderHalfW],
            0.032 * S, matTimber, { embed: 0.03 * S, radialSeg: 6, parent: animGroup }
        );
    }
    const rungCount = Math.max(8, Math.round(L.trestleH / (0.42 * S)));
    for (let r = 0; r < rungCount; r++) {
        const f = (r + 0.5) / rungCount;
        const rx = ladderBotX + (ladderTopX - ladderBotX) * f;
        const ry = ladderBotY + (ladderTopY - ladderBotY) * f;
        makeStrutBetween(
            `ladder_rung_${r + 1}`,
            [rx, ry, -ladderHalfW],
            [rx, ry, ladderHalfW],
            0.020 * S, matIron, { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
        );
    }
    for (const bf of [0.22, 0.58, 0.90]) {
        const lx = ladderBotX + (ladderTopX - ladderBotX) * bf;
        const ly = ladderBotY + (ladderTopY - ladderBotY) * bf;
        const legX = L.legBaseSpread + (L.legTopSpread - L.legBaseSpread) * bf;
        makeStrutBetween(
            `ladder_bracket_${Math.round(bf * 100)}`,
            [legX - 0.02 * S, ly, 0],
            [lx + 0.02 * S, ly, 0],
            0.024 * S, matIron, { embed: 0.03 * S, radialSeg: 6, parent: animGroup }
        );
    }

    // 8. Conditional Structure Knob: Catwalk, Balustrade, Articulated Water Spout & Hanging Lantern
    if (hasSpoutAndCatwalk) {
        const catwalkDeckGeo = makeLatheProfile([
            [L.rTank + 0.08 * S, 0],
            [L.rCatwalk, 0],
            [L.rCatwalk + 0.02 * S, 0.10 * S],
            [L.rTank + 0.08 * S, 0.10 * S],
            [L.rTank + 0.08 * S, 0]
        ], 16, null, 35);
        const catwalkDeck = markNamedPart(makeMesh('catwalk_deck', catwalkDeckGeo, matTimber));
        catwalkDeck.position.set(0, L.deckTopY - 0.06 * S, 0);
        animGroup.add(catwalkDeck);

        const railPostH = 0.88 * S;
        const postCount = 8;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, railPostH, 0.085 * S, 0.018 * S, 1, 2.5));
        const postPts = [];
        for (let pi = 0; pi < postCount; pi++) {
            const ang = (pi / postCount) * Math.PI * 2 + Math.PI / 8;
            const px = Math.sin(ang) * (L.rCatwalk - 0.08 * S);
            const pz = Math.cos(ang) * (L.rCatwalk - 0.08 * S);
            postPts.push([px, pz, ang]);

            const post = makeMesh(`catwalk_post_${pi + 1}`, postGeo, matTimber);
            post.position.set(px, L.deckTopY + railPostH * 0.5, pz);
            post.rotation.y = ang;
            animGroup.add(post);

            makeStrutBetween(
                `catwalk_knee_brace_${pi + 1}`,
                [Math.sin(ang) * (L.legTopSpread * 0.96), L.deckBotY - 0.62 * S, Math.cos(ang) * (L.legTopSpread * 0.96)],
                [px * 0.96, L.deckTopY - 0.04 * S, pz * 0.96],
                0.046 * S, matTimber, { embed: 0.04 * S, radialSeg: 6, parent: animGroup }
            );
        }
        postGeo.dispose();

        for (let pi = 0; pi < postCount; pi++) {
            // Leave opening on +X ladder entry span (index 1 -> 2)
            if (pi === 1) continue;
            const a = postPts[pi];
            const b = postPts[(pi + 1) % postCount];
            makeStrutBetween(
                `catwalk_top_rail_${pi + 1}`,
                [a[0], L.deckTopY + railPostH - 0.06 * S, a[1]],
                [b[0], L.deckTopY + railPostH - 0.06 * S, b[1]],
                0.036 * S, matTimber, { embed: 0.025 * S, radialSeg: 6, parent: animGroup }
            );
            makeStrutBetween(
                `catwalk_mid_rail_${pi + 1}`,
                [a[0], L.deckTopY + railPostH * 0.48, a[1]],
                [b[0], L.deckTopY + railPostH * 0.48, b[1]],
                0.026 * S, matTimber, { embed: 0.025 * S, radialSeg: 6, parent: animGroup }
            );
        }

        // Frontier Hinged Water Spout Chute & Counterweight Chains (+Z / +X front-left)
        const spoutAng = 0.44;
        const spoutRootX = Math.sin(spoutAng) * (L.rTank - 0.02 * S);
        const spoutRootZ = Math.cos(spoutAng) * (L.rTank - 0.02 * S);
        const spoutRootY = L.tankBotY + 0.56 * S;
        const spoutLen = 1.68 * S;
        const spoutDropY = -0.82 * S;
        const spoutTipX = spoutRootX + Math.sin(spoutAng) * spoutLen;
        const spoutTipZ = spoutRootZ + Math.cos(spoutAng) * spoutLen;
        const spoutTipY = spoutRootY + spoutDropY;

        const spoutCollar = makeMesh('spout_flange_collar', makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.24 * S, 0.16 * S], [0, 0.16 * S]
        ], 12), matIron);
        spoutCollar.position.set(spoutRootX, spoutRootY, spoutRootZ);
        spoutCollar.rotation.set(Math.PI * 0.5, 0, -spoutAng);
        animGroup.add(spoutCollar);

        const spoutChute = markNamedPart(makeStrutBetween(
            'water_discharge_spout',
            [spoutRootX, spoutRootY, spoutRootZ],
            [spoutTipX, spoutTipY, spoutTipZ],
            [0.18 * S, 0.11 * S], matIron, { embed: 0.04 * S, radialSeg: 12, parent: animGroup }
        ));
        void spoutChute;

        const spoutNozzle = makeMesh('spout_tip_band', makeLatheProfile([
            [0.095 * S, -0.05 * S], [0.135 * S, -0.05 * S],
            [0.135 * S, 0.05 * S], [0.095 * S, 0.05 * S], [0.095 * S, -0.05 * S]
        ], 12), matBrass);
        spoutNozzle.position.set(spoutTipX, spoutTipY, spoutTipZ);
        spoutNozzle.rotation.set(Math.PI * 0.5 + 0.44, 0, -spoutAng);
        animGroup.add(spoutNozzle);

        const pulleyY = L.tankTopY - 0.14 * S;
        const pulleyR = L.rTank + 0.24 * S;
        const weightGeo = makeLatheProfile([
            [0, 0], [0.105 * S, 0], [0.115 * S, 0.08 * S],
            [0.115 * S, 0.42 * S], [0.08 * S, 0.48 * S], [0, 0.48 * S]
        ], 10);
        for (const [wi, dAng] of [[1, -0.14], [2, 0.14]]) {
            const pAng = spoutAng + dAng;
            const px = Math.sin(pAng) * pulleyR;
            const pz = Math.cos(pAng) * pulleyR;
            makeStrutBetween(
                `spout_pulley_arm_${wi}`,
                [Math.sin(pAng) * (L.rTank - 0.04 * S), pulleyY, Math.cos(pAng) * (L.rTank - 0.04 * S)],
                [px, pulleyY, pz],
                0.028 * S, matIron, { embed: 0.03 * S, radialSeg: 6, parent: animGroup }
            );
            makeStrutBetween(
                `spout_lift_chain_${wi}`,
                [px, pulleyY, pz],
                [spoutTipX * 0.92 + Math.sin(pAng) * 0.08 * S, spoutTipY + 0.12 * S, spoutTipZ * 0.92 + Math.cos(pAng) * 0.08 * S],
                0.013 * S, matIron, { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
            );
            const wtY = L.tankBotY + 0.85 * S;
            makeStrutBetween(
                `spout_weight_chain_${wi}`,
                [px, pulleyY, pz],
                [px, wtY + 0.46 * S, pz],
                0.013 * S, matIron, { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
            );
            const wt = makeMesh(`spout_counterweight_${wi}`, weightGeo, matIron);
            wt.position.set(px, wtY, pz);
            animGroup.add(wt);
        }
        weightGeo.dispose();

        // Hanging Frontier Lantern on Front-Right Catwalk Post (-X, +Z)
        const lp = postPts[7];
        const lTopY = L.deckTopY + railPostH + 0.34 * S;
        const lOutX = lp[0] - 0.38 * S;
        const lOutZ = lp[1] + 0.32 * S;
        makeStrutBetween(
            'lantern_post_ext',
            [lp[0], L.deckTopY + railPostH - 0.08 * S, lp[1]],
            [lp[0], lTopY, lp[1]],
            0.036 * S, matIron, { embed: 0.04 * S, radialSeg: 6, parent: animGroup }
        );
        makeStrutBetween(
            'lantern_bracket_arm',
            [lp[0], lTopY, lp[1]],
            [lOutX, lTopY, lOutZ],
            0.028 * S, matIron, { embed: 0.03 * S, radialSeg: 6, parent: animGroup }
        );
        makeStrutBetween(
            'lantern_hang_chain',
            [lOutX, lTopY, lOutZ],
            [lOutX, lTopY - 0.24 * S, lOutZ],
            0.014 * S, matIron, { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
        );
        const lanternCap = makeMesh('lantern_cap', makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.12 * S, 0.08 * S], [0.05 * S, 0.14 * S], [0, 0.14 * S]
        ], 10), matIron);
        lanternCap.position.set(lOutX, lTopY - 0.34 * S, lOutZ);
        const lanternCore = markNamedPart(makeMesh('lantern_glow_core', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleY: 1.35 }), matGlow, false));
        lanternCore.position.set(lOutX, lTopY - 0.46 * S, lOutZ);
        const lanternBase = makeMesh('lantern_base', makeLatheProfile([
            [0, 0], [0.12 * S, 0], [0.14 * S, 0.05 * S], [0, 0.05 * S]
        ], 10), matIron);
        lanternBase.position.set(lOutX, lTopY - 0.62 * S, lOutZ);
        animGroup.add(lanternCap, lanternCore, lanternBase);
    }

    // 9. Back-3/4 Heritage Medallion Plaque on Rear Tank Face (-Z)
    const rearPlaque = makeMesh(
        'tank_rear_badge_board',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.68 * S, 0.09 * S, 0.02 * S, 1, 2.5)),
        matTimber
    );
    rearPlaque.position.set(0, L.tankBotY + L.tankH * 0.54, -(L.rTank + 0.045 * S));
    animGroup.add(rearPlaque);

    const rearMotifMat = makeCanvasDecal('mat_wt_rear_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: '#3B2618', primaryColor: '#E6B84C', accentColor: pal.stave
        });
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.14 });
    mountSurfaceDecal('tank_rear_badge_decal', rearPlaque, rearMotifMat, [0.58 * S, 0.58 * S], {
        face: '-z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Subtle organic wood micro-tilt on plinth rocks already applied; consume rand() deterministically
    void rand();

    // 10. Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['prop_small', 'pipe_port'] });
    addSocket('roof_mount', animGroup, [0, L.roofTopY + 0.90 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('pipe_outlet', animGroup, [0, L.plinthH + 0.96 * S, L.rRiser + 0.28 * S], [0, 0, 0], { accepts: ['pipe_port', 'vfx_muzzle'] });

    addAutoCollider(baseColliderNodes, { name: 'col_water_tower_trestle', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([tankDrum, roofMesh], { name: 'col_water_tower_tank', type: 'box', parentNode: animGroup, layer: 'architecture' });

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