// Asset: modular_glass_wall_corner | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m x 2.000m L-shaped architectural glass curtain-wall corner (flat mating ends at x=+1.0, z=+1.0, recessed glazing, mullions, louvers, cove LED).
// Rig: static_diorama | alignMode: locked | snap_left/snap_right/wall_mount | dual L-arm colliders.

export const meta = {
    id: 'modular_glass_wall_corner',
    name: 'Modular Glass Wall Corner',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'corner_turn_90', 'tiling_wall', 'curtain_glazing'],
    sceneTags: ['modular', 'glass', 'wall', 'corner', 'architecture', 'modern', 'building'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_glass', options: ['obsidian_glass', 'arctic_studio', 'bronze_pavilion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        mullionBays: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasSunLouvers: { type: 'boolean', group: 'structure', default: true },
        topTrimStyle: { type: 'select', group: 'structure', default: 'parapet_cap', options: ['parapet_cap', 'floating_canopy', 'minimal_coping'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Curtain Corner',
            values: { colorway: 'obsidian_glass', accentColor: '', wallHeight: 3.0, mullionBays: 2, hasSunLouvers: true, topTrimStyle: 'parapet_cap', nightMode: false }
        },
        compact_min: {
            label: 'Compact Single-Bay Corner',
            values: { colorway: 'arctic_studio', accentColor: '', wallHeight: 2.6, mullionBays: 1, hasSunLouvers: false, topTrimStyle: 'minimal_coping', nightMode: false }
        },
        grand_max: {
            label: 'Grand Atrium Glass Corner',
            values: { colorway: 'bronze_pavilion', accentColor: '', wallHeight: 3.4, mullionBays: 3, hasSunLouvers: true, topTrimStyle: 'floating_canopy', nightMode: false }
        },
        night_or_state: {
            label: 'Illuminated Night Pavilion',
            values: { colorway: 'obsidian_glass', accentColor: '#00E5FF', wallHeight: 3.0, mullionBays: 2, hasSunLouvers: true, topTrimStyle: 'floating_canopy', nightMode: true }
        },
        alt_silhouette: {
            label: 'Arctic Studio Gallery',
            values: { colorway: 'arctic_studio', accentColor: '#FF9E2C', wallHeight: 3.2, mullionBays: 3, hasSunLouvers: false, topTrimStyle: 'parapet_cap', nightMode: false }
        }
    },
    relatedAssets: ['modular_glass_wall_straight', 'modular_glass_sliding_door', 'modular_glass_wall_t_junction', 'modular_atrium_floor_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_glass', 'arctic_studio', 'bronze_pavilion'], 'obsidian_glass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const mullionBays = clampInt(options.mullionBays, 1, 3, 2);
    const hasSunLouvers = options.hasSunLouvers !== undefined ? Boolean(options.hasSunLouvers) : true;
    const topTrimStyle = pick(options.topTrimStyle, ['parapet_cap', 'floating_canopy', 'minimal_coping'], 'parapet_cap');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, mullionBays, hasSunLouvers, topTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_glass: {
            stone: '#666E7A',
            frame: '#2F3640',
            panel: '#47505E',
            hardware: '#B8C4D0',
            glass: '#8FD3F4',
            led: '#00E5FF',
            plaqueBg: '#232A33',
            plaqueFg: '#E6F1FA'
        },
        arctic_studio: {
            stone: '#C9D0D8',
            frame: '#5A6573',
            panel: '#E5EBF2',
            hardware: '#C6D2DE',
            glass: '#AEE4FA',
            led: '#FF9E2C',
            plaqueBg: '#39424E',
            plaqueFg: '#FFF6E5'
        },
        bronze_pavilion: {
            stone: '#8D8276',
            frame: '#4F3F34',
            panel: '#6E5C4E',
            hardware: '#D4A24C',
            glass: '#9CD8D4',
            led: '#FF9E2C',
            plaqueBg: '#332820',
            plaqueFg: '#F5E4C8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_glass;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        wallSpan: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        wingCenter: -0.85,
        wingLen: 1.70,
        wingMid: 0.15,
        dadoH: 0.44,
        corniceH: 0.24,
        copingH: topTrimStyle === 'parapet_cap' ? 0.064 : (topTrimStyle === 'floating_canopy' ? 0.054 : 0.032),
        glassH: wallHeight - 0.44 - 0.24,
        transomY: 0.44 + (wallHeight - 0.44 - 0.24) * 0.68,
        mullionW: 0.054,
        mullionD: 0.18,
        transomH: 0.056,
        transomD: 0.13,
        glassThick: 0.024,
        louverDrop: 0.26,
        smooth: roleProfile.smoothness || 2.5
    });

    const headerBodyH = L.corniceH - L.copingH;
    const headerBodyY = L.wallH - L.corniceH + headerBodyH * 0.5;
    const copingY = L.wallH - L.copingH * 0.5;
    const shaftY = L.dadoH + L.glassH * 0.5;

    const matStone = makeMat('mat_glasswall_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matFrame = makeMat('mat_glasswall_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoYRange: [0, L.wallH]
    });
    const matPanel = makeMat('mat_glasswall_panel', 'primary_surface', {
        color: pal.panel,
        roughness: 0.52,
        metalness: 0.08,
        microKind: 'panel_lines',
        aoYRange: [0, L.wallH]
    });
    const matHardware = makeMat('mat_glasswall_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_glasswall_glazing', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.36,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matLed = makeMat('mat_glasswall_led', 'emissive_core', {
        color: ledHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: ledHex,
        emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.24,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_glasswall_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = ledHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = ledHex;
        ctx.fillRect(26, 30, 14, h - 60);
        ctx.fillStyle = pal.plaqueFg;
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('MOD-C90', 58, h * 0.36, w - 84);
        ctx.font = '600 24px sans-serif';
        ctx.fillStyle = '#9FB3C8';
        ctx.fillText('TEMPERED GLAZING', 58, h * 0.68, w - 84);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_glass;
        const glow = rHex(applied.accentColor, p.led);
        if (matByName.mat_glasswall_stone) matByName.mat_glasswall_stone.color.set(p.stone);
        if (matByName.mat_glasswall_frame) matByName.mat_glasswall_frame.color.set(p.frame);
        if (matByName.mat_glasswall_panel) matByName.mat_glasswall_panel.color.set(p.panel);
        if (matByName.mat_glasswall_hardware) matByName.mat_glasswall_hardware.color.set(p.hardware);
        if (matByName.mat_glasswall_glazing) matByName.mat_glasswall_glazing.color.set(p.glass);
        if (matByName.mat_glasswall_led) {
            matByName.mat_glasswall_led.color.set(glow);
            setDayEmissive(matByName.mat_glasswall_led, glow, 0.24);
            setNightEmissive(matByName.mat_glasswall_led, glow, 1.65);
        }
    });

    // ---- 1. Structural 90-Degree Corner Column (x in [-1.000, -0.700], z in [-1.000, -0.700]) ----
    const cornerDado = markNamedPart(makeMesh(
        'corner_dado',
        makeRoundedBox(L.wallD, L.dadoH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matStone
    ));
    cornerDado.position.set(L.wingCenter, L.dadoH * 0.5, L.wingCenter);
    animGroup.add(cornerDado);

    const cornerShaft = markNamedPart(makeMesh(
        'corner_col_shaft',
        makeRoundedBox(L.wallD, L.glassH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matFrame
    ));
    cornerShaft.position.set(L.wingCenter, shaftY, L.wingCenter);
    animGroup.add(cornerShaft);

    const cornerHeader = markNamedPart(makeMesh(
        'corner_col_header',
        makeRoundedBox(L.wallD, headerBodyH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matStone
    ));
    cornerHeader.position.set(L.wingCenter, headerBodyY, L.wingCenter);
    animGroup.add(cornerHeader);

    const cornerCap = markNamedPart(makeMesh(
        'corner_col_cap',
        makeRoundedBox(L.wallD + 0.012, L.copingH, L.wallD + 0.012, 0.008, { segments: 1, smoothness: L.smooth }),
        matPanel
    ));
    cornerCap.position.set(L.wingCenter + 0.008, copingY, L.wingCenter + 0.008);
    animGroup.add(cornerCap);

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallD + 0.016, 0.042, L.wallD + 0.016, 0.008, 1, L.smooth));
    const cornerCollarBot = makeMesh('corner_collar_bot', collarGeo, matHardware);
    cornerCollarBot.position.set(L.wingCenter + 0.010, L.dadoH + 0.021, L.wingCenter + 0.010);
    const cornerCollarTop = makeMesh('corner_collar_top', collarGeo, matHardware);
    cornerCollarTop.position.set(L.wingCenter + 0.010, L.wallH - L.corniceH - 0.021, L.wingCenter + 0.010);
    animGroup.add(cornerCollarBot, cornerCollarTop);
    collarGeo.dispose();

    const cornerBeacon = markNamedPart(makeMesh(
        'corner_status_beacon',
        makeRoundedBox(0.036, 0.14, 0.036, 0.006, 1, 2.4),
        matLed,
        false
    ));
    cornerBeacon.position.set(-0.692, L.transomY, -0.692);
    animGroup.add(cornerBeacon);

    mountSurfaceDecal('corner_plaque_decal', cornerShaft, matPlaqueDecal, [0.22, 0.11], {
        face: '+z',
        surfaceOffset: 0.0045,
        offsetUV: [0, -0.18],
        conformToSurface: 'auto'
    });

    // ---- 2. Helper to Author Symmetrical Curtain-Wall Wings (Wing A along +X, Wing B along +Z) ----
    const wingAColliderNodes = [cornerDado, cornerShaft, cornerHeader];
    const wingBColliderNodes = [];

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, 0.046, 0.048, 0.008, 1, 2.4));

    function buildCurtainWing(axisTag) {
        const isX = axisTag === 'a';
        const colliderList = isX ? wingAColliderNodes : wingBColliderNodes;
        const flatAxis = isX ? ['x', 'z'] : ['x', 'z'];

        const setPos = (mesh, along, y, cross) => {
            if (isX) mesh.position.set(along, y, cross);
            else mesh.position.set(cross, y, along);
        };
        const makeAxisBox = (lenAlong, h, thickCross, r, opts) => {
            if (isX) return makeRoundedBox(lenAlong, h, thickCross, r, opts);
            return makeRoundedBox(thickCross, h, lenAlong, r, opts);
        };

        // Dado Plinth Base (flush at mating end +1.000)
        const dado = markNamedPart(makeMesh(
            `wall_dado_${axisTag}`,
            makeAxisBox(L.wingLen, L.dadoH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: flatAxis }),
            matStone
        ));
        setPos(dado, L.wingMid, L.dadoH * 0.5, L.wingCenter);
        animGroup.add(dado);
        colliderList.push(dado);

        // Brushed Steel Interior Kickplate (inset from mating end by 8mm)
        const kick = makeMesh(
            `wall_kickplate_${axisTag}`,
            makeAxisBox(L.wingLen - 0.016, 0.095, 0.014, 0.004, 1, 2.4),
            matHardware
        );
        setPos(kick, L.wingMid, 0.052, -0.693);
        animGroup.add(kick);

        // Interior Beveled Sill Ledge
        const sill = makeMesh(
            `wall_sill_${axisTag}`,
            bakeConvexEdgeHighlight(makeAxisBox(L.wingLen - 0.012, 0.042, L.wallD + 0.014, 0.008, 1, L.smooth)),
            matPanel
        );
        setPos(sill, L.wingMid, L.dadoH + 0.021, L.wingCenter + 0.009);
        animGroup.add(sill);

        // Exterior Architectural Reveal Fascia Band (inset 4mm inside -1.000 plane)
        const extFascia = makeMesh(
            `ext_fascia_${axisTag}`,
            makeAxisBox(L.wingLen - 0.016, 0.068, 0.016, 0.004, 1, 2.4),
            matPanel
        );
        setPos(extFascia, L.wingMid, L.dadoH - 0.05, -0.990);
        animGroup.add(extFascia);

        // Top Header Structural Beam (flush at mating end +1.000)
        const header = markNamedPart(makeMesh(
            `wall_header_${axisTag}`,
            makeAxisBox(L.wingLen, headerBodyH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: flatAxis }),
            matStone
        ));
        setPos(header, L.wingMid, headerBodyY, L.wingCenter);
        animGroup.add(header);
        colliderList.push(header);

        // Top Trim Variation
        if (topTrimStyle === 'parapet_cap') {
            const cap = markNamedPart(makeMesh(
                `wall_coping_${axisTag}`,
                bakeConvexEdgeHighlight(makeAxisBox(L.wingLen - 0.008, L.copingH, L.wallD + 0.016, 0.008, 1, L.smooth)),
                matPanel
            ));
            setPos(cap, L.wingMid - 0.002, copingY, L.wingCenter + 0.010);
            animGroup.add(cap);
        } else if (topTrimStyle === 'floating_canopy') {
            const canopy = markNamedPart(makeMesh(
                `wall_canopy_${axisTag}`,
                bakeConvexEdgeHighlight(makeAxisBox(L.wingLen - 0.016, L.copingH, L.wallD + 0.30, 0.010, 1, L.smooth)),
                matPanel
            ));
            setPos(canopy, L.wingMid - 0.004, copingY, L.wingCenter + 0.152);
            animGroup.add(canopy);

            for (const [ti, tAlong] of [[-0.25], [0.68]].entries()) {
                const pA = isX
                    ? [tAlong[0], L.wallH - L.corniceH - 0.18, -0.71]
                    : [-0.71, L.wallH - L.corniceH - 0.18, tAlong[0]];
                const pB = isX
                    ? [tAlong[0], copingY - 0.01, -0.44]
                    : [-0.44, copingY - 0.01, tAlong[0]];
                makeStrutBetween(`canopy_tierod_${axisTag}_${ti + 1}`, pA, pB, 0.014, matHardware, { embed: 0.018, radialSeg: 8, parent: animGroup });
            }
        } else {
            const slimCap = markNamedPart(makeMesh(
                `wall_coping_${axisTag}`,
                makeAxisBox(L.wingLen - 0.008, L.copingH, L.wallD - 0.016, 0.006, 1, L.smooth),
                matFrame
            ));
            setPos(slimCap, L.wingMid - 0.002, copingY, L.wingCenter);
            animGroup.add(slimCap);
        }

        // End Jamb Frame at Mating Boundary (+0.97)
        const endJamb = makeMesh(
            `end_jamb_${axisTag}`,
            makeAxisBox(0.058, L.glassH - 0.008, L.wallD - 0.04, 0.006, { segments: 1, smoothness: L.smooth, flatAxes: isX ? ['x'] : ['z'] }),
            matFrame
        );
        setPos(endJamb, 0.971, shaftY, L.wingCenter);
        animGroup.add(endJamb);

        // Recessed Tempered Glass Curtain Panel
        const glassPane = markNamedPart(makeMesh(
            `glass_pane_${axisTag}`,
            makeAxisBox(L.wingLen - 0.06, L.glassH - 0.024, L.glassThick, 0.003, 1, 2.0),
            matGlass,
            false
        ));
        setPos(glassPane, L.wingMid - 0.025, shaftY, L.wingCenter);
        animGroup.add(glassPane);

        // Horizontal Architectural Transom Rail
        const transom = markNamedPart(makeMesh(
            `transom_rail_${axisTag}`,
            bakeConvexEdgeHighlight(makeAxisBox(L.wingLen - 0.05, L.transomH, L.transomD, 0.008, 1, L.smooth)),
            matFrame
        ));
        setPos(transom, L.wingMid - 0.025, L.transomY, L.wingCenter);
        animGroup.add(transom);

        // Linear Architectural Cove LED Strip under Interior Header Soffit
        const coveLed = markNamedPart(makeMesh(
            `cove_led_${axisTag}`,
            makeAxisBox(L.wingLen - 0.08, 0.020, 0.022, 0.004, 1, 2.2),
            matLed,
            false
        ));
        setPos(coveLed, L.wingMid - 0.02, L.wallH - L.corniceH - 0.014, -0.718);
        animGroup.add(coveLed);

        // Dynamic Vertical Mullions (driven by mullionBays structure knob)
        const innerSpan = L.wingLen - 0.058;
        const startAlong = -0.70;
        for (let m = 1; m < mullionBays; m++) {
            const frac = m / mullionBays;
            const mPos = startAlong + frac * innerSpan;
            const mullion = makeMesh(
                `mullion_${axisTag}_${m}`,
                bakeConvexEdgeHighlight(makeAxisBox(L.mullionW, L.glassH - 0.008, L.mullionD, 0.008, 1, L.smooth)),
                matFrame
            );
            setPos(mullion, mPos, shaftY, L.wingCenter);
            animGroup.add(mullion);
        }

        // Tactile Stainless Spider Clamps along Glass Borders
        const clampPositions = [startAlong + 0.14, 0.94 - 0.14];
        for (let ci = 0; ci < clampPositions.length; ci++) {
            const cMesh = makeMesh(`spider_clamp_${axisTag}_${ci + 1}`, clampGeo, matHardware);
            setPos(cMesh, clampPositions[ci], L.dadoH + 0.14, L.wingCenter);
            animGroup.add(cMesh);
        }

        // Optional Courtyard Brise-Soleil Sun Louvers (driven by hasSunLouvers structure knob)
        if (hasSunLouvers) {
            const armPositions = [-0.42, 0.72];
            for (let ai = 0; ai < armPositions.length; ai++) {
                const arm = makeMesh(
                    `louver_arm_${axisTag}_${ai + 1}`,
                    makeAxisBox(0.034, 0.038, L.louverDrop, 0.006, 1, 2.4),
                    matFrame
                );
                setPos(arm, armPositions[ai], L.transomY, -0.70 + L.louverDrop * 0.5);
                animGroup.add(arm);
            }
            const bladeOffsets = [0.06, 0.14, 0.22];
            for (let bi = 0; bi < bladeOffsets.length; bi++) {
                const blade = makeMesh(
                    `louver_blade_${axisTag}_${bi + 1}`,
                    makeAxisBox(L.wingLen - 0.18, 0.016, 0.058, 0.004, 1, 2.4),
                    matPanel
                );
                setPos(blade, L.wingMid - 0.02, L.transomY + 0.012, -0.70 + bladeOffsets[bi]);
                if (isX) blade.rotation.x = 0.34;
                else blade.rotation.z = -0.34;
                animGroup.add(blade);
            }
        }
    }

    buildCurtainWing('a');
    buildCurtainWing('b');
    clampGeo.dispose();

    // ---- 3. Sockets & Dual L-Arm Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [L.wingCenter, 1.55, -0.70], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(wingAColliderNodes, { name: 'col_wall_wing_a', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wingBColliderNodes, { name: 'col_wall_wing_b', type: 'box', parentNode: animGroup, layer: 'architecture' });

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