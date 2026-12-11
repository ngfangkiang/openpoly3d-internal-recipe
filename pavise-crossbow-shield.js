// Asset: pavise_crossbow_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Medieval Arbalest Pavise Shield — convex timber core, crossbow aiming notch, heraldry decals, rear arm kit & hinged prop-stick.
export const meta = {
    id: 'pavise_crossbow_shield',
    name: 'Pavise Crossbow Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'deployable_cover', 'crossbow_rest', 'energy_core'],
    sceneTags: ['shield', 'pavise', 'crossbow', 'medieval', 'paladin', 'siege', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 1.12, min: 0.88, max: 1.36, step: 0.08 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.58, min: 0.46, max: 0.72, step: 0.04 },
        hasPropStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Arbalest Pavise', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.12, shieldWidth: 0.58, hasPropStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Buckler Pavise', values: { rarity: 'rare', accentColor: '', shieldHeight: 0.88, shieldWidth: 0.46, hasPropStand: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Tower Pavise', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.36, shieldWidth: 0.72, hasPropStand: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arcane Watch Pavise', values: { rarity: 'epic', accentColor: '#00E5FF', shieldHeight: 1.16, shieldWidth: 0.58, hasPropStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Iron Bulwark Pavise', values: { rarity: 'epic', accentColor: '#FF9E2C', shieldHeight: 1.04, shieldWidth: 0.68, hasPropStand: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_siege_crossbow', 'crossbow_bolt_quiver', 'royal_arbalest_knight', 'medieval_palisade_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.88, 1.36, 1.12);
    const shieldWidth = clamp(options.shieldWidth, 0.46, 0.72, 0.58);
    const hasPropStand = options.hasPropStand !== undefined ? Boolean(options.hasPropStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, shieldWidth, hasPropStand, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#9C6B3F', darkWood: '#6E4726', steel: '#B8C4D0', brass: '#9AA6B4', iron: '#3A414A', leather: '#5A3A22', cloth: '#2F6FD6', heraldryBg: '#233B6E', glow: '#2F81F7' },
        epic: { wood: '#885B38', darkWood: '#5A3820', steel: '#B0BCD0', brass: '#C49654', iron: '#323642', leather: '#4B2E28', cloth: '#7A3BA8', heraldryBg: '#3D2658', glow: '#A371F7' },
        legendary: { wood: '#A47143', darkWood: '#6B4423', steel: '#C8D2DC', brass: '#D4A24C', iron: '#363C45', leather: '#5A3A22', cloth: '#C93B4B', heraldryBg: '#8A2330', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const H = shieldHeight * S;
    const W = shieldWidth * S;
    const boardThick = 0.044 * S;
    const backZ = 0.058 * S;
    const boardCenterZ = backZ + boardThick * 0.5;
    const frontZ = backZ + boardThick;
    const topY = H * 0.48;
    const botY = -H * 0.52;
    const hwTop = W * 0.50;
    const hwMid = W * 0.47;
    const hwBot = W * 0.37;
    const notchHW = W * 0.115;
    const notchD = 0.072 * S;
    const ridgeW = W * 0.23;
    const ridgeDepth = 0.044 * S;
    const standPivotY = topY - 0.23 * S;
    const standLen = (standPivotY - botY) * 0.94;

    const L = strictLayout({
        S, H, W, boardThick, backZ, boardCenterZ, frontZ,
        topY, botY, hwTop, hwMid, hwBot, notchHW, notchD,
        ridgeW, ridgeDepth, standPivotY, standLen,
        rGrip: 0.020 * S, rRivet: 0.011 * S, rSpike: 0.022 * S, rStand: 0.019 * S, rBolt: 0.008 * S,
        bossY: H * 0.13,
        rimThick: 0.026 * S,
        battenThick: 0.022 * S
    });

    const matWood = makeMat('mat_pavise_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matDarkWood = makeMat('mat_pavise_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matSteel = makeMat('mat_pavise_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_pavise_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_pavise_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82
    });
    const matLeather = makeMat('mat_pavise_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_pavise_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_pavise_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pavise_wood) matByName.mat_pavise_wood.color.set(p.wood);
        if (matByName.mat_pavise_dark_wood) matByName.mat_pavise_dark_wood.color.set(p.darkWood);
        if (matByName.mat_pavise_steel) matByName.mat_pavise_steel.color.set(p.steel);
        if (matByName.mat_pavise_brass) matByName.mat_pavise_brass.color.set(p.brass);
        if (matByName.mat_pavise_cloth) matByName.mat_pavise_cloth.color.set(p.cloth);
        if (matByName.mat_pavise_gem) {
            matByName.mat_pavise_gem.color.set(g);
            setDayEmissive(matByName.mat_pavise_gem, g, 0.32);
            setNightEmissive(matByName.mat_pavise_gem, g, 1.50);
        }
    });

    // 1. Primary Pavise Timber Board with Top Crossbow Aiming Embrasure Notch
    const boardPts = [
        [-L.hwBot, L.botY],
        [L.hwBot, L.botY],
        [L.hwMid, L.botY + L.H * 0.38],
        [L.hwTop, L.topY - 0.055 * S],
        [L.hwTop * 0.84, L.topY],
        [L.notchHW, L.topY],
        [L.notchHW * 0.76, L.topY - L.notchD],
        [-L.notchHW * 0.76, L.topY - L.notchD],
        [-L.notchHW, L.topY],
        [-L.hwTop * 0.84, L.topY],
        [-L.hwTop, L.topY - 0.055 * S],
        [-L.hwMid, L.botY + L.H * 0.38]
    ];
    const boardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(boardPts, L.boardThick, 0.008 * S, {
        axis: 'z', cornerRadius: 0.015 * S, bevelSegments: 2
    }), 0.08);
    const boardMesh = markNamedPart(makeMesh('pavise_board_core', boardGeo, matWood));
    boardMesh.position.set(0, 0, L.boardCenterZ);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    // 2. Sculpted Central Vertical Spine Ridge (Classic Pavise Fluting)
    const ridgeTopY = L.topY - L.notchD - 0.024 * S;
    const ridgeBotY = L.botY + 0.055 * S;
    const ridgePts = [
        [-L.ridgeW * 0.38, ridgeBotY],
        [L.ridgeW * 0.38, ridgeBotY],
        [L.ridgeW * 0.50, L.botY + L.H * 0.36],
        [L.ridgeW * 0.52, ridgeTopY - 0.06 * S],
        [L.ridgeW * 0.34, ridgeTopY],
        [-L.ridgeW * 0.34, ridgeTopY],
        [-L.ridgeW * 0.52, ridgeTopY - 0.06 * S],
        [-L.ridgeW * 0.50, L.botY + L.H * 0.36]
    ];
    const ridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ridgePts, L.ridgeDepth, 0.012 * S, {
        axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.14);
    const ridgeMesh = markNamedPart(makeMesh('pavise_spine_ridge', ridgeGeo, matDarkWood));
    ridgeMesh.position.set(0, 0, L.frontZ + L.ridgeDepth * 0.36);
    animGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    // Spine central iron crest keel
    const keelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, (ridgeTopY - ridgeBotY) * 0.90, 0.022 * S, 0.008 * S, 2, 2.4), 0.16);
    const keelMesh = markNamedPart(makeMesh('pavise_spine_keel', keelGeo, matSteel));
    keelMesh.position.set(0, (ridgeTopY + ridgeBotY) * 0.5, L.frontZ + L.ridgeDepth * 0.82);
    animGroup.add(keelMesh);
    keelGeo.dispose();

    // 3. Flanking Heraldry Cheek Panels + 512px Medieval Heraldry Decals
    const panelInnerX = L.ridgeW * 0.52 + 0.016 * S;
    const panelOuterX = L.hwBot - 0.030 * S;
    const panelW = Math.max(0.075 * S, panelOuterX - panelInnerX);
    const panelH = L.H * 0.68;
    const panelMidX = panelInnerX + panelW * 0.5;
    const panelMidY = L.botY + L.H * 0.48;
    const panelGeo = bakeConvexEdgeHighlight(makeRoundedBox(panelW, panelH, 0.016 * S, 0.006 * S, 2, 2.4), 0.08);

    const heraldryMat = makeCanvasDecal('mat_pavise_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.heraldryBg, primaryColor: pal.brass, accentColor: '#FFF6E5'
        });
        // Crisp crossbow bolt emblem overlay
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.10);
        ctx2d.lineTo(w * 0.62, h * 0.28);
        ctx2d.lineTo(w * 0.38, h * 0.28);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.18 });

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`pavise_cheek_panel_${tag}`, panelGeo, matCloth));
        cheek.position.set(sx * panelMidX, panelMidY, L.frontZ + 0.004 * S);
        animGroup.add(cheek);
        mountSurfaceDecal(`pavise_heraldry_${tag}`, cheek, heraldryMat, [panelW * 0.84, panelH * 0.84], {
            face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
        });
    }
    panelGeo.dispose();

    // 4. Chunky Iron Rim Banding, Top Crossbow Aiming Cradle & Corner Gussets
    const rimDepth = L.boardThick + 0.018 * S;
    const topBandW = L.hwTop * 0.84 - L.notchHW;
    const topBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(topBandW + 0.022 * S, L.rimThick, rimDepth, 0.008 * S, 2, 2.4), 0.14);
    for (const sx of [-1, 1]) {
        const topBand = makeMesh(`pavise_rim_top_${sx > 0 ? 'l' : 'r'}`, topBandGeo, matSteel);
        topBand.position.set(sx * (L.notchHW + topBandW * 0.5), L.topY - L.rimThick * 0.35, L.boardCenterZ);
        animGroup.add(topBand);
    }
    topBandGeo.dispose();

    // Brass U-shaped crossbow rest cradle lining the top embrasure notch
    const cradlePts = [
        [-L.notchHW - 0.016 * S, L.topY + 0.008 * S],
        [-L.notchHW + 0.006 * S, L.topY + 0.008 * S],
        [-L.notchHW * 0.74, L.topY - L.notchD + 0.008 * S],
        [L.notchHW * 0.74, L.topY - L.notchD + 0.008 * S],
        [L.notchHW - 0.006 * S, L.topY + 0.008 * S],
        [L.notchHW + 0.016 * S, L.topY + 0.008 * S],
        [L.notchHW * 0.88, L.topY - L.notchD - 0.016 * S],
        [-L.notchHW * 0.88, L.topY - L.notchD - 0.016 * S]
    ];
    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, rimDepth + 0.008 * S, 0.006 * S, {
        axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.16);
    const cradleMesh = markNamedPart(makeMesh('pavise_notch_cradle', cradleGeo, matBrass));
    cradleMesh.position.set(0, 0, L.boardCenterZ);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    // Side armored iron edge rails
    const sideLen = L.H * 0.86;
    const sideSlope = Math.atan2(L.hwTop - L.hwBot, sideLen);
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rimThick, sideLen, rimDepth, 0.008 * S, 2, 2.4), 0.14);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`pavise_rim_side_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matSteel);
        rail.position.set(sx * ((L.hwTop + L.hwBot) * 0.5 - 0.006 * S), (L.topY + L.botY) * 0.5 - 0.01 * S, L.boardCenterZ);
        rail.rotation.z = -sx * sideSlope;
        animGroup.add(rail);
    }
    sideRailGeo.dispose();

    // Bottom armored shoe bar
    const botShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hwBot * 2.04, L.rimThick * 1.35, rimDepth + 0.006 * S, 0.009 * S, 2, 2.4), 0.15);
    const botShoe = markNamedPart(makeMesh('pavise_rim_bot', botShoeGeo, matIron));
    botShoe.position.set(0, L.botY + L.rimThick * 0.35, L.boardCenterZ);
    animGroup.add(botShoe);
    botShoeGeo.dispose();

    // 4 Chunky Brass Corner Gussets
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.072 * S, rimDepth + 0.012 * S, 0.012 * S, 2, 2.4), 0.15);
    const cornerCoords = [
        ['tl', L.hwTop * 0.88, L.topY - 0.036 * S],
        ['tr', -L.hwTop * 0.88, L.topY - 0.036 * S],
        ['bl', L.hwBot * 0.90, L.botY + 0.038 * S],
        ['br', -L.hwBot * 0.90, L.botY + 0.038 * S]
    ];
    for (const [tag, cx, cy] of cornerCoords) {
        const gusset = makeMesh(`pavise_corner_${tag}`, gussetGeo, matBrass);
        gusset.position.set(cx, cy, L.boardCenterZ);
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    // Dual Lathe-Turned Iron Ground Spikes (for planting pavise into earth)
    const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.135 * S],
        [0.010 * S, -0.095 * S],
        [L.rSpike, -0.018 * S],
        [L.rSpike * 1.32, 0],
        [L.rSpike * 1.32, 0.026 * S],
        [0, 0.026 * S]
    ], 12), 0.16);
    for (const sx of [-1, 1]) {
        const spike = markNamedPart(makeMesh(`pavise_ground_spike_${sx > 0 ? 'l' : 'r'}`, spikeGeo, matSteel));
        spike.position.set(sx * (L.hwBot * 0.56), L.botY, L.boardCenterZ);
        animGroup.add(spike);
    }
    spikeGeo.dispose();

    // 5. Central Iron Umbo (Boss) & Standard Energy Core (`core_pivot`)
    const bossR = 0.072 * S;
    const bossPts = [];
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        bossPts.push([Math.cos(ang) * bossR, Math.sin(ang) * bossR * 1.15]);
    }
    const bossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bossPts, 0.030 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.16);
    const bossMesh = markNamedPart(makeMesh('pavise_boss_umbo', bossGeo, matBrass));
    bossMesh.position.set(0, L.bossY, L.frontZ + L.ridgeDepth * 0.88);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const bossCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.082 * S, 0.022 * S, 0.012 * S, 2, 2.4), 0.14);
    const bossCollar = makeMesh('pavise_boss_collar', bossCollarGeo, matIron);
    bossCollar.position.set(0, L.bossY, L.frontZ + L.ridgeDepth * 1.06);
    animGroup.add(bossCollar);
    bossCollarGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bossY, L.frontZ + L.ridgeDepth * 1.24], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), 0.14);
    gemGeo.scale(0.82, 1.15, 0.56);
    corePivot.add(makeMesh('pavise_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Oversized Chunky Perimeter Rivets (front + back)
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetRows = [L.botY + L.H * 0.22, L.botY + L.H * 0.50, L.botY + L.H * 0.78];
    for (let i = 0; i < rivetRows.length; i++) {
        const ry = rivetRows[i];
        const t = (ry - L.botY) / L.H;
        const rx = L.hwBot + (L.hwTop - L.hwBot) * t - 0.016 * S;
        for (const sx of [-1, 1]) {
            const rivF = makeMesh(`pavise_rivet_f_${i}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            rivF.position.set(sx * rx, ry, L.frontZ + 0.008 * S);
            animGroup.add(rivF);
        }
    }
    rivetGeo.dispose();

    // 6. Rich -Z Rear Ergonomics: Battens, Centered Hand Grip, Forearm Pad & Strap
    const battenYs = [L.topY - 0.21 * S, 0.0, L.botY + 0.20 * S];
    for (let i = 0; i < battenYs.length; i++) {
        const by = battenYs[i];
        const t = (by - L.botY) / L.H;
        const bw = (L.hwBot + (L.hwTop - L.hwBot) * t) * 1.72;
        const bGeo = bakeConvexEdgeHighlight(makeRoundedBox(bw, 0.068 * S, L.battenThick, 0.008 * S, 2, 2.3), 0.08);
        const batten = markNamedPart(makeMesh(`pavise_rear_batten_${i}`, bGeo, matDarkWood));
        batten.position.set(0, by, L.backZ - L.battenThick * 0.35);
        animGroup.add(batten);
        bGeo.dispose();
    }

    // Ergonomic Hand Grip centered strictly at [0, 0, 0] (matches socket_grip)
    const gripGeo = makeLatheProfile([
        [0, -0.095 * S],
        [L.rGrip * 1.15, -0.090 * S],
        [L.rGrip * 0.96, -0.050 * S],
        [L.rGrip * 1.08, 0.0],
        [L.rGrip * 0.96, 0.050 * S],
        [L.rGrip * 1.15, 0.090 * S],
        [0, 0.095 * S]
    ], 14);
    const gripMesh = markNamedPart(makeMesh('pavise_grip_handle', gripGeo, matLeather));
    gripMesh.position.set(0, 0, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    // Forged Iron Grip Mounting Brackets bridging z=0 to rear mid batten
    const brkLen = L.backZ + 0.018 * S;
    const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.030 * S, brkLen, 0.007 * S, 2, 2.4), 0.14);
    for (const sy of [-1, 1]) {
        const brk = makeMesh(`pavise_grip_bracket_${sy > 0 ? 't' : 'b'}`, brkGeo, matIron);
        brk.position.set(0, sy * 0.086 * S, brkLen * 0.5 - 0.006 * S);
        animGroup.add(brk);
    }
    brkGeo.dispose();

    // Quilted Leather Forearm Cushion Pad on -Z back
    const padGeo = makeRoundedBox(0.18 * S, 0.16 * S, 0.026 * S, 0.012 * S, 2, 2.4);
    const armPad = markNamedPart(makeMesh('pavise_arm_pad', padGeo, matLeather));
    armPad.position.set(0, -0.20 * S, L.backZ - 0.008 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    // Arched Leather Forearm Strap + Brass Buckle on -Z back
    const strapGeo = makeTaperedTube([
        [-0.105 * S, -0.20 * S, L.backZ + 0.006 * S],
        [-0.085 * S, -0.20 * S, L.backZ - 0.052 * S],
        [0, -0.20 * S, L.backZ - 0.070 * S],
        [0.085 * S, -0.20 * S, L.backZ - 0.052 * S],
        [0.105 * S, -0.20 * S, L.backZ + 0.006 * S]
    ], 0.022 * S, 16, 8, { profile: 'strap', aspect: 0.28, normalHint: [0, 1, 0] });
    const armStrap = markNamedPart(makeMesh('pavise_arm_strap', strapGeo, matLeather));
    animGroup.add(armStrap);
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.050 * S, 0.016 * S, 0.005 * S, 2, 2.4), 0.15);
    const buckleMesh = makeMesh('pavise_strap_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(0, -0.20 * S, L.backZ - 0.072 * S);
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    // 7. Asymmetric Rear Crossbowman's Reserve Bolt Rack (2 Quarrels clipped to -Z upper-left)
    const rackX = L.hwMid * 0.48;
    const rackY = L.topY - 0.34 * S;
    const loopGeo = makeRoundedBox(0.082 * S, 0.024 * S, 0.036 * S, 0.006 * S, 2, 2.3);
    for (const sy of [-1, 1]) {
        const loop = makeMesh(`pavise_bolt_loop_${sy > 0 ? 't' : 'b'}`, loopGeo, matLeather);
        loop.position.set(rackX, rackY + sy * 0.085 * S, L.backZ - 0.012 * S);
        animGroup.add(loop);
    }
    loopGeo.dispose();

    const boltShaftGeo = makeLatheProfile([
        [0, -0.15 * S], [L.rBolt, -0.14 * S], [L.rBolt, 0.14 * S], [0, 0.15 * S]
    ], 8);
    const boltHeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.14 * S], [L.rBolt * 1.9, 0.15 * S], [0, 0.22 * S]
    ], 4), 0.14);
    const boltFletchGeo = makeRoundedBox(0.032 * S, 0.056 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    for (let b = 0; b < 2; b++) {
        const bx = rackX + (b === 0 ? -0.018 * S : 0.018 * S);
        const by = rackY + (b === 0 ? 0.012 * S : -0.012 * S);
        const bz = L.backZ - 0.022 * S;
        const shaft = makeMesh(`pavise_quarrel_shaft_${b}`, boltShaftGeo, matWood);
        shaft.position.set(bx, by, bz);
        animGroup.add(shaft);
        const head = makeMesh(`pavise_quarrel_head_${b}`, boltHeadGeo, matSteel);
        head.position.set(bx, by, bz);
        animGroup.add(head);
        const fletch = makeMesh(`pavise_quarrel_fletch_${b}`, boltFletchGeo, matCloth);
        fletch.position.set(bx, by - 0.11 * S, bz);
        animGroup.add(fletch);
    }
    boltShaftGeo.dispose();
    boltHeadGeo.dispose();
    boltFletchGeo.dispose();

    // 8. Structure Knob: Articulated Rear Prop-Stick / Kickstand (`prop_stand_pivot`)
    if (hasPropStand) {
        const hBrkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, 0.048 * S, 0.009 * S, 2, 2.4), 0.14);
        const hBrk = markNamedPart(makeMesh('pavise_stand_bracket', hBrkGeo, matIron));
        hBrk.position.set(0, L.standPivotY, L.backZ - 0.020 * S);
        animGroup.add(hBrk);
        hBrkGeo.dispose();

        const propStandPivot = markNamedPart(mountPivotAtLocal('prop_stand_pivot', animGroup, [0, L.standPivotY, L.backZ - 0.038 * S], {
            role: 'hinge_stand', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 48] }
        }));
        const propStandOffset = makeOffsetGroup(propStandPivot, 'prop_stand_offset', { rot: [0.34, 0, 0] });

        const pinGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.082 * S, 8);
        pinGeo.rotateZ(Math.PI * 0.5);
        propStandOffset.add(makeMesh('pavise_stand_hinge_pin', pinGeo, matBrass));
        pinGeo.dispose();

        const strutGeo = makeLatheProfile([
            [0, -L.standLen],
            [L.rStand * 0.78, -L.standLen + 0.03 * S],
            [L.rStand, -L.standLen * 0.45],
            [L.rStand * 1.15, -0.02 * S],
            [L.rStand * 1.05, 0.016 * S],
            [0, 0.018 * S]
        ], 10);
        propStandOffset.add(markNamedPart(makeMesh('pavise_stand_strut', strutGeo, matDarkWood)));
        strutGeo.dispose();

        const collarGeo = makeLatheProfile([
            [0, -0.045 * S], [L.rStand * 1.35, -0.042 * S], [L.rStand * 1.35, 0.012 * S], [0, 0.015 * S]
        ], 10);
        propStandOffset.add(makeMesh('pavise_stand_collar_top', collarGeo, matIron));
        collarGeo.dispose();

        const footSpikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -L.standLen - 0.085 * S],
            [L.rStand * 0.95, -L.standLen - 0.005 * S],
            [L.rStand * 1.18, -L.standLen + 0.035 * S],
            [0, -L.standLen + 0.038 * S]
        ], 10), 0.16);
        propStandOffset.add(markNamedPart(makeMesh('pavise_stand_spike', footSpikeGeo, matSteel)));
        footSpikeGeo.dispose();
    }

    // 9. Standard Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.bossY, L.frontZ + L.ridgeDepth * 1.35], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_pavise_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}