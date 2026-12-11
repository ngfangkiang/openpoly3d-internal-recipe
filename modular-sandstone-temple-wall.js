// Asset: modular_sandstone_temple_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m seamless sandstone temple wall (dado + recessed hieroglyph niche + cavetto/crenellated crown + twin braziers)
// Rig: static_diorama | Grid Lock: 2.0m x 0.34m | PBR: matte sandstone (0.89) vs lapis glaze (0.44) vs burnished bronze (0.26)

export const meta = {
    id: 'modular_sandstone_temple_wall',
    name: 'Modular Sandstone Temple Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'sacred_relief'],
    sceneTags: ['sandstone', 'temple', 'wall', 'modular', 'ancient', 'desert', 'dungeon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunlit_sandstone', options: ['sunlit_sandstone', 'red_petra', 'obsidian_shrine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'cavetto_sun', options: ['cavetto_sun', 'crenellated', 'ruined_step'] },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Sunlit Temple Wall', values: { colorway: 'sunlit_sandstone', accentColor: '', wallHeight: 3.0, topTrimStyle: 'cavetto_sun', hasBraziers: true, nightMode: false } },
        compact_min: { label: 'Low Ruined Parapet', values: { colorway: 'sunlit_sandstone', accentColor: '', wallHeight: 2.6, topTrimStyle: 'ruined_step', hasBraziers: false, nightMode: false } },
        grand_max: { label: 'Tall Petra Battlement', values: { colorway: 'red_petra', accentColor: '', wallHeight: 3.4, topTrimStyle: 'crenellated', hasBraziers: true, nightMode: false } },
        night_or_state: { label: 'Lit Shrine Night', values: { colorway: 'obsidian_shrine', accentColor: '#FF9E2C', wallHeight: 3.2, topTrimStyle: 'cavetto_sun', hasBraziers: true, nightMode: true } },
        alt_silhouette: { label: 'Carved Red Crenels', values: { colorway: 'red_petra', accentColor: '#00E5FF', wallHeight: 2.8, topTrimStyle: 'crenellated', hasBraziers: false, nightMode: false } }
    },
    relatedAssets: [
        'modular_sandstone_temple_arch',
        'modular_sandstone_temple_pillar',
        'sandstone_obelisk_brazier',
        'ancient_temple_offering_altar'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunlit_sandstone', 'red_petra', 'obsidian_shrine'], 'sunlit_sandstone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['cavetto_sun', 'crenellated', 'ruined_step'], 'cavetto_sun');
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasBraziers, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        sunlit_sandstone: {
            stone: '#D8B986',
            stoneDark: '#B38F5C',
            carved: '#E6CFA2',
            lapis: '#28648A',
            gold: '#D4A24C',
            bronze: '#7E5D34',
            flame: '#FF9E2C'
        },
        red_petra: {
            stone: '#C57B5A',
            stoneDark: '#96563D',
            carved: '#D9997A',
            lapis: '#2E7D78',
            gold: '#D8A852',
            bronze: '#6B4830',
            flame: '#FF7B2C'
        },
        obsidian_shrine: {
            stone: '#5E5650',
            stoneDark: '#433D39',
            carved: '#7D7268',
            lapis: '#2A4E7A',
            gold: '#D9A74A',
            bronze: '#4D4135',
            flame: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunlit_sandstone;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.46,
        corniceH: 0.24,
        crownExtraH: topTrimStyle === 'crenellated' ? 0.24 : (topTrimStyle === 'ruined_step' ? 0.16 : 0.12),
        shaftBotY: 0.46,
        shaftTopY: wallHeight - 0.24,
        shaftH: wallHeight - 0.70,
        pilasterX: 0.76,
        pilasterW: 0.24,
        nicheW: 1.02,
        nicheH: clamp(wallHeight - 1.18, 1.32, 1.96, 1.62),
        nicheD: 0.14,
        nicheRecess: 0.09,
        nicheY: 0.46 + (wallHeight - 0.70) * 0.48,
        brazierY: 0.46 + (wallHeight - 0.70) * 0.56,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_temple_sandstone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        aoYRange: [0, L.wallH]
    });
    const matStoneDark = makeMat('mat_temple_sandstone_dark', 'stone_mineral', {
        color: pal.stoneDark,
        roughness: 0.86,
        metalness: 0.03,
        aoYRange: [0, L.wallH]
    });
    const matCarved = makeMat('mat_temple_carved', 'stone_mineral', {
        color: pal.carved,
        roughness: 0.83,
        metalness: 0.04,
        aoYRange: [0, L.wallH]
    });
    const matLapis = makeMat('mat_temple_lapis', 'secondary_trim', {
        color: pal.lapis,
        roughness: 0.44,
        metalness: 0.08,
        clearcoat: 0.25,
        clearcoatRoughness: 0.35
    });
    const matGold = makeMat('mat_temple_gold', 'metal_hardware', {
        color: pal.gold,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBronze = makeMat('mat_temple_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.84
    });
    const matEmber = makeMat('mat_temple_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSteleDecal = makeCanvasDecal('mat_temple_hieroglyph_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.carved,
            primaryColor: pal.stoneDark,
            accentColor: pal.gold,
            transparentBg: true
        });
        ctx.save();
        ctx.strokeStyle = pal.stoneDark;
        ctx.lineWidth = Math.max(4, w * 0.016);
        ctx.strokeRect(w * 0.12, h * 0.08, w * 0.76, h * 0.84);
        ctx.fillStyle = pal.lapis;
        ctx.fillRect(w * 0.16, h * 0.12, w * 0.68, h * 0.055);
        ctx.fillRect(w * 0.16, h * 0.825, w * 0.68, h * 0.055);
        ctx.fillStyle = pal.gold;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.30, w * 0.095, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = Math.max(3, w * 0.012);
        for (let r = 0; r < 3; r++) {
            const ry = h * (0.48 + r * 0.11);
            ctx.beginPath();
            ctx.moveTo(w * 0.22, ry);
            ctx.lineTo(w * 0.78, ry);
            ctx.stroke();
        }
        ctx.restore();
    }, {
        width: 512,
        height: 512,
        roughness: 0.78,
        metalness: 0.08,
        transparent: true,
        alphaTest: 0.2
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunlit_sandstone;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_temple_sandstone) matByName.mat_temple_sandstone.color.set(p.stone);
        if (matByName.mat_temple_sandstone_dark) matByName.mat_temple_sandstone_dark.color.set(p.stoneDark);
        if (matByName.mat_temple_carved) matByName.mat_temple_carved.color.set(p.carved);
        if (matByName.mat_temple_lapis) matByName.mat_temple_lapis.color.set(p.lapis);
        if (matByName.mat_temple_gold) matByName.mat_temple_gold.color.set(p.gold);
        if (matByName.mat_temple_bronze) matByName.mat_temple_bronze.color.set(p.bronze);
        if (matByName.mat_temple_flame) {
            matByName.mat_temple_flame.color.set(f);
            setDayEmissive(matByName.mat_temple_flame, f, 0.32);
            setNightEmissive(matByName.mat_temple_flame, f, 1.55);
        }
    });

    // --- Tier 1: Seamless 2.000m Dado Base ---
    const dadoMain = markNamedPart(makeMesh(
        'temple_dado_base',
        makeRoundedBox(L.wallW, L.dadoH - 0.08, L.wallD + 0.07, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matStoneDark
    ));
    dadoMain.position.set(0, (L.dadoH - 0.08) * 0.5, 0);
    animGroup.add(dadoMain);

    const dadoLedge = markNamedPart(makeMesh(
        'temple_dado_ledge',
        makeRoundedBox(L.wallW, 0.08, L.wallD + 0.04, 0.012, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matCarved
    ));
    dadoLedge.position.set(0, L.dadoH - 0.04, 0);
    animGroup.add(dadoLedge);

    // --- Tier 2: Seamless 2.000m Core Shaft ---
    const coreWall = markNamedPart(makeMesh(
        'temple_wall_core',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    coreWall.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(coreWall);

    const lapisBandFront = markNamedPart(makeMesh(
        'temple_lapis_inlay_front',
        makeRoundedBox(L.wallW - 0.016, 0.064, 0.024, 0.006, 1, 2.5),
        matLapis
    ));
    lapisBandFront.position.set(0, L.shaftTopY - 0.075, L.wallD * 0.5 + 0.008);
    animGroup.add(lapisBandFront);

    const lapisBandBack = makeMesh(
        'temple_lapis_inlay_back',
        makeRoundedBox(L.wallW - 0.016, 0.056, 0.020, 0.006, 1, 2.5),
        matLapis
    );
    lapisBandBack.position.set(0, L.shaftTopY - 0.075, -L.wallD * 0.5 - 0.006);
    animGroup.add(lapisBandBack);

    // --- Twin Fluted Temple Pilasters (Front & Back Masonry Piers, strictly inboard |x| <= 0.89m) ---
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.shaftH - 0.04, 0.088, 0.014, 2, L.smooth));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.045, 0.11, 0.125, 0.014, 2, L.smooth, 1.12));
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.04, 0.10, 0.115, 0.012, 2, L.smooth, 0.90));
    const goldCollarGeo = makeRoundedBox(L.pilasterW + 0.016, 0.036, 0.098, 0.008, 1, 2.5);
    const backPierGeo = makeRoundedBox(L.pilasterW - 0.02, L.shaftH - 0.06, 0.056, 0.010, 1, L.smooth);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;

        const pilaster = markNamedPart(makeMesh(`temple_pilaster_${tag}`, pilasterGeo, matCarved));
        pilaster.position.set(px, L.shaftBotY + L.shaftH * 0.5, L.wallD * 0.5 + 0.032);
        animGroup.add(pilaster);

        const cap = makeMesh(`temple_pilaster_cap_${tag}`, capGeo, matStoneDark);
        cap.position.set(px, L.shaftTopY - 0.065, L.wallD * 0.5 + 0.042);
        animGroup.add(cap);

        const plinth = makeMesh(`temple_pilaster_plinth_${tag}`, plinthGeo, matStoneDark);
        plinth.position.set(px, L.shaftBotY + 0.055, L.wallD * 0.5 + 0.038);
        animGroup.add(plinth);

        const collar = makeMesh(`temple_pilaster_gold_band_${tag}`, goldCollarGeo, matGold);
        collar.position.set(px, L.shaftTopY - 0.145, L.wallD * 0.5 + 0.034);
        animGroup.add(collar);

        const backPier = makeMesh(`temple_back_buttress_${tag}`, backPierGeo, matStoneDark);
        backPier.position.set(px, L.shaftBotY + L.shaftH * 0.5, -L.wallD * 0.5 - 0.018);
        animGroup.add(backPier);
    }
    pilasterGeo.dispose();
    capGeo.dispose();
    plinthGeo.dispose();
    goldCollarGeo.dispose();
    backPierGeo.dispose();

    // --- Central Recessed Sanctuary Niche & Hieroglyph Stele ---
    const nicheFrame = markNamedPart(makeMesh(
        'temple_sanctuary_niche',
        makeRecessedPanel(L.nicheW, L.nicheH, L.nicheD, 0.09, L.nicheRecess, 0.012),
        matCarved
    ));
    nicheFrame.position.set(0, L.nicheY, L.wallD * 0.5 + 0.042);
    animGroup.add(nicheFrame);

    const steleW = L.nicheW - 0.24;
    const steleH = L.nicheH - 0.24;
    const steleMesh = markNamedPart(makeMesh(
        'temple_hieroglyph_stele',
        bakeConvexEdgeHighlight(makeRoundedBox(steleW, steleH, 0.042, 0.008, 1, 2.5)),
        matStone
    ));
    steleMesh.position.set(0, L.nicheY, L.wallD * 0.5 + 0.042 + L.nicheD * 0.5 - L.nicheRecess + 0.016);
    animGroup.add(steleMesh);

    mountSurfaceDecal('temple_hieroglyph_relief', steleMesh, matSteleDecal, [steleW * 0.88, steleH * 0.88], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const nicheSill = makeMesh(
        'temple_niche_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.nicheW + 0.08, 0.068, 0.16, 0.012, 2, L.smooth)),
        matStoneDark
    );
    nicheSill.position.set(0, L.nicheY - L.nicheH * 0.5 - 0.02, L.wallD * 0.5 + 0.058);
    animGroup.add(nicheSill);

    const scarabGem = markNamedPart(makeMesh(
        'temple_niche_scarab_gem',
        makeFaceted(new THREE.OctahedronGeometry(0.048, 0)),
        matEmber,
        false
    ));
    scarabGem.scale.set(0.85, 1.15, 0.55);
    scarabGem.position.set(0, L.nicheY + L.nicheH * 0.5 - 0.045, L.wallD * 0.5 + 0.118);
    animGroup.add(scarabGem);

    // --- Back-3/4 Recessed Masonry Panel & Bronze Wall Rings ---
    const backRecess = markNamedPart(makeMesh(
        'temple_back_recess_bay',
        makeRecessedPanel(0.96, L.nicheH * 0.82, 0.10, 0.08, 0.06, 0.010, { face: '-z' }),
        matStoneDark
    ));
    backRecess.position.set(0, L.nicheY - 0.04, -L.wallD * 0.5 - 0.025);
    animGroup.add(backRecess);

    const rRing = 0.048;
    const backRingGeo = new THREE.TorusGeometry(rRing, 0.011, 6, 12);
    const backBossGeo = makeRoundedBox(0.068, 0.068, 0.036, 0.010, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * 0.34;
        const boss = makeMesh(`temple_back_ring_boss_${tag}`, backBossGeo, matBronze);
        boss.position.set(bx, L.shaftBotY + 0.62, -L.wallD * 0.5 - 0.012);
        const ring = makeMesh(`temple_back_tie_ring_${tag}`, backRingGeo, matGold);
        ring.position.set(bx, L.shaftBotY + 0.56, -L.wallD * 0.5 - 0.036);
        ring.rotation.x = 0.18;
        animGroup.add(boss, ring);
    }
    backRingGeo.dispose();
    backBossGeo.dispose();

    // --- Anti-Tiling Chiseled Ashlar Relief Blocks (Strictly Inboard |x| <= 0.84m) ---
    const ashlarSpecs = [
        { x: -0.76, y: L.shaftBotY + 0.34, z: -L.wallD * 0.5 - 0.038, w: 0.22, h: 0.12 },
        { x: 0.74, y: L.shaftBotY + 1.04, z: -L.wallD * 0.5 - 0.038, w: 0.20, h: 0.13 },
        { x: -0.32, y: L.shaftTopY - 0.26, z: -L.wallD * 0.5 - 0.012, w: 0.26, h: 0.11 },
        { x: 0.36, y: L.shaftBotY + 0.18, z: L.wallD * 0.5 + 0.010, w: 0.24, h: 0.10 },
        { x: -0.38, y: L.shaftBotY + 0.18, z: L.wallD * 0.5 + 0.010, w: 0.22, h: 0.10 }
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const sp = ashlarSpecs[i];
        const block = makeMesh(
            `temple_ashlar_relief_${i + 1}`,
            makeRoundedBox(sp.w, sp.h, 0.026, 0.007, 1, 2.5),
            i % 2 === 0 ? matCarved : matStoneDark
        );
        block.position.set(sp.x, sp.y, sp.z);
        block.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(block);
    }

    // --- Tier 3: Seamless 2.000m Cornice & Top Trim Variations ---
    const corniceMain = markNamedPart(makeMesh(
        'temple_cornice_lintel',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.11, 0.016, { segments: 2, smoothness: L.smooth, flatAxes: ['x'], taper: 1.06 }),
        matCarved
    ));
    corniceMain.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMain);

    // Top-Down Coping Slabs (strictly inset <= 0.992m so zero X-seam Z-fighting)
    const copingGeo = makeRoundedBox(0.62, 0.038, L.wallD + 0.02, 0.008, 1, 2.5);
    for (const [ci, cx] of [-0.65, 0.0, 0.65].entries()) {
        const slab = makeMesh(`temple_top_coping_${ci + 1}`, copingGeo, ci === 1 ? matStone : matStoneDark);
        slab.position.set(cx, L.wallH + 0.012, 0);
        animGroup.add(slab);
    }
    copingGeo.dispose();

    if (topTrimStyle === 'cavetto_sun') {
        const dentilGeo = makeRoundedBox(0.085, 0.056, 0.042, 0.006, 1, 2.5);
        for (let di = 0; di < 9; di++) {
            const dx = -0.84 + di * 0.21;
            const dentil = makeMesh(`temple_dentil_${di + 1}`, dentilGeo, matStoneDark);
            dentil.position.set(dx, L.wallH - L.corniceH - 0.018, L.wallD * 0.5 + 0.036);
            animGroup.add(dentil);
        }
        dentilGeo.dispose();

        const wingPts = [
            [-0.44, 0.05], [-0.18, 0.08], [0.18, 0.08], [0.44, 0.05],
            [0.36, -0.05], [0.14, -0.03], [-0.14, -0.03], [-0.36, -0.05]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.046, 0.008, { axis: 'z', cornerRadius: 0.008 }));
        const wingedEmblem = markNamedPart(makeMesh('temple_winged_sun_crest', wingGeo, matGold));
        wingedEmblem.position.set(0, L.wallH - L.corniceH * 0.44, L.wallD * 0.5 + 0.068);
        animGroup.add(wingedEmblem);
        wingGeo.dispose();

        const rSun = 0.062;
        const sunOrb = makeMesh('temple_sun_disk_orb', new THREE.SphereGeometry(rSun, 12, 10), matGold);
        sunOrb.scale.set(1.0, 1.0, 0.55);
        sunOrb.position.set(0, L.wallH - L.corniceH * 0.42, L.wallD * 0.5 + 0.095);
        animGroup.add(sunOrb);
    } else if (topTrimStyle === 'crenellated') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.24, L.wallD + 0.04, 0.014, 2, L.smooth, 0.88));
        const merlonCapGeo = makeRoundedBox(0.36, 0.048, L.wallD + 0.06, 0.008, 1, 2.5);
        for (const [mi, mx] of [-0.74, -0.25, 0.25, 0.74].entries()) {
            const merlon = markNamedPart(makeMesh(`temple_merlon_${mi + 1}`, merlonGeo, matStone));
            merlon.position.set(mx, L.wallH + 0.125, 0);
            const cap = makeMesh(`temple_merlon_cap_${mi + 1}`, merlonCapGeo, matCarved);
            cap.position.set(mx, L.wallH + 0.245, 0);
            animGroup.add(merlon, cap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else {
        const ruinedBlocks = [
            { x: -0.68, w: 0.44, h: 0.16, rotZ: 0.025 },
            { x: -0.14, w: 0.36, h: 0.09, rotZ: -0.04 },
            { x: 0.58, w: 0.52, h: 0.14, rotZ: -0.02 }
        ];
        for (let ri = 0; ri < ruinedBlocks.length; ri++) {
            const rb = ruinedBlocks[ri];
            const rMesh = markNamedPart(makeMesh(
                `temple_ruined_parapet_${ri + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(rb.w, rb.h, L.wallD - 0.02, 0.014, 1, 2.4)),
                ri === 1 ? matStoneDark : matStone
            ));
            rMesh.position.set(rb.x, L.wallH + rb.h * 0.5 + 0.015, 0);
            rMesh.rotation.z = rb.rotZ;
            animGroup.add(rMesh);
        }
    }

    // --- Optional Twin Bronze Temple Braziers ---
    if (hasBraziers) {
        const bowlGeo = makeLatheProfile([
            [0.0, 0.0],
            [0.032, 0.0],
            [0.044, 0.04],
            [0.096, 0.095],
            [0.105, 0.135],
            [0.086, 0.135],
            [0.070, 0.095],
            [0.0, 0.090]
        ], 12);
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.19, 0.15, 0.012, 1, 2.5));
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.062, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * L.pilasterX;
            const bz = L.wallD * 0.5 + 0.115;

            const bracket = markNamedPart(makeMesh(`temple_brazier_bracket_${tag}`, bracketGeo, matBronze));
            bracket.position.set(bx, L.brazierY - 0.04, L.wallD * 0.5 + 0.088);
            animGroup.add(bracket);

            const bowl = markNamedPart(makeMesh(`temple_brazier_bowl_${tag}`, bowlGeo, matGold));
            bowl.position.set(bx, L.brazierY + 0.03, bz + 0.045);
            animGroup.add(bowl);

            const flame = markNamedPart(makeMesh(`temple_brazier_flame_${tag}`, flameGeo, matEmber, false));
            flame.scale.set(0.82, 1.38, 0.82);
            flame.position.set(bx, L.brazierY + 0.185, bz + 0.045);
            animGroup.add(flame);
        }
        bowlGeo.dispose();
        bracketGeo.dispose();
        flameGeo.dispose();
    }

    // --- Modular Snap Sockets & Analytical Collider ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.nicheY - L.nicheH * 0.5 + 0.02, L.wallD * 0.5 + 0.11], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_temple_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}