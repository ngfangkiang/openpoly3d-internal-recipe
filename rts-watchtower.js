// Asset: rts_watchtower | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Vinyl-chibi RTS watchtower with tapered ashlar shaft, recessed entry, overhanging timber lookout deck,
// selectable flared roof or crenellated signal battlement, and skinned faction pennant.

export const meta = {
    id: 'rts_watchtower',
    name: 'RTS Watchtower',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'defensive_structure'],
    sceneTags: ['rts', 'watchtower', 'tower', 'fortification', 'medieval', 'defense', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_blue', options: ['royal_blue', 'crimson_keep', 'emerald_ward'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 5.8, step: 0.5 },
        roofStyle: { type: 'select', group: 'structure', default: 'pitched_watch', options: ['pitched_watch', 'open_battlement'] },
        hasBannerAndBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Watchtower',
            values: { colorway: 'royal_blue', accentColor: '', towerHeight: 4.8, roofStyle: 'pitched_watch', hasBannerAndBrazier: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Bastion',
            values: { colorway: 'royal_blue', accentColor: '', towerHeight: 3.8, roofStyle: 'open_battlement', hasBannerAndBrazier: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Citadel Keep Tower',
            values: { colorway: 'crimson_keep', accentColor: '', towerHeight: 5.8, roofStyle: 'pitched_watch', hasBannerAndBrazier: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Beacon Watch',
            values: { colorway: 'emerald_ward', accentColor: '#FF9E2C', towerHeight: 4.8, roofStyle: 'open_battlement', hasBannerAndBrazier: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Stone Battlement',
            values: { colorway: 'crimson_keep', accentColor: '#FF9E2C', towerHeight: 5.3, roofStyle: 'open_battlement', hasBannerAndBrazier: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_barracks', 'rts_town_hall', 'rts_stone_wall_gate', 'rts_archer_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_blue', 'crimson_keep', 'emerald_ward'], 'royal_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.8, 5.8, 4.8);
    const roofStyle = pick(options.roofStyle, ['pitched_watch', 'open_battlement'], 'pitched_watch');
    const hasBannerAndBrazier = options.hasBannerAndBrazier !== undefined ? Boolean(options.hasBannerAndBrazier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, roofStyle, hasBannerAndBrazier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        royal_blue: { roof: '#2F5FA8', banner: '#2F6FD6', stone: '#7C8490', stoneDark: '#5A626E', timber: '#7A4E2A', timberLight: '#9C6B3F', glow: '#FF9E2C' },
        crimson_keep: { roof: '#98323E', banner: '#C93B4B', stone: '#767B84', stoneDark: '#545963', timber: '#684022', timberLight: '#8E5E36', glow: '#FF9E2C' },
        emerald_ward: { roof: '#2C6B49', banner: '#3B8C5A', stone: '#75807D', stoneDark: '#55605D', timber: '#6E4726', timberLight: '#96683C', glow: '#FFB83C' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftHVal = (towerHeight - 1.55) * S;
    const plinthHVal = 0.28 * S;
    const collarHVal = 0.42 * S;
    const shaftBotYVal = plinthHVal + collarHVal - 0.08 * S;
    const shaftTopYVal = shaftBotYVal + shaftHVal;
    const deckHVal = 0.24 * S;
    const deckBotYVal = shaftTopYVal - 0.06 * S;
    const deckTopYVal = deckBotYVal + deckHVal;
    const pierHVal = 0.78 * S;

    const L = strictLayout({
        S,
        plinthW: 3.32 * S,
        plinthH: plinthHVal,
        plinthD: 3.32 * S,
        collarW: 2.58 * S,
        collarH: collarHVal,
        collarD: 2.58 * S,
        shaftW: 2.16 * S,
        shaftH: shaftHVal,
        shaftD: 2.16 * S,
        shaftTaper: 0.88,
        shaftBotY: shaftBotYVal,
        shaftTopY: shaftTopYVal,
        deckW: 2.68 * S,
        deckH: deckHVal,
        deckD: 2.68 * S,
        deckBotY: deckBotYVal,
        deckTopY: deckTopYVal,
        pierW: 0.36 * S,
        pierH: pierHVal,
        parapetH: 0.52 * S,
        parapetThick: 0.22 * S,
        postH: 1.12 * S,
        roofW: 3.36 * S,
        roofD: 3.36 * S,
        pitchH: 1.38 * S,
        roofThick: 0.15 * S,
        roofSag: Math.min(0.12, Math.max(0.06, roleProfile.roofSag || 0.09)) * S
    });

    const evalShaftHalfAtY = (y) => {
        const t = Math.max(0, Math.min(1, (y - L.shaftBotY) / L.shaftH));
        return L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * t);
    };
    const shaftSlopeRad = Math.atan2(L.shaftW * 0.5 * (1 - L.shaftTaper), L.shaftH);

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_tower_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matTimber = makeMat('mat_tower_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.03
    });
    const matTimberLight = makeMat('mat_tower_timber_light', 'wood_natural', {
        color: pal.timberLight, roughness: 0.70, metalness: 0.02
    });
    const matRoof = makeMat('mat_tower_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.56, metalness: 0.06, microKind: 'roof_tiles'
    });
    const matBanner = makeMat('mat_tower_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGrass = makeMat('mat_tower_grass', 'primary_surface', {
        color: '#56A846', roughness: 0.86, metalness: 0.02
    });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_roof) matByName.mat_tower_roof.color.set(p.roof);
        if (matByName.mat_tower_banner) matByName.mat_tower_banner.color.set(p.banner);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_stone_dark) matByName.mat_tower_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_tower_timber) matByName.mat_tower_timber.color.set(p.timber);
        if (matByName.mat_tower_timber_light) matByName.mat_tower_timber_light.color.set(p.timberLight);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.24);
            setNightEmissive(matByName.mat_tower_glow, g, 1.55);
        }
    });

    // --- 1. Plinth & Base Foundation ---
    const baseParts = [];
    const plinth = markNamedPart(makeMesh('watchtower_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    baseParts.push(plinth);

    const baseCollar = markNamedPart(makeMesh('watchtower_base_collar', makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.07 * S, 2, 2.45, 0.94), matStoneDark));
    baseCollar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.04 * S, 0);
    animGroup.add(baseCollar);
    baseParts.push(baseCollar);

    // --- 2. Tapered Stone Shaft & Corner Quoins ---
    const shaftMesh = markNamedPart(makeMesh('watchtower_shaft', makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.08 * S, 2, 2.45, L.shaftTaper), matStone));
    shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);
    baseParts.push(shaftMesh);

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.32 * S, 0.04 * S, 1, 2.5));
    const quoinFracs = [0.16, 0.40, 0.64, 0.85];
    for (let qi = 0; qi < quoinFracs.length; qi++) {
        const qy = L.shaftBotY + L.shaftH * quoinFracs[qi];
        const halfW = evalShaftHalfAtY(qy) - 0.06 * S;
        const altW = (qi % 2 === 0) ? 1.0 : 0.86;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const q = makeMesh(`quoin_${qi}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStoneDark);
                q.position.set(sx * halfW, qy, sz * halfW);
                q.scale.set(altW, 1, 1.86 - altW);
                animGroup.add(q);
            }
        }
    }
    quoinGeo.dispose();

    // --- 3. Recessed Front Entry Vestibule & Threshold (+Z) ---
    const doorW = 0.96 * S;
    const doorH = 1.32 * S;
    const doorD = 0.26 * S;
    const doorRecess = 0.18 * S;
    const doorBotY = L.plinthH + L.collarH - 0.06 * S;
    const wallZAtDoorBot = evalShaftHalfAtY(doorBotY);
    const doorCenterZ = wallZAtDoorBot + doorD * 0.5 - (doorD - doorRecess) + 0.016 * S;

    const doorFrame = markNamedPart(makeMesh('watchtower_door_frame', makeRecessedPanel(doorW, doorH, doorD, 0.11 * S, doorRecess, 0.02 * S), matStoneDark));
    doorFrame.position.set(0, doorBotY + doorH * 0.5, doorCenterZ);
    animGroup.add(doorFrame);

    const doorLeaf = markNamedPart(makeMesh('watchtower_door_leaf', makeRoundedBox(doorW - 0.24 * S, doorH - 0.20 * S, 0.06 * S, 0.015 * S, 1, 2.5), matTimber));
    doorLeaf.position.set(0, doorBotY + doorH * 0.5 - 0.01 * S, doorCenterZ - doorD * 0.5 + (doorD - doorRecess) + 0.036 * S);
    animGroup.add(doorLeaf);

    const strapGeo = makeRoundedBox(doorW - 0.28 * S, 0.06 * S, 0.025 * S, 0.008 * S, 1, 2.6);
    for (const sy of [-0.28 * S, 0.24 * S]) {
        const strap = makeMesh(`door_iron_strap_${sy > 0 ? 'top' : 'bot'}`, strapGeo, matIron);
        strap.position.set(0, doorBotY + doorH * 0.5 + sy, doorLeaf.position.z + 0.032 * S);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const doorRing = makeMesh('door_ring_handle', makeLatheProfile([[0.04 * S, 0], [0.065 * S, 0.015 * S], [0.065 * S, 0.035 * S], [0.04 * S, 0.05 * S], [0, 0.05 * S], [0, 0]], 10), matBrass);
    doorRing.rotation.x = Math.PI * 0.5;
    doorRing.position.set(0.18 * S, doorBotY + doorH * 0.48, doorLeaf.position.z + 0.028 * S);
    animGroup.add(doorRing);

    const doorLintel = makeMesh('watchtower_door_lintel', bakeConvexEdgeHighlight(makeRoundedBox(doorW + 0.22 * S, 0.16 * S, doorD + 0.10 * S, 0.03 * S, 2, 2.5)), matTimber);
    doorLintel.position.set(0, doorBotY + doorH + 0.05 * S, doorCenterZ + 0.02 * S);
    animGroup.add(doorLintel);

    const entryStep = makeMesh('watchtower_entry_step', makeRoundedBox(doorW + 0.18 * S, 0.18 * S, 0.42 * S, 0.03 * S, 2, 2.4), matStone);
    entryStep.position.set(0, L.plinthH + 0.07 * S, Math.min(L.plinthD * 0.5 - 0.26 * S, doorCenterZ + 0.16 * S));
    animGroup.add(entryStep);

    // Heraldic Medallion Plaque above Lintel
    const plaqueY = doorBotY + doorH + 0.36 * S;
    const plaqueZ = evalShaftHalfAtY(plaqueY) + 0.035 * S;
    const rPlaque = 0.24 * S;
    const plaqueBoss = markNamedPart(makeMesh('watchtower_heraldic_boss', makeLatheProfile([[0, 0], [rPlaque, 0], [rPlaque, 0.045 * S], [rPlaque * 0.88, 0.06 * S], [0, 0.06 * S]], 16), matBrass));
    plaqueBoss.rotation.x = Math.PI * 0.5;
    plaqueBoss.position.set(0, plaqueY, plaqueZ - 0.02 * S);
    animGroup.add(plaqueBoss);

    const heraldryMat = makeCanvasDecal('mat_watchtower_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.banner, primaryColor: '#E6B84C', accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18, clipCircle: true });
    mountSurfaceDecal('watchtower_crest_decal', plaqueBoss, heraldryMat, [rPlaque * 1.62, rPlaque * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // --- 4. Four-Sided Recessed Arrow Slits ---
    const slitY = L.shaftBotY + L.shaftH * 0.68;
    const slitW = 0.38 * S;
    const slitH = 0.68 * S;
    const slitD = 0.16 * S;
    const slitRecess = 0.10 * S;
    const slitWallHalf = evalShaftHalfAtY(slitY - slitH * 0.5);
    const slitOffset = slitWallHalf + slitD * 0.5 - (slitD - slitRecess) + 0.012 * S;

    const slitFrameGeo = makeRecessedPanel(slitW, slitH, slitD, 0.08 * S, slitRecess, 0.016 * S);
    const slitGlowGeo = makeRoundedBox(slitW - 0.20 * S, slitH - 0.20 * S, 0.03 * S, 0.008 * S, 1, 2.6);
    for (const [si, sx, sz, ry] of [
        [1, 0, slitOffset, 0],
        [2, 0, -slitOffset, Math.PI],
        [3, slitOffset, 0, Math.PI * 0.5],
        [4, -slitOffset, 0, -Math.PI * 0.5]
    ]) {
        const sf = makeMesh(`arrow_slit_frame_${si}`, slitFrameGeo, matStoneDark);
        sf.position.set(sx, slitY, sz);
        sf.rotation.set(0, ry, 0);
        sf.rotateX(-shaftSlopeRad);
        const sg = makeMesh(`arrow_slit_glow_${si}`, slitGlowGeo, matGlow, false);
        sg.position.set(sx - Math.sin(ry) * 0.012 * S, slitY, sz - Math.cos(ry) * 0.012 * S);
        sg.rotation.set(0, ry, 0);
        sg.rotateX(-shaftSlopeRad);
        animGroup.add(sf, sg);
    }
    slitFrameGeo.dispose();
    slitGlowGeo.dispose();

    // --- 5. Overhanging Timber Lookout Deck & Corbel Braces ---
    const upperParts = [];
    const deckRim = markNamedPart(makeMesh('watchtower_lookout_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.45)), matTimber));
    deckRim.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
    animGroup.add(deckRim);
    upperParts.push(deckRim);

    const deckFloor = makeMesh('watchtower_deck_floor', makeRoundedBox(L.deckW - 0.28 * S, 0.06 * S, L.deckD - 0.28 * S, 0.015 * S, 1, 2.5), matTimberLight);
    deckFloor.position.set(0, L.deckTopY + 0.02 * S, 0);
    animGroup.add(deckFloor);

    const braceBotY = L.deckBotY - 0.54 * S;
    const braceShaftHalf = evalShaftHalfAtY(braceBotY) - 0.03 * S;
    const braceDeckHalf = L.deckW * 0.5 - 0.14 * S;
    for (const off of [-0.56 * S, 0.56 * S]) {
        const tag = off > 0 ? 'a' : 'b';
        makeStrutBetween(`corbel_f_${tag}`, [off, braceBotY, braceShaftHalf], [off, L.deckBotY + 0.04 * S, braceDeckHalf], 0.06 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween(`corbel_b_${tag}`, [off, braceBotY, -braceShaftHalf], [off, L.deckBotY + 0.04 * S, -braceDeckHalf], 0.06 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween(`corbel_l_${tag}`, [braceShaftHalf, braceBotY, off], [braceDeckHalf, L.deckBotY + 0.04 * S, off], 0.06 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween(`corbel_r_${tag}`, [-braceShaftHalf, braceBotY, off], [-braceDeckHalf, L.deckBotY + 0.04 * S, off], 0.06 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
    }

    // --- 6. Corner Piers & Parapet Walls ---
    const pierCoord = L.deckW * 0.5 - L.pierW * 0.5 - 0.02 * S;
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierW, 0.04 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pier = makeMesh(`parapet_pier_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pierGeo, matStoneDark);
            pier.position.set(sx * pierCoord, L.deckTopY + L.pierH * 0.5 - 0.02 * S, sz * pierCoord);
            animGroup.add(pier);
            upperParts.push(pier);
        }
    }
    pierGeo.dispose();

    const parapetSpan = L.deckW - L.pierW * 2 - 0.08 * S;
    const parapetEdge = L.deckW * 0.5 - L.parapetThick * 0.5 - 0.06 * S;
    const parapetGeoX = makeRoundedBox(parapetSpan, L.parapetH, L.parapetThick, 0.035 * S, 1, 2.5);
    const parapetGeoZ = makeRoundedBox(L.parapetThick, L.parapetH, parapetSpan, 0.035 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const pw = makeMesh(`parapet_wall_${sz > 0 ? 'f' : 'b'}`, parapetGeoX, matStone);
        pw.position.set(0, L.deckTopY + L.parapetH * 0.5 - 0.02 * S, sz * parapetEdge);
        animGroup.add(pw);
    }
    for (const sx of [-1, 1]) {
        const pw = makeMesh(`parapet_wall_${sx > 0 ? 'l' : 'r'}`, parapetGeoZ, matStone);
        pw.position.set(sx * parapetEdge, L.deckTopY + L.parapetH * 0.5 - 0.02 * S, 0);
        animGroup.add(pw);
    }
    parapetGeoX.dispose();
    parapetGeoZ.dispose();

    // --- 7. Roof Style Branch: Pitched Watch Roof vs Open Battlement ---
    let roofMountY = L.deckTopY + L.pierH;
    let emitterPos = [0, L.deckTopY + 0.85 * S, 0];

    if (roofStyle === 'pitched_watch') {
        const postBotY = L.deckTopY + L.pierH - 0.06 * S;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.postH, 0.20 * S, 0.03 * S, 1, 2.55));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const post = makeMesh(`lookout_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
                post.position.set(sx * pierCoord, postBotY + L.postH * 0.5, sz * pierCoord);
                animGroup.add(post);
                upperParts.push(post);
            }
        }
        postGeo.dispose();

        const roofBaseY = postBotY + L.postH - 0.08 * S;
        const roofMesh = markNamedPart(makeMesh('watchtower_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, roofBaseY, 0);
        animGroup.add(roofMesh);
        upperParts.push(roofMesh);

        const ridgeBeam = makeMesh('watchtower_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTimber);
        ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.04 * S, 0);
        animGroup.add(ridgeBeam);

        const gHalfD = (L.deckW - 0.24 * S) * 0.5;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(pierCoord, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sx of [-1, 1]) {
            const gable = makeMesh(`watchtower_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matTimberLight);
            gable.position.set(sx * pierCoord, roofBaseY, 0);
            animGroup.add(gable);
        }
        gableGeo.dispose();

        const finialY = roofBaseY + L.pitchH + 0.10 * S;
        const finial = markNamedPart(makeMesh('watchtower_roof_finial', makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.12 * S, 0.08 * S], [0.05 * S, 0.18 * S],
            [0.10 * S, 0.28 * S], [0.04 * S, 0.40 * S], [0.015 * S, 0.58 * S], [0, 0.62 * S]
        ], 12), matBrass));
        finial.position.set(0, finialY, 0);
        animGroup.add(finial);
        upperParts.push(finial);

        // Front eave watch lantern
        const lanZ = L.deckD * 0.5 + 0.14 * S;
        const lanTopY = roofBaseY + 0.02 * S;
        makeStrutBetween('watch_lantern_chain', [0, lanTopY + 0.06 * S, lanZ], [0, lanTopY - 0.24 * S, lanZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const lanCap = makeMesh('watch_lantern_cap', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.08 * S, 0.08 * S], [0, 0.10 * S]], 8), matIron);
        lanCap.position.set(0, lanTopY - 0.26 * S, lanZ);
        const lanCore = makeMesh('watch_lantern_core', makeRoundedBox(0.14 * S, 0.20 * S, 0.14 * S, 0.025 * S, 1, 2.4), matGlow, false);
        lanCore.position.set(0, lanTopY - 0.36 * S, lanZ);
        const lanBase = makeMesh('watch_lantern_base', makeRoundedBox(0.18 * S, 0.05 * S, 0.18 * S, 0.015 * S, 1, 2.5), matIron);
        lanBase.position.set(0, lanTopY - 0.47 * S, lanZ);
        animGroup.add(lanCap, lanCore, lanBase);

        roofMountY = finialY + 0.64 * S;
        emitterPos = [0, lanTopY - 0.36 * S, lanZ];
    } else {
        // Open Crenellated Battlement + Central Signal Brazier
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.08 * S, 0.12 * S, L.pierW + 0.08 * S, 0.03 * S, 1, 2.5));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cap = makeMesh(`pier_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capGeo, matStone);
                cap.position.set(sx * pierCoord, L.deckTopY + L.pierH + 0.03 * S, sz * pierCoord);
                animGroup.add(cap);
            }
        }
        capGeo.dispose();

        const merlonGeoX = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.30 * S, L.parapetThick + 0.04 * S, 0.035 * S, 1, 2.5));
        const merlonGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetThick + 0.04 * S, 0.30 * S, 0.42 * S, 0.035 * S, 1, 2.5));
        const merlonY = L.deckTopY + L.parapetH + 0.11 * S;
        for (const off of [-0.46 * S, 0.46 * S]) {
            const tag = off > 0 ? 'a' : 'b';
            for (const sz of [-1, 1]) {
                const m = makeMesh(`merlon_${sz > 0 ? 'f' : 'b'}_${tag}`, merlonGeoX, matStoneDark);
                m.position.set(off, merlonY, sz * parapetEdge);
                animGroup.add(m);
            }
            for (const sx of [-1, 1]) {
                const m = makeMesh(`merlon_${sx > 0 ? 'l' : 'r'}_${tag}`, merlonGeoZ, matStoneDark);
                m.position.set(sx * parapetEdge, merlonY, off);
                animGroup.add(m);
            }
        }
        merlonGeoX.dispose();
        merlonGeoZ.dispose();

        const pedBase = makeMesh('signal_brazier_pedestal', makeRoundedBox(0.76 * S, 0.32 * S, 0.76 * S, 0.05 * S, 2, 2.45), matStoneDark);
        pedBase.position.set(0, L.deckTopY + 0.18 * S, 0);
        const bowl = markNamedPart(makeMesh('signal_brazier_bowl', makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.16 * S, 0.14 * S], [0.42 * S, 0.30 * S],
            [0.44 * S, 0.42 * S], [0.36 * S, 0.42 * S], [0.28 * S, 0.24 * S], [0, 0.20 * S]
        ], 14), matIron));
        bowl.position.set(0, L.deckTopY + 0.32 * S, 0);
        const embers = makeMesh('signal_brazier_embers', makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 17 }), matGlow, false);
        embers.position.set(0, L.deckTopY + 0.72 * S, 0);
        animGroup.add(pedBase, bowl, embers);
        upperParts.push(bowl);

        roofMountY = L.deckTopY + 1.05 * S;
        emitterPos = [0, L.deckTopY + 0.80 * S, 0];
    }

    // --- 8. Hero Asymmetric Extensions: Skinned Faction Banner + Clamped Plinth Props ---
    if (hasBannerAndBrazier) {
        // Asymmetric Faction Banner Pole on +X / +Z parapet pier (skinned flowing pennant)
        const poleX = pierCoord + 0.04 * S;
        const poleZ = pierCoord + 0.04 * S;
        const poleBaseY = L.deckTopY + L.pierH - 0.14 * S;
        const poleH = 2.05 * S;

        makeStrutBetween('banner_pole_mast', [poleX, poleBaseY, poleZ], [poleX, poleBaseY + poleH, poleZ], 0.036 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
        const poleFinial = makeMesh('banner_pole_finial', makeSmoothBlob(0.075 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matBrass);
        poleFinial.position.set(poleX, poleBaseY + poleH + 0.04 * S, poleZ);
        animGroup.add(poleFinial);

        const barY = poleBaseY + poleH - 0.14 * S;
        const bannerW = 0.62 * S;
        const bannerH = 1.18 * S;
        makeStrutBetween('banner_crossbar', [poleX, barY, poleZ], [poleX + bannerW + 0.10 * S, barY, poleZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S });

        const flagPivot = mountPivotAtLocal('flag_pivot', animGroup, [poleX + bannerW * 0.5 + 0.05 * S, barY - 0.02 * S, poleZ], {
            role: 'cloth_banner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-18, 18] },
            idleMotion: { swayAmpDeg: 7, swayHz: 0.85 }
        });
        const flagGeo = makeSubdividedSheet(bannerW, bannerH, 0.024 * S, {
            segX: 6, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.08 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
        });
        const flagRig = bindAutoSkinByAxis('watchtower_faction_banner', flagGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: flagPivot, ignoreGroundAlign: true
        });
        flagRig.mesh.receiveShadow = false;

        // Ground-level asymmetric corner brazier + supply crate strictly clamped inside plinth
        const propHalf = 0.28 * S;
        const maxCoord = L.plinthW * 0.5 - propHalf - 0.06 * S;
        const gBrazX = -maxCoord;
        const gBrazZ = maxCoord;

        const gStand = makeMesh('plinth_brazier_stand', makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.14 * S, 0.12 * S], [0.10 * S, 0.42 * S],
            [0.24 * S, 0.54 * S], [0.24 * S, 0.62 * S], [0.18 * S, 0.62 * S], [0, 0.48 * S]
        ], 10), matIron);
        gStand.position.set(gBrazX, L.plinthH - 0.02 * S, gBrazZ);
        const gEmber = makeMesh('plinth_brazier_ember', makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleY: 0.75, seed: 31 }), matGlow, false);
        gEmber.position.set(gBrazX, L.plinthH + 0.58 * S, gBrazZ);
        animGroup.add(gStand, gEmber);

        const crateX = maxCoord - 0.04 * S;
        const crateZ = -maxCoord + 0.08 * S;
        const crate = makeMesh('plinth_supply_crate', makeRoundedBox(0.46 * S, 0.42 * S, 0.46 * S, 0.03 * S, 1, 2.5), matTimberLight);
        crate.position.set(crateX, L.plinthH + 0.19 * S, crateZ);
        crate.rotation.y = (rand() - 0.5) * 0.12;
        animGroup.add(crate);
    }

    // Grounded Diorama Shrubs (clamped inside plinth)
    const bushGeo = makeSmoothBlob(0.26 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.2, scaleY: 0.78, scaleZ: 1.1, seed: 9 });
    const bushCoord = L.plinthW * 0.5 - 0.36 * S;
    for (const [bi, bx, bz] of [[1, bushCoord, bushCoord], [2, -bushCoord, -bushCoord]]) {
        const bush = makeMesh(`watchtower_shrub_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.13 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // --- 9. Standard Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 - 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [0, L.deckTopY + 0.06 * S, L.deckD * 0.34], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });
    addSocket('vfx_emitter', animGroup, emitterPos, [0, 0, 0], { accepts: ['vfx_status', 'vfx_muzzle'] });

    addAutoCollider(baseParts, { name: 'col_watchtower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(upperParts, { name: 'col_watchtower_upper', type: 'box', parentNode: animGroup, layer: 'architecture' });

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