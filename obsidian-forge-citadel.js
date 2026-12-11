// Asset: obsidian_forge_citadel | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Magma-Channeled Obsidian Forge Citadel — Tapered volcanic bastion, molten channels, recessed gatehouse & asymmetric smelter stack.
// Rig: static_diorama | Archetype: nature_structure | Scale: 8–10m heroic diorama citadel.

export const meta = {
    id: 'obsidian_forge_citadel',
    name: 'Magma-Channeled Obsidian Forge Citadel',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['citadel', 'forge', 'obsidian', 'magma', 'volcanic', 'fortress', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_ember', options: ['obsidian_ember', 'basalt_gold', 'ash_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        citadelHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        bastionWidth: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        hasForgeStack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Forge Citadel',
            values: { colorway: 'obsidian_ember', accentColor: '', citadelHeight: 1.0, bastionWidth: 5.6, hasForgeStack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Basalt Outpost',
            values: { colorway: 'basalt_gold', accentColor: '', citadelHeight: 0.85, bastionWidth: 4.8, hasForgeStack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Magma Stronghold',
            values: { colorway: 'obsidian_ember', accentColor: '#FF6A00', citadelHeight: 1.2, bastionWidth: 6.4, hasForgeStack: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Eruption Forge',
            values: { colorway: 'ash_crimson', accentColor: '#FF4500', citadelHeight: 1.05, bastionWidth: 5.6, hasForgeStack: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Spire Bastion (No Stack)',
            values: { colorway: 'basalt_gold', accentColor: '#FF9E2C', citadelHeight: 1.15, bastionWidth: 5.2, hasForgeStack: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['volcanic_obsidian_bridge', 'magma_crucible_anvil', 'basalt_lava_watchtower', 'ember_runestone_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeSubdividedSheet, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_ember', 'basalt_gold', 'ash_crimson'], 'obsidian_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const citadelHeight = clamp(options.citadelHeight, 0.85, 1.2, 1.0);
    const bastionWidth = clamp(options.bastionWidth, 4.8, 6.4, 5.6);
    const hasForgeStack = options.hasForgeStack !== undefined ? Boolean(options.hasForgeStack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, citadelHeight, bastionWidth, hasForgeStack, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_ember: { obsidian: '#22252E', basalt: '#3B3F4A', bronze: '#C4843E', iron: '#2C3038', banner: '#A82E38', glow: '#FF6B1A' },
        basalt_gold: { obsidian: '#2B303B', basalt: '#474C57', bronze: '#D4A24C', iron: '#343A44', banner: '#8C3A2B', glow: '#FF9E2C' },
        ash_crimson: { obsidian: '#1E1D24', basalt: '#3D373D', bronze: '#B56345', iron: '#29262E', banner: '#C93B4B', glow: '#FF4518' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_ember;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (bastionWidth + 2.4) * S,
        plinthH: 0.62 * S,
        plinthD: (bastionWidth + 2.2) * S,
        terraceW: (bastionWidth + 0.96) * S,
        terraceH: 0.46 * S,
        terraceD: (bastionWidth + 0.86) * S,
        bastionW: bastionWidth * S,
        bastionH: 2.85 * S * (0.85 + 0.15 * citadelHeight),
        bastionD: (bastionWidth - 0.35) * S,
        keepW: (bastionWidth * 0.56) * S,
        keepH: 3.95 * S * citadelHeight,
        keepD: (bastionWidth * 0.52) * S,
        crownH: 1.45 * S * citadelHeight,
        rCrucibleTop: 0.72 * S,
        rCrucibleBot: 0.50 * S,
        rStackBase: 0.66 * S,
        rStackTop: 0.42 * S,
        stackH: (4.95 * citadelHeight) * S
    });

    const matObsidian = makeMat('mat_citadel_obsidian', 'primary_surface', {
        color: pal.obsidian, roughness: 0.34, metalness: 0.14, microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBasalt = makeMat('mat_citadel_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.02, microKind: 'stone',
        aoBottom: 0.56, weathering: 'subtle'
    });
    const matBronze = makeMat('mat_citadel_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_citadel_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.84
    });
    const matBanner = makeMat('mat_citadel_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matMagma = makeMat('mat_citadel_magma', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.45, pulseAmpRange: [0.85, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_ember;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_citadel_obsidian) matByName.mat_citadel_obsidian.color.set(p.obsidian);
        if (matByName.mat_citadel_basalt) matByName.mat_citadel_basalt.color.set(p.basalt);
        if (matByName.mat_citadel_bronze) matByName.mat_citadel_bronze.color.set(p.bronze);
        if (matByName.mat_citadel_iron) matByName.mat_citadel_iron.color.set(p.iron);
        if (matByName.mat_citadel_banner) matByName.mat_citadel_banner.color.set(p.banner);
        if (matByName.mat_citadel_magma) {
            matByName.mat_citadel_magma.color.set(g);
            setDayEmissive(matByName.mat_citadel_magma, g, 0.45);
            setNightEmissive(matByName.mat_citadel_magma, g, 1.75);
        }
    });

    // 1. Stepped Volcanic Plinth, Magma Moat Channels & Front Causeway
    const plinth = markNamedPart(makeMesh('citadel_volcanic_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.16 * S, 2, 2.45, 0.90)), matBasalt));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const terraceBaseY = L.plinthH - 0.03 * S;
    const terrace = markNamedPart(makeMesh('citadel_upper_terrace', bakeConvexEdgeHighlight(makeRoundedBox(L.terraceW, L.terraceH, L.terraceD, 0.10 * S, 2, 2.5, 0.94)), matBasalt));
    terrace.position.set(0, terraceBaseY + L.terraceH * 0.5, 0);
    animGroup.add(terrace);

    const moatY = L.plinthH + 0.03 * S;
    const moatOffsetZ = L.terraceD * 0.5 + 0.28 * S;
    const moatOffsetX = L.terraceW * 0.5 + 0.28 * S;
    const moatTroughFB = makeRoundedBox(L.terraceW + 0.88 * S, 0.12 * S, 0.44 * S, 0.03 * S, 1, 2.5);
    const moatLavaFB = makeRoundedBox(L.terraceW + 0.64 * S, 0.07 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const trough = makeMesh(`citadel_moat_trough_${sz > 0 ? 'f' : 'b'}`, moatTroughFB, matIron);
        trough.position.set(0, moatY, sz * moatOffsetZ);
        const lava = makeMesh(`citadel_moat_lava_${sz > 0 ? 'f' : 'b'}`, moatLavaFB, matMagma, false);
        lava.position.set(0, moatY + 0.045 * S, sz * moatOffsetZ);
        animGroup.add(trough, lava);
    }
    moatTroughFB.dispose(); moatLavaFB.dispose();

    const moatTroughLR = makeRoundedBox(0.44 * S, 0.14 * S, L.terraceD + 0.18 * S, 0.03 * S, 1, 2.5);
    const moatLavaLR = makeRoundedBox(0.24 * S, 0.09 * S, L.terraceD + 0.12 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const trough = makeMesh(`citadel_moat_trough_${sx > 0 ? 'l' : 'r'}`, moatTroughLR, matIron);
        trough.position.set(sx * moatOffsetX, moatY + 0.015 * S, 0);
        const lava = makeMesh(`citadel_moat_lava_${sx > 0 ? 'l' : 'r'}`, moatLavaLR, matMagma, false);
        lava.position.set(sx * moatOffsetX, moatY + 0.06 * S, 0);
        animGroup.add(trough, lava);
    }
    moatTroughLR.dispose(); moatLavaLR.dispose();

    const bridgeY = terraceBaseY + L.terraceH * 0.52;
    const bridgeDeck = markNamedPart(makeMesh('citadel_causeway_bridge', bakeConvexEdgeHighlight(makeRoundedBox(1.88 * S, 0.34 * S, 1.32 * S, 0.06 * S, 2, 2.5)), matObsidian));
    bridgeDeck.position.set(0, bridgeY, L.terraceD * 0.5 + 0.24 * S);
    animGroup.add(bridgeDeck);
    const bridgeCurbGeo = makeRoundedBox(0.18 * S, 0.22 * S, 1.24 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const curb = makeMesh(`citadel_bridge_curb_${sx > 0 ? 'l' : 'r'}`, bridgeCurbGeo, matBronze);
        curb.position.set(sx * 0.84 * S, bridgeY + 0.22 * S, L.terraceD * 0.5 + 0.24 * S);
        animGroup.add(curb);
    }
    bridgeCurbGeo.dispose();

    // 2. Primary Lower Obsidian Bastion & 4 Corner Buttress Towers
    const bastionBaseY = terraceBaseY + L.terraceH - 0.03 * S;
    const bastion = markNamedPart(makeMesh('citadel_lower_bastion', bakeConvexEdgeHighlight(makeRoundedBox(L.bastionW, L.bastionH, L.bastionD, 0.12 * S, 2, 2.55, 0.90)), matObsidian));
    bastion.position.set(0, bastionBaseY + L.bastionH * 0.5, 0);
    animGroup.add(bastion);

    const bastionTopY = bastionBaseY + L.bastionH;
    const cornice = markNamedPart(makeMesh('citadel_bastion_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.bastionW * 0.96, 0.28 * S, L.bastionD * 0.96, 0.06 * S, 2, 2.5)), matBronze));
    cornice.position.set(0, bastionTopY - 0.08 * S, 0);
    animGroup.add(cornice);

    const towerW = 1.24 * S;
    const towerH = L.bastionH + 0.72 * S;
    const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(towerW, towerH, towerW, 0.10 * S, 2, 2.55, 0.84));
    const towerCollarGeo = makeRoundedBox(towerW * 0.94, 0.20 * S, towerW * 0.94, 0.04 * S, 1, 2.5);
    const towerCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(towerW * 0.56, 0.88 * S, 4)));
    towerCapGeo.rotateY(Math.PI * 0.25);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tx = sx * (L.bastionW * 0.45);
            const tz = sz * (L.bastionD * 0.44);
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const tMesh = makeMesh(`citadel_corner_tower_${tag}`, towerGeo, matObsidian);
            tMesh.position.set(tx, bastionBaseY + towerH * 0.5 - 0.02 * S, tz);
            const tCollar = makeMesh(`citadel_tower_collar_${tag}`, towerCollarGeo, matBronze);
            tCollar.position.set(tx, bastionBaseY + towerH - 0.08 * S, tz);
            const tCap = makeMesh(`citadel_tower_cap_${tag}`, towerCapGeo, matIron);
            tCap.position.set(tx, bastionBaseY + towerH + 0.36 * S, tz);
            animGroup.add(tMesh, tCollar, tCap);
        }
    }
    towerGeo.dispose(); towerCollarGeo.dispose(); towerCapGeo.dispose();

    const merlonGeo = makeRoundedBox(0.42 * S, 0.34 * S, 0.26 * S, 0.04 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        for (const mx of [-1.05 * S, 0, 1.05 * S]) {
            const m = makeMesh(`citadel_merlon_${sz > 0 ? 'f' : 'b'}_${mx.toFixed(1)}`, merlonGeo, matObsidian);
            m.position.set(mx, bastionTopY + 0.16 * S, sz * (L.bastionD * 0.45));
            animGroup.add(m);
        }
    }
    merlonGeo.dispose();

    // 3. Recessed Front Gatehouse (+Z), Iron Portcullis & 512px Forge Crest
    const gateW = 2.08 * S, gateH = 2.18 * S, gateD = 0.62 * S;
    const gateZ = L.bastionD * 0.5 + 0.08 * S;
    const gateFrame = markNamedPart(makeMesh('citadel_gate_vestibule', makeRecessedPanel(gateW, gateH, gateD, 0.26 * S, 0.40 * S, 0.04 * S), matIron));
    gateFrame.position.set(0, bastionBaseY + gateH * 0.5 - 0.02 * S, gateZ);
    animGroup.add(gateFrame);

    const hearthGlow = makeMesh('citadel_gate_hearth_glow', makeRoundedBox(gateW - 0.62 * S, gateH - 0.62 * S, 0.08 * S, 0.02 * S, 1, 2.5), matMagma, false);
    hearthGlow.position.set(0, bastionBaseY + gateH * 0.5 - 0.02 * S, gateZ - 0.10 * S);
    animGroup.add(hearthGlow);

    const barGeo = makeRoundedBox(0.08 * S, gateH - 0.56 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    for (const bx of [-0.46 * S, 0, 0.46 * S]) {
        const bar = makeMesh(`citadel_portcullis_v_${bx.toFixed(2)}`, barGeo, matIron);
        bar.position.set(bx, bastionBaseY + gateH * 0.5 - 0.02 * S, gateZ + 0.08 * S);
        animGroup.add(bar);
    }
    barGeo.dispose();
    const hBarGeo = makeRoundedBox(gateW - 0.52 * S, 0.08 * S, 0.09 * S, 0.02 * S, 1, 2.5);
    for (const by of [0.68 * S, 1.38 * S]) {
        const hBar = makeMesh(`citadel_portcullis_h_${by.toFixed(2)}`, hBarGeo, matIron);
        hBar.position.set(0, bastionBaseY + by, gateZ + 0.10 * S);
        animGroup.add(hBar);
    }
    hBarGeo.dispose();

    const gateLintel = markNamedPart(makeMesh('citadel_gate_lintel', bakeConvexEdgeHighlight(makeRoundedBox(gateW + 0.46 * S, 0.54 * S, 0.72 * S, 0.06 * S, 2, 2.5)), matObsidian));
    gateLintel.position.set(0, bastionBaseY + gateH + 0.16 * S, gateZ + 0.04 * S);
    animGroup.add(gateLintel);

    const matCrest = makeCanvasDecal('mat_citadel_forge_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.76, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.24, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#1E2028';
        ctx2d.fillRect(w * 0.34, h * 0.44, w * 0.32, h * 0.14);
        ctx2d.fillStyle = pal.bronze;
        ctx2d.font = 'bold 52px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FORGE', w * 0.5, h * 0.92, w - 72);
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.22, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
    mountSurfaceDecal('citadel_lintel_crest_decal', gateLintel, matCrest, [0.86 * S, 0.42 * S], { face: '+z', surfaceOffset: 0.016 * S, parent: animGroup });

    // Rear (-Z) Slag Sluice Arch & Magma Spillway for rich back_34 detail
    const rearSluice = markNamedPart(makeMesh('citadel_rear_sluice', makeRecessedPanel(1.56 * S, 1.52 * S, 0.44 * S, 0.22 * S, 0.28 * S, 0.04 * S), matIron));
    rearSluice.position.set(0, bastionBaseY + 0.78 * S, -(L.bastionD * 0.5 + 0.04 * S));
    rearSluice.rotation.y = Math.PI;
    const rearSpill = makeMesh('citadel_rear_magma_spill', makeRoundedBox(0.56 * S, 0.82 * S, 0.56 * S, 0.04 * S, 1, 2.5), matMagma, false);
    rearSpill.position.set(0, bastionBaseY + 0.26 * S, -(L.bastionD * 0.5 + 0.30 * S));
    rearSpill.rotation.x = -0.35;
    animGroup.add(rearSluice, rearSpill);

    // 4. Upper Obsidian Forge Keep, Vertical Magma Channels & Summit Crucible
    const keepBaseY = bastionTopY - 0.06 * S;
    const keep = markNamedPart(makeMesh('citadel_upper_keep', bakeConvexEdgeHighlight(makeRoundedBox(L.keepW, L.keepH, L.keepD, 0.14 * S, 2, 2.55, 0.82)), matObsidian));
    keep.position.set(0, keepBaseY + L.keepH * 0.5, 0);
    animGroup.add(keep);

    const keepBandGeo = makeRoundedBox(1, 0.22 * S, 1, 0.04 * S, 1, 2.5);
    for (const [bi, frac] of [[1, 0.34], [2, 0.68]]) {
        const tScale = 1 - 0.18 * frac;
        const band = makeMesh(`citadel_keep_band_${bi}`, keepBandGeo, matBronze);
        band.scale.set(L.keepW * tScale + 0.18 * S, 1, L.keepD * tScale + 0.18 * S);
        band.position.set(0, keepBaseY + L.keepH * frac, 0);
        animGroup.add(band);
    }
    keepBandGeo.dispose();

    const chanFrameGeo = makeRoundedBox(0.46 * S, L.keepH * 0.86, 0.18 * S, 0.04 * S, 1, 2.5, 0.86);
    const chanLavaGeo = makeRoundedBox(0.20 * S, L.keepH * 0.84, 0.10 * S, 0.02 * S, 1, 2.5, 0.86);
    const keepTiltZ = Math.atan2(L.keepD * 0.5 * 0.18, L.keepH);
    const keepTiltX = Math.atan2(L.keepW * 0.5 * 0.18, L.keepH);
    for (const [ci, cx, cz, ry, tilt] of [
        [1, 0, L.keepD * 0.455 + 0.04 * S, 0, -keepTiltZ],
        [2, 0, -(L.keepD * 0.455 + 0.04 * S), Math.PI, -keepTiltZ],
        [3, L.keepW * 0.455 + 0.04 * S, 0, Math.PI * 0.5, -keepTiltX],
        [4, -(L.keepW * 0.455 + 0.04 * S), 0, -Math.PI * 0.5, -keepTiltX]
    ]) {
        const cf = makeMesh(`citadel_magma_channel_frame_${ci}`, chanFrameGeo, matIron);
        cf.position.set(cx, keepBaseY + L.keepH * 0.48, cz);
        cf.rotation.set(0, ry, 0);
        cf.rotateX(tilt);
        const cl = makeMesh(`citadel_magma_channel_vein_${ci}`, chanLavaGeo, matMagma, false);
        cl.position.set(cx + Math.sin(ry) * 0.06 * S, keepBaseY + L.keepH * 0.48, cz + Math.cos(ry) * 0.06 * S);
        cl.rotation.set(0, ry, 0);
        cl.rotateX(tilt);
        animGroup.add(cf, cl);
    }
    chanFrameGeo.dispose(); chanLavaGeo.dispose();

    const keepTopY = keepBaseY + L.keepH;
    const crownCollar = markNamedPart(makeMesh('citadel_crown_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.keepW * 0.88, 0.34 * S, L.keepD * 0.88, 0.06 * S, 2, 2.5)), matBronze));
    crownCollar.position.set(0, keepTopY - 0.06 * S, 0);
    animGroup.add(crownCollar);

    const hornGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, L.crownH, 0.38 * S, 0.06 * S, 1, 2.5, 0.32));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const horn = makeMesh(`citadel_crown_horn_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hornGeo, matObsidian);
            horn.position.set(sx * (L.keepW * 0.34), keepTopY + L.crownH * 0.46, sz * (L.keepD * 0.34));
            horn.rotation.set(sz * 0.16, 0, -sx * 0.16);
            animGroup.add(horn);
        }
    }
    hornGeo.dispose();

    const cruciblePts = [
        [0, 0], [L.rCrucibleBot, 0], [L.rCrucibleTop, 0.56 * S],
        [L.rCrucibleTop * 1.08, 0.72 * S], [L.rCrucibleTop * 0.86, 0.76 * S],
        [L.rCrucibleBot * 0.82, 0.38 * S], [0, 0.38 * S]
    ];
    const crucibleGeo = makeLatheProfile(cruciblePts, 10, null, 40);
    const crucible = markNamedPart(makeMesh('citadel_summit_crucible', crucibleGeo, matIron));
    crucible.position.set(0, keepTopY + 0.04 * S, 0);
    animGroup.add(crucible);
    crucibleGeo.dispose();

    const poolGeo = new THREE.CylinderGeometry(L.rCrucibleTop * 0.80, L.rCrucibleBot * 0.78, 0.16 * S, 10);
    const summitPool = markNamedPart(makeMesh('citadel_summit_magma_pool', poolGeo, matMagma, false));
    summitPool.position.set(0, keepTopY + 0.56 * S, 0);
    animGroup.add(summitPool);
    poolGeo.dispose();

    // 5. Asymmetric War Banner (-X Flank)
    const bannerX = -(L.bastionW * 0.52);
    const bannerTopY = bastionTopY - 0.38 * S;
    makeStrutBetween('citadel_banner_rod', [bannerX + 0.24 * S, bannerTopY, 0.55 * S], [bannerX - 0.52 * S, bannerTopY, 0.55 * S], 0.045 * S, matBronze, { parent: animGroup, embed: 0.04 * S });
    const bannerGeo = makeSubdividedSheet(0.68 * S, 1.48 * S, 0.04 * S, { segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72, pleatAmp: 0.035 * S, pleatCount: 2, centered: false });
    const bannerMesh = markNamedPart(makeMesh('citadel_forge_banner', bannerGeo, matBanner));
    bannerMesh.position.set(bannerX - 0.30 * S, bannerTopY - 0.04 * S, 0.55 * S);
    bannerMesh.rotation.y = -Math.PI * 0.5;
    animGroup.add(bannerMesh);
    bannerGeo.dispose();

    // 6. Hero Asymmetric Side Forge Smelter Stack & Crucible Vat (+X Flank, toggled by hasForgeStack)
    if (hasForgeStack) {
        const stackX = L.bastionW * 0.44 + 0.44 * S;
        const stackZ = -0.35 * S;
        const stackPts = [
            [0, 0], [L.rStackBase, 0], [L.rStackBase * 0.92, L.stackH * 0.35],
            [L.rStackTop * 1.12, L.stackH * 0.78], [L.rStackTop, L.stackH * 0.90],
            [L.rStackTop * 1.24, L.stackH], [L.rStackTop * 0.78, L.stackH],
            [L.rStackTop * 0.72, L.stackH * 0.86], [0, L.stackH * 0.86]
        ];
        const stackGeo = makeLatheProfile(stackPts, 10, null, 35);
        const stackMesh = markNamedPart(makeMesh('forge_smelter_stack', stackGeo, matIron));
        stackMesh.position.set(stackX, bastionBaseY - 0.04 * S, stackZ);
        animGroup.add(stackMesh);
        stackGeo.dispose();

        const stackGlowGeo = new THREE.CylinderGeometry(L.rStackTop * 0.70, L.rStackTop * 0.64, 0.14 * S, 8);
        const stackGlow = makeMesh('forge_stack_furnace_glow', stackGlowGeo, matMagma, false);
        stackGlow.position.set(stackX, bastionBaseY + L.stackH - 0.24 * S, stackZ);
        animGroup.add(stackGlow);
        stackGlowGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(L.rStackBase * 0.86, 0.075 * S, 6, 12);
        ringGeo.rotateX(Math.PI * 0.5);
        for (const [ri, frac, sc] of [[1, 0.26, 1.02], [2, 0.56, 0.86], [3, 0.82, 0.74]]) {
            const ring = makeMesh(`forge_stack_ring_${ri}`, ringGeo, matBronze);
            ring.scale.set(sc, 1, sc);
            ring.position.set(stackX, bastionBaseY + L.stackH * frac, stackZ);
            animGroup.add(ring);
        }
        ringGeo.dispose();

        makeStrutBetween('forge_conduit_upper', [L.keepW * 0.42, keepBaseY + L.keepH * 0.52, stackZ], [stackX, bastionBaseY + L.stackH * 0.74, stackZ], 0.16 * S, matBronze, { parent: animGroup, embed: 0.10 * S });
        makeStrutBetween('forge_conduit_lower', [L.bastionW * 0.42, bastionBaseY + L.bastionH * 0.68, stackZ], [stackX, bastionBaseY + L.stackH * 0.36, stackZ], 0.14 * S, matIron, { parent: animGroup, embed: 0.10 * S });

        const vatMesh = markNamedPart(makeMesh('forge_overflow_vat', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.68 * S, 0.96 * S, 0.08 * S, 2, 2.5, 1.08)), matIron));
        vatMesh.position.set(stackX, bastionBaseY + 0.32 * S, stackZ + 0.92 * S);
        const vatLava = makeMesh('forge_vat_magma', makeRoundedBox(0.72 * S, 0.12 * S, 0.72 * S, 0.03 * S, 1, 2.5), matMagma, false);
        vatLava.position.set(stackX, bastionBaseY + 0.66 * S, stackZ + 0.92 * S);
        animGroup.add(vatMesh, vatLava);
        makeStrutBetween('forge_magma_chute', [stackX, bastionBaseY + 1.38 * S, stackZ + 0.25 * S], [stackX, bastionBaseY + 0.66 * S, stackZ + 0.92 * S], 0.11 * S, matMagma, { parent: animGroup, embed: 0.06 * S, shadow: false });
    }

    // 7. Plinth-Clamped Braziers & Faceted Volcanic Rocks
    const brazierBaseGeo = makeRoundedBox(0.56 * S, 0.72 * S, 0.56 * S, 0.06 * S, 1, 2.5, 0.84);
    const brazierBowlGeo = makeRoundedBox(0.72 * S, 0.22 * S, 0.72 * S, 0.05 * S, 1, 2.5, 1.12);
    const brazierEmberGeo = makeSmoothBlob(0.22 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleY: 0.75 });
    for (const [bi, rx] of [[1, -0.34], [2, 0.34]]) {
        const bGroup = makeMesh(`citadel_brazier_pedestal_${bi}`, brazierBaseGeo, matObsidian);
        placeOnPlinth(bGroup, plinth, { xRatio: rx, zRatio: 0.84, margin: 0.28 * S, embed: 0.04 * S });
        animGroup.add(bGroup);
        const bowl = makeMesh(`citadel_brazier_bowl_${bi}`, brazierBowlGeo, matBronze);
        bowl.position.set(bGroup.position.x, bGroup.position.y + 0.44 * S, bGroup.position.z);
        const ember = makeMesh(`citadel_brazier_ember_${bi}`, brazierEmberGeo, matMagma, false);
        ember.position.set(bGroup.position.x, bGroup.position.y + 0.58 * S, bGroup.position.z);
        animGroup.add(bowl, ember);
    }
    brazierBaseGeo.dispose(); brazierBowlGeo.dispose(); brazierEmberGeo.dispose();

    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.46 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.25, scaleY: 0.74, scaleZ: 1.05 })));
    for (const [ri, rx, rz, sc] of [
        [1, -0.82, 0.78, 1.0],
        [2, 0.82, 0.76, 0.88],
        [3, -0.80, -0.78, 1.12],
        [4, 0.78, -0.80, 0.94]
    ]) {
        const rock = makeMesh(`citadel_basalt_rock_${ri}`, rockGeo, matBasalt);
        rock.scale.setScalar(sc);
        rock.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        placeOnPlinth(rock, plinth, { xRatio: rx, zRatio: rz, margin: 0.24 * S, embed: 0.08 * S });
        animGroup.add(rock);
    }
    rockGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, terraceBaseY + L.terraceH, L.terraceD * 0.5 + 0.90 * S], [0, 0, 0], { accepts: ['prop_small', 'character_rider'] });
    addSocket('roof_mount', animGroup, [0, keepTopY + 0.84 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    if (hasForgeStack) {
        addSocket('forge_exhaust', animGroup, [L.bastionW * 0.44 + 0.44 * S, bastionBaseY + L.stackH + 0.15 * S, -0.35 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });
    }

    addAutoCollider([plinth, terrace, bastion], { name: 'col_citadel_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([keep, crownCollar, crucible], { name: 'col_citadel_keep', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}