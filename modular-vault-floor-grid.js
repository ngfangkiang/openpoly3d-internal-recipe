// Asset: modular_vault_floor_grid | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m x 2.000m top-center modular vault floor grate with recessed sub-floor conduits & status strips.
export const meta = {
    id: 'modular_vault_floor_grid',
    name: 'Modular Vault Floor Grid',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_floor', 'tiling_floor'],
    sceneTags: ['vault', 'floor', 'grid', 'modular', 'grate', 'industrial', 'sci-fi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vault_steel', options: ['vault_steel', 'bunker_olive', 'brass_archive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        gridDivisions: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasSubfloorConduits: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Vault Steel Grid',
            values: { colorway: 'vault_steel', accentColor: '', slabDepth: 0.24, gridDivisions: 4, hasSubfloorConduits: true, nightMode: false }
        },
        compact_min: {
            label: 'Slim Bare Grate',
            values: { colorway: 'vault_steel', accentColor: '', slabDepth: 0.18, gridDivisions: 2, hasSubfloorConduits: false, nightMode: false }
        },
        grand_max: {
            label: 'Deep Bunker Mesh',
            values: { colorway: 'bunker_olive', accentColor: '', slabDepth: 0.32, gridDivisions: 6, hasSubfloorConduits: true, nightMode: false }
        },
        night_or_state: {
            label: 'Vault Night Strips',
            values: { colorway: 'vault_steel', accentColor: '#00E5FF', slabDepth: 0.26, gridDivisions: 4, hasSubfloorConduits: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Brass Archive Floor',
            values: { colorway: 'brass_archive', accentColor: '#FF9E2C', slabDepth: 0.22, gridDivisions: 5, hasSubfloorConduits: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_vault_bulkhead_wall', 'modular_vault_blast_door', 'modular_vault_ceiling_truss', 'modular_vault_corner_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vault_steel', 'bunker_olive', 'brass_archive'], 'vault_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabDepth = clamp(options.slabDepth, 0.18, 0.32, 0.24);
    const gridDivisions = clampInt(options.gridDivisions, 2, 6, 4);
    const hasSubfloorConduits = options.hasSubfloorConduits !== undefined ? Boolean(options.hasSubfloorConduits) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabDepth, gridDivisions, hasSubfloorConduits, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        vault_steel: { concrete: '#5E6672', plate: '#47505C', grate: '#2E343D', brass: '#C99A49', pipe: '#4C5B6B', glow: '#00E5FF', stripe: '#E8A838' },
        bunker_olive: { concrete: '#5A6158', plate: '#4A5444', grate: '#2C312B', brass: '#B6934C', pipe: '#594D3E', glow: '#3FB950', stripe: '#D99B26' },
        brass_archive: { concrete: '#6A6258', plate: '#4B453F', grate: '#332E2A', brass: '#D4A24C', pipe: '#7A5438', glow: '#FF9E2C', stripe: '#D4A24C' }
    };
    const pal = PALETTES[colorway] || PALETTES.vault_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const panTopY = -0.012;
    const panBotY = -slabDepth + 0.012;
    const panH = panTopY - panBotY;
    const recessDepth = Math.max(0.085, slabDepth - 0.068);
    const basinFloorY = panTopY - recessDepth;

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabDepth,
        gridDivisions,
        hasSubfloorConduits,
        panTopY,
        panBotY,
        panH,
        frameBorder: 0.22,
        recessDepth,
        basinFloorY,
        innerHalf: 0.78,
        cornerSize: 0.294,
        cornerOffset: 0.847,
        railLen: 1.384,
        railW: 0.214,
        railOffset: 0.887,
        rBolt: 0.044,
        rHub: 0.21,
        rPipe: 0.024,
        pipeOffsetX: 0.34,
        ribH: 0.016
    });

    const matConcrete = makeMat('mat_vault_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [-L.slabDepth, 0]
    });
    const matPlate = makeMat('mat_vault_plate', 'primary_surface', {
        color: pal.plate,
        roughness: 0.46,
        metalness: 0.42,
        hdrMetalness: 0.72,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [-L.slabDepth, 0]
    });
    const matGrate = makeMat('mat_vault_grate', 'metal_hardware', {
        color: pal.grate,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'metal',
        aoYRange: [-L.slabDepth, 0]
    });
    const matBrass = makeMat('mat_vault_brass', 'secondary_trim', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90,
        microTexture: true,
        microKind: 'metal'
    });
    const matPipe = makeMat('mat_vault_pipe', 'metal_hardware', {
        color: pal.pipe,
        roughness: 0.36,
        metalness: 0.52,
        hdrMetalness: 0.82,
        microTexture: true,
        microKind: 'metal'
    });
    const matGlow = makeMat('mat_vault_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matHubDecal = makeCanvasDecal('decal_vault_hub_mat', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#2B313A';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#9BA6B4';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.31, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E6ECF2';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('V-04', cx, cy - 14, w * 0.56);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('SECTOR GRID', cx, cy + 32, w * 0.58);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });

    const matStripeDecal = makeCanvasDecal('decal_vault_stripe_mat', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#242930';
        ctx.fillRect(8, 12, w - 16, h - 24);
        ctx.fillStyle = pal.stripe;
        for (let i = -2; i < 12; i++) {
            const x0 = i * 48;
            ctx.beginPath();
            ctx.moveTo(x0, h - 16);
            ctx.lineTo(x0 + 22, h - 16);
            ctx.lineTo(x0 + 44, 16);
            ctx.lineTo(x0 + 22, 16);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#242930';
        ctx.fillRect(w * 0.32, 16, w * 0.36, h - 32);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('2M DECK', w * 0.5, h * 0.5, w * 0.32);
    }, { width: 512, height: 128, roughness: 0.52, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vault_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vault_concrete) matByName.mat_vault_concrete.color.set(p.concrete);
        if (matByName.mat_vault_plate) matByName.mat_vault_plate.color.set(p.plate);
        if (matByName.mat_vault_grate) matByName.mat_vault_grate.color.set(p.grate);
        if (matByName.mat_vault_brass) matByName.mat_vault_brass.color.set(p.brass);
        if (matByName.mat_vault_pipe) matByName.mat_vault_pipe.color.set(p.pipe);
        if (matByName.mat_vault_glow) {
            matByName.mat_vault_glow.color.set(g);
            setDayEmissive(matByName.mat_vault_glow, g, 0.25);
            setNightEmissive(matByName.mat_vault_glow, g, 1.55);
        }
    });

    const smooth = roleProfile.smoothness || 2.35;

    const panGeo = makeRecessedPanel(L.tileW, L.panH, L.tileD, L.frameBorder, L.recessDepth, 0.0, { upAxis: '+y' });
    const panMesh = markNamedPart(makeMesh('vault_floor_pan', panGeo, matConcrete));
    panMesh.position.set(0, L.panBotY + L.panH * 0.5, 0);
    animGroup.add(panMesh);
    panGeo.dispose();

    const basinGeo = makeRoundedBox(1.52, 0.014, 1.52, 0.004, { segments: 1, smoothness: smooth });
    const basinMesh = markNamedPart(makeMesh('subfloor_basin_plate', basinGeo, matGrate));
    basinMesh.position.set(0, L.basinFloorY + 0.004, 0);
    animGroup.add(basinMesh);
    basinGeo.dispose();

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerSize, 0.014, L.cornerSize, 0.005, { segments: 2, smoothness: smooth }));
    const boltGeo = makeLatheProfile([
        [0, 0.0], [L.rBolt, 0.0], [L.rBolt, 0.002], [L.rBolt * 0.82, 0.005], [0, 0.005]
    ], 8);
    const corners = [
        ['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]
    ];
    for (const [tag, sx, sz] of corners) {
        const plate = markNamedPart(makeMesh(`corner_plate_${tag}`, cornerGeo, matPlate));
        plate.position.set(sx * L.cornerOffset, -0.009, sz * L.cornerOffset);
        animGroup.add(plate);

        const bolt = makeMesh(`corner_bolt_${tag}`, boltGeo, matBrass);
        bolt.position.set(sx * L.cornerOffset, -0.005, sz * L.cornerOffset);
        animGroup.add(bolt);
    }
    cornerGeo.dispose();
    boltGeo.dispose();

    const railNSGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railLen, 0.016, L.railW, 0.005, { segments: 2, smoothness: smooth }));
    const railN = markNamedPart(makeMesh('deck_rail_n', railNSGeo, matPlate));
    railN.position.set(0, -0.008, L.railOffset);
    const railS = markNamedPart(makeMesh('deck_rail_s', railNSGeo, matPlate));
    railS.position.set(0, -0.008, -L.railOffset);
    animGroup.add(railN, railS);
    railNSGeo.dispose();

    const railEWGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, 0.016, L.railLen, 0.005, { segments: 2, smoothness: smooth }));
    const railE = markNamedPart(makeMesh('deck_rail_e', railEWGeo, matPlate));
    railE.position.set(L.railOffset, -0.008, 0);
    const railW = markNamedPart(makeMesh('deck_rail_w', railEWGeo, matPlate));
    railW.position.set(-L.railOffset, -0.008, 0);
    animGroup.add(railE, railW);
    railEWGeo.dispose();

    const ledgeNSGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.552, 0.026, 0.044, 0.004, { segments: 1, smoothness: smooth }));
    for (const [tag, sz] of [['n', 1], ['s', -1]]) {
        const ledge = makeMesh(`grate_ledge_${tag}`, ledgeNSGeo, matGrate);
        ledge.position.set(0, -0.028, sz * 0.768);
        animGroup.add(ledge);
    }
    ledgeNSGeo.dispose();

    const ledgeEWGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.026, 1.464, 0.004, { segments: 1, smoothness: smooth }));
    for (const [tag, sx] of [['e', 1], ['w', -1]]) {
        const ledge = makeMesh(`grate_ledge_${tag}`, ledgeEWGeo, matGrate);
        ledge.position.set(sx * 0.768, -0.028, 0);
        animGroup.add(ledge);
    }
    ledgeEWGeo.dispose();

    const ledNSGeo = makeRoundedBox(0.68, 0.010, 0.014, 0.003, { segments: 1, smoothness: 2.2 });
    for (const [tag, sz] of [['n', 1], ['s', -1]]) {
        const led = makeMesh(`edge_led_${tag}`, ledNSGeo, matGlow, false);
        led.position.set(0, -0.022, sz * 0.742);
        animGroup.add(led);
    }
    ledNSGeo.dispose();

    const ledEWGeo = makeRoundedBox(0.014, 0.010, 0.68, 0.003, { segments: 1, smoothness: 2.2 });
    for (const [tag, sx] of [['e', 1], ['w', -1]]) {
        const led = makeMesh(`edge_led_${tag}`, ledEWGeo, matGlow, false);
        led.position.set(sx * 0.742, -0.022, 0);
        animGroup.add(led);
    }
    ledEWGeo.dispose();

    const barXGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.54, 0.022, 0.036, 0.004, { segments: 1, smoothness: smooth }));
    const barZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.024, 1.54, 0.004, { segments: 1, smoothness: smooth }));
    const barSpan = 1.32;
    const barStep = barSpan / (L.gridDivisions + 1);
    for (let i = 1; i <= L.gridDivisions; i++) {
        const offset = -barSpan * 0.5 + i * barStep;
        const barX = makeMesh(`grate_bar_x_${i}`, barXGeo, matGrate);
        barX.position.set(0, -0.015, offset);
        animGroup.add(barX);

        const barZ = makeMesh(`grate_bar_z_${i}`, barZGeo, matGrate);
        barZ.position.set(offset, -0.024, 0);
        animGroup.add(barZ);
    }
    barXGeo.dispose();
    barZGeo.dispose();

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rHub, Math.sin(a) * L.rHub]);
    }
    const hubGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.028, 0.005, { axis: 'y', cornerRadius: 0.016, bevelSegments: 2 }));
    const hubMesh = markNamedPart(makeMesh('vault_center_hub', hubGeo, matPlate));
    hubMesh.position.set(0, -0.016, 0);
    animGroup.add(hubMesh);
    hubGeo.dispose();

    const ringGeo = makeLatheProfile([
        [0.148, 0.0], [0.178, 0.0], [0.178, 0.004], [0.170, 0.006], [0.154, 0.006], [0.148, 0.004], [0.148, 0.0]
    ], 24);
    const ringMesh = markNamedPart(makeMesh('vault_center_ring', ringGeo, matBrass));
    ringMesh.position.set(0, -0.007, 0);
    animGroup.add(ringMesh);
    ringGeo.dispose();

    if (L.hasSubfloorConduits) {
        const pipeY = L.basinFloorY + 0.011 + L.rPipe * 0.85;
        for (const [tag, sx] of [['l', 1], ['r', -1]]) {
            const pGeo = makeTaperedTube([[sx * L.pipeOffsetX, pipeY, -0.77], [sx * L.pipeOffsetX, pipeY, 0.77]], L.rPipe, 8, 12, { capEnds: true });
            const pMesh = markNamedPart(makeMesh(`subfloor_pipe_${tag}`, pGeo, matPipe));
            animGroup.add(pMesh);
            pGeo.dispose();
        }
        const manifoldGeo = makeTaperedTube([[-L.pipeOffsetX, pipeY, 0], [L.pipeOffsetX, pipeY, 0]], L.rPipe * 0.78, 6, 10, { capEnds: true });
        const manifoldMesh = markNamedPart(makeMesh('subfloor_manifold', manifoldGeo, matPipe));
        animGroup.add(manifoldMesh);
        manifoldGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.86, 0.022, 0.068, 0.004, { segments: 1, smoothness: smooth }));
        for (const [ci, cz] of [[1, 0.42], [2, -0.42]]) {
            const clampMesh = makeMesh(`pipe_clamp_${ci}`, clampGeo, matBrass);
            clampMesh.position.set(0, L.basinFloorY + 0.016, cz);
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();

        const juncGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.042, 0.18, 0.008, { segments: 1, smoothness: smooth }));
        const juncMesh = markNamedPart(makeMesh('subfloor_junction', juncGeo, matBrass));
        juncMesh.position.set(0, L.basinFloorY + 0.024, 0);
        animGroup.add(juncMesh);
        juncGeo.dispose();
    }

    const ribGeo = makeRoundedBox(1.88, L.ribH, 0.16, 0.004, { segments: 1, smoothness: 2.2 });
    for (const [ri, rz] of [[1, 0.56], [2, -0.56]]) {
        const rib = makeMesh(`underside_rib_${ri}`, ribGeo, matGrate);
        rib.position.set(0, -L.slabDepth + L.ribH * 0.5, rz);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    mountSurfaceDecal('decal_vault_hub', hubMesh, matHubDecal, [0.27, 0.27], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_hazard_n', railN, matStripeDecal, [0.64, 0.14], {
        face: '+y', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_hazard_s', railS, matStripeDecal, [0.64, 0.14], {
        face: '+y', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_vault_floor_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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