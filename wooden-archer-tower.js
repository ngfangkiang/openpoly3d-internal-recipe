// Asset: wooden_archer_tower | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'wooden_archer_tower',
    name: 'Wooden Archer Tower',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'tower_defense', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['tower', 'archer', 'wooden', 'watchtower', 'medieval', 'defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_crimson', options: ['oak_crimson', 'pine_royal', 'cedar_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.6, min: 3.8, max: 5.6, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'pitched_canopy', options: ['pitched_canopy', 'open_battlement'] },
        hasBannerAndProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oak Watchtower',
            values: { colorway: 'oak_crimson', accentColor: '', towerHeight: 4.6, roofStyle: 'pitched_canopy', hasBannerAndProps: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Outpost',
            values: { colorway: 'oak_crimson', accentColor: '', towerHeight: 3.8, roofStyle: 'open_battlement', hasBannerAndProps: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Royal Citadel Tower',
            values: { colorway: 'pine_royal', accentColor: '', towerHeight: 5.6, roofStyle: 'pitched_canopy', hasBannerAndProps: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Watch',
            values: { colorway: 'cedar_emerald', accentColor: '#FF9E2C', towerHeight: 4.9, roofStyle: 'pitched_canopy', hasBannerAndProps: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Battlement',
            values: { colorway: 'pine_royal', accentColor: '#FF9E2C', towerHeight: 4.6, roofStyle: 'open_battlement', hasBannerAndProps: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['wooden_palisade_wall', 'medieval_ballista_turret', 'stone_gatehouse_tower', 'archer_supply_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_crimson', 'pine_royal', 'cedar_emerald'], 'oak_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.8, 5.6, 4.6);
    const roofStyle = pick(options.roofStyle, ['pitched_canopy', 'open_battlement'], 'pitched_canopy');
    const hasBannerAndProps = options.hasBannerAndProps !== undefined ? Boolean(options.hasBannerAndProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, roofStyle, hasBannerAndProps, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_crimson: { woodMain: '#9C6B3F', woodDark: '#6A4322', stone: '#767E8A', roof: '#8E343E', banner: '#C93B4B', glow: '#FF9E2C' },
        pine_royal: { woodMain: '#A87C4F', woodDark: '#5E3D22', stone: '#707987', roof: '#2E5485', banner: '#2F6FD6', glow: '#FFB84D' },
        cedar_emerald: { woodMain: '#965E38', woodDark: '#57361D', stone: '#6C7572', roof: '#2E6648', banner: '#3B8C5A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const deckY = plinthH + (towerHeight - 1.65) * S;
    const midY = plinthH + (deckY - plinthH) * 0.48;
    const deckW = 2.68 * S;
    const deckThick = 0.22 * S;
    const parapetH = 0.96 * S;
    const canopyPostH = 1.48 * S;
    const roofBaseY = deckY + deckThick + canopyPostH - 0.08 * S;

    const L = strictLayout({
        S,
        plinthW: 3.45 * S,
        plinthH,
        plinthD: 3.45 * S,
        botHalf: 1.08 * S,
        topHalf: 0.92 * S,
        midY,
        deckY,
        deckW,
        deckThick,
        deckTopY: deckY + deckThick,
        parapetH,
        parapetThick: 0.16 * S,
        canopyPostH,
        roofBaseY,
        roofW: 3.38 * S,
        roofD: 3.38 * S,
        pitchH: 1.28 * S,
        roofThick: 0.14 * S,
        roofSag: Math.min(0.10, roleProfile.roofSag || 0.08) * S,
        rPost: 0.115 * S,
        rBrace: 0.062 * S,
        rShield: 0.34 * S
    });

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matWoodMain = makeMat('mat_tower_wood_main', 'wood_natural', { color: pal.woodMain, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_tower_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle' });
    const matRoof = makeMat('mat_tower_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matBanner = makeMat('mat_tower_banner', 'cloth_accent', { color: pal.banner, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGrass = makeMat('mat_tower_grass', 'primary_surface', { color: '#56A846', roughness: 0.86, metalness: 0.02 });
    const matLanternGlow = makeMat('mat_tower_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_wood_main) matByName.mat_tower_wood_main.color.set(p.woodMain);
        if (matByName.mat_tower_wood_dark) matByName.mat_tower_wood_dark.color.set(p.woodDark);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_roof) matByName.mat_tower_roof.color.set(p.roof);
        if (matByName.mat_tower_banner) matByName.mat_tower_banner.color.set(p.banner);
        if (matByName.mat_tower_lantern_glow) {
            matByName.mat_tower_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_tower_lantern_glow, g, 1.55);
        }
    });

    // 1. Ground Plinth & Corner Footing Piers
    const plinth = markNamedPart(makeMesh('tower_stone_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCap = makeMesh('tower_plinth_rim', makeRoundedBox(L.plinthW - 0.28 * S, 0.08 * S, L.plinthD - 0.28 * S, 0.03 * S, 2, 2.5), matWoodDark);
    plinthCap.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(plinthCap);

    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.46 * S, 0.05 * S, 2, 2.5, 0.88));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`tower_footing_${tag}`, footingGeo, matStone);
            foot.position.set(sx * L.botHalf, L.plinthH + 0.14 * S, sz * L.botHalf);
            animGroup.add(foot);

            // Tapered main support leg from corner footing up to upper deck
            makeStrutBetween(
                `tower_leg_${tag}`,
                [sx * L.botHalf, L.plinthH + 0.24 * S, sz * L.botHalf],
                [sx * L.topHalf, L.deckY + 0.05 * S, sz * L.topHalf],
                [L.rPost * 1.08, L.rPost * 0.96],
                matWoodMain,
                { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
            );
        }
    }
    footingGeo.dispose();

    // 2. Mid-Tier Staging Deck, Horizontal Tie Beams & Diagonal X-Bracing
    const midFrac = (L.midY - L.plinthH) / (L.deckY - L.plinthH);
    const midHalf = L.botHalf + (L.topHalf - L.botHalf) * midFrac;

    const midDeck = markNamedPart(makeMesh('tower_mid_deck', makeRoundedBox(midHalf * 2.12, 0.14 * S, midHalf * 2.12, 0.03 * S, 2, 2.5), matWoodDark));
    midDeck.position.set(0, L.midY, 0);
    animGroup.add(midDeck);

    const tieBeamYLevels = [
        { y: L.plinthH + 0.34 * S, half: L.botHalf - 0.01 * S, tag: 'low' },
        { y: L.midY - 0.06 * S, half: midHalf, tag: 'mid' },
        { y: L.deckY - 0.08 * S, half: L.topHalf, tag: 'top' }
    ];
    for (const lvl of tieBeamYLevels) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(`tie_x_${lvl.tag}_${sz > 0 ? 'f' : 'b'}`, [-lvl.half, lvl.y, sz * lvl.half], [lvl.half, lvl.y, sz * lvl.half], 0.075 * S, matWoodDark, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
        }
        for (const sx of [-1, 1]) {
            makeStrutBetween(`tie_z_${lvl.tag}_${sx > 0 ? 'l' : 'r'}`, [sx * lvl.half, lvl.y, -lvl.half], [sx * lvl.half, lvl.y, lvl.half], 0.075 * S, matWoodDark, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
        }
    }

    // Diagonal X-bracing on left, right, back, and upper-front bays (offset along face normal to eliminate coplanar crossing)
    const braceTiers = [
        { y0: L.plinthH + 0.34 * S, h0: L.botHalf, y1: L.midY - 0.06 * S, h1: midHalf, tag: 'lower' },
        { y0: L.midY + 0.04 * S, h0: midHalf, y1: L.deckY - 0.08 * S, h1: L.topHalf, tag: 'upper' }
    ];
    for (const tier of braceTiers) {
        const faces = [
            { name: 'back', axis: 'z', sgn: -1 },
            { name: 'left', axis: 'x', sgn: 1 },
            { name: 'right', axis: 'x', sgn: -1 }
        ];
        if (tier.tag === 'upper') faces.push({ name: 'front', axis: 'z', sgn: 1 });

        for (const f of faces) {
            const offA = 0.026 * S;
            const offB = -0.026 * S;
            if (f.axis === 'z') {
                makeStrutBetween(`xbrace_${tier.tag}_${f.name}_a`, [-tier.h0, tier.y0, f.sgn * (tier.h0 + offA)], [tier.h1, tier.y1, f.sgn * (tier.h1 + offA)], L.rBrace, matWoodMain, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
                makeStrutBetween(`xbrace_${tier.tag}_${f.name}_b`, [tier.h0, tier.y0, f.sgn * (tier.h0 + offB)], [-tier.h1, tier.y1, f.sgn * (tier.h1 + offB)], L.rBrace, matWoodMain, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
            } else {
                makeStrutBetween(`xbrace_${tier.tag}_${f.name}_a`, [f.sgn * (tier.h0 + offA), tier.y0, -tier.h0], [f.sgn * (tier.h1 + offA), tier.y1, tier.h1], L.rBrace, matWoodMain, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
                makeStrutBetween(`xbrace_${tier.tag}_${f.name}_b`, [f.sgn * (tier.h0 + offB), tier.y0, tier.h0], [f.sgn * (tier.h1 + offB), tier.y1, -tier.h1], L.rBrace, matWoodMain, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
            }
        }
    }

    // 3. Climbing Wooden Ladder (Front +Z, Clamped Strictly Inside Plinth)
    const ladX = 0.34 * S;
    const ladHalfW = 0.24 * S;
    const ladBotZ = L.plinthD * 0.5 - 0.26 * S;
    const ladTopZ = L.topHalf + 0.14 * S;
    const ladBotY = L.plinthH + 0.02 * S;
    const ladTopY = L.deckTopY + 0.12 * S;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `ladder_rail_${sgn > 0 ? 'l' : 'r'}`,
            [ladX + sgn * ladHalfW, ladBotY, ladBotZ],
            [ladX + sgn * ladHalfW, ladTopY, ladTopZ],
            0.042 * S,
            matWoodDark,
            { parent: animGroup, embed: 0.03 * S, radialSeg: 8 }
        );
    }
    const rungCount = Math.max(6, Math.round((ladTopY - ladBotY) / (0.36 * S)));
    for (let i = 1; i < rungCount; i++) {
        const t = i / rungCount;
        const ry = ladBotY + (ladTopY - ladBotY) * t;
        const rz = ladBotZ + (ladTopZ - ladBotZ) * t;
        makeStrutBetween(`ladder_rung_${i}`, [ladX - ladHalfW, ry, rz], [ladX + ladHalfW, ry, rz], 0.026 * S, matWoodMain, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 });
    }

    // 4. Upper Corbeled Fighting Platform & Iron Brackets
    const deckSlab = markNamedPart(makeMesh('tower_archer_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.deckW, 0.04 * S, 2, 2.45)), matWoodMain));
    deckSlab.position.set(0, L.deckY + L.deckThick * 0.5, 0);
    animGroup.add(deckSlab);

    const deckTrim = makeMesh('tower_deck_band', makeRoundedBox(L.deckW + 0.08 * S, 0.10 * S, L.deckW + 0.08 * S, 0.025 * S, 2, 2.5), matWoodDark);
    deckTrim.position.set(0, L.deckY + 0.06 * S, 0);
    animGroup.add(deckTrim);

    const ironBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.18 * S, 0.02 * S, 1, 2.6));
    const deckCorner = L.deckW * 0.5 - 0.10 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            makeStrutBetween(`corbel_x_${tag}`, [sx * L.topHalf, L.deckY - 0.54 * S, sz * L.topHalf], [sx * (deckCorner - 0.04 * S), L.deckY + 0.02 * S, sz * L.topHalf], 0.062 * S, matWoodDark, { parent: animGroup, embed: 0.025 * S, radialSeg: 8 });
            makeStrutBetween(`corbel_z_${tag}`, [sx * L.topHalf, L.deckY - 0.54 * S, sz * L.topHalf], [sx * L.topHalf, L.deckY + 0.02 * S, sz * (deckCorner - 0.04 * S)], 0.062 * S, matWoodDark, { parent: animGroup, embed: 0.025 * S, radialSeg: 8 });
            const brk = makeMesh(`deck_iron_corner_${tag}`, ironBracketGeo, matIron);
            brk.position.set(sx * (L.deckW * 0.5 + 0.01 * S), L.deckY + 0.07 * S, sz * (L.deckW * 0.5 + 0.01 * S));
            animGroup.add(brk);
        }
    }
    ironBracketGeo.dispose();

    // 5. Timber Parapet Walls (4 Sides) + Recessed Arrow Slits + Heraldic Shield Plaque
    const parapetSpan = L.deckW - 0.36 * S;
    const parapetOffset = L.deckW * 0.5 - L.parapetThick * 0.5 - 0.03 * S;
    const parapetCenterY = L.deckTopY + L.parapetH * 0.5 - 0.02 * S;
    const parapetGeo = makeRoundedBox(parapetSpan, L.parapetH, L.parapetThick, 0.03 * S, 2, 2.5);
    const topRailGeo = makeRoundedBox(parapetSpan + 0.08 * S, 0.10 * S, L.parapetThick + 0.08 * S, 0.025 * S, 2, 2.5);

    const parapetFaces = [
        { name: 'front', x: 0, z: parapetOffset, ry: 0 },
        { name: 'back', x: 0, z: -parapetOffset, ry: Math.PI },
        { name: 'left', x: parapetOffset, z: 0, ry: Math.PI * 0.5 },
        { name: 'right', x: -parapetOffset, z: 0, ry: -Math.PI * 0.5 }
    ];
    for (const pf of parapetFaces) {
        const wall = makeMesh(`parapet_wall_${pf.name}`, parapetGeo, matWoodMain);
        wall.position.set(pf.x, parapetCenterY, pf.z);
        wall.rotation.y = pf.ry;
        const rail = makeMesh(`parapet_rail_${pf.name}`, topRailGeo, matWoodDark);
        rail.position.set(pf.x, L.deckTopY + L.parapetH + 0.02 * S, pf.z);
        rail.rotation.y = pf.ry;
        animGroup.add(wall, rail);
    }
    parapetGeo.dispose();
    topRailGeo.dispose();

    // Recessed archer mantlet shutter panels on Front, Back, Left, Right parapets (proud of outer wall)
    const slitGeo = makeRecessedPanel(0.56 * S, 0.44 * S, 0.10 * S, 0.06 * S, 0.06 * S, 0.014 * S);
    const slitOut = parapetOffset + L.parapetThick * 0.5 + 0.03 * S;
    for (const [tag, x, z, ry] of [
        ['back', 0, -slitOut, Math.PI],
        ['left', slitOut, 0, Math.PI * 0.5],
        ['right', -slitOut, 0, -Math.PI * 0.5]
    ]) {
        const slit = makeMesh(`parapet_slit_${tag}`, slitGeo, matWoodDark);
        slit.position.set(x, parapetCenterY + 0.06 * S, z);
        slit.rotation.y = ry;
        animGroup.add(slit);
    }
    slitGeo.dispose();

    // Front Heraldic Buckler Shield + 512px Medieval Heraldry Decal
    const shieldProfile = [
        [0, -0.05 * S], [L.rShield * 0.92, -0.05 * S], [L.rShield, 0],
        [L.rShield * 0.96, 0.04 * S], [L.rShield * 0.86, 0.055 * S], [0, 0.055 * S]
    ];
    const shieldGeo = makeLatheProfile(shieldProfile, 24);
    shieldGeo.rotateX(Math.PI * 0.5);
    const frontShield = markNamedPart(makeMesh('tower_heraldry_shield', shieldGeo, matWoodDark));
    frontShield.position.set(0, parapetCenterY + 0.04 * S, slitOut + 0.03 * S);
    animGroup.add(frontShield);

    const shieldRim = makeMesh('tower_shield_boss', makeRoundedBox(0.12 * S, 0.12 * S, 0.08 * S, 0.04 * S, 2, 2.2), matBrass);
    shieldRim.position.set(0, parapetCenterY + 0.04 * S, slitOut + 0.075 * S);
    animGroup.add(shieldRim);

    const heraldryMat = makeCanvasDecal('mat_tower_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.banner, primaryColor: '#E6B84C', accentColor: pal.woodDark });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.16, clipCircle: true });
    mountSurfaceDecal('tower_front_crest', frontShield, heraldryMat, [L.rShield * 1.56, L.rShield * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 6. Roof Style Branch: Flared Timber Canopy vs Open Battlement Merlons + Brazier
    const postCoord = L.deckW * 0.5 - 0.14 * S;
    let roofMountY = L.deckTopY + L.parapetH + 0.35 * S;

    if (roofStyle === 'pitched_canopy') {
        const canopyPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.canopyPostH + 0.08 * S, 0.20 * S, 0.03 * S, 1, 2.6));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const cp = makeMesh(`canopy_post_${tag}`, canopyPostGeo, matWoodDark);
                cp.position.set(sx * postCoord, L.deckTopY + L.canopyPostH * 0.5 - 0.02 * S, sz * postCoord);
                animGroup.add(cp);
            }
        }
        canopyPostGeo.dispose();

        const roofMesh = markNamedPart(makeMesh('tower_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, L.roofBaseY, 0);
        animGroup.add(roofMesh);

        const gHalfD = postCoord;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(postCoord, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const g = makeMesh(`tower_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWoodMain);
            g.position.set(sgn * (postCoord - 0.02 * S), L.roofBaseY, 0);
            animGroup.add(g);
        }
        gableGeo.dispose();

        const ridgeBeam = makeMesh('tower_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.18 * S, 0.20 * S, 0.035 * S, 2, 2.5)), matWoodDark);
        ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.05 * S, 0);
        animGroup.add(ridgeBeam);

        const finialGeo = makeLatheProfile([[0, 0], [0.06 * S, 0], [0.08 * S, 0.08 * S], [0.04 * S, 0.20 * S], [0.015 * S, 0.34 * S], [0, 0.36 * S]], 12);
        for (const sgn of [-1, 1]) {
            const fin = makeMesh(`roof_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            fin.position.set(sgn * (L.roofW * 0.5 + 0.02 * S), L.roofBaseY + L.pitchH + 0.10 * S, 0);
            animGroup.add(fin);
        }
        finialGeo.dispose();

        roofMountY = L.roofBaseY + L.pitchH + 0.18 * S;
    } else {
        // Open Battlement: corner newels + chunky crenellated merlons + corner signal brazier
        const newelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.parapetH + 0.28 * S, 0.24 * S, 0.035 * S, 2, 2.5));
        const newelCapGeo = makeRoundedBox(0.30 * S, 0.09 * S, 0.30 * S, 0.025 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const nw = makeMesh(`battlement_newel_${tag}`, newelGeo, matWoodDark);
                nw.position.set(sx * postCoord, L.deckTopY + (L.parapetH + 0.28 * S) * 0.5 - 0.02 * S, sz * postCoord);
                const cap = makeMesh(`battlement_cap_${tag}`, newelCapGeo, matIron);
                cap.position.set(sx * postCoord, L.deckTopY + L.parapetH + 0.28 * S, sz * postCoord);
                animGroup.add(nw, cap);
            }
        }
        newelGeo.dispose();
        newelCapGeo.dispose();

        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.36 * S, L.parapetThick + 0.04 * S, 0.03 * S, 2, 2.5));
        const merlonY = L.deckTopY + L.parapetH + 0.22 * S;
        for (const pf of parapetFaces) {
            for (const sideOff of [-0.52 * S, 0.52 * S]) {
                const m = makeMesh(`merlon_${pf.name}_${sideOff > 0 ? 'a' : 'b'}`, merlonGeo, matWoodMain);
                const dx = Math.cos(pf.ry) * sideOff;
                const dz = -Math.sin(pf.ry) * sideOff;
                m.position.set(pf.x + dx, merlonY, pf.z + dz);
                m.rotation.y = pf.ry;
                animGroup.add(m);
            }
        }
        merlonGeo.dispose();

        // Corner watch-brazier seated strictly inside deck bounds
        const bzX = -0.68 * S, bzZ = -0.68 * S;
        const brazierBowl = markNamedPart(makeMesh('tower_signal_brazier', makeLatheProfile([[0, 0], [0.16 * S, 0.02 * S], [0.26 * S, 0.18 * S], [0.28 * S, 0.24 * S], [0.22 * S, 0.24 * S], [0.18 * S, 0.14 * S], [0, 0.14 * S]], 14), matIron));
        brazierBowl.position.set(bzX, L.deckTopY + 0.42 * S, bzZ);
        animGroup.add(brazierBowl);
        for (let k = 0; k < 3; k++) {
            const ang = (k / 3) * Math.PI * 2;
            makeStrutBetween(`brazier_leg_${k}`, [bzX + Math.cos(ang) * 0.22 * S, L.deckTopY - 0.02 * S, bzZ + Math.sin(ang) * 0.22 * S], [bzX + Math.cos(ang) * 0.14 * S, L.deckTopY + 0.48 * S, bzZ + Math.sin(ang) * 0.14 * S], 0.026 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        }
        const emberCore = makeMesh('brazier_ember_core', makeSmoothBlob(0.15 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.1, scaleY: 0.72, scaleZ: 1.1 }), matLanternGlow, false);
        emberCore.position.set(bzX, L.deckTopY + 0.62 * S, bzZ);
        animGroup.add(emberCore);
    }

    // 7. Hero Asymmetric Accents: Skinned War Banner, Hanging Watch Lantern, Arrow Barrel & Ground Supply Props
    let emitterPos = [L.deckW * 0.5 + 0.42 * S, L.deckY - 0.22 * S, L.deckW * 0.5 - 0.28 * S];

    if (hasBannerAndProps) {
        // 7a. Asymmetric Side Skinned Heraldic War Banner (-X side)
        const poleY = L.deckTopY + L.parapetH - 0.12 * S;
        const poleStartX = -L.deckW * 0.5 + 0.04 * S;
        const poleEndX = -L.deckW * 0.5 - 0.92 * S;
        makeStrutBetween('banner_pole', [poleStartX, poleY, 0.08 * S], [poleEndX, poleY, 0.08 * S], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });
        makeStrutBetween('banner_brace', [poleStartX, poleY - 0.46 * S, 0.08 * S], [poleStartX - 0.54 * S, poleY, 0.08 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });

        const poleTip = makeMesh('banner_pole_finial', makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.045 * S, 2, 2.2), matBrass);
        poleTip.position.set(poleEndX - 0.02 * S, poleY, 0.08 * S);
        animGroup.add(poleTip);

        const flagGeo = makeSubdividedSheet(0.68 * S, 1.32 * S, 0.024 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.76,
            curveZ: 0.04 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
        });
        const flagRig = bindAutoSkinByAxis('tower_war_banner', flagGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: animGroup, shadow: true
        });
        flagRig.group.position.set(poleStartX - 0.48 * S, poleY - 0.03 * S, 0.08 * S);
        flagRig.mesh.receiveShadow = false;
        markNamedPart(flagRig.group);

        // 7b. Hanging Iron Watch Lantern (+X, +Z front-left corner under deck)
        const lanX = L.deckW * 0.5 + 0.42 * S;
        const lanZ = L.deckW * 0.5 - 0.28 * S;
        const armY = L.deckY + 0.12 * S;
        makeStrutBetween('lantern_arm', [L.deckW * 0.5 - 0.06 * S, armY, lanZ], [lanX + 0.06 * S, armY, lanZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
        makeStrutBetween('lantern_chain', [lanX, armY, lanZ], [lanX, armY - 0.24 * S, lanZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 });

        const lanCap = makeMesh('lantern_cap', makeLatheProfile([[0, 0], [0.17 * S, 0], [0.12 * S, 0.09 * S], [0.03 * S, 0.14 * S], [0, 0.14 * S]], 12), matIron);
        lanCap.position.set(lanX, armY - 0.34 * S, lanZ);
        const lanCore = markNamedPart(makeMesh('lantern_glow_core', makeRoundedBox(0.20 * S, 0.26 * S, 0.20 * S, 0.04 * S, 2, 2.4), matLanternGlow, false));
        lanCore.position.set(lanX, armY - 0.46 * S, lanZ);
        const lanBase = makeMesh('lantern_base', makeRoundedBox(0.26 * S, 0.06 * S, 0.26 * S, 0.02 * S, 2, 2.5), matIron);
        lanBase.position.set(lanX, armY - 0.60 * S, lanZ);
        animGroup.add(lanCap, lanCore, lanBase);
        emitterPos = [lanX, armY - 0.46 * S, lanZ];

        // 7c. Upper Deck Arrow Quiver Barrel + Clustered Arrows (Seated inside deck)
        const barX = 0.72 * S, barZ = -0.62 * S;
        const barrelProfile = [
            [0, 0], [0.19 * S, 0], [0.23 * S, 0.28 * S], [0.20 * S, 0.56 * S],
            [0.20 * S, 0.60 * S], [0.16 * S, 0.60 * S], [0.16 * S, 0.48 * S], [0, 0.48 * S]
        ];
        const barrelMesh = markNamedPart(makeMesh('archer_arrow_barrel', makeLatheProfile(barrelProfile, 16), matWoodDark));
        barrelMesh.position.set(barX, L.deckTopY - 0.02 * S, barZ);
        animGroup.add(barrelMesh);

        for (let a = 0; a < 5; a++) {
            const ang = (a / 5) * Math.PI * 2 + 0.3;
            const lean = 0.07 * S;
            makeStrutBetween(
                `quiver_arrow_${a + 1}`,
                [barX + Math.cos(ang) * 0.05 * S, L.deckTopY + 0.38 * S, barZ + Math.sin(ang) * 0.05 * S],
                [barX + Math.cos(ang) * (0.05 * S + lean), L.deckTopY + 0.96 * S, barZ + Math.sin(ang) * (0.05 * S + lean)],
                0.014 * S,
                matWoodMain,
                { parent: animGroup, embed: 0.01 * S, radialSeg: 6 }
            );
        }

        // 7d. Ground Supply Crate & Plinth Grass Tufts (Clamped Strictly Inside Plinth)
        const crateHalf = 0.30 * S;
        const crateX = Math.max(-(L.plinthW * 0.5 - crateHalf - 0.14 * S), -0.96 * S);
        const crateZ = Math.min(L.plinthD * 0.5 - crateHalf - 0.14 * S, 0.72 * S);
        const crate = markNamedPart(makeMesh('ground_supply_crate', makeRecessedPanel(crateHalf * 2, 0.54 * S, crateHalf * 2, 0.07 * S, 0.05 * S, 0.02 * S), matWoodMain));
        crate.position.set(crateX, L.plinthH + 0.27 * S, crateZ);
        crate.rotation.y = (rand() - 0.5) * 0.18;
        animGroup.add(crate);

        const bushGeo = makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.22, scaleY: 0.78, scaleZ: 1.15 });
        for (const [bi, bx, bz] of [
            [1, 1.18 * S, -1.12 * S],
            [2, -1.18 * S, -1.04 * S]
        ]) {
            const bush = makeMesh(`plinth_tuft_${bi}`, bushGeo, matGrass);
            bush.position.set(bx, L.plinthH + 0.14 * S, bz);
            animGroup.add(bush);
        }
        bushGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [ladX, L.plinthH, L.plinthD * 0.5 - 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [0, L.deckTopY, 0.18 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'ammo_quiver', 'prop_small'] });
    addSocket('vfx_emitter', animGroup, emitterPos, [0, 0, 0], { accepts: ['vfx_status', 'vfx_muzzle'] });

    addCollider({
        name: 'col_tower_base', type: 'box', parentNode: animGroup,
        center: [0, (L.deckY) * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.deckY * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tower_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckY + (L.deckThick + L.parapetH) * 0.5, 0],
        halfExtents: [L.deckW * 0.52, (L.deckThick + L.parapetH) * 0.5, L.deckW * 0.52],
        layer: 'architecture'
    });
    if (roofStyle === 'pitched_canopy') {
        addCollider({
            name: 'col_tower_roof', type: 'box', parentNode: animGroup,
            center: [0, L.roofBaseY + L.pitchH * 0.5, 0],
            halfExtents: [L.roofW * 0.5, L.pitchH * 0.55, L.roofD * 0.5],
            layer: 'architecture'
        });
    }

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