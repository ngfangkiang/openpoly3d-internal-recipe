// Asset: modular_tower_base_stone | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | Grid: 2.000m locked
export const meta = {
    id: 'modular_tower_base_stone',
    name: 'Modular Stone Tower Base',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'stackable_tower_base', 'tiling_wall'],
    sceneTags: ['tower', 'stone', 'modular', 'castle', 'fortress', 'medieval', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_keep', options: ['granite_keep', 'sandstone_bastion', 'mossy_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'corbel_cornice', options: ['corbel_cornice', 'parapet_ledge', 'flat_cap'] },
        hasWallSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Granite Keep Base', values: { colorway: 'granite_keep', accentColor: '', wallHeight: 3.0, topTrimStyle: 'corbel_cornice', hasWallSconces: true, nightMode: false } },
        compact_min: { label: 'Compact Flat Plinth', values: { colorway: 'granite_keep', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_cap', hasWallSconces: false, nightMode: false } },
        grand_max: { label: 'Grand Sandstone Bastion', values: { colorway: 'sandstone_bastion', accentColor: '', wallHeight: 3.4, topTrimStyle: 'parapet_ledge', hasWallSconces: true, nightMode: false } },
        night_or_state: { label: 'Night Watch Tower Base', values: { colorway: 'granite_keep', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'parapet_ledge', hasWallSconces: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Citadel Base', values: { colorway: 'mossy_citadel', accentColor: '#4ADE80', wallHeight: 3.2, topTrimStyle: 'corbel_cornice', hasWallSconces: false, nightMode: false } }
    },
    relatedAssets: ['modular_tower_mid_stone', 'modular_tower_battlement_cap', 'modular_castle_wall_2m', 'modular_stone_arch_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_keep', 'sandstone_bastion', 'mossy_citadel'], 'granite_keep');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['corbel_cornice', 'parapet_ledge', 'flat_cap'], 'corbel_cornice');
    const hasWallSconces = options.hasWallSconces !== undefined ? Boolean(options.hasWallSconces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasWallSconces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_keep: {
            stone: '#7A828E', trim: '#545C68', lightStone: '#98A0AC',
            wood: '#6E4726', iron: '#343B44', brass: '#D4A24C',
            crestBg: '#3D444E', glow: '#FF9E2C'
        },
        sandstone_bastion: {
            stone: '#C6AC84', trim: '#927856', lightStone: '#DFC9A4',
            wood: '#7A4F2B', iron: '#3A3E46', brass: '#E0AE52',
            crestBg: '#6B553B', glow: '#FF9E2C'
        },
        mossy_citadel: {
            stone: '#627067', trim: '#445049', lightStone: '#7E8F84',
            wood: '#543D2B', iron: '#2F363D', brass: '#C49A48',
            crestBg: '#344139', glow: '#4ADE80'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_keep;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        plinthH: 0.44,
        plinthD: 1.96,
        dadoCapH: 0.14,
        dadoCapD: 2.0,
        corniceH: 0.24,
        corniceD: 1.98,
        deckH: 0.04,
        shaftD: 1.84,
        shaftBotY: 0.58,
        shaftTopY: wallHeight - 0.28,
        shaftH: wallHeight - 0.86,
        embrasureW: 0.76,
        embrasureH: 1.12,
        embrasureD: 0.18,
        embrasureY: 0.58 + (wallHeight - 0.86) * 0.44,
        backAlcoveW: 0.72,
        backAlcoveH: 0.96,
        backAlcoveD: 0.16,
        backAlcoveY: 0.58 + (wallHeight - 0.86) * 0.42,
        rBoss: 0.19,
        rBar: 0.016,
        rGrate: 0.34,
        rSconce: 0.056,
        smoothness: Math.min(2.65, Math.max(2.2, roleProfile.smoothness || 2.45))
    });

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_tower_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matLightStone = makeMat('mat_tower_light_stone', 'stone_mineral', {
        color: pal.lightStone, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_tower_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_tower_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_tower_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg,
            primaryColor: pal.lightStone,
            accentColor: pal.brass
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.70, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_keep;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_trim) matByName.mat_tower_trim.color.set(p.trim);
        if (matByName.mat_tower_light_stone) matByName.mat_tower_light_stone.color.set(p.lightStone);
        if (matByName.mat_tower_wood) matByName.mat_tower_wood.color.set(p.wood);
        if (matByName.mat_tower_iron) matByName.mat_tower_iron.color.set(p.iron);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.brass);
        if (matByName.mat_tower_emissive) {
            matByName.mat_tower_emissive.color.set(g);
            setDayEmissive(matByName.mat_tower_emissive, g, 0.32);
            setNightEmissive(matByName.mat_tower_emissive, g, 1.55);
        }
    });

    // --- Tier 1: Heavy Grounded Foundation Plinth (Exact 2.000m flat X mating) ---
    const plinthMesh = markNamedPart(makeMesh(
        'tower_base_plinth',
        makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.018, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    // --- Tier 2: Molded Dado Water-Table Cap (Inset 4mm on X to prevent inter-tile Z-fighting) ---
    const dadoCap = markNamedPart(makeMesh(
        'tower_dado_water_table',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, L.dadoCapH, L.dadoCapD, 0.016, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] })),
        matLightStone
    ));
    dadoCap.position.set(0, L.plinthH + L.dadoCapH * 0.5, 0);
    animGroup.add(dadoCap);

    // --- Tier 3: Main Fortified Stone Shaft (Exact 2.000m flat X mating) ---
    const shaftMesh = markNamedPart(makeMesh(
        'tower_main_shaft',
        makeRoundedBox(L.wallW, L.shaftH, L.shaftD, 0.014, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    // Corner ashlar quoins (front & back corners, strictly inset |x| <= 0.992m)
    const quoinCount = 5;
    const quoinStepY = (L.shaftH - 0.14) / quoinCount;
    for (let i = 0; i < quoinCount; i++) {
        const qW = (i % 2 === 0) ? 0.30 : 0.21;
        const qH = quoinStepY * 0.78;
        const qY = L.shaftBotY + 0.08 + (i + 0.5) * quoinStepY;
        const qGeo = bakeConvexEdgeHighlight(makeRoundedBox(qW, qH, 0.056, 0.010, 1, L.smoothness));
        for (const sgnX of [-1, 1]) {
            for (const sgnZ of [-1, 1]) {
                const tag = `${sgnX > 0 ? 'l' : 'r'}_${sgnZ > 0 ? 'f' : 'b'}_${i + 1}`;
                const q = makeMesh(`tower_quoin_${tag}`, qGeo, (i % 2 === 0) ? matTrim : matLightStone);
                q.position.set(sgnX * (0.992 - qW * 0.5), qY, sgnZ * (L.shaftD * 0.5 + 0.012));
                animGroup.add(q);
            }
        }
        qGeo.dispose();
    }

    // Protruding deterministic ashlar stones inboard of x = ±0.85m for anti-tiling rhythm
    const ashlarSpecs = [
        [-0.58, L.shaftBotY + L.shaftH * 0.22, L.shaftD * 0.5 + 0.008, 0.26, 0.14],
        [0.56, L.shaftBotY + L.shaftH * 0.74, L.shaftD * 0.5 + 0.009, 0.24, 0.13],
        [-0.54, L.shaftBotY + L.shaftH * 0.68, -(L.shaftD * 0.5 + 0.008), 0.28, 0.14],
        [0.58, L.shaftBotY + L.shaftH * 0.26, -(L.shaftD * 0.5 + 0.009), 0.25, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aMesh = makeMesh(
            `tower_ashlar_relief_${i + 1}`,
            makeRoundedBox(aw, ah, 0.032, 0.008, 1, L.smoothness),
            i % 2 === 0 ? matLightStone : matTrim
        );
        aMesh.position.set(ax, ay, az);
        aMesh.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(aMesh);
    }

    // --- Hero Front (+Z) Recessed Arrow-Slit Embrasure & Portcullis Grate ---
    const frontEmbrasure = markNamedPart(makeMesh(
        'front_embrasure_frame',
        makeRecessedPanel(L.embrasureW, L.embrasureH, L.embrasureD, 0.11, 0.12, 0.014, { upAxis: '+z' }),
        matTrim
    ));
    frontEmbrasure.position.set(0, L.embrasureY, L.shaftD * 0.5 + 0.07);
    animGroup.add(frontEmbrasure);

    const slitBack = makeMesh(
        'front_embrasure_slit_glow',
        makeRoundedBox(L.embrasureW - 0.24, L.embrasureH - 0.24, 0.018, 0.004, 1, 2.2),
        nightMode ? matGlow : matIron,
        false
    );
    slitBack.position.set(0, L.embrasureY, L.shaftD * 0.5 + 0.055);
    animGroup.add(slitBack);

    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.embrasureW + 0.12, 0.09, 0.22, 0.014, 1, L.smoothness));
    const frontSill = markNamedPart(makeMesh('front_embrasure_sill', sillGeo, matLightStone));
    frontSill.position.set(0, L.embrasureY - L.embrasureH * 0.5 - 0.045, L.shaftD * 0.5 + 0.09);
    animGroup.add(frontSill);
    sillGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.13, 0.14], [0.13, 0.14], [0.085, -0.12], [-0.085, -0.12]],
        0.22, 0.012, { axis: 'z', cornerRadius: 0.012 }
    ));
    const frontKeystone = markNamedPart(makeMesh('front_embrasure_keystone', keystoneGeo, matLightStone));
    frontKeystone.position.set(0, L.embrasureY + L.embrasureH * 0.5 + 0.02, L.shaftD * 0.5 + 0.09);
    animGroup.add(frontKeystone);
    keystoneGeo.dispose();

    // Wrought-iron vertical & horizontal grate bars (offset 20mm in Z so crossing bars never Z-fight)
    const vBarGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, L.embrasureH - 0.16, 8);
    for (let i = -1; i <= 1; i++) {
        const bar = makeMesh(`embrasure_vbar_${i + 2}`, vBarGeo, matIron);
        bar.position.set(i * 0.16, L.embrasureY, L.shaftD * 0.5 + 0.095);
        animGroup.add(bar);
    }
    vBarGeo.dispose();

    const hBarGeo = new THREE.CylinderGeometry(L.rBar * 0.9, L.rBar * 0.9, L.embrasureW - 0.16, 8);
    hBarGeo.rotateZ(Math.PI * 0.5);
    for (const [bi, by] of [[1, -0.22], [2, 0.22]]) {
        const bar = makeMesh(`embrasure_hbar_${bi}`, hBarGeo, matIron);
        bar.position.set(0, L.embrasureY + by, L.shaftD * 0.5 + 0.118);
        animGroup.add(bar);
    }
    hBarGeo.dispose();

    // Circular Heraldic Crest Boss + Conformal Circle Decal above front embrasure
    const bossGeo = makeLatheProfile([
        [0, -0.025], [L.rBoss, -0.025], [L.rBoss * 1.04, 0.0],
        [L.rBoss * 0.96, 0.028], [L.rBoss * 0.92, 0.036], [0, 0.036]
    ], 20);
    bossGeo.rotateX(Math.PI * 0.5);
    const crestBoss = markNamedPart(makeMesh('front_heraldic_boss', bossGeo, matLightStone));
    crestBoss.position.set(0, L.shaftTopY - L.rBoss - 0.08, L.shaftD * 0.5 + 0.02);
    animGroup.add(crestBoss);
    bossGeo.dispose();

    mountSurfaceDecal('front_heraldic_crest_decal', crestBoss, decalCrest, [L.rBoss * 1.72, L.rBoss * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // --- Back (-Z) Recessed Maintenance Alcove, Timber Shutter & Iron Tie-Rod Anchors ---
    const backAlcove = markNamedPart(makeMesh(
        'back_maintenance_alcove',
        makeRecessedPanel(L.backAlcoveW, L.backAlcoveH, L.backAlcoveD, 0.10, 0.10, 0.012, { upAxis: '-z' }),
        matTrim
    ));
    backAlcove.position.set(0, L.backAlcoveY, -(L.shaftD * 0.5 + 0.06));
    animGroup.add(backAlcove);

    const backShutter = markNamedPart(makeMesh(
        'back_oak_shutter',
        makeRoundedBox(L.backAlcoveW - 0.22, L.backAlcoveH - 0.22, 0.044, 0.008, 1, L.smoothness),
        matWood
    ));
    backShutter.position.set(0, L.backAlcoveY, -(L.shaftD * 0.5 + 0.068));
    animGroup.add(backShutter);

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.backAlcoveW - 0.24, 0.055, 0.024, 0.006, 1, 2.5));
    for (const [si, sy] of [[1, -0.22], [2, 0.22]]) {
        const strap = makeMesh(`back_shutter_strap_${si}`, strapGeo, matIron);
        strap.position.set(0, L.backAlcoveY + sy, -(L.shaftD * 0.5 + 0.095));
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.34, 0.028, 0.006, 1, 2.5));
    const tieBoltGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.042, 6);
    tieBoltGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plate = makeMesh(`back_tie_anchor_${tag}`, tiePlateGeo, matIron);
        plate.position.set(sgn * 0.58, L.shaftTopY - 0.36, -(L.shaftD * 0.5 + 0.014));
        const bolt = makeMesh(`back_tie_bolt_${tag}`, tieBoltGeo, matBrass);
        bolt.position.set(sgn * 0.58, L.shaftTopY - 0.36, -(L.shaftD * 0.5 + 0.024));
        animGroup.add(plate, bolt);
    }
    tiePlateGeo.dispose();
    tieBoltGeo.dispose();

    // --- Tier 4: Upper Cornice & Top Trim Style (Structure Knob) ---
    const corniceBotY = L.wallH - L.corniceH - L.deckH;
    const corniceMesh = markNamedPart(makeMesh(
        'tower_upper_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.corniceD, 0.016, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    corniceMesh.position.set(0, corniceBotY + L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    // Top-Down Stacking Masonry Deck + Central Ladder Hatch Grate (stepped above cornice, zero coplanar overlap)
    const topDeck = markNamedPart(makeMesh(
        'tower_top_stack_deck',
        makeRoundedBox(L.wallW - 0.06, L.deckH, L.corniceD - 0.08, 0.010, 1, L.smoothness),
        matLightStone
    ));
    topDeck.position.set(0, L.wallH - L.deckH * 0.5, 0);
    animGroup.add(topDeck);

    const hatchRingGeo = makeLatheProfile([
        [L.rGrate * 0.82, 0], [L.rGrate, 0], [L.rGrate, 0.022],
        [L.rGrate * 0.86, 0.028], [L.rGrate * 0.82, 0.022], [L.rGrate * 0.82, 0]
    ], 16);
    const hatchRing = markNamedPart(makeMesh('top_access_hatch_rim', hatchRingGeo, matIron));
    hatchRing.position.set(0, L.wallH - 0.004, 0);
    animGroup.add(hatchRing);
    hatchRingGeo.dispose();

    const hatchLidGeo = makeLatheProfile([
        [0, 0], [L.rGrate * 0.82, 0], [L.rGrate * 0.82, 0.016], [0, 0.018]
    ], 16);
    const hatchLid = makeMesh('top_access_hatch_plate', hatchLidGeo, matWood);
    hatchLid.position.set(0, L.wallH - 0.004, 0);
    animGroup.add(hatchLid);
    hatchLidGeo.dispose();

    if (topTrimStyle === 'corbel_cornice' || topTrimStyle === 'parapet_ledge') {
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0, 0], [0.14, 0], [0.14, -0.07], [0.06, -0.18], [0, -0.22]],
            0.13, 0.010, { axis: 'x', cornerRadius: 0.010 }
        ));
        const corbelXs = [-0.72, -0.24, 0.24, 0.72];
        for (let i = 0; i < corbelXs.length; i++) {
            const cFront = makeMesh(`corbel_front_${i + 1}`, corbelGeo, matLightStone);
            cFront.position.set(corbelXs[i], corniceBotY + 0.004, L.shaftD * 0.5 - 0.02);
            animGroup.add(cFront);

            const cBack = makeMesh(`corbel_back_${i + 1}`, corbelGeo, matLightStone);
            cBack.rotation.y = Math.PI;
            cBack.position.set(corbelXs[i], corniceBotY + 0.004, -(L.shaftD * 0.5 - 0.02));
            animGroup.add(cBack);
        }
        corbelGeo.dispose();
    }

    if (topTrimStyle === 'parapet_ledge') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.16, 0.20, 0.012, 1, L.smoothness));
        for (const sgnX of [-1, 1]) {
            for (const sgnZ of [-1, 1]) {
                const tag = `${sgnX > 0 ? 'l' : 'r'}_${sgnZ > 0 ? 'f' : 'b'}`;
                const merlon = makeMesh(`parapet_corner_merlon_${tag}`, merlonGeo, matLightStone);
                merlon.position.set(sgnX * 0.76, L.wallH + 0.072, sgnZ * 0.80);
                animGroup.add(merlon);
            }
        }
        merlonGeo.dispose();
    }

    // --- Optional Twin Wrought-Iron Wall Sconces (Structure Knob + Night Mode Focal Accent) ---
    if (hasWallSconces) {
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.032, 0.008, 1, 2.5));
        const armGeo = makeRoundedBox(0.036, 0.036, 0.16, 0.006, 1, 2.5);
        const capGeo = makeLatheProfile([
            [0, 0], [L.rSconce * 1.45, 0], [L.rSconce * 1.15, 0.045], [0, 0.075]
        ], 8);
        const baseCupGeo = makeLatheProfile([
            [0, 0], [L.rSconce * 0.6, 0], [L.rSconce * 1.25, 0.05], [0, 0.05]
        ], 8);
        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rSconce, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.62;
            const sy = L.embrasureY + 0.12;
            const szWall = L.shaftD * 0.5 + 0.014;

            const plate = markNamedPart(makeMesh(`sconce_wall_plate_${tag}`, plateGeo, matIron));
            plate.position.set(sx, sy, szWall);

            const arm = makeMesh(`sconce_arm_${tag}`, armGeo, matIron);
            arm.position.set(sx, sy - 0.04, szWall + 0.075);

            const cup = makeMesh(`sconce_cup_${tag}`, baseCupGeo, matBrass);
            cup.position.set(sx, sy - 0.02, szWall + 0.145);

            const core = markNamedPart(makeMesh(`sconce_lantern_core_${tag}`, coreGeo, matGlow, false));
            core.position.set(sx, sy + 0.075, szWall + 0.145);

            const cap = makeMesh(`sconce_cap_${tag}`, capGeo, matIron);
            cap.position.set(sx, sy + 0.135, szWall + 0.145);

            animGroup.add(plate, arm, cup, core, cap);
        }
        plateGeo.dispose();
        armGeo.dispose();
        capGeo.dispose();
        baseCupGeo.dispose();
        coreGeo.dispose();
    }

    // --- Standard 2m Modular Sockets & Analytical Physics Collider ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('wall_mount', animGroup, [0, L.shaftTopY - L.rBoss - 0.08, L.shaftD * 0.5 + 0.06], [0, 0, 0], { accepts: ['prop_small', 'shield'] });

    addAutoCollider(animGroup, { name: 'col_tower_base_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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