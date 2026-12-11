// Asset: modular_scifi_ceiling_beam | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked modular sci-fi ceiling beam with flat X-mating flanges, configurable truss/armor web, service conduits, and localized LED reveal strips.

export const meta = {
    id: 'modular_scifi_ceiling_beam',
    name: 'Modular Sci-Fi Ceiling Beam',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'ceiling', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'ceiling_span', 'conduit_routing', 'tiling_beam'],
    sceneTags: ['scifi', 'ceiling', 'beam', 'modular', 'corridor', 'industrial', 'structural'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'gunmetal_hull', 'hazard_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beamHeight: { type: 'number', group: 'proportion', default: 0.52, min: 0.42, max: 0.66, step: 0.06 },
        beamDepth: { type: 'number', group: 'proportion', default: 0.62, min: 0.50, max: 0.78, step: 0.07 },
        trussStyle: { type: 'select', group: 'structure', default: 'diagonal_truss', options: ['web_ribs', 'diagonal_truss', 'armored_box'] },
        hasConduitPipes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Orbital Truss Beam',
            values: { colorway: 'orbital_white', accentColor: '', beamHeight: 0.52, beamDepth: 0.62, trussStyle: 'diagonal_truss', hasConduitPipes: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Ribbed Beam',
            values: { colorway: 'orbital_white', accentColor: '', beamHeight: 0.42, beamDepth: 0.50, trussStyle: 'web_ribs', hasConduitPipes: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Gunmetal Span',
            values: { colorway: 'gunmetal_hull', accentColor: '', beamHeight: 0.66, beamDepth: 0.78, trussStyle: 'diagonal_truss', hasConduitPipes: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Corridor Armored',
            values: { colorway: 'gunmetal_hull', accentColor: '#00E5FF', beamHeight: 0.52, beamDepth: 0.62, trussStyle: 'armored_box', hasConduitPipes: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Hazard Bulkhead Box',
            values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', beamHeight: 0.60, beamDepth: 0.69, trussStyle: 'armored_box', hasConduitPipes: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_scifi_corridor_wall', 'modular_scifi_bulkhead_door', 'modular_scifi_floor_grate', 'modular_scifi_junction_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'gunmetal_hull', 'hazard_yellow'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beamHeight = clamp(options.beamHeight, 0.42, 0.66, 0.52);
    const beamDepth = clamp(options.beamDepth, 0.50, 0.78, 0.62);
    const trussStyle = pick(options.trussStyle, ['web_ribs', 'diagonal_truss', 'armored_box'], 'diagonal_truss');
    const hasConduitPipes = options.hasConduitPipes !== undefined ? Boolean(options.hasConduitPipes) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, beamHeight, beamDepth, trussStyle, hasConduitPipes, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#DCE4EC', frame: '#4C5663', metal: '#A6B4C4', rubber: '#2C3139', accent: '#00E5FF', stripe: '#2F6FD6' },
        gunmetal_hull: { hull: '#586270', frame: '#343B45', metal: '#9AA8B8', rubber: '#242830', accent: '#00E5FF', stripe: '#FF9E2C' },
        hazard_yellow: { hull: '#D8A236', frame: '#3A404A', metal: '#8F9BA8', rubber: '#262A32', accent: '#FF9E2C', stripe: '#262A32' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.accent);

    const flangeH = 0.084;
    const webH = beamHeight - flangeH * 2;
    const botFlangeD = beamDepth * 0.86;
    const webD = beamDepth * 0.34;
    const collarW = 0.094;
    const collarX = 1.0 - collarW * 0.5 - 0.004;

    const L = strictLayout({
        beamW: 2.0,
        beamH: beamHeight,
        beamD: beamDepth,
        flangeH,
        botFlangeD,
        webH,
        webD,
        collarW,
        collarX,
        collarD: beamDepth * 0.94,
        conduitY: flangeH + webH * 0.72,
        conduitZ: webD * 0.5 + 0.068,
        rConduit: 0.026,
        rBolt: 0.015,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matHull = makeMat('mat_beam_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.78, metalness: 0.06,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.45,
        weathering: 'subtle', aoYRange: [0, L.beamH]
    });
    const matFrame = makeMat('mat_beam_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.52, metalness: 0.34, hdrMetalness: 0.72,
        weathering: 'subtle', aoYRange: [0, L.beamH]
    });
    const matMetal = makeMat('mat_beam_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        weathering: 'subtle', aoYRange: [0, L.beamH]
    });
    const matRubber = makeMat('mat_beam_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'rubber', normalScale: 0.4,
        aoYRange: [0, L.beamH]
    });
    const matEmissive = makeMat('mat_beam_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matStencilFront = makeCanvasDecal('mat_beam_stencil_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.frame;
        ctx.fillRect(10, 14, w - 20, h - 28);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 18, w - 28, h - 36);
        ctx.fillStyle = pal.stripe;
        for (let i = 0; i < 4; i++) {
            const x0 = 26 + i * 26;
            ctx.beginPath();
            ctx.moveTo(x0, h - 26);
            ctx.lineTo(x0 + 14, h - 26);
            ctx.lineTo(x0 + 26, 26);
            ctx.lineTo(x0 + 12, 26);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04 // SPAN 2M', 152, h * 0.5, w - 180);
    }, { width: 512, height: 128, roughness: 0.62, metalness: 0.05 });

    const matStencilBack = makeCanvasDecal('mat_beam_stencil_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.frame;
        ctx.fillRect(8, 12, w - 16, h - 24);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOAD MAX 12T', w * 0.5, h * 0.5, w - 40);
    }, { width: 384, height: 96, roughness: 0.64, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_beam_hull) matByName.mat_beam_hull.color.set(p.hull);
        if (matByName.mat_beam_frame) matByName.mat_beam_frame.color.set(p.frame);
        if (matByName.mat_beam_metal) matByName.mat_beam_metal.color.set(p.metal);
        if (matByName.mat_beam_rubber) matByName.mat_beam_rubber.color.set(p.rubber);
        if (matByName.mat_beam_emissive) {
            matByName.mat_beam_emissive.color.set(g);
            setDayEmissive(matByName.mat_beam_emissive, g, 0.35);
            setNightEmissive(matByName.mat_beam_emissive, g, 1.65);
        }
    });

    // Primary I-beam flanges & central web (flat X-mating faces at exact x = ±1.000m)
    const topFlange = markNamedPart(makeMesh(
        'beam_top_flange',
        makeRoundedBox(L.beamW, L.flangeH, L.beamD, 0.014, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matHull
    ));
    topFlange.position.set(0, L.beamH - L.flangeH * 0.5, 0);
    animGroup.add(topFlange);

    const botFlange = markNamedPart(makeMesh(
        'beam_bot_flange',
        makeRoundedBox(L.beamW, L.flangeH, L.botFlangeD, 0.014, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matHull
    ));
    botFlange.position.set(0, L.flangeH * 0.5, 0);
    animGroup.add(botFlange);

    const centralWeb = markNamedPart(makeMesh(
        'beam_central_web',
        makeRoundedBox(L.beamW, L.webH + 0.024, L.webD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matFrame
    ));
    centralWeb.position.set(0, L.beamH * 0.5, 0);
    animGroup.add(centralWeb);

    // End bulkhead coupling collars (strictly inset within |x| <= 0.996m) & gussets
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.beamH - 0.020, L.collarD, 0.014, 2, L.smoothness));
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.08, 0.0], [0.08, 0.0], [0.08, 0.05], [-0.02, 0.14], [-0.08, 0.14]],
        0.042, 0.008, { axis: 'z', cornerRadius: 0.008 }
    ));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.028, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const collar = markNamedPart(makeMesh(`beam_end_collar_${tag}`, collarGeo, matFrame));
        collar.position.set(sgn * L.collarX, L.beamH * 0.5, 0);
        animGroup.add(collar);

        for (const zSgn of [-1, 1]) {
            const fTag = zSgn > 0 ? 'f' : 'b';
            const gusset = makeMesh(`beam_gusset_${tag}_${fTag}`, gussetGeo, matMetal);
            gusset.position.set(sgn * (L.collarX - 0.085), L.flangeH - 0.008, zSgn * (L.botFlangeD * 0.5 - 0.048));
            if (sgn > 0) gusset.rotation.y = Math.PI;
            animGroup.add(gusset);

            for (const [bi, by] of [[1, L.flangeH + 0.055], [2, L.beamH - L.flangeH - 0.055]]) {
                const bolt = makeMesh(`beam_collar_bolt_${tag}_${fTag}_${bi}`, boltGeo, matMetal);
                bolt.position.set(sgn * L.collarX, by, zSgn * (L.collarD * 0.5 + 0.006));
                animGroup.add(bolt);
            }
        }
    }
    collarGeo.dispose();
    gussetGeo.dispose();
    boltGeo.dispose();

    // Structural web bay variants (trussStyle structure knob)
    if (trussStyle === 'diagonal_truss') {
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.webH + 0.016, L.botFlangeD * 0.90, 0.010, 1, L.smoothness));
        for (const [ri, rx] of [[1, -0.46], [2, 0.0], [3, 0.46]]) {
            const rib = markNamedPart(makeMesh(`beam_truss_rib_${ri}`, ribGeo, matFrame));
            rib.position.set(rx, L.beamH * 0.5, 0);
            animGroup.add(rib);
        }
        ribGeo.dispose();

        const baySpans = [[-0.86, -0.49], [-0.43, -0.03], [0.03, 0.43], [0.49, 0.86]];
        const yLo = L.flangeH + 0.012;
        const yHi = L.beamH - L.flangeH - 0.012;
        const zStrut = L.webD * 0.5 + 0.072;
        for (let i = 0; i < baySpans.length; i++) {
            const [xA, xB] = baySpans[i];
            const flip = i % 2 === 0;
            for (const zSgn of [-1, 1]) {
                const fTag = zSgn > 0 ? 'f' : 'b';
                makeStrutBetween(
                    `beam_diag_strut_${i + 1}_${fTag}`,
                    [xA, flip ? yLo : yHi, zSgn * zStrut],
                    [xB, flip ? yHi : yLo, zSgn * zStrut],
                    0.022, matMetal, { embed: 0.018, radialSeg: 8, parent: animGroup }
                );
            }
        }
    } else if (trussStyle === 'web_ribs') {
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.webH + 0.016, L.botFlangeD * 0.92, 0.010, 1, L.smoothness));
        const ribXs = [-0.68, -0.34, 0.0, 0.34, 0.68];
        for (let i = 0; i < ribXs.length; i++) {
            const rib = markNamedPart(makeMesh(`beam_web_rib_${i + 1}`, ribGeo, matMetal));
            rib.position.set(ribXs[i], L.beamH * 0.5, 0);
            animGroup.add(rib);
        }
        ribGeo.dispose();

        const stringerGeo = makeRoundedBox(1.80, 0.038, 0.044, 0.008, 1, L.smoothness);
        for (const zSgn of [-1, 1]) {
            const stringer = makeMesh(`beam_mid_stringer_${zSgn > 0 ? 'f' : 'b'}`, stringerGeo, matFrame);
            stringer.position.set(0, L.beamH * 0.5, zSgn * (L.webD * 0.5 + 0.064));
            animGroup.add(stringer);
        }
        stringerGeo.dispose();
    } else {
        // armored_box: recessed modular hull panels on front & back web bays
        const panelW = 0.78;
        const panelH = L.webH - 0.018;
        const panelD = 0.092;
        const frontPanelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.048, 0.042, 0.010, { upAxis: '+z' });
        const backPanelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.048, 0.042, 0.010, { upAxis: '-z' });
        const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.028, 0.024, 0.006, 1, 2.5));

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const px = sgn * 0.44;
            const pz = L.webD * 0.5 + panelD * 0.5 - 0.010;

            const panelF = markNamedPart(makeMesh(`beam_armor_panel_f_${tag}`, frontPanelGeo, matHull));
            panelF.position.set(px, L.beamH * 0.5, pz);
            animGroup.add(panelF);

            const panelB = markNamedPart(makeMesh(`beam_armor_panel_b_${tag}`, backPanelGeo, matHull));
            panelB.position.set(px, L.beamH * 0.5, -pz);
            animGroup.add(panelB);

            for (const zSgn of [-1, 1]) {
                const latch = makeMesh(`beam_panel_latch_${tag}_${zSgn > 0 ? 'f' : 'b'}`, latchGeo, matMetal);
                latch.position.set(px, L.beamH * 0.5, zSgn * (pz + panelD * 0.5 - 0.024));
                animGroup.add(latch);
            }
        }
        frontPanelGeo.dispose();
        backPanelGeo.dispose();
        latchGeo.dispose();
    }

    // Top-down architectural mounting rails, anchor saddles, lift lugs & service hatch
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.82, 0.036, 0.068, 0.008, 1, L.smoothness));
    for (const zSgn of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`beam_top_rail_${zSgn > 0 ? 'f' : 'b'}`, railGeo, matFrame));
        rail.position.set(0, L.beamH + 0.010, zSgn * (L.beamD * 0.5 - 0.095));
        animGroup.add(rail);
    }
    railGeo.dispose();

    const saddleGeo = makeRoundedBox(0.14, 0.032, L.beamD - 0.12, 0.008, 1, L.smoothness);
    const lugGeo = new THREE.TorusGeometry(0.028, 0.009, 6, 12);
    for (const [si, sx] of [[1, -0.66], [2, 0.66]]) {
        const saddle = makeMesh(`beam_top_saddle_${si}`, saddleGeo, matMetal);
        saddle.position.set(sx, L.beamH + 0.016, 0);
        animGroup.add(saddle);

        const lug = makeMesh(`beam_top_lift_lug_${si}`, lugGeo, matMetal);
        lug.position.set(sx, L.beamH + 0.040, 0);
        animGroup.add(lug);
    }
    saddleGeo.dispose();
    lugGeo.dispose();

    const topHatch = markNamedPart(makeMesh(
        'beam_top_service_hatch',
        makeRecessedPanel(0.42, 0.036, L.beamD * 0.54, 0.038, 0.016, 0.008, { upAxis: '+y' }),
        matMetal
    ));
    topHatch.position.set(0, L.beamH + 0.008, 0);
    animGroup.add(topHatch);

    // Localized recessed LED reveal strips & corner status beacons (<= 10% accent)
    const ledHousingGeo = makeRoundedBox(1.54, 0.034, 0.026, 0.006, 1, L.smoothness);
    const ledStripGeo = makeRoundedBox(1.48, 0.018, 0.016, 0.005, 1, 2.2);
    const statusPipGeo = makeRoundedBox(0.044, 0.018, 0.018, 0.005, 1, 2.2);

    for (const zSgn of [-1, 1]) {
        const fTag = zSgn > 0 ? 'f' : 'b';
        const housing = makeMesh(`beam_led_housing_${fTag}`, ledHousingGeo, matRubber);
        housing.position.set(0, L.flangeH * 0.5, zSgn * (L.botFlangeD * 0.5 + 0.004));
        animGroup.add(housing);

        const strip = markNamedPart(makeMesh(`beam_led_strip_${fTag}`, ledStripGeo, matEmissive, false));
        strip.position.set(0, L.flangeH * 0.5, zSgn * (L.botFlangeD * 0.5 + 0.013));
        animGroup.add(strip);

        for (const sgn of [-1, 1]) {
            const pip = makeMesh(`beam_status_pip_${sgn < 0 ? 'l' : 'r'}_${fTag}`, statusPipGeo, matEmissive, false);
            pip.position.set(sgn * 0.84, L.beamH - L.flangeH * 0.5, zSgn * (L.beamD * 0.5 + 0.006));
            animGroup.add(pip);
        }
    }
    ledHousingGeo.dispose();
    ledStripGeo.dispose();
    statusPipGeo.dispose();

    // Optional service conduit pipes, clamp brackets & asymmetric junction box
    if (hasConduitPipes) {
        const pipeGeo = new THREE.CylinderGeometry(L.rConduit, L.rConduit, 1.990, 10);
        pipeGeo.rotateZ(Math.PI * 0.5);
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.078, 0.088, 0.008, 1, L.smoothness));

        for (const zSgn of [-1, 1]) {
            const fTag = zSgn > 0 ? 'f' : 'b';
            const pipe = markNamedPart(makeMesh(`beam_conduit_pipe_${fTag}`, pipeGeo, matRubber));
            pipe.position.set(0, L.conduitY, zSgn * L.conduitZ);
            animGroup.add(pipe);

            for (const [ci, cx] of [[1, -0.66], [2, 0.0], [3, 0.66]]) {
                const clampMesh = makeMesh(`beam_conduit_clamp_${fTag}_${ci}`, clampGeo, matMetal);
                clampMesh.position.set(cx, L.conduitY, zSgn * (L.conduitZ - 0.012));
                animGroup.add(clampMesh);
            }
        }
        pipeGeo.dispose();
        clampGeo.dispose();

        // Asymmetric hero junction coupling box on front-right (+X, +Z)
        const juncBox = markNamedPart(makeMesh(
            'beam_conduit_junction_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.11, 0.10, 0.012, 2, L.smoothness)),
            matFrame
        ));
        juncBox.position.set(0.30, L.conduitY - 0.012, L.conduitZ + 0.012);
        animGroup.add(juncBox);

        const juncDial = makeMesh('beam_junction_indicator', makeRoundedBox(0.06, 0.022, 0.016, 0.005, 1, 2.2), matEmissive, false);
        juncDial.position.set(0.30, L.conduitY - 0.012, L.conduitZ + 0.062);
        animGroup.add(juncDial);
    }

    // Surface-conformed stencil decals on front & back top flange faces
    mountSurfaceDecal('beam_stencil_front', topFlange, matStencilFront, [0.46, 0.068], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0], conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('beam_stencil_back', topFlange, matStencilBack, [0.34, 0.062], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0], conformToSurface: 'auto', parent: animGroup
    });

    // Standard 2m modular sockets + utility conduit ports + collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('pipe_port_l', animGroup, [-1.0, L.conduitY, L.conduitZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('pipe_port_r', animGroup, [1.0, L.conduitY, L.conduitZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('ceiling_mount', animGroup, [0, L.beamH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_ceiling_beam_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}