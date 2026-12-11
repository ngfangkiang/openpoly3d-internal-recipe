// Asset: modular_bamboo_hut_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Seamless 2.0m modular tropical bamboo hut wall with nodal culms, woven shutters,
// recessed window bay, configurable thatch/rafter eave, and hanging bamboo lantern.

export const meta = {
    id: 'modular_bamboo_hut_wall',
    name: 'Modular Bamboo Hut Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutters', 'tiling_wall'],
    sceneTags: ['bamboo', 'hut', 'wall', 'modular', 'tropical', 'village', 'southeast_asia'],
    region: ['southeast_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_bamboo', options: ['golden_bamboo', 'jade_grove', 'weathered_teak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'thatch_eave', options: ['thatch_eave', 'bamboo_rafter', 'carved_beam'] },
        hasLantern: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Golden Thatch Wall', values: { colorway: 'golden_bamboo', accentColor: '', wallHeight: 3.0, topTrimStyle: 'thatch_eave', hasLantern: true, openAmount: 0.2, nightMode: false } },
        compact_min: { label: 'Low Bare Wall', values: { colorway: 'golden_bamboo', accentColor: '', wallHeight: 2.6, topTrimStyle: 'carved_beam', hasLantern: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Open Teak Hut', values: { colorway: 'weathered_teak', accentColor: '', wallHeight: 3.4, topTrimStyle: 'thatch_eave', hasLantern: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Lantern Lit Night', values: { colorway: 'golden_bamboo', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'bamboo_rafter', hasLantern: true, openAmount: 0.6, nightMode: true } },
        alt_silhouette: { label: 'Jade Grove Rafters', values: { colorway: 'jade_grove', accentColor: '#3FB950', wallHeight: 3.2, topTrimStyle: 'bamboo_rafter', hasLantern: false, openAmount: 0.4, nightMode: false } }
    },
    relatedAssets: ['modular_bamboo_hut_doorway', 'modular_bamboo_hut_corner', 'bamboo_stilt_porch_deck', 'tropical_woven_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_bamboo', 'jade_grove', 'weathered_teak'], 'golden_bamboo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['thatch_eave', 'bamboo_rafter', 'carved_beam'], 'thatch_eave');
    const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasLantern, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_bamboo: { bamboo: '#C8A35F', weave: '#B58D4E', timber: '#6E4726', stone: '#787D75', thatch: '#A68852', rope: '#8C6E46', brass: '#D4A24C', glow: '#FF9E2C' },
        jade_grove: { bamboo: '#6D8F52', weave: '#8CA36A', timber: '#57422A', stone: '#68736A', thatch: '#918752', rope: '#7E6B47', brass: '#C89B46', glow: '#66E088' },
        weathered_teak: { bamboo: '#9B754B', weave: '#8A6744', timber: '#4D321C', stone: '#64666B', thatch: '#856D49', rope: '#6E563B', brass: '#B88940', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_bamboo;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        dadoH: 0.40,
        winBotY: 1.02,
        winH: 0.98,
        winW: 0.92,
        corniceH: 0.20,
        rCulm: 0.036,
        rRail: 0.028,
        rBar: 0.014,
        rLantern: 0.085
    });
    const winTopY = L.winBotY + L.winH;
    const winMidY = L.winBotY + L.winH * 0.5;
    const sidePierW = (L.wallW - L.winW) * 0.5;
    const headerH = L.wallH - L.corniceH - winTopY;
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const weath = roleProfile.weatheringPreset || 'subtle';

    const matWeave = makeMat('mat_bamboo_weave', 'primary_surface', {
        color: pal.weave, roughness: 0.80, metalness: 0.02,
        microTexture: true, microKind: 'woven_basket', weathering: weath, aoYRange: [0, L.wallH]
    });
    const matBamboo = makeMat('mat_bamboo_culm', 'wood_natural', {
        color: pal.bamboo, roughness: 0.64, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: weath, aoYRange: [0, L.wallH]
    });
    const matTimber = makeMat('mat_hut_timber', 'secondary_trim', {
        color: pal.timber, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: weath, aoYRange: [0, L.wallH]
    });
    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: weath, aoYRange: [0, L.wallH]
    });
    const matThatch = makeMat('mat_palm_thatch', 'cloth_accent', {
        color: pal.thatch, roughness: 0.90, metalness: 0.01,
        microTexture: true, microKind: 'woven_basket', weathering: weath, aoYRange: [0, L.wallH]
    });
    const matRope = makeMat('mat_rattan_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.86, metalness: 0.01,
        microTexture: true, microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_hut_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matScreen = makeMat('mat_window_screen', 'glass_clear', {
        color: '#F4E5C2', roughness: 0.38, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.04,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_hut_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#5B3A1E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = '#E6C27A';
        ctx.lineWidth = 4;
        const cx = w * 0.5;
        const cy = h * 0.5;
        for (const dx of [-130, 0, 130]) {
            ctx.beginPath();
            ctx.moveTo(cx + dx, cy - 34);
            ctx.lineTo(cx + dx + 38, cy);
            ctx.lineTo(cx + dx, cy + 34);
            ctx.lineTo(cx + dx - 38, cy);
            ctx.closePath();
            ctx.stroke();
        }
        ctx.fillStyle = '#F2D38B';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 512, height: 192, roughness: 0.68, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_bamboo;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bamboo_weave) matByName.mat_bamboo_weave.color.set(p.weave);
        if (matByName.mat_bamboo_culm) matByName.mat_bamboo_culm.color.set(p.bamboo);
        if (matByName.mat_hut_timber) matByName.mat_hut_timber.color.set(p.timber);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
        if (matByName.mat_palm_thatch) matByName.mat_palm_thatch.color.set(p.thatch);
        if (matByName.mat_rattan_rope) matByName.mat_rattan_rope.color.set(p.rope);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_hut_glow) {
            matByName.mat_hut_glow.color.set(g);
            setDayEmissive(matByName.mat_hut_glow, g, 0.25);
            setNightEmissive(matByName.mat_hut_glow, g, 1.55);
        }
        if (matByName.mat_window_screen) {
            setDayEmissive(matByName.mat_window_screen, g, 0.04);
            setNightEmissive(matByName.mat_window_screen, g, 0.85);
        }
    });

    // 1. Primary 2.000m Grid-Locked Structural Wall Courses (flat X mating faces)
    const plinth = markNamedPart(makeMesh(
        'wall_base_plinth',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.04, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    plinth.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(plinth);

    const dadoCoreH = L.winBotY - L.dadoH;
    const dadoCore = markNamedPart(makeMesh(
        'wall_dado_panel',
        makeRoundedBox(L.wallW, dadoCoreH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matWeave
    ));
    dadoCore.position.set(0, L.dadoH + dadoCoreH * 0.5, 0);
    animGroup.add(dadoCore);

    const pierGeo = makeRoundedBox(sidePierW, L.winH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWeave));
        pier.position.set(sgn * (L.wallW * 0.5 - sidePierW * 0.5), winMidY, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const headerMesh = markNamedPart(makeMesh(
        'wall_upper_header',
        makeRoundedBox(L.wallW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matWeave
    ));
    headerMesh.position.set(0, winTopY + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const corniceBeam = markNamedPart(makeMesh(
        'wall_top_beam',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTimber
    ));
    corniceBeam.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceBeam);

    // Protruding Dado Timber Ledge (strictly inset |x| <= 0.996m)
    const dadoLedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.988, 0.065, 0.055, 0.010, 1, smooth));
    for (const [tag, zSign] of [['front', 1], ['back', -1]]) {
        const ledge = makeMesh(`wall_dado_ledge_${tag}`, dadoLedgeGeo, matTimber);
        ledge.position.set(0, L.dadoH + 0.02, zSign * (L.wallD * 0.5 + 0.016));
        animGroup.add(ledge);
    }
    dadoLedgeGeo.dispose();

    // 2. Sculpted Vertical Nodal Bamboo Culms (Front & Back 3/4 Polish)
    const culmH = L.wallH - L.dadoH - L.corniceH - 0.01;
    const nodeSteps = 5;
    const culmPts = [[0, 0], [L.rCulm * 0.94, 0]];
    for (let i = 1; i < nodeSteps; i++) {
        const ny = (culmH * i) / nodeSteps;
        culmPts.push([L.rCulm * 0.90, ny - 0.025]);
        culmPts.push([L.rCulm * 1.16, ny]);
        culmPts.push([L.rCulm * 0.90, ny + 0.025]);
    }
    culmPts.push([L.rCulm * 0.94, culmH], [0, culmH]);
    const culmGeo = makeLatheProfile(culmPts, lodSeg(10, 6));

    const culmXs = [-0.91, -0.54, 0.54, 0.91];
    for (const [faceTag, zSign] of [['front', 1], ['back', -1]]) {
        for (let i = 0; i < culmXs.length; i++) {
            const culm = makeMesh(`bamboo_culm_${faceTag}_${i + 1}`, culmGeo, matBamboo);
            culm.position.set(culmXs[i], L.dadoH + 0.005, zSign * (L.wallD * 0.5 + 0.014));
            animGroup.add(culm);
        }
    }
    culmGeo.dispose();

    // Horizontal Bamboo Tie-Rails & Rattan Lashings (proud of vertical culms, zero crossing Z-fighting)
    const railLen = 1.94;
    const railPts = [[0, -railLen * 0.5], [L.rRail, -railLen * 0.5]];
    for (const nx of [-0.54, 0, 0.54]) {
        railPts.push([L.rRail * 0.92, nx - 0.02], [L.rRail * 1.18, nx], [L.rRail * 0.92, nx + 0.02]);
    }
    railPts.push([L.rRail, railLen * 0.5], [0, railLen * 0.5]);
    const railGeo = makeLatheProfile(railPts, lodSeg(8, 6));
    const lashGeo = makeRoundedBox(0.088, 0.084, 0.068, 0.012, 1, 2.4);

    for (const [faceTag, zSign] of [['front', 1], ['back', -1]]) {
        for (const [rTag, ry] of [['low', L.winBotY - 0.05], ['high', winTopY + 0.05]]) {
            const rail = makeMesh(`bamboo_rail_${faceTag}_${rTag}`, railGeo, matBamboo);
            rail.rotation.z = Math.PI * 0.5;
            rail.position.set(0, ry, zSign * (L.wallD * 0.5 + 0.038));
            animGroup.add(rail);

            for (const lx of [-0.91, -0.54, 0.54, 0.91]) {
                const lash = makeMesh(`rattan_lash_${faceTag}_${rTag}_${lx > 0 ? 'p' : 'n'}${Math.round(Math.abs(lx) * 100)}`, lashGeo, matRope);
                lash.position.set(lx, ry, zSign * (L.wallD * 0.5 + 0.032));
                animGroup.add(lash);
            }
        }
    }
    railGeo.dispose();
    lashGeo.dispose();

    // 3. Recessed Window Bay (recessDepth >= 0.18m) + Interior Screen + Bamboo Mullion Bars
    const winBay = markNamedPart(makeMesh(
        'window_recess_frame',
        makeRecessedPanel(L.winW - 0.016, L.winH - 0.016, 0.24, 0.055, 0.19, 0.010),
        matTimber
    ));
    winBay.position.set(0, winMidY, 0.01);
    winBay.userData.aoOccluder = false;
    animGroup.add(winBay);

    const screenPane = makeMesh('window_rice_screen', makeRoundedBox(L.winW - 0.14, L.winH - 0.14, 0.022, 0.004, 1, 2.2), matScreen);
    screenPane.position.set(0, winMidY, -0.052);
    animGroup.add(screenPane);

    const barGeo = makeLatheProfile([[0, -L.winH * 0.44], [L.rBar, -L.winH * 0.44], [L.rBar * 1.15, 0], [L.rBar, L.winH * 0.44], [0, L.winH * 0.44]], lodSeg(8, 6));
    for (const [idx, bx] of [[-0.22, 1], [0, 2], [0.22, 3]].map((v, i) => [i + 1, v[0]])) {
        const bar = makeMesh(`window_bamboo_bar_${idx}`, barGeo, matBamboo);
        bar.position.set(bx, winMidY, 0.02);
        animGroup.add(bar);
    }
    barGeo.dispose();

    const winSill = markNamedPart(makeMesh(
        'window_sill_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.12, 0.055, 0.11, 0.010, 1, smooth)),
        matTimber
    ));
    winSill.position.set(0, L.winBotY - 0.015, L.wallD * 0.5 + 0.032);
    animGroup.add(winSill);

    // 4. Articulated Twin Woven Bamboo Shutters (door_l_pivot / door_r_pivot, zero clipping)
    const shutterW = L.winW * 0.5 - 0.026;
    const shutterH = L.winH - 0.04;
    const leafGeo = makeRoundedBox(shutterW, shutterH, 0.038, 0.008, 1, smooth);
    const slatGeo = makeRoundedBox(shutterW - 0.06, 0.042, 0.052, 0.006, 1, 2.4);
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.042, 0.054, 0.006, 1, 2.6));
    const pegGeo = makeRoundedBox(0.034, 0.075, 0.036, 0.008, 1, 2.4);

    for (const side of ['l', 'r']) {
        const isLeft = side === 'l';
        const hingeX = isLeft ? -L.winW * 0.5 + 0.015 : L.winW * 0.5 - 0.015;
        const dirSign = isLeft ? 1 : -1;
        const openRad = isLeft ? -openAmount * 1.48 : openAmount * 1.48;
        const limits = isLeft ? { y: [-95, 0] } : { y: [0, 95] };

        const piv = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, winMidY, L.wallD * 0.5 + 0.018], {
            role: 'shutter_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: limits, defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(piv, `shutter_${side}_offset`, { rot: [0, openRad, 0] });

        const leaf = markNamedPart(makeMesh(`shutter_leaf_${side}`, leafGeo, matWeave));
        leaf.position.set(dirSign * shutterW * 0.5, 0, 0);
        off.add(leaf);

        for (let si = 0; si < 3; si++) {
            const sy = -shutterH * 0.30 + si * (shutterH * 0.30);
            const slat = makeMesh(`shutter_slat_${side}_${si + 1}`, slatGeo, matBamboo);
            slat.position.set(dirSign * shutterW * 0.5, sy, 0);
            off.add(slat);
        }

        for (const [hi, hy] of [[1, shutterH * 0.32], [2, -shutterH * 0.32]]) {
            const strap = makeMesh(`shutter_hinge_${side}_${hi}`, strapGeo, matBrass);
            strap.position.set(dirSign * 0.075, hy, 0);
            off.add(strap);
        }

        const peg = makeMesh(`shutter_latch_${side}`, pegGeo, matTimber);
        peg.position.set(dirSign * (shutterW - 0.045), 0, 0.026);
        off.add(peg);
    }
    leafGeo.dispose();
    slatGeo.dispose();
    strapGeo.dispose();
    pegGeo.dispose();

    // 5. Carved Header Plaque + Mounted Motif Decal
    const plaque = markNamedPart(makeMesh('wall_header_plaque', makeRoundedBox(0.58, 0.21, 0.036, 0.008, 1, smooth), matTimber));
    plaque.position.set(0, winTopY + Math.min(headerH * 0.52, 0.28), L.wallD * 0.5 + 0.014);
    animGroup.add(plaque);
    mountSurfaceDecal('wall_plaque_motif', plaque, matPlaqueDecal, [0.52, 0.17], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 6. Configurable Top Trim / Eave Structure (strictly |x| <= 0.996m)
    if (topTrimStyle === 'thatch_eave') {
        const thatchProfile = [[-0.24, 0.16], [0.36, -0.08], [0.34, -0.17], [-0.26, 0.05]];
        const thatchGeo = makeBeveledExtrude(thatchProfile, 1.992, 0.016, { axis: 'x', cornerRadius: 0.016 });
        const thatchRoof = markNamedPart(makeMesh('eave_thatch_canopy', thatchGeo, matThatch));
        thatchRoof.position.set(0, L.wallH - 0.02, 0.04);
        animGroup.add(thatchRoof);
        thatchGeo.dispose();

        const ridgeGeo = makeLatheProfile([[0, -0.99], [0.042, -0.99], [0.042, 0.99], [0, 0.99]], lodSeg(8, 6));
        const ridgePole = makeMesh('eave_ridge_bamboo', ridgeGeo, matBamboo);
        ridgePole.rotation.z = Math.PI * 0.5;
        ridgePole.position.set(0, L.wallH + 0.12, -0.18);
        animGroup.add(ridgePole);
        ridgeGeo.dispose();
    }

    if (topTrimStyle === 'thatch_eave' || topTrimStyle === 'bamboo_rafter') {
        const rafterGeo = makeLatheProfile([[0, -0.26], [0.026, -0.26], [0.026, 0.36], [0, 0.36]], lodSeg(8, 6));
        const rafterXs = [-0.84, -0.42, 0.0, 0.42, 0.84];
        for (let i = 0; i < rafterXs.length; i++) {
            const raf = makeMesh(`eave_rafter_${i + 1}`, rafterGeo, matBamboo);
            raf.rotation.x = Math.PI * 0.5 + 0.24;
            raf.position.set(rafterXs[i], L.wallH - 0.05, 0.02);
            animGroup.add(raf);
        }
        rafterGeo.dispose();
    }

    if (topTrimStyle === 'bamboo_rafter') {
        const topCrossGeo = makeRoundedBox(1.988, 0.068, 0.088, 0.012, 1, smooth);
        const topCross = markNamedPart(makeMesh('rafter_front_purlin', topCrossGeo, matTimber));
        topCross.position.set(0, L.wallH - 0.11, 0.30);
        animGroup.add(topCross);
        topCrossGeo.dispose();
    }

    // 7. Optional Hanging Tropical Bamboo Lantern (structure knob)
    if (hasLantern) {
        const lx = 0.72;
        const ly = winTopY - 0.08;
        const lz = L.wallD * 0.5 + 0.14;

        const arm = makeMesh('lantern_wall_bracket', makeRoundedBox(0.052, 0.052, 0.20, 0.008, 1, 2.4), matTimber);
        arm.position.set(lx, ly + 0.14, L.wallD * 0.5 + 0.08);
        animGroup.add(arm);

        const cord = makeMesh('lantern_hang_cord', makeRoundedBox(0.018, 0.10, 0.018, 0.004, 1, 2.0), matRope);
        cord.position.set(lx, ly + 0.08, lz);
        animGroup.add(cord);

        const capGeo = makeLatheProfile([[0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.75, 0.048], [0, 0.058]], lodSeg(10, 6));
        const topCap = makeMesh('lantern_top_cap', capGeo, matTimber);
        topCap.position.set(lx, ly + 0.01, lz);
        animGroup.add(topCap);
        capGeo.dispose();

        const cageGeo = makeLatheProfile([
            [0, -0.09], [L.rLantern * 0.65, -0.09], [L.rLantern, -0.03],
            [L.rLantern, 0.03], [L.rLantern * 0.65, 0.09], [0, 0.09]
        ], lodSeg(10, 6));
        const lanternCore = markNamedPart(makeMesh('lantern_glow_core', cageGeo, matGlow, false));
        lanternCore.position.set(lx, ly - 0.08, lz);
        animGroup.add(lanternCore);
        cageGeo.dispose();

        const brassRing = makeMesh('lantern_brass_collar', makeFaceted(new THREE.TorusGeometry(L.rLantern * 0.85, 0.012, 6, 10)), matBrass);
        brassRing.rotation.x = Math.PI * 0.5;
        brassRing.position.set(lx, ly - 0.165, lz);
        animGroup.add(brassRing);
    }

    // 8. Standard 2m Modular Snap Sockets, Window Sill Socket & Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.winBotY + 0.015, L.wallD * 0.5 + 0.055], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}