// Asset: siege_spike_wall | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2m grid-locked modular siege palisade with multi-tier iron spikes, rear firing step, heraldic mantlet & braziers.

export const meta = {
    id: 'siege_spike_wall',
    name: 'Siege Spike Wall',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'defensive_barrier', 'tiling_wall', 'hazard_spikes'],
    sceneTags: ['siege', 'spike', 'wall', 'palisade', 'barricade', 'fortification', 'medieval', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironwood_siege', options: ['ironwood_siege', 'viking_oak', 'blackened_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.4, min: 1.8, max: 3.0, step: 0.2 },
        spikeRows: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasShieldAndBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Ironwood Siege Wall', values: { colorway: 'ironwood_siege', accentColor: '', wallHeight: 2.4, spikeRows: 2, hasShieldAndBrazier: true, nightMode: false } },
        compact_min: { label: 'Low Bare Palisade', values: { colorway: 'ironwood_siege', accentColor: '', wallHeight: 1.8, spikeRows: 1, hasShieldAndBrazier: false, nightMode: false } },
        grand_max: { label: 'Tall Triple-Spike Bastion', values: { colorway: 'viking_oak', accentColor: '', wallHeight: 3.0, spikeRows: 3, hasShieldAndBrazier: true, nightMode: false } },
        night_or_state: { label: 'Night Siege Braziers', values: { colorway: 'blackened_bastion', accentColor: '#FF8C24', wallHeight: 2.4, spikeRows: 3, hasShieldAndBrazier: true, nightMode: true } },
        alt_silhouette: { label: 'Nordic Timber Rampart', values: { colorway: 'viking_oak', accentColor: '#2F6FD6', wallHeight: 2.6, spikeRows: 2, hasShieldAndBrazier: false, nightMode: false } }
    },
    relatedAssets: ['siege_gatehouse_arch', 'siege_corner_watchpost', 'portable_cheval_de_frise', 'medieval_battering_ram'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironwood_siege', 'viking_oak', 'blackened_bastion'], 'ironwood_siege');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.8, 3.0, 2.4);
    const spikeRows = clampInt(options.spikeRows, 1, 3, 2);
    const hasShieldAndBrazier = options.hasShieldAndBrazier !== undefined ? Boolean(options.hasShieldAndBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, spikeRows, hasShieldAndBrazier, nightMode });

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
            wood: '#8D5E38', woodDark: '#5C3B21', stone: '#6E7682',
            iron: '#383F49', steel: '#B0BCC8', brass: '#D4A24C',
            cloth: '#B83842', ember: '#FF9E2C'
        },
        viking_oak: {
            wood: '#9E7348', woodDark: '#6B4A2B', stone: '#7A8594',
            iron: '#3E4652', steel: '#C2CDD8', brass: '#C9924A',
            cloth: '#2F6FD6', ember: '#FF9E2C'
        },
        blackened_bastion: {
            wood: '#4E413B', woodDark: '#302825', stone: '#4D535E',
            iron: '#2B3038', steel: '#9DA9B6', brass: '#C47B46',
            cloth: '#7A325C', ember: '#FF6B2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ironwood_siege;
    const emberHex = resolveHex(accentColor, pal.ember);
    const clothHex = resolveHex(accentColor, pal.cloth);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.28,
        plinthH: 0.34,
        plinthD: 0.46,
        sillH: 0.14,
        sillD: 0.36,
        railH: 0.14,
        railD: 0.33,
        railBotY: 0.64,
        railTopY: wallHeight - 0.56,
        postW: 0.21,
        postD: 0.34,
        postX: 0.885,
        rLog: 0.092,
        rSpikeBase: 0.044,
        rSpikeTip: 0.052,
        rearAnchorZ: -0.58,
        walkwayY: 0.46,
        shieldX: -0.10,
        shieldY: wallHeight * 0.54,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
    });

    const matStone = makeMat('mat_siege_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_siege_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matWoodDark = makeMat('mat_siege_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_siege_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matSteel = makeMat('mat_siege_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_siege_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_siege_cloth', 'cloth_accent', {
        color: clothHex, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_siege_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.6 : 0.28,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.28,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('decal_siege_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.woodDark,
            primaryColor: pal.brass,
            accentColor: clothHex,
            transparentBg: true
        });
        ctx.save();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.18);
        ctx.lineTo(w * 0.78, h * 0.78);
        ctx.moveTo(w * 0.78, h * 0.18);
        ctx.lineTo(w * 0.22, h * 0.78);
        ctx.stroke();
        ctx.fillStyle = pal.steel;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16);
        ctx.lineTo(w * 0.64, h * 0.44);
        ctx.lineTo(w * 0.5, h * 0.78);
        ctx.lineTo(w * 0.36, h * 0.44);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }, { width: 512, height: 512, roughness: 0.55, metalness: 0.18, alphaTest: 0.35, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironwood_siege;
        const eHex = rHex(applied.accentColor, p.ember);
        const cHex = rHex(applied.accentColor, p.cloth);
        if (matByName.mat_siege_stone) matByName.mat_siege_stone.color.set(p.stone);
        if (matByName.mat_siege_wood) matByName.mat_siege_wood.color.set(p.wood);
        if (matByName.mat_siege_wood_dark) matByName.mat_siege_wood_dark.color.set(p.woodDark);
        if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
        if (matByName.mat_siege_steel) matByName.mat_siege_steel.color.set(p.steel);
        if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
        if (matByName.mat_siege_cloth) matByName.mat_siege_cloth.color.set(cHex);
        if (matByName.mat_siege_ember) {
            matByName.mat_siege_ember.color.set(eHex);
            setDayEmissive(matByName.mat_siege_ember, eHex, 0.28);
            setNightEmissive(matByName.mat_siege_ember, eHex, 1.6);
        }
    });

    // 1. Seamless 2.000m Stone Plinth & Timber Base Sill (flatAxes: ['x'])
    const plinthGeo = makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const plinthMesh = markNamedPart(makeMesh('wall_stone_plinth', plinthGeo, matStone));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const sillGeo = makeRoundedBox(L.wallW, L.sillH, L.sillD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const sillMesh = markNamedPart(makeMesh('wall_base_sill', sillGeo, matWoodDark));
    sillMesh.position.set(0, L.plinthH + L.sillH * 0.5 - 0.012, 0);
    animGroup.add(sillMesh);
    sillGeo.dispose();

    // Anti-tiling stone relief blocks along plinth front & back
    const reliefGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.16, 0.048, 0.012, 1, 2.3));
    const reliefCoords = [
        [-0.64, 0.14, L.plinthD * 0.5 + 0.012],
        [0.18, 0.18, L.plinthD * 0.5 + 0.012],
        [0.68, 0.13, L.plinthD * 0.5 + 0.012],
        [-0.36, 0.16, -L.plinthD * 0.5 - 0.012],
        [0.44, 0.14, -L.plinthD * 0.5 - 0.012]
    ];
    for (let i = 0; i < reliefCoords.length; i++) {
        const st = makeMesh(`plinth_ashlar_${i + 1}`, reliefGeo, matStone);
        st.position.set(reliefCoords[i][0], reliefCoords[i][1], reliefCoords[i][2]);
        st.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(st);
    }
    reliefGeo.dispose();

    // Solid inner timber backing core so no gaps show between palisade logs
    const coreH = L.wallH - L.plinthH - 0.34;
    const coreGeo = makeRoundedBox(L.wallW - 0.04, coreH, 0.12, 0.01, 1, 2.4);
    const coreMesh = markNamedPart(makeMesh('wall_timber_core', coreGeo, matWoodDark));
    coreMesh.position.set(0, L.plinthH + L.sillH * 0.5 + coreH * 0.5, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    // 2. Seamless 2.000m Horizontal Timber Rails & Forged Iron Straps
    const railGeo = makeRoundedBox(L.wallW, L.railH, L.railD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.068, L.railD + 0.022, 0.008, 1, 2.6));
    const rivetGeo = new THREE.CylinderGeometry(0.016, 0.018, L.railD + 0.042, 6);
    rivetGeo.rotateX(Math.PI * 0.5);

    const railYs = [L.railBotY, L.railTopY];
    const railTags = ['bot', 'top'];
    for (let r = 0; r < railYs.length; r++) {
        const ry = railYs[r];
        const rTag = railTags[r];
        const rail = markNamedPart(makeMesh(`wall_rail_${rTag}`, railGeo, matWoodDark));
        rail.position.set(0, ry, 0);
        animGroup.add(rail);

        const band = markNamedPart(makeMesh(`iron_band_${rTag}`, bandGeo, matIron));
        band.position.set(0, ry, 0);
        animGroup.add(band);

        for (const [ri, rx] of [-0.84, -0.44, 0.0, 0.44, 0.84].entries()) {
            const riv = makeMesh(`band_rivet_${rTag}_${ri + 1}`, rivetGeo, matBrass);
            riv.position.set(rx, ry, 0);
            animGroup.add(riv);
        }
    }
    railGeo.dispose();
    bandGeo.dispose();
    rivetGeo.dispose();

    // 3. Heavy Corner Posts (inset strictly within |x| <= 0.990m) & Iron Finials
    const postH = L.wallH - L.plinthH + 0.04;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.018, 2, L.smooth));
    const collarPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022, 0.08, L.postD + 0.022, 0.01, 1, 2.6));
    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.098, 0],
        [0.098, 0.045],
        [0.062, 0.14],
        [0.012, 0.24],
        [0, 0.26]
    ], 4)));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;
        const post = markNamedPart(makeMesh(`wall_end_post_${tag}`, postGeo, matWood));
        post.position.set(px, L.plinthH - 0.02 + postH * 0.5, 0);
        animGroup.add(post);

        const pCollar = makeMesh(`post_iron_collar_${tag}`, collarPostGeo, matIron);
        pCollar.position.set(px, L.wallH - 0.10, 0);
        animGroup.add(pCollar);

        const finial = markNamedPart(makeMesh(`post_finial_${tag}`, finialGeo, matIron));
        finial.position.set(px, L.wallH + 0.01, 0);
        finial.rotation.y = Math.PI * 0.25;
        animGroup.add(finial);
    }
    postGeo.dispose();
    collarPostGeo.dispose();
    finialGeo.dispose();

    // 4. Seven Sculpted Palisade Timber Stakes with Iron Tip Collars
    const logXs = [-0.66, -0.44, -0.22, 0.0, 0.22, 0.44, 0.66];
    const logHOffsets = [-0.04, 0.06, -0.02, 0.09, -0.05, 0.05, -0.03];
    const logCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rLog + 0.010, 0],
        [L.rLog + 0.012, 0.035],
        [L.rLog + 0.010, 0.07],
        [0, 0.07]
    ], 10));

    for (let i = 0; i < logXs.length; i++) {
        const lx = logXs[i];
        const lH = L.wallH - L.plinthH + logHOffsets[i];
        const tipBaseY = lH - 0.28;
        const logGeo = makeLatheProfile([
            [0, 0],
            [L.rLog * 1.03, 0],
            [L.rLog, 0.15],
            [L.rLog * 0.98, tipBaseY],
            [L.rLog * 0.54, tipBaseY + 0.15],
            [0.012, lH - 0.02],
            [0, lH]
        ], 10);
        const logMesh = markNamedPart(makeMesh(`palisade_log_${i + 1}`, logGeo, i % 2 === 0 ? matWood : matWoodDark));
        logMesh.position.set(lx, L.plinthH - 0.02, (rand() - 0.5) * 0.014);
        logMesh.rotation.y = (rand() - 0.5) * 0.35;
        logMesh.rotation.z = (rand() - 0.5) * 0.032;
        animGroup.add(logMesh);
        logGeo.dispose();

        const lCollar = makeMesh(`palisade_collar_${i + 1}`, logCollarGeo, matIron);
        lCollar.position.set(lx, L.plinthH - 0.02 + tipBaseY - 0.06, 0);
        animGroup.add(lCollar);
    }
    logCollarGeo.dispose();

    // 5. Multi-Tier Forward Protruding Siege Spikes (spikeRows: 1..3)
    const spikeShaftGeo = makeLatheProfile([
        [0, 0],
        [L.rSpikeBase * 1.12, 0],
        [L.rSpikeBase, 0.12],
        [L.rSpikeBase * 0.72, 0.56],
        [0, 0.58]
    ], 8);
    const spikeFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rSpikeBase * 0.86, 0],
        [L.rSpikeBase * 0.90, 0.04],
        [L.rSpikeBase * 0.78, 0.08],
        [0, 0.08]
    ], 8));
    const spikeTipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rSpikeTip * 0.74, 0],
        [L.rSpikeTip * 0.82, 0.045],
        [L.rSpikeTip * 0.34, 0.18],
        [0, 0.28]
    ], 4)));

    const buildSpikeAt = (namePrefix, sx, sy, sz, rotXRad, rotYRad, scaleLen) => {
        const grp = new THREE.Group();
        grp.name = `${namePrefix}_grp`;
        grp.position.set(sx, sy, sz);
        grp.rotation.set(rotXRad, rotYRad, 0);

        const shaft = makeMesh(`${namePrefix}_shaft`, spikeShaftGeo, matWoodDark);
        shaft.scale.set(1, scaleLen, 1);
        grp.add(shaft);

        const ferrule = makeMesh(`${namePrefix}_ferrule`, spikeFerruleGeo, matIron);
        ferrule.position.set(0, 0.52 * scaleLen, 0);
        grp.add(ferrule);

        const tip = makeMesh(`${namePrefix}_tip`, spikeTipGeo, matSteel);
        tip.position.set(0, 0.56 * scaleLen, 0);
        tip.rotation.y = Math.PI * 0.25;
        grp.add(tip);

        animGroup.add(grp);
    };

    // Tier 1 (Low Anti-Cavalry Spikes, always active)
    const tier1Xs = [-0.72, -0.36, 0.0, 0.36, 0.72];
    for (let i = 0; i < tier1Xs.length; i++) {
        buildSpikeAt(
            `spike_t1_${i + 1}`,
            tier1Xs[i],
            L.railBotY - 0.02,
            L.wallD * 0.5 - 0.08,
            Math.PI * 0.5 - 0.42 + (rand() - 0.5) * 0.06,
            (rand() - 0.5) * 0.08,
            1.12
        );
    }

    // Tier 2 (Mid-Wall Anti-Infantry Spikes — staggered clear of shield when shield active)
    if (spikeRows >= 2) {
        const tier2Xs = hasShieldAndBrazier ? [-0.68, -0.44, 0.38, 0.68] : [-0.58, -0.20, 0.20, 0.58];
        const t2Y = L.railBotY + (L.railTopY - L.railBotY) * 0.48;
        for (let i = 0; i < tier2Xs.length; i++) {
            buildSpikeAt(
                `spike_t2_${i + 1}`,
                tier2Xs[i],
                t2Y,
                L.wallD * 0.5 - 0.09,
                Math.PI * 0.5 - 0.22 + (rand() - 0.5) * 0.05,
                (rand() - 0.5) * 0.08,
                0.96
            );
        }
    }

    // Tier 3 (Upper Anti-Ladder Spikes, angled slightly downward)
    if (spikeRows >= 3) {
        const tier3Xs = [-0.66, -0.33, 0.0, 0.33, 0.66];
        for (let i = 0; i < tier3Xs.length; i++) {
            buildSpikeAt(
                `spike_t3_${i + 1}`,
                tier3Xs[i],
                L.railTopY + 0.02,
                L.wallD * 0.5 - 0.09,
                Math.PI * 0.5 + 0.32 + (rand() - 0.5) * 0.05,
                (rand() - 0.5) * 0.07,
                0.92
            );
        }
    }
    spikeShaftGeo.dispose();
    spikeFerruleGeo.dispose();
    spikeTipGeo.dispose();

    // 6. Rear A-Frame Structural Bracing & Defender Firing Step (back_34 & top_down detail)
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.18, 0.26, 0.016, 1, 2.4));
    const bearerGeo = makeRoundedBox(0.11, 0.09, 0.42, 0.01, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * 0.72;

        const shoe = markNamedPart(makeMesh(`rear_anchor_shoe_${tag}`, shoeGeo, matStone));
        shoe.position.set(sx, 0.09, L.rearAnchorZ);
        animGroup.add(shoe);

        makeStrutBetween(
            `rear_brace_strut_${tag}`,
            [sx, 0.10, L.rearAnchorZ],
            [sx, L.railTopY, -0.06],
            [0.064, 0.054],
            matWoodDark,
            { embed: 0.03, radialSeg: 8, parent: animGroup }
        );

        const bearer = makeMesh(`walkway_bearer_${tag}`, bearerGeo, matWoodDark);
        bearer.position.set(sx, L.walkwayY - 0.06, -0.32);
        animGroup.add(bearer);
    }
    shoeGeo.dispose();
    bearerGeo.dispose();

    const plankGeo = makeRoundedBox(1.58, 0.058, 0.16, 0.008, 1, 2.4);
    for (let p = 0; p < 2; p++) {
        const plank = markNamedPart(makeMesh(`rear_walkway_plank_${p + 1}`, plankGeo, matWood));
        plank.position.set(0, L.walkwayY + 0.012, -0.26 - p * 0.18);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    // 7. Hero Mantlet Shield, Asymmetric Pennant & Twin Fire-Pot Braziers
    if (hasShieldAndBrazier) {
        const shieldPts = [
            [-0.22, 0.26], [0.22, 0.26], [0.24, 0.04],
            [0.18, -0.14], [0.0, -0.28], [-0.18, -0.14], [-0.24, 0.04]
        ];
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.048, 0.012, {
            axis: 'z', cornerRadius: 0.018, bevelSegments: 2
        }));
        const shieldMesh = markNamedPart(makeMesh('mantlet_shield', shieldGeo, matWood));
        shieldMesh.position.set(L.shieldX, L.shieldY, L.wallD * 0.5 + 0.048);
        animGroup.add(shieldMesh);
        shieldGeo.dispose();

        const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.062, 0], [0.056, 0.022], [0.024, 0.042], [0, 0.046]
        ], 10));
        bossGeo.rotateX(Math.PI * 0.5);
        const bossMesh = makeMesh('mantlet_shield_boss', bossGeo, matBrass);
        bossMesh.position.set(L.shieldX, L.shieldY + 0.02, L.wallD * 0.5 + 0.072);
        animGroup.add(bossMesh);
        bossGeo.dispose();

        mountSurfaceDecal('mantlet_crest_decal', shieldMesh, matCrestDecal, [0.32, 0.38], {
            face: '+z',
            surfaceOffset: 0.005,
            conformToSurface: 'auto'
        });

        // Asymmetric hanging war pennant on right-of-center upper rail
        const rodGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.34, 8);
        rodGeo.rotateZ(Math.PI * 0.5);
        const pennantRod = makeMesh('pennant_crossrod', rodGeo, matBrass);
        pennantRod.position.set(0.42, L.railTopY + 0.02, L.wallD * 0.5 + 0.065);
        animGroup.add(pennantRod);
        rodGeo.dispose();

        const pennantGeo = makeSubdividedSheet(0.28, 0.52, 0.014, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.62,
            curveZ: 0.035, pleatAmp: 0.012, pleatCount: 2, centered: false
        });
        const pennantMesh = markNamedPart(makeMesh('siege_war_pennant', pennantGeo, matCloth));
        pennantMesh.position.set(0.42, L.railTopY + 0.01, L.wallD * 0.5 + 0.065);
        animGroup.add(pennantMesh);
        pennantGeo.dispose();

        // Twin Iron Fire-Pot Braziers mounted inside |x| <= 0.96m
        const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.055, 0], [0.095, 0.07], [0.115, 0.14],
            [0.095, 0.14], [0.078, 0.07], [0, 0.05]
        ], 8));
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.064, 1));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.82;
            const by = L.wallH - 0.32;
            const bz = L.wallD * 0.5 + 0.16;

            makeStrutBetween(
                `brazier_arm_${tag}`,
                [sgn * L.postX, by - 0.14, L.wallD * 0.5 - 0.02],
                [bx, by + 0.02, bz],
                [0.022, 0.018],
                matIron,
                { embed: 0.02, radialSeg: 6, parent: animGroup }
            );

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(bx, by, bz);
            animGroup.add(bowl);

            const ember = makeMesh(`brazier_ember_${tag}`, emberGeo, matEmber, false);
            ember.position.set(bx, by + 0.125, bz);
            ember.scale.set(1.0, 0.85, 1.0);
            animGroup.add(ember);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
    }

    // 8. Modular 2.000m Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.wallH * 0.72, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_wall_main',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.wallH * 0.5, 0],
        halfExtents: [1.0, L.wallH * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_spike_hazard',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.wallH * 0.44, 0.52],
        halfExtents: [0.82, L.wallH * 0.34, 0.34],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_rear_brace',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.wallH * 0.32, -0.42],
        halfExtents: [0.84, L.wallH * 0.32, 0.24],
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