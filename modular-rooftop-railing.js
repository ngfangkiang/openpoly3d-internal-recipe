// Asset: modular_rooftop_railing | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid, static_diorama)
// Structure: Concrete parapet curb + coping + 3 flanged stanchions + seamless handrail + switchable infill + rooftop safety beacon

export const meta = {
    id: 'modular_rooftop_railing',
    name: 'Modular Rooftop Railing',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'rooftop_parapet_guard', 'tiling_railing'],
    sceneTags: ['rooftop', 'railing', 'modular', 'fence', 'urban', 'industrial', 'parapet', 'safety'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'urban_galvanized', options: ['urban_galvanized', 'architectural_glass', 'industrial_hazard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.95, max: 1.35, step: 0.1 },
        panelStyle: { type: 'select', group: 'structure', default: 'picket_bars', options: ['picket_bars', 'glass_infill', 'wire_mesh'] },
        hasSafetyLight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Urban Safety Railing', values: { colorway: 'urban_galvanized', accentColor: '', railHeight: 1.15, panelStyle: 'picket_bars', hasSafetyLight: true, nightMode: false } },
        compact_min: { label: 'Low Bare Guardrail', values: { colorway: 'urban_galvanized', accentColor: '', railHeight: 0.95, panelStyle: 'picket_bars', hasSafetyLight: false, nightMode: false } },
        grand_max: { label: 'Tall Skydeck Glass', values: { colorway: 'architectural_glass', accentColor: '', railHeight: 1.35, panelStyle: 'glass_infill', hasSafetyLight: true, nightMode: false } },
        night_or_state: { label: 'Night Beacon Rooftop', values: { colorway: 'industrial_hazard', accentColor: '#FF9E2C', railHeight: 1.25, panelStyle: 'wire_mesh', hasSafetyLight: true, nightMode: true } },
        alt_silhouette: { label: 'Industrial Mesh Guard', values: { colorway: 'industrial_hazard', accentColor: '#00E5FF', railHeight: 1.05, panelStyle: 'wire_mesh', hasSafetyLight: false, nightMode: false } }
    },
    relatedAssets: [
        'modular_rooftop_corner_railing',
        'rooftop_hvac_chiller_unit',
        'modular_rooftop_access_hatch',
        'industrial_rooftop_water_tank'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['urban_galvanized', 'architectural_glass', 'industrial_hazard'], 'urban_galvanized');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railHeight = clamp(options.railHeight, 0.95, 1.35, 1.15);
    const panelStyle = pick(options.panelStyle, ['picket_bars', 'glass_infill', 'wire_mesh'], 'picket_bars');
    const hasSafetyLight = options.hasSafetyLight !== undefined ? Boolean(options.hasSafetyLight) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, railHeight, panelStyle, hasSafetyLight, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

    const PALETTES = {
        urban_galvanized: {
            concrete: '#7A828E', coping: '#616975', frame: '#8E99A8',
            trim: '#3A414A', hardware: '#C4CDD8', glass: '#8FD3F4',
            beacon: '#FF9E2C', signBg: '#E6B83A', signInk: '#1F242B'
        },
        architectural_glass: {
            concrete: '#8D939C', coping: '#525964', frame: '#3C434E',
            trim: '#2A3038', hardware: '#D4DCE6', glass: '#9CE0FF',
            beacon: '#00E5FF', signBg: '#DCE3EC', signInk: '#252C36'
        },
        industrial_hazard: {
            concrete: '#6B7078', coping: '#4D525A', frame: '#D49B2A',
            trim: '#2F343C', hardware: '#B8C4D0', glass: '#8FD3F4',
            beacon: '#FF9E2C', signBg: '#E8A825', signInk: '#1B1F24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.urban_galvanized;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const curbH = 0.22;
    const copingH = 0.038;
    const curbTopY = curbH + copingH;
    const topRailH = 0.056;
    const topRailY = railHeight - topRailH * 0.5;
    const subRailY = topRailY - 0.125;
    const toeKickH = 0.105;
    const toeKickY = curbTopY + 0.028 + toeKickH * 0.5;

    const L = strictLayout({
        spanW: 2.0,
        totalH: railHeight,
        curbH,
        curbD: 0.28,
        copingH,
        copingD: 0.312,
        curbTopY,
        postX: 0.915,
        postW: 0.078,
        postD: 0.078,
        basePlateW: 0.132,
        basePlateD: 0.168,
        basePlateH: 0.022,
        topRailH,
        topRailD: 0.068,
        topRailY,
        subRailH: 0.036,
        subRailD: 0.040,
        subRailY,
        toeKickH,
        toeKickD: 0.024,
        toeKickY,
        bayInnerW: 0.82
    });

    const matConcrete = makeMat('mat_rail_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.totalH]
    });
    const matCoping = makeMat('mat_rail_coping', 'stone_mineral', {
        color: pal.coping, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.totalH]
    });
    const matFrame = makeMat('mat_rail_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_rail_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.58, metalness: 0.28, hdrMetalness: 0.55,
        weathering: 'subtle', aoYRange: [0, L.totalH]
    });
    const matHardware = makeMat('mat_rail_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_rail_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matBeacon = makeMat('mat_rail_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_rail_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.signInk;
        const stripeW = 28;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + stripeW, 0);
            ctx.lineTo(sx + stripeW - 34, 34);
            ctx.lineTo(sx - 34, 34);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(sx, h - 34);
            ctx.lineTo(sx + stripeW, h - 34);
            ctx.lineTo(sx + stripeW - 34, h);
            ctx.lineTo(sx - 34, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = pal.signInk;
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 42, w - 24, h - 84);
        ctx.fillStyle = pal.signInk;
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION', w * 0.5, h * 0.44, w - 48);
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('ROOF EDGE', w * 0.5, h * 0.68, w - 48);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.urban_galvanized;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_rail_concrete) matByName.mat_rail_concrete.color.set(p.concrete);
        if (matByName.mat_rail_coping) matByName.mat_rail_coping.color.set(p.coping);
        if (matByName.mat_rail_frame) matByName.mat_rail_frame.color.set(p.frame);
        if (matByName.mat_rail_trim) matByName.mat_rail_trim.color.set(p.trim);
        if (matByName.mat_rail_hardware) matByName.mat_rail_hardware.color.set(p.hardware);
        if (matByName.mat_rail_glass) matByName.mat_rail_glass.color.set(p.glass);
        if (matByName.mat_rail_beacon) {
            matByName.mat_rail_beacon.color.set(b);
            setDayEmissive(matByName.mat_rail_beacon, b, 0.28);
            setNightEmissive(matByName.mat_rail_beacon, b, 1.55);
        }
    });

    // Primary: Seamless 2.000m concrete parapet curb & overhanging drip coping
    const curb = markNamedPart(makeMesh(
        'parapet_curb',
        makeRoundedBox(L.spanW, L.curbH, L.curbD, 0.012, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] }),
        matConcrete
    ));
    curb.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curb);

    const coping = markNamedPart(makeMesh(
        'parapet_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, L.copingH, L.copingD, 0.010, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] })),
        matCoping
    ));
    coping.position.set(0, L.curbH + L.copingH * 0.5, 0);
    animGroup.add(coping);

    // Curb drainage scuppers (visible front & back for 4-view detail)
    const scupperGeo = makeRecessedPanel(0.22, 0.092, L.curbD + 0.018, 0.022, 0.045, 0.006);
    for (const [idx, sx] of [-0.48, 0.48].entries()) {
        const scup = makeMesh(`curb_scupper_${idx + 1}`, scupperGeo, matTrim);
        scup.position.set(sx, L.curbH * 0.46, 0);
        animGroup.add(scup);
    }
    scupperGeo.dispose();

    // Seamless 2.000m top handrail, sub-rail, and OSHA toe-kick plate
    const topRail = markNamedPart(makeMesh(
        'top_handrail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, L.topRailH, L.topRailD, 0.020, { segments: 2, smoothness: 2.35, flatAxes: ['x'] })),
        matFrame
    ));
    topRail.position.set(0, L.topRailY, 0);
    animGroup.add(topRail);

    const subRail = markNamedPart(makeMesh(
        'sub_rail',
        makeRoundedBox(L.spanW, L.subRailH, L.subRailD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matFrame
    ));
    subRail.position.set(0, L.subRailY, 0);
    animGroup.add(subRail);

    const toeKick = markNamedPart(makeMesh(
        'toe_kick_plate',
        makeRoundedBox(L.spanW, L.toeKickH, L.toeKickD, 0.006, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    toeKick.position.set(0, L.toeKickY, 0);
    animGroup.add(toeKick);

    // Secondary: 3 flanged stanchion posts (inset strictly inside x in [-0.996, +0.996])
    const postXs = [-L.postX, 0, L.postX];
    const postBotY = L.curbTopY + 0.008;
    const postTopY = L.topRailY - L.topRailH * 0.5 + 0.008;
    const postH = postTopY - postBotY;

    const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basePlateW, L.basePlateH, L.basePlateD, 0.006, 1, 2.5));
    const boltGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.018, 6);
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.012, 2, smoothVal));
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022, L.topRailH + 0.016, L.topRailD + 0.018, 0.010, 1, 2.5));

    for (let i = 0; i < postXs.length; i++) {
        const px = postXs[i];
        const idx = i + 1;

        const plate = markNamedPart(makeMesh(`stanchion_baseplate_${idx}`, basePlateGeo, matTrim));
        plate.position.set(px, L.curbTopY + L.basePlateH * 0.5 - 0.006, 0);
        animGroup.add(plate);

        for (const [bi, bz] of [-0.056, 0.056].entries()) {
            const bolt = makeMesh(`anchor_bolt_${idx}_${bi + 1}`, boltGeo, matHardware);
            bolt.position.set(px, L.curbTopY + L.basePlateH + 0.002, bz);
            animGroup.add(bolt);
        }

        const post = markNamedPart(makeMesh(`stanchion_post_${idx}`, postGeo, matFrame));
        post.position.set(px, postBotY + postH * 0.5, 0);
        animGroup.add(post);

        const saddle = makeMesh(`handrail_saddle_${idx}`, saddleGeo, matHardware);
        saddle.position.set(px, L.topRailY, 0);
        animGroup.add(saddle);
    }
    basePlateGeo.dispose();
    boltGeo.dispose();
    postGeo.dispose();
    saddleGeo.dispose();

    // Rooftop rear (-Z) diagonal stabilizer knee-braces for back-3/4 silhouette richness
    const footGeo = makeRoundedBox(0.092, 0.024, 0.11, 0.006, 1, 2.5);
    for (const [bi, sx] of [-L.postX, L.postX].entries()) {
        const tag = sx < 0 ? 'r' : 'l';
        const foot = makeMesh(`knee_brace_foot_${tag}`, footGeo, matTrim);
        foot.position.set(sx, 0.012, -(L.curbD * 0.5 + 0.095));
        animGroup.add(foot);

        makeStrutBetween(
            `knee_brace_strut_${tag}`,
            [sx, 0.018, -(L.curbD * 0.5 + 0.095)],
            [sx, L.curbTopY + 0.34, -L.postD * 0.35],
            [0.018, 0.016],
            matTrim,
            { embed: 0.014, radialSeg: 8, parent: animGroup }
        );
    }
    footGeo.dispose();

    // Structural bay infill (driven by structure knob `panelStyle`)
    const bayCenters = [-L.postX * 0.5, L.postX * 0.5];
    const infillBotY = L.toeKickY + L.toeKickH * 0.5 - 0.008;
    const infillTopY = L.subRailY - L.subRailH * 0.5 + 0.008;
    const infillH = infillTopY - infillBotY;
    const infillMidY = (infillBotY + infillTopY) * 0.5;

    if (panelStyle === 'picket_bars') {
        const picketCount = 5;
        const picketGeo = makeRoundedBox(0.024, infillH, 0.024, 0.006, 1, 2.4);
        let pIdx = 0;
        for (const bc of bayCenters) {
            for (let k = 0; k < picketCount; k++) {
                pIdx++;
                const frac = (k + 1) / (picketCount + 1) - 0.5;
                const picket = makeMesh(`picket_bar_${pIdx}`, picketGeo, matFrame);
                picket.position.set(bc + frac * L.bayInnerW, infillMidY, 0);
                animGroup.add(picket);
            }
            makeStrutBetween(
                `bay_brace_${bc < 0 ? 'r' : 'l'}`,
                [bc - L.bayInnerW * 0.44, infillBotY + 0.02, 0],
                [bc + L.bayInnerW * 0.44, infillTopY - 0.02, 0],
                0.011,
                matTrim,
                { embed: 0.012, radialSeg: 6, parent: animGroup }
            );
        }
        picketGeo.dispose();
    } else if (panelStyle === 'glass_infill') {
        const glassW = L.bayInnerW - 0.04;
        const glassH = infillH - 0.04;
        const glassGeo = makeRoundedBox(glassW, glassH, 0.014, 0.004, 1, 2.6);
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.056, 0.042, 0.008, 1, 2.5));
        for (let b = 0; b < bayCenters.length; b++) {
            const bc = bayCenters[b];
            const pane = markNamedPart(makeMesh(`glass_panel_${b + 1}`, glassGeo, matGlass, false));
            pane.position.set(bc, infillMidY, 0);
            animGroup.add(pane);

            for (const [ci, sx] of [-1, 1].entries()) {
                for (const [cyi, sy] of [-1, 1].entries()) {
                    const cl = makeMesh(`glass_clamp_${b + 1}_${ci * 2 + cyi + 1}`, clampGeo, matHardware);
                    cl.position.set(bc + sx * (glassW * 0.5 + 0.006), infillMidY + sy * (glassH * 0.34), 0);
                    animGroup.add(cl);
                }
            }
        }
        glassGeo.dispose();
        clampGeo.dispose();
    } else {
        // 'wire_mesh': framed industrial safety mesh with Z-stepped crossed rods (zero Z-fighting)
        const frameGeo = makeRecessedPanel(L.bayInnerW, infillH, 0.032, 0.026, 0.012, 0.005, { omitBack: true });
        const vWireGeo = makeRoundedBox(0.010, infillH - 0.02, 0.010, 0.003, 1, 2.4);
        const hWireGeo = makeRoundedBox(L.bayInnerW - 0.02, 0.010, 0.010, 0.003, 1, 2.4);
        for (let b = 0; b < bayCenters.length; b++) {
            const bc = bayCenters[b];
            const meshFrame = markNamedPart(makeMesh(`wire_frame_${b + 1}`, frameGeo, matTrim));
            meshFrame.position.set(bc, infillMidY, 0);
            animGroup.add(meshFrame);

            for (let k = 0; k < 4; k++) {
                const frac = (k + 1) / 5 - 0.5;
                const vw = makeMesh(`wire_v_${b + 1}_${k + 1}`, vWireGeo, matHardware);
                vw.position.set(bc + frac * (L.bayInnerW - 0.06), infillMidY, 0.006);
                animGroup.add(vw);
            }
            for (let r = 0; r < 3; r++) {
                const frac = (r + 1) / 4 - 0.5;
                const hw = makeMesh(`wire_h_${b + 1}_${r + 1}`, hWireGeo, matHardware);
                hw.position.set(bc, infillMidY + frac * (infillH - 0.06), -0.006);
                animGroup.add(hw);
            }
        }
        frameGeo.dispose();
        vWireGeo.dispose();
        hWireGeo.dispose();
    }

    // Tertiary: Roof-edge caution placard (mounted on right-bay upper sub-rail / front face)
    const signPlate = markNamedPart(makeMesh(
        'safety_sign_plate',
        makeRoundedBox(0.28, 0.14, 0.014, 0.004, 1, 2.5),
        matTrim
    ));
    signPlate.position.set(0.46, infillTopY - 0.13, 0.026);
    animGroup.add(signPlate);
    mountSurfaceDecal('safety_sign_decal', signPlate, matSignDecal, [0.25, 0.118], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Optional rooftop bulkhead safety light + rear electrical conduit & junction box
    if (hasSafetyLight) {
        const lampY = L.subRailY - 0.095;
        const lampBody = markNamedPart(makeMesh(
            'safety_lamp_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.155, 0.072, 0.014, 2, 2.4)),
            matTrim
        ));
        lampBody.position.set(0, lampY, L.postD * 0.5 + 0.028);
        animGroup.add(lampBody);

        const lampCore = markNamedPart(makeMesh(
            'safety_lamp_core',
            makeRoundedBox(0.068, 0.095, 0.024, 0.010, 1, 2.3),
            matBeacon,
            false
        ));
        lampCore.position.set(0, lampY, L.postD * 0.5 + 0.060);
        animGroup.add(lampCore);

        const lampLens = makeMesh(
            'safety_lamp_lens',
            makeRoundedBox(0.082, 0.112, 0.036, 0.014, 2, 2.3),
            matGlass,
            false
        );
        lampLens.position.set(0, lampY, L.postD * 0.5 + 0.066);
        animGroup.add(lampLens);

        const guardBarGeo = makeRoundedBox(0.096, 0.012, 0.014, 0.004, 1, 2.4);
        for (const [gi, gy] of [-0.036, 0.036].entries()) {
            const gBar = makeMesh(`safety_lamp_guard_${gi + 1}`, guardBarGeo, matHardware);
            gBar.position.set(0, lampY + gy, L.postD * 0.5 + 0.088);
            animGroup.add(gBar);
        }
        guardBarGeo.dispose();

        const jBox = makeMesh('conduit_junction_box', makeRoundedBox(0.092, 0.092, 0.052, 0.008, 1, 2.5), matTrim);
        jBox.position.set(0, L.curbTopY + 0.085, -(L.postD * 0.5 + 0.022));
        animGroup.add(jBox);

        makeStrutBetween(
            'lamp_conduit_pipe',
            [0, L.curbTopY + 0.12, -(L.postD * 0.5 + 0.018)],
            [0, lampY, -(L.postD * 0.5 + 0.018)],
            0.011,
            matHardware,
            { embed: 0.014, radialSeg: 8, parent: animGroup }
        );
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_railing'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_railing'] });
    addAutoCollider(animGroup, { name: 'col_railing_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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