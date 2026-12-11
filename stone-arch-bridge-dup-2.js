// Asset: stone_arch_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 6m modular masonry arch bridge with sculpted voussoirs, cutwater piers, raised curbs, balusters & wrought-iron lanterns.
export const meta = {
    id: 'stone_arch_bridge',
    name: 'Stone Arch Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'bridge_span', 'underpass_clearance'],
    sceneTags: ['bridge', 'stone', 'arch', 'viaduct', 'river', 'medieval', 'civic', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_granite', options: ['weathered_granite', 'sandstone_viaduct', 'mossy_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.8, min: 1.4, max: 2.3, step: 0.15 },
        balusterCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Granite Heritage Arch', values: { colorway: 'weathered_granite', accentColor: '', archHeight: 1.8, balusterCount: 5, hasLanterns: true, nightMode: false } },
        compact_min: { label: 'Low Footbridge Span', values: { colorway: 'weathered_granite', accentColor: '', archHeight: 1.4, balusterCount: 3, hasLanterns: false, nightMode: false } },
        grand_max: { label: 'Tall Sandstone Viaduct', values: { colorway: 'sandstone_viaduct', accentColor: '', archHeight: 2.3, balusterCount: 7, hasLanterns: true, nightMode: false } },
        night_or_state: { label: 'Lanternlit Basalt Night', values: { colorway: 'mossy_basalt', accentColor: '#FF9E2C', archHeight: 1.95, balusterCount: 5, hasLanterns: true, nightMode: true } },
        alt_silhouette: { label: 'Open Sandstone Crossing', values: { colorway: 'sandstone_viaduct', accentColor: '#00E5FF', archHeight: 1.65, balusterCount: 4, hasLanterns: false, nightMode: false } }
    },
    relatedAssets: ['stone_tunnel_portal', 'iron_truss_bridge', 'river_dock_pier', 'cobblestone_city_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_granite', 'sandstone_viaduct', 'mossy_basalt'], 'weathered_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 1.4, 2.3, 1.8);
    const balusterCount = clampInt(options.balusterCount, 3, 7, 5);
    const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, balusterCount, hasLanterns, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        weathered_granite: { stone: '#7C848F', trim: '#A3ABB5', cobble: '#5D636D', wood: '#7B5434', iron: '#383F48', brass: '#D4A24C', moss: '#4E7D45', glow: '#FF9E2C' },
        sandstone_viaduct: { stone: '#C4A57B', trim: '#DFC7A0', cobble: '#8E785D', wood: '#6E4726', iron: '#433D39', brass: '#D9A74A', moss: '#6B8548', glow: '#FFAE42' },
        mossy_basalt: { stone: '#4E555E', trim: '#737C87', cobble: '#3B4048', wood: '#5A3F2B', iron: '#2C323B', brass: '#C89848', moss: '#3B7A4A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        roadW: 3.8,
        walkW: 0.46,
        parapetW: 0.34,
        bodyW: 5.2,
        deckY: archHeight,
        deckThick: 0.18,
        curbH: 0.16,
        parapetBaseH: 0.24,
        balusterH: 0.52,
        copingH: 0.12,
        archHalfSpan: 1.92,
        archClearH: archHeight - 0.36,
        springY: Math.max(0.28, (archHeight - 0.36) * 0.34),
        extrudeBevel: 0.015,
        balusterCount,
        hasLanterns
    });

    const smoothVal = roleProfile.smoothness || 2.5;
    const weatherMode = roleProfile.weatheringPreset || 'subtle';

    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: weatherMode, aoMode: 'warm'
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: weatherMode, aoMode: 'warm'
    });
    const matCobble = makeMat('mat_bridge_cobble', 'primary_surface', {
        color: pal.cobble, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: weatherMode
    });
    const matWood = makeMat('mat_bridge_fender', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: weatherMode
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matMoss = makeMat('mat_bridge_moss', 'stone_mineral', {
        color: pal.moss, roughness: 0.90, metalness: 0.01
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.50, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bridge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bridge_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B414A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#9C7A3B';
        ctx.lineWidth = 4;
        ctx.strokeRect(34, 34, w - 68, h - 68);
        ctx.fillStyle = '#E8C67A';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCH SPAN VI', w * 0.5, h * 0.36, w - 96);
        ctx.fillStyle = '#CFD6DF';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('EST. 1884', w * 0.5, h * 0.66, w - 96);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_cobble) matByName.mat_bridge_cobble.color.set(p.cobble);
        if (matByName.mat_bridge_fender) matByName.mat_bridge_fender.color.set(p.wood);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_moss) matByName.mat_bridge_moss.color.set(p.moss);
        if (matByName.mat_bridge_glow) {
            matByName.mat_bridge_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_glow, g, 0.25);
            setNightEmissive(matByName.mat_bridge_glow, g, 1.50);
        }
    });

    // 1. Primary Masonry Arch Spandrel Body (exact 6.000m Z extent including bevel)
    const halfZ = L.snap * 0.5 - L.extrudeBevel;
    const archTopY = L.deckY - L.deckThick;
    const archPts = [
        [-halfZ, 0],
        [-L.archHalfSpan, 0],
        [-L.archHalfSpan, L.springY]
    ];
    const archSegs = lodSeg(14, 10);
    const archRise = L.archClearH - L.springY;
    for (let i = 1; i < archSegs; i++) {
        const ang = Math.PI - (i / archSegs) * Math.PI;
        archPts.push([
            Math.cos(ang) * L.archHalfSpan,
            L.springY + Math.sin(ang) * archRise
        ]);
    }
    archPts.push(
        [L.archHalfSpan, L.springY],
        [L.archHalfSpan, 0],
        [halfZ, 0],
        [halfZ, archTopY],
        [-halfZ, archTopY]
    );
    const archGeo = makeBeveledExtrude(archPts, L.bodyW, L.extrudeBevel, {
        axis: 'x', bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.08
    });
    const archBody = markNamedPart(makeMesh('bridge_arch_body', archGeo, matStone));
    animGroup.add(archBody);

    // 2. Roadway Deck Slab, Raised Curbs, Expansion Joints, Pavers & Storm Drains
    const deckSlab = markNamedPart(makeMesh(
        'bridge_road_deck',
        makeRoundedBox(L.roadW, L.deckThick, L.snap, 0.015, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matCobble
    ));
    deckSlab.position.set(0, L.deckY - L.deckThick * 0.5, 0);
    animGroup.add(deckSlab);

    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.06, 0.016, 0.09, 0.004, 1, 2.6));
    for (const jz of [-L.snap * 0.5 + 0.06, L.snap * 0.5 - 0.06]) {
        const joint = makeMesh(`bridge_expansion_joint_${jz > 0 ? 'n' : 's'}`, expJointGeo, matIron);
        joint.position.set(0, L.deckY + 0.006, jz);
        animGroup.add(joint);
    }
    expJointGeo.dispose();

    const paverGeo = makeRoundedBox(0.22, 0.015, 0.72, 0.005, 1, 2.5);
    for (let i = 0; i < 5; i++) {
        const pz = -2.2 + i * 1.1;
        const paver = makeMesh(`bridge_center_paver_${i + 1}`, paverGeo, matTrim);
        paver.position.set(0, L.deckY + 0.006, pz);
        paver.rotation.y = (rand() - 0.5) * 0.03;
        animGroup.add(paver);
    }
    paverGeo.dispose();

    const drainGeo = makeRecessedPanel(0.34, 0.05, 0.44, 0.04, 0.034, 0.006, { upAxis: '+y' });
    const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.14, L.snap, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    const parapetBaseGeo = makeRoundedBox(L.parapetW, L.parapetBaseH + 0.06, L.snap, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] });
    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW + 0.08, L.copingH, L.snap, 0.018, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));

    const rBaluster = 0.085;
    const balusterGeo = makeLatheProfile([
        [0, 0], [rBaluster * 1.08, 0], [rBaluster * 1.08, 0.07],
        [rBaluster * 0.68, 0.12], [rBaluster * 1.02, L.balusterH * 0.46],
        [rBaluster * 0.62, L.balusterH * 0.76], [rBaluster * 0.96, L.balusterH - 0.06],
        [rBaluster * 0.96, L.balusterH], [0, L.balusterH]
    ], lodSeg(10, 8));

    const endPierH = L.parapetBaseH + L.balusterH + L.copingH + 0.14;
    const endPierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW + 0.14, endPierH, 0.48, 0.020, 2, smoothVal));
    const endPierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW + 0.22, 0.09, 0.56, 0.018, 2, smoothVal));
    const centerPierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW + 0.18, endPierH + 0.04, 0.64, 0.020, 2, smoothVal));
    const centerPierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW + 0.26, 0.10, 0.72, 0.018, 2, smoothVal));

    const buttressH = archTopY - 0.06;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, buttressH, 0.78, 0.025, 2, smoothVal));
    const buttressPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.28, 0.92, 0.022, 2, smoothVal));
    const cutwaterPts = [
        [0, -0.34], [0.34, 0], [0, 0.34], [-0.14, 0.34], [-0.14, -0.34]
    ];
    const cutwaterGeo = makeBeveledExtrude(cutwaterPts, Math.max(0.45, L.springY + 0.24), 0.018, {
        axis: 'y', bevelSegments: 2, smoothBevel: true
    });

    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.24, 0.34, 0.016, 1, 2.4));
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.36, 0.32, 0.018, 2, 2.4));
    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.05, 0.24, 0.24, 0.008, 1, 2.4));
    const tieBoltGeo = makeLatheProfile([[0, 0], [0.042, 0], [0.042, 0.055], [0, 0.065]], 6);
    const beaconHousingGeo = makeLatheProfile([[0, 0], [0.11, 0], [0.11, 0.04], [0.08, 0.09], [0, 0.09]], 8);
    const beaconLensGeo = makeLatheProfile([[0, 0], [0.065, 0], [0.055, 0.05], [0, 0.068]], 8);

    const walkY = L.deckY + L.curbH;
    const parapetX = L.roadW * 0.5 + L.walkW + L.parapetW * 0.5;
    const copingTopY = walkY + L.parapetBaseH + L.balusterH + L.copingH;

    // Lantern shared geometries
    const lanternBaseGeo = makeLatheProfile([[0, 0], [0.11, 0], [0.10, 0.05], [0.06, 0.11], [0, 0.11]], 8);
    const lanternPostGeo = makeLatheProfile([[0, 0], [0.045, 0], [0.036, 0.62], [0.058, 0.68], [0, 0.68]], 8);
    const lanternCageGeo = makeRoundedBox(0.24, 0.30, 0.24, 0.016, 1, 2.4);
    const lanternCoreGeo = makeLatheProfile([[0, 0], [0.055, 0.03], [0.062, 0.11], [0.025, 0.19], [0, 0.21]], 8);
    const lanternRoofGeo = makeLatheProfile([[0, 0], [0.18, 0], [0.14, 0.06], [0.04, 0.15], [0.025, 0.21], [0, 0.24]], 8);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const walkX = sgn * (L.roadW * 0.5 + L.walkW * 0.5);
        const curbSlab = markNamedPart(makeMesh(
            `bridge_walkway_${tag}`,
            makeRoundedBox(L.walkW + 0.04, L.curbH + 0.08, L.snap, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
            matTrim
        ));
        curbSlab.position.set(walkX, L.deckY + L.curbH * 0.5 - 0.04, 0);
        animGroup.add(curbSlab);

        const drain = markNamedPart(makeMesh(`bridge_drain_${tag}`, drainGeo, matIron));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.22), L.deckY - 0.016, sgn * 1.45);
        animGroup.add(drain);

        const cornice = markNamedPart(makeMesh(`bridge_cornice_${tag}`, corniceGeo, matTrim));
        cornice.position.set(sgn * (L.bodyW * 0.5 + 0.04), archTopY + 0.05, 0);
        animGroup.add(cornice);

        const pBase = markNamedPart(makeMesh(`bridge_parapet_base_${tag}`, parapetBaseGeo, matStone));
        pBase.position.set(sgn * parapetX, walkY + L.parapetBaseH * 0.5 - 0.03, 0);
        animGroup.add(pBase);

        const coping = markNamedPart(makeMesh(`bridge_parapet_coping_${tag}`, copingGeo, matTrim));
        coping.position.set(sgn * parapetX, copingTopY - L.copingH * 0.5, 0);
        animGroup.add(coping);

        // Center Bastion Pier + Heritage Plaque
        const cPier = markNamedPart(makeMesh(`bridge_center_pier_${tag}`, centerPierGeo, matStone));
        cPier.position.set(sgn * (parapetX + 0.02), walkY + (endPierH + 0.04) * 0.5 - 0.04, 0);
        animGroup.add(cPier);

        const cCap = makeMesh(`bridge_center_cap_${tag}`, centerPierCapGeo, matTrim);
        cCap.position.set(sgn * (parapetX + 0.02), walkY + endPierH + 0.04, 0);
        animGroup.add(cCap);

        mountSurfaceDecal(`bridge_plaque_${tag}`, cPier, matPlaqueDecal, [0.44, 0.22], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.04]
        });

        // End Newel Piers + Abutment Buttresses + Cutwaters
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'n' : 's';
            const ePier = makeMesh(`bridge_end_pier_${tag}_${zTag}`, endPierGeo, matStone);
            ePier.position.set(sgn * (parapetX + 0.01), walkY + endPierH * 0.5 - 0.04, zSgn * 2.74);
            animGroup.add(ePier);

            const eCap = makeMesh(`bridge_end_cap_${tag}_${zTag}`, endPierCapGeo, matTrim);
            eCap.position.set(sgn * (parapetX + 0.01), walkY + endPierH, zSgn * 2.74);
            animGroup.add(eCap);

            const buttress = makeMesh(`bridge_buttress_${tag}_${zTag}`, buttressGeo, matStone);
            buttress.position.set(sgn * (L.bodyW * 0.5 + 0.12), buttressH * 0.5, zSgn * 2.46);
            animGroup.add(buttress);

            const plinth = makeMesh(`bridge_plinth_${tag}_${zTag}`, buttressPlinthGeo, matTrim);
            plinth.position.set(sgn * (L.bodyW * 0.5 + 0.14), 0.14, zSgn * 2.46);
            animGroup.add(plinth);

            const cutwater = makeMesh(`bridge_cutwater_${tag}_${zTag}`, cutwaterGeo, matTrim);
            cutwater.position.set(sgn * (L.bodyW * 0.5 + 0.30), Math.max(0.45, L.springY + 0.24) * 0.5, zSgn * 2.46);
            if (sgn < 0) cutwater.rotation.y = Math.PI;
            animGroup.add(cutwater);

            // Wrought-iron spandrel tie-rod anchor plates
            const plate = makeMesh(`bridge_tie_plate_${tag}_${zTag}`, tiePlateGeo, matIron);
            plate.position.set(sgn * (L.bodyW * 0.5 + 0.015), L.deckY - 0.42, zSgn * 1.62);
            plate.rotation.x = Math.PI * 0.25;
            animGroup.add(plate);

            const bolt = makeMesh(`bridge_tie_bolt_${tag}_${zTag}`, tieBoltGeo, matBrass);
            bolt.position.set(sgn * (L.bodyW * 0.5 + 0.03), L.deckY - 0.42, zSgn * 1.62);
            bolt.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(bolt);

            // Optional Wrought-Iron Heritage Lanterns on the 4 Corner Piers
            if (L.hasLanterns) {
                const lBaseY = walkY + endPierH + 0.035;
                const lx = sgn * (parapetX + 0.01);
                const lz = zSgn * 2.74;

                const lBase = makeMesh(`lantern_base_${tag}_${zTag}`, lanternBaseGeo, matIron);
                lBase.position.set(lx, lBaseY, lz);
                animGroup.add(lBase);

                const lPost = markNamedPart(makeMesh(`lantern_post_${tag}_${zTag}`, lanternPostGeo, matIron));
                lPost.position.set(lx, lBaseY + 0.09, lz);
                animGroup.add(lPost);

                const lGlass = makeMesh(`lantern_glass_${tag}_${zTag}`, lanternCageGeo, matGlass, false);
                lGlass.position.set(lx, lBaseY + 0.90, lz);
                animGroup.add(lGlass);

                const lCore = makeMesh(`lantern_core_${tag}_${zTag}`, lanternCoreGeo, matGlow, false);
                lCore.position.set(lx, lBaseY + 0.80, lz);
                animGroup.add(lCore);

                const lRoof = makeMesh(`lantern_roof_${tag}_${zTag}`, lanternRoofGeo, matBrass);
                lRoof.position.set(lx, lBaseY + 1.04, lz);
                animGroup.add(lRoof);
            }
        }

        // Sculpted Balusters along both halves (South & North bays)
        const bayPairs = [[-2.38, -0.44], [0.44, 2.38]];
        for (const [bIdx, [z0, z1]] of bayPairs.entries()) {
            const countPerBay = Math.max(2, Math.round(L.balusterCount * 0.6));
            for (let i = 0; i < countPerBay; i++) {
                const t = (i + 0.5) / countPerBay;
                const bz = z0 + t * (z1 - z0);
                const bal = makeMesh(`bridge_baluster_${tag}_${bIdx}_${i + 1}`, balusterGeo, matTrim);
                bal.position.set(sgn * parapetX, walkY + L.parapetBaseH - 0.02, bz);
                animGroup.add(bal);
            }
        }

        // Sculpted Voussoir Arch Ring & Keystone on both outer faces
        const vCount = 9;
        for (let i = 0; i < vCount; i++) {
            const frac = (i + 0.5) / vCount;
            const ang = Math.PI * (0.94 - frac * 0.88);
            const vz = Math.cos(ang) * (L.archHalfSpan + 0.08);
            const vy = L.springY + Math.sin(ang) * (archRise + 0.08);
            const isKey = i === Math.floor(vCount * 0.5);
            const vMesh = makeMesh(
                isKey ? `bridge_keystone_${tag}` : `bridge_voussoir_${tag}_${i + 1}`,
                isKey ? keystoneGeo : voussoirGeo,
                matTrim
            );
            vMesh.position.set(sgn * (L.bodyW * 0.5 + (isKey ? 0.05 : 0.02)), vy, vz);
            vMesh.rotation.x = ang - Math.PI * 0.5;
            animGroup.add(vMesh);
        }

        // Under-Arch Marine Navigation Beacon
        const bHouse = makeMesh(`bridge_nav_housing_${tag}`, beaconHousingGeo, matBrass);
        bHouse.position.set(sgn * (L.bodyW * 0.5 - 0.24), L.archClearH + 0.01, 0);
        bHouse.rotation.x = Math.PI;
        animGroup.add(bHouse);

        const bLens = makeMesh(`bridge_nav_beacon_${tag}`, beaconLensGeo, matGlow, false);
        bLens.position.set(sgn * (L.bodyW * 0.5 - 0.24), L.archClearH - 0.05, 0);
        bLens.rotation.x = Math.PI;
        animGroup.add(bLens);
    }

    // 3. Weathered Timber River-Fender Bumpers inside the arch abutments + Asymmetric Moss Accent
    const fenderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.30, 0.18, 0.14, 0.016, 1, 2.4));
    for (const zSgn of [-1, 1]) {
        const fender = markNamedPart(makeMesh(`bridge_timber_fender_${zSgn > 0 ? 'n' : 's'}`, fenderGeo, matWood));
        fender.position.set(0, 0.22, zSgn * (L.archHalfSpan - 0.04));
        animGroup.add(fender);
    }
    const mossGeo = makeRoundedBox(0.32, 0.12, 0.48, 0.045, 2, 2.2);
    const mossAccent = makeMesh('bridge_moss_cluster', mossGeo, matMoss);
    mossAccent.position.set(L.bodyW * 0.5 + 0.18, 0.30, 2.38);
    mossAccent.rotation.set(0.06, -0.14, 0.08);
    animGroup.add(mossAccent);

    drainGeo.dispose(); corniceGeo.dispose(); parapetBaseGeo.dispose(); copingGeo.dispose();
    balusterGeo.dispose(); endPierGeo.dispose(); endPierCapGeo.dispose();
    centerPierGeo.dispose(); centerPierCapGeo.dispose(); buttressGeo.dispose();
    buttressPlinthGeo.dispose(); cutwaterGeo.dispose(); voussoirGeo.dispose();
    keystoneGeo.dispose(); tiePlateGeo.dispose(); tieBoltGeo.dispose();
    beaconHousingGeo.dispose(); beaconLensGeo.dispose(); fenderGeo.dispose(); mossGeo.dispose();
    lanternBaseGeo.dispose(); lanternPostGeo.dispose(); lanternCageGeo.dispose();
    lanternCoreGeo.dispose(); lanternRoofGeo.dispose();

    // 4. Modular Road Ports & Underpass-Safe Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_bridge_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckY + 0.15, 0],
        halfExtents: [L.bodyW * 0.5 + 0.18, 0.36, L.snap * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_abutment_south', type: 'box', parentNode: animGroup,
        center: [0, L.deckY * 0.5, -2.46],
        halfExtents: [L.bodyW * 0.5 + 0.18, L.deckY * 0.5, 0.54],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_abutment_north', type: 'box', parentNode: animGroup,
        center: [0, L.deckY * 0.5, 2.46],
        halfExtents: [L.bodyW * 0.5 + 0.18, L.deckY * 0.5, 0.54],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}