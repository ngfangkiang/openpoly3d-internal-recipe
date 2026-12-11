// Asset: modular_metal_pillar | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked modular structural metal pillar with stepped plinth, selectable shaft profile, recessed service bays, and optional cross-bracing.

export const meta = {
    id: 'modular_metal_pillar',
    name: 'Modular Metal Pillar',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'load_bearing_column', 'tiling_wall'],
    sceneTags: ['modular', 'metal', 'pillar', 'column', 'industrial', 'sci-fi', 'steel'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gunmetal_steel', options: ['gunmetal_steel', 'hazard_industrial', 'clean_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        pillarStyle: { type: 'select', group: 'structure', default: 'octagonal_armored', options: ['octagonal_armored', 'i_beam_industrial', 'fluted_tech'] },
        hasCrossBraces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Armored Steel Pillar', values: { colorway: 'gunmetal_steel', accentColor: '', wallHeight: 3.0, pillarStyle: 'octagonal_armored', hasCrossBraces: true, nightMode: false } },
        compact_min: { label: 'Low Bare I-Beam', values: { colorway: 'gunmetal_steel', accentColor: '', wallHeight: 2.6, pillarStyle: 'i_beam_industrial', hasCrossBraces: false, nightMode: false } },
        grand_max: { label: 'Tall Hazard Column', values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', wallHeight: 3.4, pillarStyle: 'octagonal_armored', hasCrossBraces: true, nightMode: false } },
        night_or_state: { label: 'Titanium Tech Night', values: { colorway: 'clean_titanium', accentColor: '#00E5FF', wallHeight: 3.0, pillarStyle: 'fluted_tech', hasCrossBraces: true, nightMode: true } },
        alt_silhouette: { label: 'Braced I-Beam Bay', values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', wallHeight: 3.2, pillarStyle: 'i_beam_industrial', hasCrossBraces: true, nightMode: false } }
    },
    relatedAssets: ['modular_metal_wall', 'modular_metal_doorway', 'modular_metal_floor_grate', 'modular_industrial_catwalk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gunmetal_steel', 'hazard_industrial', 'clean_titanium'], 'gunmetal_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const pillarStyle = pick(options.pillarStyle, ['octagonal_armored', 'i_beam_industrial', 'fluted_tech'], 'octagonal_armored');
    const hasCrossBraces = options.hasCrossBraces !== undefined ? Boolean(options.hasCrossBraces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, pillarStyle, hasCrossBraces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        gunmetal_steel: { primary: '#56606D', trim: '#383F48', concrete: '#727A84', hardware: '#B8C4D0', brass: '#D4A24C', accent: '#00E5FF', decalBg: '#2C323B' },
        hazard_industrial: { primary: '#636B75', trim: '#343A42', concrete: '#7A7D78', hardware: '#C2CBD4', brass: '#D4A24C', accent: '#FF9E2C', decalBg: '#2A2D32' },
        clean_titanium: { primary: '#A7B3C0', trim: '#4A5462', concrete: '#7E8792', hardware: '#CBD5DF', brass: '#C9A258', accent: '#00E5FF', decalBg: '#323A46' }
    };
    const pal = PALETTES[colorway] || PALETTES.gunmetal_steel;
    const accentHex = resolveHex(accentColor, pal.accent);

    const headerTotalH = 0.34;
    const capitalH = 0.30;
    const capPlateH = 0.044;
    const plinthFootH = 0.19;
    const plinthPedH = 0.37;
    const shaftBotY = plinthFootH + plinthPedH;
    const headerBotY = wallHeight - headerTotalH;
    const capitalTopY = headerBotY - capPlateH;
    const capitalBotY = capitalTopY - capitalH;

    const L = strictLayout({
        moduleW: 2.0,
        wallH: wallHeight,
        curbH: 0.14,
        curbD: 0.40,
        curbRailH: 0.036,
        plinthFootW: 0.74,
        plinthFootH,
        plinthPedW: 0.58,
        plinthPedH,
        shaftBotY,
        shaftTopY: capitalBotY,
        shaftH: capitalBotY - shaftBotY,
        shaftHalfW: 0.22,
        shaftHalfD: 0.22,
        midY: (shaftBotY + capitalBotY) * 0.5,
        capitalBotY,
        capitalTopY,
        capitalH,
        capPlateH,
        headerBotY,
        headerTotalH,
        headerFlangeH: 0.044,
        headerWebD: 0.34,
        headerFlangeD: 0.44,
        rBolt: 0.022,
        rPipe: 0.026
    });

    const matConcrete = makeMat('mat_pillar_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matPrimary = makeMat('mat_pillar_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.46, metalness: 0.36, hdrMetalness: 0.72,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_pillar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.44, hdrMetalness: 0.78,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matHardware = makeMat('mat_pillar_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        aoYRange: [0, L.wallH]
    });
    const matBrass = makeMat('mat_pillar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        aoYRange: [0, L.wallH]
    });
    const matGlass = makeMat('mat_pillar_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matEmissive = makeMat('mat_pillar_emissive', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.04,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDecal = makeCanvasDecal('mat_pillar_stencil', (ctx, w, h) => {
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        const stripeW = w * 0.09;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + stripeW, 0);
            ctx.lineTo(sx + stripeW - h * 0.26, h * 0.26);
            ctx.lineTo(sx - h * 0.26, h * 0.26);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = Math.max(3, Math.round(h * 0.04));
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `700 ${Math.round(h * 0.38)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.66, w * 0.78);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gunmetal_steel;
        const acc = rHex(applied.accentColor, p.accent);
        if (matByName.mat_pillar_primary) matByName.mat_pillar_primary.color.set(p.primary);
        if (matByName.mat_pillar_trim) matByName.mat_pillar_trim.color.set(p.trim);
        if (matByName.mat_pillar_concrete) matByName.mat_pillar_concrete.color.set(p.concrete);
        if (matByName.mat_pillar_hardware) matByName.mat_pillar_hardware.color.set(p.hardware);
        if (matByName.mat_pillar_brass) matByName.mat_pillar_brass.color.set(p.brass);
        if (matByName.mat_pillar_emissive) {
            matByName.mat_pillar_emissive.color.set(acc);
            setDayEmissive(matByName.mat_pillar_emissive, acc, 0.22);
            setNightEmissive(matByName.mat_pillar_emissive, acc, 1.55);
        }
    });

    const makeOctPts = (halfW, chamfer) => [
        [-halfW + chamfer, -halfW], [halfW - chamfer, -halfW],
        [halfW, -halfW + chamfer], [halfW, halfW - chamfer],
        [halfW - chamfer, halfW], [-halfW + chamfer, halfW],
        [-halfW, halfW - chamfer], [-halfW, -halfW + chamfer]
    ];

    // 1. Floor Curbs (2.000m flush mating ends at x = ±1.000, butted cleanly to central plinth foot)
    const sideCurbW = (L.moduleW - L.plinthFootW) * 0.5;
    const curbGeo = makeRoundedBox(sideCurbW, L.curbH, L.curbD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const railGeo = makeRoundedBox(sideCurbW + 0.03, L.curbRailH, L.curbD - 0.10, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curb = markNamedPart(makeMesh(`floor_curb_${tag}`, curbGeo, matConcrete));
        curb.position.set(sgn * (L.moduleW * 0.5 - sideCurbW * 0.5), L.curbH * 0.5, 0);
        animGroup.add(curb);

        const rail = makeMesh(`floor_curb_rail_${tag}`, railGeo, matTrim);
        rail.position.set(sgn * (L.moduleW * 0.5 - (sideCurbW + 0.03) * 0.5), L.curbH + L.curbRailH * 0.5, 0);
        animGroup.add(rail);
    }
    curbGeo.dispose();
    railGeo.dispose();

    // 2. Top 2.000m Modular Header I-Beam Girder
    const headerWebH = L.headerTotalH - L.headerFlangeH * 2;
    const headerBotFlange = markNamedPart(makeMesh(
        'header_flange_bot',
        makeRoundedBox(L.moduleW, L.headerFlangeH, L.headerFlangeD, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matTrim
    ));
    headerBotFlange.position.set(0, L.headerBotY + L.headerFlangeH * 0.5, 0);
    animGroup.add(headerBotFlange);

    const headerWeb = markNamedPart(makeMesh(
        'header_girder_web',
        makeRoundedBox(L.moduleW, headerWebH, L.headerWebD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matPrimary
    ));
    headerWeb.position.set(0, L.headerBotY + L.headerFlangeH + headerWebH * 0.5, 0);
    animGroup.add(headerWeb);

    const headerTopFlange = markNamedPart(makeMesh(
        'header_flange_top',
        makeRoundedBox(L.moduleW, L.headerFlangeH, L.headerFlangeD, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matTrim
    ));
    headerTopFlange.position.set(0, L.wallH - L.headerFlangeH * 0.5, 0);
    animGroup.add(headerTopFlange);

    const stiffenerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, headerWebH - 0.008, L.headerFlangeD - 0.02, 0.006, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stiff = makeMesh(`header_stiffener_${tag}`, stiffenerGeo, matTrim);
        stiff.position.set(sgn * 0.72, L.headerBotY + L.headerFlangeH + headerWebH * 0.5, 0);
        animGroup.add(stiff);
    }
    stiffenerGeo.dispose();

    // 3. Central Hero Pillar Base Plinth & Anchor Bolts
    const plinthFoot = markNamedPart(makeMesh(
        'pillar_plinth_foot',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthFootW, L.plinthFootH, L.plinthFootW, 0.022, { segments: 2, smoothness: 2.4, taper: 0.94 })),
        matTrim
    ));
    plinthFoot.position.set(0, L.plinthFootH * 0.5, 0);
    animGroup.add(plinthFoot);

    const plinthPed = markNamedPart(makeMesh(
        'pillar_plinth_pedestal',
        makeRoundedBox(L.plinthPedW, L.plinthPedH, L.plinthPedW, 0.022, { segments: 2, smoothness: 2.4, taper: 0.90 }),
        matPrimary
    ));
    plinthPed.position.set(0, L.plinthFootH + L.plinthPedH * 0.5, 0);
    animGroup.add(plinthPed);

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.15, 0.042, 6);
    const boltPositions = [[-0.29, -0.29], [0.29, -0.29], [-0.29, 0.29], [0.29, 0.29]];
    for (let i = 0; i < boltPositions.length; i++) {
        const bolt = makeMesh(`plinth_anchor_bolt_${i + 1}`, boltGeo, matHardware);
        bolt.position.set(boltPositions[i][0], L.plinthFootH + 0.012, boltPositions[i][1]);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 4. Central Pillar Shaft (3 Distinct Structural Silhouettes)
    const shaftBuildH = L.shaftH + 0.024;
    if (pillarStyle === 'octagonal_armored') {
        const octGeo = makeBeveledExtrude(makeOctPts(L.shaftHalfW, 0.065), shaftBuildH, 0.010, { axis: 'y', cornerRadius: 0.008, bevelSegments: 2 });
        const shaftMesh = markNamedPart(makeMesh('pillar_core_shaft', octGeo, matPrimary));
        shaftMesh.position.set(0, L.midY, 0);
        animGroup.add(shaftMesh);
        octGeo.dispose();

        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, shaftBuildH - 0.06, 0.068, 0.010, 1, 2.5));
        const ribOffsets = [[-0.17, 0.17], [0.17, 0.17], [-0.17, -0.17], [0.17, -0.17]];
        for (let i = 0; i < ribOffsets.length; i++) {
            const rib = makeMesh(`pillar_corner_rib_${i + 1}`, ribGeo, matTrim);
            rib.position.set(ribOffsets[i][0], L.midY, ribOffsets[i][1]);
            rib.rotation.y = Math.PI * 0.25;
            animGroup.add(rib);
        }
        ribGeo.dispose();
    } else if (pillarStyle === 'i_beam_industrial') {
        const webMesh = markNamedPart(makeMesh(
            'pillar_ibeam_web',
            makeRoundedBox(0.14, shaftBuildH, L.shaftHalfD * 1.92, 0.012, 2, 2.5),
            matPrimary
        ));
        webMesh.position.set(0, L.midY, 0);
        animGroup.add(webMesh);

        const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, shaftBuildH, L.shaftHalfD * 2.12, 0.014, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const flg = markNamedPart(makeMesh(`pillar_ibeam_flange_${tag}`, flangeGeo, matTrim));
            flg.position.set(sgn * (L.shaftHalfW - 0.03), L.midY, 0);
            animGroup.add(flg);
        }
        flangeGeo.dispose();

        const crossPlateGeo = makeRoundedBox(0.32, 0.056, L.shaftHalfD * 1.76, 0.008, 1, 2.6);
        for (let i = 0; i < 2; i++) {
            const py = L.shaftBotY + L.shaftH * (i === 0 ? 0.28 : 0.72);
            const plate = makeMesh(`pillar_web_stiffener_${i + 1}`, crossPlateGeo, matTrim);
            plate.position.set(0, py, 0);
            animGroup.add(plate);
        }
        crossPlateGeo.dispose();
    } else {
        const halfH = shaftBuildH * 0.5;
        const rShaft = L.shaftHalfW * 0.96;
        const latheGeo = makeLatheProfile([
            [0, -halfH], [rShaft * 1.06, -halfH], [rShaft * 1.06, -halfH + 0.08],
            [rShaft, -halfH + 0.14], [rShaft * 0.95, 0], [rShaft, halfH - 0.14],
            [rShaft * 1.06, halfH - 0.08], [rShaft * 1.06, halfH], [0, halfH]
        ], 16, null, 28);
        const cylShaft = markNamedPart(makeMesh('pillar_core_cyl', latheGeo, matPrimary));
        cylShaft.position.set(0, L.midY, 0);
        animGroup.add(cylShaft);
        latheGeo.dispose();

        const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058, shaftBuildH - 0.10, 0.072, 0.012, 2, 2.5));
        const spineAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.25, -Math.PI * 0.75];
        for (let i = 0; i < spineAngles.length; i++) {
            const ang = spineAngles[i];
            const spine = makeMesh(`pillar_flute_spine_${i + 1}`, spineGeo, matTrim);
            spine.position.set(Math.cos(ang) * rShaft * 0.94, L.midY, Math.sin(ang) * rShaft * 0.94);
            spine.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(spine);
        }
        spineGeo.dispose();
    }

    // 5. Mid-Shaft Collar, Front/Back Recessed Service Bays & Decals
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.shaftHalfW + 0.056, 0.075), 0.16, 0.012, { axis: 'y', cornerRadius: 0.010 }));
    const midCollar = markNamedPart(makeMesh('pillar_mid_collar', collarGeo, matTrim));
    midCollar.position.set(0, L.midY - 0.12, 0);
    animGroup.add(midCollar);
    collarGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.016, 0.018, 0.022, 6);
    const rivetCoords = [[-0.14, 0.278], [0.14, 0.278], [-0.14, -0.278], [0.14, -0.278]];
    for (let i = 0; i < rivetCoords.length; i++) {
        const rv = makeMesh(`collar_rivet_${i + 1}`, rivetGeo, matHardware);
        rv.position.set(rivetCoords[i][0], L.midY - 0.12, rivetCoords[i][1]);
        rv.rotation.x = Math.PI * 0.5;
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    const bayY = L.midY + 0.26;
    const bayDepth = 0.068;
    const bayCenterZ = L.shaftHalfD + bayDepth * 0.5 - 0.012;
    for (const side of [{ tag: 'f', sgn: 1, face: '+z' }, { tag: 'b', sgn: -1, face: '-z' }]) {
        const bayGeo = makeRecessedPanel(0.24, 0.40, bayDepth, 0.032, 0.036, 0.008, { upAxis: side.face });
        const bay = markNamedPart(makeMesh(`pillar_service_bay_${side.tag}`, bayGeo, matTrim));
        bay.position.set(0, bayY, side.sgn * bayCenterZ);
        animGroup.add(bay);
        bayGeo.dispose();

        const strip = makeMesh(`pillar_status_core_${side.tag}`, makeRoundedBox(0.048, 0.24, 0.014, 0.004, 1, 2.6), matEmissive, false);
        strip.position.set(0, bayY, side.sgn * (bayCenterZ + 0.005));
        animGroup.add(strip);

        const lens = makeMesh(`pillar_status_glass_${side.tag}`, makeRoundedBox(0.072, 0.27, 0.008, 0.003, 1, 2.6), matGlass, false);
        lens.position.set(0, bayY, side.sgn * (bayCenterZ + 0.019));
        animGroup.add(lens);
    }

    mountSurfaceDecal('pillar_decal_front', plinthPed, matDecal, [0.30, 0.15], { face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto' });
    mountSurfaceDecal('pillar_decal_back', plinthPed, matDecal, [0.30, 0.15], { face: '-z', surfaceOffset: 0.005, conformToSurface: 'auto' });

    // 6. Upper Capital Crown & Header Mounting Flange
    const capitalFlare = markNamedPart(makeMesh(
        'pillar_capital_flare',
        bakeConvexEdgeHighlight(makeRoundedBox(0.50, L.capitalH, 0.50, 0.020, { segments: 2, smoothness: 2.4, taper: 1.24 })),
        matTrim
    ));
    capitalFlare.position.set(0, L.capitalBotY + L.capitalH * 0.5, 0);
    animGroup.add(capitalFlare);

    const capitalPlate = markNamedPart(makeMesh(
        'pillar_capital_plate',
        makeRoundedBox(0.68, L.capPlateH, 0.64, 0.012, 1, 2.6),
        matHardware
    ));
    capitalPlate.position.set(0, L.capitalTopY + L.capPlateH * 0.5, 0);
    animGroup.add(capitalPlate);

    // 7. Conditional Structural Cross-Braces, Flank Conduits & Clamps
    if (hasCrossBraces) {
        const gussetPts = [[0, 0], [0.24, 0], [0, -0.24]];
        const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.056, 0.008, { axis: 'z', cornerRadius: 0.010 }));
        const pipeH = L.shaftH + 0.04;
        const pipeGeo = new THREE.CylinderGeometry(L.rPipe, L.rPipe, pipeH, 10);
        const clampGeo = makeRoundedBox(0.072, 0.044, 0.082, 0.008, 1, 2.6);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `brace_strut_${tag}`,
                [sgn * (L.shaftHalfW + 0.01), L.capitalBotY - 0.36, 0],
                [sgn * 0.74, L.headerBotY + 0.01, 0],
                [0.036, 0.036],
                matHardware,
                { embed: 0.028, radialSeg: 8, parent: animGroup }
            );

            const gusset = markNamedPart(makeMesh(`brace_gusset_${tag}`, gussetGeo, matTrim));
            gusset.position.set(sgn * 0.31, L.headerBotY - 0.01, 0);
            if (sgn < 0) gusset.rotation.y = Math.PI;
            animGroup.add(gusset);

            const pipeX = sgn * (L.shaftHalfW + L.rPipe + 0.022);
            const pipe = markNamedPart(makeMesh(`conduit_pipe_${tag}`, pipeGeo, matHardware));
            pipe.position.set(pipeX, L.midY, 0.08);
            animGroup.add(pipe);

            for (const [ci, cy] of [[1, L.shaftBotY + L.shaftH * 0.25], [2, L.shaftBotY + L.shaftH * 0.75]]) {
                const clampMesh = makeMesh(`conduit_clamp_${tag}${ci}`, clampGeo, matBrass);
                clampMesh.position.set(pipeX - sgn * 0.012, cy, 0.08);
                animGroup.add(clampMesh);
            }
        }
        gussetGeo.dispose();
        pipeGeo.dispose();
        clampGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'modular_wall'] });
    addSocket('wall_mount', animGroup, [0, bayY + 0.34, L.shaftHalfD + 0.02], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_pillar_core', type: 'box', parentNode: animGroup,
        center: [0, L.wallH * 0.5, 0], halfExtents: [0.37, L.wallH * 0.5, 0.37], layer: 'architecture'
    });
    addCollider({
        name: 'col_header_girder', type: 'box', parentNode: animGroup,
        center: [0, L.headerBotY + L.headerTotalH * 0.5, 0], halfExtents: [1.0, L.headerTotalH * 0.5, L.headerFlangeD * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_floor_curb', type: 'box', parentNode: animGroup,
        center: [0, L.curbH * 0.5, 0], halfExtents: [1.0, L.curbH * 0.5, L.curbD * 0.5], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}