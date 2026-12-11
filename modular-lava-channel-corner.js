// Asset: modular_lava_channel_corner | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (water_floor_channel) | Rig: static_diorama | Grid: 2.000m locked

export const meta = {
    id: 'modular_lava_channel_corner',
    name: 'Modular Lava Channel Corner',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'lava_hazard_channel', 'tiling_floor'],
    sceneTags: ['dungeon', 'lava', 'channel', 'corner', 'modular', 'volcanic', 'water', 'floor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_forge', options: ['obsidian_forge', 'basalt_crypt', 'sulfur_vent'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        channelWidth: { type: 'number', group: 'proportion', default: 0.96, min: 0.80, max: 1.12, step: 0.08 },
        curbHeight: { type: 'number', group: 'proportion', default: 0.16, min: 0.10, max: 0.26, step: 0.04 },
        hasIronGrate: { type: 'boolean', group: 'structure', default: true },
        cornerFeature: { type: 'select', group: 'structure', default: 'brazier_pillar', options: ['brazier_pillar', 'warning_bollard', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Forge Corner',
            values: { colorway: 'obsidian_forge', accentColor: '', channelWidth: 0.96, curbHeight: 0.16, hasIronGrate: true, cornerFeature: 'brazier_pillar', nightMode: false }
        },
        compact_min: {
            label: 'Bare Basalt Bend',
            values: { colorway: 'basalt_crypt', accentColor: '', channelWidth: 0.80, curbHeight: 0.10, hasIronGrate: false, cornerFeature: 'none', nightMode: false }
        },
        grand_max: {
            label: 'Wide Fortified Conduit',
            values: { colorway: 'obsidian_forge', accentColor: '', channelWidth: 1.12, curbHeight: 0.26, hasIronGrate: true, cornerFeature: 'brazier_pillar', nightMode: false }
        },
        night_or_state: {
            label: 'Smoldering Night Forge',
            values: { colorway: 'obsidian_forge', accentColor: '#FF5A1F', channelWidth: 0.96, curbHeight: 0.20, hasIronGrate: true, cornerFeature: 'brazier_pillar', nightMode: true }
        },
        alt_silhouette: {
            label: 'Sulfur Hazard Bend',
            values: { colorway: 'sulfur_vent', accentColor: '#FFB81C', channelWidth: 1.04, curbHeight: 0.18, hasIronGrate: false, cornerFeature: 'warning_bollard', nightMode: false }
        }
    },
    relatedAssets: ['modular_lava_channel_straight', 'modular_lava_channel_bridge', 'modular_lava_channel_t_junction', 'volcanic_forge_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_forge', 'basalt_crypt', 'sulfur_vent'], 'obsidian_forge');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const channelWidth = clamp(options.channelWidth, 0.80, 1.12, 0.96);
    const curbHeight = clamp(options.curbHeight, 0.10, 0.26, 0.16);
    const hasIronGrate = options.hasIronGrate !== undefined ? Boolean(options.hasIronGrate) : true;
    const cornerFeature = pick(options.cornerFeature, ['brazier_pillar', 'warning_bollard', 'none'], 'brazier_pillar');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, channelWidth, curbHeight, hasIronGrate, cornerFeature, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_forge: { stone: '#4E535E', trim: '#383D47', crust: '#23262E', iron: '#343A44', brass: '#C89444', lava: '#FF6A1A', ember: '#FF9E2C' },
        basalt_crypt: { stone: '#5B626E', trim: '#414752', crust: '#292E36', iron: '#2F343D', brass: '#B68646', lava: '#FF5420', ember: '#FF8633' },
        sulfur_vent: { stone: '#645E54', trim: '#4B453C', crust: '#2D2A24', iron: '#3A3834', brass: '#D4A24C', lava: '#FFB01C', ember: '#FFE047' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_forge;
    const lavaHex = resolveHex(accentColor, pal.lava);
    const emberHex = resolveHex(accentColor, pal.ember);

    const hw = channelWidth * 0.5;
    const L = strictLayout({
        tileSize: 2.0,
        halfTile: 1.0,
        tileDepth: 0.62,
        channelW: channelWidth,
        halfChan: hw,
        channelDepth: 0.34,
        baseSlabH: 0.28,
        lavaY: -0.15,
        lavaThick: 0.04,
        curbH: curbHeight,
        curbW: 0.14,
        bankNorthD: 1.0 - hw,
        bankEastW: 1.0 - hw,
        bankEastD: 1.0 + hw,
        bankSwW: 1.0 - hw,
        bankSwD: 1.0 - hw,
        edgeInset: 0.006
    });

    const aoRange = [-L.tileDepth, L.curbH + 0.65];
    const matStone = makeMat('mat_lava_basalt', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset, aoYRange: aoRange
    });
    const matTrim = makeMat('mat_lava_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.05,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset, aoYRange: aoRange
    });
    const matCrust = makeMat('mat_lava_obsidian', 'secondary_trim', {
        color: pal.crust, roughness: 0.42, metalness: 0.12,
        microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_lava_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_lava_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });

    const lavaTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: 47,
        colorRamp: ['#4A1208', '#C82E0A', lavaHex, '#FFE484']
    });
    const matLava = makeMat('mat_lava_flow', 'emissive_core', {
        color: lavaHex, map: lavaTex, roughness: 0.16, metalness: 0.04,
        emissive: lavaHex, emissiveMap: lavaTex,
        emissiveIntensity: nightMode ? 1.42 : 0.72,
        dayEmissive: lavaHex, dayEmissiveIntensity: 0.72,
        nightEmissive: lavaHex, nightEmissiveIntensity: 1.42,
        nightUseAccent: true
    });
    registerMaterialEffect(matLava, { scrollUV: [0.11, 0.11], pulseHz: 0.45, pulseAmpRange: [0.88, 1.18] });

    const matEmber = makeMat('mat_lava_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.04,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.42,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalHazard = makeCanvasDecal('decal_lava_rune', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B2F38';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = lavaHex;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.78, h * 0.68);
        ctx.lineTo(w * 0.22, h * 0.68);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = emberHex;
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MAGMA', w * 0.5, h * 0.84, w * 0.78);
    }, {
        width: 256, height: 256, roughness: 0.46, metalness: 0.18,
        transparent: false,
        dayEmissive: lavaHex, dayEmissiveIntensity: 0.12,
        nightEmissive: lavaHex, nightEmissiveIntensity: 0.58,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_forge;
        const lv = rHex(applied.accentColor, p.lava);
        const em = rHex(applied.accentColor, p.ember);
        if (matByName.mat_lava_basalt) matByName.mat_lava_basalt.color.set(p.stone);
        if (matByName.mat_lava_trim) matByName.mat_lava_trim.color.set(p.trim);
        if (matByName.mat_lava_obsidian) matByName.mat_lava_obsidian.color.set(p.crust);
        if (matByName.mat_lava_iron) matByName.mat_lava_iron.color.set(p.iron);
        if (matByName.mat_lava_brass) matByName.mat_lava_brass.color.set(p.brass);
        if (matByName.mat_lava_flow) {
            matByName.mat_lava_flow.color.set(lv);
            setDayEmissive(matByName.mat_lava_flow, lv, 0.72);
            setNightEmissive(matByName.mat_lava_flow, lv, 1.42);
        }
        if (matByName.mat_lava_ember) {
            matByName.mat_lava_ember.color.set(em);
            setDayEmissive(matByName.mat_lava_ember, em, 0.42);
            setNightEmissive(matByName.mat_lava_ember, em, 1.55);
        }
    });

    // 1. Primary Foundation & 3 Non-Overlapping Retaining Banks (exact 2.000m x 2.000m flat outer faces)
    const baseSlab = markNamedPart(makeMesh(
        'channel_foundation_slab',
        new THREE.BoxGeometry(L.tileSize, L.baseSlabH, L.tileSize),
        matTrim
    ));
    baseSlab.position.set(0, -L.channelDepth - L.baseSlabH * 0.5, 0);
    animGroup.add(baseSlab);

    const bankNorth = markNamedPart(makeMesh(
        'bank_north_deck',
        makeRoundedBox(L.tileSize, L.channelDepth, L.bankNorthD, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] }),
        matStone
    ));
    bankNorth.position.set(0, -L.channelDepth * 0.5, -L.halfTile + L.bankNorthD * 0.5);
    animGroup.add(bankNorth);

    const bankEast = markNamedPart(makeMesh(
        'bank_east_deck',
        makeRoundedBox(L.bankEastW, L.channelDepth, L.bankEastD, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] }),
        matStone
    ));
    bankEast.position.set(L.halfTile - L.bankEastW * 0.5, -L.channelDepth * 0.5, -L.halfChan + L.bankEastD * 0.5);
    animGroup.add(bankEast);

    const bankSw = markNamedPart(makeMesh(
        'bank_sw_inner_deck',
        makeRoundedBox(L.bankSwW, L.channelDepth, L.bankSwD, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] }),
        matStone
    ));
    bankSw.position.set(-L.halfTile + L.bankSwW * 0.5, -L.channelDepth * 0.5, L.halfTile - L.bankSwD * 0.5);
    animGroup.add(bankSw);

    // 2. Sculpted 45-degree Deflector Chamfers inside the 90-degree Bend
    const outerChamferGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude([[0, 0], [0.24, 0], [0, 0.24]], L.channelDepth - 0.01, 0.010, { axis: 'y', cornerRadius: 0.012 })
    );
    const outerDeflector = markNamedPart(makeMesh('bend_outer_deflector', outerChamferGeo, matTrim));
    outerDeflector.position.set(L.halfChan, -L.channelDepth * 0.5, -L.halfChan);
    outerDeflector.rotation.y = Math.PI;
    animGroup.add(outerDeflector);
    outerChamferGeo.dispose();

    const innerChamferGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude([[0, 0], [0.16, 0], [0, 0.16]], L.channelDepth - 0.01, 0.010, { axis: 'y', cornerRadius: 0.012 })
    );
    const innerDeflector = markNamedPart(makeMesh('bend_inner_deflector', innerChamferGeo, matTrim));
    innerDeflector.position.set(-L.halfChan, -L.channelDepth * 0.5, L.halfChan);
    animGroup.add(innerDeflector);
    innerChamferGeo.dispose();

    // 3. Stepped Coping Curbs (inset >= 6mm from x=+-1, z=+-1 for zero Z-fighting)
    const curbSpanOuterX = L.halfTile + L.halfChan + L.curbW - L.edgeInset;
    const curbNorth = markNamedPart(makeMesh(
        'curb_north_rim',
        bakeConvexEdgeHighlight(makeRoundedBox(curbSpanOuterX, L.curbH, L.curbW, 0.014, 2, 2.4)),
        matTrim
    ));
    curbNorth.position.set(-L.halfTile + L.edgeInset + curbSpanOuterX * 0.5, L.curbH * 0.5 - 0.008, -L.halfChan - L.curbW * 0.5);
    animGroup.add(curbNorth);

    const curbSpanOuterZ = L.halfTile + L.halfChan - L.edgeInset;
    const curbEast = markNamedPart(makeMesh(
        'curb_east_rim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, curbSpanOuterZ, 0.014, 2, 2.4)),
        matTrim
    ));
    curbEast.position.set(L.halfChan + L.curbW * 0.5, L.curbH * 0.5 - 0.008, -L.halfChan + curbSpanOuterZ * 0.5);
    animGroup.add(curbEast);

    const curbSwXLen = Math.max(0.18, L.bankSwW - L.edgeInset);
    const curbSwX = markNamedPart(makeMesh(
        'curb_sw_west_rim',
        bakeConvexEdgeHighlight(makeRoundedBox(curbSwXLen, L.curbH, L.curbW, 0.014, 2, 2.4)),
        matTrim
    ));
    curbSwX.position.set(-L.halfTile + L.edgeInset + curbSwXLen * 0.5, L.curbH * 0.5 - 0.008, L.halfChan + L.curbW * 0.5);
    animGroup.add(curbSwX);

    const curbSwZLen = Math.max(0.18, L.bankSwD - L.curbW - L.edgeInset);
    const curbSwZ = markNamedPart(makeMesh(
        'curb_sw_south_rim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, curbSwZLen, 0.014, 2, 2.4)),
        matTrim
    ));
    curbSwZ.position.set(-L.halfChan - L.curbW * 0.5, L.curbH * 0.5 - 0.008, L.halfChan + L.curbW + curbSwZLen * 0.5);
    animGroup.add(curbSwZ);

    const capstone = markNamedPart(makeMesh(
        'curb_ne_corner_capstone',
        bakeConvexEdgeHighlight(makeRoundedBox(L.curbW + 0.04, L.curbH + 0.03, L.curbW + 0.04, 0.016, 2, 2.4)),
        matCrust
    ));
    capstone.position.set(L.halfChan + L.curbW * 0.5, (L.curbH + 0.03) * 0.5 - 0.008, -L.halfChan - L.curbW * 0.5);
    animGroup.add(capstone);

    // 4. Walkable Flagstone Paving Relief & Outer Retaining Wall Vents (4-view polish)
    const paverSpecs = [
        { name: 'paver_north_w', pos: [-0.62, 0.012, -0.78], size: [0.34, 0.028, 0.24] },
        { name: 'paver_north_c', pos: [-0.08, 0.011, -0.80], size: [0.38, 0.026, 0.22] },
        { name: 'paver_east_s', pos: [0.78, 0.012, 0.64], size: [0.24, 0.028, 0.36] },
        { name: 'paver_east_m', pos: [0.80, 0.011, 0.14], size: [0.22, 0.026, 0.32] }
    ];
    for (const pv of paverSpecs) {
        const m = makeMesh(pv.name, makeRoundedBox(pv.size[0], pv.size[1], pv.size[2], 0.008, 1, 2.5), matTrim);
        m.position.set(pv.pos[0], pv.pos[1], pv.pos[2]);
        m.rotation.y = (rand() - 0.5) * 0.06;
        animGroup.add(m);
    }

    const ventFrameGeo = makeRoundedBox(0.32, 0.16, 0.028, 0.006, 1, 2.6);
    const ventNorth = makeMesh('wall_vent_north', ventFrameGeo, matBrass);
    ventNorth.position.set(-0.22, -0.22, -L.halfTile + 0.014);
    animGroup.add(ventNorth);

    const ventEast = makeMesh('wall_vent_east', ventFrameGeo, matBrass);
    ventEast.rotation.y = Math.PI * 0.5;
    ventEast.position.set(L.halfTile - 0.014, -0.22, 0.34);
    animGroup.add(ventEast);
    ventFrameGeo.dispose();

    // Inner-corner forged iron mooring studs
    const studGeo = makeLatheProfile([[0, 0], [0.055, 0], [0.048, 0.05], [0.032, 0.09], [0.046, 0.12], [0, 0.135]], 10);
    const swX = -L.halfTile + L.bankSwW * 0.45;
    const swZ = L.halfTile - L.bankSwD * 0.45;
    const swPost = markNamedPart(makeMesh('inner_corner_bollard', studGeo, matIron));
    swPost.position.set(swX, -0.01, swZ);
    animGroup.add(swPost);
    studGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.042, 0.010, 6, 12);
    const swRing = makeMesh('inner_corner_ring', ringGeo, matBrass);
    swRing.position.set(swX + 0.036, 0.072, swZ - 0.036);
    swRing.rotation.y = Math.PI * 0.25;
    animGroup.add(swRing);
    ringGeo.dispose();

    // 5. Scrolling Lava Surface (`water_surface`), Cooled Obsidian Crusts & Magma Bubbles
    const waterSurface = markNamedPart(makeGroup('water_surface'));
    animGroup.add(waterSurface);

    const lavaArmWLen = L.halfTile + L.halfChan;
    const lavaArmW = makeMesh(
        'lava_surface_west_arm',
        new THREE.BoxGeometry(lavaArmWLen, L.lavaThick, L.channelW + 0.008),
        matLava,
        false
    );
    lavaArmW.position.set(-L.halfTile + lavaArmWLen * 0.5, L.lavaY, 0);
    waterSurface.add(lavaArmW);

    const lavaArmSLen = L.halfTile - L.halfChan;
    const lavaArmS = makeMesh(
        'lava_surface_south_arm',
        new THREE.BoxGeometry(L.channelW + 0.008, L.lavaThick, lavaArmSLen),
        matLava,
        false
    );
    lavaArmS.position.set(0, L.lavaY, L.halfChan + lavaArmSLen * 0.5);
    waterSurface.add(lavaArmS);

    const crustPositions = [
        { pos: [-0.52, L.lavaY + 0.022, -0.08], scale: [0.24, 0.034, 0.18], ry: 0.25 },
        { pos: [0.06, L.lavaY + 0.024, 0.04], scale: [0.28, 0.038, 0.22], ry: -0.58 },
        { pos: [-0.08, L.lavaY + 0.020, 0.58], scale: [0.22, 0.032, 0.26], ry: 0.42 },
        { pos: [-0.14, L.lavaY + 0.022, -0.20], scale: [0.18, 0.030, 0.14], ry: 0.95 }
    ];
    for (let i = 0; i < crustPositions.length; i++) {
        const cp = crustPositions[i];
        const crustGeo = makeFaceted(makeSmoothBlob(0.5, { wSeg: 7, hSeg: 5, amp: 0.14, freq: 2.2, scaleX: cp.scale[0] * 2, scaleY: cp.scale[1] * 2, scaleZ: cp.scale[2] * 2, seed: 11 + i * 7 }));
        const crust = makeMesh(`lava_obsidian_crust_${i + 1}`, crustGeo, matCrust);
        crust.position.set(cp.pos[0], cp.pos[1], cp.pos[2]);
        crust.rotation.y = cp.ry;
        waterSurface.add(crust);
        crustGeo.dispose();
    }

    const bubbleCoords = [
        [-0.72, 0.14, 0.044],
        [-0.24, -0.04, 0.052],
        [0.18, 0.22, 0.046],
        [0.10, 0.74, 0.040]
    ];
    for (let i = 0; i < bubbleCoords.length; i++) {
        const [bx, bz, rBubble] = bubbleCoords[i];
        const bGeo = makeSmoothBlob(rBubble, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 0.65, seed: 31 + i * 5 });
        const bubble = makeMesh(`lava_magma_bubble_${i + 1}`, bGeo, matEmber, false);
        bubble.position.set(bx, L.lavaY + 0.014, bz);
        waterSurface.add(bubble);
        bGeo.dispose();
    }

    // 6. Optional Heavy Forged-Iron Sluice Grate & Corner Bumper (`hasIronGrate`)
    if (hasIronGrate) {
        const grateY = -0.045;
        const barCount = 3;
        for (let i = 0; i < barCount; i++) {
            const frac = (i + 1) / (barCount + 1);
            const zBar = -L.halfChan + frac * L.channelW;
            const barW = makeStrutBetween(
                `sluice_bar_west_${i + 1}`,
                [-0.78, grateY, zBar],
                [-0.58, grateY, zBar],
                0.022,
                matIron,
                { embed: 0.01, radialSeg: 8, parent: animGroup }
            );
            barW.userData.isGrate = true;

            const xBar = -L.halfChan + frac * L.channelW;
            const barS = makeStrutBetween(
                `sluice_bar_south_${i + 1}`,
                [xBar, grateY, 0.58],
                [xBar, grateY, 0.78],
                0.022,
                matIron,
                { embed: 0.01, radialSeg: 8, parent: animGroup }
            );
            barS.userData.isGrate = true;
        }

        const headerWest = markNamedPart(makeMesh(
            'sluice_header_west',
            bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.065, L.channelW + 0.16, 0.010, 1, 2.5)),
            matIron
        ));
        headerWest.position.set(-0.68, grateY, 0);
        animGroup.add(headerWest);

        const headerSouth = markNamedPart(makeMesh(
            'sluice_header_south',
            bakeConvexEdgeHighlight(makeRoundedBox(L.channelW + 0.16, 0.065, 0.08, 0.010, 1, 2.5)),
            matIron
        ));
        headerSouth.position.set(0, grateY, 0.68);
        animGroup.add(headerSouth);

        const bracketGeo = makeRoundedBox(0.10, 0.09, 0.09, 0.010, 1, 2.6);
        const bracketCoords = [
            [-0.68, 0.02, -L.halfChan - 0.06],
            [-0.68, 0.02, L.halfChan + 0.06],
            [-L.halfChan - 0.06, 0.02, 0.68],
            [L.halfChan + 0.06, 0.02, 0.68]
        ];
        for (let i = 0; i < bracketCoords.length; i++) {
            const br = makeMesh(`sluice_anchor_${i + 1}`, bracketGeo, matBrass);
            br.position.set(bracketCoords[i][0], bracketCoords[i][1], bracketCoords[i][2]);
            animGroup.add(br);
        }
        bracketGeo.dispose();

        const bumper = markNamedPart(makeMesh(
            'bend_iron_bumper',
            bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.08, 0.055, 0.010, 1, 2.6)),
            matIron
        ));
        bumper.position.set(L.halfChan - 0.09, -0.05, -L.halfChan + 0.09);
        bumper.rotation.y = -Math.PI * 0.25;
        animGroup.add(bumper);
    }

    // 7. Optional NE Corner Hero Feature (`brazier_pillar` | `warning_bollard` | `none`)
    const neX = L.halfChan + L.curbW + (L.halfTile - L.halfChan - L.curbW) * 0.52;
    const neZ = -neX;
    if (cornerFeature === 'brazier_pillar') {
        const plinthW = Math.min(0.32, (L.halfTile - L.halfChan - L.curbW) * 0.88);
        const plinth = markNamedPart(makeMesh(
            'brazier_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(plinthW, 0.14, plinthW, 0.014, 2, 2.4)),
            matTrim
        ));
        plinth.position.set(neX, 0.062, neZ);
        animGroup.add(plinth);

        const rPillar = plinthW * 0.36;
        const shaftGeo = makeLatheProfile([
            [0, 0], [rPillar * 1.15, 0], [rPillar * 0.92, 0.06],
            [rPillar * 0.84, 0.34], [rPillar * 1.18, 0.42], [rPillar * 1.18, 0.48], [0, 0.48]
        ], 8);
        const shaft = markNamedPart(makeMesh('brazier_pillar_shaft', shaftGeo, matStone));
        shaft.position.set(neX, 0.124, neZ);
        animGroup.add(shaft);
        shaftGeo.dispose();

        const bowlGeo = makeLatheProfile([
            [0, 0], [rPillar * 0.72, 0], [rPillar * 1.38, 0.09],
            [rPillar * 1.48, 0.16], [rPillar * 1.24, 0.16], [rPillar * 0.95, 0.06], [0, 0.06]
        ], 10);
        const bowl = markNamedPart(makeMesh('brazier_iron_bowl', bowlGeo, matIron));
        bowl.position.set(neX, 0.596, neZ);
        animGroup.add(bowl);
        bowlGeo.dispose();

        const coalGeo = makeFaceted(makeSmoothBlob(rPillar * 0.96, { wSeg: 7, hSeg: 5, amp: 0.18, scaleY: 0.55, seed: 73 }));
        const coals = markNamedPart(makeMesh('brazier_ember_core', coalGeo, matEmber, false));
        coals.position.set(neX, 0.715, neZ);
        animGroup.add(coals);
        coalGeo.dispose();

        for (let k = 0; k < 3; k++) {
            const ang = (k * Math.PI * 2) / 3 + Math.PI * 0.25;
            makeStrutBetween(
                `brazier_strut_${k + 1}`,
                [neX + Math.cos(ang) * rPillar * 0.92, 0.56, neZ + Math.sin(ang) * rPillar * 0.92],
                [neX + Math.cos(ang) * rPillar * 1.32, 0.72, neZ + Math.sin(ang) * rPillar * 1.32],
                0.016,
                matBrass,
                { embed: 0.01, radialSeg: 6, parent: animGroup }
            );
        }

        const plaqueHost = makeMesh(
            'brazier_plaque_plate',
            makeRoundedBox(0.14, 0.14, 0.022, 0.005, 1, 2.5),
            matIron
        );
        plaqueHost.position.set(neX - 0.055, 0.34, neZ + 0.055);
        plaqueHost.rotation.y = -Math.PI * 0.25;
        animGroup.add(plaqueHost);
        mountSurfaceDecal('brazier_rune_decal', plaqueHost, decalHazard, [0.115, 0.115], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    } else if (cornerFeature === 'warning_bollard') {
        const basePlate = markNamedPart(makeMesh(
            'bollard_base_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.045, 0.24, 0.010, 1, 2.5)),
            matIron
        ));
        basePlate.position.set(neX, 0.015, neZ);
        animGroup.add(basePlate);

        const rBollard = 0.068;
        const postGeo = makeLatheProfile([
            [0, 0], [rBollard * 1.2, 0], [rBollard, 0.08],
            [rBollard * 0.92, 0.42], [rBollard * 1.15, 0.48], [rBollard * 0.72, 0.56], [0, 0.57]
        ], 10);
        const post = markNamedPart(makeMesh('warning_bollard_post', postGeo, matIron));
        post.position.set(neX, 0.032, neZ);
        animGroup.add(post);
        postGeo.dispose();

        const collar = makeMesh('bollard_brass_collar', new THREE.TorusGeometry(rBollard * 1.02, 0.014, 6, 12), matBrass);
        collar.rotation.x = Math.PI * 0.5;
        collar.position.set(neX, 0.40, neZ);
        animGroup.add(collar);

        const signBoard = markNamedPart(makeMesh(
            'hazard_sign_board',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.22, 0.032, 0.008, 1, 2.5)),
            matIron
        ));
        signBoard.position.set(neX - 0.04, 0.34, neZ + 0.04);
        signBoard.rotation.y = -Math.PI * 0.25;
        animGroup.add(signBoard);
        mountSurfaceDecal('hazard_sign_decal', signBoard, decalHazard, [0.19, 0.18], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const beacon = makeMesh('bollard_ember_beacon', makeFaceted(new THREE.OctahedronGeometry(0.046, 0)), matEmber, false);
        beacon.position.set(neX, 0.615, neZ);
        animGroup.add(beacon);
    }

    // 8. Standard Modular Snap & Flow Sockets + Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('entry_port', animGroup, [-1.0, L.lavaY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('exit_port', animGroup, [0, L.lavaY, 1.0], [0, 0, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_channel_bed',
        type: 'box',
        parentNode: animGroup,
        center: [0, -L.channelDepth - L.baseSlabH * 0.5, 0],
        halfExtents: [L.halfTile, L.baseSlabH * 0.5, L.halfTile],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_bank_north',
        type: 'box',
        parentNode: animGroup,
        center: [0, -L.channelDepth * 0.5 + L.curbH * 0.25, -L.halfTile + L.bankNorthD * 0.5],
        halfExtents: [L.halfTile, (L.channelDepth + L.curbH * 0.5) * 0.5, L.bankNorthD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_bank_east',
        type: 'box',
        parentNode: animGroup,
        center: [L.halfTile - L.bankEastW * 0.5, -L.channelDepth * 0.5 + L.curbH * 0.25, -L.halfChan + L.bankEastD * 0.5],
        halfExtents: [L.bankEastW * 0.5, (L.channelDepth + L.curbH * 0.5) * 0.5, L.bankEastD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_bank_sw',
        type: 'box',
        parentNode: animGroup,
        center: [-L.halfTile + L.bankSwW * 0.5, -L.channelDepth * 0.5 + L.curbH * 0.25, L.halfTile - L.bankSwD * 0.5],
        halfExtents: [L.bankSwW * 0.5, (L.channelDepth + L.curbH * 0.5) * 0.5, L.bankSwD * 0.5],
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