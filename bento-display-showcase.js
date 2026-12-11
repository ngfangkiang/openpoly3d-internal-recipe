// Asset: bento_display_showcase | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Modular Bento Grid Web3D Showcase with 4 asymmetric tactile UI tiles, orbiting ring & telemetry plinth.
// Rig: handheld_showcase (core_pivot + optional ring_1_pivot + label_anchor socket) | Align: auto-bottom.

export const meta = {
    id: 'bento_display_showcase',
    name: 'Bento Display Showcase',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'bento_display'],
    sceneTags: ['ui', 'bento', 'display', 'showcase', 'saas', 'dashboard', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apple_frost', options: ['apple_frost', 'obsidian_pro', 'walnut_studio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.16, max: 0.24, step: 0.02 },
        barCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apple Frost Bento',
            values: { colorway: 'apple_frost', accentColor: '', extrudeDepth: 0.18, barCount: 4, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Minimal Board',
            values: { colorway: 'apple_frost', accentColor: '', extrudeDepth: 0.16, barCount: 3, hasOrbitRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Obsidian Pro Max',
            values: { colorway: 'obsidian_pro', accentColor: '', extrudeDepth: 0.24, barCount: 5, hasOrbitRing: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Telemetry Bento',
            values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', extrudeDepth: 0.20, barCount: 4, hasOrbitRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Walnut Studio Deck',
            values: { colorway: 'walnut_studio', accentColor: '#FF9E2C', extrudeDepth: 0.22, barCount: 5, hasOrbitRing: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['kpi_floating_cards', 'glass_toggle_switch_icon', 'modular_analytics_cube', 'minimal_product_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apple_frost', 'obsidian_pro', 'walnut_studio'], 'apple_frost');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.24, 0.18);
    const barCount = clampInt(options.barCount, 3, 5, 4);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, barCount, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        apple_frost: {
            frame: '#DCE4EC',
            tile: '#F3F6FA',
            metal: '#9BA8B8',
            plinth: '#262B35',
            accentMat: '#2F6FD6',
            glow: '#00E5FF',
            screenBg: '#121824'
        },
        obsidian_pro: {
            frame: '#3A414E',
            tile: '#2B313D',
            metal: '#B8C4D0',
            plinth: '#1D212A',
            accentMat: '#4D8BFF',
            glow: '#00E5FF',
            screenBg: '#0E131D'
        },
        walnut_studio: {
            frame: '#9C6B3F',
            tile: '#F5EDE1',
            metal: '#D4A24C',
            plinth: '#2E2622',
            accentMat: '#3B8C5A',
            glow: '#FF9E2C',
            screenBg: '#1A1614'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apple_frost;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        barCount,
        hasOrbitRing,
        plinthW: 0.94 * S,
        plinthH: 0.14 * S,
        plinthD: 0.54 * S,
        pylonH: 0.20 * S,
        pylonOffsetX: 0.28 * S,
        boardW: 1.04 * S,
        boardH: 0.72 * S,
        boardD: extrudeDepth * S,
        boardY: (0.14 + 0.20 + 0.36) * S,
        tileD: 0.044 * S,
        rDial: 0.072 * S,
        rOrbit: 0.72 * S,
        rNode: 0.036 * S,
        rStud: 0.017 * S
    });

    const matFrame = makeMat('mat_bento_frame', 'primary_surface', {
        color: pal.frame,
        roughness: colorway === 'walnut_studio' ? 0.68 : 0.28,
        metalness: colorway === 'walnut_studio' ? 0.04 : 0.14,
        hdrClearcoat: colorway === 'walnut_studio' ? 0.20 : 0.65,
        ...(colorway === 'walnut_studio' ? { microKind: 'wood' } : {})
    });
    const matTile = makeMat('mat_bento_tile', 'primary_surface', {
        color: pal.tile,
        roughness: 0.42,
        metalness: 0.06,
        hdrClearcoat: 0.35
    });
    const matMetal = makeMat('mat_bento_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_bento_plinth', 'secondary_trim', {
        color: pal.plinth,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matAccent = makeMat('mat_bento_accent', 'cloth_accent', {
        color: pal.accentMat,
        roughness: 0.34,
        metalness: 0.18,
        hdrClearcoat: 0.50
    });
    const matGlass = makeMat('mat_bento_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.10,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bento_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apple_frost;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bento_frame) matByName.mat_bento_frame.color.set(p.frame);
        if (matByName.mat_bento_tile) matByName.mat_bento_tile.color.set(p.tile);
        if (matByName.mat_bento_metal) matByName.mat_bento_metal.color.set(p.metal);
        if (matByName.mat_bento_plinth) matByName.mat_bento_plinth.color.set(p.plinth);
        if (matByName.mat_bento_accent) matByName.mat_bento_accent.color.set(p.accentMat);
        if (matByName.mat_bento_glow) {
            matByName.mat_bento_glow.color.set(g);
            setDayEmissive(matByName.mat_bento_glow, g, 0.35);
            setNightEmissive(matByName.mat_bento_glow, g, 1.45);
        }
    });

    // 1. Plinth Foundation, Feet, Trim & Front Telemetry Plaque
    const plinth = markNamedPart(makeMesh(
        'bento_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTrim = makeMesh(
        'bento_plinth_trim',
        makeRoundedBox(L.plinthW - 0.08 * S, 0.022 * S, L.plinthD - 0.08 * S, 0.010 * S, 2, roleProfile.smoothness),
        matMetal
    );
    plinthTrim.position.set(0, L.plinthH + 0.005 * S, 0);
    animGroup.add(plinthTrim);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`bento_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'bento_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.088 * S, 0.040 * S, 0.012 * S, 2, 2.6),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_bento_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.screenBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(46, h * 0.5, 16, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('BENTO UI // 3D', 82, h * 0.50, w - 110);
        ctx2d.fillStyle = '#8FA4BC';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('MODULAR DISPLAY SHOWCASE', 84, h * 0.78, w - 110);
    }, {
        width: 512, height: 144,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    mountSurfaceDecal('bento_plaque_face', plaqueHousing, matPlaqueDecal, [0.31 * S, 0.064 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Twin Support Pylons & Rear Structural Spine
    const pylonGeo = makeRoundedBox(0.088 * S, L.pylonH + 0.05 * S, 0.11 * S, 0.020 * S, 2, roleProfile.smoothness);
    const collarGeo = makeRoundedBox(0.13 * S, 0.028 * S, 0.15 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pylon = makeMesh(`bento_pylon_${tag}`, pylonGeo, matMetal);
        pylon.position.set(sx * L.pylonOffsetX, L.plinthH + L.pylonH * 0.5, 0);
        const colBot = makeMesh(`bento_pylon_collar_bot_${tag}`, collarGeo, matFrame);
        colBot.position.set(sx * L.pylonOffsetX, L.plinthH + 0.024 * S, 0);
        const colTop = makeMesh(`bento_pylon_collar_top_${tag}`, collarGeo, matFrame);
        colTop.position.set(sx * L.pylonOffsetX, L.plinthH + L.pylonH - 0.008 * S, 0);
        animGroup.add(pylon, colBot, colTop);
    }
    pylonGeo.dispose();
    collarGeo.dispose();

    makeStrutBetween(
        'bento_rear_spine',
        [0, L.plinthH + 0.01 * S, -L.plinthD * 0.34],
        [0, L.boardY - 0.10 * S, -L.boardD * 0.42],
        [0.036 * S, 0.028 * S],
        matMetal,
        { embed: 0.022 * S, radialSeg: 10, parent: animGroup }
    );

    // 3. Main Bento Display Chassis (3-Layer Sandwich)
    const chassisFrame = markNamedPart(makeMesh(
        'bento_chassis_frame',
        makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.062 * S, 3, 2.6),
        matFrame
    ));
    chassisFrame.position.set(0, L.boardY, 0);
    animGroup.add(chassisFrame);

    const chassisCavity = markNamedPart(makeMesh(
        'bento_chassis_cavity',
        makeRecessedPanel(L.boardW * 0.90, L.boardH * 0.86, 0.046 * S, 0.024 * S, 0.028 * S, 0.008 * S),
        matPlinth
    ));
    chassisCavity.position.set(0, L.boardY, L.boardD * 0.5 - 0.014 * S);
    animGroup.add(chassisCavity);

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const sideRail = makeMesh(
            `bento_side_rail_${sideTag}`,
            makeRoundedBox(0.032 * S, L.boardH * 0.54, 0.056 * S, 0.010 * S, 2, roleProfile.smoothness),
            matMetal
        );
        sideRail.position.set(sx * (L.boardW * 0.5 + 0.010 * S), L.boardY, 0);
        animGroup.add(sideRail);

        for (const sy of [-1, 1]) {
            const stud = makeMesh(`bento_corner_stud_${sideTag}_${sy > 0 ? 't' : 'b'}`, studGeo, matMetal);
            stud.position.set(sx * (L.boardW * 0.46), L.boardY + sy * (L.boardH * 0.44), L.boardD * 0.5 + 0.002 * S);
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    // Tactile asymmetric side toggle buttons (+X edge)
    for (let i = 0; i < 2; i++) {
        const btn = makeMesh(
            `bento_side_toggle_${i + 1}`,
            makeRoundedBox(0.024 * S, 0.058 * S, 0.030 * S, 0.008 * S, 2, 2.5),
            i === 0 ? matAccent : matMetal
        );
        btn.position.set(L.boardW * 0.5 + 0.022 * S, L.boardY + (0.14 - i * 0.09) * S, 0.012 * S);
        animGroup.add(btn);
    }

    // 4. Asymmetric 4-Tile Bento Grid Inside Front Cavity
    const tileZ = L.boardD * 0.5 + 0.006 * S;

    // Tile A (Top-Left Large KPI Bar Chart Card)
    const tileChart = markNamedPart(makeMesh(
        'bento_tile_chart',
        makeRoundedBox(0.50 * S, 0.32 * S, L.tileD, 0.028 * S, 3, 2.6),
        matTile
    ));
    tileChart.position.set(-0.175 * S, L.boardY + 0.115 * S, tileZ);
    animGroup.add(tileChart);

    const chartWell = makeMesh(
        'bento_chart_well',
        makeRecessedPanel(0.43 * S, 0.18 * S, 0.024 * S, 0.014 * S, 0.016 * S, 0.005 * S),
        matPlinth
    );
    chartWell.position.set(-0.175 * S, L.boardY + 0.078 * S, tileZ + L.tileD * 0.5 - 0.006 * S);
    animGroup.add(chartWell);

    const matChartHeader = makeCanvasDecal('mat_bento_chart_header', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.screenBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(14, 18, 12, h - 36);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.fillText('VELOCITY +42%', 44, h * 0.64, w - 64);
    }, {
        width: 512, height: 112,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    mountSurfaceDecal('bento_chart_header_face', tileChart, matChartHeader, [0.40 * S, 0.072 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.105 * S], parent: animGroup
    });

    const barHeights = [0.055, 0.088, 0.072, 0.125, 0.145];
    const barSpanW = 0.34 * S;
    const barStepX = barCount > 1 ? barSpanW / (barCount - 1) : 0;
    const barW = Math.min(0.052 * S, (barSpanW / barCount) * 0.68);
    for (let i = 0; i < barCount; i++) {
        const bh = barHeights[i % barHeights.length] * S;
        const isPeak = i === barCount - 1;
        const bx = -0.175 * S - barSpanW * 0.5 + i * barStepX;
        const by = L.boardY + 0.008 * S + bh * 0.5;
        const barMesh = makeMesh(
            `bento_chart_bar_${i + 1}`,
            makeRoundedBox(barW, bh, 0.032 * S, 0.008 * S, 2, 2.5),
            isPeak ? matGlow : matAccent
        );
        barMesh.position.set(bx, by, tileZ + L.tileD * 0.5 + 0.012 * S);
        animGroup.add(barMesh);
    }

    // Tile B (Top-Right Square Hero Core Gem Card + core_pivot)
    const tileCore = markNamedPart(makeMesh(
        'bento_tile_core',
        makeRoundedBox(0.32 * S, 0.32 * S, L.tileD, 0.028 * S, 3, 2.6),
        matTile
    ));
    tileCore.position.set(0.265 * S, L.boardY + 0.115 * S, tileZ);
    animGroup.add(tileCore);

    const coreBay = makeMesh(
        'bento_core_bay',
        makeRecessedPanel(0.24 * S, 0.24 * S, 0.026 * S, 0.018 * S, 0.018 * S, 0.006 * S),
        matPlinth
    );
    coreBay.position.set(0.265 * S, L.boardY + 0.115 * S, tileZ + L.tileD * 0.5 - 0.006 * S);
    animGroup.add(coreBay);

    const corePivot = markNamedPart(mountPivotAtLocal(
        'core_pivot',
        animGroup,
        [0.265 * S, L.boardY + 0.115 * S, tileZ + L.tileD * 0.5 + 0.044 * S],
        {
            role: 'energy_core',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
        }
    ));
    const coreGem = makeMesh(
        'bento_core_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0))),
        matGlow,
        false
    );
    const coreGimbalGeo = new THREE.TorusGeometry(0.092 * S, 0.010 * S, 8, 24);
    const coreGimbal = makeMesh('bento_core_gimbal', coreGimbalGeo, matMetal);
    coreGimbal.rotation.set(0.55, 0.25, 0);
    corePivot.add(coreGem, coreGimbal);
    coreGimbalGeo.dispose();

    // Tile C (Bottom-Left Compact Radial Gauge Card)
    const tileDial = markNamedPart(makeMesh(
        'bento_tile_dial',
        makeRoundedBox(0.32 * S, 0.21 * S, L.tileD, 0.026 * S, 3, 2.6),
        matTile
    ));
    tileDial.position.set(-0.265 * S, L.boardY - 0.175 * S, tileZ);
    animGroup.add(tileDial);

    const dialBezelGeo = makeLatheProfile([
        [0, 0],
        [L.rDial, 0],
        [L.rDial, 0.018 * S],
        [L.rDial * 0.86, 0.026 * S],
        [0, 0.026 * S]
    ], 24);
    dialBezelGeo.rotateX(Math.PI * 0.5);
    const dialBezel = makeMesh('bento_dial_bezel', dialBezelGeo, matMetal);
    dialBezel.position.set(-0.265 * S, L.boardY - 0.175 * S, tileZ + L.tileD * 0.5 - 0.006 * S);
    animGroup.add(dialBezel);

    const matDialDecal = makeCanvasDecal('mat_bento_dial_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.screenBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#334155';
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.36, -Math.PI * 0.75, Math.PI * 0.42);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('94%', cx, cy + 22, w * 0.58);
    }, {
        width: 256, height: 256,
        clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    const dialCapD = L.rDial * 1.56;
    mountSurfaceDecal('bento_dial_face', dialBezel, matDialDecal, [dialCapD, dialCapD], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Tile D (Bottom-Right Wide Interactive Action Deck + Frosted Glass Bar)
    const tileDeck = markNamedPart(makeMesh(
        'bento_tile_deck',
        makeRoundedBox(0.50 * S, 0.21 * S, L.tileD, 0.026 * S, 3, 2.6),
        matTile
    ));
    tileDeck.position.set(0.175 * S, L.boardY - 0.175 * S, tileZ);
    animGroup.add(tileDeck);

    const deckGlass = makeMesh(
        'bento_deck_glass_strip',
        makeRoundedBox(0.42 * S, 0.056 * S, 0.018 * S, 0.008 * S, 2, 2.5),
        matGlass,
        false
    );
    deckGlass.position.set(0.175 * S, L.boardY - 0.125 * S, tileZ + L.tileD * 0.5 + 0.008 * S);
    animGroup.add(deckGlass);

    const pillGeo = makeRoundedBox(0.115 * S, 0.058 * S, 0.028 * S, 0.014 * S, 2, 2.6);
    for (let i = 0; i < 3; i++) {
        const pillMat = i === 0 ? matAccent : (i === 1 ? matMetal : matGlow);
        const pill = makeMesh(`bento_deck_pill_${i + 1}`, pillGeo, pillMat);
        pill.position.set(0.035 * S + i * 0.140 * S, L.boardY - 0.210 * S, tileZ + L.tileD * 0.5 + 0.008 * S);
        animGroup.add(pill);
    }
    pillGeo.dispose();

    // 5. Rear (-Z) Cooling Bay, Louver Fins, I/O Block & Top-Edge Details
    const rearVent = markNamedPart(makeMesh(
        'bento_rear_vent',
        makeRecessedPanel(L.boardW * 0.64, L.boardH * 0.44, 0.042 * S, 0.026 * S, 0.026 * S, 0.006 * S),
        matPlinth
    ));
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.boardY + 0.04 * S, -L.boardD * 0.5 + 0.014 * S);
    animGroup.add(rearVent);

    const finGeo = makeRoundedBox(L.boardW * 0.54, 0.018 * S, 0.024 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`bento_rear_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(0, L.boardY + (0.125 - i * 0.056) * S, -L.boardD * 0.5 + 0.004 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearIoBlock = makeMesh(
        'bento_rear_io_block',
        makeRoundedBox(0.24 * S, 0.11 * S, 0.036 * S, 0.010 * S, 2, 2.5),
        matMetal
    );
    rearIoBlock.position.set(0, L.boardY - 0.21 * S, -L.boardD * 0.5 - 0.006 * S);
    animGroup.add(rearIoBlock);

    const topLedBar = makeMesh(
        'bento_top_led_bar',
        makeRoundedBox(0.30 * S, 0.018 * S, 0.026 * S, 0.006 * S, 2, 2.5),
        matGlow
    );
    topLedBar.position.set(0, L.boardY + L.boardH * 0.5 + 0.004 * S, 0);
    animGroup.add(topLedBar);

    const lugGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.068 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`bento_top_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matMetal);
        lug.position.set(sx * 0.30 * S, L.boardY + L.boardH * 0.5 + 0.006 * S, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 6. Optional Orbital Accent Ring (ring_1_pivot)
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.boardY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.6 }
        }));
        const ringTiltGroup = new THREE.Group();
        ringTiltGroup.name = 'bento_orbit_tilt_offset';
        ringTiltGroup.rotation.set(Math.PI * 0.5 + 0.32, 0, 0.18);
        ringPivot.add(ringTiltGroup);

        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.018 * S, 8, 36);
        const ringMesh = makeMesh('bento_orbit_ring', ringGeo, matMetal);
        ringGeo.dispose();

        const nodeGeo = new THREE.SphereGeometry(L.rNode, 12, 10);
        const orbitNode = makeMesh('bento_orbit_node', nodeGeo, matGlow, false);
        orbitNode.position.set(L.rOrbit, 0, 0);
        nodeGeo.dispose();

        ringTiltGroup.add(ringMesh, orbitNode);
    }

    // 7. Standard Showcase Socket & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.boardY + L.boardH * 0.5 + 0.14 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(plinth, { name: 'col_bento_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(chassisFrame, { name: 'col_bento_board', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}