// Asset: sewer_walkway_concrete | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | Grid: 2.0m Locked (top-center y=0)
// Concrete sewer maintenance walkway with recessed flowing water channel, cast-iron grate, handrail & culvert pipe.

export const meta = {
    id: 'sewer_walkway_concrete',
    name: 'Concrete Sewer Walkway',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_deck', 'water_channel', 'tiling_floor'],
    sceneTags: ['sewer', 'walkway', 'concrete', 'modular', 'dungeon', 'underground', 'water', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_concrete', options: ['civic_concrete', 'mossy_undercity', 'industrial_rust'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        channelDepth: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.64, step: 0.04 },
        walkwayRatio: { type: 'number', group: 'proportion', default: 0.60, min: 0.50, max: 0.70, step: 0.05 },
        hasHandrail: { type: 'boolean', group: 'structure', default: true },
        hasDrainPipe: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Civic Sewer Walkway',
            values: { colorway: 'civic_concrete', accentColor: '', channelDepth: 0.48, walkwayRatio: 0.60, hasHandrail: true, hasDrainPipe: true, nightMode: false }
        },
        compact_min: {
            label: 'Shallow Bare Ledge',
            values: { colorway: 'civic_concrete', accentColor: '', channelDepth: 0.36, walkwayRatio: 0.50, hasHandrail: false, hasDrainPipe: false, nightMode: false }
        },
        grand_max: {
            label: 'Deep Industrial Trench',
            values: { colorway: 'industrial_rust', accentColor: '', channelDepth: 0.64, walkwayRatio: 0.70, hasHandrail: true, hasDrainPipe: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Undercity Night',
            values: { colorway: 'mossy_undercity', accentColor: '#FF9E2C', channelDepth: 0.52, walkwayRatio: 0.60, hasHandrail: true, hasDrainPipe: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Open Culvert',
            values: { colorway: 'mossy_undercity', accentColor: '#00E5FF', channelDepth: 0.44, walkwayRatio: 0.55, hasHandrail: false, hasDrainPipe: true, nightMode: false }
        }
    },
    relatedAssets: ['sewer_tunnel_arch_wall', 'sewer_iron_sluice_gate', 'sewer_junction_bridge', 'industrial_drain_valve'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_concrete', 'mossy_undercity', 'industrial_rust'], 'civic_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const channelDepth = clamp(options.channelDepth, 0.36, 0.64, 0.48);
    const walkwayRatio = clamp(options.walkwayRatio, 0.50, 0.70, 0.60);
    const hasHandrail = options.hasHandrail !== undefined ? Boolean(options.hasHandrail) : true;
    const hasDrainPipe = options.hasDrainPipe !== undefined ? Boolean(options.hasDrainPipe) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, channelDepth, walkwayRatio, hasHandrail, hasDrainPipe, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        civic_concrete: {
            concrete: '#828992',
            concreteDark: '#59606A',
            steel: '#9AA4B0',
            iron: '#3E454E',
            water: '#2F6E68',
            waterFoam: '#6FB3A4',
            lamp: '#FF9E2C',
            hazard: '#D8A234'
        },
        mossy_undercity: {
            concrete: '#6D776E',
            concreteDark: '#47524A',
            steel: '#7E8C86',
            iron: '#343D38',
            water: '#295F4E',
            waterFoam: '#58A883',
            lamp: '#FF9E2C',
            hazard: '#C99B3B'
        },
        industrial_rust: {
            concrete: '#7A7672',
            concreteDark: '#544E4A',
            steel: '#8C7D73',
            iron: '#4A3932',
            water: '#365856',
            waterFoam: '#79998E',
            lamp: '#FF8A2B',
            hazard: '#D97B29'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_concrete;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const tileW = 2.0;
    const tileD = 2.0;
    const walkwayD = tileD * walkwayRatio;
    const channelD = tileD - walkwayD;
    const zRear = -tileD * 0.5;
    const zFront = tileD * 0.5;
    const zEdge = zRear + walkwayD;

    const L = strictLayout({
        tileW,
        tileD,
        walkwayD,
        channelD,
        zRear,
        zFront,
        zEdge,
        channelDepth,
        deckT: 0.16,
        curbH: 0.072,
        curbD: 0.14,
        rearDadoD: 0.22,
        rearDadoH: 0.50,
        rearCapH: 0.08,
        bedT: 0.12,
        frontLipD: 0.16,
        frontLipH: Math.min(0.24, channelDepth * 0.56),
        waterDepth: channelDepth * 0.34,
        railH: 0.92,
        rPost: 0.026,
        rRail: 0.020,
        rPipeOuter: 0.115,
        rPipeInner: 0.086,
        rLamp: 0.072,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
    });

    const aoRange = [-L.channelDepth - L.bedT, L.rearDadoH + L.rearCapH];

    const matConcrete = makeMat('mat_sewer_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: aoRange
    });
    const matConcreteDark = makeMat('mat_sewer_concrete_dark', 'stone_mineral', {
        color: pal.concreteDark,
        roughness: 0.90,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: aoRange
    });
    const matSteel = makeMat('mat_sewer_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_sewer_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.42,
        metalness: 0.52,
        hdrMetalness: 0.82,
        microTexture: true,
        microKind: 'metal',
        weathering: 'subtle'
    });

    const waterTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 128,
        wrap: 'repeat',
        steps: 6,
        seed: 41,
        colorRamp: [pal.water, pal.waterFoam]
    });
    const matWater = makeMat('mat_sewer_water', 'glass_clear', {
        color: pal.water,
        map: waterTex,
        roughness: 0.12,
        metalness: 0.14,
        transparent: true,
        opacity: 0.84,
        depthWrite: false,
        side: THREE.FrontSide
    });
    registerMaterialEffect(matWater, { scrollUV: [0.18, 0.0] });

    const matLampGlow = makeMat('mat_sewer_lamp_glow', 'emissive_core', {
        color: lampHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: lampHex,
        emissiveIntensity: nightMode ? 1.60 : 0.25,
        dayEmissive: lampHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: lampHex,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    const matDecalHazard = makeCanvasDecal('mat_sewer_hazard_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(0, 0, w, h * 0.42);
        ctx.fillStyle = '#252930';
        const stripeW = 28;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + stripeW, 0);
            ctx.lineTo(sx + stripeW - h * 0.42, h * 0.42);
            ctx.lineTo(sx - h * 0.42, h * 0.42);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = 'rgba(235, 240, 244, 0.85)';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04  DRAIN', w * 0.5, h * 0.74, w * 0.90);
    }, {
        width: 256,
        height: 128,
        roughness: 0.82,
        metalness: 0.02,
        transparent: true,
        polygonOffset: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_concrete;
        const glow = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_sewer_concrete) matByName.mat_sewer_concrete.color.set(p.concrete);
        if (matByName.mat_sewer_concrete_dark) matByName.mat_sewer_concrete_dark.color.set(p.concreteDark);
        if (matByName.mat_sewer_steel) matByName.mat_sewer_steel.color.set(p.steel);
        if (matByName.mat_sewer_iron) matByName.mat_sewer_iron.color.set(p.iron);
        if (matByName.mat_sewer_water) matByName.mat_sewer_water.color.set(p.water);
        if (matByName.mat_sewer_lamp_glow) {
            matByName.mat_sewer_lamp_glow.color.set(glow);
            setDayEmissive(matByName.mat_sewer_lamp_glow, glow, 0.25);
            setNightEmissive(matByName.mat_sewer_lamp_glow, glow, 1.60);
        }
    });

    // 1. Primary 2.0m Flush-Mating Concrete Slabs (flatAxes: ['x'] locks x = ±1.000m seam-free)
    const deckMesh = markNamedPart(makeMesh(
        'walkway_deck_slab',
        makeRoundedBox(L.tileW, L.deckT, L.walkwayD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    deckMesh.position.set(0, -L.deckT * 0.5, L.zRear + L.walkwayD * 0.5);
    animGroup.add(deckMesh);

    const curbLip = markNamedPart(makeMesh(
        'walkway_curb_lip',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tileW, L.curbH, L.curbD + 0.014, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })),
        matConcreteDark
    ));
    curbLip.position.set(0, L.curbH * 0.5 - 0.006, L.zEdge - L.curbD * 0.5 + 0.014);
    animGroup.add(curbLip);

    const underWallH = L.channelDepth - L.deckT + 0.025;
    const underWallD = 0.20;
    const underWall = markNamedPart(makeMesh(
        'channel_retaining_wall',
        makeRoundedBox(L.tileW, underWallH, underWallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matConcreteDark
    ));
    underWall.position.set(0, -L.deckT + 0.015 - underWallH * 0.5, L.zEdge - underWallD * 0.5 - 0.014);
    animGroup.add(underWall);

    const bedSpanD = L.channelD + underWallD;
    const channelBed = markNamedPart(makeMesh(
        'channel_bed_slab',
        makeRoundedBox(L.tileW, L.bedT, bedSpanD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matConcreteDark
    ));
    channelBed.position.set(0, -L.channelDepth - L.bedT * 0.5, L.zFront - bedSpanD * 0.5);
    animGroup.add(channelBed);

    const frontLip = markNamedPart(makeMesh(
        'channel_front_bank',
        makeRoundedBox(L.tileW, L.frontLipH, L.frontLipD, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    frontLip.position.set(0, -L.channelDepth + L.frontLipH * 0.5 - 0.010, L.zFront - L.frontLipD * 0.5);
    animGroup.add(frontLip);

    const rearDado = markNamedPart(makeMesh(
        'rear_retaining_dado',
        makeRoundedBox(L.tileW, L.rearDadoH, L.rearDadoD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    rearDado.position.set(0, L.rearDadoH * 0.5 - 0.015, L.zRear + L.rearDadoD * 0.5);
    animGroup.add(rearDado);

    const rearCap = markNamedPart(makeMesh(
        'rear_dado_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tileW, L.rearCapH, L.rearDadoD + 0.032, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })),
        matConcreteDark
    ));
    rearCap.position.set(0, L.rearDadoH + L.rearCapH * 0.5 - 0.022, L.zRear + (L.rearDadoD + 0.032) * 0.5);
    animGroup.add(rearCap);

    // 2. Flowing Sewer Water Channel & Submerged Silt Details
    const waterSpanD = Math.max(0.24, L.channelD - L.frontLipD + 0.024);
    const waterY = -L.channelDepth + L.waterDepth;
    const waterGeo = new THREE.BoxGeometry(L.tileW, 0.016, waterSpanD);
    const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    waterMesh.position.set(0, waterY, L.zEdge - 0.016 + waterSpanD * 0.5);
    animGroup.add(waterMesh);

    const siltPositions = [
        [-0.58, L.zEdge + waterSpanD * 0.36, 0.24, 0.05, 0.14],
        [0.44, L.zEdge + waterSpanD * 0.58, 0.28, 0.045, 0.16]
    ];
    for (let i = 0; i < siltPositions.length; i++) {
        const sp = siltPositions[i];
        const silt = makeMesh(
            `channel_silt_bar_${i + 1}`,
            makeSmoothBlob(1.0, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.2, scaleX: sp[2], scaleY: sp[3], scaleZ: sp[4], seed: 19 + i * 7 }),
            matConcrete
        );
        silt.position.set(sp[0], -L.channelDepth + sp[3] * 0.45, sp[1]);
        silt.rotation.y = (rand() - 0.5) * 0.35;
        animGroup.add(silt);
    }

    const submergedStone = makeMesh(
        'channel_debris_stone',
        makeSmoothBlob(0.085, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.6, scaleX: 1.25, scaleY: 0.65, scaleZ: 0.95, seed: 73 }),
        matConcreteDark
    );
    submergedStone.position.set(-0.08, -L.channelDepth + 0.036, L.zEdge + waterSpanD * 0.48);
    animGroup.add(submergedStone);

    // 3. Secondary Structural Corbels, Expansion Strips, Pilasters & Conduit Guard
    const corbelPts = [[0.0, 0.0], [0.16, 0.0], [0.16, -0.04], [0.05, -0.17], [0.0, -0.17]];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.085, 0.008, { axis: 'x', cornerRadius: 0.008 }));
    for (const [ci, cx] of [-0.68, 0.0, 0.68].entries()) {
        const corbel = makeMesh(`deck_corbel_${ci + 1}`, corbelGeo, matConcreteDark);
        corbel.position.set(cx, -L.deckT + 0.015, L.zEdge - 0.035);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    const deckClearD = L.walkwayD - L.rearDadoD - L.curbD - 0.04;
    const zWalkCenter = L.zRear + L.rearDadoD + (L.walkwayD - L.rearDadoD - L.curbD) * 0.5;
    const seamGeo = makeRoundedBox(0.024, 0.014, deckClearD, 0.004, 1, 2.4);
    for (const [si, sx] of [-0.36, 0.36].entries()) {
        const seam = makeMesh(`deck_expansion_strip_${si + 1}`, seamGeo, matIron);
        seam.position.set(sx, 0.002, zWalkCenter);
        animGroup.add(seam);
    }
    seamGeo.dispose();

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.rearDadoH - 0.03, 0.048, 0.010, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pil = makeMesh(`rear_pilaster_${tag}`, pilasterGeo, matConcreteDark);
        pil.position.set(sgn * 0.82, (L.rearDadoH - 0.03) * 0.5, L.zRear + L.rearDadoD + 0.016);
        animGroup.add(pil);
    }
    pilasterGeo.dispose();

    const conduitBar = makeStrutBetween(
        'rear_conduit_pipe',
        [-0.82, 0.36, L.zRear + L.rearDadoD + 0.046],
        [0.82, 0.36, L.zRear + L.rearDadoD + 0.046],
        0.016,
        matSteel,
        { embed: 0.016, radialSeg: lodSeg(8, 6), parent: animGroup }
    );
    markNamedPart(conduitBar);

    // 4. Cast-Iron Recessed Drainage Grate on Walkway Deck
    const grateW = 0.38;
    const grateD = Math.min(0.28, deckClearD * 0.58);
    const grateX = 0.04;
    const grateFrame = markNamedPart(makeMesh(
        'floor_drain_grate_frame',
        makeRecessedPanel(grateW, 0.032, grateD, 0.032, 0.022, 0.006, { upAxis: '+y' }),
        matIron
    ));
    grateFrame.position.set(grateX, 0.006, zWalkCenter);
    animGroup.add(grateFrame);

    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(grateW - 0.068, 0.014, 0.020, 0.004, 1, 2.4));
    const slatCount = 4;
    for (let i = 0; i < slatCount; i++) {
        const t = (i + 0.5) / slatCount - 0.5;
        const slat = makeMesh(`floor_drain_slat_${i + 1}`, slatGeo, matSteel);
        slat.position.set(grateX, 0.014, zWalkCenter + t * (grateD - 0.072));
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // 5. Asymmetric Rear Bulkhead Cage Lamp (Localized Night Emissive Focal Accent)
    const lampX = 0.48;
    const lampY = 0.25;
    const lampZ = L.zRear + L.rearDadoD + 0.024;
    const lampBase = markNamedPart(makeMesh(
        'bulkhead_lamp_base',
        makeRoundedBox(0.16, 0.16, 0.052, 0.018, 2, 2.4),
        matIron
    ));
    lampBase.position.set(lampX, lampY, lampZ);
    animGroup.add(lampBase);

    const lampLens = markNamedPart(makeMesh(
        'bulkhead_lamp_lens',
        makeSmoothBlob(L.rLamp, { wSeg: 10, hSeg: 8, amp: 0.0, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.58 }),
        matLampGlow,
        false
    ));
    lampLens.position.set(lampX, lampY, lampZ + 0.022);
    animGroup.add(lampLens);

    const cageRingGeo = new THREE.TorusGeometry(L.rLamp * 1.04, 0.009, 6, 12);
    const lampCage = makeMesh('bulkhead_lamp_cage', cageRingGeo, matSteel);
    lampCage.position.set(lampX, lampY, lampZ + 0.036);
    animGroup.add(lampCage);
    cageRingGeo.dispose();

    const cageGuardBar = makeStrutBetween(
        'bulkhead_lamp_guard',
        [lampX - L.rLamp, lampY, lampZ + 0.048],
        [lampX + L.rLamp, lampY, lampZ + 0.048],
        0.008,
        matSteel,
        { embed: 0.012, radialSeg: 6, parent: animGroup }
    );
    animGroup.add(cageGuardBar);

    // 6. Stenciled Concrete Safety Decal on Walkway Deck
    mountSurfaceDecal(
        'decal_walkway_hazard',
        deckMesh,
        matDecalHazard,
        [0.52, 0.22],
        {
            face: '+y',
            surfaceOffset: 0.0045,
            offsetUV: [0.56, -(zWalkCenter - (L.zRear + L.walkwayD * 0.5))],
            conformToSurface: 'auto',
            parent: animGroup
        }
    );

    // 7. Structure Knob: Galvanized Safety Handrail Assembly
    const railNodes = [];
    if (hasHandrail) {
        const zRail = L.zEdge - L.curbD * 0.5 + 0.014;
        const postBaseY = L.curbH - 0.012;
        const postPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.022, 0.11, 0.006, 1, 2.5));
        const postGeo = new THREE.CylinderGeometry(L.rPost, L.rPost * 1.08, L.railH, lodSeg(10, 6));
        const capGeo = new THREE.SphereGeometry(L.rPost * 1.16, 8, 6);

        for (const [pi, px] of [-0.78, 0.0, 0.78].entries()) {
            const plate = makeMesh(`handrail_base_plate_${pi + 1}`, postPlateGeo, matIron);
            plate.position.set(px, postBaseY + 0.008, zRail);
            animGroup.add(plate);
            railNodes.push(plate);

            const post = markNamedPart(makeMesh(`handrail_post_${pi + 1}`, postGeo, matSteel));
            post.position.set(px, postBaseY + L.railH * 0.5, zRail);
            animGroup.add(post);
            railNodes.push(post);

            const cap = makeMesh(`handrail_post_cap_${pi + 1}`, capGeo, matIron);
            cap.position.set(px, postBaseY + L.railH, zRail);
            animGroup.add(cap);
            railNodes.push(cap);
        }
        postPlateGeo.dispose();
        postGeo.dispose();
        capGeo.dispose();

        const topRailY = postBaseY + L.railH - 0.04;
        const midRailY = postBaseY + L.railH * 0.52;
        const topRail = markNamedPart(makeStrutBetween(
            'handrail_top_bar',
            [-0.994, topRailY, zRail],
            [0.994, topRailY, zRail],
            L.rRail,
            matSteel,
            { embed: 0.0, radialSeg: lodSeg(10, 6), parent: animGroup }
        ));
        const midRail = markNamedPart(makeStrutBetween(
            'handrail_mid_bar',
            [-0.994, midRailY, zRail],
            [0.994, midRailY, zRail],
            L.rRail * 0.84,
            matSteel,
            { embed: 0.0, radialSeg: lodSeg(8, 6), parent: animGroup }
        ));
        railNodes.push(topRail, midRail);

        const collarGeo = new THREE.CylinderGeometry(L.rRail * 1.38, L.rRail * 1.38, 0.056, 8);
        collarGeo.rotateZ(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const collar = makeMesh(`handrail_collar_${tag}`, collarGeo, matIron);
            collar.position.set(sgn * 0.94, topRailY, zRail);
            animGroup.add(collar);
            railNodes.push(collar);
        }
        collarGeo.dispose();

        const toePlate = makeMesh(
            'handrail_toe_kick',
            makeRoundedBox(1.66, 0.075, 0.018, 0.004, 1, 2.4),
            matIron
        );
        toePlate.position.set(0, postBaseY + 0.085, zRail);
        animGroup.add(toePlate);
        railNodes.push(toePlate);
    }

    // 8. Structure Knob: Rear Culvert Discharge Pipe & Flange Assembly
    if (hasDrainPipe) {
        const pipeX = -0.48;
        const pipeY = 0.24;
        const pipeZ0 = L.zRear + L.rearDadoD - 0.025;
        const pipeLen = 0.24;

        const pipeProfile = [
            [0, 0],
            [L.rPipeOuter, 0],
            [L.rPipeOuter, pipeLen - 0.02],
            [L.rPipeOuter * 1.12, pipeLen - 0.01],
            [L.rPipeOuter * 1.12, pipeLen],
            [L.rPipeInner, pipeLen],
            [L.rPipeInner, 0.04],
            [0, 0.04]
        ];
        const pipeGeo = makeLatheProfile(pipeProfile, lodSeg(14, 10));
        pipeGeo.rotateX(Math.PI * 0.5);
        const pipeMesh = markNamedPart(makeMesh('culvert_discharge_pipe', pipeGeo, matIron));
        pipeMesh.position.set(pipeX, pipeY, pipeZ0);
        animGroup.add(pipeMesh);

        const flangeGeo = makeLatheProfile([
            [0, 0],
            [L.rPipeOuter * 1.48, 0],
            [L.rPipeOuter * 1.48, 0.036],
            [L.rPipeOuter * 0.92, 0.036],
            [0, 0.036]
        ], lodSeg(12, 8));
        flangeGeo.rotateX(Math.PI * 0.5);
        const flangeMesh = markNamedPart(makeMesh('culvert_wall_flange', flangeGeo, matSteel));
        flangeMesh.position.set(pipeX, pipeY, pipeZ0 + 0.014);
        animGroup.add(flangeMesh);

        const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.028, 6);
        boltGeo.rotateX(Math.PI * 0.5);
        const rBoltRing = L.rPipeOuter * 1.28;
        for (let bi = 0; bi < 4; bi++) {
            const ang = (bi * Math.PI * 0.5) + Math.PI * 0.25;
            const bolt = makeMesh(`culvert_flange_bolt_${bi + 1}`, boltGeo, matIron);
            bolt.position.set(pipeX + Math.cos(ang) * rBoltRing, pipeY + Math.sin(ang) * rBoltRing, pipeZ0 + 0.044);
            animGroup.add(bolt);
        }
        boltGeo.dispose();

        const runoffTray = makeMesh(
            'culvert_runoff_pad',
            makeRoundedBox(0.30, 0.018, 0.26, 0.006, 1, 2.4),
            matConcreteDark
        );
        runoffTray.position.set(pipeX, 0.004, pipeZ0 + pipeLen - 0.04);
        animGroup.add(runoffTray);

        addSocket('pipe_outlet', animGroup, [pipeX, pipeY, pipeZ0 + pipeLen], [0, 0, 0], { accepts: ['pipe_port'] });
    }

    // 9. Standard Modular 2m Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('walkway_prop_slot', animGroup, [-0.52, 0, zWalkCenter], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([deckMesh, curbLip], { name: 'col_walkway_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([rearDado, rearCap], { name: 'col_rear_dado', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([channelBed, frontLip], { name: 'col_channel_bed', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (hasHandrail && railNodes.length > 0) {
        addAutoCollider(railNodes, { name: 'col_safety_handrail', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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