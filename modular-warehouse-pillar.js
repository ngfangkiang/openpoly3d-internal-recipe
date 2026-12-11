// Asset: modular_warehouse_pillar | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Structural Warehouse Column & Overhead Gantry Tie-Beam Module

export const meta = {
    id: 'modular_warehouse_pillar',
    name: 'Modular Warehouse Pillar',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'structural_column', 'tiling_bay'],
    sceneTags: ['warehouse', 'pillar', 'column', 'industrial', 'logistics', 'modular', 'gantry'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_yellow', options: ['safety_yellow', 'logistics_blue', 'steel_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.8, step: 0.2 },
        columnStyle: { type: 'select', group: 'structure', default: 'i_beam', options: ['i_beam', 'concrete_wrapped', 'lattice_braced'] },
        hasSafetyCage: { type: 'boolean', group: 'structure', default: true },
        hasBeaconLight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Safety Yellow I-Beam',
            values: { colorway: 'safety_yellow', accentColor: '', pillarHeight: 3.2, columnStyle: 'i_beam', hasSafetyCage: true, hasBeaconLight: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Steel Column',
            values: { colorway: 'logistics_blue', accentColor: '', pillarHeight: 2.8, columnStyle: 'i_beam', hasSafetyCage: false, hasBeaconLight: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Lattice Gantry Bay',
            values: { colorway: 'safety_yellow', accentColor: '', pillarHeight: 3.8, columnStyle: 'lattice_braced', hasSafetyCage: true, hasBeaconLight: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Shift Beacon Bay',
            values: { colorway: 'logistics_blue', accentColor: '#FF9E2C', pillarHeight: 3.4, columnStyle: 'i_beam', hasSafetyCage: true, hasBeaconLight: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Concrete-Jacketed Crimson',
            values: { colorway: 'steel_crimson', accentColor: '#00E5FF', pillarHeight: 3.2, columnStyle: 'concrete_wrapped', hasSafetyCage: false, hasBeaconLight: true, nightMode: false }
        }
    },
    relatedAssets: ['modular_warehouse_pallet_rack', 'modular_warehouse_loading_wall', 'industrial_forklift_truck', 'warehouse_safety_bollard_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_yellow', 'logistics_blue', 'steel_crimson'], 'safety_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 2.8, 3.8, 3.2);
    const columnStyle = pick(options.columnStyle, ['i_beam', 'concrete_wrapped', 'lattice_braced'], 'i_beam');
    const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
    const hasBeaconLight = options.hasBeaconLight !== undefined ? Boolean(options.hasBeaconLight) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pillarHeight, columnStyle, hasSafetyCage, hasBeaconLight, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        safety_yellow: { steel: '#4D5866', hazard: '#E5A823', concrete: '#838A94', iron: '#2F363F', beacon: '#FF9E2C', box: '#5E6875' },
        logistics_blue: { steel: '#2F5D8A', hazard: '#E89F24', concrete: '#7D8590', iron: '#2D343D', beacon: '#FF9E2C', box: '#4A5563' },
        steel_crimson: { steel: '#8F363D', hazard: '#D9A126', concrete: '#7E828A', iron: '#2E333B', beacon: '#00E5FF', box: '#525A66' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_yellow;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        bayW: 2.0,
        pillarHeight,
        plinthBaseW: 0.64,
        plinthBaseH: 0.16,
        plinthCollarW: 0.52,
        plinthCollarH: 0.14,
        anchorPlateW: 0.42,
        anchorPlateH: 0.036,
        colW: 0.30,
        colD: 0.30,
        flangeT: 0.044,
        webT: 0.048,
        headerH: 0.32,
        headerBotD: 0.34,
        headerTopD: 0.36,
        headerFlangeT: 0.048,
        headerBotY: pillarHeight - 0.32,
        jacketTopY: 1.52,
        braceBotY: pillarHeight - 0.96,
        rBolt: 0.018,
        rPipe: 0.016,
        rCageTube: 0.022,
        rBeacon: 0.056
    });

    const matSteel = makeMat('mat_wh_steel', 'primary_surface', {
        color: pal.steel,
        roughness: Math.max(0.38, Math.min(0.50, roleProfile.roughnessLadder.primary || 0.44)),
        metalness: 0.34,
        hdrMetalness: 0.54,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.pillarHeight]
    });
    const matHazard = makeMat('mat_wh_hazard', 'secondary_trim', {
        color: pal.hazard,
        roughness: 0.42,
        metalness: 0.14,
        hdrMetalness: 0.24,
        weathering: 'subtle',
        aoYRange: [0, L.pillarHeight]
    });
    const matConcrete = makeMat('mat_wh_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: [0, L.pillarHeight]
    });
    const matIron = makeMat('mat_wh_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal',
        weathering: 'subtle',
        aoYRange: [0, L.pillarHeight]
    });
    const matBox = makeMat('mat_wh_jbox', 'secondary_trim', {
        color: pal.box,
        roughness: 0.48,
        metalness: 0.28,
        hdrMetalness: 0.48,
        aoYRange: [0, L.pillarHeight]
    });
    const matLens = makeMat('mat_wh_lens', 'glass_clear', {
        color: beaconHex,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.56,
        depthWrite: false
    });
    const matBeacon = makeMat('mat_wh_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matAisleDecal = makeCanvasDecal('mat_wh_aisle_decal', (ctx, w, h) => {
        ctx.fillStyle = '#20262E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = Math.round(w * 0.045);
        ctx.strokeRect(w * 0.04, h * 0.04, w * 0.92, h * 0.92);

        const stripeH = h * 0.20;
        ctx.save();
        ctx.beginPath();
        ctx.rect(w * 0.06, h * 0.07, w * 0.88, stripeH);
        ctx.clip();
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(w * 0.06, h * 0.07, w * 0.88, stripeH);
        ctx.fillStyle = '#181C22';
        for (let sx = -h; sx < w + h; sx += w * 0.18) {
            ctx.beginPath();
            ctx.moveTo(sx, h * 0.07);
            ctx.lineTo(sx + w * 0.09, h * 0.07);
            ctx.lineTo(sx + w * 0.01, h * 0.07 + stripeH);
            ctx.lineTo(sx - w * 0.08, h * 0.07 + stripeH);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();

        ctx.fillStyle = '#F2F5F8';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(h * 0.22)}px sans-serif`;
        ctx.fillText('BAY A-04', w * 0.5, h * 0.48, w * 0.84);

        ctx.fillStyle = pal.hazard;
        ctx.font = `bold ${Math.round(h * 0.13)}px monospace`;
        ctx.fillText('LOAD MAX 12T', w * 0.5, h * 0.72, w * 0.84);

        ctx.fillStyle = '#9BA6B2';
        ctx.font = `bold ${Math.round(h * 0.09)}px monospace`;
        ctx.fillText('ZONE 02 // CLEAR', w * 0.5, h * 0.87, w * 0.84);
    }, { width: 256, height: 256, roughness: 0.46, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_wh_steel) matByName.mat_wh_steel.color.set(p.steel);
        if (matByName.mat_wh_hazard) matByName.mat_wh_hazard.color.set(p.hazard);
        if (matByName.mat_wh_concrete) matByName.mat_wh_concrete.color.set(p.concrete);
        if (matByName.mat_wh_jbox) matByName.mat_wh_jbox.color.set(p.box);
        if (matByName.mat_wh_lens) matByName.mat_wh_lens.color.set(bHex);
        if (matByName.mat_wh_beacon) {
            matByName.mat_wh_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_wh_beacon, bHex, 0.28);
            setNightEmissive(matByName.mat_wh_beacon, bHex, 1.65);
        }
    });

    const plinthBase = markNamedPart(makeMesh(
        'pillar_plinth_base',
        makeRoundedBox(L.plinthBaseW, L.plinthBaseH, L.plinthBaseW, 0.018, 2, 2.4),
        matConcrete
    ));
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthCollar = markNamedPart(makeMesh(
        'pillar_plinth_collar',
        makeRoundedBox(L.plinthCollarW, L.plinthCollarH, L.plinthCollarW, 0.014, 2, 2.5, 0.92),
        matConcrete
    ));
    plinthCollar.position.set(0, L.plinthBaseH + L.plinthCollarH * 0.5 - 0.012, 0);
    animGroup.add(plinthCollar);

    const plinthTopY = L.plinthBaseH + L.plinthCollarH - 0.012;
    const anchorPlate = markNamedPart(makeMesh(
        'pillar_anchor_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.anchorPlateW, L.anchorPlateH, L.anchorPlateW, 0.008, 1, 2.6)),
        matIron
    ));
    anchorPlate.position.set(0, plinthTopY + L.anchorPlateH * 0.5 - 0.008, 0);
    animGroup.add(anchorPlate);

    const anchorTopY = plinthTopY + L.anchorPlateH - 0.008;
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.044, 6);
    const boltOff = L.anchorPlateW * 0.39;
    let boltIdx = 1;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`pillar_anchor_bolt_${boltIdx++}`, boltGeo, matIron);
            bolt.position.set(sx * boltOff, anchorTopY + 0.010, sz * boltOff);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const shaftBotY = anchorTopY - 0.012;
    const shaftTopY = L.headerBotY + 0.014;
    const shaftH = shaftTopY - shaftBotY;
    const shaftMidY = (shaftBotY + shaftTopY) * 0.5;

    let frontDecalHost = null;
    let rearDecalHost = null;

    if (columnStyle === 'lattice_braced') {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, shaftH, 0.064, 0.008, 1, 2.6));
        let postIdx = 1;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const post = markNamedPart(makeMesh(`lattice_corner_post_${postIdx++}`, postGeo, matSteel));
                post.position.set(sx * 0.115, shaftMidY, sz * 0.115);
                animGroup.add(post);
            }
        }
        postGeo.dispose();

        const tiers = 4;
        const tierH = (shaftH - 0.12) / tiers;
        for (let t = 0; t < tiers; t++) {
            const y0 = shaftBotY + 0.06 + t * tierH;
            const y1 = y0 + tierH;
            const dir = t % 2 === 0 ? 1 : -1;
            makeStrutBetween(`lattice_diag_front_${t + 1}`, [-0.115 * dir, y0, 0.115], [0.115 * dir, y1, 0.115], 0.016, matHazard, { embed: 0.018, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`lattice_diag_rear_${t + 1}`, [0.115 * dir, y0, -0.115], [-0.115 * dir, y1, -0.115], 0.016, matHazard, { embed: 0.018, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`lattice_diag_left_${t + 1}`, [0.115, y0, -0.115 * dir], [0.115, y1, 0.115 * dir], 0.015, matIron, { embed: 0.018, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`lattice_diag_right_${t + 1}`, [-0.115, y0, 0.115 * dir], [-0.115, y1, -0.115 * dir], 0.015, matIron, { embed: 0.018, radialSeg: 6, parent: animGroup });
        }

        const signPlateFront = markNamedPart(makeMesh('lattice_sign_plate_front', makeRoundedBox(0.28, 0.30, 0.026, 0.008, 1, 2.6), matIron));
        signPlateFront.position.set(0, 1.56, 0.148);
        animGroup.add(signPlateFront);
        frontDecalHost = signPlateFront;

        const signPlateRear = markNamedPart(makeMesh('lattice_sign_plate_rear', makeRoundedBox(0.28, 0.30, 0.026, 0.008, 1, 2.6), matIron));
        signPlateRear.position.set(0, 1.56, -0.148);
        animGroup.add(signPlateRear);
        rearDecalHost = signPlateRear;
    } else {
        const flangeZ = L.colD * 0.5 - L.flangeT * 0.5;
        const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, shaftH, L.flangeT, 0.008, 1, 2.6));
        const flangeFront = markNamedPart(makeMesh('col_flange_front', flangeGeo, matSteel));
        flangeFront.position.set(0, shaftMidY, flangeZ);
        const flangeRear = markNamedPart(makeMesh('col_flange_rear', flangeGeo, matSteel));
        flangeRear.position.set(0, shaftMidY, -flangeZ);
        animGroup.add(flangeFront, flangeRear);
        flangeGeo.dispose();

        const webDepth = L.colD - L.flangeT * 1.5;
        const colWeb = markNamedPart(makeMesh('col_web_center', makeRoundedBox(L.webT, shaftH, webDepth, 0.006, 1, 2.6), matSteel));
        colWeb.position.set(0, shaftMidY, 0);
        animGroup.add(colWeb);

        const stiffGeo = makeRoundedBox(L.colW - 0.036, 0.028, webDepth - 0.016, 0.006, 1, 2.6);
        const stiffFracs = [0.22, 0.44, 0.66, 0.84];
        for (let i = 0; i < stiffFracs.length; i++) {
            const sy = shaftBotY + shaftH * stiffFracs[i];
            if (columnStyle === 'concrete_wrapped' && sy < L.jacketTopY + 0.08) continue;
            const stiff = makeMesh(`col_stiffener_${i + 1}`, stiffGeo, matIron);
            stiff.position.set(0, sy, 0);
            animGroup.add(stiff);
        }
        stiffGeo.dispose();

        frontDecalHost = flangeFront;
        rearDecalHost = flangeRear;

        if (columnStyle === 'concrete_wrapped') {
            const jacketH = L.jacketTopY - plinthTopY + 0.02;
            const jacket = markNamedPart(makeMesh('col_concrete_jacket', makeRoundedBox(0.44, jacketH, 0.44, 0.022, 2, 2.4), matConcrete));
            jacket.position.set(0, plinthTopY + jacketH * 0.5 - 0.01, 0);
            animGroup.add(jacket);

            const jacketCap = markNamedPart(makeMesh('col_jacket_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.47, 0.072, 0.47, 0.012, 1, 2.5)), matHazard));
            jacketCap.position.set(0, L.jacketTopY + 0.024, 0);
            animGroup.add(jacketCap);

            frontDecalHost = jacket;
            rearDecalHost = jacket;
        } else {
            const spliceCollar = markNamedPart(makeMesh('col_splice_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.036, 0.16, L.colD + 0.036, 0.010, 1, 2.6)), matHazard));
            spliceCollar.position.set(0, Math.min(1.18, shaftBotY + shaftH * 0.34), 0);
            animGroup.add(spliceCollar);
        }
    }

    const headerWebH = L.headerH - L.headerFlangeT * 2;
    const headerBotFlange = markNamedPart(makeMesh(
        'header_flange_bot',
        makeRoundedBox(L.bayW, L.headerFlangeT, L.headerBotD, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matSteel
    ));
    headerBotFlange.position.set(0, L.headerBotY + L.headerFlangeT * 0.5, 0);
    animGroup.add(headerBotFlange);

    const headerWeb = markNamedPart(makeMesh(
        'header_web',
        makeRoundedBox(L.bayW, headerWebH, 0.068, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matSteel
    ));
    headerWeb.position.set(0, L.headerBotY + L.headerFlangeT + headerWebH * 0.5, 0);
    animGroup.add(headerWeb);

    const headerTopFlange = markNamedPart(makeMesh(
        'header_flange_top',
        makeRoundedBox(L.bayW, L.headerFlangeT, L.headerTopD, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matHazard
    ));
    headerTopFlange.position.set(0, L.pillarHeight - L.headerFlangeT * 0.5, 0);
    animGroup.add(headerTopFlange);

    const topSpliceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.020, 0.28, 0.006, 1, 2.6));
    const webRibGeo = makeRoundedBox(0.032, headerWebH - 0.004, L.headerBotD - 0.04, 0.006, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const topSplice = makeMesh(`header_top_splice_${tag}`, topSpliceGeo, matIron);
        topSplice.position.set(sgn * 0.62, L.pillarHeight + 0.004, 0);
        animGroup.add(topSplice);

        const webRib = makeMesh(`header_web_rib_${tag}`, webRibGeo, matIron);
        webRib.position.set(sgn * 0.78, L.headerBotY + L.headerH * 0.5, 0);
        animGroup.add(webRib);

        makeStrutBetween(
            `knee_brace_${tag}`,
            [sgn * 0.13, L.braceBotY, 0],
            [sgn * 0.76, L.headerBotY + 0.02, 0],
            [0.034, 0.034],
            matHazard,
            { embed: 0.028, radialSeg: 8, parent: animGroup }
        );

        const gussetPts = [[0, 0], [sgn * 0.28, 0], [0, -0.28]];
        const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.088, 0.008, { axis: 'z', cornerRadius: 0.012 }));
        const gusset = markNamedPart(makeMesh(`header_gusset_${tag}`, gussetGeo, matIron));
        gusset.position.set(sgn * 0.12, L.headerBotY + 0.006, 0);
        animGroup.add(gusset);
        gussetGeo.dispose();
    }
    topSpliceGeo.dispose();
    webRibGeo.dispose();

    const capPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.10, 0.026, 0.006, 1, 2.6));
    const capPlateFront = makeMesh('capital_haunch_front', capPlateGeo, matIron);
    capPlateFront.position.set(0, L.headerBotY - 0.04, L.colD * 0.5 + 0.012);
    const capPlateRear = makeMesh('capital_haunch_rear', capPlateGeo, matIron);
    capPlateRear.position.set(0, L.headerBotY - 0.04, -(L.colD * 0.5 + 0.012));
    animGroup.add(capPlateFront, capPlateRear);
    capPlateGeo.dispose();

    const rearConduitPts = [
        [0.08, plinthTopY - 0.02, -0.175],
        [0.08, L.headerBotY - 0.06, -0.175],
        [0.08, L.headerBotY + 0.06, -0.14],
        [0.44, L.headerBotY + 0.06, -0.14]
    ];
    const rearConduit = markNamedPart(makeMesh('rear_conduit_pipe', makeTaperedTube(rearConduitPts, L.rPipe, 18, 8), matIron));
    animGroup.add(rearConduit);

    const clampGeo = makeRoundedBox(0.064, 0.032, 0.056, 0.006, 1, 2.6);
    for (const [ci, cy] of [[1, 0.92], [2, 1.92]]) {
        const clampMesh = makeMesh(`rear_conduit_clamp_${ci}`, clampGeo, matHazard);
        clampMesh.position.set(0.08, cy, -0.168);
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    if (hasSafetyCage) {
        const hoopRadiusX = 0.42;
        const hoopRadiusZ = 0.42;
        const hoopH = 0.58;
        const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.028, 0.11, 0.006, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hoopPts = [
                [sgn * hoopRadiusX, 0.01, hoopRadiusZ * 0.72],
                [sgn * hoopRadiusX, hoopH, hoopRadiusZ * 0.72],
                [sgn * hoopRadiusX, hoopH, -hoopRadiusZ * 0.72],
                [sgn * hoopRadiusX, 0.01, -hoopRadiusZ * 0.72]
            ];
            const hoop = markNamedPart(makeMesh(`safety_guard_hoop_${tag}`, makeTaperedTube(hoopPts, L.rCageTube, 22, 8), matHazard));
            animGroup.add(hoop);

            for (const [fi, fz] of [[1, hoopRadiusZ * 0.72], [2, -hoopRadiusZ * 0.72]]) {
                const foot = makeMesh(`safety_guard_foot_${tag}_${fi}`, footGeo, matIron);
                foot.position.set(sgn * hoopRadiusX, 0.014, fz);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        makeStrutBetween('safety_bumper_front', [-hoopRadiusX, 0.32, hoopRadiusZ * 0.72], [hoopRadiusX, 0.32, hoopRadiusZ * 0.72], L.rCageTube, matHazard, { embed: 0.016, radialSeg: 8, parent: animGroup });
        makeStrutBetween('safety_bumper_rear', [-hoopRadiusX, 0.32, -hoopRadiusZ * 0.72], [hoopRadiusX, 0.32, -hoopRadiusZ * 0.72], L.rCageTube, matHazard, { embed: 0.016, radialSeg: 8, parent: animGroup });

        const jboxX = columnStyle === 'concrete_wrapped' ? 0.26 : 0.19;
        const jbox = markNamedPart(makeMesh('pillar_junction_box', makeRecessedPanel(0.11, 0.32, 0.22, 0.020, 0.042, 0.008, { upAxis: '+x' }), matBox));
        jbox.position.set(jboxX, 1.38, 0);
        animGroup.add(jbox);

        const jboxPipePts = [
            [jboxX, 1.52, 0],
            [jboxX, L.headerBotY - 0.06, 0],
            [jboxX + 0.06, L.headerBotY + 0.04, 0]
        ];
        const jboxPipe = makeMesh('pillar_jbox_conduit', makeTaperedTube(jboxPipePts, L.rPipe, 14, 8), matIron);
        animGroup.add(jboxPipe);
    }

    if (hasBeaconLight) {
        const bY = L.headerBotY - 0.22;
        const bX = -0.34;
        const armMesh = markNamedPart(makeMesh('beacon_bracket_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.046, 0.064, 0.008, 1, 2.6)), matIron));
        armMesh.position.set(-0.22, bY, 0);
        animGroup.add(armMesh);

        const baseLathe = makeLatheProfile([
            [0, 0], [0.064, 0], [0.068, 0.022], [0.062, 0.052], [0, 0.052]
        ], 14);
        const beaconBase = markNamedPart(makeMesh('beacon_lamp_base', baseLathe, matIron));
        beaconBase.position.set(bX, bY + 0.018, 0);
        animGroup.add(beaconBase);
        baseLathe.dispose();

        const coreGeo = new THREE.CylinderGeometry(L.rBeacon * 0.48, L.rBeacon * 0.56, 0.082, 10);
        const beaconCore = markNamedPart(makeMesh('beacon_core', coreGeo, matBeacon, false));
        beaconCore.position.set(bX, bY + 0.108, 0);
        animGroup.add(beaconCore);
        coreGeo.dispose();

        const domeLathe = makeLatheProfile([
            [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.082], [L.rBeacon * 0.74, 0.118], [0, 0.132]
        ], 14);
        const beaconDome = markNamedPart(makeMesh('beacon_glass_dome', domeLathe, matLens, false));
        beaconDome.position.set(bX, bY + 0.068, 0);
        animGroup.add(beaconDome);
        domeLathe.dispose();

        const capLathe = makeLatheProfile([
            [0, 0], [L.rBeacon * 0.52, 0], [L.rBeacon * 0.40, 0.018], [0, 0.020]
        ], 12);
        const beaconCap = makeMesh('beacon_top_cap', capLathe, matIron);
        beaconCap.position.set(bX, bY + 0.194, 0);
        animGroup.add(beaconCap);
        capLathe.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const gx = bX + Math.cos(ang) * (L.rBeacon + 0.010);
            const gz = Math.sin(ang) * (L.rBeacon + 0.010);
            makeStrutBetween(
                `beacon_cage_rib_${i + 1}`,
                [gx, bY + 0.056, gz],
                [bX + Math.cos(ang) * (L.rBeacon * 0.44), bY + 0.202, Math.sin(ang) * (L.rBeacon * 0.44)],
                0.0055,
                matIron,
                { embed: 0.008, radialSeg: 6, parent: animGroup }
            );
        }
    }

    if (frontDecalHost) {
        const decalYOff = columnStyle === 'concrete_wrapped' ? 0.16 : (columnStyle === 'lattice_braced' ? 0.0 : -0.10);
        mountSurfaceDecal('decal_aisle_front', frontDecalHost, matAisleDecal, [0.22, 0.22], {
            face: '+z',
            surfaceOffset: 0.0045,
            offsetUV: [0, decalYOff],
            conformToSurface: 'auto'
        });
    }
    if (rearDecalHost) {
        const decalYOff = columnStyle === 'concrete_wrapped' ? 0.16 : (columnStyle === 'lattice_braced' ? 0.0 : -0.10);
        mountSurfaceDecal('decal_aisle_rear', rearDecalHost, matAisleDecal, [0.22, 0.22], {
            face: '-z',
            surfaceOffset: 0.0045,
            offsetUV: [0, decalYOff],
            conformToSurface: 'auto'
        });
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, 1.48, columnStyle === 'concrete_wrapped' ? 0.225 : 0.155], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    const colHalfW = hasSafetyCage ? 0.44 : L.plinthBaseW * 0.5;
    addCollider({
        name: 'col_pillar_shaft',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.headerBotY * 0.5, 0],
        halfExtents: [colHalfW, L.headerBotY * 0.5, colHalfW],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_header_beam',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.headerBotY + L.headerH * 0.5, 0],
        halfExtents: [L.bayW * 0.5, L.headerH * 0.5, L.headerTopD * 0.5],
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