// Asset: modular_stone_sewer_intersection | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked 4-way stone sewer intersection with sunken caustic water channel,
// recessed masonry benching, optional riveted iron inspection bridge, and corner fixtures.

export const meta = {
    id: 'modular_stone_sewer_intersection',
    name: 'Modular Stone Sewer Intersection',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'water_channel', 'tiling_floor'],
    sceneTags: ['sewer', 'dungeon', 'water', 'channel', 'floor', 'modular', 'stone', 'intersection'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_slate', options: ['mossy_slate', 'imperial_sandstone', 'toxic_undercity'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        channelWidth: { type: 'number', group: 'proportion', default: 0.80, min: 0.64, max: 0.96, step: 0.08 },
        channelDepth: { type: 'number', group: 'proportion', default: 0.46, min: 0.36, max: 0.56, step: 0.05 },
        hasCenterBridge: { type: 'boolean', group: 'structure', default: true },
        cornerFixture: { type: 'select', group: 'structure', default: 'lantern_posts', options: ['lantern_posts', 'iron_railings', 'stone_bollards'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Mossy Sewer Junction',
            values: { colorway: 'mossy_slate', accentColor: '', channelWidth: 0.80, channelDepth: 0.46, hasCenterBridge: true, cornerFixture: 'lantern_posts', nightMode: false }
        },
        compact_min: {
            label: 'Narrow Bare Trench',
            values: { colorway: 'mossy_slate', accentColor: '', channelWidth: 0.64, channelDepth: 0.36, hasCenterBridge: false, cornerFixture: 'stone_bollards', nightMode: false }
        },
        grand_max: {
            label: 'Wide Canal Crossing',
            values: { colorway: 'imperial_sandstone', accentColor: '', channelWidth: 0.96, channelDepth: 0.56, hasCenterBridge: true, cornerFixture: 'iron_railings', nightMode: false }
        },
        night_or_state: {
            label: 'Lit Undercity Night',
            values: { colorway: 'toxic_undercity', accentColor: '#39FF88', channelWidth: 0.80, channelDepth: 0.51, hasCenterBridge: true, cornerFixture: 'lantern_posts', nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Imperial Basin',
            values: { colorway: 'imperial_sandstone', accentColor: '#FF9E2C', channelWidth: 0.88, channelDepth: 0.41, hasCenterBridge: false, cornerFixture: 'iron_railings', nightMode: false }
        }
    },
    relatedAssets: ['stone_sewer_straight_channel', 'stone_sewer_sluice_gate', 'dungeon_wall_torch_sconce', 'sewer_slime_barrel_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeFaceted, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_slate', 'imperial_sandstone', 'toxic_undercity'], 'mossy_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const channelWidth = clamp(options.channelWidth, 0.64, 0.96, 0.80);
    const channelDepth = clamp(options.channelDepth, 0.36, 0.56, 0.46);
    const hasCenterBridge = options.hasCenterBridge !== undefined ? Boolean(options.hasCenterBridge) : true;
    const cornerFixture = pick(options.cornerFixture, ['lantern_posts', 'iron_railings', 'stone_bollards'], 'lantern_posts');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, channelWidth, channelDepth, hasCenterBridge, cornerFixture, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_slate: {
            stone: '#6B7480', trim: '#4F5763', bed: '#3B424C',
            iron: '#353C45', brass: '#C89B4B', moss: '#477A48',
            water: '#2F7D7A', waterDeep: '#1E4F54', glow: '#FF9E2C',
            plaqueBg: '#3D444E', plaqueInk: '#D8B36A'
        },
        imperial_sandstone: {
            stone: '#B79F7D', trim: '#8A7457', bed: '#64543E',
            iron: '#3E4148', brass: '#D4A24C', moss: '#5C7C46',
            water: '#2D85A1', waterDeep: '#1E546B', glow: '#FFB347',
            plaqueBg: '#524433', plaqueInk: '#EBD09B'
        },
        toxic_undercity: {
            stone: '#525B63', trim: '#3B434B', bed: '#293036',
            iron: '#2C323A', brass: '#9C8A4B', moss: '#3E8E55',
            water: '#2F9E62', waterDeep: '#195439', glow: '#39FF88',
            plaqueBg: '#2D353C', plaqueInk: '#72F0A2'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        halfTile: 1.0,
        chW: channelWidth,
        halfCh: channelWidth * 0.5,
        chDepth: channelDepth,
        bedThick: 0.11,
        deckThick: 0.048,
        curbH: 0.032,
        curbW: 0.088,
        waterDrop: channelDepth * 0.44,
        quadSize: 1.0 - channelWidth * 0.5,
        totalH: channelDepth + 0.11,
        smooth: roleProfile.smoothness || 2.4
    });

    const aoRange = [-L.totalH, 0.25];
    const matStone = makeMat('mat_sewer_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: aoRange, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_sewer_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: aoRange, weathering: 'subtle'
    });
    const matBed = makeMat('mat_sewer_bed', 'stone_mineral', {
        color: pal.bed, roughness: 0.90, metalness: 0.02, aoYRange: aoRange
    });
    const matIron = makeMat('mat_sewer_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_sewer_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_sewer_moss', 'organic_skin', {
        color: pal.moss, roughness: 0.82, metalness: 0.02, microKind: 'bark'
    });

    const waterCaustics = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: 41, colorRamp: [pal.waterDeep, pal.water, '#9CECE5']
    });
    const matWater = makeMat('mat_sewer_water', 'glass_clear', {
        color: pal.water, map: waterCaustics, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.82, depthWrite: false, renderOrder: 2,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.22 : 0.04,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.22, nightUseAccent: true
    });
    registerMaterialEffect(matWater, { scrollUV: [0.05, 0.08], pulseHz: 0.42, pulseAmpRange: [0.90, 1.08] });

    const matGlass = makeMat('mat_sewer_glass', 'glass_clear', {
        color: '#CFEBF7', roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.52, depthWrite: false, renderOrder: 3
    });
    const matGlow = makeMat('mat_sewer_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_sewer_plaque', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.plaqueInk;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.plaqueInk;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('SEC-04', w * 0.5, h * 0.42, w * 0.64);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('JUNCTION', w * 0.5, h * 0.63, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sewer_stone) matByName.mat_sewer_stone.color.set(p.stone);
        if (matByName.mat_sewer_trim) matByName.mat_sewer_trim.color.set(p.trim);
        if (matByName.mat_sewer_bed) matByName.mat_sewer_bed.color.set(p.bed);
        if (matByName.mat_sewer_iron) matByName.mat_sewer_iron.color.set(p.iron);
        if (matByName.mat_sewer_brass) matByName.mat_sewer_brass.color.set(p.brass);
        if (matByName.mat_sewer_moss) matByName.mat_sewer_moss.color.set(p.moss);
        if (matByName.mat_sewer_water) {
            matByName.mat_sewer_water.color.set(p.water);
            setDayEmissive(matByName.mat_sewer_water, p.water, 0.04);
            setNightEmissive(matByName.mat_sewer_water, g, 0.22);
        }
        if (matByName.mat_sewer_glow) {
            matByName.mat_sewer_glow.color.set(g);
            setDayEmissive(matByName.mat_sewer_glow, g, 0.35);
            setNightEmissive(matByName.mat_sewer_glow, g, 1.65);
        }
    });

    // 1. Primary Sunken Sewer Bed Slab (Strict 2.000m x 2.000m mating via flatAxes)
    const bedSlab = markNamedPart(makeMesh(
        'sewer_bed_slab',
        makeRoundedBox(L.tileW, L.bedThick, L.tileD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matBed
    ));
    bedSlab.position.set(0, -L.chDepth - L.bedThick * 0.5, 0);
    animGroup.add(bedSlab);

    // 2. Four Corner Stone Walkway Piers, Flagstone Decks, Coping Curbs & Inner Channel Benching
    const pierH = L.chDepth - L.deckThick;
    const pierGeo = makeRoundedBox(L.quadSize, pierH, L.quadSize, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] });
    const deckGeo = makeRoundedBox(L.quadSize, L.deckThick, L.quadSize, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] });
    const benchH = Math.max(0.08, L.chDepth - L.waterDrop - 0.03);
    const benchD = 0.055;
    const benchLen = L.quadSize - 0.006;

    const corners = [
        { tag: 'nw', sx: -1, sz: -1 },
        { tag: 'ne', sx: 1, sz: -1 },
        { tag: 'sw', sx: -1, sz: 1 },
        { tag: 'se', sx: 1, sz: 1 }
    ];
    const deckMeshes = {};
    const walkwayColliders = [];

    for (const c of corners) {
        const cx = c.sx * (L.halfTile - L.quadSize * 0.5);
        const cz = c.sz * (L.halfTile - L.quadSize * 0.5);

        const pier = markNamedPart(makeMesh(`walkway_pier_${c.tag}`, pierGeo, matStone));
        pier.position.set(cx, -L.deckThick - pierH * 0.5, cz);
        animGroup.add(pier);

        const deck = markNamedPart(makeMesh(`walkway_deck_${c.tag}`, deckGeo, matTrim));
        deck.position.set(cx, -L.deckThick * 0.5, cz);
        animGroup.add(deck);
        deckMeshes[c.tag] = deck;
        walkwayColliders.push([pier, deck]);

        // Raised inner coping curbs (inset >= 0.006m from outer ±1.000m seam)
        const curbLenX = L.quadSize - 0.008;
        const curbX = makeMesh(
            `channel_curb_x_${c.tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(curbLenX, L.curbH, L.curbW, 0.008, 1, L.smooth)),
            matStone
        );
        curbX.position.set(c.sx * (L.halfCh + curbLenX * 0.5), L.curbH * 0.5, c.sz * (L.halfCh + L.curbW * 0.5));
        animGroup.add(curbX);

        const curbLenZ = L.quadSize - L.curbW - 0.008;
        const curbZ = makeMesh(
            `channel_curb_z_${c.tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, curbLenZ, 0.008, 1, L.smooth)),
            matStone
        );
        curbZ.position.set(c.sx * (L.halfCh + L.curbW * 0.5), L.curbH * 0.5, c.sz * (L.halfCh + L.curbW + curbLenZ * 0.5));
        animGroup.add(curbZ);

        // Lower stone channel benching plinth inside trench walls
        const benchX = makeMesh(
            `channel_bench_x_${c.tag}`,
            makeRoundedBox(benchLen, benchH, benchD, 0.008, 1, L.smooth),
            matTrim
        );
        benchX.position.set(c.sx * (L.halfCh + benchLen * 0.5), -L.chDepth + benchH * 0.5, c.sz * (L.halfCh - benchD * 0.5 + 0.012));
        animGroup.add(benchX);

        const benchZ = makeMesh(
            `channel_bench_z_${c.tag}`,
            makeRoundedBox(benchD, benchH, benchLen - benchD, 0.008, 1, L.smooth),
            matTrim
        );
        benchZ.position.set(c.sx * (L.halfCh - benchD * 0.5 + 0.012), -L.chDepth + benchH * 0.5, c.sz * (L.halfCh + benchD + (benchLen - benchD) * 0.5));
        animGroup.add(benchZ);

        // Subtle protruding relief flagstones for top-down anti-tiling richness
        const relW = L.quadSize * 0.36;
        const relD = L.quadSize * 0.28;
        const rel = makeMesh(
            `flagstone_relief_${c.tag}`,
            makeRoundedBox(relW, 0.012, relD, 0.004, 1, 2.3),
            matStone
        );
        rel.position.set(
            c.sx * (L.halfCh + L.quadSize * 0.52 + (rand() - 0.5) * 0.04),
            0.004,
            c.sz * (L.halfCh + L.quadSize * 0.56 + (rand() - 0.5) * 0.04)
        );
        rel.rotation.y = (rand() - 0.5) * 0.06;
        animGroup.add(rel);
    }
    pierGeo.dispose();
    deckGeo.dispose();

    // 3. Plus-Shaped Caustic Water Surface (Single Watertight Extrude, Zero Z-Fighting)
    const wArm = L.halfCh + 0.014;
    const wMax = L.halfTile - 0.001;
    const crossPts = [
        [-wArm, -wMax], [wArm, -wMax], [wArm, -wArm],
        [wMax, -wArm], [wMax, wArm], [wArm, wArm],
        [wArm, wMax], [-wArm, wMax], [-wArm, wArm],
        [-wMax, wArm], [-wMax, -wArm], [-wArm, -wArm]
    ];
    const waterGeo = makeBeveledExtrude(crossPts, 0.022, 0.002, { axis: 'y', bevelSegments: 1, cornerRadius: 0.0 });
    const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    waterMesh.position.set(0, -L.waterDrop, 0);
    waterMesh.userData.aoOccluder = false;
    animGroup.add(waterMesh);
    waterGeo.dispose();

    // 4. Submerged Sewer Bed Drain Ring & Cobblestones (Visible Beneath Caustics)
    const rCenterDrain = Math.min(0.24, L.halfCh * 0.62);
    const drainRingGeo = new THREE.TorusGeometry(rCenterDrain, 0.024, 6, 16);
    drainRingGeo.rotateX(Math.PI * 0.5);
    const drainRing = markNamedPart(makeMesh('bed_center_drain_ring', drainRingGeo, matIron));
    drainRing.position.set(0, -L.chDepth + 0.012, 0);
    animGroup.add(drainRing);
    drainRingGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.3;
        const dist = L.halfCh * (0.45 + rand() * 0.85);
        const onZAxis = i % 2 === 0;
        const px = onZAxis ? (rand() - 0.5) * L.chW * 0.55 : Math.sign(Math.cos(ang)) * Math.min(0.84, dist);
        const pz = onZAxis ? Math.sign(Math.sin(ang)) * Math.min(0.84, dist) : (rand() - 0.5) * L.chW * 0.55;
        const rPebble = 0.042 + rand() * 0.032;
        const pebble = makeMesh(
            `bed_cobble_${i + 1}`,
            makeFaceted(makeSmoothBlob(rPebble, { wSeg: 6, hSeg: 5, amp: 0.16, scaleX: 1.25, scaleY: 0.55, scaleZ: 1.0, seed: 20 + i })),
            i % 2 === 0 ? matTrim : matStone
        );
        pebble.position.set(px, -L.chDepth + rPebble * 0.35, pz);
        pebble.rotation.y = rand() * Math.PI;
        animGroup.add(pebble);
    }

    // 5. Optional Riveted Iron Central Inspection Bridge / Grate Platform
    if (hasCenterBridge) {
        const rHub = L.halfCh * 0.68;
        const octPts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i + 0.5) * (Math.PI / 4);
            octPts.push([Math.cos(a) * rHub, Math.sin(a) * rHub]);
        }
        const hubFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.036, 0.006, { axis: 'y', bevelSegments: 1, cornerRadius: 0.015 }));
        const hubFrame = markNamedPart(makeMesh('bridge_center_hub', hubFrameGeo, matIron));
        hubFrame.position.set(0, -0.020, 0);
        animGroup.add(hubFrame);
        hubFrameGeo.dispose();

        const hubBoss = makeMesh('bridge_center_boss', makeLatheProfile([[0, 0], [0.068, 0], [0.062, 0.022], [0.038, 0.032], [0, 0.032]], 10), matBrass);
        hubBoss.position.set(0, -0.004, 0);
        animGroup.add(hubBoss);

        // Stepped crossing grate ribs (X bars at y = -0.006, Z bars at y = -0.016 -> zero Z-fighting)
        const barSpan = rHub * 1.56;
        const barGeoX = makeRoundedBox(barSpan, 0.012, 0.022, 0.003, 1, 2.5);
        const barGeoZ = makeRoundedBox(0.022, 0.012, barSpan, 0.003, 1, 2.5);
        for (const [bi, off] of [-0.11, 0.11].entries()) {
            const bx = makeMesh(`bridge_bar_x_${bi + 1}`, barGeoX, matIron);
            bx.position.set(0, -0.002, off);
            const bz = makeMesh(`bridge_bar_z_${bi + 1}`, barGeoZ, matIron);
            bz.position.set(off, -0.014, 0);
            animGroup.add(bx, bz);
        }
        barGeoX.dispose();
        barGeoZ.dispose();

        // 4 Diagonal Iron Catwalk Struts Anchoring Hub to Corner Walkways
        for (const c of corners) {
            const innerX = c.sx * (L.halfCh + 0.035);
            const innerZ = c.sz * (L.halfCh + 0.035);
            const hubX = c.sx * (rHub * 0.56);
            const hubZ = c.sz * (rHub * 0.56);
            makeStrutBetween(`bridge_strut_${c.tag}`, [hubX, -0.028, hubZ], [innerX, -0.022, innerZ], [0.034, 0.038], matIron, {
                embed: 0.024, radialSeg: 8, parent: animGroup
            });
            const rivet = makeMesh(`bridge_rivet_${c.tag}`, new THREE.CylinderGeometry(0.018, 0.020, 0.016, 8), matBrass);
            rivet.position.set(c.sx * (rHub * 0.68), 0.004, c.sz * (rHub * 0.68));
            animGroup.add(rivet);
        }
    }

    // 6. Corner Fixtures (Lantern Posts / Iron Railings / Stone Bollards)
    const rBollard = 0.068;
    const bollardProfile = [
        [0, 0], [rBollard * 1.18, 0], [rBollard * 1.18, 0.045],
        [rBollard * 0.94, 0.065], [rBollard * 0.88, 0.24],
        [rBollard * 1.02, 0.265], [rBollard * 0.68, 0.32], [0, 0.32]
    ];
    const bollardGeo = makeLatheProfile(bollardProfile, 8);
    const ringGeo = new THREE.TorusGeometry(0.032, 0.008, 6, 10);

    for (const c of corners) {
        const postX = c.sx * (L.halfCh + L.curbW * 0.62);
        const postZ = c.sz * (L.halfCh + L.curbW * 0.62);

        if (cornerFixture === 'lantern_posts' && (c.tag === 'nw' || c.tag === 'se')) {
            const postBase = markNamedPart(makeMesh(`lantern_base_${c.tag}`, makeRoundedBox(0.14, 0.12, 0.14, 0.014, 1, L.smooth), matTrim));
            postBase.position.set(postX, 0.06, postZ);
            animGroup.add(postBase);

            const poleH = 0.78;
            const pole = makeMesh(`lantern_pole_${c.tag}`, makeLatheProfile([[0, 0], [0.036, 0], [0.026, poleH], [0.034, poleH + 0.04], [0, poleH + 0.04]], 8), matIron);
            pole.position.set(postX, 0.10, postZ);
            animGroup.add(pole);

            const armTipX = postX - c.sx * 0.18;
            const armTipZ = postZ - c.sz * 0.18;
            makeStrutBetween(`lantern_arm_${c.tag}`, [postX, 0.84, postZ], [armTipX, 0.86, armTipZ], [0.014, 0.012], matIron, {
                embed: 0.016, radialSeg: 6, parent: animGroup
            });

            const lanternCap = makeMesh(`lantern_cap_${c.tag}`, makeLatheProfile([[0, 0], [0.088, 0], [0.042, 0.055], [0, 0.068]], 6), matIron);
            lanternCap.position.set(armTipX, 0.78, armTipZ);
            const lanternGlass = markNamedPart(makeMesh(`lantern_glass_${c.tag}`, new THREE.CylinderGeometry(0.058, 0.046, 0.13, 6), matGlass, false));
            lanternGlass.position.set(armTipX, 0.715, armTipZ);
            const lanternCore = makeMesh(`lantern_core_${c.tag}`, makeFaceted(new THREE.OctahedronGeometry(0.030, 0)), matGlow, false);
            lanternCore.position.set(armTipX, 0.715, armTipZ);
            const lanternBot = makeMesh(`lantern_bot_${c.tag}`, new THREE.CylinderGeometry(0.052, 0.024, 0.036, 6), matBrass);
            lanternBot.position.set(armTipX, 0.638, armTipZ);
            animGroup.add(lanternCap, lanternGlass, lanternCore, lanternBot);
        } else if (cornerFixture === 'iron_railings') {
            const railH = 0.44;
            const endCoord = L.halfTile - 0.055;
            const pCorner = [postX, 0.02, postZ];
            const pEdgeX = [c.sx * endCoord, 0.02, postZ];
            const pEdgeZ = [postX, 0.02, c.sz * endCoord];

            for (const [pi, pt] of [pCorner, pEdgeX, pEdgeZ].entries()) {
                const rPost = makeMesh(`railing_post_${c.tag}_${pi + 1}`, makeRoundedBox(0.044, railH, 0.044, 0.008, 1, 2.5), matIron);
                rPost.position.set(pt[0], railH * 0.5 + 0.015, pt[2]);
                const rCap = makeMesh(`railing_cap_${c.tag}_${pi + 1}`, new THREE.CylinderGeometry(0.028, 0.028, 0.020, 8), matBrass);
                rCap.position.set(pt[0], railH + 0.022, pt[2]);
                animGroup.add(rPost, rCap);
            }
            for (const [ri, ry] of [[1, 0.22], [2, 0.40]]) {
                makeStrutBetween(`railing_bar_x_${c.tag}_${ri}`, [pCorner[0], ry, pCorner[2]], [pEdgeX[0], ry, pEdgeX[2]], 0.014, matIron, {
                    embed: 0.016, radialSeg: 6, parent: animGroup
                });
                makeStrutBetween(`railing_bar_z_${c.tag}_${ri}`, [pCorner[0], ry, pCorner[2]], [pEdgeZ[0], ry, pEdgeZ[2]], 0.014, matIron, {
                    embed: 0.016, radialSeg: 6, parent: animGroup
                });
            }
        } else {
            const bollard = markNamedPart(makeMesh(`corner_bollard_${c.tag}`, bollardGeo, matTrim));
            bollard.position.set(postX, 0.016, postZ);
            bollard.rotation.y = (rand() - 0.5) * 0.25;
            const ring = makeMesh(`bollard_ring_${c.tag}`, ringGeo, matBrass);
            ring.position.set(postX - c.sx * (rBollard * 0.92), 0.18, postZ);
            ring.rotation.y = Math.PI * 0.5;
            animGroup.add(bollard, ring);
        }
    }
    bollardGeo.dispose();
    ringGeo.dispose();

    // 7. Organic Moss Tufts & Municipal Sewer Sector Plaque Decal
    const mossPositions = [
        [-L.halfCh - 0.02, -0.02, -L.halfCh - 0.14],
        [L.halfCh + 0.12, 0.025, -L.halfCh - 0.03],
        [-L.halfCh - 0.14, 0.025, L.halfCh + 0.03],
        [L.halfCh + 0.02, -0.04, L.halfCh + 0.16]
    ];
    for (let i = 0; i < mossPositions.length; i++) {
        const mPos = mossPositions[i];
        const moss = makeMesh(
            `sewer_moss_${i + 1}`,
            makeFaceted(makeSmoothBlob(0.052, { wSeg: 6, hSeg: 5, amp: 0.22, scaleX: 1.35, scaleY: 0.45, scaleZ: 1.1, seed: 70 + i })),
            matMoss
        );
        moss.position.set(mPos[0], mPos[1], mPos[2]);
        animGroup.add(moss);
    }

    const plaqueDia = Math.min(0.28, L.quadSize * 0.48);
    mountSurfaceDecal('sewer_sector_plaque', deckMeshes.se, matPlaque, [plaqueDia, plaqueDia], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto',
        offsetUV: [0.02, -0.02]
    });

    // 8. Standard 2m Modular Sockets & Analytical Walkable Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('entry_port', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('exit_port', animGroup, [0, 0, -1.0], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(bedSlab, { name: 'col_sewer_bed', type: 'box', parentNode: animGroup, layer: 'architecture' });
    for (let i = 0; i < corners.length; i++) {
        addAutoCollider(walkwayColliders[i], {
            name: `col_walkway_${corners[i].tag}`, type: 'box', parentNode: animGroup, layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}