// Asset: plush_wall_to_wall_carpet | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked architectural floor tile, top-center y=0)
// Features: 3-layer subfloor/foam/plush stack, sculpted nap ribs, baseboard/threshold trim, recessed brass HVAC register

export const meta = {
    id: 'plush_wall_to_wall_carpet',
    name: 'Plush Wall-to-Wall Carpet',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_floor', 'walkable_surface'],
    sceneTags: ['carpet', 'floor', 'interior', 'modular', 'plush', 'cozy', 'architectural'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oatmeal', options: ['warm_oatmeal', 'sage_velvet', 'midnight_navy', 'blush_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pileHeight: { type: 'number', group: 'proportion', default: 0.045, min: 0.025, max: 0.075, step: 0.01 },
        edgeTrimStyle: { type: 'select', group: 'structure', default: 'wall_baseboard', options: ['wall_baseboard', 'threshold_bar', 'flush_tile'] },
        hasFloorRegister: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Warm Oatmeal Suite',
            values: { colorway: 'warm_oatmeal', accentColor: '', pileHeight: 0.045, edgeTrimStyle: 'wall_baseboard', hasFloorRegister: true, nightMode: false }
        },
        compact_min: {
            label: 'Low-Pile Seamless Tile',
            values: { colorway: 'warm_oatmeal', accentColor: '', pileHeight: 0.025, edgeTrimStyle: 'flush_tile', hasFloorRegister: false, nightMode: false }
        },
        grand_max: {
            label: 'Deep Plush Executive',
            values: { colorway: 'sage_velvet', accentColor: '', pileHeight: 0.075, edgeTrimStyle: 'wall_baseboard', hasFloorRegister: true, nightMode: false }
        },
        night_or_state: {
            label: 'Evening Cove Glow',
            values: { colorway: 'midnight_navy', accentColor: '#FF9E2C', pileHeight: 0.055, edgeTrimStyle: 'wall_baseboard', hasFloorRegister: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Brass Threshold Entry',
            values: { colorway: 'blush_cream', accentColor: '', pileHeight: 0.045, edgeTrimStyle: 'threshold_bar', hasFloorRegister: false, nightMode: false }
        }
    },
    relatedAssets: ['cozy_oak_baseboard_wall', 'stylized_lounge_sofa', 'recessed_brass_floor_vent', 'modern_coffee_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oatmeal', 'sage_velvet', 'midnight_navy', 'blush_cream'], 'warm_oatmeal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pileHeight = clamp(options.pileHeight, 0.025, 0.075, 0.045);
    const edgeTrimStyle = pick(options.edgeTrimStyle, ['wall_baseboard', 'threshold_bar', 'flush_tile'], 'wall_baseboard');
    const hasFloorRegister = options.hasFloorRegister !== undefined ? Boolean(options.hasFloorRegister) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pileHeight, edgeTrimStyle, hasFloorRegister, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_oatmeal: { carpet: '#D8C8B4', nap: '#C9B69E', baseboard: '#F5EFE6', wood: '#9C6B3F', foam: '#8B9AA8', brass: '#D4A24C', rubber: '#3A3E46', glow: '#FF9E2C' },
        sage_velvet: { carpet: '#7E9682', nap: '#6D8571', baseboard: '#F2EFE9', wood: '#8B5E3C', foam: '#7B8A94', brass: '#D4A24C', rubber: '#343A38', glow: '#FFB85C' },
        midnight_navy: { carpet: '#384B68', nap: '#2D3E58', baseboard: '#E8ECF2', wood: '#6E4726', foam: '#687684', brass: '#C8A458', rubber: '#282E38', glow: '#FF9E2C' },
        blush_cream: { carpet: '#E0C6BE', nap: '#D2B3AA', baseboard: '#FAF6F2', wood: '#A2734B', foam: '#8E99A4', brass: '#D9A85B', rubber: '#403B3D', glow: '#FFB074' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oatmeal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        pileH: pileHeight,
        padH: 0.022,
        subfloorH: 0.036,
        totalDepthY: pileHeight + 0.058,
        tuftRelief: 0.008 + (pileHeight - 0.025) * 0.14,
        baseboardH: 0.145,
        baseboardD: 0.032,
        thresholdW: 0.095,
        thresholdH: 0.018,
        regX: -0.50,
        regZ: -0.44,
        regW: 0.36,
        regD: 0.22,
        smooth: roleProfile.smoothness || 2.4
    });

    const matCarpet = makeMat('mat_carpet_primary', 'cloth_accent', {
        color: pal.carpet, roughness: 0.91, metalness: 0.0,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.65,
        aoYRange: [-L.totalDepthY, 0.02]
    });
    const matNap = makeMat('mat_carpet_nap', 'cloth_accent', {
        color: pal.nap, roughness: 0.87, metalness: 0.0,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.55
    });
    const matFoam = makeMat('mat_carpet_foam', 'primary_surface', {
        color: pal.foam, roughness: 0.89, metalness: 0.0
    });
    const matSubfloor = makeMat('mat_carpet_subfloor', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood'
    });
    const matBaseboard = makeMat('mat_carpet_baseboard', 'secondary_trim', {
        color: pal.baseboard, roughness: 0.46, metalness: 0.04,
        aoYRange: [0, L.baseboardH]
    });
    const matBrass = makeMat('mat_carpet_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_carpet_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.64, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matDuct = makeMat('mat_carpet_duct', 'metal_hardware', {
        color: '#22262E', roughness: 0.82, metalness: 0.14
    });
    const matNightCove = makeMat('mat_carpet_night_cove', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.05,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const matPileDecal = makeCanvasDecal('mat_carpet_pile_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const stripeCount = 8;
        const sw = w / stripeCount;
        for (let i = 0; i < stripeCount; i++) {
            const grad = ctx.createLinearGradient(i * sw, 0, (i + 1) * sw, 0);
            const alphaA = i % 2 === 0 ? 0.16 : 0.05;
            const alphaB = i % 2 === 0 ? 0.04 : 0.14;
            grad.addColorStop(0, `rgba(255,250,242,${alphaA})`);
            grad.addColorStop(0.5, `rgba(45,35,28,${alphaB})`);
            grad.addColorStop(1, `rgba(255,250,242,${alphaA})`);
            ctx.fillStyle = grad;
            ctx.fillRect(i * sw, 0, sw, h);
        }
        ctx.fillStyle = 'rgba(255,255,255,0.10)';
        for (let y = 6; y < h; y += 12) {
            for (let x = 6; x < w; x += 12) {
                const jx = ((x * 37 + y * 17) % 7) - 3;
                const jy = ((x * 13 + y * 29) % 7) - 3;
                ctx.fillRect(x + jx, y + jy, 3, 2);
            }
        }
        ctx.fillStyle = 'rgba(30,24,20,0.09)';
        for (let y = 10; y < h; y += 14) {
            for (let x = 9; x < w; x += 14) {
                const jx = ((x * 23 + y * 41) % 9) - 4;
                const jy = ((x * 19 + y * 31) % 9) - 4;
                ctx.fillRect(x + jx, y + jy, 2, 3);
            }
        }
        ctx.strokeStyle = 'rgba(40,32,26,0.12)';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
    }, {
        size: 512, roughness: 0.90, metalness: 0.0,
        transparent: true, polygonOffset: true, renderOrder: 2
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oatmeal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_carpet_primary) matByName.mat_carpet_primary.color.set(p.carpet);
        if (matByName.mat_carpet_nap) matByName.mat_carpet_nap.color.set(p.nap);
        if (matByName.mat_carpet_baseboard) matByName.mat_carpet_baseboard.color.set(p.baseboard);
        if (matByName.mat_carpet_subfloor) matByName.mat_carpet_subfloor.color.set(p.wood);
        if (matByName.mat_carpet_brass) matByName.mat_carpet_brass.color.set(p.brass);
        if (matByName.mat_carpet_night_cove) {
            matByName.mat_carpet_night_cove.color.set(g);
            setDayEmissive(matByName.mat_carpet_night_cove, g, 0.05);
            setNightEmissive(matByName.mat_carpet_night_cove, g, 1.5);
        }
    });

    // Primary 3-layer architectural floor stack (top surface locked at y = 0, exact 2.000m x 2.000m)
    const subfloorGeo = makeRoundedBox(L.tileW, L.subfloorH, L.tileD, 0.004, { segments: 1, smoothness: 2.4, flatAxes: ['x', 'z'] });
    const subfloorMesh = markNamedPart(makeMesh('carpet_subfloor', subfloorGeo, matSubfloor));
    subfloorMesh.position.set(0, -(L.pileH + L.padH + L.subfloorH * 0.5), 0);
    animGroup.add(subfloorMesh);
    subfloorGeo.dispose();

    const foamGeo = makeRoundedBox(L.tileW - 0.008, L.padH, L.tileD - 0.008, 0.004, { segments: 1, smoothness: 2.3, flatAxes: ['x', 'z'] });
    const foamMesh = markNamedPart(makeMesh('carpet_underlay_pad', foamGeo, matFoam));
    foamMesh.position.set(0, -(L.pileH + L.padH * 0.5), 0);
    animGroup.add(foamMesh);
    foamGeo.dispose();

    const plushGeo = makeRoundedBox(L.tileW, L.pileH, L.tileD, 0.006, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] });
    const plushBase = markNamedPart(makeMesh('carpet_plush_base', plushGeo, matCarpet));
    plushBase.position.set(0, -L.pileH * 0.5, 0);
    animGroup.add(plushBase);
    plushGeo.dispose();

    mountSurfaceDecal('carpet_pile_surface_decal', plushBase, matPileDecal, [1.96, 1.96], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Secondary sculpted plush nap ribs (soft broadloom pile tracks, clear of register footprint)
    const tuftH = L.tuftRelief + 0.008;
    const tuftY = -0.008 + tuftH * 0.5;
    const stripXs = [-0.84, -0.60, -0.36, -0.12, 0.12, 0.36, 0.60, 0.84];
    for (let i = 0; i < stripXs.length; i++) {
        const sx = stripXs[i];
        const hitsReg = hasFloorRegister && sx > (L.regX - L.regW * 0.5 - 0.08) && sx < (L.regX + L.regW * 0.5 + 0.08);
        const stripLen = hitsReg ? 1.02 : 1.82;
        const stripZ = hitsReg ? 0.36 : 0.0;
        const stripMat = i % 2 === 0 ? matNap : matCarpet;
        const stripGeo = makeRoundedBox(0.115, tuftH, stripLen, 0.007, 1, 2.5);
        const stripMesh = makeMesh(`carpet_tuft_strip_${i + 1}`, stripGeo, stripMat);
        stripMesh.position.set(sx, tuftY, stripZ);
        animGroup.add(stripMesh);
        stripGeo.dispose();
    }

    // Perimeter tucked broadloom cushion rolls (inset strictly within [-0.996, +0.996])
    const tuckH = L.tuftRelief + 0.009;
    const tuckY = -0.008 + tuckH * 0.5;
    const tuckSpecs = [
        ['carpet_edge_tuck_n', 1.94, 0.036, 0, -0.965],
        ['carpet_edge_tuck_s', 1.94, 0.036, 0, 0.965],
        ['carpet_edge_tuck_w', 0.036, 1.86, -0.965, 0],
        ['carpet_edge_tuck_e', 0.036, 1.86, 0.965, 0]
    ];
    for (const [name, w, d, px, pz] of tuckSpecs) {
        const tGeo = makeRoundedBox(w, tuckH, d, 0.006, 1, 2.4);
        const tMesh = makeMesh(name, tGeo, matNap);
        tMesh.position.set(px, tuckY, pz);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    // Tertiary subtle woven pile micro-tuft pillows for top-down & grazing-angle softness
    const weaveCoords = [
        [-0.72, 0.62], [0.24, -0.64], [0.72, -0.18],
        [-0.18, 0.24], [0.48, 0.58], [0.06, -0.22]
    ];
    const weaveH = L.tuftRelief + 0.010;
    const weaveGeo = makeRoundedBox(0.16, weaveH, 0.065, 0.007, 1, 2.6);
    for (let i = 0; i < weaveCoords.length; i++) {
        const wMesh = makeMesh(`carpet_pile_weave_${i + 1}`, weaveGeo, i % 2 === 0 ? matCarpet : matNap);
        wMesh.position.set(weaveCoords[i][0], -0.008 + weaveH * 0.5, weaveCoords[i][1]);
        animGroup.add(wMesh);
    }
    weaveGeo.dispose();

    // Structure Knob 1: Wall-to-Wall Architectural Edge Trim
    if (edgeTrimStyle === 'wall_baseboard') {
        const bbW = 1.992;
        const bbZ = -1.0 + L.baseboardD * 0.5 + 0.004;
        const bbProfile = [
            [-L.baseboardD * 0.5, 0],
            [L.baseboardD * 0.5, 0],
            [L.baseboardD * 0.5, L.baseboardH * 0.68],
            [L.baseboardD * 0.18, L.baseboardH * 0.84],
            [L.baseboardD * 0.18, L.baseboardH],
            [-L.baseboardD * 0.5, L.baseboardH]
        ];
        const bbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bbProfile, bbW, 0.004, { axis: 'x', cornerRadius: 0.004 }));
        const bbMesh = markNamedPart(makeMesh('wall_baseboard_skirting', bbGeo, matBaseboard));
        bbMesh.position.set(0, -0.006, bbZ);
        animGroup.add(bbMesh);
        bbGeo.dispose();

        const shoeGeo = makeRoundedBox(bbW - 0.008, 0.024, 0.022, 0.006, 1, 2.5);
        const shoeMesh = markNamedPart(makeMesh('wall_baseboard_shoe_molding', shoeGeo, matBaseboard));
        shoeMesh.position.set(0, 0.006, bbZ + L.baseboardD * 0.5 + 0.006);
        animGroup.add(shoeMesh);
        shoeGeo.dispose();

        const capGeo = makeRoundedBox(0.056, L.baseboardH + 0.012, L.baseboardD + 0.012, 0.005, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const plinth = makeMesh(`baseboard_corner_plinth_${tag}`, capGeo, matBaseboard);
            plinth.position.set(sgn * 0.964, (L.baseboardH + 0.012) * 0.5 - 0.006, bbZ + 0.002);
            animGroup.add(plinth);
        }
        capGeo.dispose();

        const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.014, 0.026, 0.003, 1, 2.6));
        for (const [ci, cx] of [[1, -0.58], [2, 0.58]]) {
            const clip = makeMesh(`baseboard_tack_clip_${ci}`, clipGeo, matBrass);
            clip.position.set(cx, 0.004, bbZ + L.baseboardD * 0.5 + 0.016);
            animGroup.add(clip);
        }
        clipGeo.dispose();

        // Localized architectural under-baseboard night LED cove strip (<= 3% surface area)
        const coveGeo = makeRoundedBox(1.80, 0.009, 0.010, 0.002, 1, 2.4);
        const coveMesh = markNamedPart(makeMesh('baseboard_night_cove_led', coveGeo, matNightCove, false));
        coveMesh.position.set(0, 0.021, bbZ + L.baseboardD * 0.5 + 0.004);
        animGroup.add(coveMesh);
        coveGeo.dispose();
    } else if (edgeTrimStyle === 'threshold_bar') {
        const barW = 1.992;
        const barZ = 1.0 - L.thresholdW * 0.5 - 0.004;
        const barProfile = [
            [-L.thresholdW * 0.5, 0],
            [L.thresholdW * 0.5, 0],
            [L.thresholdW * 0.44, L.thresholdH * 0.58],
            [L.thresholdW * 0.16, L.thresholdH],
            [-L.thresholdW * 0.16, L.thresholdH],
            [-L.thresholdW * 0.44, L.thresholdH * 0.58]
        ];
        const barGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(barProfile, barW, 0.003, { axis: 'x', cornerRadius: 0.004 }));
        const barMesh = markNamedPart(makeMesh('carpet_threshold_brass_bar', barGeo, matBrass));
        barMesh.position.set(0, -0.004, barZ);
        animGroup.add(barMesh);
        barGeo.dispose();

        const gripGeo = makeRoundedBox(barW - 0.012, 0.012, 0.024, 0.003, 1, 2.4);
        const gripMesh = markNamedPart(makeMesh('carpet_threshold_grip_strip', gripGeo, matRubber));
        gripMesh.position.set(0, 0.002, barZ - L.thresholdW * 0.5 - 0.008);
        animGroup.add(gripMesh);
        gripGeo.dispose();

        const screwGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.006, 8);
        const screwXs = [-0.82, -0.50, -0.17, 0.17, 0.50, 0.82];
        for (let i = 0; i < screwXs.length; i++) {
            const screw = makeMesh(`threshold_screw_${i + 1}`, screwGeo, matBrass);
            screw.position.set(screwXs[i], L.thresholdH - 0.003, barZ);
            animGroup.add(screw);
        }
        screwGeo.dispose();

        const cleatGeo = makeRoundedBox(0.036, L.thresholdH + 0.004, L.thresholdW + 0.008, 0.004, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cleat = makeMesh(`threshold_end_cleat_${tag}`, cleatGeo, matRubber);
            cleat.position.set(sgn * 0.972, (L.thresholdH + 0.004) * 0.5 - 0.004, barZ);
            animGroup.add(cleat);
        }
        cleatGeo.dispose();
    }

    // Structure Knob 2: Recessed Brass HVAC Floor Register Vent
    if (hasFloorRegister) {
        const bezelH = 0.024;
        const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.regW, bezelH, L.regD, 0.026, 0.016, 0.004, { upAxis: '+y' }));
        const bezelMesh = markNamedPart(makeMesh('floor_register_bezel', bezelGeo, matBrass));
        bezelMesh.position.set(L.regX, 0.004, L.regZ);
        animGroup.add(bezelMesh);
        bezelGeo.dispose();

        const ductGeo = makeRoundedBox(L.regW - 0.056, 0.010, L.regD - 0.056, 0.002, 1, 2.4);
        const ductMesh = makeMesh('floor_register_duct_cavity', ductGeo, matDuct);
        ductMesh.position.set(L.regX, 0.002, L.regZ);
        animGroup.add(ductMesh);
        ductGeo.dispose();

        const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.regW - 0.064, 0.006, 0.018, 0.002, 1, 2.5));
        for (let i = 0; i < 5; i++) {
            const lz = L.regZ - 0.064 + i * 0.032;
            const louver = makeMesh(`floor_register_louver_${i + 1}`, louverGeo, matBrass);
            louver.position.set(L.regX, 0.010, lz);
            louver.rotation.x = 0.28;
            animGroup.add(louver);
        }
        louverGeo.dispose();

        const damperGeo = makeRoundedBox(0.018, 0.010, 0.042, 0.003, 1, 2.5);
        const damperMesh = markNamedPart(makeMesh('floor_register_damper_tab', damperGeo, matRubber));
        damperMesh.position.set(L.regX + L.regW * 0.5 - 0.014, 0.015, L.regZ);
        animGroup.add(damperMesh);
        damperGeo.dispose();

        const regScrewGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.005, 8);
        const corners = [
            [-L.regW * 0.5 + 0.013, -L.regD * 0.5 + 0.013],
            [L.regW * 0.5 - 0.013, -L.regD * 0.5 + 0.013],
            [-L.regW * 0.5 + 0.013, L.regD * 0.5 - 0.013],
            [L.regW * 0.5 - 0.013, L.regD * 0.5 - 0.013]
        ];
        for (let i = 0; i < corners.length; i++) {
            const rs = makeMesh(`floor_register_screw_${i + 1}`, regScrewGeo, matBrass);
            rs.position.set(L.regX + corners[i][0], 0.016, L.regZ + corners[i][1]);
            animGroup.add(rs);
        }
        regScrewGeo.dispose();

        const ledPipGeo = makeRoundedBox(0.022, 0.005, 0.008, 0.002, 1, 2.4);
        const ledPip = makeMesh('floor_register_status_led', ledPipGeo, matNightCove, false);
        ledPip.position.set(L.regX - L.regW * 0.5 + 0.014, 0.016, L.regZ);
        animGroup.add(ledPip);
        ledPipGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_carpet_floor', type: 'box', parentNode: animGroup, layer: 'architecture' });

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