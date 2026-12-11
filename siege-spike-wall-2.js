// Asset: siege_spike_wall | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2m modular medieval siege fortification wall with angled cheval-de-frise spikes, rear catwalk, and optional brazier & heraldic shield.

export const meta = {
    id: 'siege_spike_wall',
    name: 'Siege Spike Wall',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'hazard_barrier', 'tiling_wall'],
    sceneTags: ['siege', 'spike', 'wall', 'fortification', 'barricade', 'medieval', 'defense', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironwood_siege', options: ['ironwood_siege', 'obsidian_fortress', 'sandstone_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.2, step: 0.2 },
        spikeCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasBrazierAndShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Ironwood Siege Wall', values: { colorway: 'ironwood_siege', accentColor: '', wallHeight: 2.6, spikeCount: 4, hasBrazierAndShield: true, nightMode: false } },
        compact_min: { label: 'Low Bare Barricade', values: { colorway: 'ironwood_siege', accentColor: '', wallHeight: 2.2, spikeCount: 3, hasBrazierAndShield: false, nightMode: false } },
        grand_max: { label: 'Grand Obsidian Rampart', values: { colorway: 'obsidian_fortress', accentColor: '', wallHeight: 3.2, spikeCount: 5, hasBrazierAndShield: true, nightMode: false } },
        night_or_state: { label: 'Night Siege Watch', values: { colorway: 'obsidian_fortress', accentColor: '#FF6B1A', wallHeight: 2.8, spikeCount: 4, hasBrazierAndShield: true, nightMode: true } },
        alt_silhouette: { label: 'Sandstone Bastion', values: { colorway: 'sandstone_bastion', accentColor: '#D4A24C', wallHeight: 2.6, spikeCount: 5, hasBrazierAndShield: false, nightMode: false } }
    },
    relatedAssets: ['siege_battering_ram', 'fortress_watchtower_gate', 'wooden_cheval_de_frise', 'medieval_catapult_frame'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironwood_siege', 'obsidian_fortress', 'sandstone_bastion'], 'ironwood_siege');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.2, 3.2, 2.6);
    const spikeCount = clampInt(options.spikeCount, 3, 5, 4);
    const hasBrazierAndShield = options.hasBrazierAndShield !== undefined ? Boolean(options.hasBrazierAndShield) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, spikeCount, hasBrazierAndShield, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        ironwood_siege: {
            stone: '#737B86', trim: '#525964', wood: '#8C5D36', darkWood: '#5C3A1E',
            iron: '#3A414A', steel: '#B4C0CC', brass: '#D4A24C', shieldBg: '#8E2834', ember: '#FF8A2B'
        },
        obsidian_fortress: {
            stone: '#484E59', trim: '#31363F', wood: '#573B28', darkWood: '#3D2719',
            iron: '#2C313A', steel: '#A8B6C4', brass: '#C89844', shieldBg: '#2B3E5C', ember: '#FF6B1A'
        },
        sandstone_bastion: {
            stone: '#C2A67C', trim: '#8F7655', wood: '#9C6B3F', darkWood: '#6E4726',
            iron: '#3F444C', steel: '#BCC6D0', brass: '#DCAA4E', shieldBg: '#2E6A48', ember: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ironwood_siege;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.48,
        capH: 0.24,
        postW: 0.18,
        postX: 0.86,
        spikeCount,
        hasBrazierAndShield,
        spikeBaseY: 0.88,
        spikeLen: 0.72,
        spikeTipLen: 0.26,
        rSpikeBase: 0.056,
        rSpikeTip: 0.036,
        topSpikeLen: 0.30,
        topTipLen: 0.16,
        catwalkY: wallHeight - 1.02,
        catwalkD: 0.44,
        strutFootZ: -0.58,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matStone = makeMat('mat_siege_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_siege_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_siege_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, aoYRange: [0, L.wallH]
    });
    const matDarkWood = makeMat('mat_siege_darkwood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.72, metalness: 0.03, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_siege_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_siege_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_siege_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matEmber = makeMat('mat_siege_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.30,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matShieldDecal = makeCanvasDecal('mat_siege_shield_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.shieldBg,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5',
            transparentBg: true
        });
    }, { size: 256, roughness: 0.58, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironwood_siege;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_siege_stone) matByName.mat_siege_stone.color.set(p.stone);
        if (matByName.mat_siege_trim) matByName.mat_siege_trim.color.set(p.trim);
        if (matByName.mat_siege_wood) matByName.mat_siege_wood.color.set(p.wood);
        if (matByName.mat_siege_darkwood) matByName.mat_siege_darkwood.color.set(p.darkWood);
        if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
        if (matByName.mat_siege_steel) matByName.mat_siege_steel.color.set(p.steel);
        if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
        if (matByName.mat_siege_ember) {
            matByName.mat_siege_ember.color.set(eHex);
            setDayEmissive(matByName.mat_siege_ember, eHex, 0.30);
            setNightEmissive(matByName.mat_siege_ember, eHex, 1.55);
        }
    });

    // ---- 1. Primary 2.000m Grid-Locked Structural Tiers (Flat x = ±1.000m Mating Faces) ----
    const plinthBase = markNamedPart(makeMesh(
        'wall_plinth_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.08, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    plinthBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(plinthBase);

    const coreH = L.wallH - L.dadoH - L.capH;
    const coreBody = markNamedPart(makeMesh(
        'wall_core_body',
        makeRoundedBox(L.wallW, coreH, L.wallD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    coreBody.position.set(0, L.dadoH + coreH * 0.5, 0);
    animGroup.add(coreBody);

    const topBeam = markNamedPart(makeMesh(
        'wall_top_beam',
        makeRoundedBox(L.wallW, L.capH, L.wallD + 0.07, 0.016, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matDarkWood
    ));
    topBeam.position.set(0, L.wallH - L.capH * 0.5, 0);
    animGroup.add(topBeam);

    // ---- 2. Secondary Flanking Timber Posts, Iron Straps & Recessed Embrasure (Strictly |x| <= 0.985m) ----
    const postH = coreH - 0.02;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.wallD + 0.056, 0.016, 2, L.smoothness));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036, 0.08, L.wallD + 0.09, 0.014, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`wall_post_${tag}`, postGeo, matWood));
        post.position.set(sgn * L.postX, L.dadoH + postH * 0.5 + 0.01, 0);
        animGroup.add(post);

        const cap = makeMesh(`post_cap_${tag}`, capGeo, matIron);
        cap.position.set(sgn * L.postX, L.wallH + 0.04, 0);
        animGroup.add(cap);
    }
    postGeo.dispose();
    capGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.96, 0.09, L.wallD + 0.036, 0.010, 1, 2.6));
    const bandYLow = L.dadoH + 0.16;
    const bandYHigh = L.wallH - L.capH - 0.16;
    const bandLower = markNamedPart(makeMesh('iron_band_lower', bandGeo, matIron));
    bandLower.position.set(0, bandYLow, 0);
    const bandUpper = markNamedPart(makeMesh('iron_band_upper', bandGeo, matIron));
    bandUpper.position.set(0, bandYHigh, 0);
    animGroup.add(bandLower, bandUpper);
    bandGeo.dispose();

    const embrasure = markNamedPart(makeMesh(
        'wall_embrasure_frame',
        makeRecessedPanel(0.54, 0.62, 0.10, 0.075, 0.042, 0.012, { upAxis: '+z' }),
        matTrim
    ));
    embrasure.position.set(0, L.wallH - L.capH - 0.54, L.wallD * 0.5 + 0.035);
    animGroup.add(embrasure);

    const slitBar = makeMesh('embrasure_iron_bar', makeRoundedBox(0.032, 0.48, 0.032, 0.006, 1, 2.6), matIron);
    slitBar.position.set(0, L.wallH - L.capH - 0.54, L.wallD * 0.5 + 0.062);
    animGroup.add(slitBar);

    // ---- 3. Forward Cheval-de-Frise Siege Spikes (Timber Shafts + Faceted Steel Tips) ----
    const spikeShaftGeo = makeLatheProfile([
        [0, 0],
        [L.rSpikeBase, 0],
        [L.rSpikeBase * 0.94, L.spikeLen * 0.55],
        [L.rSpikeTip, L.spikeLen],
        [0, L.spikeLen]
    ], 10);
    const spikeTipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rSpikeTip * 1.16, 0],
        [L.rSpikeTip * 1.24, L.spikeTipLen * 0.20],
        [L.rSpikeTip * 0.34, L.spikeTipLen * 0.78],
        [0, L.spikeTipLen]
    ], 4)));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.14, 0.07, 0.014, 1, 2.6));

    const spikeSpan = 1.32;
    for (let i = 0; i < L.spikeCount; i++) {
        const u = L.spikeCount > 1 ? i / (L.spikeCount - 1) : 0.5;
        const sx = (u - 0.5) * spikeSpan;
        const sy = L.spikeBaseY + (i % 2 === 0 ? 0.04 : -0.05);
        const pitchRad = 1.16 + (rand() - 0.5) * 0.08;
        const yawRad = (rand() - 0.5) * 0.09;

        const collar = makeMesh(`spike_collar_${i + 1}`, collarGeo, matIron);
        collar.position.set(sx, sy, L.wallD * 0.5 + 0.018);
        animGroup.add(collar);

        const spikeGrp = makeGroup(`siege_spike_${i + 1}`);
        spikeGrp.position.set(sx, sy, L.wallD * 0.5 - 0.04);
        spikeGrp.rotation.set(pitchRad, yawRad, 0);

        const shaft = markNamedPart(makeMesh(`spike_shaft_${i + 1}`, spikeShaftGeo, matWood));
        const tip = markNamedPart(makeMesh(`spike_tip_${i + 1}`, spikeTipGeo, matSteel));
        tip.position.set(0, L.spikeLen - 0.025, 0);

        spikeGrp.add(shaft, tip);
        animGroup.add(spikeGrp);
    }
    spikeShaftGeo.dispose();
    spikeTipGeo.dispose();
    collarGeo.dispose();

    // ---- 4. Top Battlement Palisade Spikes ----
    const topShaftGeo = makeLatheProfile([
        [0, 0],
        [0.048, 0],
        [0.044, L.topSpikeLen * 0.65],
        [0.032, L.topSpikeLen],
        [0, L.topSpikeLen]
    ], 8);
    const topTipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.038, 0],
        [0.042, L.topTipLen * 0.22],
        [0.014, L.topTipLen * 0.78],
        [0, L.topTipLen]
    ], 4)));

    const topCount = L.spikeCount + 1;
    const topSpan = 1.38;
    for (let i = 0; i < topCount; i++) {
        const u = topCount > 1 ? i / (topCount - 1) : 0.5;
        const tx = (u - 0.5) * topSpan;
        const hJitter = (i % 2 === 0 ? 0.04 : -0.02);

        const tGrp = makeGroup(`top_palisade_${i + 1}`);
        tGrp.position.set(tx, L.wallH - 0.04, 0.05);
        tGrp.rotation.set(0.14 + (rand() - 0.5) * 0.06, 0, (rand() - 0.5) * 0.05);

        const tShaft = makeMesh(`top_spike_shaft_${i + 1}`, topShaftGeo, matDarkWood);
        tShaft.scale.set(1, 1 + hJitter, 1);
        const tTip = makeMesh(`top_spike_tip_${i + 1}`, topTipGeo, matSteel);
        tTip.position.set(0, L.topSpikeLen * (1 + hJitter) - 0.02, 0);

        tGrp.add(tShaft, tTip);
        animGroup.add(tGrp);
    }
    topShaftGeo.dispose();
    topTipGeo.dispose();

    // ---- 5. Back-3/4 Polish: Rear Defender Catwalk, Corbels & Grounded Buttress Struts ----
    const catwalk = markNamedPart(makeMesh(
        'rear_catwalk',
        makeRoundedBox(1.88, 0.075, L.catwalkD, 0.012, 1, 2.5),
        matWood
    ));
    catwalk.position.set(0, L.catwalkY, -(L.wallD * 0.5 + L.catwalkD * 0.5 - 0.03));
    animGroup.add(catwalk);

    const footGeo = makeRoundedBox(0.22, 0.16, 0.26, 0.014, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const foot = markNamedPart(makeMesh(`rear_foot_${tag}`, footGeo, matTrim));
        foot.position.set(sgn * 0.66, 0.08, L.strutFootZ);
        animGroup.add(foot);

        const strut = markNamedPart(makeStrutBetween(
            `rear_strut_${tag}`,
            [sgn * 0.66, 0.11, L.strutFootZ + 0.02],
            [sgn * 0.66, L.catwalkY + 0.02, -(L.wallD * 0.5 - 0.04)],
            [0.055, 0.048],
            matDarkWood,
            { embed: 0.04, radialSeg: 8 }
        ));
        animGroup.add(strut);

        const corbel = makeStrutBetween(
            `catwalk_corbel_${tag}`,
            [sgn * 0.66, L.catwalkY - 0.34, -(L.wallD * 0.5 - 0.02)],
            [sgn * 0.66, L.catwalkY - 0.02, -(L.wallD * 0.5 + L.catwalkD - 0.08)],
            [0.038, 0.034],
            matIron,
            { embed: 0.03, radialSeg: 6 }
        );
        animGroup.add(corbel);
    }
    footGeo.dispose();

    // ---- 6. Tertiary Detail: Chiseled Ashlar Blocks & Chunky Rivets ----
    const ashlarSpecs = [
        [-0.58, L.dadoH + 0.52, L.wallD * 0.5 + 0.008, 0.24, 0.14],
        [0.54, L.dadoH + 0.92, L.wallD * 0.5 + 0.008, 0.26, 0.13],
        [-0.22, 0.24, L.wallD * 0.5 + 0.046, 0.28, 0.15],
        [0.42, L.dadoH + 0.44, -(L.wallD * 0.5 + 0.008), 0.24, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const block = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.026, 0.008, 1, 2.5), matTrim);
        block.position.set(ax, ay, az);
        animGroup.add(block);
    }

    const rRivet = 0.022;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    const rivetCoords = [
        [-0.86, bandYLow, L.wallD * 0.5 + 0.024],
        [0.86, bandYLow, L.wallD * 0.5 + 0.024],
        [-0.86, bandYHigh, L.wallD * 0.5 + 0.024],
        [0.86, bandYHigh, L.wallD * 0.5 + 0.024],
        [-0.86, bandYHigh, -(L.wallD * 0.5 + 0.024)],
        [0.86, bandYHigh, -(L.wallD * 0.5 + 0.024)]
    ];
    for (let i = 0; i < rivetCoords.length; i++) {
        const rv = makeMesh(`iron_rivet_${i + 1}`, rivetGeo, matSteel);
        rv.position.set(rivetCoords[i][0], rivetCoords[i][1], rivetCoords[i][2]);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // ---- 7. Optional Structure Toggle: Iron Fire-Brazier & Heraldic War Shield ----
    if (L.hasBrazierAndShield) {
        const brazierY = L.wallH - L.capH - 0.44;
        const brazierX = -0.58;
        const brazierZ = L.wallD * 0.5 + 0.16;

        const arm = markNamedPart(makeStrutBetween(
            'brazier_bracket',
            [brazierX, brazierY - 0.16, L.wallD * 0.5 - 0.02],
            [brazierX, brazierY - 0.02, brazierZ],
            [0.024, 0.020],
            matIron,
            { embed: 0.03, radialSeg: 6 }
        ));
        animGroup.add(arm);

        const bowlGeo = makeLatheProfile([
            [0, 0],
            [0.055, 0],
            [0.105, 0.075],
            [0.125, 0.14],
            [0.095, 0.14],
            [0.078, 0.055],
            [0, 0.055]
        ], 8);
        const bowl = markNamedPart(makeMesh('brazier_bowl', bowlGeo, matIron));
        bowl.position.set(brazierX, brazierY - 0.02, brazierZ);
        animGroup.add(bowl);
        bowlGeo.dispose();

        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.072, 0));
        const embers = markNamedPart(makeMesh('brazier_embers', emberGeo, matEmber, false));
        embers.position.set(brazierX, brazierY + 0.11, brazierZ);
        embers.scale.set(1.05, 0.78, 1.05);
        animGroup.add(embers);
        emberGeo.dispose();

        const shieldGrp = makeGroup('heraldic_shield_group');
        shieldGrp.position.set(0.58, L.wallH - L.capH - 0.52, L.wallD * 0.5 + 0.036);
        const shieldPts = [
            [-0.17, 0.21], [0.17, 0.21], [0.16, -0.02], [0.09, -0.17], [0, -0.24], [-0.09, -0.17], [-0.16, -0.02]
        ];
        const shieldRim = markNamedPart(makeMesh(
            'war_shield_rim',
            bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.044, 0.010, { axis: 'z', cornerRadius: 0.014 })),
            matBrass
        ));
        const shieldBody = markNamedPart(makeMesh(
            'war_shield_body',
            makeBeveledExtrude(shieldPts.map(([px, py]) => [px * 0.86, py * 0.86]), 0.052, 0.008, { axis: 'z', cornerRadius: 0.012 }),
            matDarkWood
        ));
        shieldBody.position.set(0, 0, 0.008);

        const shieldBoss = makeMesh('war_shield_boss', new THREE.SphereGeometry(0.046, 10, 8), matBrass);
        shieldBoss.scale.set(1, 1, 0.55);
        shieldBoss.position.set(0, 0.02, 0.042);

        shieldGrp.add(shieldRim, shieldBody, shieldBoss);
        animGroup.add(shieldGrp);

        mountSurfaceDecal('war_shield_emblem', shieldBody, matShieldDecal, [0.24, 0.32], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.005,
            conformToSurface: 'auto',
            parent: shieldGrp
        });
    }

    // ---- 8. Standard Modular Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.wallH - 0.54, L.wallD * 0.5 + 0.08], [0, 0, 0], { accepts: ['prop_small', 'weapon_melee'] });

    addAutoCollider([plinthBase, coreBody, topBeam], {
        name: 'col_wall_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    addCollider({
        name: 'col_spike_zone',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.spikeBaseY + 0.16, L.wallD * 0.5 + 0.42],
        halfExtents: [0.84, 0.34, 0.42],
        layer: 'architecture'
    });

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