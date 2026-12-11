// Asset: medieval_castle_gatehouse | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Twin-tower fortified vinyl-chibi castle gatehouse with articulated sliding portcullis,
// vaulted archway, asymmetric timber bartizan, skinned heraldic banner, and night braziers.

export const meta = {
    id: 'medieval_castle_gatehouse',
    name: 'Medieval Castle Gatehouse',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'articulated_portcullis', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'castle', 'gatehouse', 'fortress', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_limestone', options: ['royal_limestone', 'iron_keep', 'sunstone_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.2, step: 0.3 },
        hasSpireRoofs: { type: 'boolean', group: 'structure', default: true },
        portcullisOpen: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Gatehouse',
            values: { colorway: 'royal_limestone', accentColor: '', towerHeight: 5.2, hasSpireRoofs: true, portcullisOpen: 0.25, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Border Outpost',
            values: { colorway: 'royal_limestone', accentColor: '', towerHeight: 4.4, hasSpireRoofs: false, portcullisOpen: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Sunstone Citadel',
            values: { colorway: 'sunstone_citadel', accentColor: '', towerHeight: 6.2, hasSpireRoofs: true, portcullisOpen: 0.5, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Watch Keep',
            values: { colorway: 'iron_keep', accentColor: '#FF9E2C', towerHeight: 5.5, hasSpireRoofs: true, portcullisOpen: 0.75, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Flat Battlement Keep',
            values: { colorway: 'iron_keep', accentColor: '#C93B4B', towerHeight: 5.2, hasSpireRoofs: false, portcullisOpen: 0.25, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['medieval_stone_watchtower', 'medieval_curtain_wall', 'medieval_wooden_drawbridge', 'golden_medieval_tavern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, bindAutoSkinByAxis,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_limestone', 'iron_keep', 'sunstone_citadel'], 'royal_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.4, 6.2, 5.2);
    const hasSpireRoofs = options.hasSpireRoofs !== undefined ? Boolean(options.hasSpireRoofs) : true;
    const portcullisOpen = clamp(options.portcullisOpen, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasSpireRoofs, portcullisOpen, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_limestone: { stone: '#868E99', trim: '#626A75', roof: '#2E568A', banner: '#C93B4B', timber: '#7A502E', glow: '#FF9E2C' },
        iron_keep: { stone: '#666E7A', trim: '#474E59', roof: '#3B424D', banner: '#9E2A3A', timber: '#5B3A22', glow: '#FF8C24' },
        sunstone_citadel: { stone: '#C4A882', trim: '#9A7D5B', roof: '#8E323C', banner: '#2F6FD6', timber: '#6E4726', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 7.4 * S,
        plinthH: 0.28 * S,
        plinthD: 4.7 * S,
        towerX: 2.08 * S,
        towerH: towerHeight * S,
        rTowerBase: 1.24 * S,
        rTowerBot: 1.08 * S,
        rTowerTop: 0.98 * S,
        rCorbelTop: 1.16 * S,
        parapetH: 0.62 * S,
        spireH: 2.05 * S,
        rSpire: 1.28 * S,
        archClearW: 2.04 * S,
        archSpringY: 1.55 * S,
        rArch: 1.02 * S,
        bridgeW: 3.65 * S,
        bridgeD: 2.48 * S,
        guardH: (towerHeight * 0.36) * S,
        portcullisW: 1.96 * S,
        portcullisH: 2.28 * S,
        portcullisTravel: 1.42 * S,
        roofSag: Math.max(0.08, roleProfile.roofSag || 0.10) * S,
        hasSpireRoofs
    });

    const matStone = makeMat('mat_gate_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matTrim = makeMat('mat_gate_trim', 'secondary_trim', { color: pal.trim, roughness: 0.84, metalness: 0.03, microKind: 'stone' });
    const matTimber = makeMat('mat_gate_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matRoof = makeMat('mat_gate_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matBanner = makeMat('mat_gate_banner', 'cloth_accent', { color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matIron = makeMat('mat_gate_iron', 'metal_hardware', { color: '#383E48', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_gate_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGrass = makeMat('mat_gate_grass', 'primary_surface', { color: '#56A846', roughness: 0.86, metalness: 0.02 });
    const matGlow = makeMat('mat_gate_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
        if (matByName.mat_gate_timber) matByName.mat_gate_timber.color.set(p.timber);
        if (matByName.mat_gate_roof) matByName.mat_gate_roof.color.set(p.roof);
        if (matByName.mat_gate_banner) matByName.mat_gate_banner.color.set(p.banner);
        if (matByName.mat_gate_glow) {
            matByName.mat_gate_glow.color.set(g);
            setDayEmissive(matByName.mat_gate_glow, g, 0.24);
            setNightEmissive(matByName.mat_gate_glow, g, 1.55);
        }
    });

    const baseY = L.plinthH - 0.02 * S;

    // 1. Stepped Plinth & Causeway
    const plinth = markNamedPart(makeMesh('gatehouse_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matTrim));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const causeway = makeMesh('gatehouse_causeway', makeRoundedBox(L.archClearW + 0.36 * S, 0.07 * S, L.plinthD - 0.28 * S, 0.02 * S, 2, 2.5), matStone);
    causeway.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(causeway);

    // 2. Twin Flanking Tapered Bastion Towers
    const shaftPts = [
        [0, 0],
        [L.rTowerBase, 0],
        [L.rTowerBase, 0.22 * S],
        [L.rTowerBot, 0.88 * S],
        [L.rTowerBot * 0.96, L.towerH * 0.50],
        [L.rTowerTop, L.towerH - 0.42 * S],
        [L.rCorbelTop, L.towerH - 0.08 * S],
        [L.rCorbelTop, L.towerH],
        [0, L.towerH]
    ];
    const towerShaftGeo = makeLatheProfile(shaftPts, 16, null, 34);

    const beltPts = [
        [0, 0],
        [L.rTowerBot + 0.06 * S, 0],
        [L.rTowerBot + 0.06 * S, 0.16 * S],
        [0, 0.16 * S]
    ];
    const beltGeo = makeLatheProfile(beltPts, 16, null, 30);

    const parapetPts = [
        [0, 0],
        [L.rCorbelTop - 0.04 * S, 0],
        [L.rCorbelTop - 0.04 * S, L.parapetH],
        [L.rCorbelTop - 0.24 * S, L.parapetH],
        [L.rCorbelTop - 0.24 * S, 0.12 * S],
        [0, 0.12 * S]
    ];
    const parapetGeo = makeLatheProfile(parapetPts, 16, null, 32);

    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.34 * S, 0.24 * S, 0.03 * S, 2, 2.5));

    const spirePts = [
        [0, 0],
        [L.rSpire, 0],
        [L.rSpire * 0.84, L.spireH * 0.24],
        [L.rSpire * 0.56, L.spireH * 0.56],
        [L.rSpire * 0.24, L.spireH * 0.84],
        [0.05 * S, L.spireH],
        [0, L.spireH]
    ];
    const spireGeo = makeLatheProfile(spirePts, 16, null, 28);

    const finialPts = [
        [0, 0], [0.11 * S, 0], [0.06 * S, 0.14 * S], [0.10 * S, 0.24 * S], [0.04 * S, 0.36 * S], [0.015 * S, 0.52 * S], [0, 0.52 * S]
    ];
    const finialGeo = makeLatheProfile(finialPts, 10, null, 32);

    const slitFrameGeo = makeRecessedPanel(0.34 * S, 0.86 * S, 0.18 * S, 0.07 * S, 0.10 * S, 0.016 * S);
    const slitGlowGeo = makeRoundedBox(0.18 * S, 0.68 * S, 0.04 * S, 0.01 * S, 1, 2.5);

    const towerNodes = [];
    const towerTopY = baseY + L.towerH;
    for (const [ti, sx] of [-1, 1].entries()) {
        const tag = sx > 0 ? 'l' : 'r';
        const tx = sx * L.towerX;
        const tMesh = markNamedPart(makeMesh(`gatehouse_tower_${tag}`, towerShaftGeo, matStone));
        tMesh.position.set(tx, baseY, 0);
        animGroup.add(tMesh);
        towerNodes.push(tMesh);

        const belt = makeMesh(`tower_belt_${tag}`, beltGeo, matTrim);
        belt.position.set(tx, baseY + L.towerH * 0.48, 0);
        animGroup.add(belt);

        const parapet = makeMesh(`tower_parapet_${tag}`, parapetGeo, matTrim);
        parapet.position.set(tx, towerTopY - 0.04 * S, 0);
        animGroup.add(parapet);

        const merlonCount = 8;
        const rMerlon = L.rCorbelTop - 0.14 * S;
        for (let m = 0; m < merlonCount; m++) {
            const ang = (m / merlonCount) * Math.PI * 2 + Math.PI / 8;
            const mer = makeMesh(`tower_merlon_${tag}_${m + 1}`, merlonGeo, matStone);
            mer.position.set(tx + Math.sin(ang) * rMerlon, towerTopY + L.parapetH + 0.12 * S, Math.cos(ang) * rMerlon);
            mer.rotation.y = ang;
            animGroup.add(mer);
        }

        // Front and rear arrow-slit windows on each tower
        const slitY = baseY + L.towerH * 0.68;
        const rAtSlit = L.rTowerTop + 0.02 * S;
        for (const [si, sz, ry] of [[1, 1, 0], [2, -1, Math.PI]]) {
            const sf = makeMesh(`tower_slit_${tag}_${si}`, slitFrameGeo, matTrim);
            sf.position.set(tx, slitY, sz * rAtSlit);
            sf.rotation.y = ry;
            const sg = makeMesh(`tower_slit_glow_${tag}_${si}`, slitGlowGeo, matGlow, false);
            sg.position.set(tx, slitY, sz * (rAtSlit + 0.02 * S));
            sg.rotation.y = ry;
            animGroup.add(sf, sg);
        }

        if (L.hasSpireRoofs) {
            const sp = markNamedPart(makeMesh(`tower_spire_${tag}`, spireGeo, matRoof));
            sp.position.set(tx, towerTopY + L.parapetH - 0.08 * S, 0);
            const fin = makeMesh(`tower_finial_${tag}`, finialGeo, matBrass);
            fin.position.set(tx, towerTopY + L.parapetH + L.spireH - 0.12 * S, 0);
            animGroup.add(sp, fin);
        }
    }
    towerShaftGeo.dispose();
    beltGeo.dispose();
    parapetGeo.dispose();
    merlonGeo.dispose();
    spireGeo.dispose();
    finialGeo.dispose();
    slitFrameGeo.dispose();
    slitGlowGeo.dispose();

    // 3. Central Vaulted Archway & Upper Guardroom Bridge
    const pierW = 0.82 * S;
    const pierH = L.archSpringY + L.rArch * 0.25;
    const pierGeo = makeRoundedBox(pierW, pierH, L.bridgeD, 0.05 * S, 2, 2.5);
    const pierX = L.archClearW * 0.5 + pierW * 0.5 - 0.02 * S;
    for (const sx of [-1, 1]) {
        const pier = makeMesh(`arch_pier_${sx > 0 ? 'l' : 'r'}`, pierGeo, matStone);
        pier.position.set(sx * pierX, baseY + pierH * 0.5, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const archHeaderH = L.rArch + 0.58 * S;
    const archHalfW = L.bridgeW * 0.5;
    const archPts = [[-archHalfW, 0], [-L.rArch, 0]];
    const archSteps = 12;
    for (let k = 0; k <= archSteps; k++) {
        const a = Math.PI - (k / archSteps) * Math.PI;
        archPts.push([Math.cos(a) * L.rArch, Math.sin(a) * L.rArch]);
    }
    archPts.push([archHalfW, 0], [archHalfW, archHeaderH], [-archHalfW, archHeaderH]);
    const archBlockGeo = makeBeveledExtrude(archPts, L.bridgeD - 0.08 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.02 * S });
    const archBlock = markNamedPart(makeMesh('gatehouse_arch_vault', archBlockGeo, matStone));
    archBlock.position.set(0, baseY + L.archSpringY, 0);
    animGroup.add(archBlock);
    archBlockGeo.dispose();

    // Decorative front & rear protruding stone arch surround voussoirs
    const voussoirPts = [[-L.rArch - 0.22 * S, 0], [-L.rArch + 0.02 * S, 0]];
    for (let k = 0; k <= 10; k++) {
        const a = Math.PI - (k / 10) * Math.PI;
        voussoirPts.push([Math.cos(a) * (L.rArch - 0.02 * S), Math.sin(a) * (L.rArch - 0.02 * S)]);
    }
    voussoirPts.push([L.rArch + 0.22 * S, 0]);
    for (let k = 0; k <= 10; k++) {
        const a = (k / 10) * Math.PI;
        voussoirPts.push([Math.cos(a) * (L.rArch + 0.22 * S), Math.sin(a) * (L.rArch + 0.22 * S)]);
    }
    const voussoirGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(voussoirPts, 0.16 * S, 0.024 * S, { axis: 'z', cornerRadius: 0.016 * S }));
    for (const sz of [-1, 1]) {
        const vRing = makeMesh(`arch_voussoir_${sz > 0 ? 'f' : 'b'}`, voussoirGeo, matTrim);
        vRing.position.set(0, baseY + L.archSpringY, sz * (L.bridgeD * 0.5 + 0.03 * S));
        animGroup.add(vRing);
    }
    voussoirGeo.dispose();

    // Upper Guardroom
    const guardBaseY = baseY + L.archSpringY + archHeaderH - 0.04 * S;
    const guardBody = markNamedPart(makeMesh('gatehouse_guardroom', makeRoundedBox(L.bridgeW, L.guardH, L.bridgeD + 0.14 * S, 0.06 * S, 2, 2.45, 0.95), matStone));
    guardBody.position.set(0, guardBaseY + L.guardH * 0.5, 0);
    animGroup.add(guardBody);

    const guardTopY = guardBaseY + L.guardH;
    const cornice = makeMesh('guardroom_cornice', makeRoundedBox(L.bridgeW + 0.24 * S, 0.22 * S, L.bridgeD + 0.36 * S, 0.04 * S, 2, 2.5), matTrim);
    cornice.position.set(0, guardTopY + 0.06 * S, 0);
    animGroup.add(cornice);

    // Front & rear guardroom battlements
    const bridgeMerlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.40 * S, 0.24 * S, 0.03 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        for (const [mi, mx] of [-0.95 * S, 0, 0.95 * S].entries()) {
            const bm = makeMesh(`bridge_merlon_${sz > 0 ? 'f' : 'b'}_${mi + 1}`, bridgeMerlonGeo, matStone);
            bm.position.set(mx, guardTopY + 0.34 * S, sz * (L.bridgeD * 0.5 + 0.04 * S));
            animGroup.add(bm);
        }
    }
    bridgeMerlonGeo.dispose();

    // Optional Guardroom Pitched Roof (ridgeAxis: 'x' for +Z front)
    let centerRoofPeakY = guardTopY + 0.52 * S;
    if (L.hasSpireRoofs) {
        const gRoofW = L.bridgeW - 0.22 * S;
        const gRoofD = L.bridgeD + 0.42 * S;
        const gPitchH = 1.18 * S;
        const gRoofY = guardTopY + 0.16 * S;
        const gRoof = markNamedPart(makeMesh('guardroom_flared_roof', makeFlaredRoof(gRoofW, gPitchH, gRoofD, 0.14 * S, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        gRoof.position.set(0, gRoofY, 0);
        const gRidge = makeMesh('guardroom_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(gRoofW + 0.12 * S, 0.18 * S, 0.20 * S, 0.03 * S, 2, 2.5)), matTimber);
        gRidge.position.set(0, gRoofY + gPitchH + 0.04 * S, 0);
        animGroup.add(gRoof, gRidge);

        const gHalfD = (L.bridgeD - 0.12 * S) * 0.5;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(gRoofW * 0.46, gz, gRoofW, gPitchH, gRoofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sx of [-1, 1]) {
            const gb = makeMesh(`guardroom_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matStone);
            gb.position.set(sx * (gRoofW * 0.46), gRoofY, 0);
            animGroup.add(gb);
        }
        gableGeo.dispose();
        centerRoofPeakY = gRoofY + gPitchH + 0.14 * S;
    }

    // Front & Rear Guardroom Windows
    const gwFrameGeo = makeRecessedPanel(0.56 * S, 0.72 * S, 0.18 * S, 0.07 * S, 0.10 * S, 0.016 * S);
    const gwGlowGeo = makeRoundedBox(0.38 * S, 0.54 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const gwY = guardBaseY + L.guardH * 0.52;
    const gwZ = L.bridgeD * 0.5 + 0.12 * S;
    for (const [wi, wx, wz, ry] of [
        [1, -0.82 * S, gwZ, 0],
        [2, 0.82 * S, gwZ, 0],
        [3, -0.68 * S, -gwZ, Math.PI],
        [4, 0.68 * S, -gwZ, Math.PI]
    ]) {
        const gwf = makeMesh(`guardroom_win_${wi}`, gwFrameGeo, matTrim);
        gwf.position.set(wx, gwY, wz);
        gwf.rotation.y = ry;
        const gwg = makeMesh(`guardroom_win_glow_${wi}`, gwGlowGeo, matGlow, false);
        gwg.position.set(wx, gwY, wz + Math.cos(ry) * 0.02 * S);
        gwg.rotation.y = ry;
        animGroup.add(gwf, gwg);
    }
    gwFrameGeo.dispose();
    gwGlowGeo.dispose();

    // 4. Heraldic Crest Plaque & 512px Civilization Motif Decal
    const plaque = markNamedPart(makeMesh('gatehouse_crest_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.92 * S, 0.14 * S, 0.03 * S, 2, 2.5)), matTrim));
    plaque.position.set(0, guardBaseY + L.guardH * 0.50, gwZ + 0.04 * S);
    animGroup.add(plaque);

    const heraldryMat = makeCanvasDecal('mat_gatehouse_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.trim, primaryColor: '#E6B84C', accentColor: pal.banner });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('gatehouse_heraldry_decal', plaque, heraldryMat, [0.66 * S, 0.72 * S], { face: '+z', surfaceOffset: 0.012 * S, parent: animGroup });

    // 5. Articulated Sliding Iron Portcullis (Zeroed Rest Pose + OffsetGroup)
    const portcullisPivot = mountPivotAtLocal('portcullis_pivot', animGroup, [0, baseY + 0.06 * S, 0.22 * S], {
        role: 'gate_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.portcullisTravel] },
        defaultOpenRatio: portcullisOpen
    });
    const portcullisOffset = makeOffsetGroup(portcullisPivot, 'portcullis_offset', {
        rot: [0, 0, 0],
        pos: [0, portcullisOpen * L.portcullisTravel, 0]
    });

    const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.portcullisH, 0.08 * S, 0.018 * S, 1, 2.5));
    const spikePts = [[0, 0], [0.052 * S, 0.18 * S], [0, 0.22 * S]];
    const spikeGeo = makeLatheProfile(spikePts, 6, null, 25);
    const barCount = 5;
    for (let b = 0; b < barCount; b++) {
        const bx = -L.portcullisW * 0.42 + (b / (barCount - 1)) * (L.portcullisW * 0.84);
        const vb = makeMesh(`portcullis_vbar_${b + 1}`, vBarGeo, matIron);
        vb.position.set(bx, L.portcullisH * 0.5 + 0.14 * S, 0);
        const sp = makeMesh(`portcullis_spike_${b + 1}`, spikeGeo, matIron);
        sp.position.set(bx, 0, 0);
        portcullisOffset.add(vb, sp);
    }
    const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.portcullisW, 0.09 * S, 0.06 * S, 0.016 * S, 1, 2.5));
    const rivetGeo = makeSmoothBlob(0.038 * S, { wSeg: 6, hSeg: 6, amp: 0.02 });
    for (const [hi, hy] of [0.38 * S, 1.08 * S, 1.78 * S].entries()) {
        const hb = makeMesh(`portcullis_hbar_${hi + 1}`, hBarGeo, matIron);
        hb.position.set(0, hy, 0.045 * S);
        portcullisOffset.add(hb);
        for (const sx of [-1, 1]) {
            const rv = makeMesh(`portcullis_rivet_${hi + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            rv.position.set(sx * (L.portcullisW * 0.42), hy, 0.072 * S);
            portcullisOffset.add(rv);
        }
    }
    vBarGeo.dispose();
    spikeGeo.dispose();
    hBarGeo.dispose();
    rivetGeo.dispose();

    // 6. Hero Asymmetry: Left Timber Bartizan Watch-Box + Right Skinned Banner & Stone Chimney
    const bartX = L.towerX + L.rTowerTop + 0.24 * S;
    const bartY = baseY + L.towerH * 0.72;
    const bartBox = markNamedPart(makeMesh('gatehouse_bartizan_box', makeRoundedBox(0.76 * S, 0.96 * S, 0.84 * S, 0.04 * S, 2, 2.5), matTimber));
    bartBox.position.set(bartX, bartY, 0.08 * S);
    const bartRoof = makeMesh('gatehouse_bartizan_roof', makeRoundedBox(0.92 * S, 0.18 * S, 1.02 * S, 0.04 * S, 2, 2.4), matRoof);
    bartRoof.position.set(bartX + 0.04 * S, bartY + 0.56 * S, 0.08 * S);
    bartRoof.rotation.z = -0.18;
    const bartWin = makeMesh('gatehouse_bartizan_win', makeRoundedBox(0.06 * S, 0.34 * S, 0.34 * S, 0.01 * S, 1, 2.5), matGlow, false);
    bartWin.position.set(bartX + 0.37 * S, bartY + 0.06 * S, 0.08 * S);
    animGroup.add(bartBox, bartRoof, bartWin);
    for (const dz of [-0.26 * S, 0.26 * S]) {
        makeStrutBetween(`bartizan_brace_${dz > 0 ? 'f' : 'b'}`,
            [L.towerX + L.rTowerBot * 0.88, bartY - 0.92 * S, 0.08 * S + dz],
            [bartX + 0.22 * S, bartY - 0.42 * S, 0.08 * S + dz],
            0.055 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
    }

    // Asymmetric Stone Chimney on rear-right of guardroom
    const chimX = -L.bridgeW * 0.34;
    const chimZ = -L.bridgeD * 0.34;
    const chimH = L.guardH + 1.15 * S;
    const chimney = markNamedPart(makeMesh('gatehouse_chimney', makeRoundedBox(0.54 * S, chimH, 0.54 * S, 0.04 * S, 2, 2.5, 0.90), matTrim));
    chimney.position.set(chimX, guardBaseY + chimH * 0.5, chimZ);
    const chimCap = makeMesh('gatehouse_chimney_cap', makeRoundedBox(0.68 * S, 0.14 * S, 0.68 * S, 0.03 * S, 2, 2.5), matStone);
    chimCap.position.set(chimX, guardBaseY + chimH + 0.04 * S, chimZ);
    animGroup.add(chimney, chimCap);

    // Skinned Royal Banner on Right Tower Front-Right Face
    const banX = -L.towerX;
    const banY = baseY + L.towerH * 0.58;
    const banZ = L.rTowerBot + 0.18 * S;
    makeStrutBetween('banner_arm_l', [banX - 0.32 * S, banY, L.rTowerBot * 0.82], [banX - 0.32 * S, banY, banZ + 0.06 * S], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('banner_arm_r', [banX + 0.32 * S, banY, L.rTowerBot * 0.82], [banX + 0.32 * S, banY, banZ + 0.06 * S], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('banner_crossbar', [banX - 0.44 * S, banY, banZ], [banX + 0.44 * S, banY, banZ], 0.032 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

    const bannerPivot = mountPivotAtLocal('banner_pivot', animGroup, [banX, banY - 0.02 * S, banZ], {
        role: 'cloth_root',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-18, 28], z: [-15, 15] }
    });
    const bannerGeo = makeSubdividedSheet(0.68 * S, 1.42 * S, 0.024 * S, {
        segX: 6, segY: 12, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
        curveZ: 0.07 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
    });
    const bannerRig = bindAutoSkinByAxis('royal_banner', bannerGeo, matBanner, {
        boneCount: 3, bonePrefix: 'banner', axis: 'y', invert: true, pinRoot: true, parent: bannerPivot
    });
    bannerRig.mesh.receiveShadow = false;
    bannerGeo.dispose();

    // 7. Twin Flaming Entry Braziers + Rear Guardroom Hoarding + Ground Props (Clamped to Plinth)
    const brazierPts = [[0, 0], [0.10 * S, 0.02 * S], [0.22 * S, 0.16 * S], [0.26 * S, 0.26 * S], [0.18 * S, 0.26 * S], [0.14 * S, 0.14 * S], [0, 0.14 * S]];
    const brazierGeo = makeLatheProfile(brazierPts, 10, null, 30);
    const emberGeo = makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.05 });
    const brazierY = baseY + 1.48 * S;
    const brazierZ = L.bridgeD * 0.5 + 0.34 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bx = sx * (L.archClearW * 0.5 + 0.36 * S);
        const bowl = makeMesh(`entry_brazier_${tag}`, brazierGeo, matIron);
        bowl.position.set(bx, brazierY, brazierZ);
        const ember = makeMesh(`entry_ember_${tag}`, emberGeo, matGlow, false);
        ember.position.set(bx, brazierY + 0.24 * S, brazierZ);
        animGroup.add(bowl, ember);
        makeStrutBetween(`brazier_bracket_${tag}`,
            [bx, brazierY - 0.28 * S, L.bridgeD * 0.5 - 0.02 * S],
            [bx, brazierY + 0.04 * S, brazierZ],
            0.036 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    }
    brazierGeo.dispose();
    emberGeo.dispose();

    // Rear timber balcony & braces for rich back_34 storytelling
    const rearDeck = makeMesh('rear_guard_balcony', makeRoundedBox(2.25 * S, 0.14 * S, 0.62 * S, 0.03 * S, 2, 2.5), matTimber);
    rearDeck.position.set(0, guardBaseY + 0.04 * S, -(L.bridgeD * 0.5 + 0.32 * S));
    const rearRail = makeMesh('rear_balcony_rail', makeRoundedBox(2.25 * S, 0.10 * S, 0.10 * S, 0.02 * S, 1, 2.5), matTimber);
    rearRail.position.set(0, guardBaseY + 0.54 * S, -(L.bridgeD * 0.5 + 0.56 * S));
    animGroup.add(rearDeck, rearRail);
    for (const bx of [-0.95 * S, 0, 0.95 * S]) {
        makeStrutBetween(`rear_baluster_${bx === 0 ? 'c' : (bx > 0 ? 'l' : 'r')}`,
            [bx, guardBaseY + 0.04 * S, -(L.bridgeD * 0.5 + 0.56 * S)],
            [bx, guardBaseY + 0.54 * S, -(L.bridgeD * 0.5 + 0.56 * S)],
            0.035 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`rear_balcony_brace_${bx === 0 ? 'c' : (bx > 0 ? 'l' : 'r')}`,
            [bx, guardBaseY - 0.54 * S, -L.bridgeD * 0.5],
            [bx, guardBaseY + 0.02 * S, -(L.bridgeD * 0.5 + 0.54 * S)],
            0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    // Grounded Diorama Shrubs & Rear Supply Barrels (strictly inside plinth bounds)
    const bushGeo = makeSmoothBlob(0.36 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15 });
    for (const [bi, bx, bz] of [
        [1, L.plinthW * 0.41, L.plinthD * 0.36],
        [2, -L.plinthW * 0.41, L.plinthD * 0.35],
        [3, L.plinthW * 0.40, -L.plinthD * 0.34]
    ]) {
        const bush = makeMesh(`gatehouse_shrub_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.16 * S, bz);
        bush.rotation.y = (rand() - 0.5) * 0.6;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const rBarrel = 0.24 * S;
    const barrelPts = [
        [0, 0], [rBarrel * 0.84, 0], [rBarrel, 0.28 * S], [rBarrel, 0.44 * S], [rBarrel * 0.84, 0.72 * S], [0, 0.72 * S]
    ];
    const barrelGeo = makeLatheProfile(barrelPts, 12, null, 28);
    for (const [ki, kx, kz] of [[1, -L.plinthW * 0.36, -L.plinthD * 0.32], [2, -L.plinthW * 0.28, -L.plinthD * 0.36]]) {
        const brl = makeMesh(`rear_supply_barrel_${ki}`, barrelGeo, matTimber);
        brl.position.set(kx, L.plinthH - 0.01 * S, kz);
        brl.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(brl);
    }
    barrelGeo.dispose();

    // 8. Standard Sockets & Open-Archway Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.05 * S, L.plinthD * 0.5 - 0.15 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, centerRoofPeakY + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [L.towerX, towerTopY + L.parapetH + (L.hasSpireRoofs ? L.spireH + 0.40 * S : 0.12 * S), 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_2', animGroup, [-L.towerX, towerTopY + L.parapetH + (L.hasSpireRoofs ? L.spireH + 0.40 * S : 0.12 * S), 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_gatehouse_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerNodes[0], { name: 'col_gatehouse_tower_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerNodes[1], { name: 'col_gatehouse_tower_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([archBlock, guardBody], { name: 'col_gatehouse_bridge', type: 'box', parentNode: animGroup, layer: 'architecture' });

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