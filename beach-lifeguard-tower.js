// Asset: beach_lifeguard_tower | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi coastal lifeguard tower on splayed timber stilts, front stairs, flared gable roof, 512px signage, rescue surfboard, life-ring buoy & skinned warning flag.

export const meta = {
    id: 'beach_lifeguard_tower',
    name: 'Beach Lifeguard Tower',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['beach', 'lifeguard', 'tower', 'coastal', 'tropical', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'baywatch_red', options: ['baywatch_red', 'lagoon_teal', 'sunset_coral'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stiltHeight: { type: 'number', group: 'proportion', default: 1.9, min: 1.4, max: 2.5, step: 0.25 },
        deckWidth: { type: 'number', group: 'proportion', default: 3.1, min: 2.7, max: 3.6, step: 0.3 },
        hasRescueGearAndFlag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Baywatch Red Tower', values: { colorway: 'baywatch_red', accentColor: '', stiltHeight: 1.9, deckWidth: 3.1, hasRescueGearAndFlag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cove Post', values: { colorway: 'lagoon_teal', accentColor: '', stiltHeight: 1.4, deckWidth: 2.7, hasRescueGearAndFlag: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Surf Watchtower', values: { colorway: 'baywatch_red', accentColor: '', stiltHeight: 2.5, deckWidth: 3.6, hasRescueGearAndFlag: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Harbor Beacon', values: { colorway: 'sunset_coral', accentColor: '#FF9E2C', stiltHeight: 2.15, deckWidth: 3.1, hasRescueGearAndFlag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Open-Deck Station', values: { colorway: 'lagoon_teal', accentColor: '#00E5FF', stiltHeight: 2.15, deckWidth: 3.4, hasRescueGearAndFlag: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tropical_palm_cluster', 'beach_wooden_pier', 'coastal_surf_shack', 'rescue_patrol_boat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeTaperedTube,
        makeSubdividedSheet, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['baywatch_red', 'lagoon_teal', 'sunset_coral'], 'baywatch_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stiltHeight = clamp(options.stiltHeight, 1.4, 2.5, 1.9);
    const deckWidth = clamp(options.deckWidth, 2.7, 3.6, 3.1);
    const hasRescueGearAndFlag = options.hasRescueGearAndFlag !== undefined ? Boolean(options.hasRescueGearAndFlag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stiltHeight, deckWidth, hasRescueGearAndFlag, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        baywatch_red: { cabin: '#F4EFE4', accent: '#D13B3E', wood: '#A97848', woodDark: '#734E2E', roof: '#2E6F8E', sand: '#E4C68B', cloth: '#E0433E', glow: '#FF9E2C' },
        lagoon_teal: { cabin: '#F2F0E6', accent: '#2A9D8F', wood: '#B08050', woodDark: '#785434', roof: '#D96B43', sand: '#E6CB94', cloth: '#F4A261', glow: '#FFBE42' },
        sunset_coral: { cabin: '#F6ECE2', accent: '#E05A47', wood: '#9C6D44', woodDark: '#694629', roof: '#3B5875', sand: '#DFBD82', cloth: '#E8B03C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.baywatch_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (deckWidth + 1.25) * S,
        plinthH: 0.28 * S,
        plinthD: 4.75 * S,
        stiltH: stiltHeight * S,
        deckW: deckWidth * S,
        deckH: 0.16 * S,
        deckD: 3.15 * S,
        deckY: (0.28 + stiltHeight) * S,
        railH: 0.88 * S,
        cabinW: (deckWidth - 0.82) * S,
        cabinH: 2.08 * S,
        cabinD: 2.05 * S,
        cabinZ: -0.32 * S,
        wallTaper: roleProfile.wallTaper || 0.94,
        roofW: (deckWidth - 0.08) * S,
        roofD: 3.05 * S,
        pitchH: 0.92 * S,
        roofThick: 0.14 * S,
        roofSag: 0.07 * S,
        stairW: 0.88 * S,
        stairTopZ: 1.54 * S,
        stairBotZ: 2.18 * S,
        rStilt: 0.105 * S,
        rBuoy: 0.26 * S,
        rMast: 0.032 * S,
        rBeacon: 0.12 * S
    });

    const matSand = makeMat('mat_lg_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.0, microKind: 'stone' });
    const matWood = makeMat('mat_lg_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matWoodDark = makeMat('mat_lg_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matCabin = makeMat('mat_lg_cabin', 'primary_surface', { color: pal.cabin, roughness: 0.68, metalness: 0.02, microKind: 'wood' });
    const matAccent = makeMat('mat_lg_accent', 'secondary_trim', { color: pal.accent, roughness: 0.42, metalness: 0.06 });
    const matRoof = makeMat('mat_lg_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.06, microKind: 'roof_tiles' });
    const matCloth = makeMat('mat_lg_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matMetal = makeMat('mat_lg_metal', 'metal_hardware', { color: '#9BA8B4', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_lg_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlass = makeMat('mat_lg_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide });
    const matFoliage = makeMat('mat_lg_foliage', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_lg_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.baywatch_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lg_cabin) matByName.mat_lg_cabin.color.set(p.cabin);
        if (matByName.mat_lg_accent) matByName.mat_lg_accent.color.set(p.accent);
        if (matByName.mat_lg_wood) matByName.mat_lg_wood.color.set(p.wood);
        if (matByName.mat_lg_wood_dark) matByName.mat_lg_wood_dark.color.set(p.woodDark);
        if (matByName.mat_lg_roof) matByName.mat_lg_roof.color.set(p.roof);
        if (matByName.mat_lg_sand) matByName.mat_lg_sand.color.set(p.sand);
        if (matByName.mat_lg_cloth) matByName.mat_lg_cloth.color.set(p.cloth);
        if (matByName.mat_lg_glow) {
            matByName.mat_lg_glow.color.set(g);
            setDayEmissive(matByName.mat_lg_glow, g, 0.18);
            setNightEmissive(matByName.mat_lg_glow, g, 1.45);
        }
    });

    const plinth = markNamedPart(makeMesh('beach_sand_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.4, 0.94), matSand));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const duneMound = makeMesh('sand_dune_mound', makeSmoothBlob(0.55 * S, { wSeg: 12, hSeg: 8, amp: 0.10, scaleX: 2.1, scaleY: 0.32, scaleZ: 1.85 }), matSand);
    duneMound.position.set(-0.22 * S, L.plinthH - 0.04 * S, -0.35 * S);
    animGroup.add(duneMound);

    const bushGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15 });
    const bushCoords = [
        [L.plinthW * 0.36, L.plinthD * 0.32],
        [-L.plinthW * 0.38, -L.plinthD * 0.30],
        [L.plinthW * 0.34, -L.plinthD * 0.34]
    ];
    for (const [bi, [bx, bz]] of bushCoords.entries()) {
        const bush = makeMesh(`dune_bush_${bi + 1}`, bushGeo, matFoliage);
        bush.position.set(bx, L.plinthH + 0.10 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const stiltTopX = L.deckW * 0.42;
    const stiltTopZ = L.deckD * 0.41;
    const stiltBotX = stiltTopX + 0.24 * S;
    const stiltBotZ = stiltTopZ + 0.22 * S;
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.32 * S, 0.04 * S, 2, 2.5, 0.88));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`stilt_foot_${tag}`, footGeo, matWoodDark);
            foot.position.set(sx * stiltBotX, L.plinthH + 0.07 * S, sz * stiltBotZ);
            animGroup.add(foot);
            makeStrutBetween(
                `stilt_leg_${tag}`,
                [sx * stiltBotX, L.plinthH + 0.12 * S, sz * stiltBotZ],
                [sx * stiltTopX, L.deckY, sz * stiltTopZ],
                [L.rStilt * 1.08, L.rStilt * 0.92],
                matWood,
                { parent: animGroup, embed: 0.06 * S, radialSeg: 8 }
            );
        }
    }
    footGeo.dispose();

    const braceYLow = L.plinthH + L.stiltH * 0.22;
    const braceYHigh = L.plinthH + L.stiltH * 0.84;
    const lerpStilt = (u, bot, top) => bot + (top - bot) * u;
    const xLow = lerpStilt(0.22, stiltBotX, stiltTopX);
    const xHigh = lerpStilt(0.84, stiltBotX, stiltTopX);
    const zLow = lerpStilt(0.22, stiltBotZ, stiltTopZ);
    const zHigh = lerpStilt(0.84, stiltBotZ, stiltTopZ);

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`brace_side_${sTag}_1`, [sx * (xLow - 0.02 * S), braceYLow, zLow], [sx * (xHigh - 0.02 * S), braceYHigh, -zHigh], 0.042 * S, matWoodDark, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween(`brace_side_${sTag}_2`, [sx * (xLow + 0.025 * S), braceYLow, -zLow], [sx * (xHigh + 0.025 * S), braceYHigh, zHigh], 0.042 * S, matWoodDark, { parent: animGroup, embed: 0.04 * S });
    }
    makeStrutBetween('brace_rear_1', [-xLow, braceYLow, -(zLow - 0.02 * S)], [xHigh, braceYHigh, -(zHigh - 0.02 * S)], 0.042 * S, matWoodDark, { parent: animGroup, embed: 0.04 * S });
    makeStrutBetween('brace_rear_2', [xLow, braceYLow, -(zLow + 0.025 * S)], [-xHigh, braceYHigh, -(zHigh + 0.025 * S)], 0.042 * S, matWoodDark, { parent: animGroup, embed: 0.04 * S });

    const girderXGeo = makeRoundedBox(L.deckW - 0.16 * S, 0.14 * S, 0.12 * S, 0.02 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const gx = makeMesh(`deck_girder_x_${sz > 0 ? 'f' : 'b'}`, girderXGeo, matWoodDark);
        gx.position.set(0, L.deckY - 0.10 * S, sz * stiltTopZ);
        animGroup.add(gx);
    }
    girderXGeo.dispose();

    const girderZGeo = makeRoundedBox(0.12 * S, 0.12 * S, L.deckD - 0.24 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const gz = makeMesh(`deck_girder_z_${sx > 0 ? 'l' : 'r'}`, girderZGeo, matWoodDark);
        gz.position.set(sx * stiltTopX, L.deckY - 0.14 * S, 0);
        animGroup.add(gz);
    }
    girderZGeo.dispose();

    const deckMesh = markNamedPart(makeMesh('tower_deck_platform', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, 2.45)), matWood));
    deckMesh.position.set(0, L.deckY + L.deckH * 0.5, 0);
    animGroup.add(deckMesh);

    const deckTopY = L.deckY + L.deckH;
    const plankGeo = makeRoundedBox(L.deckW - 0.14 * S, 0.028 * S, 0.24 * S, 0.008 * S, 1, 2.5);
    for (let pi = 0; pi < 3; pi++) {
        const plank = makeMesh(`porch_plank_${pi + 1}`, plankGeo, matWoodDark);
        plank.position.set(0, deckTopY + 0.008 * S, L.deckD * 0.5 - (0.24 + pi * 0.30) * S);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const railX = L.deckW * 0.5 - 0.09 * S;
    const railZFront = L.deckD * 0.5 - 0.09 * S;
    const railZBack = -(L.deckD * 0.5 - 0.09 * S);
    const stairHalfW = L.stairW * 0.5 + 0.05 * S;

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.railH + 0.06 * S, 0.11 * S, 0.022 * S, 1, 2.5));
    const railPostCoords = [
        [-railX, railZFront, 'fl'], [railX, railZFront, 'fr'],
        [-railX, railZBack, 'bl'], [railX, railZBack, 'br'],
        [-stairHalfW, railZFront, 'sl'], [stairHalfW, railZFront, 'sr'],
        [-railX, 0.0, 'ml'], [railX, 0.0, 'mr']
    ];
    for (const [px, pz, tag] of railPostCoords) {
        const p = makeMesh(`rail_post_${tag}`, postGeo, matCabin);
        p.position.set(px, deckTopY + L.railH * 0.5 - 0.02 * S, pz);
        animGroup.add(p);
    }
    postGeo.dispose();

    const addRailSpan = (prefix, pA, pB, balusterCount) => {
        makeStrutBetween(`${prefix}_top`, [pA[0], deckTopY + L.railH - 0.04 * S, pA[2]], [pB[0], deckTopY + L.railH - 0.04 * S, pB[2]], 0.040 * S, matCabin, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`${prefix}_mid`, [pA[0], deckTopY + L.railH * 0.44, pA[2]], [pB[0], deckTopY + L.railH * 0.44, pB[2]], 0.028 * S, matCabin, { parent: animGroup, embed: 0.02 * S });
        for (let k = 1; k <= balusterCount; k++) {
            const t = k / (balusterCount + 1);
            const bx = pA[0] + (pB[0] - pA[0]) * t;
            const bz = pA[2] + (pB[2] - pA[2]) * t;
            makeStrutBetween(`${prefix}_bal_${k}`, [bx, deckTopY - 0.02 * S, bz], [bx, deckTopY + L.railH - 0.04 * S, bz], 0.020 * S, matCabin, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 });
        }
    };
    addRailSpan('rail_front_l', [stairHalfW, 0, railZFront], [railX, 0, railZFront], 2);
    addRailSpan('rail_front_r', [-railX, 0, railZFront], [-stairHalfW, 0, railZFront], 2);
    addRailSpan('rail_side_l', [railX, 0, railZFront], [railX, 0, railZBack], 5);
    addRailSpan('rail_side_r', [-railX, 0, railZFront], [-railX, 0, railZBack], 5);
    addRailSpan('rail_back', [-railX, 0, railZBack], [railX, 0, railZBack], 4);

    const stairLanding = makeMesh('stair_landing_pad', makeRoundedBox(L.stairW + 0.24 * S, 0.14 * S, 0.44 * S, 0.03 * S, 2, 2.5), matWoodDark);
    stairLanding.position.set(0, L.plinthH + 0.04 * S, L.stairBotZ);
    animGroup.add(stairLanding);

    const stairTopY = deckTopY - 0.06 * S;
    const stairBotY = L.plinthH + 0.10 * S;
    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`stair_stringer_${sTag}`, [sx * (L.stairW * 0.46), stairBotY, L.stairBotZ], [sx * (L.stairW * 0.46), stairTopY, L.stairTopZ], 0.055 * S, matWoodDark, { parent: animGroup, embed: 0.06 * S });
        makeStrutBetween(`stair_handrail_${sTag}`, [sx * stairHalfW, stairBotY + 0.72 * S, L.stairBotZ - 0.04 * S], [sx * stairHalfW, deckTopY + L.railH - 0.04 * S, railZFront], 0.032 * S, matCabin, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`stair_newel_${sTag}`, [sx * stairHalfW, L.plinthH + 0.04 * S, L.stairBotZ - 0.04 * S], [sx * stairHalfW, stairBotY + 0.76 * S, L.stairBotZ - 0.04 * S], 0.042 * S, matCabin, { parent: animGroup, embed: 0.03 * S });
    }

    const stepCount = Math.max(5, Math.round(stiltHeight * 3));
    const stepGeo = makeRoundedBox(L.stairW - 0.06 * S, 0.065 * S, 0.22 * S, 0.015 * S, 1, 2.5);
    for (let si = 0; si < stepCount; si++) {
        const t = (si + 0.5) / stepCount;
        const sy = stairBotY + (stairTopY - stairBotY) * t;
        const sz = L.stairBotZ + (L.stairTopZ - L.stairBotZ) * t;
        const step = makeMesh(`stair_step_${si + 1}`, stepGeo, matWood);
        step.position.set(0, sy, sz);
        animGroup.add(step);
    }
    stepGeo.dispose();

    const cabinBaseY = deckTopY - 0.02 * S;
    const cabinMesh = markNamedPart(makeMesh('lifeguard_cabin', makeRoundedBox(L.cabinW, L.cabinH, L.cabinD, 0.06 * S, 2, 2.45, L.wallTaper), matCabin));
    cabinMesh.position.set(0, cabinBaseY + L.cabinH * 0.5, L.cabinZ);
    animGroup.add(cabinMesh);

    const wainscotH = 0.72 * S;
    const wainscot = makeMesh('cabin_wainscot_band', makeRoundedBox(L.cabinW + 0.06 * S, wainscotH, L.cabinD + 0.06 * S, 0.045 * S, 2, 2.45, 0.98), matAccent);
    wainscot.position.set(0, cabinBaseY + wainscotH * 0.5, L.cabinZ);
    animGroup.add(wainscot);

    const trimCap = makeMesh('cabin_belt_trim', makeRoundedBox(L.cabinW + 0.10 * S, 0.08 * S, L.cabinD + 0.10 * S, 0.02 * S, 1, 2.5), matCabin);
    trimCap.position.set(0, cabinBaseY + wainscotH + 0.02 * S, L.cabinZ);
    animGroup.add(trimCap);

    const winY = cabinBaseY + L.cabinH * 0.64;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - cabinBaseY) / L.cabinH);
    const slopeZ = Math.atan2(L.cabinD * 0.5 * (1 - L.wallTaper), L.cabinH);
    const slopeX = Math.atan2(L.cabinW * 0.5 * (1 - L.wallTaper), L.cabinH);

    const frontWinW = L.cabinW * 0.76;
    const sideWinW = L.cabinD * 0.64;
    const winH = 0.74 * S;

    const mountObsWindow = (tag, w, h, pos, rotY, tiltX, hasAwning) => {
        const frame = makeMesh(`obs_win_frame_${tag}`, makeRecessedPanel(w, h, 0.16 * S, 0.07 * S, 0.09 * S, 0.015 * S), matAccent);
        frame.position.set(pos[0], pos[1], pos[2]);
        frame.rotation.set(0, rotY, 0);
        frame.rotateX(tiltX);
        animGroup.add(frame);

        const glow = makeMesh(`obs_win_glow_${tag}`, makeRoundedBox(w - 0.16 * S, h - 0.16 * S, 0.03 * S, 0.008 * S, 1, 2.5), matGlow, false);
        glow.position.set(pos[0] + Math.sin(rotY) * 0.015 * S, pos[1], pos[2] + Math.cos(rotY) * 0.015 * S);
        glow.rotation.set(0, rotY, 0);
        glow.rotateX(tiltX);
        animGroup.add(glow);

        const glass = makeMesh(`obs_win_glass_${tag}`, makeRoundedBox(w - 0.14 * S, h - 0.14 * S, 0.024 * S, 0.006 * S, 1, 2.5), matGlass, false);
        glass.position.set(pos[0] + Math.sin(rotY) * 0.052 * S, pos[1], pos[2] + Math.cos(rotY) * 0.052 * S);
        glass.rotation.set(0, rotY, 0);
        glass.rotateX(tiltX);
        animGroup.add(glass);

        const sill = makeMesh(`obs_win_sill_${tag}`, makeRoundedBox(w + 0.12 * S, 0.075 * S, 0.22 * S, 0.018 * S, 1, 2.5), matCabin);
        sill.position.set(pos[0] + Math.sin(rotY) * 0.05 * S, pos[1] - h * 0.5 - 0.02 * S, pos[2] + Math.cos(rotY) * 0.05 * S);
        sill.rotation.y = rotY;
        animGroup.add(sill);

        if (hasAwning) {
            const awnDepth = 0.44 * S;
            const awn = makeMesh(`obs_awning_${tag}`, makeRoundedBox(w + 0.08 * S, 0.07 * S, awnDepth, 0.018 * S, 1, 2.5), matAccent);
            awn.position.set(pos[0] + Math.sin(rotY) * (awnDepth * 0.48), pos[1] + h * 0.5 + 0.04 * S, pos[2] + Math.cos(rotY) * (awnDepth * 0.48));
            awn.rotation.set(0, rotY, 0);
            awn.rotateX(0.42);
            animGroup.add(awn);
        }
    };

    const frontWallZ = L.cabinZ + L.cabinD * 0.5 * taperAtWin + 0.03 * S;
    const backWallZ = L.cabinZ - L.cabinD * 0.5 * taperAtWin - 0.03 * S;
    const sideWallX = L.cabinW * 0.5 * taperAtWin + 0.03 * S;

    mountObsWindow('front', frontWinW, winH, [0, winY, frontWallZ], 0, -slopeZ, true);
    mountObsWindow('left', sideWinW, winH, [sideWallX, winY, L.cabinZ], Math.PI * 0.5, -slopeX, true);
    mountObsWindow('right', sideWinW, winH, [-sideWallX, winY, L.cabinZ], -Math.PI * 0.5, -slopeX, true);
    mountObsWindow('back', frontWinW * 0.72, winH * 0.78, [0, winY + 0.04 * S, backWallZ], Math.PI, -slopeZ, false);

    const utilityBox = makeMesh('rear_first_aid_locker', makeRecessedPanel(0.68 * S, 0.58 * S, 0.18 * S, 0.06 * S, 0.06 * S, 0.018 * S), matCabin);
    utilityBox.position.set(0, cabinBaseY + 0.42 * S, L.cabinZ - L.cabinD * 0.5 - 0.04 * S);
    utilityBox.rotation.y = Math.PI;
    animGroup.add(utilityBox);

    const roofBaseY = cabinBaseY + L.cabinH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('tower_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, L.cabinZ + 0.18 * S);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('tower_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.16 * S, 0.18 * S, 0.035 * S, 2, 2.5)), matCabin);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.04 * S, L.cabinZ + 0.18 * S);
    animGroup.add(ridgeBeam);

    const gHalfD = L.cabinD * 0.46;
    const gablePts = [[-gHalfD, -0.03 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.cabinW * 0.46, gz - 0.18 * S, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.03 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.015 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`tower_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matCabin);
        g.position.set(sgn * (L.cabinW * 0.44), roofBaseY, L.cabinZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const cupolaBaseY = roofBaseY + L.pitchH + 0.06 * S;
    const cupolaBase = makeMesh('roof_cupola_base', makeRoundedBox(0.54 * S, 0.28 * S, 0.54 * S, 0.04 * S, 2, 2.5, 0.92), matCabin);
    cupolaBase.position.set(0, cupolaBaseY + 0.12 * S, L.cabinZ + 0.18 * S);
    animGroup.add(cupolaBase);

    const beaconLens = markNamedPart(makeMesh('roof_beacon_lens', makeLatheProfile([
        [0, 0], [L.rBeacon, 0], [L.rBeacon * 1.06, 0.12 * S], [L.rBeacon * 0.72, 0.22 * S], [0, 0.25 * S]
    ], 14), matGlow, false));
    beaconLens.position.set(0, cupolaBaseY + 0.24 * S, L.cabinZ + 0.18 * S);
    animGroup.add(beaconLens);

    const cupolaCap = makeMesh('roof_cupola_cap', makeLatheProfile([
        [0, 0], [0.36 * S, 0], [0.22 * S, 0.16 * S], [0.05 * S, 0.24 * S], [0, 0.26 * S]
    ], 8), matAccent);
    cupolaCap.position.set(0, cupolaBaseY + 0.44 * S, L.cabinZ + 0.18 * S);
    animGroup.add(cupolaCap);

    const signBoard = markNamedPart(makeMesh('lifeguard_sign_board', makeRoundedBox(1.56 * S, 0.34 * S, 0.09 * S, 0.02 * S, 2, 2.5), matCabin));
    signBoard.position.set(0, L.deckY + L.deckH * 0.5, L.deckD * 0.5 + 0.04 * S);
    animGroup.add(signBoard);

    const signDecalMat = makeCanvasDecal('mat_lifeguard_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF9EE';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(36, h * 0.5 - 32, 64, 64);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.fillRect(60, h * 0.5 - 22, 16, 44);
        ctx2d.fillRect(46, h * 0.5 - 8, 44, 16);
        ctx2d.fillStyle = '#1E2D3B';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LIFEGUARD 07', w * 0.58, h * 0.52, w * 0.72);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.04 });
    mountSurfaceDecal('lifeguard_sign_face', signBoard, signDecalMat, [1.46 * S, 0.28 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    const crestPlaque = makeMesh('maritime_crest_plaque', makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.05 * S], [0.19 * S, 0.065 * S], [0, 0.065 * S]
    ], 16), matBrass);
    crestPlaque.rotation.x = Math.PI * 0.5;
    crestPlaque.position.set(0, roofBaseY + 0.36 * S, L.cabinZ + L.roofD * 0.5 - 0.14 * S);
    animGroup.add(crestPlaque);

    const compassMat = makeCanvasDecal('mat_maritime_compass', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: '#1E3A52', primaryColor: '#F4EFE4', accentColor: pal.accent });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16, clipCircle: true });
    mountSurfaceDecal('maritime_compass_decal', crestPlaque, compassMat, [0.34 * S, 0.34 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup });

    if (hasRescueGearAndFlag) {
        const surfPts = [
            [0, -0.95 * S], [0.16 * S, -0.82 * S], [0.24 * S, -0.35 * S],
            [0.25 * S, 0.25 * S], [0.18 * S, 0.72 * S], [0, 0.98 * S],
            [-0.18 * S, 0.72 * S], [-0.25 * S, 0.25 * S], [-0.24 * S, -0.35 * S], [-0.16 * S, -0.82 * S]
        ];
        const surfboard = markNamedPart(makeMesh('rescue_surfboard', makeBeveledExtrude(surfPts, 0.07 * S, 0.022 * S, { cornerRadius: 0.04 * S }), matAccent));
        surfboard.position.set(-(railX + 0.10 * S), deckTopY + 0.74 * S, 0.52 * S);
        surfboard.rotation.set(0, Math.PI * 0.5, 0.14);
        animGroup.add(surfboard);

        const surfStripe = makeMesh('rescue_surfboard_stripe', makeRoundedBox(0.08 * S, 1.56 * S, 0.082 * S, 0.012 * S, 1, 2.5), matCabin);
        surfStripe.position.set(-(railX + 0.10 * S), deckTopY + 0.74 * S, 0.52 * S);
        surfStripe.rotation.set(0, Math.PI * 0.5, 0.14);
        animGroup.add(surfStripe);

        makeStrutBetween('surf_rack_top', [-railX, deckTopY + 0.76 * S, 0.52 * S], [-(railX + 0.14 * S), deckTopY + 0.76 * S, 0.52 * S], 0.025 * S, matMetal, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('surf_rack_bot', [-railX, deckTopY + 0.18 * S, 0.52 * S], [-(railX + 0.14 * S), deckTopY + 0.18 * S, 0.52 * S], 0.025 * S, matMetal, { parent: animGroup, embed: 0.02 * S });

        const buoyPts = [];
        for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            buoyPts.push([Math.cos(a) * L.rBuoy, Math.sin(a) * L.rBuoy, 0]);
        }
        const buoyX = (stairHalfW + railX) * 0.5;
        const buoyY = deckTopY + L.railH * 0.52;
        const buoyZ = railZFront + 0.11 * S;
        const lifeRing = markNamedPart(makeMesh('rescue_life_ring', makeTaperedTube(buoyPts, 0.068 * S, 24, 10, { closed: true }), matAccent));
        lifeRing.position.set(buoyX, buoyY, buoyZ);
        animGroup.add(lifeRing);

        const bandGeo = makeRoundedBox(0.08 * S, 0.155 * S, 0.155 * S, 0.02 * S, 1, 2.5);
        for (let bi = 0; bi < 4; bi++) {
            const ba = bi * Math.PI * 0.5;
            const band = makeMesh(`life_ring_band_${bi + 1}`, bandGeo, matCabin);
            band.position.set(buoyX + Math.cos(ba) * L.rBuoy, buoyY + Math.sin(ba) * L.rBuoy, buoyZ);
            band.rotation.z = ba + Math.PI * 0.5;
            animGroup.add(band);
        }
        bandGeo.dispose();
        makeStrutBetween('life_ring_hook', [buoyX, buoyY + L.rBuoy * 0.72, railZFront], [buoyX, buoyY + L.rBuoy * 0.72, buoyZ + 0.02 * S], 0.022 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const mastX = railX;
        const mastZ = railZFront;
        const mastTopY = roofBaseY + L.pitchH + 1.15 * S;
        makeStrutBetween('flagpole_mast', [mastX, deckTopY + L.railH * 0.5, mastZ], [mastX, mastTopY, mastZ], L.rMast, matMetal, { parent: animGroup, embed: 0.04 * S });
        const finial = makeMesh('flagpole_finial', makeSmoothBlob(0.065 * S, { wSeg: 10, hSeg: 8, amp: 0.0 }), matBrass);
        finial.position.set(mastX, mastTopY + 0.04 * S, mastZ);
        animGroup.add(finial);

        const flagGeo = makeSubdividedSheet(0.78 * S, 0.44 * S, 0.016 * S, { segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.08 * S, pleatAmp: 0.028 * S, pleatCount: 2, centered: false });
        const flagRig = bindAutoSkinByAxis('warning_flag', flagGeo, matCloth, { boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: animGroup });
        flagRig.group.position.set(mastX + 0.02 * S, mastTopY - 0.06 * S, mastZ);
        flagRig.mesh.receiveShadow = false;

        const lampX = -railX;
        const lampY = deckTopY + L.railH + 0.14 * S;
        makeStrutBetween('searchlight_stem', [lampX, deckTopY + L.railH - 0.04 * S, railZFront], [lampX, lampY, railZFront], 0.028 * S, matMetal, { parent: animGroup, embed: 0.02 * S });
        const lampHousing = makeMesh('deck_searchlight', makeLatheProfile([
            [0, 0], [0.07 * S, 0], [0.11 * S, 0.14 * S], [0.12 * S, 0.22 * S], [0, 0.22 * S]
        ], 12), matMetal);
        lampHousing.rotation.x = Math.PI * 0.5;
        lampHousing.position.set(lampX, lampY, railZFront - 0.06 * S);
        animGroup.add(lampHousing);
        const lampLens = makeMesh('deck_searchlight_lens', makeRoundedBox(0.16 * S, 0.16 * S, 0.03 * S, 0.04 * S, 1, 2.5), matGlow, false);
        lampLens.position.set(lampX, lampY, railZFront + 0.16 * S);
        animGroup.add(lampLens);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH + 0.12 * S, L.stairBotZ + 0.28 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, cupolaBaseY + 0.70 * S, L.cabinZ + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, deckTopY + 0.10 * S, L.deckD * 0.5 - 0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(animGroup, { name: 'col_tower_overall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_tower_cabin',
        type: 'box',
        parentNode: animGroup,
        center: [0, cabinBaseY + L.cabinH * 0.5, L.cabinZ],
        halfExtents: [L.cabinW * 0.5, L.cabinH * 0.5, L.cabinD * 0.5],
        layer: 'architecture'
    });
    const roofSlopeRad = Math.atan2(L.pitchH, L.roofD * 0.5);
    addCollider({
        name: 'col_roof_front_slope',
        type: 'box',
        parentNode: animGroup,
        center: [0, roofBaseY + L.pitchH * 0.5, L.cabinZ + 0.18 * S + L.roofD * 0.25],
        rot: [roofSlopeRad, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.7, L.roofD * 0.27],
        layer: 'architecture'
    });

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