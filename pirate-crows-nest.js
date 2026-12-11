// Asset: pirate_crows_nest | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Stylized vinyl_chibi pirate lookout crow's nest mast with ratline shrouds, compass crest, brass spyglass, harbor lantern, and skinned pennant.
// Rig: static_diorama + flag_1..4_bone skinned pennant | Sockets: front_entry, roof_mount, top_stack.

export const meta = {
    id: 'pirate_crows_nest',
    name: 'Pirate Crows Nest',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['lookout_tower', 'night_lantern', 'skinned_flag', 'equippable_sockets'],
    sceneTags: ['pirate', 'crows_nest', 'lookout', 'mast', 'tower', 'nautical', 'maritime', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'buccaneer_oak', options: ['buccaneer_oak', 'crimson_corsair', 'navy_privateer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mastHeight: { type: 'number', group: 'proportion', default: 5.2, min: 4.2, max: 6.4, step: 0.4 },
        hasSpyglassAndFlag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Buccaneer Lookout', values: { colorway: 'buccaneer_oak', accentColor: '', mastHeight: 5.2, hasSpyglassAndFlag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Bare Mast', values: { colorway: 'buccaneer_oak', accentColor: '', mastHeight: 4.2, hasSpyglassAndFlag: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Corsair Mast', values: { colorway: 'crimson_corsair', accentColor: '', mastHeight: 6.4, hasSpyglassAndFlag: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Watch Night', values: { colorway: 'navy_privateer', accentColor: '#FF9E2C', mastHeight: 5.6, hasSpyglassAndFlag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Tall Crow Nest', values: { colorway: 'crimson_corsair', accentColor: '#FFBE42', mastHeight: 5.6, hasSpyglassAndFlag: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pirate_harbor_pier', 'pirate_cannon_battery', 'pirate_treasure_chest', 'pirate_captain_vinyl'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['buccaneer_oak', 'crimson_corsair', 'navy_privateer'], 'buccaneer_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mastHeight = clamp(options.mastHeight, 4.2, 6.4, 5.2);
    const hasSpyglassAndFlag = options.hasSpyglassAndFlag !== undefined ? Boolean(options.hasSpyglassAndFlag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, mastHeight, hasSpyglassAndFlag, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        buccaneer_oak: { wood: '#9C6B3F', woodDark: '#633F22', stone: '#6E7782', cloth: '#EFE5D1', flag: '#262B33', flagTrim: '#D4A24C', brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C' },
        crimson_corsair: { wood: '#8B5A34', woodDark: '#52301B', stone: '#666E78', cloth: '#F2E7D3', flag: '#B93442', flagTrim: '#E6B84C', brass: '#DFAA4E', iron: '#343A42', glow: '#FF9E2C' },
        navy_privateer: { wood: '#8E6743', woodDark: '#4F3722', stone: '#737D8A', cloth: '#EAE3D2', flag: '#284C82', flagTrim: '#E2B753', brass: '#D8A952', iron: '#373F4A', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.buccaneer_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthHVal = 0.28 * S;
    const collarHVal = 0.14 * S;
    const deckTopYVal = plinthHVal + collarHVal - 0.02 * S;
    const totalMastH = mastHeight * S;
    const nestFloorYVal = deckTopYVal + totalMastH * 0.62;
    const basketHVal = 0.94 * S;
    const mastTopYVal = deckTopYVal + totalMastH;
    const finialTopYVal = mastTopYVal + 0.24 * S;

    const L = strictLayout({
        S,
        plinthW: 3.10 * S, plinthH: plinthHVal, plinthD: 3.10 * S,
        collarW: 2.36 * S, collarH: collarHVal, collarD: 2.36 * S,
        deckTopY: deckTopYVal,
        mastH: totalMastH,
        rMastBot: 0.28 * S,
        rMastTop: 0.15 * S,
        mastTopY: mastTopYVal,
        finialTopY: finialTopYVal,
        yardY: nestFloorYVal - 0.56 * S,
        yardHalfLen: 1.62 * S,
        rYardCenter: 0.105 * S,
        rYardTip: 0.055 * S,
        nestFloorY: nestFloorYVal,
        rDeck: 0.98 * S,
        deckThick: 0.14 * S,
        rBasketBot: 0.88 * S,
        rBasketTop: 1.06 * S,
        basketH: basketHVal,
        rimY: nestFloorYVal + basketHVal,
        rKeg: 0.25 * S,
        kegH: 0.58 * S,
        rRopeCoil: 0.26 * S,
        smoothness: roleProfile.smoothness || 2.4
    });

    const evalMastRadius = (y) => {
        const t = Math.max(0, Math.min(1, (y - L.deckTopY) / L.mastH));
        return L.rMastBot + (L.rMastTop - L.rMastBot) * t;
    };

    const matWood = makeMat('mat_nest_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matWoodDark = makeMat('mat_nest_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matStone = makeMat('mat_nest_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle' });
    const matRope = makeMat('mat_nest_rope', 'cloth_accent', { color: '#C5A26B', roughness: 0.86, metalness: 0.0, microKind: 'woven_basket' });
    const matCloth = makeMat('mat_nest_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matFlag = makeMat('mat_nest_flag', 'cloth_accent', { color: pal.flag, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matIron = makeMat('mat_nest_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_nest_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_nest_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.42, depthWrite: false });
    const matGlow = makeMat('mat_nest_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.buccaneer_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_nest_wood) matByName.mat_nest_wood.color.set(p.wood);
        if (matByName.mat_nest_wood_dark) matByName.mat_nest_wood_dark.color.set(p.woodDark);
        if (matByName.mat_nest_stone) matByName.mat_nest_stone.color.set(p.stone);
        if (matByName.mat_nest_cloth) matByName.mat_nest_cloth.color.set(p.cloth);
        if (matByName.mat_nest_flag) matByName.mat_nest_flag.color.set(p.flag);
        if (matByName.mat_nest_brass) matByName.mat_nest_brass.color.set(p.brass);
        if (matByName.mat_nest_lantern_glow) {
            matByName.mat_nest_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_nest_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_nest_lantern_glow, g, 1.65);
        }
    });

    // ---- 1. Stepped Pier Plinth, Deck Collar & Knee Braces ----
    const plinth = markNamedPart(makeMesh('nest_pier_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4, 0.96), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckCollar = markNamedPart(makeMesh('nest_deck_collar', makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.05 * S, 2, 2.45), matWoodDark));
    deckCollar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.02 * S, 0);
    animGroup.add(deckCollar);

    const plankGeo = makeRoundedBox(L.collarW - 0.14 * S, 0.045 * S, 0.36 * S, 0.015 * S, 1, 2.5);
    for (let i = -2; i <= 2; i++) {
        const plank = makeMesh(`deck_plank_${i + 3}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
        plank.position.set(0, L.deckTopY + 0.015 * S, i * 0.42 * S);
        plank.rotation.y = (rand() - 0.5) * 0.02;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const mastBootGeo = makeLatheProfile([
        [0, 0], [L.rMastBot + 0.18 * S, 0], [L.rMastBot + 0.16 * S, 0.12 * S],
        [L.rMastBot + 0.09 * S, 0.24 * S], [L.rMastBot + 0.05 * S, 0.36 * S], [0, 0.36 * S]
    ], lodSeg(16, 10));
    const mastBoot = markNamedPart(makeMesh('mast_deck_boot', mastBootGeo, matIron));
    mastBoot.position.set(0, L.deckTopY - 0.02 * S, 0);
    animGroup.add(mastBoot);

    for (let k = 0; k < 4; k++) {
        const ang = (k * Math.PI * 0.5) + Math.PI * 0.25;
        const cx = Math.cos(ang), cz = Math.sin(ang);
        makeStrutBetween(
            `mast_knee_brace_${k + 1}`,
            [cx * 0.72 * S, L.deckTopY + 0.02 * S, cz * 0.72 * S],
            [cx * (L.rMastBot - 0.04 * S), L.deckTopY + 0.88 * S, cz * (L.rMastBot - 0.04 * S)],
            [0.072 * S, 0.056 * S], matWoodDark, { parent: animGroup, embed: 0.04 * S }
        );
    }

    const bollardGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.10 * S, 0.08 * S], [0.075 * S, 0.12 * S],
        [0.075 * S, 0.26 * S], [0.105 * S, 0.30 * S], [0.095 * S, 0.34 * S], [0, 0.34 * S]
    ], lodSeg(12, 8));
    for (const [bi, bx, bz] of [
        [1, 1.18 * S, 1.18 * S], [2, -1.18 * S, 1.18 * S],
        [3, 1.18 * S, -1.18 * S], [4, -1.18 * S, -1.18 * S]
    ]) {
        const bol = makeMesh(`pier_bollard_${bi}`, bollardGeo, matIron);
        bol.position.set(bx, L.plinthH - 0.02 * S, bz);
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // ---- 2. Plinth Storytelling Props: Rum Keg & Coiled Rope ----
    const kegGeo = makeLatheProfile([
        [0, 0], [L.rKeg * 0.82, 0], [L.rKeg * 0.96, L.kegH * 0.22],
        [L.rKeg, L.kegH * 0.5], [L.rKeg * 0.96, L.kegH * 0.78],
        [L.rKeg * 0.82, L.kegH], [0, L.kegH]
    ], lodSeg(14, 10));
    const rumKeg = markNamedPart(makeMesh('deck_rum_keg', kegGeo, matWood));
    rumKeg.position.set(0.86 * S, L.deckTopY - 0.01 * S, 0.68 * S);
    rumKeg.rotation.y = 0.4;
    animGroup.add(rumKeg);

    for (const [hi, hy, hr] of [[1, L.kegH * 0.24, L.rKeg * 0.97], [2, L.kegH * 0.76, L.rKeg * 0.97]]) {
        const hoopPts = [];
        for (let s = 0; s < 14; s++) {
            const a = (s / 14) * Math.PI * 2;
            hoopPts.push([Math.cos(a) * hr, hy, Math.sin(a) * hr]);
        }
        const kegHoop = makeMesh(`keg_hoop_${hi}`, makeTaperedTube(hoopPts, 0.018 * S, 18, 6, { closed: true, profile: 'strap', aspect: 1.6, normalHint: [0, 1, 0] }), matIron);
        kegHoop.position.copy(rumKeg.position);
        animGroup.add(kegHoop);
    }

    const coilPts = [];
    for (let s = 0; s < 24; s++) {
        const t = s / 23;
        const a = t * Math.PI * 4.2;
        const rC = L.rRopeCoil * (0.52 + 0.48 * t);
        coilPts.push([Math.cos(a) * rC, 0.036 * S + (1 - t) * 0.055 * S, Math.sin(a) * rC]);
    }
    const ropeCoil = markNamedPart(makeMesh('deck_rope_coil', makeTaperedTube(coilPts, 0.034 * S, 28, 6, { profile: 'round' }), matRope));
    ropeCoil.position.set(-0.78 * S, L.deckTopY - 0.01 * S, 0.78 * S);
    animGroup.add(ropeCoil);

    // ---- 3. Tapered Main Mast, Iron Bands & Finial ----
    const mastGeo = makeLatheProfile([
        [0, 0], [L.rMastBot, 0], [L.rMastBot * 0.94, L.mastH * 0.28],
        [L.rMastBot * 0.82, L.mastH * 0.58], [L.rMastTop * 1.15, L.mastH * 0.80],
        [L.rMastTop, L.mastH], [0, L.mastH]
    ], lodSeg(16, 10));
    const mainMast = markNamedPart(makeMesh('main_wooden_mast', mastGeo, matWood));
    mainMast.position.set(0, L.deckTopY - 0.04 * S, 0);
    animGroup.add(mainMast);

    const bandHeights = [0.22, 0.44, 0.84, 0.94];
    for (const [bi, frac] of bandHeights.entries()) {
        const by = L.deckTopY + L.mastH * frac;
        const rBand = evalMastRadius(by) + 0.012 * S;
        const pts = [];
        for (let s = 0; s < 16; s++) {
            const a = (s / 16) * Math.PI * 2;
            pts.push([Math.cos(a) * rBand, by, Math.sin(a) * rBand]);
        }
        const band = makeMesh(`mast_iron_band_${bi + 1}`, makeTaperedTube(pts, 0.024 * S, 20, 6, { closed: true, profile: 'strap', aspect: 1.8, normalHint: [0, 1, 0] }), matIron);
        animGroup.add(band);
    }

    const finialGeo = makeLatheProfile([
        [0, 0], [L.rMastTop * 1.24, 0], [L.rMastTop * 1.28, 0.06 * S],
        [L.rMastTop * 0.78, 0.11 * S], [L.rMastTop * 1.08, 0.18 * S],
        [L.rMastTop * 0.86, 0.23 * S], [0, 0.26 * S]
    ], lodSeg(14, 10));
    const mastFinial = markNamedPart(makeMesh('mast_brass_finial', finialGeo, matBrass));
    mastFinial.position.set(0, L.mastTopY - 0.02 * S, 0);
    animGroup.add(mastFinial);

    // ---- 4. Yardarm Crosstree Spar & Furled Sail Bundle ----
    const yardGeo = makeLatheProfile([
        [0, -L.yardHalfLen], [L.rYardTip, -L.yardHalfLen + 0.05 * S],
        [L.rYardCenter, 0], [L.rYardTip, L.yardHalfLen - 0.05 * S], [0, L.yardHalfLen]
    ], lodSeg(12, 8));
    const yardSpar = markNamedPart(makeMesh('mast_yardarm_spar', yardGeo, matWoodDark));
    yardSpar.position.set(0, L.yardY, 0.26 * S);
    yardSpar.rotation.z = -Math.PI * 0.5;
    animGroup.add(yardSpar);

    const sailPts = [
        [-L.yardHalfLen * 0.84, L.yardY - 0.12 * S, 0.30 * S],
        [-L.yardHalfLen * 0.42, L.yardY - 0.15 * S, 0.33 * S],
        [0, L.yardY - 0.13 * S, 0.31 * S],
        [L.yardHalfLen * 0.42, L.yardY - 0.15 * S, 0.33 * S],
        [L.yardHalfLen * 0.84, L.yardY - 0.12 * S, 0.30 * S]
    ];
    const furledSail = markNamedPart(makeMesh('yardarm_furled_sail', makeTaperedTube(sailPts, [0.06 * S, 0.115 * S, 0.095 * S, 0.115 * S, 0.06 * S], 18, 10, { profile: 'round' }), matCloth));
    animGroup.add(furledSail);

    for (const [li, lx] of [[-0.95 * S, -0.95 * S], [0, 0], [0.95 * S, 0.95 * S]].entries()) {
        const lashPts = [];
        for (let s = 0; s < 12; s++) {
            const a = (s / 12) * Math.PI * 2;
            lashPts.push([lx, L.yardY - 0.06 * S + Math.sin(a) * 0.15 * S, 0.29 * S + Math.cos(a) * 0.13 * S]);
        }
        const lash = makeMesh(`sail_lashing_${li + 1}`, makeTaperedTube(lashPts, 0.018 * S, 14, 6, { closed: true, profile: 'round' }), matRope);
        animGroup.add(lash);
    }

    // ---- 5. Rope Ratline Shroud Ladder (-X Side) ----
    const shroudBotX = -1.16 * S;
    const shroudTopX = -0.68 * S;
    const shroudTopY = L.nestFloorY - 0.04 * S;
    const shroudBotY = L.plinthH + 0.06 * S;
    for (const [si, szBot, szTop] of [[1, -0.32 * S, -0.22 * S], [2, 0.32 * S, 0.22 * S]]) {
        makeStrutBetween(`shroud_cable_${si}`, [shroudBotX, shroudBotY, szBot], [shroudTopX, shroudTopY, szTop], 0.024 * S, matRope, { parent: animGroup, embed: 0.03 * S });
    }
    const rungCount = Math.max(6, Math.round((shroudTopY - shroudBotY) / (0.44 * S)));
    for (let r = 1; r < rungCount; r++) {
        const t = r / rungCount;
        const rx = shroudBotX + (shroudTopX - shroudBotX) * t;
        const ry = shroudBotY + (shroudTopY - shroudBotY) * t;
        const rHalfZ = (0.32 * S) + (0.22 * S - 0.32 * S) * t;
        makeStrutBetween(`shroud_ratline_${r}`, [rx, ry, -rHalfZ], [rx, ry, rHalfZ], 0.018 * S, matWoodDark, { parent: animGroup, embed: 0.025 * S });
    }

    // ---- 6. Crow's Nest Platform, Support Knees & Barrel-Stave Basket ----
    for (let k = 0; k < 4; k++) {
        const ang = (k * Math.PI * 0.5) + Math.PI * 0.25;
        const cx = Math.cos(ang), cz = Math.sin(ang);
        makeStrutBetween(
            `nest_trestle_knee_${k + 1}`,
            [cx * (evalMastRadius(L.nestFloorY - 0.72 * S) - 0.03 * S), L.nestFloorY - 0.72 * S, cz * (evalMastRadius(L.nestFloorY - 0.72 * S) - 0.03 * S)],
            [cx * (L.rDeck * 0.78), L.nestFloorY - 0.04 * S, cz * (L.rDeck * 0.78)],
            [0.064 * S, 0.052 * S], matWoodDark, { parent: animGroup, embed: 0.04 * S }
        );
    }

    const nestDeckGeo = makeLatheProfile([
        [0, 0], [L.rDeck * 0.84, 0], [L.rDeck, L.deckThick * 0.45],
        [L.rDeck * 1.02, L.deckThick], [0, L.deckThick]
    ], lodSeg(16, 12));
    const nestDeck = markNamedPart(makeMesh('crows_nest_deck', nestDeckGeo, matWoodDark));
    nestDeck.position.set(0, L.nestFloorY - L.deckThick, 0);
    animGroup.add(nestDeck);

    const floorGrate = makeMesh('nest_interior_grate', makeRoundedBox(L.rDeck * 1.32, 0.04 * S, L.rDeck * 1.32, 0.015 * S, 1, 2.4), matWood);
    floorGrate.position.set(0, L.nestFloorY + 0.015 * S, 0);
    floorGrate.rotation.y = Math.PI * 0.25;
    animGroup.add(floorGrate);

    const staveCount = 12;
    const staveW = (2 * Math.PI * L.rBasketTop / staveCount) * 0.90;
    const staveTilt = Math.atan2(L.rBasketTop - L.rBasketBot, L.basketH);
    const staveMidR = (L.rBasketBot + L.rBasketTop) * 0.5;
    const staveGeo = bakeConvexEdgeHighlight(makeRoundedBox(staveW, L.basketH + 0.04 * S, 0.095 * S, 0.022 * S, 2, L.smoothness, 1.14));
    for (let i = 0; i < staveCount; i++) {
        const ang = (i / staveCount) * Math.PI * 2;
        const stave = makeMesh(`basket_stave_${i + 1}`, staveGeo, i % 3 === 0 ? matWoodDark : matWood);
        stave.position.set(Math.sin(ang) * staveMidR, L.nestFloorY + L.basketH * 0.5 - 0.02 * S, Math.cos(ang) * staveMidR);
        stave.rotation.y = ang;
        stave.rotateX(staveTilt + (rand() - 0.5) * 0.025);
        animGroup.add(stave);
    }
    staveGeo.dispose();

    const rivetGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.024 * S, 0.014 * S], [0, 0.022 * S]], 8);
    for (const [hi, frac] of [[1, 0.24], [2, 0.78]]) {
        const hy = L.nestFloorY + L.basketH * frac;
        const hr = L.rBasketBot + (L.rBasketTop - L.rBasketBot) * frac + 0.056 * S;
        const pts = [];
        for (let s = 0; s < 20; s++) {
            const a = (s / 20) * Math.PI * 2;
            pts.push([Math.sin(a) * hr, hy, Math.cos(a) * hr]);
        }
        const hoop = markNamedPart(makeMesh(`basket_iron_hoop_${hi}`, makeTaperedTube(pts, 0.032 * S, 24, 6, { closed: true, profile: 'strap', aspect: 2.1, normalHint: [0, 1, 0] }), matIron));
        animGroup.add(hoop);

        for (let r = 0; r < staveCount; r++) {
            const a = (r / staveCount) * Math.PI * 2;
            const riv = makeMesh(`basket_rivet_${hi}_${r + 1}`, rivetGeo, matBrass);
            riv.position.set(Math.sin(a) * (hr + 0.014 * S), hy, Math.cos(a) * (hr + 0.014 * S));
            riv.rotation.y = a;
            riv.rotateX(Math.PI * 0.5);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const gunwalePts = [];
    for (let s = 0; s < 24; s++) {
        const a = (s / 24) * Math.PI * 2;
        gunwalePts.push([Math.sin(a) * L.rBasketTop, L.rimY + 0.02 * S, Math.cos(a) * L.rBasketTop]);
    }
    const gunwaleRim = markNamedPart(makeMesh('basket_gunwale_rim', makeTaperedTube(gunwalePts, 0.078 * S, 28, 8, { closed: true, profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0] }), matWoodDark));
    animGroup.add(gunwaleRim);

    // ---- 7. Front Maritime Compass Crest Plaque (512px Civilization Motif) ----
    const crestZ = staveMidR + 0.075 * S;
    const crestPlaque = markNamedPart(makeMesh('nest_compass_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.56 * S, 0.08 * S, 0.025 * S, 2, 2.4)), matWoodDark));
    crestPlaque.position.set(0, L.nestFloorY + L.basketH * 0.52, crestZ);
    crestPlaque.rotation.x = -staveTilt;
    animGroup.add(crestPlaque);

    const compassDecalMat = makeCanvasDecal('mat_nest_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.woodDark, primaryColor: pal.brass, accentColor: pal.flag });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.24 });
    mountSurfaceDecal('nest_compass_decal', crestPlaque, compassDecalMat, [0.46 * S, 0.46 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    // ---- 8. Lookout Interior Details & Ship's Bell ----
    const lookoutCrate = makeMesh('nest_lookout_crate', makeRoundedBox(0.42 * S, 0.32 * S, 0.34 * S, 0.025 * S, 2, 2.4), matWood);
    lookoutCrate.position.set(-0.34 * S, L.nestFloorY + 0.17 * S, -0.44 * S);
    lookoutCrate.rotation.y = 0.28;
    animGroup.add(lookoutCrate);

    const bellYoke = makeStrutBetween('ships_bell_yoke', [L.rBasketTop * 0.94, L.rimY, 0.14 * S], [L.rBasketTop * 1.10, L.rimY + 0.32 * S, 0.14 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S });
    const bellGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.092 * S, 0.06 * S], [0.072 * S, 0.15 * S], [0.042 * S, 0.21 * S], [0, 0.23 * S]
    ], lodSeg(12, 8));
    const shipsBell = markNamedPart(makeMesh('nest_ships_bell', bellGeo, matBrass));
    shipsBell.position.set(L.rBasketTop * 1.10, L.rimY + 0.09 * S, 0.14 * S);
    animGroup.add(shipsBell);

    // ---- 9. Structure Knob: Brass Spyglass, Hanging Harbor Lantern & Skinned Pirate Pennant ----
    if (hasSpyglassAndFlag) {
        // Brass Spyglass on Swivel Stanchion (+X / +Z)
        const sgAng = 0.56;
        const sgBaseX = Math.sin(sgAng) * L.rBasketTop;
        const sgBaseZ = Math.cos(sgAng) * L.rBasketTop;
        makeStrutBetween('spyglass_stanchion', [sgBaseX, L.rimY - 0.02 * S, sgBaseZ], [sgBaseX, L.rimY + 0.24 * S, sgBaseZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.025 * S });

        const spyGeo = makeLatheProfile([
            [0, -0.34 * S], [0.036 * S, -0.34 * S], [0.042 * S, -0.10 * S],
            [0.056 * S, -0.09 * S], [0.062 * S, 0.14 * S],
            [0.076 * S, 0.15 * S], [0.082 * S, 0.34 * S], [0, 0.34 * S]
        ], lodSeg(12, 8));
        const spyglass = markNamedPart(makeMesh('nest_brass_spyglass', spyGeo, matBrass));
        spyglass.position.set(sgBaseX, L.rimY + 0.26 * S, sgBaseZ);
        spyglass.rotation.set(Math.PI * 0.46, sgAng, 0);
        animGroup.add(spyglass);

        const lensGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.062 * S, 0.022 * S], [0, 0.028 * S]], 10);
        const spyLens = makeMesh('spyglass_lens', lensGeo, matGlass, false);
        spyLens.position.set(sgBaseX + Math.sin(sgAng) * 0.34 * S, L.rimY + 0.30 * S, sgBaseZ + Math.cos(sgAng) * 0.34 * S);
        spyLens.rotation.set(Math.PI * 0.46, sgAng, 0);
        animGroup.add(spyLens);

        // Hanging Harbor Lantern on Curved Iron Davit (-X / +Z)
        const lanAng = -0.62;
        const lanBaseX = Math.sin(lanAng) * L.rBasketTop;
        const lanBaseZ = Math.cos(lanAng) * L.rBasketTop;
        const lanTipX = Math.sin(lanAng) * (L.rBasketTop + 0.46 * S);
        const lanTipZ = Math.cos(lanAng) * (L.rBasketTop + 0.46 * S);
        const davitPts = [
            [lanBaseX, L.rimY - 0.04 * S, lanBaseZ],
            [lanBaseX, L.rimY + 0.42 * S, lanBaseZ],
            [(lanBaseX + lanTipX) * 0.5, L.rimY + 0.56 * S, (lanBaseZ + lanTipZ) * 0.5],
            [lanTipX, L.rimY + 0.46 * S, lanTipZ]
        ];
        const davit = markNamedPart(makeMesh('lantern_iron_davit', makeTaperedTube(davitPts, 0.024 * S, 16, 6, { profile: 'round' }), matIron));
        animGroup.add(davit);

        const lanCenterY = L.rimY + 0.16 * S;
        makeStrutBetween('lantern_hang_chain', [lanTipX, L.rimY + 0.46 * S, lanTipZ], [lanTipX, lanCenterY + 0.17 * S, lanTipZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanCap = makeMesh('lantern_brass_cap', makeLatheProfile([
            [0, 0], [0.15 * S, 0], [0.11 * S, 0.08 * S], [0.045 * S, 0.14 * S], [0, 0.15 * S]
        ], 10), matBrass);
        lanCap.position.set(lanTipX, lanCenterY + 0.08 * S, lanTipZ);
        const lanBase = makeMesh('lantern_brass_base', makeRoundedBox(0.24 * S, 0.06 * S, 0.24 * S, 0.02 * S, 1, 2.4), matBrass);
        lanBase.position.set(lanTipX, lanCenterY - 0.13 * S, lanTipZ);
        const lanCore = markNamedPart(makeMesh('lantern_flame_core', makeLatheProfile([
            [0, 0], [0.065 * S, 0.02 * S], [0.075 * S, 0.09 * S], [0.042 * S, 0.16 * S], [0, 0.18 * S]
        ], 10), matGlow, false));
        lanCore.position.set(lanTipX, lanCenterY - 0.10 * S, lanTipZ);
        const lanGlass = makeMesh('lantern_glass_housing', makeRoundedBox(0.20 * S, 0.20 * S, 0.20 * S, 0.02 * S, 1, 2.4), matGlass, false);
        lanGlass.position.set(lanTipX, lanCenterY - 0.01 * S, lanTipZ);
        animGroup.add(lanCap, lanBase, lanCore, lanGlass);

        // Skinned Pirate Pennant Flag near Mast Top (flag_1..4_bone)
        const flagY = L.mastTopY - 0.42 * S;
        const rMastFlag = evalMastRadius(flagY);
        const flagGeo = makeSubdividedSheet(1.38 * S, 0.54 * S, 0.018 * S, {
            segX: 12, segY: 5, topWidthRatio: 1.0, bottomWidthRatio: 0.42,
            curveZ: 0.10 * S, pleatAmp: 0.032 * S, pleatCount: 2, centered: false
        });
        flagGeo.rotateZ(-Math.PI * 0.5);
        flagGeo.translate(rMastFlag + 0.01 * S, flagY + 0.27 * S, 0);
        const flagRig = bindAutoSkinByAxis('pirate_pennant_flag', flagGeo, matFlag, {
            boneCount: 4, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: animGroup, shadow: true
        });
        flagRig.mesh.receiveShadow = false;
        markNamedPart(flagRig.mesh);

        for (const [ri, ryOff] of [[1, 0.21 * S], [2, -0.21 * S]]) {
            const ringPts = [];
            const rRing = rMastFlag + 0.022 * S;
            for (let s = 0; s < 12; s++) {
                const a = (s / 12) * Math.PI * 2;
                ringPts.push([Math.cos(a) * rRing, flagY + ryOff, Math.sin(a) * rRing]);
            }
            const ring = makeMesh(`flag_halyard_ring_${ri}`, makeTaperedTube(ringPts, 0.016 * S, 14, 6, { closed: true, profile: 'round' }), matBrass);
            animGroup.add(ring);
        }
    }

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.16 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.finialTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.nestFloorY + 0.04 * S, 0.26 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });

    addCollider({ name: 'col_nest_plinth', type: 'box', parentNode: animGroup, center: [0, (L.plinthH + L.collarH) * 0.5, 0], halfExtents: [L.plinthW * 0.5, (L.plinthH + L.collarH) * 0.5, L.plinthD * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_nest_mast', type: 'capsule', parentNode: animGroup, center: [0, L.deckTopY + L.mastH * 0.5, 0], radius: L.rMastBot * 1.1, height: L.mastH, axis: 'y', layer: 'architecture' });
    addCollider({ name: 'col_nest_basket', type: 'box', parentNode: animGroup, center: [0, L.nestFloorY + L.basketH * 0.45, 0], halfExtents: [L.rBasketTop * 1.04, (L.basketH + L.deckThick) * 0.52, L.rBasketTop * 1.04], layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}