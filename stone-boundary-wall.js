// Asset: stone_boundary_wall | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m Stone Boundary Wall with twin inset estate piers, recessed masonry bays,
// selectable coping/iron-spear cresting, and optional wrought-iron pillar lantern.

export const meta = {
    id: 'stone_boundary_wall',
    name: 'Stone Boundary Wall',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_wall'],
    sceneTags: ['stone', 'wall', 'boundary', 'fence', 'modular', 'estate', 'masonry'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_estate', options: ['granite_estate', 'sandstone_manor', 'mossy_abbey'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 1.6, min: 1.2, max: 2.2, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'iron_spear', options: ['flat_coping', 'beveled_cap', 'iron_spear'] },
        hasLanternPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Granite Estate Wall',
            values: { colorway: 'granite_estate', accentColor: '', wallHeight: 1.6, topTrimStyle: 'iron_spear', hasLanternPost: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Flat Stone Wall',
            values: { colorway: 'granite_estate', accentColor: '', wallHeight: 1.2, topTrimStyle: 'flat_coping', hasLanternPost: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Sandstone Manor',
            values: { colorway: 'sandstone_manor', accentColor: '', wallHeight: 2.2, topTrimStyle: 'iron_spear', hasLanternPost: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Estate Dusk',
            values: { colorway: 'granite_estate', accentColor: '#FF9E2C', wallHeight: 1.8, topTrimStyle: 'iron_spear', hasLanternPost: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Abbey Ridge Wall',
            values: { colorway: 'mossy_abbey', accentColor: '#3FB950', wallHeight: 1.6, topTrimStyle: 'beveled_cap', hasLanternPost: false, nightMode: false }
        }
    },
    relatedAssets: ['stone_estate_gate', 'stone_wall_corner_pillar', 'wrought_iron_boundary_fence', 'stone_garden_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_estate', 'sandstone_manor', 'mossy_abbey'], 'granite_estate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.2, 2.2, 1.6);
    const topTrimStyle = pick(options.topTrimStyle, ['flat_coping', 'beveled_cap', 'iron_spear'], 'iron_spear');
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasLanternPost, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        granite_estate: {
            stone: '#7C848F',
            trim: '#5B626E',
            ashlar: '#8D95A0',
            moss: '#537352',
            iron: '#2E343D',
            brass: '#C99B49',
            glass: '#A8D8F0',
            glow: '#FF9E2C'
        },
        sandstone_manor: {
            stone: '#C8AE86',
            trim: '#9A805A',
            ashlar: '#D7C19E',
            moss: '#6A7B4F',
            iron: '#34363B',
            brass: '#D4A24C',
            glass: '#B8E0F5',
            glow: '#FFB14A'
        },
        mossy_abbey: {
            stone: '#6B776F',
            trim: '#4D5851',
            ashlar: '#7E8A81',
            moss: '#4B7D48',
            iron: '#2B3136',
            brass: '#B59452',
            glass: '#98D4C2',
            glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_estate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pierHVal = wallHeight + 0.22;
    const plinthHVal = 0.24;
    const copingHVal = 0.12;
    const baySpanVal = 1.30;
    const railHVal = topTrimStyle === 'iron_spear' ? 0.44 : 0.0;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        plinthH: plinthHVal,
        plinthD: 0.38,
        copingH: copingHVal,
        copingD: 0.40,
        pierX: 0.81,
        pierBaseW: 0.35,
        pierBaseH: plinthHVal + 0.04,
        pierBaseD: 0.46,
        pierShaftW: 0.30,
        pierShaftD: 0.42,
        pierCapW: 0.36,
        pierCapH: 0.085,
        pierCapD: 0.48,
        pierH: pierHVal,
        baySpan: baySpanVal,
        bayH: Math.max(0.56, wallHeight - plinthHVal - copingHVal - 0.14),
        railH: railHVal,
        aoTopY: pierHVal + 0.14
    });

    const smooth = roleProfile.smoothness || 2.5;
    const stoneRough = clamp(roleProfile.roughnessLadder?.primary, 0.84, 0.92, 0.88);
    const trimRough = clamp(roleProfile.roughnessLadder?.trim, 0.82, 0.90, 0.85);
    const ironRough = clamp(roleProfile.roughnessLadder?.metal, 0.24, 0.36, 0.30);

    const matStone = makeMat('mat_wall_stone', 'stone_mineral', {
        color: pal.stone, roughness: stoneRough, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.aoTopY]
    });
    const matTrim = makeMat('mat_wall_trim', 'stone_mineral', {
        color: pal.trim, roughness: trimRough, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.aoTopY]
    });
    const matAshlar = makeMat('mat_wall_ashlar', 'stone_mineral', {
        color: pal.ashlar, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone',
        aoYRange: [0, L.aoTopY]
    });
    const matMoss = makeMat('mat_wall_moss', 'secondary_trim', {
        color: pal.moss, roughness: 0.84, metalness: 0.0,
        aoYRange: [0, L.aoTopY]
    });
    const matIron = makeMat('mat_wall_iron', 'metal_hardware', {
        color: pal.iron, roughness: ironRough, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_wall_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_wall_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_wall_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_wall_crest_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.45;
        ctx2d.fillStyle = '#3B414A';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = w * 0.055;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - rOuter * 0.52);
        ctx2d.lineTo(cx + rOuter * 0.36, cy - rOuter * 0.24);
        ctx2d.lineTo(cx + rOuter * 0.28, cy + rOuter * 0.26);
        ctx2d.lineTo(cx, cy + rOuter * 0.52);
        ctx2d.lineTo(cx - rOuter * 0.28, cy + rOuter * 0.26);
        ctx2d.lineTo(cx - rOuter * 0.36, cy - rOuter * 0.24);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#2B3038';
        ctx2d.font = `bold ${Math.round(w * 0.24)}px serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('IV', cx, cy + w * 0.02, w * 0.44);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_estate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wall_stone) matByName.mat_wall_stone.color.set(p.stone);
        if (matByName.mat_wall_trim) matByName.mat_wall_trim.color.set(p.trim);
        if (matByName.mat_wall_ashlar) matByName.mat_wall_ashlar.color.set(p.ashlar);
        if (matByName.mat_wall_moss) matByName.mat_wall_moss.color.set(p.moss);
        if (matByName.mat_wall_iron) matByName.mat_wall_iron.color.set(p.iron);
        if (matByName.mat_wall_brass) matByName.mat_wall_brass.color.set(p.brass);
        if (matByName.mat_wall_glass) matByName.mat_wall_glass.color.set(p.glass);
        if (matByName.mat_wall_emissive) {
            matByName.mat_wall_emissive.color.set(g);
            setDayEmissive(matByName.mat_wall_emissive, g, 0.28);
            setNightEmissive(matByName.mat_wall_emissive, g, 1.6);
        }
    });

    // Primary continuous 2.000m mating slabs (flatAxes: ['x'] for seamless zero-V-groove tiling)
    const plinthGeo = makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const wallPlinth = markNamedPart(makeMesh('wall_plinth', plinthGeo, matTrim));
    wallPlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(wallPlinth);

    const coreH = L.wallH - L.plinthH - L.copingH;
    const coreGeo = makeRoundedBox(L.wallW, coreH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const wallCore = markNamedPart(makeMesh('wall_core', coreGeo, matStone));
    wallCore.position.set(0, L.plinthH + coreH * 0.5, 0);
    animGroup.add(wallCore);

    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.copingH, L.copingD, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }));
    const wallCoping = markNamedPart(makeMesh('wall_coping', copingGeo, matTrim));
    wallCoping.position.set(0, L.wallH - L.copingH * 0.5, 0);
    animGroup.add(wallCoping);

    // Subtle coping joint stones inboard of piers
    const seamGeo = makeRoundedBox(0.024, L.copingH + 0.008, L.copingD + 0.010, 0.004, 1, 2.5);
    for (const [idx, sx] of [-0.42, 0.0, 0.42].entries()) {
        const seam = makeMesh(`coping_joint_${idx + 1}`, seamGeo, matStone);
        seam.position.set(sx, L.wallH - L.copingH * 0.5 + 0.002, 0);
        animGroup.add(seam);
    }
    seamGeo.dispose();

    // Recessed architectural masonry bays on both front (+Z) and back (-Z) faces
    const bayPanelD = 0.048;
    const bayPanelZ = L.wallD * 0.5 + bayPanelD * 0.5 - 0.008;
    const bayPanelY = L.plinthH + coreH * 0.5;
    const bayGeo = makeRecessedPanel(1.14, L.bayH, bayPanelD, 0.072, 0.026, 0.008);
    const bayFront = markNamedPart(makeMesh('bay_panel_front', bayGeo, matTrim));
    bayFront.position.set(0, bayPanelY, bayPanelZ);
    animGroup.add(bayFront);

    const bayBack = markNamedPart(makeMesh('bay_panel_back', bayGeo, matTrim));
    bayBack.position.set(0, bayPanelY, -bayPanelZ);
    bayBack.rotation.y = Math.PI;
    animGroup.add(bayBack);
    bayGeo.dispose();

    // Deterministic chiseled ashlar relief blocks (front + back, inboard of piers)
    const ashlarSpecs = [
        [-0.34, 0.22, 1, 0.24, 0.11],
        [0.24, 0.20, 1, 0.26, 0.12],
        [-0.14, -0.18, 1, 0.28, 0.11],
        [0.36, -0.16, 1, 0.20, 0.10],
        [-0.28, 0.18, -1, 0.25, 0.11],
        [0.28, 0.14, -1, 0.22, 0.10],
        [-0.20, -0.20, -1, 0.26, 0.12],
        [0.26, -0.18, -1, 0.24, 0.11]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ayRel, zSign, aw, ah] = ashlarSpecs[i];
        const ay = bayPanelY + ayRel * L.bayH;
        const depthRelief = 0.016 + rand() * 0.006;
        const aGeo = makeRoundedBox(aw, ah, depthRelief, 0.005, 1, 2.4);
        const aMesh = makeMesh(`wall_ashlar_${i + 1}`, aGeo, i % 2 === 0 ? matAshlar : matStone);
        aMesh.position.set(ax, ay, zSign * (bayPanelZ - 0.004));
        aMesh.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    // Twin inset estate stone piers (strictly within |x| <= 0.990m < 0.998m)
    const shaftH = L.pierH - L.pierBaseH - L.pierCapH;
    const pierBaseGeo = makeRoundedBox(L.pierBaseW, L.pierBaseH, L.pierBaseD, 0.016, 1, smooth);
    const pierShaftGeo = makeRoundedBox(L.pierShaftW, shaftH, L.pierShaftD, 0.014, 1, smooth);
    const pierCollarGeo = makeRoundedBox(L.pierShaftW + 0.032, 0.052, L.pierShaftD + 0.032, 0.010, 1, smooth);
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierCapW, L.pierCapH, L.pierCapD, 0.016, 1, smooth));
    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.25, 0.095, 0.34, 0.014, { segments: 1, smoothness: 2.4, taper: 0.24 }));

    let rightPierShaft = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pierX;

        const pBase = markNamedPart(makeMesh(`pier_base_${tag}`, pierBaseGeo, matTrim));
        pBase.position.set(px, L.pierBaseH * 0.5, 0);
        animGroup.add(pBase);

        const pShaft = markNamedPart(makeMesh(`pier_shaft_${tag}`, pierShaftGeo, matStone));
        pShaft.position.set(px, L.pierBaseH + shaftH * 0.5, 0);
        animGroup.add(pShaft);
        if (sgn < 0) rightPierShaft = pShaft;

        const pCollar = makeMesh(`pier_collar_${tag}`, pierCollarGeo, matTrim);
        pCollar.position.set(px, L.pierH - L.pierCapH - 0.026, 0);
        animGroup.add(pCollar);

        const pCap = markNamedPart(makeMesh(`pier_cap_${tag}`, pierCapGeo, matTrim));
        pCap.position.set(px, L.pierH - L.pierCapH * 0.5, 0);
        animGroup.add(pCap);

        if (!(hasLanternPost && sgn > 0)) {
            const pFinial = markNamedPart(makeMesh(`pier_finial_${tag}`, finialGeo, matAshlar));
            pFinial.position.set(px, L.pierH + 0.042, 0);
            animGroup.add(pFinial);
        }
    }
    pierBaseGeo.dispose();
    pierShaftGeo.dispose();
    pierCollarGeo.dispose();
    pierCapGeo.dispose();
    finialGeo.dispose();

    // Brass boundary crest medallion + decal mounted on unobstructed front face of right pier
    if (rightPierShaft) {
        const rCrest = 0.088;
        const crestPlateGeo = new THREE.CylinderGeometry(rCrest, rCrest * 1.04, 0.022, 16);
        crestPlateGeo.rotateX(Math.PI * 0.5);
        const crestPlate = markNamedPart(makeMesh('pier_crest_plate_r', crestPlateGeo, matBrass));
        crestPlate.position.set(-L.pierX, L.pierBaseH + shaftH * 0.58, L.pierShaftD * 0.5 + 0.004);
        animGroup.add(crestPlate);
        mountSurfaceDecal('pier_crest_decal', crestPlate, crestDecalMat, [rCrest * 1.72, rCrest * 1.72], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });
        crestPlateGeo.dispose();
    }

    // Grounded base moss/cobble accents nestled against the plinth (zero float)
    const curbSpecs = [
        [-0.56, 0.045, L.plinthD * 0.5 + 0.015, 0.16, 0.09, 0.08],
        [0.48, 0.040, -L.plinthD * 0.5 - 0.012, 0.18, 0.08, 0.07]
    ];
    for (let i = 0; i < curbSpecs.length; i++) {
        const [cx, cy, cz, cw, ch, cd] = curbSpecs[i];
        const cGeo = makeRoundedBox(cw, ch, cd, 0.020, 1, 2.3);
        const cMesh = makeMesh(`base_stone_curb_${i + 1}`, cGeo, colorway === 'mossy_abbey' ? matMoss : matAshlar);
        cMesh.position.set(cx, cy, cz);
        cMesh.rotation.y = (rand() - 0.5) * 0.18;
        animGroup.add(cMesh);
        cGeo.dispose();
    }

    // Structure Knob 1: topTrimStyle ('flat_coping' | 'beveled_cap' | 'iron_spear')
    if (topTrimStyle === 'beveled_cap') {
        const saddlePts = [
            [-0.17, 0.0], [0.17, 0.0], [0.15, 0.04], [0.0, 0.14], [-0.15, 0.04]
        ];
        const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddlePts, L.baySpan + 0.06, 0.010, { axis: 'x', cornerRadius: 0.008 }));
        const saddleMesh = markNamedPart(makeMesh('coping_saddle_ridge', saddleGeo, matAshlar));
        saddleMesh.position.set(0, L.wallH - 0.008, 0);
        animGroup.add(saddleMesh);
        saddleGeo.dispose();

        const bossGeo = makeRoundedBox(0.09, 0.045, 0.09, 0.010, 1, 2.4);
        for (const [bi, bx] of [-0.42, 0.0, 0.42].entries()) {
            const boss = makeMesh(`ridge_stone_boss_${bi + 1}`, bossGeo, matTrim);
            boss.position.set(bx, L.wallH + 0.135, 0);
            animGroup.add(boss);
        }
        bossGeo.dispose();
    } else if (topTrimStyle === 'iron_spear') {
        const railSpan = L.baySpan + 0.08;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpan, 0.028, 0.032, 0.006, 1, 2.6));
        const botRailY = L.wallH + 0.075;
        const topRailY = L.wallH + L.railH - 0.09;

        const botRail = markNamedPart(makeMesh('iron_rail_lower', railGeo, matIron));
        botRail.position.set(0, botRailY, 0);
        animGroup.add(botRail);

        const topRail = markNamedPart(makeMesh('iron_rail_upper', railGeo, matIron));
        topRail.position.set(0, topRailY, 0);
        animGroup.add(topRail);
        railGeo.dispose();

        const picketH = L.railH - 0.02;
        const picketGeo = makeRoundedBox(0.022, picketH, 0.022, 0.005, 1, 2.5);
        const spearPts = [[0, 0.095], [0.026, 0.032], [0.012, 0.0], [-0.012, 0.0], [-0.026, 0.032]];
        const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spearPts, 0.018, 0.003, { axis: 'z', cornerRadius: 0.003 }));

        const picketCount = 7;
        for (let i = 0; i < picketCount; i++) {
            const t = (i / (picketCount - 1)) - 0.5;
            const px = t * (L.baySpan - 0.16);
            const picket = makeMesh(`iron_picket_${i + 1}`, picketGeo, matIron);
            picket.position.set(px, L.wallH + picketH * 0.5 - 0.012, 0);
            animGroup.add(picket);

            const spear = makeMesh(`iron_spearhead_${i + 1}`, spearGeo, i % 2 === 0 ? matBrass : matIron);
            spear.position.set(px, L.wallH + picketH - 0.022, 0);
            animGroup.add(spear);
        }
        picketGeo.dispose();
        spearGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.044, 0.008, 6, 12);
        for (const [ri, rx] of [-0.38, 0.0, 0.38].entries()) {
            const ring = makeMesh(`iron_scroll_ring_${ri + 1}`, ringGeo, matIron);
            ring.position.set(rx, (botRailY + topRailY) * 0.5, 0);
            animGroup.add(ring);
        }
        ringGeo.dispose();
    }

    // Structure Knob 2: hasLanternPost (wrought-iron estate lantern on left +X pier)
    if (hasLanternPost) {
        const lx = L.pierX;
        const lyBase = L.pierH;

        const lPlinth = markNamedPart(makeMesh('lantern_base_plinth', makeRoundedBox(0.18, 0.05, 0.18, 0.010, 1, 2.5), matIron));
        lPlinth.position.set(lx, lyBase + 0.018, 0);
        animGroup.add(lPlinth);

        const lNeck = makeMesh('lantern_neck', makeRoundedBox(0.09, 0.08, 0.09, 0.010, 1, 2.5), matIron);
        lNeck.position.set(lx, lyBase + 0.075, 0);
        animGroup.add(lNeck);

        const cageBotY = lyBase + 0.11;
        const cageTopY = lyBase + 0.36;
        const lCageFloor = makeMesh('lantern_cage_floor', makeRoundedBox(0.17, 0.028, 0.17, 0.006, 1, 2.5), matIron);
        lCageFloor.position.set(lx, cageBotY, 0);
        animGroup.add(lCageFloor);

        const cornerOff = 0.068;
        for (const [ci, [ox, oz]] of [[-cornerOff, -cornerOff], [cornerOff, -cornerOff], [cornerOff, cornerOff], [-cornerOff, cornerOff]].entries()) {
            makeStrutBetween(`lantern_mullion_${ci + 1}`, [lx + ox, cageBotY, oz], [lx + ox * 1.12, cageTopY, oz * 1.12], 0.010, matIron, {
                embed: 0.010, radialSeg: 6, parent: animGroup
            });
        }

        const lGlass = markNamedPart(makeMesh('lantern_glass_housing', makeRoundedBox(0.135, 0.23, 0.135, 0.008, 1, 2.4), matGlass, false));
        lGlass.position.set(lx, (cageBotY + cageTopY) * 0.5, 0);
        animGroup.add(lGlass);

        const lCore = markNamedPart(makeMesh('lantern_glow_core', makeFaceted(new THREE.OctahedronGeometry(0.044, 0)), matGlow, false));
        lCore.position.set(lx, (cageBotY + cageTopY) * 0.5 - 0.01, 0);
        animGroup.add(lCore);

        const lRoof = markNamedPart(makeMesh('lantern_roof_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.095, 0.24, 0.012, { segments: 1, smoothness: 2.5, taper: 0.22 })), matIron));
        lRoof.position.set(lx, cageTopY + 0.042, 0);
        animGroup.add(lRoof);

        const lSpire = makeMesh('lantern_finial_spire', makeRoundedBox(0.036, 0.075, 0.036, 0.008, { segments: 1, smoothness: 2.5, taper: 0.25 }), matBrass);
        lSpire.position.set(lx, cageTopY + 0.115, 0);
        animGroup.add(lSpire);
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, bayPanelY, bayPanelZ + 0.02], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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