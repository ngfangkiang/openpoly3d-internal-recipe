// Asset: rusted_spaceship_corner | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.0m x 2.0m L-Corner Derelict Spaceship Bulkhead
export const meta = {
    id: 'rusted_spaceship_corner',
    name: 'Modular Rusted Spaceship Corner',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'corner_bulkhead'],
    sceneTags: ['spaceship', 'scifi', 'rusted', 'derelict', 'modular', 'corner', 'bulkhead', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'derelict_oxide', options: ['derelict_oxide', 'salvage_ochre', 'void_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        pipeCluster: { type: 'boolean', group: 'structure', default: true },
        topTrimStyle: { type: 'select', group: 'structure', default: 'heavy_cantilever', options: ['heavy_cantilever', 'vented_collar', 'stripped_frame'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Derelict Oxide Corner',
            values: { colorway: 'derelict_oxide', accentColor: '', wallHeight: 3.0, pipeCluster: true, topTrimStyle: 'heavy_cantilever', nightMode: false }
        },
        compact_min: {
            label: 'Low Stripped Bulkhead',
            values: { colorway: 'void_iron', accentColor: '', wallHeight: 2.6, pipeCluster: false, topTrimStyle: 'stripped_frame', nightMode: false }
        },
        grand_max: {
            label: 'Tall Vented Salvage Bay',
            values: { colorway: 'salvage_ochre', accentColor: '', wallHeight: 3.4, pipeCluster: true, topTrimStyle: 'vented_collar', nightMode: false }
        },
        night_or_state: {
            label: 'Emergency Amber Night',
            values: { colorway: 'derelict_oxide', accentColor: '#FF9E2C', wallHeight: 3.0, pipeCluster: true, topTrimStyle: 'vented_collar', nightMode: true }
        },
        alt_silhouette: {
            label: 'Clean Cantilever Hull',
            values: { colorway: 'salvage_ochre', accentColor: '#00E5FF', wallHeight: 3.2, pipeCluster: false, topTrimStyle: 'heavy_cantilever', nightMode: false }
        }
    },
    relatedAssets: [
        'rusted_spaceship_wall',
        'rusted_spaceship_airlock_door',
        'rusted_spaceship_floor_grate',
        'rusted_spaceship_corridor_t_junction'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['derelict_oxide', 'salvage_ochre', 'void_iron'], 'derelict_oxide');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const pipeCluster = options.pipeCluster !== undefined ? Boolean(options.pipeCluster) : true;
    const topTrimStyle = pick(options.topTrimStyle, ['heavy_cantilever', 'vented_collar', 'stripped_frame'], 'heavy_cantilever');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, pipeCluster, topTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        derelict_oxide: {
            hull: '#586772', frame: '#363E47', rust: '#8E4A2A',
            pipe: '#B57B48', deck: '#3E4650', lamp: '#FF9E2C', hazard: '#D99B26'
        },
        salvage_ochre: {
            hull: '#7A6E58', frame: '#3C3A36', rust: '#9A4824',
            pipe: '#C28A4C', deck: '#44413B', lamp: '#00E5FF', hazard: '#E0A42A'
        },
        void_iron: {
            hull: '#4B525C', frame: '#2B3038', rust: '#7A3E26',
            pipe: '#9E7350', deck: '#333942', lamp: '#FF5A36', hazard: '#C98A24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.derelict_oxide;
    const lampHex = resolveHex(accentColor, pal.lamp);
    const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const L = strictLayout({
        tileSize: 2.0,
        halfTile: 1.0,
        wallH: wallHeight,
        deckH: 0.10,
        dadoH: 0.56,
        corniceH: 0.24,
        wallThick: 0.26,
        outerInset: 0.06,
        innerWallFace: -0.68,
        outerWallFace: -0.94,
        wallMidAxis: -0.81,
        pillarSize: 0.34,
        rPipeMain: 0.044,
        rPipeAux: 0.028,
        rValve: 0.115
    });

    const bodyH = L.wallH - L.deckH - L.corniceH;
    const bodyMidY = L.deckH + bodyH * 0.5;

    const matHull = makeMat('mat_hull_plate', 'primary_surface', {
        color: pal.hull, roughness: 0.62, metalness: 0.34, hdrMetalness: 0.54,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matFrame = makeMat('mat_frame_dark', 'secondary_trim', {
        color: pal.frame, roughness: 0.48, metalness: 0.48, hdrMetalness: 0.78,
        microTexture: true, microKind: 'metal', weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matRust = makeMat('mat_rust_oxide', 'stone_mineral', {
        color: pal.rust, roughness: 0.90, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matPipe = makeMat('mat_pipe_brass', 'metal_hardware', {
        color: pal.pipe, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matDeck = makeMat('mat_deck_grate', 'secondary_trim', {
        color: pal.deck, roughness: 0.56, metalness: 0.42, hdrMetalness: 0.70,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
        color: '#D8ECFA', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matLamp = makeMat('mat_lamp_core', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.05,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalStencil = makeCanvasDecal('mat_decal_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(42, 48, 56, 0.82)';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.save();
        ctx.beginPath();
        ctx.rect(18, 18, w - 36, 46);
        ctx.clip();
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(18, 18, w - 36, 46);
        ctx.fillStyle = '#1E2228';
        for (let sx = -40; sx < w + 40; sx += 34) {
            ctx.beginPath();
            ctx.moveTo(sx, 18);
            ctx.lineTo(sx + 18, 18);
            ctx.lineTo(sx + 4, 64);
            ctx.lineTo(sx - 14, 64);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
        ctx.fillStyle = '#E8DFCF';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('SEC-04', w * 0.5, 134, w - 60);
        ctx.fillStyle = '#C96A3B';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('OXIDE BULKHEAD', w * 0.5, 178, w - 60);
        ctx.fillStyle = 'rgba(130, 62, 32, 0.42)';
        ctx.fillRect(36, 198, 110, 22);
        ctx.fillRect(w - 138, 196, 94, 24);
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.08 });

    const decalGauge = makeCanvasDecal('mat_decal_gauge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.fillStyle = '#DDD4C0';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3B3F46';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = '#B8422A';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, -Math.PI * 0.25, Math.PI * 0.22);
        ctx.stroke();
        for (let i = 0; i < 9; i++) {
            const a = -Math.PI * 1.15 + (i / 8) * Math.PI * 1.3;
            ctx.strokeStyle = '#262A30';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.65, cy + Math.sin(a) * r * 0.65);
            ctx.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
            ctx.stroke();
        }
        ctx.strokeStyle = '#A83222';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.55, cy - r * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#262A30';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 20px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.55, r);
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.1 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.derelict_oxide;
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_hull_plate) matByName.mat_hull_plate.color.set(p.hull);
        if (matByName.mat_frame_dark) matByName.mat_frame_dark.color.set(p.frame);
        if (matByName.mat_rust_oxide) matByName.mat_rust_oxide.color.set(p.rust);
        if (matByName.mat_pipe_brass) matByName.mat_pipe_brass.color.set(p.pipe);
        if (matByName.mat_deck_grate) matByName.mat_deck_grate.color.set(p.deck);
        if (matByName.mat_lamp_core) {
            matByName.mat_lamp_core.color.set(lHex);
            setDayEmissive(matByName.mat_lamp_core, lHex, 0.32);
            setNightEmissive(matByName.mat_lamp_core, lHex, 1.65);
        }
    });

    // 1. Floor Deck (2.000m x 2.000m grid lock, flush mating edges on X & Z)
    const deckBase = markNamedPart(makeMesh(
        'deck_base_slab',
        makeRoundedBox(L.tileSize, L.deckH, L.tileSize, 0.008, { segments: 1, smoothness: sm, flatAxes: ['x', 'z'] }),
        matDeck
    ));
    deckBase.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(deckBase);

    const gratePlate = markNamedPart(makeMesh(
        'deck_grate_panel',
        makeRecessedPanel(1.24, 0.036, 1.24, 0.09, 0.022, 0.006, { upAxis: '+y' }),
        matFrame
    ));
    gratePlate.position.set(0.24, L.deckH + 0.006, 0.24);
    animGroup.add(gratePlate);

    const treadGeo = makeRoundedBox(1.02, 0.016, 0.072, 0.004, 1, 2.5);
    for (let i = 0; i < 5; i++) {
        const rib = makeMesh(`deck_tread_rib_${i + 1}`, treadGeo, i % 2 === 0 ? matHull : matRust);
        rib.position.set(0.24, L.deckH + 0.016, -0.18 + i * 0.21);
        animGroup.add(rib);
    }
    treadGeo.dispose();

    const rustFloorPatch = makeMesh(
        'deck_rust_patch',
        makeRoundedBox(0.56, 0.018, 0.44, 0.005, 1, 2.4),
        matRust
    );
    rustFloorPatch.position.set(-0.36, L.deckH + 0.005, -0.36);
    rustFloorPatch.rotation.y = 0.06;
    animGroup.add(rustFloorPatch);

    // 2. Corner Structural Pillar + Two Perpendicular Bulkhead Walls
    const cornerPillar = markNamedPart(makeMesh(
        'corner_core_pillar',
        makeRoundedBox(L.pillarSize, bodyH, L.pillarSize, 0.012, { segments: 1, smoothness: sm, flatAxes: ['x', 'z'] }),
        matFrame
    ));
    cornerPillar.position.set(-L.halfTile + L.pillarSize * 0.5, bodyMidY, -L.halfTile + L.pillarSize * 0.5);
    animGroup.add(cornerPillar);

    const backWallLen = L.tileSize - L.pillarSize;
    const backWall = markNamedPart(makeMesh(
        'wall_back_main',
        makeRoundedBox(backWallLen, bodyH, L.wallThick, 0.010, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matHull
    ));
    backWall.position.set(L.halfTile - backWallLen * 0.5, bodyMidY, L.wallMidAxis);
    animGroup.add(backWall);

    const sideWall = markNamedPart(makeMesh(
        'wall_side_main',
        makeRoundedBox(L.wallThick, bodyH, backWallLen, 0.010, { segments: 1, smoothness: sm, flatAxes: ['z'] }),
        matHull
    ));
    sideWall.position.set(L.wallMidAxis, bodyMidY, L.halfTile - backWallLen * 0.5);
    animGroup.add(sideWall);

    // 45-degree Chamfered Interior Corner Spine
    const chamferGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.22, 0.0], [0.22, 0.0], [0.16, 0.24], [-0.16, 0.24]],
        bodyH - 0.02, 0.012, { axis: 'y', cornerRadius: 0.012 }
    ));
    const cornerSpine = markNamedPart(makeMesh('corner_chamfer_spine', chamferGeo, matFrame));
    cornerSpine.position.set(-0.62, bodyMidY, -0.62);
    cornerSpine.rotation.y = Math.PI * 0.25;
    animGroup.add(cornerSpine);
    chamferGeo.dispose();

    // 3. Lower Dado Kickplates (Interior, cleanly inset from tile edges)
    const dadoBack = markNamedPart(makeMesh(
        'wall_dado_back',
        bakeConvexEdgeHighlight(makeRoundedBox(1.48, L.dadoH - L.deckH, 0.068, 0.010, 1, sm)),
        matRust
    ));
    dadoBack.position.set(0.24, L.deckH + (L.dadoH - L.deckH) * 0.5, L.innerWallFace + 0.028);
    animGroup.add(dadoBack);

    const dadoSide = markNamedPart(makeMesh(
        'wall_dado_side',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.dadoH - L.deckH, 1.48, 0.010, 1, sm)),
        matRust
    ));
    dadoSide.position.set(L.innerWallFace + 0.028, L.deckH + (L.dadoH - L.deckH) * 0.5, 0.24);
    animGroup.add(dadoSide);

    // 4. Recessed Bulkhead Bays (Interior +Z and +X)
    const bayH = bodyH - (L.dadoH - L.deckH) - 0.30;
    const bayMidY = L.dadoH + 0.14 + bayH * 0.5;

    const backBay = markNamedPart(makeMesh(
        'wall_back_recess_bay',
        makeRecessedPanel(1.12, bayH, 0.10, 0.09, 0.068, 0.008, { upAxis: '+z' }),
        matHull
    ));
    backBay.position.set(0.22, bayMidY, L.innerWallFace + 0.044);
    animGroup.add(backBay);

    mountSurfaceDecal('decal_back_stencil', backBay, decalStencil, [0.76, 0.38], {
        face: '+z', insideRecess: true, recessDepth: 0.068, surfaceOffset: 0.005, offsetUV: [0, 0.16]
    });

    const sideBay = markNamedPart(makeMesh(
        'wall_side_recess_bay',
        makeRecessedPanel(0.10, bayH, 1.12, 0.09, 0.068, 0.008, { upAxis: '+x' }),
        matHull
    ));
    sideBay.position.set(L.innerWallFace + 0.044, bayMidY, 0.22);
    animGroup.add(sideBay);

    // Technical Louvers + Pressure Gauge inside Side Recessed Bay
    const louverGeo = makeRoundedBox(0.042, 0.046, 0.54, 0.006, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`side_bay_louver_${i + 1}`, louverGeo, i === 1 ? matRust : matFrame);
        louver.position.set(L.innerWallFace + 0.042, bayMidY - 0.34 + i * 0.11, 0.22);
        louver.rotation.z = -0.22;
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const gaugeBezelGeo = makeLatheProfile(
        [[0, 0], [0.115, 0], [0.115, 0.038], [0.098, 0.044], [0, 0.044]], 14
    );
    const gaugeHousing = markNamedPart(makeMesh('side_pressure_gauge', gaugeBezelGeo, matPipe));
    gaugeHousing.rotation.z = -Math.PI * 0.5;
    gaugeHousing.position.set(L.innerWallFace + 0.022, bayMidY + 0.30, 0.34);
    animGroup.add(gaugeHousing);
    gaugeBezelGeo.dispose();

    mountSurfaceDecal('decal_pressure_gauge', gaugeHousing, decalGauge, [0.18, 0.18], {
        face: '+x', shape: 'circle', surfaceOffset: 0.005
    });

    // 5. Structural Interior Bulkhead Ribs + Chunky Rivets
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0], [0.12, 0], [0.08, bodyH - 0.06], [0, bodyH - 0.06]],
        0.11, 0.010, { axis: 'x', cornerRadius: 0.008 }
    ));
    const backRibXs = [-0.44, 0.88];
    for (let i = 0; i < backRibXs.length; i++) {
        const rib = makeMesh(`bulkhead_rib_back_${i + 1}`, ribGeo, matFrame);
        rib.position.set(backRibXs[i], L.deckH + 0.03, L.innerWallFace - 0.01);
        animGroup.add(rib);
    }
    const sideRibZs = [-0.44, 0.88];
    for (let i = 0; i < sideRibZs.length; i++) {
        const rib = makeMesh(`bulkhead_rib_side_${i + 1}`, ribGeo, matFrame);
        rib.rotation.y = Math.PI * 0.5;
        rib.position.set(L.innerWallFace - 0.01, L.deckH + 0.03, sideRibZs[i]);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Corroded Welded Rust Patch Plates (Asymmetric Anti-Tiling)
    const patchBack = makeMesh('rust_patch_back', makeRoundedBox(0.38, 0.30, 0.028, 0.006, 1, 2.4), matRust);
    patchBack.position.set(0.50, L.dadoH + 0.42, L.innerWallFace + 0.032);
    patchBack.rotation.z = -0.04;
    animGroup.add(patchBack);

    const patchSide = makeMesh('rust_patch_side', makeRoundedBox(0.028, 0.34, 0.42, 0.006, 1, 2.4), matRust);
    patchSide.position.set(L.innerWallFace + 0.032, L.dadoH + 0.96, -0.06);
    patchSide.rotation.x = 0.035;
    animGroup.add(patchSide);

    // 6. Emergency Caged Bulkhead Beacon on 45-deg Corner Spine
    const lampY = L.wallH - L.corniceH - 0.44;
    const lampBracket = markNamedPart(makeMesh(
        'beacon_bracket',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.30, 0.10, 0.012, 1, 2.5)),
        matFrame
    ));
    lampBracket.position.set(-0.46, lampY, -0.46);
    lampBracket.rotation.y = Math.PI * 0.25;
    animGroup.add(lampBracket);

    const lampCoreGeo = makeLatheProfile(
        [[0, -0.07], [0.055, -0.07], [0.062, 0.0], [0.046, 0.068], [0, 0.075]], 12
    );
    const lampCore = markNamedPart(makeMesh('beacon_core', lampCoreGeo, matLamp, false));
    lampCore.position.set(-0.40, lampY, -0.40);
    animGroup.add(lampCore);
    lampCoreGeo.dispose();

    const lampDomeGeo = makeLatheProfile(
        [[0, -0.085], [0.078, -0.085], [0.086, 0.0], [0.068, 0.082], [0, 0.095]], 14
    );
    const lampLens = markNamedPart(makeMesh('beacon_lens', lampDomeGeo, matGlass, false));
    lampLens.position.set(-0.40, lampY, -0.40);
    animGroup.add(lampLens);
    lampDomeGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(0.092, 0.010, 6, 12);
    for (const [ci, cy] of [[1, -0.055], [2, 0.055]]) {
        const ring = makeMesh(`beacon_cage_ring_${ci}`, cageRingGeo, matPipe);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(-0.40, lampY + cy, -0.40);
        animGroup.add(ring);
    }
    cageRingGeo.dispose();

    // 7. Structure Knob: Corner Coolant Pipe Cluster + Shutoff Valve
    if (pipeCluster) {
        const pipeTopY = L.wallH - L.corniceH - 0.14;
        const mainPipePts = [
            [-0.56, L.deckH - 0.02, -0.34],
            [-0.56, L.dadoH + 0.12, -0.34],
            [-0.54, L.dadoH + 0.34, -0.46],
            [-0.54, pipeTopY - 0.16, -0.46],
            [-0.64, pipeTopY, -0.58]
        ];
        const mainPipe = markNamedPart(makeMesh(
            'corner_pipe_main',
            makeTaperedTube(mainPipePts, L.rPipeMain, 18, 10),
            matPipe
        ));
        animGroup.add(mainPipe);

        const auxPipePts = [
            [-0.34, L.deckH - 0.02, -0.56],
            [-0.34, L.dadoH + 0.18, -0.56],
            [-0.46, L.dadoH + 0.42, -0.54],
            [-0.46, pipeTopY - 0.20, -0.54],
            [-0.58, pipeTopY, -0.64]
        ];
        const auxPipe = markNamedPart(makeMesh(
            'corner_pipe_aux',
            makeTaperedTube(auxPipePts, L.rPipeAux, 16, 8),
            matRust
        ));
        animGroup.add(auxPipe);

        const clampGeo = new THREE.TorusGeometry(L.rPipeMain + 0.012, 0.014, 6, 10);
        for (const [ci, cy] of [[1, 0.96], [2, 1.82]]) {
            const cMesh = makeMesh(`pipe_clamp_${ci}`, clampGeo, matFrame);
            cMesh.rotation.x = Math.PI * 0.5;
            cMesh.position.set(-0.54, cy, -0.46);
            animGroup.add(cMesh);
        }
        clampGeo.dispose();

        const valveRim = markNamedPart(makeMesh(
            'pipe_valve_wheel',
            new THREE.TorusGeometry(L.rValve, 0.016, 6, 14),
            matRust
        ));
        valveRim.position.set(-0.46, 1.24, -0.38);
        valveRim.rotation.y = Math.PI * 0.25;
        animGroup.add(valveRim);

        const valveStem = makeMesh(
            'pipe_valve_stem',
            makeRoundedBox(0.044, 0.044, 0.14, 0.008, 1, 2.5),
            matPipe
        );
        valveStem.position.set(-0.50, 1.24, -0.42);
        valveStem.rotation.y = Math.PI * 0.25;
        animGroup.add(valveStem);

        const spokeGeo = makeRoundedBox(L.rValve * 1.9, 0.018, 0.018, 0.004, 1, 2.5);
        for (let si = 0; si < 2; si++) {
            const sp = makeMesh(`pipe_valve_spoke_${si + 1}`, spokeGeo, matRust);
            sp.position.set(-0.46, 1.24, -0.38);
            sp.rotation.y = Math.PI * 0.25;
            sp.rotation.z = si * Math.PI * 0.5;
            animGroup.add(sp);
        }
        spokeGeo.dispose();
    }

    // 8. Structure Knob: Top Trim Cornice Architecture (3 distinct silhouettes)
    const corniceY = L.wallH - L.corniceH * 0.5;
    const cornerCap = markNamedPart(makeMesh(
        'cornice_corner_cap',
        makeRoundedBox(0.38, L.corniceH, 0.38, 0.012, { segments: 1, smoothness: sm, flatAxes: ['x', 'z'] }),
        matFrame
    ));
    cornerCap.position.set(-L.halfTile + 0.19, corniceY, -L.halfTile + 0.19);
    animGroup.add(cornerCap);

    const beamBackLen = L.tileSize - 0.38;
    const beamBack = markNamedPart(makeMesh(
        'cornice_beam_back',
        makeRoundedBox(beamBackLen, L.corniceH, 0.36, 0.012, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        topTrimStyle === 'stripped_frame' ? matRust : matFrame
    ));
    beamBack.position.set(L.halfTile - beamBackLen * 0.5, corniceY, -L.halfTile + 0.18);
    animGroup.add(beamBack);

    const beamSide = markNamedPart(makeMesh(
        'cornice_beam_side',
        makeRoundedBox(0.36, L.corniceH, beamBackLen, 0.012, { segments: 1, smoothness: sm, flatAxes: ['z'] }),
        topTrimStyle === 'stripped_frame' ? matRust : matFrame
    ));
    beamSide.position.set(-L.halfTile + 0.18, corniceY, L.halfTile - beamBackLen * 0.5);
    animGroup.add(beamSide);

    if (topTrimStyle === 'heavy_cantilever') {
        const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0, 0], [0.28, 0], [0.28, -0.10], [0.06, -0.34], [0, -0.34]],
            0.09, 0.008, { axis: 'x', cornerRadius: 0.008 }
        ));
        for (const [gi, gx] of [[1, -0.12], [2, 0.62]]) {
            const g = makeMesh(`cornice_gusset_back_${gi}`, gussetGeo, matHull);
            g.position.set(gx, L.wallH - L.corniceH + 0.02, L.innerWallFace - 0.02);
            animGroup.add(g);
        }
        for (const [gi, gz] of [[1, -0.12], [2, 0.62]]) {
            const g = makeMesh(`cornice_gusset_side_${gi}`, gussetGeo, matHull);
            g.rotation.y = Math.PI * 0.5;
            g.position.set(L.innerWallFace - 0.02, L.wallH - L.corniceH + 0.02, gz);
            animGroup.add(g);
        }
        gussetGeo.dispose();
    } else if (topTrimStyle === 'vented_collar') {
        const finBackGeo = makeRoundedBox(0.18, 0.12, 0.06, 0.006, 1, 2.5);
        for (let vi = 0; vi < 3; vi++) {
            const vf = makeMesh(`cornice_vent_back_${vi + 1}`, finBackGeo, matPipe);
            vf.position.set(-0.20 + vi * 0.44, corniceY, -0.60);
            animGroup.add(vf);
        }
        finBackGeo.dispose();
        const finSideGeo = makeRoundedBox(0.06, 0.12, 0.18, 0.006, 1, 2.5);
        for (let vi = 0; vi < 3; vi++) {
            const vf = makeMesh(`cornice_vent_side_${vi + 1}`, finSideGeo, matPipe);
            vf.position.set(-0.60, corniceY, -0.20 + vi * 0.44);
            animGroup.add(vf);
        }
        finSideGeo.dispose();
    } else {
        const girderBack = makeMesh('cornice_stripped_rail_back', makeRoundedBox(1.50, 0.08, 0.08, 0.008, 1, 2.5), matPipe);
        girderBack.position.set(0.18, L.wallH - L.corniceH - 0.06, L.innerWallFace + 0.04);
        const girderSide = makeMesh('cornice_stripped_rail_side', makeRoundedBox(0.08, 0.08, 1.50, 0.008, 1, 2.5), matPipe);
        girderSide.position.set(L.innerWallFace + 0.04, L.wallH - L.corniceH - 0.06, 0.18);
        animGroup.add(girderBack, girderSide);
    }

    // 9. Exterior Hull Armor Ribs & Maintenance Panel (Back-3/4 Polish, strictly inside [-0.994, +0.994])
    const exoRibBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, bodyH - 0.08, 0.052, 0.008, 1, 2.5));
    for (const [ei, ex] of [[1, -0.28], [2, 0.48]]) {
        const er = makeMesh(`exo_rib_back_${ei}`, exoRibBackGeo, matFrame);
        er.position.set(ex, bodyMidY, L.outerWallFace - 0.024);
        animGroup.add(er);
    }
    exoRibBackGeo.dispose();

    const exoRibSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, bodyH - 0.08, 0.12, 0.008, 1, 2.5));
    for (const [ei, ez] of [[1, -0.28], [2, 0.48]]) {
        const er = makeMesh(`exo_rib_side_${ei}`, exoRibSideGeo, matFrame);
        er.position.set(L.outerWallFace - 0.024, bodyMidY, ez);
        animGroup.add(er);
    }
    exoRibSideGeo.dispose();

    const exoJunction = markNamedPart(makeMesh(
        'exo_junction_box',
        makeRecessedPanel(0.58, 0.64, 0.052, 0.05, 0.032, 0.006, { upAxis: '-z' }),
        matRust
    ));
    exoJunction.position.set(0.10, bodyMidY - 0.12, L.outerWallFace - 0.024);
    animGroup.add(exoJunction);

    const exoRustSide = makeMesh(
        'exo_rust_plate_side',
        makeRoundedBox(0.044, 0.72, 0.56, 0.008, 1, 2.4),
        matRust
    );
    exoRustSide.position.set(L.outerWallFace - 0.020, bodyMidY + 0.16, 0.10);
    animGroup.add(exoRustSide);

    // 10. Sockets & Analytical Colliders (Walkable L-Corner)
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.22, bayMidY, L.innerWallFace + 0.09], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('pipe_port', animGroup, [-0.52, 0.52, -0.52], [0, Math.PI * 0.25, 0], { accepts: ['pipe_port'] });

    addCollider({
        name: 'col_deck_floor', type: 'box', parentNode: animGroup,
        center: [0, L.deckH * 0.5, 0], halfExtents: [1.0, L.deckH * 0.5, 1.0], layer: 'architecture'
    });
    addCollider({
        name: 'col_wall_back', type: 'box', parentNode: animGroup,
        center: [0, L.wallH * 0.5, -0.83], halfExtents: [1.0, L.wallH * 0.5, 0.17], layer: 'architecture'
    });
    addCollider({
        name: 'col_wall_side', type: 'box', parentNode: animGroup,
        center: [-0.83, L.wallH * 0.5, 0], halfExtents: [0.17, L.wallH * 0.5, 1.0], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}