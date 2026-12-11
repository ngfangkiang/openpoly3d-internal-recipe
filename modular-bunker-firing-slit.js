// Asset: modular_bunker_firing_slit | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'modular_bunker_firing_slit',
    name: 'Modular Bunker Firing Slit',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutter', 'firing_embrasure', 'tiling_wall'],
    sceneTags: ['bunker', 'fortification', 'concrete', 'military', 'modular', 'wall', 'firing_slit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_concrete', options: ['olive_concrete', 'desert_fortress', 'arctic_bunker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        slitWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.84, max: 1.24, step: 0.1 },
        hasReinforcement: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Fortified Bunker Wall', values: { colorway: 'olive_concrete', accentColor: '', wallHeight: 3.0, slitWidth: 1.08, hasReinforcement: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Embrasure', values: { colorway: 'olive_concrete', accentColor: '', wallHeight: 2.6, slitWidth: 0.84, hasReinforcement: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Open Bastion', values: { colorway: 'desert_fortress', accentColor: '', wallHeight: 3.4, slitWidth: 1.24, hasReinforcement: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Watch Alert', values: { colorway: 'olive_concrete', accentColor: '#FF9E2C', wallHeight: 3.0, slitWidth: 1.14, hasReinforcement: true, openAmount: 0.6, nightMode: true } },
        alt_silhouette: { label: 'Arctic Outpost Slit', values: { colorway: 'arctic_bunker', accentColor: '#00E5FF', wallHeight: 3.2, slitWidth: 0.94, hasReinforcement: false, openAmount: 0.4, nightMode: false } }
    },
    relatedAssets: ['modular_bunker_blast_door', 'modular_bunker_corner_pillbox', 'modular_sandbag_barricade', 'heavy_pintle_machine_gun'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_concrete', 'desert_fortress', 'arctic_bunker'], 'olive_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const slitWidth = clamp(options.slitWidth, 0.84, 1.24, 1.08);
    const hasReinforcement = options.hasReinforcement !== undefined ? Boolean(options.hasReinforcement) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, slitWidth, hasReinforcement, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_concrete: { concrete: '#7A807C', trim: '#565C59', armor: '#3E4641', steel: '#8B959C', hazard: '#C78E2E', lamp: '#FF9E2C', ink: '#2B302D' },
        desert_fortress: { concrete: '#BCA88B', trim: '#8F7D63', armor: '#4C463E', steel: '#9A968C', hazard: '#C96F28', lamp: '#FF9E2C', ink: '#3B3328' },
        arctic_bunker: { concrete: '#C2CDD6', trim: '#8998A6', armor: '#384654', steel: '#A6B6C4', hazard: '#2E7EA8', lamp: '#00E5FF', ink: '#24303B' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_concrete;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const slitBotY = 1.18;
    const slitH = 0.42;
    const slitTopY = slitBotY + slitH;
    const corniceH = 0.22;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.42,
        dadoH: 0.36,
        corniceH,
        slitW: slitWidth,
        slitH,
        slitBotY,
        slitTopY,
        headerH: wallHeight - corniceH - slitTopY,
        sidePierW: (2.0 - slitWidth) * 0.5,
        shutterThick: 0.048,
        ledgeD: 0.26,
        ledgeThick: 0.056
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_bunker_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matArmor = makeMat('mat_bunker_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matHazard = makeMat('mat_bunker_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.62, metalness: 0.06, microKind: 'rubber'
    });
    const matLamp = makeMat('mat_bunker_lamp', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.08,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_bunker_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.ink;
        ctx.fillRect(14, 16, w - 28, 12);
        ctx.fillRect(14, h - 28, w - 28, 12);
        ctx.fillStyle = pal.hazard;
        for (let x = 22; x < w - 50; x += 48) {
            ctx.beginPath();
            ctx.moveTo(x, 16);
            ctx.lineTo(x + 22, 16);
            ctx.lineTo(x + 12, 28);
            ctx.lineTo(x - 10, 28);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = pal.ink;
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04 // SLIT', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 192, roughness: 0.82, metalness: 0.02, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_concrete;
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_trim) matByName.mat_bunker_trim.color.set(p.trim);
        if (matByName.mat_bunker_armor) matByName.mat_bunker_armor.color.set(p.armor);
        if (matByName.mat_bunker_steel) matByName.mat_bunker_steel.color.set(p.steel);
        if (matByName.mat_bunker_hazard) matByName.mat_bunker_hazard.color.set(p.hazard);
        if (matByName.mat_bunker_lamp) {
            matByName.mat_bunker_lamp.color.set(lHex);
            setDayEmissive(matByName.mat_bunker_lamp, lHex, 0.25);
            setNightEmissive(matByName.mat_bunker_lamp, lHex, 1.65);
        }
    });

    // 1. Primary 2.000m Grid-Locked Concrete Structure (Flush Y-butted, flatAxes: ['x'])
    const lowerWall = markNamedPart(makeMesh(
        'bunker_lower_wall',
        makeRoundedBox(L.wallW, L.slitBotY, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    lowerWall.position.set(0, L.slitBotY * 0.5, 0);
    animGroup.add(lowerWall);

    const pierGeo = makeRoundedBox(L.sidePierW, L.slitH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const pierMeshes = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`bunker_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(sgn * (L.wallW * 0.5 - L.sidePierW * 0.5), L.slitBotY + L.slitH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes[tag] = pier;
    }
    pierGeo.dispose();

    const headerWall = markNamedPart(makeMesh(
        'bunker_header_wall',
        makeRoundedBox(L.wallW, L.headerH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    headerWall.position.set(0, L.slitTopY + L.headerH * 0.5, 0);
    animGroup.add(headerWall);

    const cornice = markNamedPart(makeMesh(
        'bunker_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.018, { segments: 1, smoothness: smooth, flatAxes: ['x'] })),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const plinth = markNamedPart(makeMesh(
        'bunker_plinth',
        makeRoundedBox(L.wallW - 0.008, L.dadoH, L.wallD + 0.06, 0.014, 1, smooth),
        matTrim
    ));
    plinth.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(plinth);

    // 2. Stepped Armored Embrasure Lining & Anti-Ricochet Baffles (Hollow Through-Aperture)
    const slitSill = markNamedPart(makeMesh(
        'bunker_slit_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.slitW + 0.06, 0.052, L.wallD + 0.05, 0.010, 1, 2.6)),
        matArmor
    ));
    slitSill.position.set(0, L.slitBotY - 0.012, 0);
    animGroup.add(slitSill);

    const slitLintel = markNamedPart(makeMesh(
        'bunker_slit_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.slitW + 0.06, 0.052, L.wallD + 0.05, 0.010, 1, 2.6)),
        matArmor
    ));
    slitLintel.position.set(0, L.slitTopY + 0.012, 0);
    animGroup.add(slitLintel);

    const baffleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, L.slitH - 0.02, L.wallD + 0.03, 0.010, 1, 2.6));
    const stepGeo = makeRoundedBox(0.042, L.slitH - 0.05, L.wallD * 0.62, 0.008, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const baffle = markNamedPart(makeMesh(`bunker_baffle_${tag}`, baffleGeo, matArmor));
        baffle.position.set(sgn * (L.slitW * 0.5 - 0.022), L.slitBotY + L.slitH * 0.5, 0);
        animGroup.add(baffle);

        const innerStep = makeMesh(`bunker_baffle_step_${tag}`, stepGeo, matSteel);
        innerStep.position.set(sgn * (L.slitW * 0.5 - 0.062), L.slitBotY + L.slitH * 0.5, -0.02);
        animGroup.add(innerStep);
    }
    baffleGeo.dispose();
    stepGeo.dispose();

    // 3. Hinged Heavy Blast Shutter (lid_pivot -> shutter_open_offset, swings +Z upward via -X)
    const hingeY = L.slitTopY + 0.022;
    const hingeZ = L.wallD * 0.5 + 0.036;
    const shutterPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, hingeY, hingeZ], {
        role: 'blast_shutter_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-82, 0] }, defaultOpenRatio: openAmount
    }));
    const shutterOff = makeOffsetGroup(shutterPivot, 'shutter_open_offset', { rot: [-openAmount * 1.43, 0, 0] });

    const shutterW = L.slitW + 0.04;
    const shutterH = L.slitH + 0.03;
    const shutterPlate = markNamedPart(makeMesh(
        'bunker_shutter_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(shutterW, shutterH, L.shutterThick, 0.010, 2, 2.6)),
        matArmor
    ));
    shutterPlate.position.set(0, -shutterH * 0.5 - 0.008, L.shutterThick * 0.5);
    shutterOff.add(shutterPlate);

    const peepSlot = makeMesh(
        'bunker_shutter_peep_slot',
        makeRoundedBox(shutterW * 0.34, 0.036, 0.018, 0.005, 1, 2.6),
        matSteel
    );
    peepSlot.position.set(0, -shutterH * 0.44, L.shutterThick + 0.004);
    shutterOff.add(peepSlot);

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, shutterH - 0.04, 0.024, 0.007, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rib = makeMesh(`bunker_shutter_rib_${tag}`, ribGeo, matSteel);
        rib.position.set(sgn * (shutterW * 0.34), -shutterH * 0.5 - 0.008, L.shutterThick + 0.008);
        shutterOff.add(rib);
    }
    ribGeo.dispose();

    const handleBar = makeMesh(
        'bunker_shutter_handle',
        makeRoundedBox(0.24, 0.032, 0.042, 0.008, 1, 2.6),
        matHazard
    );
    handleBar.position.set(0, -shutterH + 0.052, L.shutterThick + 0.018);
    shutterOff.add(handleBar);

    const rHinge = 0.032;
    const hingeGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.14, 10);
    hingeGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const knuckle = markNamedPart(makeMesh(`bunker_hinge_${tag}`, hingeGeo, matSteel));
        knuckle.position.set(sgn * (shutterW * 0.34), hingeY, hingeZ);
        animGroup.add(knuckle);
    }
    hingeGeo.dispose();

    // 4. Optional Exterior Fortification Reinforcement (Blast Hood, Collar Plates, Bolts, Alert Lamp)
    if (hasReinforcement) {
        const hoodProfile = [[-0.02, 0.0], [0.24, 0.0], [0.20, 0.075], [-0.02, 0.14]];
        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodProfile, L.slitW + 0.28, 0.014, { axis: 'x', cornerRadius: 0.010 }));
        const blastHood = markNamedPart(makeMesh('bunker_blast_hood', hoodGeo, matTrim));
        blastHood.position.set(0, L.slitTopY + 0.13, L.wallD * 0.5);
        animGroup.add(blastHood);
        hoodGeo.dispose();

        const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.16, 0.18, 0.010, 1, 2.6));
        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.slitH + 0.12, 0.034, 0.010, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const gusset = makeMesh(`bunker_hood_gusset_${tag}`, gussetGeo, matArmor);
            gusset.position.set(sgn * (L.slitW * 0.5 + 0.08), L.slitTopY + 0.14, L.wallD * 0.5 + 0.08);
            animGroup.add(gusset);

            const collar = makeMesh(`bunker_collar_plate_${tag}`, collarGeo, matArmor);
            collar.position.set(sgn * (L.slitW * 0.5 + 0.095), L.slitBotY + L.slitH * 0.5, L.wallD * 0.5 + 0.012);
            animGroup.add(collar);
        }
        gussetGeo.dispose();
        collarGeo.dispose();

        const rBolt = 0.022;
        const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.026, 6);
        boltGeo.rotateX(Math.PI * 0.5);
        const boltCoords = [
            [-L.slitW * 0.5 - 0.095, L.slitBotY + 0.06], [-L.slitW * 0.5 - 0.095, L.slitTopY - 0.06],
            [L.slitW * 0.5 + 0.095, L.slitBotY + 0.06], [L.slitW * 0.5 + 0.095, L.slitTopY - 0.06],
            [-0.78, L.dadoH + 0.12], [0.78, L.dadoH + 0.12]
        ];
        for (let i = 0; i < boltCoords.length; i++) {
            const bolt = makeMesh(`bunker_armor_bolt_${i + 1}`, boltGeo, matSteel);
            bolt.position.set(boltCoords[i][0], boltCoords[i][1], L.wallD * 0.5 + 0.028);
            animGroup.add(bolt);
        }
        boltGeo.dispose();

        const extLampHood = makeMesh('bunker_ext_lamp_hood', makeRoundedBox(0.11, 0.14, 0.09, 0.012, 1, 2.6), matArmor);
        extLampHood.position.set(0.76, L.slitTopY + 0.36, L.wallD * 0.5 + 0.036);
        const extLampLens = makeMesh('bunker_ext_lamp_lens', makeRoundedBox(0.064, 0.072, 0.048, 0.010, 1, 2.4), matLamp, false);
        extLampLens.position.set(0.76, L.slitTopY + 0.35, L.wallD * 0.5 + 0.064);
        animGroup.add(extLampHood, extLampLens);
    }

    // 5. Interior (-Z) Gunner Firing Ledge, Struts, Conduit & Bulkhead Lamp (Back-3/4 Polish)
    const interiorLedge = markNamedPart(makeMesh(
        'bunker_interior_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.slitW + 0.24, L.ledgeThick, L.ledgeD, 0.010, 1, 2.6)),
        matArmor
    ));
    interiorLedge.position.set(0, L.slitBotY - 0.042, -L.wallD * 0.5 - L.ledgeD * 0.5 + 0.015);
    animGroup.add(interiorLedge);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `bunker_ledge_strut_${tag}`,
            [sgn * (L.slitW * 0.42), L.slitBotY - 0.28, -L.wallD * 0.5 + 0.02],
            [sgn * (L.slitW * 0.42), L.slitBotY - 0.055, -L.wallD * 0.5 - L.ledgeD + 0.04],
            0.024, matSteel, { embed: 0.02, radialSeg: 8, parent: animGroup }
        );
    }

    const rPipe = 0.022;
    const conduitPipe = markNamedPart(makeMesh(
        'bunker_interior_conduit',
        new THREE.CylinderGeometry(rPipe, rPipe, L.wallH - L.dadoH - L.corniceH - 0.08, 8),
        matSteel
    ));
    conduitPipe.position.set(-0.76, (L.dadoH + L.wallH - L.corniceH) * 0.5, -L.wallD * 0.5 - 0.024);
    animGroup.add(conduitPipe);

    const intLampBody = makeMesh('bunker_int_lamp_housing', makeRoundedBox(0.11, 0.14, 0.085, 0.012, 1, 2.6), matArmor);
    intLampBody.position.set(-0.76, L.slitTopY + 0.28, -L.wallD * 0.5 - 0.036);
    const intLampLens = makeMesh('bunker_int_lamp_lens', makeRoundedBox(0.062, 0.068, 0.044, 0.010, 1, 2.4), matLamp, false);
    intLampLens.position.set(-0.76, L.slitTopY + 0.28, -L.wallD * 0.5 - 0.064);
    animGroup.add(intLampBody, intLampLens);

    // 6. Tertiary Details: Concrete Formwork Tie-Holes, Top Crane Lifting Lugs & Front Stencil Decal
    const tieGeo = makeRoundedBox(0.072, 0.072, 0.022, 0.008, 1, 2.5);
    const tieCoords = [
        [-0.76, 0.78, L.wallD * 0.5 + 0.006], [0.76, 0.78, L.wallD * 0.5 + 0.006],
        [-0.76, 0.78, -L.wallD * 0.5 - 0.006], [0.76, 0.78, -L.wallD * 0.5 - 0.006]
    ];
    for (let i = 0; i < tieCoords.length; i++) {
        const tie = makeMesh(`bunker_tie_plug_${i + 1}`, tieGeo, matTrim);
        tie.position.set(tieCoords[i][0], tieCoords[i][1], tieCoords[i][2]);
        animGroup.add(tie);
    }
    tieGeo.dispose();

    const rLug = 0.052;
    const lugGeo = new THREE.TorusGeometry(rLug, 0.015, 6, 12, Math.PI);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lug = makeMesh(`bunker_lift_lug_${tag}`, lugGeo, matSteel);
        lug.position.set(sgn * 0.64, L.wallH - 0.012, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const decalOffsetV = (L.slitTopY + 0.44) - (L.slitTopY + L.headerH * 0.5);
    mountSurfaceDecal('bunker_stencil_decal', headerWall, matStencil, [0.56, 0.21], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, decalOffsetV], conformToSurface: 'auto', parent: animGroup
    });

    // 7. Standard Modular Sockets & Analytical Physics Colliders (Preserving Open Firing Slit)
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('pintle_mount', animGroup, [0, L.slitBotY + 0.028, 0.02], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });
    addSocket('interior_socket', animGroup, [0, L.slitBotY - 0.014, -L.wallD * 0.5 - L.ledgeD * 0.5], [0, Math.PI, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(lowerWall, { name: 'col_bunker_lower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes.l, { name: 'col_bunker_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes.r, { name: 'col_bunker_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerWall, cornice], { name: 'col_bunker_upper', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shutterPlate, { name: 'col_bunker_shutter', type: 'box', parentNode: shutterOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}