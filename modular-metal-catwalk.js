// Asset: modular_metal_catwalk | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m X-grid locked, industrial_rack_platform, static_diorama)

export const meta = {
    id: 'modular_metal_catwalk',
    name: 'Modular Metal Catwalk',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_catwalk', 'industrial_utility_conduit'],
    sceneTags: ['industrial', 'catwalk', 'metal', 'modular', 'warehouse', 'walkway', 'grating'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_steel', options: ['industrial_steel', 'hazard_yellow', 'cyber_dark'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        catwalkDepth: { type: 'number', group: 'proportion', default: 1.36, min: 1.12, max: 1.60, step: 0.12 },
        railingHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.10 },
        railingSide: { type: 'select', group: 'structure', default: 'both', options: ['both', 'back_only', 'none'] },
        hasUnderPipes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Factory Main Catwalk',
            values: { colorway: 'industrial_steel', accentColor: '', catwalkDepth: 1.36, railingHeight: 1.05, railingSide: 'both', hasUnderPipes: true, nightMode: false }
        },
        compact_min: {
            label: 'Narrow Open Bridge',
            values: { colorway: 'industrial_steel', accentColor: '', catwalkDepth: 1.12, railingHeight: 0.85, railingSide: 'none', hasUnderPipes: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Wide Walkway',
            values: { colorway: 'hazard_yellow', accentColor: '', catwalkDepth: 1.60, railingHeight: 1.25, railingSide: 'both', hasUnderPipes: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Shift Illuminated',
            values: { colorway: 'cyber_dark', accentColor: '#00E5FF', catwalkDepth: 1.36, railingHeight: 1.15, railingSide: 'both', hasUnderPipes: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Wall-Side Service Ledge',
            values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', catwalkDepth: 1.24, railingHeight: 1.05, railingSide: 'back_only', hasUnderPipes: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_catwalk_corner', 'modular_catwalk_stairs', 'industrial_steel_pillar', 'warehouse_pallet_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_steel', 'hazard_yellow', 'cyber_dark'], 'industrial_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const catwalkDepth = clamp(options.catwalkDepth, 1.12, 1.60, 1.36);
    const railingHeight = clamp(options.railingHeight, 0.85, 1.25, 1.05);
    const railingSide = pick(options.railingSide, ['both', 'back_only', 'none'], 'both');
    const hasUnderPipes = options.hasUnderPipes !== undefined ? Boolean(options.hasUnderPipes) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, catwalkDepth, railingHeight, railingSide, hasUnderPipes, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        industrial_steel: {
            steel: '#7B8794',
            iron: '#39414A',
            hazard: '#E0A82E',
            rubber: '#2B3036',
            brass: '#C9973E',
            pipe: '#556573',
            led: '#FF9E2C'
        },
        hazard_yellow: {
            steel: '#68737E',
            iron: '#333942',
            hazard: '#E8B224',
            rubber: '#262A30',
            brass: '#D4A24C',
            pipe: '#4E5D6B',
            led: '#FF9E2C'
        },
        cyber_dark: {
            steel: '#49525E',
            iron: '#282E36',
            hazard: '#3B6F9C',
            rubber: '#1F2329',
            brass: '#B8914A',
            pipe: '#394754',
            led: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_steel;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        spanW: 2.0,
        catwalkD: catwalkDepth,
        halfD: catwalkDepth * 0.5,
        deckH: 0.24,
        flangeH: 0.028,
        flangeD: 0.11,
        webD: 0.036,
        girderZ: catwalkDepth * 0.5 - 0.055,
        innerHalfD: catwalkDepth * 0.5 - 0.11,
        railingH: railingHeight,
        kickH: 0.12,
        totalH: railingSide === 'none' ? 0.28 : 0.24 + railingHeight + 0.04,
        rPipe: 0.038,
        rBolt: 0.013,
        rValve: 0.062
    });

    const matSteel = makeMat('mat_catwalk_steel', 'primary_surface', {
        color: pal.steel,
        roughness: 0.42,
        metalness: 0.48,
        hdrMetalness: 0.78,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matIron = makeMat('mat_catwalk_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matHazard = makeMat('mat_catwalk_hazard', 'secondary_trim', {
        color: pal.hazard,
        roughness: 0.56,
        metalness: 0.14,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matRubber = makeMat('mat_catwalk_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'rubber',
        aoYRange: [0, L.totalH]
    });
    const matPipe = makeMat('mat_catwalk_pipe', 'secondary_trim', {
        color: pal.pipe,
        roughness: 0.36,
        metalness: 0.44,
        hdrMetalness: 0.72,
        microKind: 'metal',
        aoYRange: [0, L.totalH]
    });
    const matBrass = makeMat('mat_catwalk_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matLed = makeMat('mat_catwalk_led', 'emissive_core', {
        color: ledHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: ledHex,
        emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matDecalHazard = makeCanvasDecal('mat_catwalk_decal_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#252A30';
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = pal.hazard;
        const stripeW = 34;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, h);
            ctx.lineTo(sx + stripeW, h);
            ctx.lineTo(sx + stripeW + h * 0.7, 0);
            ctx.lineTo(sx + h * 0.7, 0);
            ctx.closePath();
            ctx.fill();
        }

        ctx.fillStyle = '#23282E';
        ctx.fillRect(w * 0.18, h * 0.16, w * 0.64, h * 0.68);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.18 + 2, h * 0.16 + 2, w * 0.64 - 4, h * 0.68 - 4);

        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CATWALK 02 // 500KG', w * 0.5, h * 0.52, w * 0.58);
    }, { width: 512, height: 128, roughness: 0.52, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_steel;
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_catwalk_steel) matByName.mat_catwalk_steel.color.set(p.steel);
        if (matByName.mat_catwalk_iron) matByName.mat_catwalk_iron.color.set(p.iron);
        if (matByName.mat_catwalk_hazard) matByName.mat_catwalk_hazard.color.set(p.hazard);
        if (matByName.mat_catwalk_rubber) matByName.mat_catwalk_rubber.color.set(p.rubber);
        if (matByName.mat_catwalk_pipe) matByName.mat_catwalk_pipe.color.set(p.pipe);
        if (matByName.mat_catwalk_brass) matByName.mat_catwalk_brass.color.set(p.brass);
        if (matByName.mat_catwalk_led) {
            matByName.mat_catwalk_led.color.set(lHex);
            setDayEmissive(matByName.mat_catwalk_led, lHex, 0.22);
            setNightEmissive(matByName.mat_catwalk_led, lHex, 1.55);
        }
    });

    // ---- 1. Primary Structural I-Beam Side Girders (Exact 2.000m X-Grid Lock) ----
    const webH = L.deckH - L.flangeH * 2;
    const flangeGeo = makeRoundedBox(L.spanW, L.flangeH, L.flangeD, 0.006, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const webGeo = makeRoundedBox(L.spanW, webH, L.webD, 0.004, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.96, webH - 0.014, 0.022, 0.004, 1, 2.5));
    const rubberStripGeo = makeRoundedBox(L.spanW, 0.012, L.flangeD - 0.026, 0.004, { segments: 1, smoothness: 2.4, flatAxes: ['x'] });
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, webH - 0.006, 0.038, 0.004, 1, 2.5));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    const apronMeshes = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const gz = sgn * L.girderZ;

        const botFlange = markNamedPart(makeMesh(`girder_bot_flange_${tag}`, flangeGeo, matIron));
        botFlange.position.set(0, L.flangeH * 0.5, gz);
        animGroup.add(botFlange);

        const web = markNamedPart(makeMesh(`girder_web_${tag}`, webGeo, matSteel));
        web.position.set(0, L.deckH * 0.5, gz);
        animGroup.add(web);

        const topFlange = markNamedPart(makeMesh(`girder_top_flange_${tag}`, flangeGeo, matIron));
        topFlange.position.set(0, L.deckH - L.flangeH * 0.5, gz);
        animGroup.add(topFlange);

        const antiSlip = makeMesh(`deck_edge_grip_${tag}`, rubberStripGeo, matRubber);
        antiSlip.position.set(0, L.deckH + 0.006, gz);
        animGroup.add(antiSlip);

        const apron = markNamedPart(makeMesh(`girder_apron_${tag}`, apronGeo, matSteel));
        apron.position.set(0, L.deckH * 0.5, gz + sgn * (L.webD * 0.5 + 0.011));
        animGroup.add(apron);
        apronMeshes[tag] = apron;

        for (const [gi, gx] of [-0.88, -0.44, 0.44, 0.88].entries()) {
            const gusset = makeMesh(`girder_gusset_${tag}_${gi + 1}`, gussetGeo, matIron);
            gusset.position.set(gx, L.deckH * 0.5, gz + sgn * (L.webD * 0.5 + 0.020));
            animGroup.add(gusset);
        }

        for (const [bi, bx] of [-0.94, 0.94].entries()) {
            const bolt = makeMesh(`girder_splice_bolt_${tag}_${bi + 1}`, boltGeo, matBrass);
            bolt.position.set(bx, L.deckH * 0.5, gz + sgn * (L.webD * 0.5 + 0.026));
            animGroup.add(bolt);
        }
    }
    flangeGeo.dispose();
    webGeo.dispose();
    apronGeo.dispose();
    rubberStripGeo.dispose();
    gussetGeo.dispose();
    boltGeo.dispose();

    mountSurfaceDecal('decal_catwalk_hazard_f', apronMeshes.f, matDecalHazard, [0.68, 0.11], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });
    mountSurfaceDecal('decal_catwalk_hazard_b', apronMeshes.b, matDecalHazard, [0.68, 0.11], {
        face: '-z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // ---- 2. Transverse Cross-Beams & Under-Deck Truss Bracing ----
    const crossSpanD = L.innerHalfD * 2 + 0.05;
    const crossBeamGeo = makeRoundedBox(0.052, 0.132, crossSpanD, 0.006, 1, 2.5);
    const crossXs = [-0.86, -0.29, 0.29, 0.86];
    for (const [ci, cx] of crossXs.entries()) {
        const cb = markNamedPart(makeMesh(`deck_crossbeam_${ci + 1}`, crossBeamGeo, matIron));
        cb.position.set(cx, 0.122, 0);
        animGroup.add(cb);
    }
    crossBeamGeo.dispose();

    const bracePairs = [
        [[-0.84, 0.105, -L.innerHalfD + 0.02], [-0.31, 0.105, L.innerHalfD - 0.02]],
        [[-0.84, 0.132, L.innerHalfD - 0.02], [-0.31, 0.132, -L.innerHalfD + 0.02]],
        [[0.31, 0.105, -L.innerHalfD + 0.02], [0.84, 0.105, L.innerHalfD - 0.02]],
        [[0.31, 0.132, L.innerHalfD - 0.02], [0.84, 0.132, -L.innerHalfD + 0.02]]
    ];
    for (const [bi, pair] of bracePairs.entries()) {
        makeStrutBetween(`under_truss_brace_${bi + 1}`, pair[0], pair[1], 0.015, matSteel, {
            embed: 0.018,
            radialSeg: 6,
            parent: animGroup
        });
    }

    // ---- 3. Layered Open-Mesh Industrial Steel Grating Deck ----
    const longBarCount = 5;
    const longBarGeo = makeRoundedBox(L.spanW, 0.026, 0.024, 0.004, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (let i = 0; i < longBarCount; i++) {
        const t = i / (longBarCount - 1);
        const bz = (t - 0.5) * (L.innerHalfD * 2 - 0.14);
        const bar = makeMesh(`grating_long_bar_${i + 1}`, longBarGeo, matSteel);
        bar.position.set(0, L.deckH - 0.013, bz);
        animGroup.add(bar);
    }
    longBarGeo.dispose();

    const crossBarCount = 9;
    const crossBarGeo = makeRoundedBox(0.022, 0.014, L.innerHalfD * 2 + 0.02, 0.003, 1, 2.4);
    for (let i = 0; i < crossBarCount; i++) {
        const t = i / (crossBarCount - 1);
        const bx = (t - 0.5) * 1.78;
        const bar = makeMesh(`grating_cross_bar_${i + 1}`, crossBarGeo, matIron);
        bar.position.set(bx, L.deckH + 0.003, 0);
        animGroup.add(bar);
    }
    crossBarGeo.dispose();

    // ---- 4. Corner Splice Plates & Inner Safety LED Guide Strips ----
    const cornerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.016, 0.11, 0.004, 1, 2.5));
    const ledHousingGeo = makeRoundedBox(0.24, 0.030, 0.028, 0.005, 1, 2.5);
    const ledLensGeo = makeRoundedBox(0.19, 0.014, 0.010, 0.003, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        for (const [ci, cx] of [-0.90, 0.90].entries()) {
            const plate = makeMesh(`deck_corner_splice_${tag}_${ci + 1}`, cornerPlateGeo, matHazard);
            plate.position.set(cx, L.deckH + 0.014, sgn * L.girderZ);
            animGroup.add(plate);
        }

        for (const [li, lx] of [-0.46, 0.46].entries()) {
            const hZ = sgn * (L.innerHalfD + 0.012);
            const housing = makeMesh(`led_guide_housing_${tag}_${li + 1}`, ledHousingGeo, matIron);
            housing.position.set(lx, L.deckH + 0.027, hZ);
            animGroup.add(housing);

            const lens = makeMesh(`led_guide_strip_${tag}_${li + 1}`, ledLensGeo, matLed, false);
            lens.position.set(lx, L.deckH + 0.027, hZ - sgn * 0.015);
            animGroup.add(lens);
        }
    }
    cornerPlateGeo.dispose();
    ledHousingGeo.dispose();
    ledLensGeo.dispose();

    // ---- 5. Modular Safety Railings, Kickplates & Stanchion Posts ----
    const activeRailSides = railingSide === 'both' ? [-1, 1] : (railingSide === 'back_only' ? [-1] : []);
    if (activeRailSides.length > 0) {
        const kickGeo = makeRoundedBox(L.spanW, L.kickH, 0.020, 0.004, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
        const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.024, 0.084, 0.005, 1, 2.5));
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, L.railingH, 0.042, 0.008, 1, 2.6));
        const topRailGeo = makeRoundedBox(L.spanW, 0.040, 0.048, 0.012, { segments: 2, smoothness: 2.6, flatAxes: ['x'] });
        const midRailGeo = makeRoundedBox(L.spanW, 0.028, 0.032, 0.009, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.052, 0.060, 0.008, 1, 2.5));

        const postBaseY = L.deckH + 0.012;
        const midRailY = postBaseY + L.railingH * 0.52;
        const topRailY = postBaseY + L.railingH + 0.012;

        for (const sgn of activeRailSides) {
            const tag = sgn > 0 ? 'f' : 'b';
            const rz = sgn * L.girderZ;

            const kick = markNamedPart(makeMesh(`safety_kickplate_${tag}`, kickGeo, matHazard));
            kick.position.set(0, postBaseY + L.kickH * 0.5, sgn * (L.halfD - 0.016));
            animGroup.add(kick);

            const topRail = markNamedPart(makeMesh(`handrail_top_${tag}`, topRailGeo, matHazard));
            topRail.position.set(0, topRailY, rz);
            animGroup.add(topRail);

            const midRail = markNamedPart(makeMesh(`handrail_mid_${tag}`, midRailGeo, matSteel));
            midRail.position.set(0, midRailY, rz);
            animGroup.add(midRail);

            for (const [pi, px] of [-0.84, 0.0, 0.84].entries()) {
                const shoe = makeMesh(`railing_shoe_${tag}_${pi + 1}`, shoeGeo, matIron);
                shoe.position.set(px, postBaseY + 0.012, rz);
                animGroup.add(shoe);

                const post = markNamedPart(makeMesh(`railing_post_${tag}_${pi + 1}`, postGeo, matIron));
                post.position.set(px, postBaseY + L.railingH * 0.5, rz);
                animGroup.add(post);

                const topCollar = makeMesh(`railing_collar_top_${tag}_${pi + 1}`, collarGeo, matIron);
                topCollar.position.set(px, topRailY, rz);
                animGroup.add(topCollar);

                const midCollar = makeMesh(`railing_collar_mid_${tag}_${pi + 1}`, collarGeo, matIron);
                midCollar.position.set(px, midRailY, rz);
                animGroup.add(midCollar);
            }
        }
        kickGeo.dispose();
        shoeGeo.dispose();
        postGeo.dispose();
        topRailGeo.dispose();
        midRailGeo.dispose();
        collarGeo.dispose();
    }

    // ---- 6. Suspended Under-Deck Utility Pipes, Junction Box & Brass Valve ----
    if (hasUnderPipes) {
        const pipeY = 0.068;
        const pipeZs = [-L.innerHalfD * 0.48, L.innerHalfD * 0.44];
        const pipeGeo = new THREE.CylinderGeometry(L.rPipe, L.rPipe, L.spanW, 10, 1, false);
        pipeGeo.rotateZ(Math.PI * 0.5);
        const flangeCollarGeo = new THREE.CylinderGeometry(L.rPipe + 0.016, L.rPipe + 0.016, 0.026, 10);
        flangeCollarGeo.rotateZ(Math.PI * 0.5);
        const hangerGeo = makeRoundedBox(0.032, 0.088, 0.096, 0.005, 1, 2.5);

        for (const [pi, pz] of pipeZs.entries()) {
            const pMesh = markNamedPart(makeMesh(`under_conduit_pipe_${pi + 1}`, pipeGeo, matPipe));
            pMesh.position.set(0, pipeY, pz);
            animGroup.add(pMesh);

            for (const [fi, fx] of [-0.58, 0.58].entries()) {
                const fc = makeMesh(`pipe_flange_collar_${pi + 1}_${fi + 1}`, flangeCollarGeo, matIron);
                fc.position.set(fx, pipeY, pz);
                animGroup.add(fc);
            }

            for (const [hi, hx] of [-0.86, 0.86].entries()) {
                const hanger = makeMesh(`pipe_hanger_bracket_${pi + 1}_${hi + 1}`, hangerGeo, matIron);
                hanger.position.set(hx, pipeY + 0.044, pz);
                animGroup.add(hanger);
            }
        }
        pipeGeo.dispose();
        flangeCollarGeo.dispose();
        hangerGeo.dispose();

        const jBox = markNamedPart(makeMesh('under_junction_box', makeRecessedPanel(0.32, 0.11, 0.22, 0.025, 0.025, 0.006), matIron));
        jBox.position.set(0, 0.092, 0);
        animGroup.add(jBox);

        const valveStemGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.075, 8);
        valveStemGeo.rotateX(Math.PI * 0.5);
        const valveStem = makeMesh('pipe_valve_stem', valveStemGeo, matBrass);
        valveStem.position.set(0.24, pipeY, pipeZs[1] + L.rPipe + 0.028);
        animGroup.add(valveStem);
        valveStemGeo.dispose();

        const valveWheelGeo = new THREE.TorusGeometry(L.rValve, 0.011, 6, 12);
        const valveWheel = markNamedPart(makeMesh('pipe_valve_wheel', valveWheelGeo, matBrass));
        valveWheel.position.set(0.24, pipeY, pipeZs[1] + L.rPipe + 0.068);
        animGroup.add(valveWheel);
        valveWheelGeo.dispose();
    }

    // ---- 7. Standard Sockets & Walkable Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_catwalk', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_catwalk', 'modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.deckH + 0.012, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_catwalk_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckH * 0.5, 0],
        halfExtents: [L.spanW * 0.5, L.deckH * 0.5 + 0.006, L.halfD],
        layer: 'architecture'
    });

    for (const sgn of activeRailSides) {
        const tag = sgn > 0 ? 'f' : 'b';
        addCollider({
            name: `col_catwalk_railing_${tag}`,
            type: 'box',
            parentNode: animGroup,
            center: [0, L.deckH + L.railingH * 0.5 + 0.012, sgn * L.girderZ],
            halfExtents: [L.spanW * 0.5, L.railingH * 0.5 + 0.02, 0.04],
            layer: 'architecture'
        });
    }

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