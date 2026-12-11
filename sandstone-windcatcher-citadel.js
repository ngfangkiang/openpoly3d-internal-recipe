// Asset: sandstone_windcatcher_citadel | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Sandstone Windcatcher Desert Citadel (Badgir Keep, Glazed Dome, Recessed Gatehouse & Bazaar Awning)
// Archetype: #15 nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'sandstone_windcatcher_citadel',
    name: 'Sandstone Windcatcher Desert Citadel',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'citadel', 'desert', 'sandstone', 'windcatcher', 'badgir', 'oasis', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ochre_turquoise', options: ['ochre_turquoise', 'terracotta_gold', 'moonstone_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.5, step: 0.35 },
        towerHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasBazaarAwningAndBanners: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ochre Turquoise Citadel',
            values: { colorway: 'ochre_turquoise', accentColor: '', footprintWidth: 4.8, towerHeightRatio: 1.0, hasBazaarAwningAndBanners: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Desert Outpost',
            values: { colorway: 'terracotta_gold', accentColor: '', footprintWidth: 4.2, towerHeightRatio: 0.85, hasBazaarAwningAndBanners: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Oasis Stronghold',
            values: { colorway: 'ochre_turquoise', accentColor: '', footprintWidth: 5.5, towerHeightRatio: 1.2, hasBazaarAwningAndBanners: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Lantern Citadel',
            values: { colorway: 'moonstone_indigo', accentColor: '#FF9E2C', footprintWidth: 4.8, towerHeightRatio: 1.05, hasBazaarAwningAndBanners: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'High Spire Garrison',
            values: { colorway: 'terracotta_gold', accentColor: '#00E5FF', footprintWidth: 5.15, towerHeightRatio: 1.15, hasBazaarAwningAndBanners: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['desert_caravan_oasis_well', 'sandstone_market_archway', 'arid_date_palm_cluster', 'arabian_spice_merchant_stall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSubdividedSheet, makeStrutBetween, placeOnPlinth,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ochre_turquoise', 'terracotta_gold', 'moonstone_indigo'], 'ochre_turquoise');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.5, 4.8);
    const towerHeightRatio = clamp(options.towerHeightRatio, 0.85, 1.2, 1.0);
    const hasBazaarAwningAndBanners = options.hasBazaarAwningAndBanners !== undefined ? Boolean(options.hasBazaarAwningAndBanners) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, towerHeightRatio, hasBazaarAwningAndBanners, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ochre_turquoise: {
            sandstone: '#E2C28E', darkStone: '#B3885A', trim: '#C88D4B',
            dome: '#2A939B', wood: '#6E4726', cloth: '#C94A38', brass: '#D4A24C', glow: '#FF9E2C'
        },
        terracotta_gold: {
            sandstone: '#DC9F78', darkStone: '#9E6142', trim: '#BA7A48',
            dome: '#D4A24C', wood: '#5C3822', cloth: '#2F6FD6', brass: '#E2B65A', glow: '#FFBE42'
        },
        moonstone_indigo: {
            sandstone: '#DAD1C4', darkStone: '#8E857B', trim: '#7A8190',
            dome: '#34548E', wood: '#4D382A', cloth: '#A33E58', brass: '#CEB47C', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ochre_turquoise;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = 0.86;
    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.15) * S,
        plinthH: 0.28 * S,
        plinthD: 4.95 * S,
        plinth2W: (footprintWidth + 0.65) * S,
        plinth2H: 0.20 * S,
        plinth2D: 4.45 * S,
        keepW: footprintWidth * S,
        keepH: 2.85 * S,
        keepD: 3.75 * S,
        parapetH: 0.48 * S,
        towerW: 1.48 * S,
        towerD: 1.38 * S,
        towerH: 3.35 * S * towerHeightRatio,
        crownH: 1.05 * S * towerHeightRatio,
        rDome: 0.92 * S,
        domeH: 1.38 * S,
        gateX: -0.36 * S,
        hasBazaarAwningAndBanners
    });

    const matSandstone = makeMat('mat_citadel_sandstone', 'stone_mineral', {
        color: pal.sandstone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matDarkStone = makeMat('mat_citadel_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTerracotta = makeMat('mat_citadel_terracotta', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.04, microKind: 'stone'
    });
    const matDome = makeMat('mat_citadel_dome_glaze', 'primary_surface', {
        color: pal.dome, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.18
    });
    const matWood = makeMat('mat_citadel_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matCloth = makeMat('mat_citadel_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matBrass = makeMat('mat_citadel_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_citadel_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ochre_turquoise;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_citadel_sandstone) matByName.mat_citadel_sandstone.color.set(p.sandstone);
        if (matByName.mat_citadel_dark_stone) matByName.mat_citadel_dark_stone.color.set(p.darkStone);
        if (matByName.mat_citadel_terracotta) matByName.mat_citadel_terracotta.color.set(p.trim);
        if (matByName.mat_citadel_dome_glaze) matByName.mat_citadel_dome_glaze.color.set(p.dome);
        if (matByName.mat_citadel_wood) matByName.mat_citadel_wood.color.set(p.wood);
        if (matByName.mat_citadel_cloth) matByName.mat_citadel_cloth.color.set(p.cloth);
        if (matByName.mat_citadel_brass) matByName.mat_citadel_brass.color.set(p.brass);
        if (matByName.mat_citadel_glow) {
            matByName.mat_citadel_glow.color.set(g);
            setDayEmissive(matByName.mat_citadel_glow, g, 0.22);
            setNightEmissive(matByName.mat_citadel_glow, g, 1.55);
        }
    });

    // 1. Stepped Desert Plinth & Front Entry Steps
    const plinthBase = markNamedPart(makeMesh('citadel_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matDarkStone));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthUpper = markNamedPart(makeMesh('citadel_plinth_upper', makeRoundedBox(L.plinth2W, L.plinth2H, L.plinth2D, 0.06 * S, 2, 2.45), matSandstone));
    plinthUpper.position.set(0, L.plinthH + L.plinth2H * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthUpper);

    const deckY = L.plinthH + L.plinth2H - 0.01 * S;
    const step1 = makeMesh('citadel_entry_step_low', makeRoundedBox(1.56 * S, 0.14 * S, 0.42 * S, 0.03 * S, 1, 2.5), matDarkStone);
    step1.position.set(L.gateX, L.plinthH + 0.06 * S, L.plinth2D * 0.5 + 0.08 * S);
    const step2 = makeMesh('citadel_entry_step_high', makeRoundedBox(1.38 * S, 0.12 * S, 0.30 * S, 0.03 * S, 1, 2.5), matTerracotta);
    step2.position.set(L.gateX, deckY + 0.05 * S, L.keepD * 0.5 + 0.14 * S);
    animGroup.add(step1, step2);

    // 2. Battered Sandstone Keep, Dado, Corner Buttresses & Parapet Crenellations
    const keepBaseY = deckY - 0.02 * S;
    const keepMesh = markNamedPart(makeMesh('citadel_main_keep', bakeConvexEdgeHighlight(makeRoundedBox(L.keepW, L.keepH, L.keepD, 0.09 * S, 2, 2.45, wallTaper)), matSandstone));
    keepMesh.position.set(0, keepBaseY + L.keepH * 0.5, 0);
    animGroup.add(keepMesh);

    const dadoMesh = makeMesh('citadel_keep_dado', makeRoundedBox(L.keepW + 0.12 * S, 0.56 * S, L.keepD + 0.12 * S, 0.06 * S, 2, 2.5, 0.96), matDarkStone);
    dadoMesh.position.set(0, keepBaseY + 0.28 * S, 0);
    animGroup.add(dadoMesh);

    const roofY = keepBaseY + L.keepH;
    const topW = L.keepW * wallTaper;
    const topD = L.keepD * wallTaper;

    const tileFrieze = markNamedPart(makeMesh('citadel_tile_frieze', makeRoundedBox(topW + 0.14 * S, 0.22 * S, topD + 0.14 * S, 0.04 * S, 2, 2.5), matDome));
    tileFrieze.position.set(0, roofY - 0.14 * S, 0);
    animGroup.add(tileFrieze);

    const roofCornice = makeMesh('citadel_roof_cornice', makeRoundedBox(topW + 0.24 * S, 0.16 * S, topD + 0.24 * S, 0.04 * S, 2, 2.5), matTerracotta);
    roofCornice.position.set(0, roofY + 0.05 * S, 0);
    animGroup.add(roofCornice);

    const roofDeck = makeMesh('citadel_roof_deck', makeRoundedBox(topW - 0.22 * S, 0.10 * S, topD - 0.22 * S, 0.03 * S, 1, 2.5), matDarkStone);
    roofDeck.position.set(0, roofY + 0.11 * S, 0);
    animGroup.add(roofDeck);

    const bastionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, L.keepH + 0.26 * S, 0.76 * S, 0.10 * S, 2, 2.45, 0.84));
    const bastionCapGeo = makeRoundedBox(0.72 * S, 0.16 * S, 0.72 * S, 0.04 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bx = sx * (L.keepW * 0.45);
            const bz = sz * (L.keepD * 0.45);
            const bastion = makeMesh(`citadel_bastion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bastionGeo, matDarkStone);
            bastion.position.set(bx, keepBaseY + (L.keepH + 0.26 * S) * 0.5, bz);
            const bCap = makeMesh(`citadel_bastion_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bastionCapGeo, matTerracotta);
            bCap.position.set(bx, keepBaseY + L.keepH + 0.28 * S, bz);
            animGroup.add(bastion, bCap);
        }
    }
    bastionGeo.dispose();
    bastionCapGeo.dispose();

    const merlonGeo = makeRoundedBox(0.32 * S, L.parapetH, 0.22 * S, 0.04 * S, 1, 2.5, 0.88);
    const merlonCountX = 5;
    for (let i = 0; i < merlonCountX; i++) {
        const mx = -topW * 0.36 + (i / (merlonCountX - 1)) * (topW * 0.72);
        for (const sz of [-1, 1]) {
            const m = makeMesh(`citadel_merlon_z_${i}_${sz > 0 ? 'f' : 'b'}`, merlonGeo, matSandstone);
            m.position.set(mx, roofY + 0.12 * S + L.parapetH * 0.5, sz * (topD * 0.47));
            m.rotation.z = (rand() - 0.5) * 0.03;
            animGroup.add(m);
        }
    }
    const merlonSideGeo = makeRoundedBox(0.22 * S, L.parapetH, 0.32 * S, 0.04 * S, 1, 2.5, 0.88);
    for (let i = 0; i < 3; i++) {
        const mz = -topD * 0.28 + (i / 2) * (topD * 0.56);
        for (const sx of [-1, 1]) {
            const ms = makeMesh(`citadel_merlon_x_${i}_${sx > 0 ? 'l' : 'r'}`, merlonSideGeo, matSandstone);
            ms.position.set(sx * (topW * 0.47), roofY + 0.12 * S + L.parapetH * 0.5, mz);
            ms.rotation.x = (rand() - 0.5) * 0.03;
            animGroup.add(ms);
        }
    }
    merlonGeo.dispose();
    merlonSideGeo.dispose();

    // 3. Recessed Grand Gatehouse Portal, Timber Doors & 512px Civilization Motif Plaque
    const gateH = 1.88 * S;
    const gateW = 1.38 * S;
    const gateZ = L.keepD * 0.5 * (1 - (1 - wallTaper) * (0.94 / L.keepH)) + 0.06 * S;
    const gatePortal = markNamedPart(makeMesh('citadel_gatehouse_portal', makeRecessedPanel(gateW, gateH, 0.38 * S, 0.16 * S, 0.24 * S, 0.03 * S), matDarkStone));
    gatePortal.position.set(L.gateX, keepBaseY + gateH * 0.5 + 0.04 * S, gateZ);
    animGroup.add(gatePortal);

    const gateLintel = makeMesh('citadel_gate_lintel', makeRoundedBox(gateW + 0.22 * S, 0.26 * S, 0.44 * S, 0.04 * S, 2, 2.5), matTerracotta);
    gateLintel.position.set(L.gateX, keepBaseY + gateH + 0.14 * S, gateZ + 0.02 * S);
    animGroup.add(gateLintel);

    const doorLeafGeo = makeRoundedBox(0.48 * S, 1.48 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    const studGeo = new THREE.SphereGeometry(0.032 * S, 6, 5);
    for (const sgn of [-1, 1]) {
        const dx = L.gateX + sgn * 0.26 * S;
        const leaf = makeMesh(`citadel_gate_door_${sgn > 0 ? 'l' : 'r'}`, doorLeafGeo, matWood);
        leaf.position.set(dx, keepBaseY + 0.80 * S, gateZ + 0.02 * S);
        animGroup.add(leaf);
        for (const sy of [0.42 * S, 1.08 * S]) {
            const stud = makeMesh(`citadel_door_stud_${sgn > 0 ? 'l' : 'r'}_${sy.toFixed(2)}`, studGeo, matBrass, false);
            stud.position.set(dx - sgn * 0.12 * S, keepBaseY + sy, gateZ + 0.065 * S);
            animGroup.add(stud);
        }
    }
    doorLeafGeo.dispose();
    studGeo.dispose();

    const motifMat = makeCanvasDecal('mat_citadel_hieroglyph', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', { bgColor: pal.darkStone, primaryColor: pal.brass, accentColor: pal.dome });
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.14 });
    mountSurfaceDecal('citadel_lintel_plaque', gatePortal, motifMat, [0.96 * S, 0.42 * S], {
        face: '+z', offsetUV: [0, 0.68 * S], surfaceOffset: 0.015 * S, parent: animGroup
    });

    const lanternCageGeo = makeRoundedBox(0.16 * S, 0.28 * S, 0.16 * S, 0.03 * S, 1, 2.5);
    const lanternCoreGeo = new THREE.SphereGeometry(0.062 * S, 8, 6);
    for (const sgn of [-1, 1]) {
        const lx = L.gateX + sgn * (gateW * 0.5 + 0.16 * S);
        const ly = keepBaseY + 1.48 * S;
        const lz = gateZ + 0.14 * S;
        makeStrutBetween(`gate_lantern_arm_${sgn > 0 ? 'l' : 'r'}`, [lx, ly + 0.14 * S, gateZ - 0.04 * S], [lx, ly + 0.14 * S, lz], 0.022 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        const cage = makeMesh(`citadel_gate_lantern_cage_${sgn > 0 ? 'l' : 'r'}`, lanternCageGeo, matBrass);
        cage.position.set(lx, ly, lz);
        const core = makeMesh(`citadel_gate_lantern_core_${sgn > 0 ? 'l' : 'r'}`, lanternCoreGeo, matGlow, false);
        core.position.set(lx, ly, lz);
        animGroup.add(cage, core);
    }
    lanternCageGeo.dispose();
    lanternCoreGeo.dispose();

    // 4. Hero Windcatcher Tower (Badgir) with Protruding Timber Tie-Beams & Louver Crown
    const towerX = topW * 0.25;
    const towerZ = -topD * 0.16;
    const towerBaseY = roofY + 0.04 * S;
    const windTower = markNamedPart(makeMesh('citadel_windcatcher_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.08 * S, 2, 2.45, 0.90)), matSandstone));
    windTower.position.set(towerX, towerBaseY + L.towerH * 0.5, towerZ);
    animGroup.add(windTower);

    const towerCollar = makeMesh('citadel_windcatcher_collar', makeRoundedBox(L.towerW * 0.94 + 0.16 * S, 0.18 * S, L.towerD * 0.94 + 0.16 * S, 0.04 * S, 1, 2.5), matDome);
    towerCollar.position.set(towerX, towerBaseY + L.towerH - 0.16 * S, towerZ);
    animGroup.add(towerCollar);

    const beamXGeo = makeRoundedBox(L.towerW + 0.44 * S, 0.08 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    const beamZGeo = makeRoundedBox(0.08 * S, 0.08 * S, L.towerD + 0.44 * S, 0.02 * S, 1, 2.5);
    for (let bi = 0; bi < 4; bi++) {
        const by = towerBaseY + L.towerH * (0.20 + bi * 0.21);
        for (const off of [-0.30 * S, 0.30 * S]) {
            const bx = makeMesh(`badgir_tiebeam_x_${bi}_${off > 0 ? 'f' : 'b'}`, beamXGeo, matWood);
            bx.position.set(towerX, by, towerZ + off);
            const bz = makeMesh(`badgir_tiebeam_z_${bi}_${off > 0 ? 'l' : 'r'}`, beamZGeo, matWood);
            bz.position.set(towerX + off, by + 0.06 * S, towerZ);
            animGroup.add(bx, bz);
        }
    }
    beamXGeo.dispose();
    beamZGeo.dispose();

    const crownBaseY = towerBaseY + L.towerH - 0.04 * S;
    const crownW = L.towerW * 0.92;
    const crownD = L.towerD * 0.92;
    const crownCore = markNamedPart(makeMesh('citadel_windcatcher_crown', makeRoundedBox(crownW, L.crownH, crownD, 0.06 * S, 2, 2.5), matDarkStone));
    crownCore.position.set(towerX, crownBaseY + L.crownH * 0.5, towerZ);
    animGroup.add(crownCore);

    const finGeo = makeRoundedBox(0.11 * S, L.crownH - 0.12 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const finSideGeo = makeRoundedBox(0.24 * S, L.crownH - 0.12 * S, 0.11 * S, 0.02 * S, 1, 2.5);
    for (const fx of [-0.34 * S, 0, 0.34 * S]) {
        for (const sz of [-1, 1]) {
            const fin = makeMesh(`badgir_louver_z_${fx.toFixed(2)}_${sz > 0 ? 'f' : 'b'}`, finGeo, matSandstone);
            fin.position.set(towerX + fx, crownBaseY + L.crownH * 0.5, towerZ + sz * (crownD * 0.5 + 0.04 * S));
            animGroup.add(fin);
        }
    }
    for (const fz of [-0.30 * S, 0, 0.30 * S]) {
        for (const sx of [-1, 1]) {
            const finS = makeMesh(`badgir_louver_x_${fz.toFixed(2)}_${sx > 0 ? 'l' : 'r'}`, finSideGeo, matSandstone);
            finS.position.set(towerX + sx * (crownW * 0.5 + 0.04 * S), crownBaseY + L.crownH * 0.5, towerZ + fz);
            animGroup.add(finS);
        }
    }
    finGeo.dispose();
    finSideGeo.dispose();

    const crownCapY = crownBaseY + L.crownH;
    const crownCap = makeMesh('citadel_windcatcher_cap', makeRoundedBox(crownW + 0.26 * S, 0.20 * S, crownD + 0.26 * S, 0.05 * S, 2, 2.5), matTerracotta);
    crownCap.position.set(towerX, crownCapY + 0.06 * S, towerZ);
    const towerCapStep = makeMesh('citadel_windcatcher_cap_top', makeRoundedBox(crownW * 0.72, 0.14 * S, crownD * 0.72, 0.04 * S, 1, 2.5), matDome);
    towerCapStep.position.set(towerX, crownCapY + 0.20 * S, towerZ);
    animGroup.add(crownCap, towerCapStep);

    const spireProfile = [
        [0, 0], [0.14 * S, 0], [0.12 * S, 0.10 * S], [0.05 * S, 0.18 * S],
        [0.09 * S, 0.28 * S], [0.04 * S, 0.40 * S], [0.02 * S, 0.68 * S], [0, 0.74 * S]
    ];
    const towerFinial = markNamedPart(makeMesh('citadel_windcatcher_finial', makeLatheProfile(spireProfile, 12), matBrass));
    towerFinial.position.set(towerX, crownCapY + 0.24 * S, towerZ);
    animGroup.add(towerFinial);

    // 5. Asymmetric Glazed Onion Dome, Drum & Brass Finial
    const domeX = -topW * 0.24;
    const domeZ = -topD * 0.12;
    const drumH = 0.54 * S;
    const drumProfile = [
        [0, 0], [L.rDome * 1.06, 0], [L.rDome * 1.04, drumH * 0.82],
        [L.rDome * 1.12, drumH * 0.90], [L.rDome * 1.10, drumH], [0, drumH]
    ];
    const domeDrum = markNamedPart(makeMesh('citadel_dome_drum', makeLatheProfile(drumProfile, 16), matSandstone));
    domeDrum.position.set(domeX, roofY + 0.10 * S, domeZ);
    animGroup.add(domeDrum);

    const domeProfile = [
        [0, 0],
        [L.rDome * 0.96, 0],
        [L.rDome * 1.04, L.domeH * 0.26],
        [L.rDome * 0.92, L.domeH * 0.56],
        [L.rDome * 0.58, L.domeH * 0.80],
        [L.rDome * 0.20, L.domeH * 0.94],
        [0, L.domeH]
    ];
    const domeMesh = markNamedPart(makeMesh('citadel_glazed_dome', makeLatheProfile(domeProfile, 20), matDome));
    domeMesh.position.set(domeX, roofY + 0.10 * S + drumH - 0.03 * S, domeZ);
    animGroup.add(domeMesh);

    const domeFinial = markNamedPart(makeMesh('citadel_dome_finial', makeLatheProfile(spireProfile, 12, [1.15, 1.15, 1.15]), matBrass));
    domeFinial.position.set(domeX, roofY + 0.10 * S + drumH + L.domeH - 0.08 * S, domeZ);
    animGroup.add(domeFinial);

    const drumSlitGeo = makeRoundedBox(0.14 * S, 0.24 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    for (let di = 0; di < 6; di++) {
        const ang = (di / 6) * Math.PI * 2;
        const slit = makeMesh(`citadel_drum_slit_${di}`, drumSlitGeo, matGlow, false);
        slit.position.set(domeX + Math.sin(ang) * (L.rDome * 1.03), roofY + 0.10 * S + drumH * 0.48, domeZ + Math.cos(ang) * (L.rDome * 1.03));
        slit.rotation.y = ang;
        animGroup.add(slit);
    }
    drumSlitGeo.dispose();

    // 6. Recessed Mashrabiya Windows (4-View Detail) & Rear Water Spouts
    const winFrameGeo = makeRecessedPanel(0.58 * S, 0.82 * S, 0.20 * S, 0.08 * S, 0.12 * S, 0.02 * S);
    const winGlassGeo = makeRoundedBox(0.38 * S, 0.62 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winSillGeo = makeRoundedBox(0.70 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = keepBaseY + 1.82 * S;
    const taperWin = 1 - (1 - wallTaper) * ((winY - keepBaseY) / L.keepH);
    const slopeZ = Math.atan2(L.keepD * 0.5 * (1 - wallTaper), L.keepH);
    const slopeX = Math.atan2(L.keepW * 0.5 * (1 - wallTaper), L.keepH);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, L.keepW * 0.24, L.keepD * 0.5 * taperWin + 0.03 * S, 0, -slopeZ],
        [2, -L.keepW * 0.22, -(L.keepD * 0.5 * taperWin + 0.03 * S), Math.PI, -slopeZ],
        [3, L.keepW * 0.22, -(L.keepD * 0.5 * taperWin + 0.03 * S), Math.PI, -slopeZ],
        [4, L.keepW * 0.5 * taperWin + 0.03 * S, 0.10 * S, Math.PI * 0.5, -slopeX],
        [5, -(L.keepW * 0.5 * taperWin + 0.03 * S), 0.10 * S, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`citadel_win_frame_${wi}`, winFrameGeo, matWood);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`citadel_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`citadel_win_sill_${wi}`, winSillGeo, matTerracotta);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, winY - 0.42 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winSillGeo.dispose();

    const rearPostern = makeMesh('citadel_rear_postern', makeRecessedPanel(0.92 * S, 1.32 * S, 0.24 * S, 0.12 * S, 0.14 * S, 0.02 * S), matDarkStone);
    rearPostern.position.set(0, keepBaseY + 0.68 * S, -(L.keepD * 0.5 * (1 - (1 - wallTaper) * (0.68 / L.keepH)) + 0.03 * S));
    rearPostern.rotation.y = Math.PI;
    animGroup.add(rearPostern);

    const spoutGeo = makeRoundedBox(0.12 * S, 0.10 * S, 0.42 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-topW * 0.26, topW * 0.26]) {
        const spout = makeMesh(`citadel_rear_spout_${sx > 0 ? 'l' : 'r'}`, spoutGeo, matWood);
        spout.position.set(sx, roofY - 0.02 * S, -(topD * 0.5 + 0.16 * S));
        animGroup.add(spout);
    }
    spoutGeo.dispose();

    // 7. Structure Toggle: Asymmetric Bazaar Awning, Terracotta Amphoras, Braziers & Skinned Pennant
    if (L.hasBazaarAwningAndBanners) {
        const awnX = L.keepW * 0.26;
        const awnW = 1.48 * S;
        const awnZ0 = L.keepD * 0.5 * (1 - (1 - wallTaper) * (1.35 / L.keepH));
        const awnZ1 = Math.min(L.plinth2D * 0.5 - 0.14 * S, awnZ0 + 0.88 * S);
        const awnDepth = awnZ1 - awnZ0;

        const awningGeo = makeSubdividedSheet(awnW, awnDepth, 0.045 * S, {
            segX: 8, segY: 6, curveZ: 0.08 * S, pleatAmp: 0.025 * S, pleatCount: 4, centered: true
        });
        awningGeo.rotateX(Math.PI * 0.5 + 0.26);
        const awningMesh = markNamedPart(makeMesh('citadel_bazaar_awning', awningGeo, matCloth));
        awningMesh.position.set(awnX, keepBaseY + 1.38 * S, awnZ0 + awnDepth * 0.48);
        animGroup.add(awningMesh);
        awningGeo.dispose();

        for (const sgn of [-1, 1]) {
            const px = awnX + sgn * (awnW * 0.44);
            makeStrutBetween(`awning_post_${sgn > 0 ? 'l' : 'r'}`, [px, deckY - 0.02 * S, awnZ1 - 0.06 * S], [px, keepBaseY + 1.24 * S, awnZ1 - 0.06 * S], 0.042 * S, matWood, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween(`awning_rafter_${sgn > 0 ? 'l' : 'r'}`, [px, keepBaseY + 1.48 * S, awnZ0 - 0.04 * S], [px, keepBaseY + 1.22 * S, awnZ1 - 0.04 * S], 0.036 * S, matWood, { parent: animGroup, embed: 0.02 * S });
        }

        const jarProfile = [
            [0, 0], [0.11 * S, 0], [0.17 * S, 0.18 * S], [0.15 * S, 0.34 * S],
            [0.07 * S, 0.44 * S], [0.10 * S, 0.50 * S], [0.08 * S, 0.52 * S], [0, 0.52 * S]
        ];
        const jarGeo = makeLatheProfile(jarProfile, 12);
        for (const [ji, jx, jz, jScale] of [
            [1, awnX - 0.26 * S, awnZ0 + 0.34 * S, 1.05],
            [2, awnX + 0.06 * S, awnZ0 + 0.26 * S, 0.85],
            [3, awnX + 0.32 * S, awnZ0 + 0.40 * S, 0.92]
        ]) {
            const jar = makeMesh(`citadel_amphora_${ji}`, jarGeo, matTerracotta);
            jar.scale.setScalar(jScale);
            jar.position.set(jx, deckY - 0.01 * S, jz);
            jar.rotation.z = (rand() - 0.5) * 0.06;
            animGroup.add(jar);
        }
        jarGeo.dispose();

        const brazierProfile = [
            [0, 0], [0.22 * S, 0], [0.18 * S, 0.14 * S], [0.11 * S, 0.32 * S],
            [0.26 * S, 0.46 * S], [0.28 * S, 0.54 * S], [0.22 * S, 0.54 * S], [0, 0.46 * S]
        ];
        const brazierGeo = makeLatheProfile(brazierProfile, 12);
        const emberGeo = new THREE.SphereGeometry(0.15 * S, 8, 6);
        for (const [bi, xr, zr] of [[1, -0.78, 0.84], [2, 0.78, 0.84]]) {
            const brazier = makeMesh(`citadel_brazier_${bi}`, brazierGeo, matBrass);
            placeOnPlinth(brazier, plinthBase, { xRatio: xr, zRatio: zr, margin: 0.26 * S, embed: 0.02 * S });
            animGroup.add(brazier);
            const ember = makeMesh(`citadel_brazier_ember_${bi}`, emberGeo, matGlow, false);
            ember.scale.set(1, 0.65, 1);
            ember.position.set(brazier.position.x, brazier.position.y + 0.50 * S, brazier.position.z);
            animGroup.add(ember);
        }
        brazierGeo.dispose();
        emberGeo.dispose();

        const poleX = -topW * 0.38;
        const poleZ = topD * 0.36;
        const poleH = 1.65 * S;
        makeStrutBetween('citadel_banner_pole', [poleX, roofY + 0.06 * S, poleZ], [poleX, roofY + 0.06 * S + poleH, poleZ], 0.035 * S, matWood, { parent: animGroup, embed: 0.04 * S });
        const poleTip = makeMesh('citadel_banner_pole_finial', new THREE.SphereGeometry(0.065 * S, 8, 6), matBrass);
        poleTip.position.set(poleX, roofY + 0.08 * S + poleH, poleZ);
        animGroup.add(poleTip);

        const flagGeo = makeSubdividedSheet(0.88 * S, 0.44 * S, 0.014 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.06 * S, centered: false
        });
        flagGeo.translate(0.44 * S, -0.22 * S, 0);
        const flagRig = bindAutoSkinByAxis('citadel_banner_flag', flagGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: animGroup, ignoreGroundAlign: true
        });
        flagRig.group.position.set(poleX + 0.02 * S, roofY + poleH - 0.14 * S, poleZ);
        flagRig.mesh.receiveShadow = false;
        flagGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.gateX, deckY, L.keepD * 0.5 + 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [towerX, crownCapY + 0.98 * S, towerZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.keepW * 0.24, keepBaseY + 1.56 * S, L.keepD * 0.5 * taperWin + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthBase, keepMesh, domeMesh], { name: 'col_citadel_keep', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([windTower, crownCore], { name: 'col_citadel_windcatcher', type: 'box', parentNode: animGroup, layer: 'architecture' });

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