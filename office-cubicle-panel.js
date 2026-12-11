// Asset: office_cubicle_panel | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Modular acoustic office cubicle partition with cantilever work shelf, sliding tray, whiteboard & flip-up bin.

export const meta = {
    id: 'office_cubicle_panel',
    name: 'Office Cubicle Panel',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_partition', 'openable_overhead_bin', 'sliding_tray', 'surface_placement'],
    sceneTags: ['cubicle', 'partition', 'office', 'workstation', 'acoustic', 'modular', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'slate_teal', options: ['slate_teal', 'warm_oak_sand', 'midnight_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.20, max: 1.80, step: 0.15 },
        topModule: { type: 'select', group: 'structure', default: 'full_stack', options: ['full_stack', 'overhead_bin', 'glass_transom', 'clean_rail'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Full Workstation Cubicle',
            values: { colorway: 'slate_teal', accentColor: '', widthSpan: 1.50, topModule: 'full_stack', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Partition',
            values: { colorway: 'warm_oak_sand', accentColor: '', widthSpan: 1.20, topModule: 'clean_rail', openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Wide Executive Bay (Open)',
            values: { colorway: 'midnight_cobalt', accentColor: '', widthSpan: 1.80, topModule: 'full_stack', openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Late Shift Task Light',
            values: { colorway: 'midnight_cobalt', accentColor: '#00E5FF', widthSpan: 1.50, topModule: 'overhead_bin', openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Warm Oak Glass Transom',
            values: { colorway: 'warm_oak_sand', accentColor: '#FF9E2C', widthSpan: 1.65, topModule: 'glass_transom', openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ergonomic_mesh_chair', 'sit_stand_office_desk', 'rolling_file_pedestal', 'dual_monitor_arm_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['slate_teal', 'warm_oak_sand', 'midnight_cobalt'], 'slate_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.80, 1.50);
    const topModule = pick(options.topModule, ['full_stack', 'overhead_bin', 'glass_transom', 'clean_rail'], 'full_stack');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, topModule, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);
    const weatherPreset = roleProfile.weatheringPreset || 'none';

    const PALETTES = {
        slate_teal: {
            fabric: '#4C6B78', fabricAlt: '#5D7D8A', frame: '#B8C4D0', darkMetal: '#363D47',
            wood: '#D6B78D', whiteboard: '#F4F7FA', glass: '#9ED8F5', accent: '#E6684C', glow: '#FFF1C2'
        },
        warm_oak_sand: {
            fabric: '#9B8F7E', fabricAlt: '#B0A492', frame: '#C8C2B8', darkMetal: '#423E3B',
            wood: '#A97548', whiteboard: '#FAF8F4', glass: '#CBE6E2', accent: '#3B8C5A', glow: '#FFB85C'
        },
        midnight_cobalt: {
            fabric: '#364A6E', fabricAlt: '#435B85', frame: '#9AA8B8', darkMetal: '#262C36',
            wood: '#5A616E', whiteboard: '#EDF2F8', glass: '#82C8F8', accent: '#D4A24C', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.slate_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasBin = topModule === 'full_stack' || topModule === 'overhead_bin';
    const hasGlass = topModule === 'full_stack' || topModule === 'glass_transom';

    const panelW = widthSpan * S;
    const postW = 0.054 * S;
    const innerW = panelW - postW * 2;
    const panelD = 0.084 * S;
    const panelH = 1.48 * S;
    const footH = 0.044 * S;
    const racewayH = 0.168 * S;
    const deskH = 0.75 * S;
    const shelfThick = 0.034 * S;
    const shelfD = 0.38 * S;
    const shelfZ = panelD * 0.5 + shelfD * 0.5 - 0.010 * S;
    const binH = 0.28 * S;
    const binD = 0.27 * S;
    const binBotY = 1.15 * S;
    const binTopY = binBotY + binH;
    const binZ = panelD * 0.5 + binD * 0.5 - 0.008 * S;
    const trayW = Math.min(0.56 * S, innerW * 0.52);

    const L = strictLayout({
        S, panelW, panelH, panelD, postW, innerW,
        footH, footD: 0.52 * S, footZ: 0.04 * S,
        racewayH, racewayBotY: footH - 0.008 * S,
        deskH, shelfW: innerW - 0.02 * S, shelfD, shelfThick, shelfZ,
        trayW, trayH: 0.056 * S, trayD: 0.27 * S, trayStroke: 0.21 * S,
        binW: innerW - 0.04 * S, binH, binD, binBotY, binTopY, binZ,
        binFrontZ: binZ + binD * 0.5,
        glassW: innerW - 0.04 * S, glassH: 0.25 * S, glassD: 0.012 * S,
        hasBin, hasGlass
    });

    const matFabric = makeMat('mat_cubicle_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', weathering: weatherPreset
    });
    const matFabricAlt = makeMat('mat_cubicle_fabric_alt', 'cloth_accent', {
        color: pal.fabricAlt, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', weathering: weatherPreset
    });
    const matFrame = makeMat('mat_cubicle_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, weathering: weatherPreset
    });
    const matDarkMetal = makeMat('mat_cubicle_dark_metal', 'secondary_trim', {
        color: pal.darkMetal, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matRubber = makeMat('mat_cubicle_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matWood = makeMat('mat_cubicle_shelf', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.02, microKind: 'wood'
    });
    const matWhiteboard = makeMat('mat_cubicle_whiteboard', 'primary_surface', {
        color: pal.whiteboard, roughness: 0.16, metalness: 0.04
    });
    const matGlass = makeMat('mat_cubicle_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matAccent = makeMat('mat_cubicle_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.56, metalness: 0.02
    });
    const matNoteYellow = makeMat('mat_sticky_yellow', 'cloth_accent', { color: '#FFE066', roughness: 0.76, metalness: 0.0 });
    const matNoteMint = makeMat('mat_sticky_mint', 'cloth_accent', { color: '#7EE8C0', roughness: 0.76, metalness: 0.0 });
    const matNoteCoral = makeMat('mat_sticky_coral', 'cloth_accent', { color: '#FF9A8B', roughness: 0.76, metalness: 0.0 });
    const matGlow = makeMat('mat_cubicle_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    const matKanbanDecal = makeCanvasDecal('office_kanban_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3442';
        ctx.fillRect(20, 18, w - 40, 26);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('SPRINT BOARD · Q4', 32, 36, w - 64);

        const cols = ['TODO', 'IN PROG', 'DONE'];
        const colColors = ['#E6684C', '#F2B84B', '#3B8C5A'];
        const colW = (w - 64) / 3;
        for (let c = 0; c < 3; c++) {
            const cx = 24 + c * (colW + 8);
            ctx.fillStyle = '#E4EAF0';
            ctx.fillRect(cx, 54, colW, h - 74);
            ctx.fillStyle = colColors[c];
            ctx.fillRect(cx, 54, colW, 20);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 12px sans-serif';
            ctx.fillText(cols[c], cx + 8, 68, colW - 16);
            for (let r = 0; r < 3; r++) {
                const cy = 82 + r * 38;
                ctx.fillStyle = '#FFFFFF';
                ctx.fillRect(cx + 8, cy, colW - 16, 30);
                ctx.fillStyle = colColors[c];
                ctx.fillRect(cx + 8, cy, 5, 30);
                ctx.fillStyle = '#7D8B9B';
                ctx.fillRect(cx + 18, cy + 8, colW - 38, 5);
                ctx.fillRect(cx + 18, cy + 18, (colW - 44) * 0.72, 4);
            }
        }
    }, { width: 512, height: 256, roughness: 0.22, metalness: 0.02 });

    const matPlaqueDecal = makeCanvasDecal('office_nameplate_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#262E3A';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(22, 24, 10, h - 48);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 40px sans-serif';
        ctx.fillText('UNIT 04-B', 48, 66, w - 70);
        ctx.fillStyle = '#A8B8C8';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('DIGITAL WORKSPACE', 48, 98, w - 70);
    }, { width: 512, height: 128, roughness: 0.26, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.slate_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cubicle_fabric) matByName.mat_cubicle_fabric.color.set(p.fabric);
        if (matByName.mat_cubicle_fabric_alt) matByName.mat_cubicle_fabric_alt.color.set(p.fabricAlt);
        if (matByName.mat_cubicle_frame) matByName.mat_cubicle_frame.color.set(p.frame);
        if (matByName.mat_cubicle_dark_metal) matByName.mat_cubicle_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_cubicle_shelf) matByName.mat_cubicle_shelf.color.set(p.wood);
        if (matByName.mat_cubicle_whiteboard) matByName.mat_cubicle_whiteboard.color.set(p.whiteboard);
        if (matByName.mat_cubicle_glass) matByName.mat_cubicle_glass.color.set(p.glass);
        if (matByName.mat_cubicle_accent) matByName.mat_cubicle_accent.color.set(p.accent);
        if (matByName.mat_cubicle_led) {
            matByName.mat_cubicle_led.color.set(g);
            setDayEmissive(matByName.mat_cubicle_led, g, 0.18);
            setNightEmissive(matByName.mat_cubicle_led, g, 1.48);
        }
    });

    // 1. Primary Structure: T-Feet, Vertical Aluminum Posts, Core Slab & Top Cap
    const wallColliderNodes = [];
    const rGlide = 0.024 * S;
    const glideGeo = makeLatheProfile([[0, 0], [rGlide, 0], [rGlide * 0.92, 0.016 * S], [rGlide * 0.55, 0.022 * S], [0, 0.022 * S]], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.panelW * 0.5 - L.postW * 0.5);

        const footBeam = markNamedPart(makeMesh(
            `cubicle_foot_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.18, L.footH, L.footD, 0.010 * S, 2, smoothVal)),
            matDarkMetal
        ));
        footBeam.position.set(px, L.footH * 0.5 + 0.010 * S, L.footZ);
        animGroup.add(footBeam);
        wallColliderNodes.push(footBeam);

        for (const gz of [-1, 1]) {
            const glide = makeMesh(`cubicle_glide_${tag}_${gz > 0 ? 'f' : 'b'}`, glideGeo, matRubber);
            glide.position.set(px, 0, L.footZ + gz * (L.footD * 0.42));
            animGroup.add(glide);
        }

        const post = markNamedPart(makeMesh(
            `cubicle_post_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.panelH - L.footH * 0.5, L.panelD + 0.012 * S, 0.010 * S, 2, smoothVal)),
            matFrame
        ));
        post.position.set(px, (L.panelH + L.footH * 0.5) * 0.5, 0);
        animGroup.add(post);
        wallColliderNodes.push(post);

        const railTrack = makeMesh(
            `cubicle_slot_track_${tag}`,
            makeRoundedBox(0.014 * S, L.panelH - L.racewayH - 0.10 * S, 0.010 * S, 0.003 * S, 1, 2.6),
            matDarkMetal
        );
        railTrack.position.set(px - sgn * (L.postW * 0.5 + 0.002 * S), (L.panelH + L.racewayH) * 0.5, L.panelD * 0.5 + 0.002 * S);
        animGroup.add(railTrack);
    }
    glideGeo.dispose();

    const coreH = L.panelH - L.racewayH - 0.036 * S;
    const coreSlab = markNamedPart(makeMesh(
        'cubicle_core_slab',
        makeRoundedBox(L.innerW + 0.016 * S, coreH, L.panelD - 0.016 * S, 0.008 * S, 1, 2.5),
        matDarkMetal
    ));
    coreSlab.position.set(0, L.racewayBotY + L.racewayH + coreH * 0.5 - 0.006 * S, 0);
    animGroup.add(coreSlab);
    wallColliderNodes.push(coreSlab);

    const topCap = markNamedPart(makeMesh(
        'cubicle_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.panelW + 0.008 * S, 0.036 * S, L.panelD + 0.018 * S, 0.010 * S, 2, smoothVal)),
        matFrame
    ));
    topCap.position.set(0, L.panelH - 0.012 * S, 0);
    animGroup.add(topCap);

    // 2. Power & Data Base Raceway (Both Front +Z and Back -Z)
    const raceway = markNamedPart(makeMesh(
        'cubicle_base_raceway',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.016 * S, L.racewayH, L.panelD + 0.014 * S, 0.008 * S, 2, smoothVal)),
        matDarkMetal
    ));
    const racewayMidY = L.racewayBotY + L.racewayH * 0.5;
    raceway.position.set(0, racewayMidY, 0);
    animGroup.add(raceway);

    for (const faceSgn of [1, -1]) {
        const fTag = faceSgn > 0 ? 'front' : 'back';
        const outletPlate = makeMesh(
            `cubicle_outlet_plate_${fTag}`,
            makeRecessedPanel(0.24 * S, 0.078 * S, 0.018 * S, 0.012 * S, 0.007 * S, 0.004 * S, { upAxis: faceSgn > 0 ? '+z' : '-z' }),
            matFrame
        );
        outletPlate.position.set(-L.innerW * 0.24 * faceSgn, racewayMidY, faceSgn * (L.panelD * 0.5 + 0.013 * S));
        animGroup.add(outletPlate);

        for (const ox of [-0.048 * S, 0.048 * S]) {
            const socketBlock = makeMesh(
                `cubicle_ac_port_${fTag}_${ox < 0 ? 'a' : 'b'}`,
                makeRoundedBox(0.036 * S, 0.036 * S, 0.010 * S, 0.004 * S, 1, 2.5),
                matRubber
            );
            socketBlock.position.set(-L.innerW * 0.24 * faceSgn + ox, racewayMidY, faceSgn * (L.panelD * 0.5 + 0.018 * S));
            animGroup.add(socketBlock);
        }

        const dataCap = makeMesh(
            `cubicle_raceway_access_${fTag}`,
            makeRoundedBox(0.32 * S, 0.088 * S, 0.012 * S, 0.005 * S, 1, 2.5),
            matFrame
        );
        dataCap.position.set(L.innerW * 0.22 * faceSgn, racewayMidY, faceSgn * (L.panelD * 0.5 + 0.010 * S));
        animGroup.add(dataCap);
    }

    // 3. Multi-Tier Acoustic Fabric Panels (Front +Z & Back -Z) + Mid Reveal Rail
    const midRail = markNamedPart(makeMesh(
        'cubicle_mid_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.012 * S, 0.038 * S, L.panelD + 0.012 * S, 0.007 * S, 2, smoothVal)),
        matFrame
    ));
    midRail.position.set(0, L.deskH, 0);
    animGroup.add(midRail);

    const lowTileBot = L.racewayBotY + L.racewayH + 0.006 * S;
    const lowTileTop = L.deskH - 0.022 * S;
    const lowTileH = lowTileTop - lowTileBot;
    const upTileBot = L.deskH + 0.022 * S;
    const upTileTop = L.panelH - 0.034 * S;
    const upTileH = upTileTop - upTileBot;

    let upperBackTile = null;
    for (const faceSgn of [1, -1]) {
        const fTag = faceSgn > 0 ? 'front' : 'back';
        const tz = faceSgn * (L.panelD * 0.5 - 0.003 * S);

        const lowTile = markNamedPart(makeMesh(
            `cubicle_acoustic_low_${fTag}`,
            makeRoundedBox(L.innerW - 0.012 * S, lowTileH, 0.018 * S, 0.006 * S, 2, 2.35),
            matFabricAlt
        ));
        lowTile.position.set(0, (lowTileBot + lowTileTop) * 0.5, tz);
        animGroup.add(lowTile);

        const upTile = markNamedPart(makeMesh(
            `cubicle_acoustic_up_${fTag}`,
            makeRoundedBox(L.innerW - 0.012 * S, upTileH, 0.018 * S, 0.006 * S, 2, 2.35),
            matFabric
        ));
        upTile.position.set(0, (upTileBot + upTileTop) * 0.5, tz);
        animGroup.add(upTile);
        if (faceSgn < 0) upperBackTile = upTile;
    }

    // Back Corridor Horizontal Accent Reveal Strip & Nameplate Plaque
    const backRevealBar = makeMesh(
        'cubicle_back_reveal_bar',
        makeRoundedBox(L.innerW - 0.008 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.5),
        matFrame
    );
    backRevealBar.position.set(0, 1.12 * S, -(L.panelD * 0.5 + 0.005 * S));
    animGroup.add(backRevealBar);

    const backPlaque = markNamedPart(makeMesh(
        'cubicle_back_nameplate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.098 * S, 0.018 * S, 0.006 * S, 2, smoothVal)),
        matFrame
    ));
    mountOnBounds(backPlaque, upperBackTile, '-z', 0.002 * S, [-L.innerW * 0.24, 0.16 * S, 0], animGroup);
    mountSurfaceDecal('cubicle_nameplate_decal', backPlaque, matPlaqueDecal, [0.25 * S, 0.072 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    // 4. Cantilever Work Shelf (Ergonomic y = 0.75 * S) + Brackets + Cable Grommet
    const shelfMesh = markNamedPart(makeMesh(
        'cubicle_work_shelf',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfThick, L.shelfD, 0.010 * S, 2, smoothVal)),
        matWood
    ));
    shelfMesh.position.set(0, L.deskH - L.shelfThick * 0.5, L.shelfZ);
    animGroup.add(shelfMesh);

    const bracketPts = [[0, 0], [0.28 * S, 0], [0.28 * S, -0.032 * S], [0.04 * S, -0.22 * S], [0, -0.22 * S]];
    const bracketGeo = makeBeveledExtrude(bracketPts, 0.022 * S, 0.004 * S, { axis: 'x' });
    for (const sgn of [-1, 1]) {
        const br = makeMesh(`cubicle_shelf_bracket_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matDarkMetal);
        br.position.set(sgn * (L.shelfW * 0.42), L.deskH - L.shelfThick + 0.006 * S, L.panelD * 0.5 - 0.008 * S);
        animGroup.add(br);
    }
    bracketGeo.dispose();

    const rGrommet = 0.028 * S;
    const grommetGeo = makeLatheProfile([
        [0, 0], [rGrommet, 0], [rGrommet * 1.12, 0.006 * S], [rGrommet * 0.78, 0.006 * S], [0, 0.002 * S]
    ], 12);
    const grommet = makeMesh('cubicle_cable_grommet', grommetGeo, matRubber);
    grommet.position.set(L.shelfW * 0.36, L.deskH - 0.001 * S, L.panelD * 0.5 + 0.07 * S);
    animGroup.add(grommet);
    grommetGeo.dispose();

    // 5. Sliding Under-Shelf Stationery Tray (prismatic_slide Joint)
    const trayPivot = markNamedPart(mountPivotAtLocal(
        'drawer_tray_pivot', animGroup,
        [0, L.deskH - L.shelfThick - L.trayH * 0.5 - 0.006 * S, L.shelfZ + L.shelfD * 0.5 - 0.02 * S],
        {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
        }
    ));
    const trayOff = makeOffsetGroup(trayPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.trayStroke] });

    const trayBox = markNamedPart(makeMesh(
        'cubicle_tray_box',
        makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.015 * S, L.trayH * 0.72, 0.005 * S, { upAxis: '+y' }),
        matDarkMetal
    ));
    trayBox.position.set(0, 0, -L.trayD * 0.5);
    const trayPull = makeMesh(
        'cubicle_tray_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.34, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5)),
        matFrame
    );
    trayPull.position.set(0, 0, 0.010 * S);
    const trayNotebook = makeMesh(
        'cubicle_tray_notebook',
        makeRoundedBox(0.14 * S, 0.014 * S, 0.19 * S, 0.004 * S, 1, 2.5),
        matAccent
    );
    trayNotebook.position.set(-L.trayW * 0.18, -0.012 * S, -L.trayD * 0.48);
    trayNotebook.rotation.y = (rand() - 0.5) * 0.08;
    const trayPen = makeMesh(
        'cubicle_tray_pen',
        makeRoundedBox(0.14 * S, 0.010 * S, 0.010 * S, 0.004 * S, 1, 2.4),
        matFrame
    );
    trayPen.position.set(L.trayW * 0.16, -0.014 * S, -L.trayD * 0.44);
    trayPen.rotation.y = 0.14;
    trayOff.add(trayBox, trayPull, trayNotebook, trayPen);

    // 6. Front Workstation Tackboard: Dry-Erase Whiteboard + Kanban Decal + Sticky Notes
    const wbW = Math.min(0.62 * S, L.innerW * 0.48);
    const wbH = 0.30 * S;
    const wbX = -L.innerW * 0.22;
    const wbY = 0.96 * S;
    const wbFrame = markNamedPart(makeMesh(
        'cubicle_whiteboard_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(wbW, wbH, 0.018 * S, 0.007 * S, 2, smoothVal)),
        matWhiteboard
    ));
    wbFrame.position.set(wbX, wbY, L.panelD * 0.5 + 0.014 * S);
    animGroup.add(wbFrame);

    mountSurfaceDecal('cubicle_kanban_decal', wbFrame, matKanbanDecal, [wbW * 0.90, wbH * 0.86], {
        face: '+z', surfaceOffset: 0.0045
    });

    const markerTray = makeMesh(
        'cubicle_marker_tray',
        makeRoundedBox(wbW * 0.58, 0.016 * S, 0.036 * S, 0.004 * S, 1, 2.5),
        matFrame
    );
    markerTray.position.set(wbX, wbY - wbH * 0.5 - 0.004 * S, L.panelD * 0.5 + 0.028 * S);
    animGroup.add(markerTray);

    const rMarker = 0.007 * S;
    const markerGeo = makeLatheProfile([[0, 0], [rMarker, 0], [rMarker, 0.10 * S], [rMarker * 0.45, 0.115 * S], [0, 0.115 * S]], 8);
    const markerA = makeMesh('cubicle_marker_a', markerGeo, matAccent);
    markerA.rotation.z = -Math.PI * 0.5;
    markerA.position.set(wbX - 0.12 * S, wbY - wbH * 0.5 + 0.010 * S, L.panelD * 0.5 + 0.034 * S);
    const markerB = makeMesh('cubicle_marker_b', markerGeo, matDarkMetal);
    markerB.rotation.z = -Math.PI * 0.5;
    markerB.position.set(wbX + 0.01 * S, wbY - wbH * 0.5 + 0.010 * S, L.panelD * 0.5 + 0.034 * S);
    animGroup.add(markerA, markerB);
    markerGeo.dispose();

    const stickyMats = [matNoteYellow, matNoteMint, matNoteCoral];
    const rPin = 0.008 * S;
    const pinGeo = new THREE.SphereGeometry(rPin, 8, 6);
    for (let i = 0; i < 3; i++) {
        const nx = L.innerW * 0.16 + i * 0.105 * S;
        const ny = 1.01 * S - (i % 2) * 0.045 * S;
        const note = makeMesh(
            `cubicle_sticky_note_${i + 1}`,
            makeRoundedBox(0.082 * S, 0.082 * S, 0.006 * S, 0.002 * S, 1, 2.4),
            stickyMats[i]
        );
        note.position.set(nx, ny, L.panelD * 0.5 + 0.011 * S);
        note.rotation.z = (rand() - 0.5) * 0.12;
        const pin = makeMesh(`cubicle_pushpin_${i + 1}`, pinGeo, matAccent);
        pin.position.set(nx, ny + 0.028 * S, L.panelD * 0.5 + 0.017 * S);
        animGroup.add(note, pin);
    }
    pinGeo.dispose();

    const filePocket = makeMesh(
        'cubicle_file_pocket',
        makeRecessedPanel(0.26 * S, 0.14 * S, 0.042 * S, 0.012 * S, 0.10 * S, 0.005 * S, { upAxis: '+y' }),
        matDarkMetal
    );
    filePocket.position.set(L.innerW * 0.26, 0.85 * S, L.panelD * 0.5 + 0.026 * S);
    animGroup.add(filePocket);

    // 7. Structure Knob: Overhead Storage Bin with Flip-Up Door (lid_pivot) + Task LED
    let binBodyMesh = null;
    if (L.hasBin) {
        binBodyMesh = markNamedPart(makeMesh(
            'cubicle_overhead_bin',
            makeRecessedPanel(L.binW, L.binH, L.binD, 0.022 * S, L.binD - 0.032 * S, 0.008 * S, { upAxis: '+z' }),
            matDarkMetal
        ));
        binBodyMesh.position.set(0, L.binBotY + L.binH * 0.5, L.binZ);
        animGroup.add(binBodyMesh);

        const binderColors = [matAccent, matFrame, matWood, matNoteMint];
        for (let b = 0; b < 4; b++) {
            const binder = makeMesh(
                `cubicle_binder_${b + 1}`,
                makeRoundedBox(0.044 * S, 0.21 * S, 0.19 * S, 0.006 * S, 1, 2.5),
                binderColors[b]
            );
            binder.position.set(-L.binW * 0.34 + b * 0.056 * S, L.binBotY + 0.125 * S, L.binZ + 0.010 * S);
            binder.rotation.z = (b === 3 ? -0.09 : (rand() - 0.5) * 0.03);
            animGroup.add(binder);
        }

        const lidPivot = markNamedPart(mountPivotAtLocal(
            'lid_pivot', animGroup,
            [0, L.binTopY - 0.014 * S, L.binFrontZ + 0.006 * S],
            {
                role: 'hinge_lid', kind: 'rigid_pivot', axes: ['x'],
                limitsDeg: { x: [-90, 0] }, defaultOpenRatio: openAmount
            }
        ));
        const lidOff = makeOffsetGroup(lidPivot, 'bin_lid_offset', { rot: [-openAmount * 1.48, 0, 0] });

        const doorH = L.binH - 0.022 * S;
        const flipperDoor = markNamedPart(makeMesh(
            'cubicle_bin_door',
            bakeConvexEdgeHighlight(makeRoundedBox(L.binW - 0.012 * S, doorH, 0.022 * S, 0.008 * S, 2, smoothVal)),
            matFrame
        ));
        flipperDoor.position.set(0, -doorH * 0.5, 0.006 * S);
        const doorHandle = makeMesh(
            'cubicle_bin_handle',
            bakeConvexEdgeHighlight(makeRoundedBox(L.binW * 0.36, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.6)),
            matDarkMetal
        );
        doorHandle.position.set(0, -doorH + 0.028 * S, 0.022 * S);
        lidOff.add(flipperDoor, doorHandle);

        const ledHousing = makeMesh(
            'cubicle_led_housing',
            makeRoundedBox(L.binW * 0.72, 0.018 * S, 0.036 * S, 0.005 * S, 1, 2.5),
            matFrame
        );
        ledHousing.position.set(0, L.binBotY - 0.008 * S, L.binZ + 0.02 * S);
        const ledStrip = markNamedPart(makeMesh(
            'cubicle_led_strip',
            makeRoundedBox(L.binW * 0.66, 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.4),
            matGlow, false
        ));
        ledStrip.position.set(0, L.binBotY - 0.016 * S, L.binZ + 0.02 * S);
        animGroup.add(ledHousing, ledStrip);
    } else {
        const railLedHousing = makeMesh(
            'cubicle_rail_led_housing',
            makeRoundedBox(L.innerW * 0.64, 0.024 * S, 0.044 * S, 0.006 * S, 1, 2.5),
            matFrame
        );
        railLedHousing.position.set(0, L.panelH - 0.075 * S, L.panelD * 0.5 + 0.022 * S);
        const railLedStrip = markNamedPart(makeMesh(
            'cubicle_led_strip',
            makeRoundedBox(L.innerW * 0.58, 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.4),
            matGlow, false
        ));
        railLedStrip.position.set(0, L.panelH - 0.088 * S, L.panelD * 0.5 + 0.026 * S);
        animGroup.add(railLedHousing, railLedStrip);
    }

    // 8. Structure Knob: Frosted Privacy Glass Clerestory Transom
    if (L.hasGlass) {
        const glassPane = markNamedPart(makeMesh(
            'cubicle_glass_transom',
            makeRoundedBox(L.glassW, L.glassH, L.glassD, 0.004 * S, 1, 2.4),
            matGlass, false
        ));
        glassPane.position.set(0, L.panelH + L.glassH * 0.5 - 0.004 * S, 0);
        const glassTopTrim = makeMesh(
            'cubicle_glass_top_trim',
            makeRoundedBox(L.glassW + 0.012 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5),
            matFrame
        );
        glassTopTrim.position.set(0, L.panelH + L.glassH - 0.004 * S, 0);
        animGroup.add(glassPane, glassTopTrim);

        const clampCount = widthSpan >= 1.6 ? 3 : 2;
        for (let c = 0; c < clampCount; c++) {
            const frac = clampCount === 2 ? (c === 0 ? -0.36 : 0.36) : (c - 1) * 0.38;
            const clampMesh = makeMesh(
                `cubicle_glass_clamp_${c + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.036 * S, 0.006 * S, 2, smoothVal)),
                matDarkMetal
            );
            clampMesh.position.set(L.glassW * frac, L.panelH + 0.018 * S, 0);
            animGroup.add(clampMesh);
        }
    }

    // 9. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, L.shelfZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('monitor_slot', animGroup, [0, L.deskH, L.shelfZ - 0.07 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', trayOff, [0, -0.010 * S, -L.trayD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.hasBin ? L.binTopY : L.panelH, L.hasBin ? L.binZ : 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('snap_left', animGroup, [-L.panelW * 0.5, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [L.panelW * 0.5, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addAutoCollider(wallColliderNodes, { name: 'col_cubicle_wall', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(shelfMesh, { name: 'col_cubicle_shelf', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (binBodyMesh) {
        addAutoCollider(binBodyMesh, { name: 'col_cubicle_bin', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}