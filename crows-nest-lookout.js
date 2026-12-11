// Asset: crows_nest_lookout | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Vinyl-chibi maritime lookout tower on a stepped timber pier plinth with coopered crow's nest,
// yardarm with furled sail, brass spyglass, harbor lantern, rope ladder, and skinned pennant flag.

export const meta = {
    id: 'crows_nest_lookout',
    name: 'Crows Nest Lookout',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['lookout_tower', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['pirate', 'lookout', 'crows_nest', 'tower', 'nautical', 'maritime', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'buccaneer_oak', options: ['buccaneer_oak', 'barnacle_driftwood', 'crimson_corsair'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mastHeight: { type: 'number', group: 'proportion', default: 5.2, min: 4.0, max: 6.4, step: 0.4 },
        hasRopeLadderAndFlag: { type: 'boolean', group: 'structure', default: true },
        hasSpyglassAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Buccaneer Lookout', values: { colorway: 'buccaneer_oak', accentColor: '', mastHeight: 5.2, hasRopeLadderAndFlag: true, hasSpyglassAndLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Harbor Post', values: { colorway: 'barnacle_driftwood', accentColor: '', mastHeight: 4.0, hasRopeLadderAndFlag: false, hasSpyglassAndLantern: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Admiral Mast', values: { colorway: 'crimson_corsair', accentColor: '', mastHeight: 6.4, hasRopeLadderAndFlag: true, hasSpyglassAndLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Beacon Watch', values: { colorway: 'buccaneer_oak', accentColor: '#FF9E2C', mastHeight: 5.6, hasRopeLadderAndFlag: true, hasSpyglassAndLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Signal Mast', values: { colorway: 'barnacle_driftwood', accentColor: '#00E5FF', mastHeight: 4.8, hasRopeLadderAndFlag: true, hasSpyglassAndLantern: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pirate_harbor_pier', 'wooden_treasure_chest', 'buccaneer_deck_cannon', 'island_palm_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['buccaneer_oak', 'barnacle_driftwood', 'crimson_corsair'], 'buccaneer_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mastHeight = clamp(options.mastHeight, 4.0, 6.4, 5.2);
    const hasRopeLadderAndFlag = options.hasRopeLadderAndFlag !== undefined ? Boolean(options.hasRopeLadderAndFlag) : true;
    const hasSpyglassAndLantern = options.hasSpyglassAndLantern !== undefined ? Boolean(options.hasSpyglassAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, mastHeight, hasRopeLadderAndFlag, hasSpyglassAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        buccaneer_oak: { wood: '#9C6B3F', woodDark: '#6A4424', stone: '#78808A', sail: '#EFE6D2', flag: '#C93B4B', brass: '#D4A24C', glow: '#FF9E2C' },
        barnacle_driftwood: { wood: '#8B7D6B', woodDark: '#5B5349', stone: '#68777D', sail: '#E7E4D8', flag: '#2F6FD6', brass: '#C79B52', glow: '#FFBE42' },
        crimson_corsair: { wood: '#8A5836', woodDark: '#57331E', stone: '#6A6E78', sail: '#F4EAD6', flag: '#9E2434', brass: '#E0AE4E', glow: '#FF8C24' }
    };
    const pal = PALETTES[colorway] || PALETTES.buccaneer_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const deckY = plinthH + 0.08 * S;
    const mastH = mastHeight * S;
    const nestBaseY = deckY + mastH * 0.68;
    const nestWallH = 0.88 * S;
    const nestRimY = nestBaseY + 0.14 * S + nestWallH;
    const mastTopY = deckY + mastH;
    const topmastH = 1.15 * S;

    const L = strictLayout({
        S,
        plinthW: 3.15 * S, plinthH, plinthD: 3.15 * S,
        deckW: 2.68 * S, deckH: 0.10 * S, deckD: 2.68 * S, deckY,
        mastH, mastTopY,
        rMastBase: 0.25 * S, rMastMid: 0.20 * S, rMastTop: 0.15 * S,
        yardY: nestBaseY - 0.72 * S, yardHalfW: 1.48 * S, rYardCenter: 0.085 * S,
        nestBaseY, nestWallH, nestRimY,
        rNestDeck: 0.86 * S, rNestRim: 0.94 * S,
        plaqueW: 0.44 * S, plaqueH: 0.44 * S,
        topmastH, topmastTopY: mastTopY + topmastH, rTopmast: 0.075 * S,
        rBarrel: 0.24 * S, barrelH: 0.56 * S,
        rBell: 0.11 * S, rLens: 0.068 * S,
        ladderBotX: 0.98 * S, ladderTopX: 0.90 * S, ladderZ: 0.18 * S, ladderHalfSpan: 0.22 * S
    });

    const matStone = makeMat('mat_lookout_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_lookout_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_lookout_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matRope = makeMat('mat_lookout_rope', 'cloth_accent', {
        color: '#C9AD7F', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matSail = makeMat('mat_lookout_sail', 'cloth_accent', {
        color: pal.sail, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFlag = makeMat('mat_lookout_flag', 'cloth_accent', {
        color: pal.flag, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matIron = makeMat('mat_lookout_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_lookout_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lookout_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_lookout_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.buccaneer_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lookout_wood) matByName.mat_lookout_wood.color.set(p.wood);
        if (matByName.mat_lookout_wood_dark) matByName.mat_lookout_wood_dark.color.set(p.woodDark);
        if (matByName.mat_lookout_stone) matByName.mat_lookout_stone.color.set(p.stone);
        if (matByName.mat_lookout_sail) matByName.mat_lookout_sail.color.set(p.sail);
        if (matByName.mat_lookout_flag) matByName.mat_lookout_flag.color.set(p.flag);
        if (matByName.mat_lookout_brass) matByName.mat_lookout_brass.color.set(p.brass);
        if (matByName.mat_lookout_lantern_glow) {
            matByName.mat_lookout_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lookout_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_lookout_lantern_glow, g, 1.55);
        }
    });

    // ---- 1. Stepped Stone & Timber Pier Plinth ----
    const plinthBase = markNamedPart(makeMesh(
        'pier_stone_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45, 0.92),
        matStone
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const deckSubframe = makeMesh(
        'pier_deck_subframe',
        makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, 2.5),
        matWoodDark
    );
    deckSubframe.position.set(0, L.plinthH + L.deckH * 0.35, 0);
    animGroup.add(deckSubframe);

    const plankCount = 5;
    const plankW = (L.deckW - 0.16 * S) / plankCount - 0.03 * S;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW, 0.065 * S, L.deckD - 0.08 * S, 0.015 * S, 1, 2.5));
    for (let i = 0; i < plankCount; i++) {
        const px = -((plankCount - 1) * 0.5) * (plankW + 0.03 * S) + i * (plankW + 0.03 * S);
        const plank = makeMesh(`pier_deck_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
        plank.position.set(px, L.deckY, 0);
        plank.rotation.z = (rand() - 0.5) * 0.025;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const bollardGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.105 * S, 0.06 * S], [0.085 * S, 0.08 * S],
        [0.08 * S, 0.28 * S], [0.105 * S, 0.32 * S], [0.095 * S, 0.37 * S], [0, 0.38 * S]
    ], 12);
    const bollardOff = L.deckW * 0.42;
    for (const [bi, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const b = makeMesh(`pier_bollard_${bi}`, bollardGeo, matWoodDark);
        b.position.set(sx * bollardOff, L.deckY - 0.02 * S, sz * bollardOff);
        animGroup.add(b);
    }
    bollardGeo.dispose();

    // Grounded asymmetric pier props clamped strictly inside plinth
    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.84, 0], [L.rBarrel, L.barrelH * 0.35],
        [L.rBarrel, L.barrelH * 0.65], [L.rBarrel * 0.84, L.barrelH], [0, L.barrelH]
    ], 14);
    const barrelX = -0.82 * S, barrelZ = 0.72 * S;
    const rumBarrel = markNamedPart(makeMesh('pier_rum_barrel', barrelGeo, matWood));
    rumBarrel.position.set(barrelX, L.deckY - 0.015 * S, barrelZ);
    animGroup.add(rumBarrel);
    barrelGeo.dispose();

    for (const [hi, hy] of [[1, L.barrelH * 0.24], [2, L.barrelH * 0.76]]) {
        const hoopGeo = makeLatheProfile([
            [L.rBarrel * 0.86, hy - 0.024 * S], [L.rBarrel * 1.03, hy - 0.024 * S],
            [L.rBarrel * 1.03, hy + 0.024 * S], [L.rBarrel * 0.86, hy + 0.024 * S],
            [L.rBarrel * 0.86, hy - 0.024 * S]
        ], 14);
        const hoop = makeMesh(`pier_barrel_hoop_${hi}`, hoopGeo, matIron);
        hoop.position.set(barrelX, L.deckY - 0.015 * S, barrelZ);
        animGroup.add(hoop);
        hoopGeo.dispose();
    }

    const crate = makeMesh('pier_supply_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.44 * S, 0.52 * S, 0.03 * S, 2, 2.5)), matWoodDark);
    crate.position.set(0.76 * S, L.deckY + 0.20 * S, -0.74 * S);
    crate.rotation.y = 0.32;
    animGroup.add(crate);

    const rockGeoA = makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.15, seed: 11 });
    const rockA = makeMesh('pier_shore_rock_1', rockGeoA, matStone);
    rockA.position.set(-0.95 * S, L.plinthH + 0.06 * S, -0.82 * S);
    animGroup.add(rockA);
    rockGeoA.dispose();

    const rockGeoB = makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.2, scaleY: 0.65, scaleZ: 1.1, seed: 23 });
    const rockB = makeMesh('pier_shore_rock_2', rockGeoB, matStone);
    rockB.position.set(-0.62 * S, L.plinthH + 0.04 * S, -1.02 * S);
    animGroup.add(rockB);
    rockGeoB.dispose();

    // ---- 2. Main Ship Mast, Footing Knees, Iron Hoops & Yardarm ----
    const mastGeo = makeLatheProfile([
        [0, 0], [L.rMastBase * 1.12, 0], [L.rMastBase, 0.22 * S],
        [L.rMastMid, L.mastH * 0.55], [L.rMastTop, L.mastH], [0, L.mastH]
    ], 16);
    const mainMast = markNamedPart(makeMesh('lookout_main_mast', mastGeo, matWood));
    mainMast.position.set(0, L.deckY - 0.04 * S, 0);
    animGroup.add(mainMast);
    mastGeo.dispose();

    const footCollarGeo = makeLatheProfile([
        [0, 0], [L.rMastBase * 1.48, 0], [L.rMastBase * 1.42, 0.18 * S],
        [L.rMastBase * 1.16, 0.32 * S], [0, 0.32 * S]
    ], 14);
    const footCollar = makeMesh('mast_foot_collar', footCollarGeo, matIron);
    footCollar.position.set(0, L.deckY - 0.02 * S, 0);
    animGroup.add(footCollar);
    footCollarGeo.dispose();

    for (let k = 0; k < 4; k++) {
        const ang = (k * Math.PI) * 0.5 + Math.PI * 0.25;
        const dx = Math.cos(ang), dz = Math.sin(ang);
        makeStrutBetween(
            `mast_foot_knee_${k + 1}`,
            [dx * 0.64 * S, L.deckY - 0.01 * S, dz * 0.64 * S],
            [dx * (L.rMastBase * 0.72), L.deckY + 0.72 * S, dz * (L.rMastBase * 0.72)],
            [0.068 * S, 0.056 * S],
            matWoodDark,
            { parent: animGroup, embed: 0.04 * S }
        );
    }

    for (const [hi, frac] of [[1, 0.24], [2, 0.44], [3, 0.88]]) {
        const yHoop = L.deckY + L.mastH * frac;
        const rAtH = L.rMastBase + (L.rMastTop - L.rMastBase) * frac;
        const mHoopGeo = makeLatheProfile([
            [rAtH * 0.92, -0.045 * S], [rAtH * 1.14, -0.045 * S],
            [rAtH * 1.14, 0.045 * S], [rAtH * 0.92, 0.045 * S],
            [rAtH * 0.92, -0.045 * S]
        ], 16);
        const mHoop = makeMesh(`mast_iron_hoop_${hi}`, mHoopGeo, matIron);
        mHoop.position.set(0, yHoop, 0);
        animGroup.add(mHoop);
        mHoopGeo.dispose();
    }

    const lashingGeo = wrapRibbonOnSurface(
        (y) => {
            const frac = clamp((y - L.deckY) / L.mastH, 0, 1, 0.5);
            return L.rMastBase + (L.rMastTop - L.rMastBase) * frac;
        },
        L.nestBaseY - 0.42 * S,
        L.nestBaseY - 0.14 * S,
        { turns: 4.5, samples: 48, thickness: 0.036 * S, width: 0.042 * S, embed: 0.008 * S, profile: 'round' }
    );
    const mastLashing = makeMesh('mast_rope_lashing', lashingGeo, matRope);
    animGroup.add(mastLashing);

    // Yardarm spar + furled canvas sail on +Z face below crow's nest
    const yardZ = L.rMastMid + 0.08 * S;
    const yardGeo = makeLatheProfile([
        [0, -L.yardHalfW], [0.045 * S, -L.yardHalfW], [L.rYardCenter, -0.25 * S],
        [L.rYardCenter, 0.25 * S], [0.045 * S, L.yardHalfW], [0, L.yardHalfW]
    ], 12);
    const yardSpar = markNamedPart(makeMesh('lookout_yardarm_spar', yardGeo, matWoodDark));
    yardSpar.position.set(0, L.yardY, yardZ);
    yardSpar.rotation.z = Math.PI * 0.5;
    animGroup.add(yardSpar);
    yardGeo.dispose();

    const yardBracket = makeMesh('yardarm_iron_saddle', makeRoundedBox(0.24 * S, 0.20 * S, 0.34 * S, 0.03 * S, 2, 2.5), matIron);
    yardBracket.position.set(0, L.yardY, yardZ * 0.55);
    animGroup.add(yardBracket);

    const sailRollGeo = makeSmoothBlob(0.15 * S, { wSeg: 12, hSeg: 10, amp: 0.08, scaleX: 3.1, scaleY: 0.88, scaleZ: 0.92, seed: 37 });
    for (const [si, sx] of [[1, -0.68 * S], [2, 0.68 * S]]) {
        const sailRoll = makeMesh(`furled_sail_roll_${si}`, sailRollGeo, matSail);
        sailRoll.position.set(sx, L.yardY - 0.08 * S, yardZ + 0.05 * S);
        sailRoll.rotation.z = sx < 0 ? 0.04 : -0.04;
        animGroup.add(sailRoll);
        for (const tx of [-0.26 * S, 0.26 * S]) {
            const tieGeo = makeLatheProfile([
                [0.10 * S, -0.018 * S], [0.165 * S, -0.018 * S],
                [0.165 * S, 0.018 * S], [0.10 * S, 0.018 * S], [0.10 * S, -0.018 * S]
            ], 12);
            const tie = makeMesh(`sail_tie_${si}_${tx > 0 ? 'o' : 'i'}`, tieGeo, matRope);
            tie.position.set(sx + tx, L.yardY - 0.08 * S, yardZ + 0.05 * S);
            tie.rotation.z = Math.PI * 0.5;
            animGroup.add(tie);
            tieGeo.dispose();
        }
    }
    sailRollGeo.dispose();

    // ---- 3. Elevated Crow's Nest Platform & Coopered Barrel Basket ----
    for (let k = 0; k < 4; k++) {
        const ang = (k * Math.PI) * 0.5 + Math.PI * 0.25;
        const dx = Math.cos(ang), dz = Math.sin(ang);
        makeStrutBetween(
            `nest_crosstree_brace_${k + 1}`,
            [dx * (L.rMastMid * 0.72), L.nestBaseY - 0.56 * S, dz * (L.rMastMid * 0.72)],
            [dx * (L.rNestDeck * 0.86), L.nestBaseY + 0.04 * S, dz * (L.rNestDeck * 0.86)],
            [0.062 * S, 0.052 * S],
            matWoodDark,
            { parent: animGroup, embed: 0.04 * S }
        );
    }

    const nestDeckGeo = makeLatheProfile([
        [0, 0], [L.rNestDeck * 0.90, 0], [L.rNestDeck * 1.02, 0.04 * S],
        [L.rNestDeck * 1.02, 0.14 * S], [L.rNestDeck * 0.96, 0.16 * S], [0, 0.16 * S]
    ], 16);
    const nestDeck = markNamedPart(makeMesh('crows_nest_deck', nestDeckGeo, matWoodDark));
    nestDeck.position.set(0, L.nestBaseY, 0);
    animGroup.add(nestDeck);
    nestDeckGeo.dispose();

    const staveCount = 12;
    const staveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.nestWallH, 0.11 * S, 0.025 * S, 2, 2.45));
    const staveMidY = L.nestBaseY + 0.13 * S + L.nestWallH * 0.5;
    const staveMidR = (L.rNestDeck + L.rNestRim) * 0.47;
    for (let i = 0; i < staveCount; i++) {
        const ang = (i / staveCount) * Math.PI * 2;
        const stave = makeMesh(`nest_stave_${i + 1}`, staveGeo, i % 2 === 0 ? matWood : matWoodDark);
        stave.position.set(Math.sin(ang) * staveMidR, staveMidY, Math.cos(ang) * staveMidR);
        stave.rotation.y = ang;
        stave.rotateX(0.09);
        animGroup.add(stave);
    }
    staveGeo.dispose();

    for (const [hi, yOff, rH] of [
        [1, L.nestBaseY + 0.30 * S, L.rNestDeck * 0.96],
        [2, L.nestBaseY + 0.13 * S + L.nestWallH - 0.14 * S, L.rNestRim * 0.97]
    ]) {
        const nHoopGeo = makeLatheProfile([
            [rH - 0.03 * S, -0.042 * S], [rH + 0.045 * S, -0.042 * S],
            [rH + 0.045 * S, 0.042 * S], [rH - 0.03 * S, 0.042 * S],
            [rH - 0.03 * S, -0.042 * S]
        ], 18);
        const nHoop = makeMesh(`nest_iron_hoop_${hi}`, nHoopGeo, matIron);
        nHoop.position.set(0, yOff, 0);
        animGroup.add(nHoop);
        nHoopGeo.dispose();
    }

    const handrailGeo = makeLatheProfile([
        [L.rNestRim - 0.10 * S, -0.05 * S], [L.rNestRim + 0.06 * S, -0.05 * S],
        [L.rNestRim + 0.07 * S, 0.02 * S], [L.rNestRim + 0.04 * S, 0.065 * S],
        [L.rNestRim - 0.08 * S, 0.065 * S], [L.rNestRim - 0.11 * S, 0.02 * S],
        [L.rNestRim - 0.10 * S, -0.05 * S]
    ], 18);
    const nestHandrail = markNamedPart(makeMesh('crows_nest_handrail', handrailGeo, matWood));
    nestHandrail.position.set(0, L.nestRimY, 0);
    animGroup.add(nestHandrail);
    handrailGeo.dispose();

    // Front +Z Nautical Compass Medallion Plaque (512px Civilization Motif)
    const nestPlaque = markNamedPart(makeMesh(
        'nest_front_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.08 * S, 0.022 * S, 2, 2.5)),
        matWoodDark
    ));
    nestPlaque.position.set(0, staveMidY + 0.02 * S, L.rNestRim * 0.99);
    nestPlaque.rotation.x = 0.09;
    animGroup.add(nestPlaque);

    const compassMat = makeCanvasDecal('mat_lookout_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.woodDark, primaryColor: pal.brass, accentColor: pal.sail
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.24, clipCircle: true });
    mountSurfaceDecal('nest_compass_decal', nestPlaque, compassMat, [L.plaqueW * 0.86, L.plaqueW * 0.86], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // ---- 4. Optional Spyglass, Harbor Lantern & Ship's Bell ----
    if (hasSpyglassAndLantern) {
        // Brass Spyglass on +X, +Z rim
        const spyAng = 0.56;
        const spyX = Math.sin(spyAng) * (L.rNestRim - 0.02 * S);
        const spyZ = Math.cos(spyAng) * (L.rNestRim - 0.02 * S);
        const spyPost = makeMesh('spyglass_swivel_post', makeRoundedBox(0.08 * S, 0.26 * S, 0.08 * S, 0.02 * S, 1, 2.5), matIron);
        spyPost.position.set(spyX, L.nestRimY + 0.12 * S, spyZ);
        animGroup.add(spyPost);

        const spyGeo = makeLatheProfile([
            [0, -0.22 * S], [0.036 * S, -0.22 * S], [0.044 * S, -0.04 * S],
            [0.056 * S, -0.02 * S], [0.062 * S, 0.16 * S], [0.076 * S, 0.18 * S],
            [0.080 * S, 0.38 * S], [0, 0.38 * S]
        ], 14);
        const spyTube = markNamedPart(makeMesh('lookout_brass_spyglass', spyGeo, matBrass));
        spyTube.position.set(spyX, L.nestRimY + 0.25 * S, spyZ);
        spyTube.rotation.set(Math.PI * 0.5 + 0.16, 0, -spyAng);
        animGroup.add(spyTube);
        spyGeo.dispose();

        const lensGeo = makeLatheProfile([[0, 0], [L.rLens, 0], [L.rLens, 0.02 * S], [0, 0.032 * S]], 12);
        const spyLens = makeMesh('spyglass_front_lens', lensGeo, matGlass, false);
        const aimDirX = Math.sin(spyAng) * Math.cos(0.16);
        const aimDirY = -Math.sin(0.16);
        const aimDirZ = Math.cos(spyAng) * Math.cos(0.16);
        spyLens.position.set(spyX + aimDirX * 0.38 * S, L.nestRimY + 0.25 * S + aimDirY * 0.38 * S, spyZ + aimDirZ * 0.38 * S);
        spyLens.rotation.set(Math.PI * 0.5 + 0.16, 0, -spyAng);
        animGroup.add(spyLens);
        lensGeo.dispose();

        // Hanging Harbor Lantern on -X, +Z rim
        const lanAng = -0.68;
        const lanRimX = Math.sin(lanAng) * (L.rNestRim - 0.02 * S);
        const lanRimZ = Math.cos(lanAng) * (L.rNestRim - 0.02 * S);
        const lanOutX = Math.sin(lanAng) * (L.rNestRim + 0.36 * S);
        const lanOutZ = Math.cos(lanAng) * (L.rNestRim + 0.36 * S);
        const davitGeo = makeTaperedTube([
            [lanRimX, L.nestRimY - 0.02 * S, lanRimZ],
            [lanRimX, L.nestRimY + 0.44 * S, lanRimZ],
            [(lanRimX + lanOutX) * 0.5, L.nestRimY + 0.58 * S, (lanRimZ + lanOutZ) * 0.5],
            [lanOutX, L.nestRimY + 0.48 * S, lanOutZ]
        ], 0.028 * S, 16, 8);
        const lanternDavit = makeMesh('lantern_iron_davit', davitGeo, matIron);
        animGroup.add(lanternDavit);

        const lanTopY = L.nestRimY + 0.28 * S;
        makeStrutBetween('lantern_hang_chain', [lanOutX, L.nestRimY + 0.48 * S, lanOutZ], [lanOutX, lanTopY, lanOutZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lanCapGeo = makeLatheProfile([
            [0, 0], [0.145 * S, 0], [0.13 * S, 0.06 * S], [0.05 * S, 0.12 * S], [0, 0.13 * S]
        ], 8);
        const lanCap = makeMesh('harbor_lantern_cap', lanCapGeo, matBrass);
        lanCap.position.set(lanOutX, lanTopY - 0.11 * S, lanOutZ);
        animGroup.add(lanCap);
        lanCapGeo.dispose();

        const lanBaseGeo = makeLatheProfile([
            [0, 0], [0.125 * S, 0], [0.135 * S, 0.05 * S], [0, 0.05 * S]
        ], 8);
        const lanBase = makeMesh('harbor_lantern_base', lanBaseGeo, matBrass);
        lanBase.position.set(lanOutX, lanTopY - 0.38 * S, lanOutZ);
        animGroup.add(lanBase);
        lanBaseGeo.dispose();

        const lanCoreGeo = makeLatheProfile([
            [0, 0], [0.062 * S, 0.01 * S], [0.068 * S, 0.12 * S], [0.042 * S, 0.19 * S], [0, 0.21 * S]
        ], 10);
        const lanCore = markNamedPart(makeMesh('harbor_lantern_core', lanCoreGeo, matGlow, false));
        lanCore.position.set(lanOutX, lanTopY - 0.33 * S, lanOutZ);
        animGroup.add(lanCore);
        lanCoreGeo.dispose();

        const lanGlassGeo = makeLatheProfile([
            [0, 0], [0.105 * S, 0], [0.115 * S, 0.22 * S], [0, 0.22 * S]
        ], 8);
        const lanGlass = makeMesh('harbor_lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lanOutX, lanTopY - 0.33 * S, lanOutZ);
        animGroup.add(lanGlass);
        lanGlassGeo.dispose();

        // Brass Ship's Bell on -X upper mast (details back-3/4 view)
        const bellY = L.nestRimY + 0.36 * S;
        makeStrutBetween('bell_mast_bracket', [-L.rMastTop * 0.7, bellY + 0.10 * S, -0.04 * S], [-L.rMastTop - 0.24 * S, bellY + 0.10 * S, -0.04 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        const bellGeo = makeLatheProfile([
            [0, 0], [L.rBell * 1.15, 0], [L.rBell * 0.88, 0.07 * S],
            [L.rBell * 0.68, 0.16 * S], [L.rBell * 0.48, 0.21 * S], [0, 0.22 * S]
        ], 14);
        const shipBell = markNamedPart(makeMesh('lookout_ships_bell', bellGeo, matBrass));
        shipBell.position.set(-L.rMastTop - 0.20 * S, bellY - 0.12 * S, -0.04 * S);
        animGroup.add(shipBell);
        bellGeo.dispose();
    }

    // ---- 5. Optional Rope Ladder & Skinned Topmast Pennant Flag ----
    if (hasRopeLadderAndFlag) {
        const ladBotY = L.deckY;
        const ladTopY = L.nestRimY - 0.02 * S;
        for (const [si, dz] of [[1, -L.ladderHalfSpan], [2, L.ladderHalfSpan]]) {
            makeStrutBetween(
                `rope_ladder_side_${si}`,
                [L.ladderBotX, ladBotY, L.ladderZ + dz],
                [L.ladderTopX, ladTopY, L.ladderZ + dz],
                0.022 * S,
                matRope,
                { parent: animGroup, embed: 0.035 * S }
            );
        }

        const rungCount = clamp(Math.round((ladTopY - ladBotY) / (0.48 * S)), 6, 10, 8);
        const rungGeo = makeRoundedBox(0.055 * S, 0.048 * S, L.ladderHalfSpan * 2 + 0.08 * S, 0.012 * S, 1, 2.5);
        for (let r = 1; r <= rungCount; r++) {
            const frac = r / (rungCount + 1);
            const ry = ladBotY + (ladTopY - ladBotY) * frac;
            const rx = L.ladderBotX + (L.ladderTopX - L.ladderBotX) * frac;
            const rung = makeMesh(`rope_ladder_rung_${r}`, rungGeo, matWood);
            rung.position.set(rx, ry, L.ladderZ);
            rung.rotation.x = (rand() - 0.5) * 0.05;
            animGroup.add(rung);
        }
        rungGeo.dispose();

        const topmastGeo = makeLatheProfile([
            [0, 0], [L.rTopmast * 1.25, 0], [L.rTopmast, L.topmastH * 0.7],
            [L.rTopmast * 0.65, L.topmastH], [0, L.topmastH]
        ], 12);
        const topmast = markNamedPart(makeMesh('lookout_topmast_spar', topmastGeo, matWoodDark));
        topmast.position.set(0, L.mastTopY - 0.06 * S, 0);
        animGroup.add(topmast);
        topmastGeo.dispose();

        const finialGeo = makeLatheProfile([
            [0, 0], [0.065 * S, 0.02 * S], [0.095 * S, 0.08 * S],
            [0.088 * S, 0.14 * S], [0.045 * S, 0.18 * S], [0, 0.19 * S]
        ], 12);
        const finialBall = makeMesh('topmast_brass_truck', finialGeo, matBrass);
        finialBall.position.set(0, L.topmastTopY - 0.08 * S, 0);
        animGroup.add(finialBall);
        finialGeo.dispose();

        const flagLen = 1.22 * S;
        const flagH = 0.52 * S;
        const flagGeo = makeSubdividedSheet(flagH, flagLen, 0.014 * S, {
            segX: 4, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.34,
            curveZ: 0.10 * S, pleatAmp: 0.032 * S, pleatCount: 2, centered: false
        });
        flagGeo.rotateZ(-Math.PI * 0.5);
        const flagRig = bindAutoSkinByAxis('lookout_pennant_flag', flagGeo, matFlag, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: animGroup
        });
        flagRig.group.position.set(L.rTopmast * 0.65, L.topmastTopY - 0.34 * S, 0);
        if (flagRig.mesh) {
            flagRig.mesh.receiveShadow = false;
            markNamedPart(flagRig.mesh);
        }
        flagRig.bones.forEach((b, idx) => {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
                axes: ['y', 'z'],
                limitsDeg: { y: [-24 - idx * 8, 24 + idx * 8], z: [-10, 10] }
            });
        });
    }

    // ---- 6. Mandatory Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.deckY, L.plinthD * 0.46], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, hasRopeLadderAndFlag ? L.topmastTopY + 0.10 * S : L.mastTopY + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [0, L.nestBaseY + 0.16 * S, 0.42 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });

    addAutoCollider([plinthBase, deckSubframe], { name: 'col_pier_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(mainMast, { name: 'col_mast_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([nestDeck, nestHandrail], { name: 'col_crows_nest', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}