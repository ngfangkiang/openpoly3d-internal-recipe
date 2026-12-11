// Asset: dungeon_floor_plate | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2m x 2m top-center dungeon flagstone plate with selectable density, recessed grate, arcane seal, or braced corners.
// Strictly grid-locked (2.000m x 2.000m, y=0 walkable top, no scale knob) with continuous AO and zero inter-tile Z-fighting.

export const meta = {
    id: 'dungeon_floor_plate',
    name: 'Dungeon Floor Plate',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_floor', 'tiling_floor'],
    sceneTags: ['dungeon', 'floor', 'plate', 'modular', 'flagstone', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_keep', 'obsidian_citadel', 'mossy_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.32, step: 0.04 },
        flagstoneDensity: { type: 'select', group: 'structure', default: 'ashlar_4x4', options: ['coarse_3x3', 'ashlar_4x4', 'mosaic_5x5'] },
        centerFeature: { type: 'select', group: 'structure', default: 'iron_grate', options: ['plain_flagstone', 'iron_grate', 'arcane_seal', 'corner_braced'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Iron Grate Plate',
            values: { colorway: 'crypt_slate', accentColor: '', slabThickness: 0.24, flagstoneDensity: 'ashlar_4x4', centerFeature: 'iron_grate', nightMode: false }
        },
        compact_min: {
            label: 'Thin Bare Flagstone',
            values: { colorway: 'crypt_slate', accentColor: '', slabThickness: 0.16, flagstoneDensity: 'coarse_3x3', centerFeature: 'plain_flagstone', nightMode: false }
        },
        grand_max: {
            label: 'Heavy Braced Keep Floor',
            values: { colorway: 'sandstone_keep', accentColor: '', slabThickness: 0.32, flagstoneDensity: 'mosaic_5x5', centerFeature: 'corner_braced', nightMode: false }
        },
        night_or_state: {
            label: 'Lit Arcane Seal Night',
            values: { colorway: 'obsidian_citadel', accentColor: '#00E5FF', slabThickness: 0.24, flagstoneDensity: 'ashlar_4x4', centerFeature: 'arcane_seal', nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Ruin Grate',
            values: { colorway: 'mossy_ruin', accentColor: '#3FB950', slabThickness: 0.28, flagstoneDensity: 'coarse_3x3', centerFeature: 'iron_grate', nightMode: false }
        }
    },
    relatedAssets: ['dungeon_arch_wall', 'dungeon_spike_trap_plate', 'dungeon_stone_pillar', 'dungeon_iron_grate_drain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_keep', 'obsidian_citadel', 'mossy_ruin'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.16, 0.32, 0.24);
    const flagstoneDensity = pick(options.flagstoneDensity, ['coarse_3x3', 'ashlar_4x4', 'mosaic_5x5'], 'ashlar_4x4');
    const centerFeature = pick(options.centerFeature, ['plain_flagstone', 'iron_grate', 'arcane_seal', 'corner_braced'], 'iron_grate');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, flagstoneDensity, centerFeature, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#6E7684', stoneAlt: '#5B6370', mortar: '#3B404A', iron: '#343A44', brass: '#C89B4B', moss: '#476A49', glow: '#FF9E2C' },
        sandstone_keep: { stone: '#C2A67C', stoneAlt: '#A98D64', mortar: '#6D5B42', iron: '#3C4048', brass: '#D4A24C', moss: '#6A7B47', glow: '#FF9E2C' },
        obsidian_citadel: { stone: '#464C59', stoneAlt: '#383E4A', mortar: '#252932', iron: '#2A303A', brass: '#BFA054', moss: '#3B5C5A', glow: '#00E5FF' },
        mossy_ruin: { stone: '#627067', stoneAlt: '#4F5C54', mortar: '#343D37', iron: '#31373E', brass: '#B5924C', moss: '#4B7D48', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gridN = flagstoneDensity === 'coarse_3x3' ? 3 : (flagstoneDensity === 'mosaic_5x5' ? 5 : 4);
    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabH: slabThickness,
        skirtH: 0.036,
        mortarTopY: -0.026,
        borderW: 0.14,
        borderInset: 0.006,
        stoneH: 0.034,
        mortarGap: 0.014,
        innerSpan: 2.0 - 0.14 * 2 - 0.006 * 2 - 0.014 * 2,
        centerBaySpan: 0.78,
        gridN,
        smoothness: roleProfile.smoothness || 2.45
    });

    const aoRange = [-L.slabH, 0.02];
    const matStone = makeMat('mat_floor_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: aoRange,
        weathering: roleProfile.weatheringPreset || 'subtle', microKind: 'stone'
    });
    const matStoneAlt = makeMat('mat_floor_stone_alt', 'stone_mineral', {
        color: pal.stoneAlt, roughness: 0.85, metalness: 0.03, aoYRange: aoRange,
        weathering: roleProfile.weatheringPreset || 'subtle', microKind: 'stone'
    });
    const matMortar = makeMat('mat_floor_mortar', 'stone_mineral', {
        color: pal.mortar, roughness: 0.92, metalness: 0.01, aoYRange: aoRange, microKind: 'stone'
    });
    const matIron = makeMat('mat_floor_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_floor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_floor_moss', 'secondary_trim', {
        color: pal.moss, roughness: 0.82, metalness: 0.02, aoYRange: aoRange
    });
    const matGlow = makeMat('mat_floor_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalSealMat = makeCanvasDecal('decal_arcane_seal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        const rMid = w * 0.33;
        const rIn = w * 0.18;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(26, 30, 38, 0.72)';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 1.04, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = Math.max(4, w * 0.022);
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = Math.max(3, w * 0.014);
        ctx.beginPath();
        ctx.arc(cx, cy, rMid, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const rA = i % 2 === 0 ? rMid : rIn;
            const px = cx + Math.cos(a) * rA;
            const py = cy + Math.sin(a) * rA;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = glowHex;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 + Math.PI / 8;
            const gx = cx + Math.cos(a) * (rOut + rMid) * 0.5;
            const gy = cy + Math.sin(a) * (rOut + rMid) * 0.5;
            ctx.beginPath();
            ctx.arc(gx, gy, w * 0.018, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.font = `bold ${Math.round(w * 0.075)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IX', cx, cy, w * 0.24);
    }, {
        size: 256, clipCircle: true, transparent: true, roughness: 0.35, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_floor_stone) matByName.mat_floor_stone.color.set(p.stone);
        if (matByName.mat_floor_stone_alt) matByName.mat_floor_stone_alt.color.set(p.stoneAlt);
        if (matByName.mat_floor_mortar) matByName.mat_floor_mortar.color.set(p.mortar);
        if (matByName.mat_floor_iron) matByName.mat_floor_iron.color.set(p.iron);
        if (matByName.mat_floor_brass) matByName.mat_floor_brass.color.set(p.brass);
        if (matByName.mat_floor_moss) matByName.mat_floor_moss.color.set(p.moss);
        if (matByName.mat_floor_emissive) {
            matByName.mat_floor_emissive.color.set(g);
            setDayEmissive(matByName.mat_floor_emissive, g, 0.25);
            setNightEmissive(matByName.mat_floor_emissive, g, 1.45);
        }
        if (matByName.decal_arcane_seal) {
            setDayEmissive(matByName.decal_arcane_seal, g, 0.22);
            setNightEmissive(matByName.decal_arcane_seal, g, 1.25);
        }
    });

    // Primary massing: Grid-locked 2.000m x 2.000m mortar sub-slab with flat X/Z mating faces
    const mainSlabH = L.slabH - L.skirtH + L.mortarTopY;
    const subSlabGeo = makeRoundedBox(L.tileW, mainSlabH, L.tileD, 0.010, {
        segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z']
    });
    const subSlab = markNamedPart(makeMesh('floor_sub_slab', subSlabGeo, matMortar));
    subSlab.position.set(0, L.mortarTopY - mainSlabH * 0.5, 0);
    animGroup.add(subSlab);
    subSlabGeo.dispose();

    const underPlinthGeo = makeRoundedBox(L.tileW - 0.06, L.skirtH, L.tileD - 0.06, 0.012, {
        segments: 1, smoothness: L.smoothness
    });
    const underPlinth = markNamedPart(makeMesh('floor_under_plinth', underPlinthGeo, matStoneAlt));
    underPlinth.position.set(0, -L.slabH + L.skirtH * 0.5, 0);
    animGroup.add(underPlinth);
    underPlinthGeo.dispose();

    // Secondary massing: 4 corner anchor blocks + 4 perimeter stone curbs strictly inboard of +/-0.994m
    const cornerSize = L.borderW;
    const cornerPos = L.tileW * 0.5 - L.borderInset - cornerSize * 0.5;
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(cornerSize, L.stoneH, cornerSize, 0.010, {
        segments: 1, smoothness: L.smoothness
    }));
    const cornerTags = [
        ['nw', -1, -1], ['ne', 1, -1], ['sw', -1, 1], ['se', 1, 1]
    ];
    for (const [tag, sx, sz] of cornerTags) {
        const cMesh = markNamedPart(makeMesh(`floor_corner_${tag}`, cornerGeo, matStoneAlt));
        cMesh.position.set(sx * cornerPos, -L.stoneH * 0.5, sz * cornerPos);
        animGroup.add(cMesh);
    }
    cornerGeo.dispose();

    const curbLen = L.tileW - L.borderInset * 2 - cornerSize * 2 - L.mortarGap * 2;
    const curbGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(curbLen, L.stoneH, L.borderW, 0.010, {
        segments: 1, smoothness: L.smoothness
    }));
    const curbGeoX = bakeConvexEdgeHighlight(makeRoundedBox(L.borderW, L.stoneH, curbLen, 0.010, {
        segments: 1, smoothness: L.smoothness
    }));
    for (const [tag, sz] of [['n', -1], ['s', 1]]) {
        const m = markNamedPart(makeMesh(`floor_border_${tag}`, curbGeoZ, matStone));
        m.position.set(0, -L.stoneH * 0.5 - 0.001, sz * cornerPos);
        animGroup.add(m);
    }
    for (const [tag, sx] of [['w', -1], ['e', 1]]) {
        const m = markNamedPart(makeMesh(`floor_border_${tag}`, curbGeoX, matStone));
        m.position.set(sx * cornerPos, -L.stoneH * 0.5 - 0.001, 0);
        animGroup.add(m);
    }
    curbGeoZ.dispose();
    curbGeoX.dispose();

    // Flagstone field: deterministic anti-tiling relief, carving out center bay when grate or seal is active
    const hasCenterCutout = centerFeature === 'iron_grate' || centerFeature === 'arcane_seal';
    const cellStep = (L.innerSpan + L.mortarGap) / L.gridN;
    const cellSize = cellStep - L.mortarGap;
    const stoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(cellSize, L.stoneH, cellSize, 0.010, {
        segments: 1, smoothness: L.smoothness
    }));

    let stoneIdx = 0;
    let centerStoneMesh = null;
    const halfGrid = (L.gridN - 1) * 0.5;
    for (let ix = 0; ix < L.gridN; ix++) {
        for (let iz = 0; iz < L.gridN; iz++) {
            const cx = (ix - halfGrid) * cellStep;
            const cz = (iz - halfGrid) * cellStep;
            const distMax = Math.max(Math.abs(cx), Math.abs(cz));
            const isCenterCell = distMax < L.centerBaySpan * 0.5;
            if (hasCenterCutout && isCenterCell) continue;

            stoneIdx++;
            const useAlt = ((ix + iz) % 2 === 1) || (rand() > 0.72);
            const dropY = -(rand() * 0.0035);
            const tile = makeMesh(`flagstone_${String(stoneIdx).padStart(2, '0')}`, stoneGeo, useAlt ? matStoneAlt : matStone);
            tile.position.set(cx, -L.stoneH * 0.5 + dropY, cz);
            tile.rotation.set((rand() - 0.5) * 0.014, (rand() - 0.5) * 0.012, (rand() - 0.5) * 0.014);
            animGroup.add(tile);
            if (Math.abs(cx) < 0.01 && Math.abs(cz) < 0.01) centerStoneMesh = tile;
        }
    }
    stoneGeo.dispose();

    // Center feature assemblies
    const bayOuter = hasCenterCutout ? (L.gridN === 3 ? cellSize : (L.gridN === 5 ? cellStep * 3 - L.mortarGap : cellStep * 2 - L.mortarGap)) : 0.62;
    const baySize = Math.min(bayOuter, 0.94);

    if (centerFeature === 'iron_grate') {
        const basinH = 0.056;
        const basinGeo = makeRecessedPanel(baySize, basinH, baySize, 0.068, 0.040, 0.008, { upAxis: '+y' });
        const basin = markNamedPart(makeMesh('drain_basin', basinGeo, matStoneAlt));
        basin.position.set(0, -basinH * 0.5 - 0.001, 0);
        animGroup.add(basin);
        basinGeo.dispose();

        const sumpSpan = baySize - 0.145;
        const sumpGeo = makeRoundedBox(sumpSpan, 0.012, sumpSpan, 0.004, { segments: 1, smoothness: 2.2 });
        const sump = makeMesh('drain_sump_bed', sumpGeo, nightMode ? matGlow : matMortar);
        sump.position.set(0, -0.044, 0);
        animGroup.add(sump);
        sumpGeo.dispose();

        const frameSpan = baySize - 0.088;
        const frameThick = 0.036;
        const frameH = 0.022;
        const fGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(frameSpan, frameH, frameThick, 0.006, { segments: 1, smoothness: 2.6 }));
        const fGeoX = bakeConvexEdgeHighlight(makeRoundedBox(frameThick, frameH, frameSpan - frameThick * 2 - 0.004, 0.006, { segments: 1, smoothness: 2.6 }));
        const fOff = (frameSpan - frameThick) * 0.5;
        for (const [tag, sz] of [['n', -1], ['s', 1]]) {
            const fm = makeMesh(`grate_frame_${tag}`, fGeoZ, matIron);
            fm.position.set(0, -0.012, sz * fOff);
            animGroup.add(fm);
        }
        for (const [tag, sx] of [['w', -1], ['e', 1]]) {
            const fm = makeMesh(`grate_frame_${tag}`, fGeoX, matIron);
            fm.position.set(sx * fOff, -0.012, 0);
            animGroup.add(fm);
        }
        fGeoZ.dispose();
        fGeoX.dispose();

        const barLen = frameSpan - frameThick * 1.4;
        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.016, barLen, 0.004, { segments: 1, smoothness: 2.5 }));
        const barCount = 5;
        const barSpan = frameSpan - frameThick * 2.4;
        for (let i = 0; i < barCount; i++) {
            const bx = -barSpan * 0.5 + (i / (barCount - 1)) * barSpan;
            const bar = makeMesh(`grate_bar_${i + 1}`, barGeo, matIron);
            bar.position.set(bx, -0.011, 0);
            animGroup.add(bar);
        }
        barGeo.dispose();

        const crossGeo = makeRoundedBox(barLen, 0.012, 0.022, 0.004, { segments: 1, smoothness: 2.5 });
        for (const [ci, cz] of [[1, -barSpan * 0.28], [2, barSpan * 0.28]]) {
            const cross = makeMesh(`grate_cross_${ci}`, crossGeo, matIron);
            cross.position.set(0, -0.025, cz);
            animGroup.add(cross);
        }
        crossGeo.dispose();

        const rBolt = 0.016;
        const boltGeo = makeFaceted(new THREE.CylinderGeometry(rBolt, rBolt * 1.15, 0.014, 6));
        for (const [tag, sx, sz] of cornerTags) {
            const bolt = makeMesh(`grate_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * fOff, -0.002, sz * fOff);
            animGroup.add(bolt);
        }
        boltGeo.dispose();
    } else if (centerFeature === 'arcane_seal') {
        const basinH = 0.044;
        const basinGeo = makeRecessedPanel(baySize, basinH, baySize, 0.056, 0.020, 0.008, { upAxis: '+y' });
        const basin = markNamedPart(makeMesh('seal_basin', basinGeo, matStoneAlt));
        basin.position.set(0, -basinH * 0.5 - 0.001, 0);
        animGroup.add(basin);
        basinGeo.dispose();

        const rSeal = Math.min(0.32, (baySize - 0.14) * 0.5);
        const plinthGeo = makeLatheProfile([
            [0, -0.030], [rSeal, -0.030], [rSeal, -0.012],
            [rSeal * 0.92, -0.002], [0, -0.002]
        ], 20);
        const sealPlinth = markNamedPart(makeMesh('seal_plinth', plinthGeo, matStone));
        sealPlinth.position.set(0, 0, 0);
        animGroup.add(sealPlinth);
        plinthGeo.dispose();

        const decalDiam = rSeal * 1.72;
        mountSurfaceDecal('seal_rune_decal', sealPlinth, decalSealMat, [decalDiam, decalDiam], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const rPin = 0.022;
        const pinGeo = makeFaceted(new THREE.OctahedronGeometry(rPin, 0));
        const pinDist = rSeal + 0.042;
        const cardinals = [['n', 0, -1], ['s', 0, 1], ['e', 1, 0], ['w', -1, 0]];
        for (const [tag, dx, dz] of cardinals) {
            const socket = makeMesh(`seal_socket_${tag}`, makeRoundedBox(0.056, 0.018, 0.056, 0.006, { segments: 1, smoothness: 2.5 }), matBrass);
            socket.position.set(dx * pinDist, -0.014, dz * pinDist);
            animGroup.add(socket);

            const gem = makeMesh(`seal_gem_${tag}`, pinGeo, matGlow, false);
            gem.position.set(dx * pinDist, -0.001, dz * pinDist);
            animGroup.add(gem);
        }
        pinGeo.dispose();
    } else if (centerFeature === 'corner_braced') {
        const braceArm = 0.34;
        const braceW = 0.088;
        const braceH = 0.014;
        const armGeoX = bakeConvexEdgeHighlight(makeRoundedBox(braceArm, braceH, braceW, 0.006, { segments: 1, smoothness: 2.6 }));
        const armGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(braceW, braceH, braceArm - braceW - 0.006, 0.006, { segments: 1, smoothness: 2.6 }));
        const rRivet = 0.015;
        const rivetGeo = makeFaceted(new THREE.CylinderGeometry(rRivet, rRivet * 1.1, 0.012, 6));
        const edgeMax = L.tileW * 0.5 - 0.022;

        for (const [tag, sx, sz] of cornerTags) {
            const armX = markNamedPart(makeMesh(`corner_brace_x_${tag}`, armGeoX, matIron));
            armX.position.set(sx * (edgeMax - braceArm * 0.5), 0.003, sz * (edgeMax - braceW * 0.5));
            animGroup.add(armX);

            const armZ = makeMesh(`corner_brace_z_${tag}`, armGeoZ, matIron);
            armZ.position.set(sx * (edgeMax - braceW * 0.5), 0.003, sz * (edgeMax - braceW - (braceArm - braceW) * 0.5 - 0.003));
            animGroup.add(armZ);

            const rivetOffsets = [
                [sx * (edgeMax - braceW * 0.5), sz * (edgeMax - braceW * 0.5)],
                [sx * (edgeMax - braceArm + 0.045), sz * (edgeMax - braceW * 0.5)],
                [sx * (edgeMax - braceW * 0.5), sz * (edgeMax - braceArm + 0.045)]
            ];
            for (let ri = 0; ri < rivetOffsets.length; ri++) {
                const rv = makeMesh(`brace_rivet_${tag}_${ri + 1}`, rivetGeo, matBrass);
                rv.position.set(rivetOffsets[ri][0], 0.009, rivetOffsets[ri][1]);
                animGroup.add(rv);
            }
        }
        armGeoX.dispose();
        armGeoZ.dispose();
        rivetGeo.dispose();
    } else if (centerStoneMesh) {
        mountSurfaceDecal('floor_center_crest', centerStoneMesh, decalSealMat, [cellSize * 0.68, cellSize * 0.68], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    // Tertiary details: iron masonry tie-clamps & mortar debris/moss accents inboard of tile edges
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.012, 0.032, 0.004, { segments: 1, smoothness: 2.5 }));
    const clampCoords = [
        [-0.78, -0.34, 0], [0.78, 0.34, 0], [-0.34, 0.78, Math.PI * 0.5], [0.34, -0.78, Math.PI * 0.5]
    ];
    for (let i = 0; i < clampCoords.length; i++) {
        const cl = makeMesh(`stone_clamp_${i + 1}`, clampGeo, matIron);
        cl.position.set(clampCoords[i][0], -0.008, clampCoords[i][1]);
        cl.rotation.y = clampCoords[i][2];
        animGroup.add(cl);
    }
    clampGeo.dispose();

    const rPebble = 0.024;
    const accentMat = colorway === 'mossy_ruin' ? matMoss : matStoneAlt;
    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(rPebble, 0));
    const pebbleCoords = [
        [-0.64, -0.68, 1.3, 0.45, 0.9],
        [0.68, -0.58, 1.1, 0.42, 1.2],
        [-0.58, 0.66, 1.4, 0.48, 0.8],
        [0.62, 0.64, 1.0, 0.40, 1.3]
    ];
    for (let i = 0; i < pebbleCoords.length; i++) {
        const p = pebbleCoords[i];
        const peb = makeMesh(`mortar_accent_${i + 1}`, pebbleGeo, accentMat);
        peb.position.set(p[0], -0.018, p[1]);
        peb.scale.set(p[2], p[3], p[4]);
        peb.rotation.y = rand() * Math.PI * 2;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_floor_plate', type: 'box', parentNode: animGroup, layer: 'architecture' });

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