// Asset: hex_mine_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top +Z Hex Mine Tile (1.732m grid-locked) with stepped basalt terraces, timber adit portal, glowing ore veins, and optional mine cart spur.

export const meta = {
    id: 'hex_mine_tile',
    name: 'Hex Mine Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'resource_deposit'],
    sceneTags: ['hex', 'tile', 'mine', 'ore', 'dwarven', 'strategy', 'resource', 'crystal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gold_vein', options: ['gold_vein', 'mithril_cobalt', 'crimson_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        oreVeinCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasMineCartTrack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Dwarven Gold Mine', values: { colorway: 'gold_vein', accentColor: '', elevationLevel: 2, oreVeinCount: 4, hasMineCartTrack: true, nightMode: false } },
        compact_min: { label: 'Low Prospector Pit', values: { colorway: 'gold_vein', accentColor: '', elevationLevel: 1, oreVeinCount: 2, hasMineCartTrack: false, nightMode: false } },
        grand_max: { label: 'Highland Mithril Peak', values: { colorway: 'mithril_cobalt', accentColor: '', elevationLevel: 4, oreVeinCount: 6, hasMineCartTrack: true, nightMode: false } },
        night_or_state: { label: 'Night Shift Obsidian', values: { colorway: 'crimson_obsidian', accentColor: '#FF9E2C', elevationLevel: 3, oreVeinCount: 5, hasMineCartTrack: true, nightMode: true } },
        alt_silhouette: { label: 'Abandoned Mithril Lode', values: { colorway: 'mithril_cobalt', accentColor: '#00E5FF', elevationLevel: 3, oreVeinCount: 4, hasMineCartTrack: false, nightMode: false } }
    },
    relatedAssets: ['hex_forest_tile', 'hex_quarry_tile', 'hex_citadel_tile', 'hex_river_bridge_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gold_vein', 'mithril_cobalt', 'crimson_obsidian'], 'gold_vein');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const oreVeinCount = clampInt(options.oreVeinCount, 2, 6, 4);
    const hasMineCartTrack = options.hasMineCartTrack !== undefined ? Boolean(options.hasMineCartTrack) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, oreVeinCount, hasMineCartTrack, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        gold_vein: { bedrock: '#454A54', cap: '#7E786B', rock: '#686D78', timber: '#8D5B34', iron: '#3A414A', ore: '#FFB732', lantern: '#FF9E2C' },
        mithril_cobalt: { bedrock: '#3D4859', cap: '#6E7F91', rock: '#58677A', timber: '#6E4F3A', iron: '#434E5E', ore: '#00E5FF', lantern: '#7CE8FF' },
        crimson_obsidian: { bedrock: '#2B2830', cap: '#524447', rock: '#3B3640', timber: '#5C3A28', iron: '#2F333B', ore: '#FF4F6D', lantern: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.gold_vein;
    const oreHex = resolveHex(accentColor, pal.ore);

    const tierH = 0.12;
    const capTopY = 0.008;
    const topY = capTopY + (elevationLevel - 1) * tierH;
    const rTopPlateau = elevationLevel > 1 ? 1.0 * (0.80 - (elevationLevel - 2) * 0.12) : 0.90;
    const L = strictLayout({
        R: 1.0,
        skirtDepth: 0.40,
        capDepth: 0.056,
        capTopY,
        tierH,
        topY,
        rTopPlateau,
        mineZ: -0.13,
        portalZ: 0.028,
        portalW: 0.25,
        portalH: 0.24,
        trackZStart: 0.02,
        trackZEnd: 0.35,
        cartZ: 0.22,
        rWheel: 0.028
    });

    const matBedrock = makeMat('mat_hex_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matCap = makeMat('mat_hex_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: roleProfile.primaryMicroKind || 'stone'
    });
    const matRock = makeMat('mat_hex_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matCavity = makeMat('mat_hex_cavity', 'secondary_trim', {
        color: '#17191E', roughness: 0.94, metalness: 0.0
    });
    const matTimber = makeMat('mat_hex_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matIron = makeMat('mat_hex_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_hex_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matOre = makeMat('mat_hex_ore', 'emissive_core', {
        color: oreHex, roughness: 0.12, metalness: 0.16,
        emissive: oreHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: oreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: oreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matLantern = makeMat('mat_hex_lantern', 'emissive_core', {
        color: '#FFE5A8', roughness: 0.10, metalness: 0.08,
        emissive: pal.lantern, emissiveIntensity: nightMode ? 1.70 : 0.48,
        dayEmissive: pal.lantern, dayEmissiveIntensity: 0.48,
        nightEmissive: pal.lantern, nightEmissiveIntensity: 1.70
    });

    const matSignDecal = makeCanvasDecal('mat_hex_sign_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#5D3B22';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#E6D6B8';
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.30, h * 0.72);
        ctx.lineTo(w * 0.70, h * 0.28);
        ctx.moveTo(w * 0.70, h * 0.72);
        ctx.lineTo(w * 0.30, h * 0.28);
        ctx.stroke();
        ctx.fillStyle = '#FFB732';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.22);
        ctx.lineTo(w * 0.62, h * 0.50);
        ctx.lineTo(w * 0.50, h * 0.78);
        ctx.lineTo(w * 0.38, h * 0.50);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gold_vein;
        const g = rHex(applied.accentColor, p.ore);
        if (matByName.mat_hex_bedrock) matByName.mat_hex_bedrock.color.set(p.bedrock);
        if (matByName.mat_hex_cap) matByName.mat_hex_cap.color.set(p.cap);
        if (matByName.mat_hex_rock) matByName.mat_hex_rock.color.set(p.rock);
        if (matByName.mat_hex_timber) matByName.mat_hex_timber.color.set(p.timber);
        if (matByName.mat_hex_iron) matByName.mat_hex_iron.color.set(p.iron);
        if (matByName.mat_hex_ore) {
            matByName.mat_hex_ore.color.set(g);
            setDayEmissive(matByName.mat_hex_ore, g, 0.42);
            setNightEmissive(matByName.mat_hex_ore, g, 1.55);
        }
        if (matByName.mat_hex_lantern) {
            setDayEmissive(matByName.mat_hex_lantern, p.lantern, 0.48);
            setNightEmissive(matByName.mat_hex_lantern, p.lantern, 1.70);
        }
    });

    const makeHexPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3) + Math.PI / 6;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.R * 0.986), L.capDepth, 0.012, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('hex_biome_cap', capGeo, matCap));
    capMesh.position.set(0, L.capTopY - L.capDepth * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    for (let lv = 1; lv < elevationLevel; lv++) {
        const rTier = L.R * (0.80 - (lv - 1) * 0.12);
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), L.tierH + 0.024, 0.014, { axis: 'y', bevelSegments: 2 }));
        const tMesh = markNamedPart(makeMesh(`hex_terrace_${lv}`, tGeo, lv === elevationLevel - 1 ? matCap : matRock));
        tMesh.position.set(0, L.capTopY + (lv - 0.5) * L.tierH - 0.012, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    const cragGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.22, 1)));
    const moundMesh = markNamedPart(makeMesh('hex_mine_mound', cragGeo, matRock));
    moundMesh.position.set(0, L.topY + 0.135, L.mineZ);
    moundMesh.scale.set(1.22, 0.88, 0.92);
    moundMesh.rotation.set(0.06, 0.25, -0.04);
    animGroup.add(moundMesh);

    const flankGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.145, 0)));
    const flankL = makeMesh('hex_mine_flank_l', flankGeo, matRock);
    flankL.position.set(-0.21, L.topY + 0.075, L.mineZ + 0.02);
    flankL.scale.set(1.05, 0.82, 0.95);
    flankL.rotation.set(0.12, 0.55, 0.08);
    const flankR = makeMesh('hex_mine_flank_r', flankGeo, matRock);
    flankR.position.set(0.21, L.topY + 0.085, L.mineZ - 0.01);
    flankR.scale.set(0.98, 0.90, 1.02);
    flankR.rotation.set(-0.08, -0.42, -0.10);
    const rearCrag = makeMesh('hex_mine_rear_crag', flankGeo, matBedrock);
    rearCrag.position.set(-0.05, L.topY + 0.09, L.mineZ - 0.16);
    rearCrag.scale.set(1.28, 0.92, 0.82);
    rearCrag.rotation.set(-0.14, 0.18, 0.05);
    animGroup.add(flankL, flankR, rearCrag);
    cragGeo.dispose();
    flankGeo.dispose();

    const aditGeo = makeRecessedPanel(L.portalW, L.portalH, 0.11, 0.032, 0.072, 0.010, { upAxis: '+z' });
    const aditMesh = markNamedPart(makeMesh('hex_mine_adit', aditGeo, matBedrock));
    aditMesh.position.set(0, L.topY + L.portalH * 0.5 - 0.012, L.portalZ - 0.048);
    animGroup.add(aditMesh);
    aditGeo.dispose();

    const cavGeo = makeRoundedBox(L.portalW - 0.072, L.portalH - 0.056, 0.024, 0.006, 2);
    const cavMesh = makeMesh('hex_mine_adit_cavity', cavGeo, matCavity, false);
    cavMesh.position.set(0, L.topY + L.portalH * 0.5 - 0.016, L.portalZ - 0.068);
    animGroup.add(cavMesh);
    cavGeo.dispose();

    const postGeo = makeRoundedBox(0.046, L.portalH + 0.025, 0.048, 0.008, 2);
    const postL = markNamedPart(makeMesh('hex_portal_post_l', postGeo, matTimber));
    postL.position.set(-L.portalW * 0.5 + 0.008, L.topY + L.portalH * 0.5 - 0.008, L.portalZ);
    postL.rotation.z = 0.03;
    const postR = markNamedPart(makeMesh('hex_portal_post_r', postGeo, matTimber));
    postR.position.set(L.portalW * 0.5 - 0.008, L.topY + L.portalH * 0.5 - 0.008, L.portalZ);
    postR.rotation.z = -0.03;
    animGroup.add(postL, postR);
    postGeo.dispose();

    const lintelGeo = makeRoundedBox(L.portalW + 0.085, 0.052, 0.062, 0.010, 2);
    const lintelMesh = markNamedPart(makeMesh('hex_portal_lintel', lintelGeo, matTimber));
    lintelMesh.position.set(0, L.topY + L.portalH + 0.008, L.portalZ + 0.004);
    animGroup.add(lintelMesh);
    lintelGeo.dispose();

    const strapGeo = makeRoundedBox(0.056, 0.060, 0.070, 0.006, 2);
    for (const [side, sx] of [['l', -L.portalW * 0.5 + 0.008], ['r', L.portalW * 0.5 - 0.008]]) {
        const strap = makeMesh(`hex_portal_strap_${side}`, strapGeo, matIron);
        strap.position.set(sx, L.topY + L.portalH + 0.008, L.portalZ + 0.004);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    makeStrutBetween('hex_portal_brace_l', [-L.portalW * 0.5 + 0.018, L.topY + L.portalH - 0.065, L.portalZ], [-L.portalW * 0.5 + 0.078, L.topY + L.portalH - 0.005, L.portalZ], 0.014, matTimber, { embed: 0.015, parent: animGroup });
    makeStrutBetween('hex_portal_brace_r', [L.portalW * 0.5 - 0.018, L.topY + L.portalH - 0.065, L.portalZ], [L.portalW * 0.5 - 0.078, L.topY + L.portalH - 0.005, L.portalZ], 0.014, matTimber, { embed: 0.015, parent: animGroup });

    const signGeo = makeRoundedBox(0.115, 0.056, 0.018, 0.004, 2);
    const signMesh = makeMesh('hex_mine_sign', signGeo, matTimber);
    signMesh.position.set(0, L.topY + L.portalH + 0.010, L.portalZ + 0.042);
    animGroup.add(signMesh);
    mountSurfaceDecal('hex_mine_sign_decal', signMesh, matSignDecal, [0.102, 0.048], { face: '+z', surfaceOffset: 0.0045 });
    signGeo.dispose();

    const lanternX = L.portalW * 0.5 + 0.048;
    const lanternY = L.topY + L.portalH - 0.032;
    const lanternZ = L.portalZ + 0.026;
    makeStrutBetween('hex_lantern_arm', [L.portalW * 0.5 - 0.005, L.topY + L.portalH + 0.006, L.portalZ + 0.010], [lanternX, L.topY + L.portalH + 0.006, lanternZ], 0.009, matIron, { embed: 0.012, parent: animGroup });
    const lCapGeo = makeLatheProfile([[0, 0], [0.024, 0], [0.028, 0.012], [0.014, 0.026], [0, 0.030]], 8);
    const lCap = makeMesh('hex_lantern_cap', lCapGeo, matBrass);
    lCap.position.set(lanternX, lanternY + 0.016, lanternZ);
    const lCoreGeo = makeRoundedBox(0.030, 0.038, 0.030, 0.007, 2);
    const lCore = makeMesh('hex_lantern_core', lCoreGeo, matLantern, false);
    lCore.position.set(lanternX, lanternY, lanternZ);
    const lBotGeo = makeRoundedBox(0.038, 0.012, 0.038, 0.003, 2);
    const lBot = makeMesh('hex_lantern_base', lBotGeo, matBrass);
    lBot.position.set(lanternX, lanternY - 0.022, lanternZ);
    animGroup.add(lCap, lCore, lBot);
    lCapGeo.dispose(); lCoreGeo.dispose(); lBotGeo.dispose();

    const ventGeo = makeLatheProfile([[0, 0], [0.036, 0], [0.032, 0.14], [0.044, 0.155], [0.044, 0.172], [0, 0.172]], 10);
    const ventMesh = makeMesh('hex_vent_pipe', ventGeo, matIron);
    ventMesh.position.set(0.11, L.topY + 0.21, L.mineZ - 0.08);
    ventMesh.rotation.set(-0.08, 0, -0.06);
    const ventRingGeo = makeLatheProfile([[0, 0], [0.048, 0], [0.048, 0.020], [0.024, 0.038], [0, 0.042]], 10);
    const ventCap = makeMesh('hex_vent_cap', ventRingGeo, matBrass);
    ventCap.position.set(0.118, L.topY + 0.375, L.mineZ - 0.092);
    animGroup.add(ventMesh, ventCap);
    ventGeo.dispose(); ventRingGeo.dispose();

    const crateGeo = makeRoundedBox(0.095, 0.078, 0.088, 0.008, 2);
    const crateMesh = makeMesh('hex_supply_crate', crateGeo, matTimber);
    crateMesh.position.set(-0.24, L.topY + 0.032, 0.13);
    crateMesh.rotation.y = 0.34;
    const crateBandGeo = makeRoundedBox(0.100, 0.016, 0.094, 0.003, 2);
    const crateBand = makeMesh('hex_supply_crate_band', crateBandGeo, matIron);
    crateBand.position.set(-0.24, L.topY + 0.042, 0.13);
    crateBand.rotation.y = 0.34;
    animGroup.add(crateMesh, crateBand);
    crateGeo.dispose(); crateBandGeo.dispose();

    const veinSlots = [
        [-0.17, 0.20, L.mineZ + 0.04, 0.26, -0.35],
        [0.18, 0.19, L.mineZ + 0.02, -0.22, 0.38],
        [-0.04, 0.29, L.mineZ - 0.02, 0.14, 0.18],
        [0.24, 0.08, 0.09, 0.20, -0.28],
        [-0.20, 0.12, L.mineZ - 0.12, -0.26, -0.22],
        [0.15, 0.14, L.mineZ - 0.16, 0.24, 0.28]
    ];
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068, 0)));
    for (let i = 0; i < oreVeinCount; i++) {
        const [vx, vy, vz, rx, rz] = veinSlots[i];
        const cMesh = makeMesh(`hex_ore_vein_${i + 1}`, crystalGeo, matOre, false);
        cMesh.position.set(vx, L.topY + vy, vz);
        cMesh.scale.set(0.68, 1.38 + (i % 2) * 0.28, 0.68);
        cMesh.rotation.set(rx + (rand() - 0.5) * 0.14, i * 1.1, rz + (rand() - 0.5) * 0.14);
        animGroup.add(cMesh);
    }
    const shardGeo = makeFaceted(new THREE.OctahedronGeometry(0.038, 0));
    for (let k = 0; k < 3; k++) {
        const sx = k === 0 ? -0.14 : k === 1 ? 0.21 : 0.07;
        const sz = k === 0 ? 0.19 : k === 1 ? 0.16 : L.mineZ - 0.20;
        const sh = makeMesh(`hex_ore_shard_${k + 1}`, shardGeo, matOre, false);
        sh.position.set(sx, L.topY + 0.026, sz);
        sh.scale.set(0.85, 1.20, 0.85);
        sh.rotation.set(0.20, k * 1.4, -0.18);
        animGroup.add(sh);
    }
    crystalGeo.dispose(); shardGeo.dispose();

    if (hasMineCartTrack) {
        const sleeperGeo = makeRoundedBox(0.165, 0.018, 0.030, 0.004, 2);
        const sleeperCount = 5;
        for (let s = 0; s < sleeperCount; s++) {
            const sz = L.trackZStart + (s / (sleeperCount - 1)) * (L.trackZEnd - L.trackZStart);
            const sl = makeMesh(`hex_track_sleeper_${s + 1}`, sleeperGeo, matTimber);
            sl.position.set(0, L.topY + 0.005, sz);
            sl.rotation.y = (rand() - 0.5) * 0.06;
            animGroup.add(sl);
        }
        sleeperGeo.dispose();

        const railLen = L.trackZEnd - L.trackZStart + 0.04;
        const railGeo = makeRoundedBox(0.014, 0.016, railLen, 0.003, 2);
        for (const [side, rx] of [['l', -0.052], ['r', 0.052]]) {
            const rail = makeMesh(`hex_track_rail_${side}`, railGeo, matIron);
            rail.position.set(rx, L.topY + 0.020, (L.trackZStart + L.trackZEnd) * 0.5);
            animGroup.add(rail);
        }
        railGeo.dispose();

        const cartBaseY = L.topY + 0.028 + L.rWheel;
        const tubGeo = makeRoundedBox(0.132, 0.084, 0.156, 0.012, { segments: 2, taper: 1.22 });
        const tubMesh = markNamedPart(makeMesh('hex_mine_cart_tub', tubGeo, matIron));
        tubMesh.position.set(0, cartBaseY + 0.048, L.cartZ);
        animGroup.add(tubMesh);
        tubGeo.dispose();

        const rimGeo = makeRoundedBox(0.164, 0.016, 0.190, 0.005, 2);
        const rimMesh = makeMesh('hex_mine_cart_rim', rimGeo, matBrass);
        rimMesh.position.set(0, cartBaseY + 0.090, L.cartZ);
        animGroup.add(rimMesh);
        rimGeo.dispose();

        const wheelGeo = new THREE.CylinderGeometry(L.rWheel, L.rWheel, 0.018, 8);
        wheelGeo.rotateZ(Math.PI * 0.5);
        for (const [wi, wx, wz] of [[1, -0.052, L.cartZ - 0.045], [2, 0.052, L.cartZ - 0.045], [3, -0.052, L.cartZ + 0.045], [4, 0.052, L.cartZ + 0.045]]) {
            const wh = makeMesh(`hex_cart_wheel_${wi}`, wheelGeo, matBrass);
            wh.position.set(wx, cartBaseY, wz);
            animGroup.add(wh);
        }
        wheelGeo.dispose();

        const loadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042, 0)));
        for (const [li, lx, ly, lz] of [[1, -0.024, 0.098, -0.022], [2, 0.026, 0.104, 0.018], [3, 0.0, 0.114, -0.004]]) {
            const ld = makeMesh(`hex_cart_ore_${li}`, loadGeo, matOre, false);
            ld.position.set(lx, cartBaseY + ly, L.cartZ + lz);
            ld.scale.set(1.05, 0.92, 0.95);
            ld.rotation.set(0.3 * li, li * 1.2, -0.2 * li);
            animGroup.add(ld);
        }
        loadGeo.dispose();
    } else {
        const screeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.072, 0)));
        for (const [bi, bx, bz, bs] of [[1, -0.04, 0.17, 1.05], [2, 0.08, 0.23, 0.85], [3, -0.11, 0.27, 0.72]]) {
            const bMesh = makeMesh(`hex_scree_boulder_${bi}`, screeGeo, bi % 2 === 0 ? matBedrock : matRock);
            bMesh.position.set(bx, L.topY + 0.028 * bs, bz);
            bMesh.scale.set(bs * 1.15, bs * 0.65, bs);
            bMesh.rotation.y = bi * 1.1;
            animGroup.add(bMesh);
        }
        screeGeo.dispose();
    }

    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.062, 0));
    for (let p = 0; p < 6; p++) {
        const pa = (p / 6) * Math.PI * 2 + 0.22;
        const pr = 0.62 + (p % 2) * 0.06;
        const peb = makeMesh(`hex_edge_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matRock : matBedrock);
        peb.position.set(Math.cos(pa) * pr, L.capTopY + 0.010, Math.sin(pa) * pr);
        peb.scale.set(1.18, 0.52, 0.92);
        peb.rotation.y = pa;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mine_entry', animGroup, [0, L.topY + 0.02, 0.14], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_hex_mine_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}