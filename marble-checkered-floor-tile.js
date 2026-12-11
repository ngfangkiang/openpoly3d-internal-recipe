// Asset: marble_checkered_floor_tile | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m x 2m top-center modular marble checkered floor tile with recessed grout, brass inlay, and center rosette medallion.
// Strictly grid-locked to 2.000m x 2.000m (alignMode: 'locked', no scale knob) for seamless multi-tile snapping.

export const meta = {
    id: 'marble_checkered_floor_tile',
    name: 'Marble Checkered Floor Tile',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_floor', 'tiling_floor'],
    sceneTags: ['marble', 'floor', 'tile', 'checkered', 'modular', 'palace', 'interior'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carrara_obsidian', options: ['carrara_obsidian', 'emerald_ivory', 'royal_burgundy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.16, min: 0.10, max: 0.24, step: 0.02 },
        hasBrassInlay: { type: 'boolean', group: 'structure', default: true },
        hasCenterMedallion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Carrara & Obsidian', values: { colorway: 'carrara_obsidian', accentColor: '', slabThickness: 0.16, hasBrassInlay: true, hasCenterMedallion: true, nightMode: false } },
        compact_min: { label: 'Minimal Thin Slab', values: { colorway: 'carrara_obsidian', accentColor: '', slabThickness: 0.10, hasBrassInlay: false, hasCenterMedallion: false, nightMode: false } },
        grand_max: { label: 'Grand Emerald Palace', values: { colorway: 'emerald_ivory', accentColor: '', slabThickness: 0.24, hasBrassInlay: true, hasCenterMedallion: true, nightMode: false } },
        night_or_state: { label: 'Lit Night Corridor', values: { colorway: 'carrara_obsidian', accentColor: '#FF9E2C', slabThickness: 0.18, hasBrassInlay: true, hasCenterMedallion: true, nightMode: true } },
        alt_silhouette: { label: 'Burgundy Border Tile', values: { colorway: 'royal_burgundy', accentColor: '#D4A24C', slabThickness: 0.14, hasBrassInlay: true, hasCenterMedallion: false, nightMode: false } }
    },
    relatedAssets: ['marble_fluted_wall_module', 'gilded_grand_stair_module', 'palace_arched_doorway_2m', 'ornate_balustrade_railing'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carrara_obsidian', 'emerald_ivory', 'royal_burgundy'], 'carrara_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.10, 0.24, 0.16);
    const hasBrassInlay = options.hasBrassInlay !== undefined ? Boolean(options.hasBrassInlay) : true;
    const hasCenterMedallion = options.hasCenterMedallion !== undefined ? Boolean(options.hasCenterMedallion) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, hasBrassInlay, hasCenterMedallion, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carrara_obsidian: { light: '#EDEAE2', dark: '#2A2F38', mortar: '#6D727A', subbase: '#4C525C', brass: '#D4A24C', glow: '#FF9E2C' },
        emerald_ivory: { light: '#F3EEE1', dark: '#244A3E', mortar: '#656D68', subbase: '#3F4B46', brass: '#D8AB54', glow: '#56E39F' },
        royal_burgundy: { light: '#F2E7DC', dark: '#5B252E', mortar: '#726564', subbase: '#4D4244', brass: '#C99642', glow: '#FFB84D' }
    };
    const pal = PALETTES[colorway] || PALETTES.carrara_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabH: slabThickness,
        gridN: 4,
        cellStep: 0.50,
        subTileSize: 0.486,
        subTileH: 0.028,
        groutRecess: 0.008,
        mortarH: 0.028,
        runnerH: 0.024,
        runnerW: 0.14,
        inlayW: 0.010,
        inlayH: 0.012,
        studSize: 0.048,
        studH: 0.014,
        rMedallionOuter: 0.25,
        rMedallionInner: 0.195,
        medallionBezelH: 0.018,
        medallionCoreH: 0.016
    });

    const subBaseTopY = -(L.groutRecess + L.mortarH);
    const subBaseH = Math.max(0.032, L.slabH - L.groutRecess - L.mortarH - L.runnerH);
    const subBaseBotY = subBaseTopY - subBaseH;
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

    const matMarbleLight = makeMat('mat_marble_light', 'stone_mineral', {
        color: pal.light, roughness: 0.26, metalness: 0.04,
        clearcoat: 0.35, clearcoatRoughness: 0.18,
        microTexture: true, microKind: 'stone', aoYRange: [-L.slabH, 0]
    });
    const matMarbleDark = makeMat('mat_marble_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.22, metalness: 0.06,
        clearcoat: 0.40, clearcoatRoughness: 0.16,
        microTexture: true, microKind: 'stone', aoYRange: [-L.slabH, 0]
    });
    const matMortar = makeMat('mat_mortar_grout', 'stone_mineral', {
        color: pal.mortar, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [-L.slabH, 0]
    });
    const matSubbase = makeMat('mat_floor_subbase', 'stone_mineral', {
        color: pal.subbase, roughness: 0.90, metalness: 0.03,
        microTexture: true, microKind: 'stone', aoYRange: [-L.slabH, 0]
    });
    const matBrass = makeMat('mat_brass_inlay', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_night_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('mat_medallion_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_compass', {
            bgColor: pal.dark, primaryColor: pal.light, accentColor: pal.brass, transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 512, roughness: 0.24, metalness: 0.32, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carrara_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_marble_light) matByName.mat_marble_light.color.set(p.light);
        if (matByName.mat_marble_dark) matByName.mat_marble_dark.color.set(p.dark);
        if (matByName.mat_mortar_grout) matByName.mat_mortar_grout.color.set(p.mortar);
        if (matByName.mat_floor_subbase) matByName.mat_floor_subbase.color.set(p.subbase);
        if (matByName.mat_brass_inlay) matByName.mat_brass_inlay.color.set(p.brass);
        if (matByName.mat_night_glow) {
            matByName.mat_night_glow.color.set(g);
            setDayEmissive(matByName.mat_night_glow, g, 0.18);
            setNightEmissive(matByName.mat_night_glow, g, 1.45);
        }
    });

    // Primary structural sub-base & recessed mortar bed locked flush to 2.000m x 2.000m
    const mortarGeo = makeRoundedBox(L.tileW, L.mortarH, L.tileD, 0.004, { segments: 1, smoothness: smoothVal, flatAxes: ['x', 'z'] });
    const mortarBed = markNamedPart(makeMesh('floor_mortar_bed', mortarGeo, matMortar));
    mortarBed.position.set(0, -L.groutRecess - L.mortarH * 0.5, 0);
    animGroup.add(mortarBed);
    mortarGeo.dispose();

    const subBaseGeo = makeRoundedBox(L.tileW, subBaseH, L.tileD, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x', 'z'] });
    const subBase = markNamedPart(makeMesh('floor_subbase_slab', subBaseGeo, matSubbase));
    subBase.position.set(0, subBaseTopY - subBaseH * 0.5, 0);
    animGroup.add(subBase);
    subBaseGeo.dispose();

    // Underside structural runner rails (inset from mating edges for clean stacking and 4-view detail)
    const runnerXGeo = makeRoundedBox(L.tileW - 0.12, L.runnerH, L.runnerW, 0.008, 1, smoothVal);
    const runnerZGeo = makeRoundedBox(L.runnerW, L.runnerH, L.tileD - 0.42, 0.008, 1, smoothVal);
    for (const [tag, zPos] of [['n', -0.78], ['s', 0.78]]) {
        const rail = markNamedPart(makeMesh(`floor_runner_${tag}`, runnerXGeo, matSubbase));
        rail.position.set(0, subBaseBotY - L.runnerH * 0.5, zPos);
        animGroup.add(rail);
    }
    for (const [tag, xPos] of [['w', -0.78], ['e', 0.78]]) {
        const rail = markNamedPart(makeMesh(`floor_runner_${tag}`, runnerZGeo, matSubbase));
        rail.position.set(xPos, subBaseBotY - L.runnerH * 0.5, 0);
        animGroup.add(rail);
    }
    runnerXGeo.dispose();
    runnerZGeo.dispose();

    // 4x4 sculpted checkered marble tiles (top surface strictly at y = 0.0)
    const subTileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.subTileSize, L.subTileH, L.subTileSize, 0.008, 1, smoothVal));
    for (let row = 0; row < L.gridN; row++) {
        const zCenter = -0.75 + row * L.cellStep;
        for (let col = 0; col < L.gridN; col++) {
            const xCenter = -0.75 + col * L.cellStep;
            const isLight = (row + col) % 2 === 0;
            const tileMesh = markNamedPart(makeMesh(
                `marble_tile_r${row}_c${col}`,
                subTileGeo,
                isLight ? matMarbleLight : matMarbleDark
            ));
            tileMesh.position.set(xCenter, -L.subTileH * 0.5, zCenter);
            animGroup.add(tileMesh);
        }
    }
    subTileGeo.dispose();

    // Secondary structure: recessed brass perimeter inlay bars & corner intersection studs
    if (hasBrassInlay) {
        const barSpan = 0.94;
        const barXGeo = bakeConvexEdgeHighlight(makeRoundedBox(barSpan, L.inlayH, L.inlayW, 0.002, 1, 2.5));
        const barZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.inlayW, L.inlayH, barSpan, 0.002, 1, 2.5));
        for (const [tag, zPos] of [['n', -0.50], ['s', 0.50]]) {
            const bar = markNamedPart(makeMesh(`brass_inlay_${tag}`, barXGeo, matBrass));
            bar.position.set(0, -0.002 - L.inlayH * 0.5, zPos);
            animGroup.add(bar);
        }
        for (const [tag, xPos] of [['w', -0.50], ['e', 0.50]]) {
            const bar = markNamedPart(makeMesh(`brass_inlay_${tag}`, barZGeo, matBrass));
            bar.position.set(xPos, -0.002 - L.inlayH * 0.5, 0);
            animGroup.add(bar);
        }
        barXGeo.dispose();
        barZGeo.dispose();

        const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.studSize, L.studH, L.studSize, 0.004, 1, 2.6));
        const pipGeo = new THREE.CylinderGeometry(0.011, 0.013, 0.008, 8);
        const studCoords = [[-0.50, -0.50], [0.50, -0.50], [-0.50, 0.50], [0.50, 0.50]];
        for (let i = 0; i < studCoords.length; i++) {
            const [sx, sz] = studCoords[i];
            const stud = markNamedPart(makeMesh(`brass_stud_${i + 1}`, studGeo, matBrass));
            stud.position.set(sx, 0.006 - L.studH * 0.5, sz);
            stud.rotation.y = Math.PI * 0.25;
            animGroup.add(stud);

            const pip = makeMesh(`night_pip_${i + 1}`, pipGeo, matGlow, false);
            pip.position.set(sx, 0.005, sz);
            animGroup.add(pip);
        }
        studGeo.dispose();
        pipGeo.dispose();
    }

    // Tertiary hero focal point: octagonal inlaid brass bezel + stone compass medallion
    if (hasCenterMedallion) {
        const octOuter = [];
        const octHole = [];
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
            octOuter.push([Math.cos(ang) * L.rMedallionOuter, Math.sin(ang) * L.rMedallionOuter]);
            octHole.push([Math.cos(ang) * (L.rMedallionInner + 0.006), Math.sin(ang) * (L.rMedallionInner + 0.006)]);
        }
        const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octOuter, L.medallionBezelH, 0.004, {
            axis: 'y', cornerRadius: 0.010, holes: [octHole]
        }));
        const bezel = markNamedPart(makeMesh('medallion_bezel', bezelGeo, matBrass));
        bezel.position.set(0, 0.008 - L.medallionBezelH * 0.5, 0);
        animGroup.add(bezel);
        bezelGeo.dispose();

        const coreGeo = new THREE.CylinderGeometry(L.rMedallionInner, L.rMedallionInner, L.medallionCoreH, 16);
        const coreDisc = markNamedPart(makeMesh('medallion_core_disc', coreGeo, matMarbleDark));
        coreDisc.position.set(0, 0.006 - L.medallionCoreH * 0.5, 0);
        animGroup.add(coreDisc);
        coreGeo.dispose();

        mountSurfaceDecal('medallion_crest_decal', coreDisc, decalCrestMat, [L.rMedallionInner * 1.72, L.rMedallionInner * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_floor'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_floor'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_floor_slab', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}