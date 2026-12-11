// Asset: wooden_deck_plank_tile | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'wooden_deck_plank_tile',
    name: 'Wooden Deck Plank Tile',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_floor', 'tiling_deck'],
    sceneTags: ['wood', 'deck', 'plank', 'floor', 'tile', 'modular', 'boardwalk', 'pier'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_warm', options: ['cedar_warm', 'weathered_driftwood', 'mahogany_pier'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckThickness: { type: 'number', group: 'proportion', default: 0.20, min: 0.14, max: 0.28, step: 0.02 },
        plankCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 10, step: 2 },
        hasCornerBrackets: { type: 'boolean', group: 'structure', default: true },
        hasEdgeLights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Warm Cedar Deck',
            values: { colorway: 'cedar_warm', accentColor: '', deckThickness: 0.20, plankCount: 8, hasCornerBrackets: true, hasEdgeLights: true, nightMode: false }
        },
        compact_min: {
            label: 'Slim Bare Planks',
            values: { colorway: 'cedar_warm', accentColor: '', deckThickness: 0.14, plankCount: 6, hasCornerBrackets: false, hasEdgeLights: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Mahogany Pier',
            values: { colorway: 'mahogany_pier', accentColor: '', deckThickness: 0.28, plankCount: 10, hasCornerBrackets: true, hasEdgeLights: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Evening Boardwalk',
            values: { colorway: 'cedar_warm', accentColor: '#FF9E2C', deckThickness: 0.22, plankCount: 8, hasCornerBrackets: true, hasEdgeLights: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Rustic Driftwood Dock',
            values: { colorway: 'weathered_driftwood', accentColor: '#7BD8F8', deckThickness: 0.24, plankCount: 6, hasCornerBrackets: true, hasEdgeLights: false, nightMode: false }
        }
    },
    relatedAssets: ['wooden_deck_stair_2m', 'wooden_deck_railing_2m', 'wooden_pier_corner_post', 'lantern_deck_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_warm', 'weathered_driftwood', 'mahogany_pier'], 'cedar_warm');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckThickness = clamp(options.deckThickness, 0.14, 0.28, 0.20);
    const plankCount = clampInt(options.plankCount, 6, 10, 8);
    const hasCornerBrackets = options.hasCornerBrackets !== undefined ? Boolean(options.hasCornerBrackets) : true;
    const hasEdgeLights = options.hasEdgeLights !== undefined ? Boolean(options.hasEdgeLights) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckThickness, plankCount, hasCornerBrackets, hasEdgeLights, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cedar_warm: { plankA: '#9C6B3F', plankB: '#875932', joist: '#5C3A1E', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
        weathered_driftwood: { plankA: '#8E8477', plankB: '#7A7165', joist: '#544E46', iron: '#343A42', brass: '#B69963', glow: '#7BD8F8' },
        mahogany_pier: { plankA: '#78422B', plankB: '#63331F', joist: '#422215', iron: '#2F353E', brass: '#D8A852', glow: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_warm;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plankH = 0.042;
    const rimThick = 0.072;
    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        deckH: deckThickness,
        plankH,
        plankGap: 0.012,
        buttGap: 0.008,
        plankCount,
        rimThick,
        joistH: Math.max(0.09, deckThickness - plankH + 0.010),
        joistThick: 0.056,
        rBolt: 0.011,
        rBracketBolt: 0.009,
        bracketSpan: 0.22,
        bracketThick: 0.012,
        lightW: 0.16,
        lightH: 0.030,
        lightD: 0.068,
        hasCornerBrackets,
        hasEdgeLights
    });

    const aoRange = [-L.deckH, 0.02];
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const matPlankA = makeMat('mat_deck_plank_primary', 'wood_natural', {
        color: pal.plankA, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: aoRange
    });
    const matPlankB = makeMat('mat_deck_plank_alt', 'wood_natural', {
        color: pal.plankB, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: aoRange
    });
    const matJoist = makeMat('mat_deck_joist', 'wood_natural', {
        color: pal.joist, roughness: 0.85, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: aoRange
    });
    const matIron = makeMat('mat_deck_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', aoYRange: aoRange
    });
    const matBrass = makeMat('mat_deck_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_deck_light_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_deck_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#C99844';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#5A3B14';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        for (const [rx, ry] of [[28, 28], [w - 28, 28], [28, h - 28], [w - 28, h - 28]]) {
            ctx.beginPath();
            ctx.arc(rx, ry, 6, 0, Math.PI * 2);
            ctx.fillStyle = '#4A3010';
            ctx.fill();
        }
        ctx.fillStyle = '#382208';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DECK-2M', w * 0.5, h * 0.42, w - 72);
        ctx.font = 'bold 20px monospace';
        ctx.fillText('GRADE A · OAK', w * 0.5, h * 0.70, w - 72);
    }, { width: 256, height: 128, roughness: 0.28, metalness: 0.54, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_warm;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_deck_plank_primary) matByName.mat_deck_plank_primary.color.set(p.plankA);
        if (matByName.mat_deck_plank_alt) matByName.mat_deck_plank_alt.color.set(p.plankB);
        if (matByName.mat_deck_joist) matByName.mat_deck_joist.color.set(p.joist);
        if (matByName.mat_deck_iron) matByName.mat_deck_iron.color.set(p.iron);
        if (matByName.mat_deck_brass) matByName.mat_deck_brass.color.set(p.brass);
        if (matByName.mat_deck_light_glow) {
            matByName.mat_deck_light_glow.color.set(g);
            setDayEmissive(matByName.mat_deck_light_glow, g, 0.15);
            setNightEmissive(matByName.mat_deck_light_glow, g, 1.65);
        }
    });

    // 1. Structural Perimeter Rim Joists & Interior Floor Joists (y in [-L.deckH, -L.plankH + 0.010])
    const fasciaY = -L.deckH + L.joistH * 0.5;
    const fasciaGeo = makeRoundedBox(L.tileW, L.joistH, L.rimThick, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x', 'z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const fascia = markNamedPart(makeMesh(`deck_fascia_${tag}`, fasciaGeo, matJoist));
        fascia.position.set(0, fasciaY, sgn * (L.tileD * 0.5 - L.rimThick * 0.5));
        animGroup.add(fascia);
    }
    fasciaGeo.dispose();

    const sideRimLen = L.tileD - L.rimThick * 2;
    const sideRimGeo = makeRoundedBox(L.rimThick, L.joistH, sideRimLen, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x', 'z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideRim = markNamedPart(makeMesh(`deck_rim_${tag}`, sideRimGeo, matJoist));
        sideRim.position.set(sgn * (L.tileW * 0.5 - L.rimThick * 0.5), fasciaY, 0);
        animGroup.add(sideRim);
    }
    sideRimGeo.dispose();

    const innerJoistH = Math.max(0.075, L.joistH - 0.012);
    const innerJoistY = -L.plankH + 0.010 - innerJoistH * 0.5;
    const innerJoistXs = [-0.50, 0.0, 0.50];
    const innerJoistGeo = makeRoundedBox(L.joistThick, innerJoistH, sideRimLen, 0.007, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] });
    for (let j = 0; j < innerJoistXs.length; j++) {
        const joist = markNamedPart(makeMesh(`deck_joist_${j + 1}`, innerJoistGeo, matJoist));
        joist.position.set(innerJoistXs[j], innerJoistY, 0);
        animGroup.add(joist);
    }
    innerJoistGeo.dispose();

    const blockSpans = [
        [-L.tileW * 0.5 + L.rimThick, -0.50 - L.joistThick * 0.5],
        [-0.50 + L.joistThick * 0.5, -L.joistThick * 0.5],
        [L.joistThick * 0.5, 0.50 - L.joistThick * 0.5],
        [0.50 + L.joistThick * 0.5, L.tileW * 0.5 - L.rimThick]
    ];
    for (let b = 0; b < blockSpans.length; b++) {
        const bw = blockSpans[b][1] - blockSpans[b][0];
        const bx = (blockSpans[b][0] + blockSpans[b][1]) * 0.5;
        const bz = (b % 2 === 0 ? -0.18 : 0.18);
        const blockGeo = makeRoundedBox(bw, innerJoistH * 0.82, L.joistThick * 0.86, 0.006, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
        const blockMesh = makeMesh(`deck_cross_block_${b + 1}`, blockGeo, matJoist);
        blockMesh.position.set(bx, innerJoistY + 0.004, bz);
        animGroup.add(blockMesh);
        blockGeo.dispose();
    }

    // 2. Top Wooden Deck Planks (Staggered Butt-Joints, Top Surface at y = 0.0)
    const rowPitch = L.tileD / L.plankCount;
    const plankZ = rowPitch - L.plankGap;
    const boltGeo = new THREE.CylinderGeometry(L.rBolt * 0.88, L.rBolt, 0.008, 6);
    const splitAnchors = [-0.50, 0.0, 0.50];
    let plaqueHost = null;
    const plaqueRowIdx = Math.max(1, L.plankCount - 2);

    for (let i = 0; i < L.plankCount; i++) {
        const zCenter = -L.tileD * 0.5 + (i + 0.5) * rowPitch;
        const splitX = splitAnchors[(i + 1) % splitAnchors.length];
        const leftLen = (splitX - L.buttGap * 0.5) - (-L.tileW * 0.5);
        const rightLen = (L.tileW * 0.5) - (splitX + L.buttGap * 0.5);
        const leftCenterX = -L.tileW * 0.5 + leftLen * 0.5;
        const rightCenterX = L.tileW * 0.5 - rightLen * 0.5;

        const yJitterL = -rand() * 0.0018;
        const yJitterR = -rand() * 0.0018;
        const matL = (i % 2 === 0) ? matPlankA : matPlankB;
        const matR = (i % 2 === 0) ? matPlankB : matPlankA;

        const geoL = makeRoundedBox(leftLen, L.plankH, plankZ, 0.007, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] });
        const plankL = markNamedPart(makeMesh(`deck_plank_${i + 1}_a`, geoL, matL));
        plankL.position.set(leftCenterX, -L.plankH * 0.5 + yJitterL, zCenter);
        animGroup.add(plankL);
        geoL.dispose();

        const geoR = makeRoundedBox(rightLen, L.plankH, plankZ, 0.007, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] });
        const plankR = markNamedPart(makeMesh(`deck_plank_${i + 1}_b`, geoR, matR));
        plankR.position.set(rightCenterX, -L.plankH * 0.5 + yJitterR, zCenter);
        animGroup.add(plankR);
        geoR.dispose();

        if (i === plaqueRowIdx) {
            plaqueHost = leftLen >= rightLen ? plankL : plankR;
        }

        // Forged carriage bolts seating plank ends into joists
        const boltXs = [splitX - 0.055, splitX + 0.055];
        for (let bi = 0; bi < boltXs.length; bi++) {
            const bx = boltXs[bi];
            const bY = (bi === 0 ? yJitterL : yJitterR) - 0.0015;
            const bolt = makeMesh(`deck_bolt_${i + 1}_${bi + 1}`, boltGeo, matIron);
            bolt.position.set(bx, bY, zCenter);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // Brass maker's grade plaque inlaid cleanly onto an unobstructed outer-front plank top
    if (plaqueHost) {
        mountSurfaceDecal('deck_maker_plaque', plaqueHost, matPlaque, [0.16, 0.08], {
            face: '+y',
            shape: 'rect',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    // 3. Forged Iron Corner Gusset Brackets & Joist Hangers (Structure Toggle)
    if (L.hasCornerBrackets) {
        const bs = L.bracketSpan;
        const armW = 0.048;
        const lShapePts = [
            [0, 0], [bs, 0], [bs, armW], [armW, armW], [armW, bs], [0, bs]
        ];
        const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lShapePts, L.bracketThick, 0.003, { axis: 'y', cornerRadius: 0.005 }));
        const cornerBoltGeo = new THREE.CylinderGeometry(L.rBracketBolt * 0.85, L.rBracketBolt, 0.010, 6);
        const hangerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.joistThick + 0.020, innerJoistH * 0.72, 0.044, 0.005, 1, 2.5));

        const cornerConfigs = [
            { tag: 'fl', x: -0.994, z: 0.994, rotY: Math.PI * 0.5 },
            { tag: 'fr', x: 0.994, z: 0.994, rotY: Math.PI },
            { tag: 'bl', x: -0.994, z: -0.994, rotY: 0 },
            { tag: 'br', x: 0.994, z: -0.994, rotY: -Math.PI * 0.5 }
        ];
        for (const c of cornerConfigs) {
            const gusset = markNamedPart(makeMesh(`deck_corner_bracket_${c.tag}`, gussetGeo, matIron));
            gusset.position.set(c.x, 0.001, c.z);
            gusset.rotation.y = c.rotY;
            animGroup.add(gusset);

            const sx = c.x > 0 ? -1 : 1;
            const sz = c.z > 0 ? -1 : 1;
            const cBolt = makeMesh(`deck_corner_rivet_${c.tag}`, cornerBoltGeo, matBrass);
            cBolt.position.set(c.x + sx * 0.026, 0.007, c.z + sz * 0.026);
            animGroup.add(cBolt);
        }

        // Under-deck iron joist hangers on front/back rim joints
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            for (let j = 0; j < innerJoistXs.length; j++) {
                const hanger = makeMesh(`deck_joist_hanger_${zTag}_${j + 1}`, hangerGeo, matIron);
                hanger.position.set(innerJoistXs[j], innerJoistY - 0.006, zSgn * (L.tileD * 0.5 - L.rimThick - 0.018));
                animGroup.add(hanger);
            }
        }
        gussetGeo.dispose();
        cornerBoltGeo.dispose();
        hangerGeo.dispose();
    }

    // 4. Flush Recessed Brass Deck Courtesy Lights (Structure Toggle + Localized Night Accent)
    if (L.hasEdgeLights) {
        const housingGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.lightW, L.lightH, L.lightD, 0.016, 0.014, 0.004, { upAxis: '+y' }));
        const lensGeo = makeRoundedBox(L.lightW - 0.036, 0.008, L.lightD - 0.034, 0.003, 1, 2.4);
        const lightZ = L.tileD * 0.5 - rowPitch * 0.5;
        const lightCoords = [
            { tag: 'fl', x: -0.54, z: lightZ },
            { tag: 'fr', x: 0.54, z: lightZ },
            { tag: 'bl', x: -0.54, z: -lightZ },
            { tag: 'br', x: 0.54, z: -lightZ }
        ];
        for (const lc of lightCoords) {
            const housing = markNamedPart(makeMesh(`deck_edge_light_bezel_${lc.tag}`, housingGeo, matBrass));
            housing.position.set(lc.x, -L.lightH * 0.5 + 0.005, lc.z);
            animGroup.add(housing);

            const lens = makeMesh(`deck_edge_light_lens_${lc.tag}`, lensGeo, matGlow, false);
            lens.position.set(lc.x, -0.005, lc.z);
            animGroup.add(lens);
        }
        housingGeo.dispose();
        lensGeo.dispose();
    }

    // 5. Modular 2m Snap Sockets & Floor Center Prop Socket + Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_deck_tile', type: 'box', parentNode: animGroup, layer: 'architecture' });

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