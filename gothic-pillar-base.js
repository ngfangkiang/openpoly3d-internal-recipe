// Asset: gothic_pillar_base | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Architectural Gothic compound pier base with stepped plinth, recessed pointed-arch tracery,
// clustered colonnettes, wrought-iron lantern sconce, and votive candle cluster.

export const meta = {
    id: 'gothic_pillar_base',
    name: 'Gothic Pillar Base',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['stackable_column_base', 'architectural_plinth', 'night_lantern'],
    sceneTags: ['gothic', 'pillar', 'column', 'base', 'plinth', 'cathedral', 'victorian_gothic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_slate', options: ['cathedral_slate', 'abbey_limestone', 'obsidian_crypt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        baseHeight: { type: 'number', group: 'proportion', default: 1.65, min: 1.35, max: 2.05, step: 0.1 },
        colonnetteStyle: { type: 'select', group: 'structure', default: 'clustered_four', options: ['clustered_four', 'octagonal_buttress', 'ruined_stub'] },
        hasLanternSconce: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cathedral Pier Base',
            values: { colorway: 'cathedral_slate', accentColor: '', baseHeight: 1.65, colonnetteStyle: 'clustered_four', hasLanternSconce: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Ruined Crypt Stub',
            values: { colorway: 'obsidian_crypt', accentColor: '', baseHeight: 1.35, colonnetteStyle: 'ruined_stub', hasLanternSconce: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Abbey Plinth',
            values: { colorway: 'abbey_limestone', accentColor: '', baseHeight: 2.05, colonnetteStyle: 'clustered_four', hasLanternSconce: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Vigil Lantern Base',
            values: { colorway: 'cathedral_slate', accentColor: '#FF9E2C', baseHeight: 1.75, colonnetteStyle: 'clustered_four', hasLanternSconce: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Octagonal Buttress Base',
            values: { colorway: 'abbey_limestone', accentColor: '#D4A24C', baseHeight: 1.55, colonnetteStyle: 'octagonal_buttress', hasLanternSconce: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['gothic_pillar_shaft', 'gothic_vault_arch', 'victorian_wrought_iron_lantern', 'cathedral_stone_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_slate', 'abbey_limestone', 'obsidian_crypt'], 'cathedral_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const baseHeight = clamp(options.baseHeight, 1.35, 2.05, 1.65);
    const colonnetteStyle = pick(options.colonnetteStyle, ['clustered_four', 'octagonal_buttress', 'ruined_stub'], 'clustered_four');
    const hasLanternSconce = options.hasLanternSconce !== undefined ? Boolean(options.hasLanternSconce) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, baseHeight, colonnetteStyle, hasLanternSconce, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cathedral_slate: { stone: '#6E7682', trim: '#525964', shaft: '#7D8693', iron: '#343A44', brass: '#D4A24C', wax: '#F2E7D3', glow: '#FF9E2C' },
        abbey_limestone: { stone: '#C6B79B', trim: '#9E8E72', shaft: '#D4C7AE', iron: '#3A3E46', brass: '#CFA04A', wax: '#FFF5E1', glow: '#FFAE38' },
        obsidian_crypt: { stone: '#464C58', trim: '#323742', shaft: '#555D6B', iron: '#262B33', brass: '#B88A3E', wax: '#E6DCC8', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = baseHeight * S;
    const footH = 0.22 * S;
    const subH = 0.16 * S;
    const dadoH = Math.max(0.46 * S, totalH * 0.36);
    const collarH = 0.20 * S;
    const shaftH = Math.max(0.32 * S, totalH - footH - subH - dadoH - collarH + 0.06 * S);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        footW: 1.56 * S,
        footH,
        subW: 1.32 * S,
        subH,
        dadoW: 1.02 * S,
        dadoH,
        dadoTaper: 0.92,
        collarH,
        rCollarBase: 0.48 * S,
        rCollarTop: 0.36 * S,
        rCore: 0.31 * S,
        rColonnette: 0.115 * S,
        colonnetteOffset: 0.295 * S,
        shaftH,
        footTopY: footH,
        subTopY: footH + subH - 0.018 * S,
        dadoBaseY: footH + subH - 0.032 * S,
        dadoTopY: footH + subH - 0.032 * S + dadoH,
        collarBaseY: footH + subH - 0.032 * S + dadoH - 0.016 * S,
        shaftBaseY: footH + subH - 0.032 * S + dadoH + collarH - 0.032 * S,
        topCapY: footH + subH - 0.032 * S + dadoH + collarH - 0.032 * S + shaftH
    });

    const matStone = makeMat('mat_gothic_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_gothic_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.83,
        metalness: 0.04,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matShaft = makeMat('mat_gothic_shaft', 'stone_mineral', {
        color: pal.shaft,
        roughness: 0.85,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matIron = makeMat('mat_gothic_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_gothic_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matWax = makeMat('mat_gothic_wax', 'primary_surface', {
        color: pal.wax,
        roughness: 0.46,
        metalness: 0.02
    });
    const matGlass = makeMat('mat_gothic_glass', 'glass_clear', {
        color: '#A8D8F0',
        roughness: 0.12,
        metalness: 0.14,
        transparent: true,
        opacity: 0.36,
        depthWrite: false
    });
    const matGlow = makeMat('mat_gothic_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gothic_stone) matByName.mat_gothic_stone.color.set(p.stone);
        if (matByName.mat_gothic_trim) matByName.mat_gothic_trim.color.set(p.trim);
        if (matByName.mat_gothic_shaft) matByName.mat_gothic_shaft.color.set(p.shaft);
        if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
        if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
        if (matByName.mat_gothic_wax) matByName.mat_gothic_wax.color.set(p.wax);
        if (matByName.mat_gothic_glow) {
            matByName.mat_gothic_glow.color.set(g);
            setDayEmissive(matByName.mat_gothic_glow, g, 0.25);
            setNightEmissive(matByName.mat_gothic_glow, g, 1.55);
        }
    });

    // 1. Primary Massing: Stepped Foundation Plinth & Chamfered Sub-Plinth
    const footing = markNamedPart(makeMesh(
        'pillar_footing_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footW, 0.036 * S, 2, L.smooth, 0.96)),
        matTrim
    ));
    footing.position.set(0, L.footH * 0.5, 0);
    animGroup.add(footing);

    const subPlinth = markNamedPart(makeMesh(
        'pillar_sub_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.subW, L.subH, L.subW, 0.032 * S, 2, L.smooth, 0.95)),
        matStone
    ));
    subPlinth.position.set(0, L.footTopY + L.subH * 0.5 - 0.018 * S, 0);
    animGroup.add(subPlinth);

    // 4 Corner Gothic Buttress Spurs anchoring Sub-Plinth into Dado
    const spurPts = [
        [-0.14 * S, 0],
        [0.14 * S, 0],
        [0.10 * S, 0.16 * S],
        [0.03 * S, 0.34 * S],
        [-0.14 * S, 0.38 * S]
    ];
    const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spurPts, 0.15 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.014 * S }));
    const spurOffsets = [
        ['fl', 1, 1, -Math.PI * 0.25],
        ['fr', -1, 1, -Math.PI * 0.75],
        ['bl', 1, -1, Math.PI * 0.25],
        ['br', -1, -1, Math.PI * 0.75]
    ];
    for (const [tag, sx, sz, ry] of spurOffsets) {
        const spur = makeMesh(`pillar_corner_spur_${tag}`, spurGeo, matTrim);
        spur.position.set(sx * 0.52 * S, L.subTopY - 0.02 * S, sz * 0.52 * S);
        spur.rotation.y = ry;
        animGroup.add(spur);
    }
    spurGeo.dispose();

    // 2. Central Tapered Gothic Dado Pedestal
    const dado = markNamedPart(makeMesh(
        'pillar_dado_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.dadoW, L.dadoH, L.dadoW, 0.030 * S, 2, L.smooth, L.dadoTaper)),
        matStone
    ));
    dado.position.set(0, L.dadoBaseY + L.dadoH * 0.5, 0);
    animGroup.add(dado);

    // 4-Sided Recessed Pointed-Arch Blind Tracery Panels (Full 4-View Polish)
    const panelW = L.dadoW * 0.62;
    const panelH = L.dadoH * 0.72;
    const panelD = 0.075 * S;
    const panelRecess = 0.042 * S;
    const panelCenterY = L.dadoBaseY + L.dadoH * 0.5;
    const panelBotFrac = Math.max(0, (panelCenterY - panelH * 0.5 - L.dadoBaseY) / L.dadoH);
    const dadoHalfAtPanelBot = L.dadoW * 0.5 * (1 - (1 - L.dadoTaper) * panelBotFrac);
    const panelCenterOffset = dadoHalfAtPanelBot + panelD * 0.5 - (panelD - panelRecess) + 0.010 * S;

    const archPanelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.055 * S, panelRecess, 0.010 * S);
    const archHoodPts = [
        [-panelW * 0.48, 0],
        [-panelW * 0.42, 0.05 * S],
        [0, 0.13 * S],
        [panelW * 0.42, 0.05 * S],
        [panelW * 0.48, 0],
        [panelW * 0.34, 0],
        [0, 0.075 * S],
        [-panelW * 0.34, 0]
    ];
    const archHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archHoodPts, 0.055 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S }));

    let frontPanelMesh = null;
    let backPanelMesh = null;
    const cardinals = [
        ['front', 0, 1, 0],
        ['back', 0, -1, Math.PI],
        ['left', 1, 0, Math.PI * 0.5],
        ['right', -1, 0, -Math.PI * 0.5]
    ];
    for (const [tag, nx, nz, ry] of cardinals) {
        const panel = markNamedPart(makeMesh(`dado_arch_panel_${tag}`, archPanelGeo, matTrim));
        panel.position.set(nx * panelCenterOffset, panelCenterY, nz * panelCenterOffset);
        panel.rotation.y = ry;
        animGroup.add(panel);
        if (tag === 'front') frontPanelMesh = panel;
        if (tag === 'back') backPanelMesh = panel;

        const hood = makeMesh(`dado_arch_hood_${tag}`, archHoodGeo, matShaft);
        hood.position.set(nx * (panelCenterOffset + 0.022 * S), panelCenterY + panelH * 0.34, nz * (panelCenterOffset + 0.022 * S));
        hood.rotation.y = ry;
        animGroup.add(hood);
    }
    archPanelGeo.dispose();
    archHoodGeo.dispose();

    // Dado Top Cornice Lip
    const dadoCorniceW = L.dadoW * L.dadoTaper + 0.12 * S;
    const dadoCornice = markNamedPart(makeMesh(
        'pillar_dado_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(dadoCorniceW, 0.095 * S, dadoCorniceW, 0.020 * S, 2, L.smooth, 1.05)),
        matTrim
    ));
    dadoCornice.position.set(0, L.dadoTopY - 0.015 * S, 0);
    animGroup.add(dadoCornice);

    // 3. Watertight Lathe Attic / Gothic Water-Holding Torus-Scotia Collar
    const collarProfile = [
        [0, 0],
        [L.rCollarBase, 0],
        [L.rCollarBase + 0.025 * S, L.collarH * 0.16],
        [L.rCollarBase - 0.015 * S, L.collarH * 0.34],
        [L.rCollarBase - 0.075 * S, L.collarH * 0.52],
        [L.rCollarTop + 0.045 * S, L.collarH * 0.72],
        [L.rCollarTop + 0.015 * S, L.collarH * 0.88],
        [L.rCollarTop, L.collarH],
        [0, L.collarH]
    ];
    const collarGeo = makeLatheProfile(collarProfile, 20, null, 38);
    const collarMesh = markNamedPart(makeMesh('pillar_torus_collar', collarGeo, matShaft));
    collarMesh.position.set(0, L.collarBaseY, 0);
    animGroup.add(collarMesh);

    // 4. Compound Pier Shaft Stub & Structure Variants
    const isRuined = colonnetteStyle === 'ruined_stub';
    const coreH = isRuined ? L.shaftH * 0.72 : L.shaftH;
    const coreProfile = [
        [0, 0],
        [L.rCore * 1.08, 0],
        [L.rCore * 1.03, coreH * 0.12],
        [L.rCore, coreH * 0.88],
        [L.rCore * (isRuined ? 0.90 : 1.04), coreH],
        [0, coreH]
    ];
    const coreSegs = colonnetteStyle === 'octagonal_buttress' ? 8 : 16;
    const coreGeo = isRuined
        ? makeFaceted(makeLatheProfile(coreProfile, 10, null, 35))
        : makeLatheProfile(coreProfile, coreSegs, null, 32);
    const coreShaft = markNamedPart(makeMesh('pillar_central_shaft', coreGeo, matShaft));
    coreShaft.position.set(0, L.shaftBaseY, 0);
    animGroup.add(coreShaft);

    let topPadMesh = coreShaft;
    let effectiveTopY = L.shaftBaseY + coreH;

    if (colonnetteStyle === 'clustered_four') {
        const colBaseProfile = [
            [0, 0],
            [L.rColonnette * 1.38, 0],
            [L.rColonnette * 1.32, 0.045 * S],
            [L.rColonnette * 1.04, 0.085 * S],
            [L.rColonnette, 0.11 * S],
            [0, 0.11 * S]
        ];
        const colBaseGeo = makeLatheProfile(colBaseProfile, 14, null, 35);
        const colShaftProfile = [
            [0, 0],
            [L.rColonnette, 0],
            [L.rColonnette * 0.96, L.shaftH * 0.94],
            [L.rColonnette * 1.08, L.shaftH],
            [0, L.shaftH]
        ];
        const colShaftGeo = makeLatheProfile(colShaftProfile, 14, null, 35);
        const bandGeo = new THREE.TorusGeometry(L.rColonnette * 1.08, 0.022 * S, 8, 16);

        for (const [tag, dx, dz] of [['n', 0, 1], ['s', 0, -1], ['e', 1, 0], ['w', -1, 0]]) {
            const cx = dx * L.colonnetteOffset;
            const cz = dz * L.colonnetteOffset;
            const cBase = makeMesh(`colonnette_base_${tag}`, colBaseGeo, matTrim);
            cBase.position.set(cx, L.shaftBaseY - 0.015 * S, cz);
            const cShaft = markNamedPart(makeMesh(`colonnette_shaft_${tag}`, colShaftGeo, matShaft));
            cShaft.position.set(cx, L.shaftBaseY, cz);
            const cBand = makeMesh(`colonnette_band_${tag}`, bandGeo, matBrass);
            cBand.position.set(cx, L.shaftBaseY + L.shaftH * 0.56, cz);
            cBand.rotation.x = Math.PI * 0.5;
            animGroup.add(cBase, cShaft, cBand);
        }
        colBaseGeo.dispose();
        colShaftGeo.dispose();
        bandGeo.dispose();

        // Top Abacus Seating Cap for Modular Column Stacking
        const capH = 0.085 * S;
        const capMesh = markNamedPart(makeMesh(
            'pillar_top_seating_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, capH, 0.84 * S, 0.022 * S, 2, L.smooth, 1.04)),
            matTrim
        ));
        capMesh.position.set(0, L.shaftBaseY + coreH + capH * 0.35, 0);
        animGroup.add(capMesh);
        topPadMesh = capMesh;
        effectiveTopY = L.shaftBaseY + coreH + capH * 0.85;
    } else if (colonnetteStyle === 'octagonal_buttress') {
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.shaftH * 0.96, 0.16 * S, 0.018 * S, 2, L.smooth, 0.86));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const rib = makeMesh(`octagonal_rib_${i + 1}`, ribGeo, matTrim);
            rib.position.set(Math.sin(ang) * L.colonnetteOffset, L.shaftBaseY + L.shaftH * 0.48, Math.cos(ang) * L.colonnetteOffset);
            rib.rotation.y = ang;
            animGroup.add(rib);
        }
        ribGeo.dispose();

        const ironStrap = makeMesh('octagonal_iron_collar', new THREE.TorusGeometry(L.rCore * 1.12, 0.026 * S, 8, 8), matIron);
        ironStrap.position.set(0, L.shaftBaseY + L.shaftH * 0.54, 0);
        ironStrap.rotation.x = Math.PI * 0.5;
        animGroup.add(ironStrap);

        const capH = 0.09 * S;
        const octCap = markNamedPart(makeMesh(
            'pillar_octagonal_cap',
            makeLatheProfile([[0, 0], [0.42 * S, 0], [0.45 * S, capH], [0, capH]], 8, null, 35),
            matTrim
        ));
        octCap.position.set(0, L.shaftBaseY + coreH - 0.015 * S, 0);
        animGroup.add(octCap);
        topPadMesh = octCap;
        effectiveTopY = L.shaftBaseY + coreH + capH - 0.015 * S;
    } else {
        // Ruined Stub: angled broken stone fracture blocks + fallen rubble chunks seated strictly inside footing
        const shardGeo = makeFaceted(makeRoundedBox(0.24 * S, 0.18 * S, 0.22 * S, 0.025 * S, 1, 2.2));
        for (const [si, sx, sy, sz, rx, rz] of [
            [1, 0.12 * S, L.shaftBaseY + coreH - 0.02 * S, 0.08 * S, 0.26, -0.22],
            [2, -0.14 * S, L.shaftBaseY + coreH - 0.06 * S, -0.07 * S, -0.32, 0.18]
        ]) {
            const shard = makeMesh(`ruined_fracture_${si}`, shardGeo, matShaft);
            shard.position.set(sx, sy, sz);
            shard.rotation.set(rx, si * 0.9, rz);
            animGroup.add(shard);
        }
        shardGeo.dispose();

        const rubbleGeo = makeFaceted(makeRoundedBox(0.15 * S, 0.09 * S, 0.13 * S, 0.02 * S, 1, 2.1));
        for (const [ri, rx, rz] of [[1, 0.56 * S, 0.42 * S], [2, -0.52 * S, -0.46 * S], [3, -0.44 * S, 0.54 * S]]) {
            const r = makeMesh(`ruined_rubble_${ri}`, rubbleGeo, matTrim);
            r.position.set(rx, L.footTopY + 0.028 * S, rz);
            r.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
            animGroup.add(r);
        }
        rubbleGeo.dispose();
    }

    // 5. Rear Wrought-Iron Mooring Ring & Riveted Plate (Intentional Back-3/4 Detail)
    const backPlate = makeMesh('back_iron_anchor_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, 0.036 * S, 0.012 * S, 1, 2.6)), matIron);
    backPlate.position.set(-0.28 * S, L.subTopY - 0.07 * S, -(L.subW * 0.5 + 0.008 * S));
    const backRing = makeMesh('back_iron_mooring_ring', new THREE.TorusGeometry(0.052 * S, 0.013 * S, 6, 12), matIron);
    backRing.position.set(-0.28 * S, L.subTopY - 0.11 * S, -(L.subW * 0.5 + 0.032 * S));
    backRing.rotation.x = 0.25;
    animGroup.add(backPlate, backRing);

    // 6. Hero Asymmetric Accents: Wrought-Iron Gothic Lantern Sconce + Votive Candles
    if (hasLanternSconce) {
        const bracketX = -(L.dadoW * 0.44);
        const bracketY = L.dadoTopY - 0.10 * S;
        const bracketZ = L.dadoW * 0.44;
        const lanternX = -(L.footW * 0.38);
        const lanternZ = L.footW * 0.36;

        const wallPlate = markNamedPart(makeMesh(
            'lantern_wall_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.22 * S, 0.045 * S, 0.010 * S, 1, 2.6)),
            matIron
        ));
        wallPlate.position.set(bracketX, bracketY, bracketZ);
        wallPlate.rotation.y = -Math.PI * 0.25;
        animGroup.add(wallPlate);

        makeStrutBetween('lantern_bracket_arm', [bracketX, bracketY + 0.05 * S, bracketZ], [lanternX, bracketY + 0.05 * S, lanternZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_bracket_brace', [bracketX, bracketY - 0.07 * S, bracketZ], [lanternX * 0.88, bracketY + 0.04 * S, lanternZ * 0.88], 0.013 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lanternTopY = bracketY - 0.08 * S;
        makeStrutBetween('lantern_hang_chain', [lanternX, bracketY + 0.05 * S, lanternZ], [lanternX, lanternTopY, lanternZ], 0.011 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

        const lanternCap = makeMesh(
            'gothic_lantern_cap',
            makeLatheProfile([[0, 0], [0.105 * S, 0], [0.065 * S, 0.075 * S], [0.018 * S, 0.115 * S], [0, 0.125 * S]], 6, null, 35),
            matIron
        );
        lanternCap.position.set(lanternX, lanternTopY - 0.10 * S, lanternZ);
        const lanternBody = markNamedPart(makeMesh(
            'gothic_lantern_glass',
            makeLatheProfile([[0, 0], [0.072 * S, 0], [0.088 * S, 0.16 * S], [0, 0.16 * S]], 6, null, 35),
            matGlass,
            false
        ));
        lanternBody.position.set(lanternX, lanternTopY - 0.255 * S, lanternZ);
        const lanternCore = makeMesh(
            'gothic_lantern_flame',
            makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)),
            matGlow,
            false
        );
        lanternCore.position.set(lanternX, lanternTopY - 0.175 * S, lanternZ);
        const lanternBase = makeMesh(
            'gothic_lantern_bottom',
            makeLatheProfile([[0, 0], [0.028 * S, 0.03 * S], [0.082 * S, 0.065 * S], [0, 0.065 * S]], 6, null, 35),
            matIron
        );
        lanternBase.position.set(lanternX, lanternTopY - 0.315 * S, lanternZ);
        animGroup.add(lanternCap, lanternBody, lanternCore, lanternBase);

        // Votive Candle Cluster on Front-Left Footing Step (Strictly Clamped Inside Plinth)
        const candleSpecs = [
            [1, 0.56 * S, 0.54 * S, 0.14 * S, 0.030 * S],
            [2, 0.62 * S, 0.45 * S, 0.10 * S, 0.026 * S],
            [3, 0.49 * S, 0.58 * S, 0.08 * S, 0.024 * S]
        ];
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
        for (const [ci, cx, cz, ch, rWax] of candleSpecs) {
            const cGeo = makeLatheProfile([[0, 0], [rWax * 1.15, 0], [rWax, ch * 0.2], [rWax * 0.94, ch], [0, ch]], 10, null, 35);
            const candle = makeMesh(`votive_candle_${ci}`, cGeo, matWax);
            candle.position.set(cx, L.footTopY - 0.012 * S, cz);
            const cFlame = makeMesh(`votive_flame_${ci}`, flameGeo, matGlow, false);
            cFlame.position.set(cx, L.footTopY + ch + 0.008 * S, cz);
            animGroup.add(candle, cFlame);
        }
        flameGeo.dispose();
    }

    // 7. 512px Civilization Motif Decals (Front & Back Tracery Crest + Top Rosette)
    const crestMat = makeCanvasDecal('mat_gothic_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.trim,
            primaryColor: pal.brass,
            accentColor: pal.iron
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.22 });

    if (frontPanelMesh) {
        mountSurfaceDecal('gothic_front_crest', frontPanelMesh, crestMat, [panelW * 0.56, panelH * 0.56], {
            face: '+z',
            insideRecess: true,
            recessDepth: panelRecess,
            surfaceOffset: 0.0045,
            parent: animGroup
        });
    }
    if (backPanelMesh) {
        mountSurfaceDecal('gothic_back_crest', backPanelMesh, crestMat, [panelW * 0.48, panelH * 0.48], {
            face: '+z',
            insideRecess: true,
            recessDepth: panelRecess,
            surfaceOffset: 0.0045,
            parent: animGroup
        });
    }

    if (!isRuined) {
        const rosetteMat = makeCanvasDecal('mat_gothic_top_rosette', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = w * 0.032;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.lineWidth = w * 0.018;
            for (let k = 0; k < 8; k++) {
                const a = (k * Math.PI) / 4;
                ctx2d.beginPath();
                ctx2d.moveTo(cx + Math.cos(a) * r * 0.25, cy + Math.sin(a) * r * 0.25);
                ctx2d.lineTo(cx + Math.cos(a) * r * 0.94, cy + Math.sin(a) * r * 0.94);
                ctx2d.stroke();
            }
            ctx2d.fillStyle = pal.iron;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
            ctx2d.fill();
        }, { width: 512, height: 512, clipCircle: true, roughness: 0.44, metalness: 0.28 });

        mountSurfaceDecal('gothic_top_rosette', topPadMesh, rosetteMat, [0.52 * S, 0.52 * S], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.005,
            parent: animGroup
        });
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0, L.footW * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, effectiveTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, panelCenterY, panelCenterOffset + 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([footing, subPlinth, dado], { name: 'col_pillar_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([collarMesh, coreShaft, topPadMesh], { name: 'col_pillar_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });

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