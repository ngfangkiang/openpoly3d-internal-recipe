// Asset: flat_roof_parapet | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Flat Roof Parapet Module · 3-Tier Exterior Facade + Roof Cant/Flashing + Utilities

export const meta = {
    id: 'flat_roof_parapet',
    name: 'Flat Roof Parapet',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'rooftop_edge'],
    sceneTags: ['parapet', 'flat_roof', 'modular', 'building', 'architecture', 'rooftop', 'urban'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'urban_concrete', options: ['urban_concrete', 'terracotta_brick', 'industrial_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        parapetHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.55, step: 0.1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'stepped_stone', options: ['flat_metal', 'stepped_stone', 'railing_guard'] },
        hasRoofUtilities: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Urban Concrete Parapet', values: { colorway: 'urban_concrete', accentColor: '', parapetHeight: 1.15, topTrimStyle: 'stepped_stone', hasRoofUtilities: true, nightMode: false } },
        compact_min: { label: 'Low Bare Parapet', values: { colorway: 'urban_concrete', accentColor: '', parapetHeight: 0.85, topTrimStyle: 'flat_metal', hasRoofUtilities: false, nightMode: false } },
        grand_max: { label: 'Tall Safety Rail Parapet', values: { colorway: 'industrial_slate', accentColor: '', parapetHeight: 1.55, topTrimStyle: 'railing_guard', hasRoofUtilities: true, nightMode: false } },
        night_or_state: { label: 'Night Beacon Parapet', values: { colorway: 'industrial_slate', accentColor: '#FF9E2C', parapetHeight: 1.25, topTrimStyle: 'railing_guard', hasRoofUtilities: true, nightMode: true } },
        alt_silhouette: { label: 'Terracotta Metal Cap', values: { colorway: 'terracotta_brick', accentColor: '#00E5FF', parapetHeight: 1.35, topTrimStyle: 'flat_metal', hasRoofUtilities: true, nightMode: false } }
    },
    relatedAssets: ['flat_roof_parapet_corner', 'rooftop_hvac_unit', 'modular_rooftop_access_hatch', 'modular_facade_window_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['urban_concrete', 'terracotta_brick', 'industrial_slate'], 'urban_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const parapetHeight = clamp(options.parapetHeight, 0.85, 1.55, 1.15);
    const topTrimStyle = pick(options.topTrimStyle, ['flat_metal', 'stepped_stone', 'railing_guard'], 'stepped_stone');
    const hasRoofUtilities = options.hasRoofUtilities !== undefined ? Boolean(options.hasRoofUtilities) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, parapetHeight, topTrimStyle, hasRoofUtilities, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        urban_concrete: {
            wall: '#8B929B', trim: '#69707A', membrane: '#383E46',
            metal: '#A8B4C0', steel: '#3A414A', beacon: '#FF9E2C', safety: '#E6B422'
        },
        terracotta_brick: {
            wall: '#9F5C49', trim: '#C8BCA8', membrane: '#3B3D42',
            metal: '#8A949E', steel: '#343A40', beacon: '#FF9E2C', safety: '#E6B422'
        },
        industrial_slate: {
            wall: '#5A636E', trim: '#414852', membrane: '#2D3239',
            metal: '#B4C0CC', steel: '#2E343C', beacon: '#00E5FF', safety: '#F2B705'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.urban_concrete;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const deckH = 0.24;
    const copingH = topTrimStyle === 'flat_metal' ? 0.11 : 0.16;
    const railH = topTrimStyle === 'railing_guard' ? 0.42 : 0.0;
    const totalH = deckH + parapetHeight + railH;

    const L = strictLayout({
        wallW: 2.0,
        deckH,
        deckD: 1.04,
        wallD: 0.30,
        wallZ: 0.33,
        parapetH: parapetHeight,
        copingH,
        shaftH: parapetHeight - copingH,
        railH,
        totalH,
        membraneH: 0.024,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
    });

    const matWall = makeMat('mat_parapet_wall', 'stone_mineral', {
        color: pal.wall, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.totalH], microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_parapet_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.04,
        aoYRange: [0, L.totalH], microTexture: true, microKind: 'stone'
    });
    const matMembrane = makeMat('mat_roof_membrane', 'primary_surface', {
        color: pal.membrane, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matFlashing = makeMat('mat_metal_flashing', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matSteel = makeMat('mat_dark_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
    });
    const matBeacon = makeMat('mat_beacon_lens', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.25,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matJunctionDecal = makeCanvasDecal('mat_junction_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E6B422';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E2228';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#1E2228';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16);
        ctx.lineTo(w * 0.72, h * 0.54);
        ctx.lineTo(w * 0.28, h * 0.54);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#E6B422';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('!', w * 0.5, h * 0.42, w * 0.35);
        ctx.fillStyle = '#1E2228';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('240V ROOF', w * 0.5, h * 0.76, w * 0.82);
    }, { width: 256, height: 256, roughness: 0.55, metalness: 0.05 });

    const matSafetyDecal = makeCanvasDecal('mat_roof_caution_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A2F36';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E6B422';
        for (let i = -h; i < w + h; i += 48) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 24, 0);
            ctx.lineTo(i + 24 - h, h);
            ctx.lineTo(i - h, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1B1F24';
        ctx.fillRect(w * 0.16, h * 0.22, w * 0.68, h * 0.56);
        ctx.fillStyle = '#F2C94C';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROOF EDGE', w * 0.5, h * 0.52, w * 0.62);
    }, { width: 512, height: 128, roughness: 0.78, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.urban_concrete;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_parapet_wall) matByName.mat_parapet_wall.color.set(p.wall);
        if (matByName.mat_parapet_trim) matByName.mat_parapet_trim.color.set(p.trim);
        if (matByName.mat_roof_membrane) matByName.mat_roof_membrane.color.set(p.membrane);
        if (matByName.mat_metal_flashing) matByName.mat_metal_flashing.color.set(p.metal);
        if (matByName.mat_dark_steel) matByName.mat_dark_steel.color.set(p.steel);
        if (matByName.mat_beacon_lens) {
            matByName.mat_beacon_lens.color.set(bHex);
            setDayEmissive(matByName.mat_beacon_lens, bHex, 0.25);
            setNightEmissive(matByName.mat_beacon_lens, bHex, 1.65);
        }
    });

    // 1. Primary Structural Roof Deck & Exterior Fascia (2.000m flat-X mating faces)
    const deckSlab = markNamedPart(makeMesh(
        'roof_deck_slab',
        makeRoundedBox(L.wallW, L.deckH, L.deckD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    deckSlab.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(deckSlab);

    const membraneD = 0.68;
    const membraneZ = -0.508 + membraneD * 0.5;
    const membranePad = markNamedPart(makeMesh(
        'roof_membrane_pad',
        makeRoundedBox(L.wallW, L.membraneH, membraneD, 0.006, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matMembrane
    ));
    membranePad.position.set(0, L.deckH + L.membraneH * 0.5, membraneZ);
    animGroup.add(membranePad);

    const fasciaD = 0.056;
    const fasciaH = L.deckH - 0.036;
    const fasciaBand = markNamedPart(makeMesh(
        'exterior_fascia_band',
        makeRoundedBox(L.wallW, fasciaH, fasciaD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    fasciaBand.position.set(0, fasciaH * 0.5 + 0.010, L.deckD * 0.5 + fasciaD * 0.5);
    animGroup.add(fasciaBand);

    const dripFlashing = markNamedPart(makeMesh(
        'exterior_drip_flashing',
        makeRoundedBox(L.wallW, 0.034, 0.078, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matFlashing
    ));
    dripFlashing.position.set(0, L.deckH + 0.006, L.deckD * 0.5 + 0.039);
    animGroup.add(dripFlashing);

    // 2. Parapet Wall Core & Interior Cant Strip + Counter-Flashing
    const wallOuterZ = L.wallZ + L.wallD * 0.5;
    const wallInnerZ = L.wallZ - L.wallD * 0.5;
    const parapetCore = markNamedPart(makeMesh(
        'parapet_wall_core',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matWall
    ));
    parapetCore.position.set(0, L.deckH + L.shaftH * 0.5, L.wallZ);
    animGroup.add(parapetCore);

    const basePlinth = makeMesh(
        'parapet_base_plinth',
        makeRoundedBox(L.wallW, 0.10, 0.036, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    );
    basePlinth.position.set(0, L.deckH + 0.05, wallOuterZ + 0.018);
    animGroup.add(basePlinth);

    const cantGeo = makeBeveledExtrude([[0.0, 0.0], [0.10, 0.0], [0.10, 0.10]], L.wallW, 0, { axis: 'x', bevelSegments: 0 });
    const cantStrip = markNamedPart(makeMesh('cant_strip_wedge', cantGeo, matMembrane));
    cantStrip.position.set(0, L.deckH + L.membraneH, wallInnerZ - 0.10);
    animGroup.add(cantStrip);
    cantGeo.dispose();

    const counterFlashH = 0.09;
    const counterFlashing = markNamedPart(makeMesh(
        'interior_counter_flashing',
        makeRoundedBox(L.wallW, counterFlashH, 0.018, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matFlashing
    ));
    counterFlashing.position.set(0, L.deckH + L.membraneH + 0.10 + counterFlashH * 0.5, wallInnerZ - 0.009);
    animGroup.add(counterFlashing);

    const rBolt = 0.009;
    const fastenerGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.014, 8);
    fastenerGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 6; i++) {
        const fx = -0.82 + i * 0.328;
        const bolt = makeMesh(`flashing_fastener_${i + 1}`, fastenerGeo, matSteel);
        bolt.position.set(fx, L.deckH + L.membraneH + 0.10 + counterFlashH * 0.55, wallInnerZ - 0.020);
        animGroup.add(bolt);
    }
    fastenerGeo.dispose();

    // 3. Exterior 3-Tier Architectural Facade Relief (Recessed Bays, Pilasters, Formwork Ties)
    const bayH = clamp(L.shaftH - 0.24, 0.38, 1.12, 0.68);
    const bayY = L.deckH + 0.12 + bayH * 0.5;
    const bayGeo = makeRecessedPanel(0.72, bayH, 0.048, 0.056, 0.028, 0.008, { upAxis: '+z' });
    for (const [sgn, tag] of [[-1, 'r'], [1, 'l']]) {
        const bay = markNamedPart(makeMesh(`facade_recess_bay_${tag}`, bayGeo, matWall));
        bay.position.set(sgn * 0.46, bayY, wallOuterZ + 0.024);
        animGroup.add(bay);
    }
    bayGeo.dispose();

    const pilasterH = L.shaftH - 0.12;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, pilasterH, 0.062, 0.012, 1, L.smooth));
    for (const [px, tag] of [[-0.91, 'r'], [0.0, 'c'], [0.91, 'l']]) {
        const pil = markNamedPart(makeMesh(`facade_pilaster_${tag}`, pilasterGeo, matTrim));
        pil.position.set(px, L.deckH + 0.10 + pilasterH * 0.5, wallOuterZ + 0.031);
        animGroup.add(pil);
    }
    pilasterGeo.dispose();

    const tieGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.016, 8);
    tieGeo.rotateX(Math.PI * 0.5);
    const tiePositions = [[-0.62, bayY + bayH * 0.22], [-0.30, bayY + bayH * 0.22], [0.30, bayY + bayH * 0.22], [0.62, bayY + bayH * 0.22]];
    for (let i = 0; i < tiePositions.length; i++) {
        const tie = makeMesh(`facade_formwork_tie_${i + 1}`, tieGeo, matSteel);
        tie.position.set(tiePositions[i][0], tiePositions[i][1], wallOuterZ + 0.024);
        animGroup.add(tie);
    }
    tieGeo.dispose();

    // 4. Rainwater Drainage Scupper (Through-Wall Exterior Spout + Interior Strainer)
    const scupperX = 0.46;
    const scupperY = L.deckH + 0.11;
    const scupperChute = markNamedPart(makeMesh(
        'scupper_chute_outer',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.18, 0.11, 0.14, 0.022, 0.11, 0.006, { upAxis: '+z' })),
        matFlashing
    ));
    scupperChute.position.set(scupperX, scupperY, wallOuterZ + 0.07);
    animGroup.add(scupperChute);

    const scupperFlange = makeMesh(
        'scupper_flange_outer',
        makeRoundedBox(0.24, 0.16, 0.022, 0.008, 1, 2.5),
        matSteel
    );
    scupperFlange.position.set(scupperX, scupperY, wallOuterZ + 0.011);
    animGroup.add(scupperFlange);

    const scupperGrate = markNamedPart(makeMesh(
        'scupper_grate_inner',
        makeRecessedPanel(0.18, 0.11, 0.032, 0.022, 0.018, 0.005, { upAxis: '-z' }),
        matSteel
    ));
    scupperGrate.position.set(scupperX, scupperY + 0.01, wallInnerZ - 0.016);
    animGroup.add(scupperGrate);

    // 5. Top Coping Cap & Structural Style Variants (`flat_metal` | `stepped_stone` | `railing_guard`)
    const copingBaseY = L.deckH + L.shaftH;
    if (topTrimStyle === 'flat_metal') {
        const capMain = markNamedPart(makeMesh(
            'coping_cap_main',
            makeRoundedBox(L.wallW, L.copingH, L.wallD + 0.11, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
            matFlashing
        ));
        capMain.position.set(0, copingBaseY + L.copingH * 0.5, L.wallZ);
        animGroup.add(capMain);

        const dripGeo = makeRoundedBox(L.wallW, 0.044, 0.020, 0.005, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
        const dripF = makeMesh('coping_drip_front', dripGeo, matFlashing);
        dripF.position.set(0, copingBaseY - 0.010, L.wallZ + (L.wallD + 0.11) * 0.5 - 0.010);
        const dripB = makeMesh('coping_drip_back', dripGeo, matFlashing);
        dripB.position.set(0, copingBaseY - 0.010, L.wallZ - (L.wallD + 0.11) * 0.5 + 0.010);
        animGroup.add(dripF, dripB);
        dripGeo.dispose();

        const seamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.026, L.wallD + 0.125, 0.006, 1, 2.5));
        for (const [idx, sx] of [-0.66, 0.0, 0.66].entries()) {
            const seam = makeMesh(`coping_seam_rib_${idx + 1}`, seamGeo, matSteel);
            seam.position.set(sx, copingBaseY + L.copingH + 0.010, L.wallZ);
            animGroup.add(seam);
        }
        seamGeo.dispose();
    } else {
        const lowerCapH = L.copingH * 0.44;
        const upperCapH = L.copingH * 0.56;
        const capLower = markNamedPart(makeMesh(
            'coping_cap_lower',
            makeRoundedBox(L.wallW, lowerCapH, L.wallD + 0.08, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
            matTrim
        ));
        capLower.position.set(0, copingBaseY + lowerCapH * 0.5, L.wallZ);
        animGroup.add(capLower);

        const capUpper = markNamedPart(makeMesh(
            'coping_cap_upper',
            makeRoundedBox(L.wallW, upperCapH, L.wallD + 0.15, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
            matTrim
        ));
        capUpper.position.set(0, copingBaseY + lowerCapH + upperCapH * 0.5, L.wallZ);
        animGroup.add(capUpper);

        const jointGeo = makeRoundedBox(0.022, upperCapH + 0.012, L.wallD + 0.164, 0.005, 1, 2.5);
        for (const [idx, jx] of [-0.50, 0.50].entries()) {
            const jnt = makeMesh(`coping_stone_joint_${idx + 1}`, jointGeo, matWall);
            jnt.position.set(jx, copingBaseY + lowerCapH + upperCapH * 0.5, L.wallZ);
            animGroup.add(jnt);
        }
        jointGeo.dispose();
    }

    if (topTrimStyle === 'railing_guard') {
        const railBaseY = copingBaseY + L.copingH;
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.022, 0.14, 0.006, 1, 2.5));
        const rPost = 0.024;
        const postGeo = new THREE.CylinderGeometry(rPost, rPost, L.railH - 0.02, 10);
        const capBoltGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.016, 6);
        for (const [sgn, tag] of [[-1, 'r'], [1, 'l']]) {
            const px = sgn * 0.64;
            const plate = makeMesh(`guardrail_plate_${tag}`, plateGeo, matSteel);
            plate.position.set(px, railBaseY + 0.011, L.wallZ);
            const post = markNamedPart(makeMesh(`guardrail_post_${tag}`, postGeo, matSteel));
            post.position.set(px, railBaseY + (L.railH - 0.02) * 0.5 + 0.01, L.wallZ);
            animGroup.add(plate, post);

            for (const [bx, bz, bi] of [[-0.045, -0.045, 1], [0.045, 0.045, 2]]) {
                const pb = makeMesh(`guardrail_bolt_${tag}_${bi}`, capBoltGeo, matFlashing);
                pb.position.set(px + bx, railBaseY + 0.024, L.wallZ + bz);
                animGroup.add(pb);
            }
        }
        plateGeo.dispose();
        postGeo.dispose();
        capBoltGeo.dispose();

        const topRail = markNamedPart(makeMesh(
            'guardrail_top_bar',
            makeRoundedBox(L.wallW, 0.042, 0.042, 0.012, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
            matFlashing
        ));
        topRail.position.set(0, railBaseY + L.railH - 0.021, L.wallZ);
        const midRail = markNamedPart(makeMesh(
            'guardrail_mid_bar',
            makeRoundedBox(L.wallW, 0.030, 0.030, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
            matSteel
        ));
        midRail.position.set(0, railBaseY + L.railH * 0.50, L.wallZ);
        animGroup.add(topRail, midRail);
    }

    // 6. Optional Interior Rooftop Utilities (Conduits, Junction Box, Warning Beacon, Caution Striping)
    if (hasRoofUtilities) {
        const conduitY1 = L.deckH + L.shaftH * 0.52;
        const conduitY2 = conduitY1 + 0.095;
        const rPipe = 0.019;
        const pipeGeo = new THREE.CylinderGeometry(rPipe, rPipe, L.wallW, 10);
        pipeGeo.rotateZ(Math.PI * 0.5);
        for (const [idx, cy] of [conduitY1, conduitY2].entries()) {
            const pipe = markNamedPart(makeMesh(`roof_conduit_pipe_${idx + 1}`, pipeGeo, matFlashing));
            pipe.position.set(0, cy, wallInnerZ - 0.038);
            animGroup.add(pipe);
        }
        pipeGeo.dispose();

        const clampGeo = makeRoundedBox(0.032, 0.145, 0.056, 0.006, 1, 2.5);
        for (const [idx, cx] of [-0.74, 0.0, 0.74].entries()) {
            const clp = makeMesh(`conduit_clamp_${idx + 1}`, clampGeo, matSteel);
            clp.position.set(cx, (conduitY1 + conduitY2) * 0.5, wallInnerZ - 0.028);
            animGroup.add(clp);
        }
        clampGeo.dispose();

        const jBox = markNamedPart(makeMesh(
            'roof_junction_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.24, 0.11, 0.012, 1, 2.4)),
            matSteel
        ));
        jBox.position.set(-0.36, (conduitY1 + conduitY2) * 0.5, wallInnerZ - 0.055);
        animGroup.add(jBox);

        mountSurfaceDecal('junction_warning_decal', jBox, matJunctionDecal, [0.16, 0.16], {
            face: '-z', surfaceOffset: 0.0045
        });

        const beaconY = L.deckH + L.shaftH * 0.78;
        const beaconBase = markNamedPart(makeMesh(
            'roof_beacon_housing',
            makeRoundedBox(0.14, 0.20, 0.052, 0.014, 1, 2.4),
            matSteel
        ));
        beaconBase.position.set(0.36, beaconY, wallInnerZ - 0.026);
        animGroup.add(beaconBase);

        const beaconLens = markNamedPart(makeMesh(
            'roof_beacon_lens',
            makeRoundedBox(0.092, 0.13, 0.044, 0.018, 2, 2.2),
            matBeacon,
            false
        ));
        beaconLens.position.set(0.36, beaconY, wallInnerZ - 0.054);
        animGroup.add(beaconLens);

        const cageBarGeo = makeRoundedBox(0.11, 0.012, 0.056, 0.003, 1, 2.6);
        for (const [idx, oy] of [-0.036, 0.036].entries()) {
            const bar = makeMesh(`beacon_guard_bar_${idx + 1}`, cageBarGeo, matFlashing);
            bar.position.set(0.36, beaconY + oy, wallInnerZ - 0.056);
            animGroup.add(bar);
        }
        cageBarGeo.dispose();

        mountSurfaceDecal('roof_edge_caution_decal', membranePad, matSafetyDecal, [0.84, 0.18], {
            face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 0.06]
        });
    }

    // 7. Standard 2m Modular Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.deckH + L.membraneH, -0.22], [0, 0, 0], { accepts: ['prop_small', 'pipe_port'] });

    addCollider({
        name: 'col_roof_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckH * 0.5, 0],
        halfExtents: [L.wallW * 0.5, L.deckH * 0.5, L.deckD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_parapet_wall',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckH + (L.parapetH + L.railH) * 0.5, L.wallZ],
        halfExtents: [L.wallW * 0.5, (L.parapetH + L.railH) * 0.5, (L.wallD + 0.15) * 0.5],
        layer: 'architecture'
    });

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