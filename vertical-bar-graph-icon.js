// Asset: vertical_bar_graph_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Blueprint: G2 superellipse analytics showcase frame on rubberized plinth with stepped vertical bars,
// recessed cavity, rear service vent & kickstand, 512px KPI telemetry plaques, and optional 3D trend arrow.

export const meta = {
    id: 'vertical_bar_graph_icon',
    name: 'Vertical Bar Graph Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'dataviz_icon', 'analytics_badge'],
    sceneTags: ['ui', 'icon', 'chart', 'bar_graph', 'dataviz', 'analytics', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_cobalt', options: ['saas_cobalt', 'emerald_growth', 'sunset_coral'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.20, min: 0.16, max: 0.28, step: 0.04 },
        barCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasTrendArrow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'SaaS Cobalt Growth', values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.20, barCount: 4, hasTrendArrow: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 3-Bar Tile', values: { colorway: 'emerald_growth', accentColor: '', extrudeDepth: 0.16, barCount: 3, hasTrendArrow: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 5-Bar Analytics', values: { colorway: 'sunset_coral', accentColor: '', extrudeDepth: 0.28, barCount: 5, hasTrendArrow: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry HUD', values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.22, barCount: 4, hasTrendArrow: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean 5-Bar Plaque', values: { colorway: 'emerald_growth', accentColor: '#FF9E2C', extrudeDepth: 0.24, barCount: 5, hasTrendArrow: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pie_chart_3d_icon', 'line_trend_graph_icon', 'analytics_dashboard_badge', 'kpi_trophy_metric_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_cobalt', 'emerald_growth', 'sunset_coral'], 'saas_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.28, 0.20);
    const barCount = clampInt(options.barCount, 3, 5, 4);
    const hasTrendArrow = options.hasTrendArrow !== undefined ? Boolean(options.hasTrendArrow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, barCount, hasTrendArrow, nightMode, scale: S });

    const PALETTES = {
        saas_cobalt: { frame: '#DCE4EC', metal: '#B8C4D0', plinth: '#252A34', barMain: '#2F6FD6', barPeak: '#D4A24C', glow: '#00E5FF' },
        emerald_growth: { frame: '#E8F3EE', metal: '#B8C4D0', plinth: '#222D2B', barMain: '#3B8C5A', barPeak: '#D4A24C', glow: '#3FB950' },
        sunset_coral: { frame: '#F4EAE4', metal: '#D4A24C', plinth: '#2C2326', barMain: '#C93B4B', barPeak: '#FF9E2C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.90 * S,
        plinthH: 0.14 * S,
        plinthD: 0.50 * S,
        riserH: 0.14 * S,
        frameW: 0.86 * S,
        frameH: 0.78 * S,
        frameD: extrudeDepth * S,
        barCount,
        hasTrendArrow: hasTrendArrow ? 1 : 0,
        cavityW: 0.72 * S,
        cavityH: 0.60 * S,
        cavityD: 0.056 * S,
        axisThick: 0.032 * S,
        barDepth: 0.088 * S
    });

    const matFrame = makeMat('mat_graph_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.28, metalness: 0.10, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.14
    });
    const matMetal = makeMat('mat_graph_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_graph_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matBarMain = makeMat('mat_graph_bar_main', 'cloth_accent', {
        color: pal.barMain, roughness: 0.42, metalness: 0.06, hdrClearcoat: 0.42
    });
    const matBarPeak = makeMat('mat_graph_bar_peak', 'metal_hardware', {
        color: pal.barPeak, roughness: 0.26, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGlass = makeMat('mat_graph_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.08, transparent: true, opacity: 0.26, depthWrite: false
    });
    const matGlow = makeMat('mat_graph_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_graph_frame) matByName.mat_graph_frame.color.set(p.frame);
        if (matByName.mat_graph_metal) matByName.mat_graph_metal.color.set(p.metal);
        if (matByName.mat_graph_plinth) matByName.mat_graph_plinth.color.set(p.plinth);
        if (matByName.mat_graph_bar_main) matByName.mat_graph_bar_main.color.set(p.barMain);
        if (matByName.mat_graph_bar_peak) matByName.mat_graph_bar_peak.color.set(p.barPeak);
        if (matByName.mat_graph_glow) {
            matByName.mat_graph_glow.color.set(g);
            setDayEmissive(matByName.mat_graph_glow, g, 0.32);
            setNightEmissive(matByName.mat_graph_glow, g, 1.45);
        }
    });

    const plinth = markNamedPart(makeMesh('graph_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5 + 0.020 * S, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.12 * S, 0.032 * S, 0.12 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`graph_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.39), 0.016 * S, sz * (L.plinthD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh('graph_plaque_bezel', makeRoundedBox(0.36 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, 2.6), matMetal));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    const matPlaqueDecal = makeCanvasDecal('mat_graph_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#10151E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('KPI +38%', 36, h * 0.52, w * 0.56);
        const miniH = [32, 54, 44, 78];
        for (let i = 0; i < miniH.length; i++) {
            ctx2d.fillStyle = i === 3 ? glowHex : pal.barMain;
            ctx2d.fillRect(w - 172 + i * 34, h - 30 - miniH[i], 22, miniH[i]);
        }
    }, {
        width: 512, height: 144, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('graph_plaque_face', plaqueBezel, matPlaqueDecal, [0.31 * S, 0.064 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const plinthTopY = L.plinthH + 0.020 * S;
    const frameCenterY = plinthTopY + L.riserH + L.frameH * 0.5 - 0.02 * S;
    const riserGeo = makeRoundedBox(0.11 * S, L.riserH + 0.04 * S, 0.13 * S, 0.020 * S, 2, 2.5);
    const collarGeo = makeRoundedBox(0.16 * S, 0.032 * S, 0.18 * S, 0.012 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rx = sx * (L.frameW * 0.28);
        const riser = makeMesh(`graph_riser_${tag}`, riserGeo, matMetal);
        riser.position.set(rx, plinthTopY + L.riserH * 0.5, 0);
        const collar = makeMesh(`graph_riser_collar_${tag}`, collarGeo, matFrame);
        collar.position.set(rx, plinthTopY + 0.012 * S, 0);
        animGroup.add(riser, collar);
    }
    riserGeo.dispose();
    collarGeo.dispose();

    const frameOuter = markNamedPart(makeMesh('graph_frame_outer', makeRoundedBox(L.frameW, L.frameH, L.frameD, 0.062 * S, 3, 2.6), matFrame));
    frameOuter.position.set(0, frameCenterY, 0);
    animGroup.add(frameOuter);

    const frameFrontZ = L.frameD * 0.5;
    const frameBackZ = -L.frameD * 0.5;

    const cavity = markNamedPart(makeMesh('graph_frame_cavity', makeRecessedPanel(L.cavityW, L.cavityH, L.cavityD, 0.034 * S, 0.034 * S, 0.008 * S), matPlinth));
    cavity.position.set(0, frameCenterY - 0.024 * S, frameFrontZ - 0.016 * S);
    animGroup.add(cavity);

    const rearVent = markNamedPart(makeMesh('graph_rear_vent', makeRecessedPanel(L.frameW * 0.62, L.frameH * 0.44, 0.042 * S, 0.030 * S, 0.024 * S, 0.006 * S), matPlinth));
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, frameCenterY + 0.04 * S, frameBackZ + 0.012 * S);
    animGroup.add(rearVent);

    const rearStand = makeStrutBetween(
        'graph_rear_kickstand',
        [0, frameCenterY - L.frameH * 0.16, frameBackZ + 0.015 * S],
        [0, plinthTopY - 0.012 * S, -L.plinthD * 0.34],
        [0.032 * S, 0.040 * S],
        matMetal,
        { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(rearStand);

    const headerBezel = markNamedPart(makeMesh('graph_header_bezel', makeRoundedBox(L.cavityW * 0.72, 0.068 * S, 0.024 * S, 0.008 * S, 2, 2.5), matPlinth));
    headerBezel.position.set(0, frameCenterY + L.frameH * 0.39, frameFrontZ + 0.004 * S);
    animGroup.add(headerBezel);

    const matHeaderDecal = makeCanvasDecal('mat_graph_header_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151B26';
        ctx2d.fillRect(0, 0, w, h);
        const dotColors = ['#FF5F56', '#FFBD2E', '#27C93F'];
        for (let i = 0; i < 3; i++) {
            ctx2d.fillStyle = dotColors[i];
            ctx2d.beginPath();
            ctx2d.arc(38 + i * 32, h * 0.5, 10, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'right';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ANALYTICS', w - 28, h * 0.52, w * 0.55);
    }, {
        width: 512, height: 96, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85
    });
    mountSurfaceDecal('graph_header_face', headerBezel, matHeaderDecal, [L.cavityW * 0.66, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const sideFinGeo = makeRoundedBox(0.036 * S, L.frameH * 0.54, 0.048 * S, 0.010 * S, 2, roleProfile.smoothness);
    const studGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fin = makeMesh(`graph_side_fin_${tag}`, sideFinGeo, matMetal);
        fin.position.set(sx * (L.frameW * 0.5 + 0.012 * S), frameCenterY, 0);
        animGroup.add(fin);
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`graph_corner_stud_${tag}_${sy > 0 ? 't' : 'b'}`, studGeo, matMetal);
            stud.position.set(sx * (L.frameW * 0.43), frameCenterY + sy * (L.frameH * 0.42), frameFrontZ + 0.004 * S);
            animGroup.add(stud);
        }
    }
    sideFinGeo.dispose();
    studGeo.dispose();

    const chartLeftX = -L.cavityW * 0.39;
    const chartRightX = L.cavityW * 0.39;
    const chartBaseY = frameCenterY - 0.024 * S - L.cavityH * 0.36;
    const chartTopY = frameCenterY - 0.024 * S + L.cavityH * 0.38;
    const chartHeight = chartTopY - chartBaseY;
    const chartZ = frameFrontZ + 0.016 * S;

    const axisX = markNamedPart(makeMesh('graph_axis_x', makeRoundedBox(L.cavityW * 0.82, L.axisThick, 0.068 * S, 0.008 * S, 2, 2.5), matMetal));
    axisX.position.set(0, chartBaseY, chartZ - 0.010 * S);

    const axisY = markNamedPart(makeMesh('graph_axis_y', makeRoundedBox(L.axisThick, chartHeight + 0.03 * S, 0.056 * S, 0.008 * S, 2, 2.5), matMetal));
    axisY.position.set(chartLeftX, chartBaseY + chartHeight * 0.5, chartZ - 0.012 * S);

    const axisCorner = makeMesh('graph_axis_corner', makeRoundedBox(0.052 * S, 0.052 * S, 0.074 * S, 0.012 * S, 2, 2.5), matFrame);
    axisCorner.position.set(chartLeftX, chartBaseY, chartZ - 0.008 * S);
    animGroup.add(axisX, axisY, axisCorner);

    const gridGeo = makeRoundedBox(L.cavityW * 0.74, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.2);
    const tickGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.2);
    for (let g = 1; g <= 3; g++) {
        const gy = chartBaseY + (chartHeight * g) / 3.4;
        const gridLine = makeMesh(`graph_grid_line_${g}`, gridGeo, matGlass, false);
        gridLine.position.set(0.02 * S, gy, frameFrontZ - 0.010 * S);
        const tick = makeMesh(`graph_ytick_${g}`, tickGeo, matFrame);
        tick.position.set(chartLeftX - 0.014 * S, gy, chartZ - 0.012 * S);
        animGroup.add(gridLine, tick);
    }
    gridGeo.dispose();
    tickGeo.dispose();

    const heightTables = {
        3: [0.38, 0.64, 0.92],
        4: [0.32, 0.54, 0.46, 0.90],
        5: [0.28, 0.48, 0.40, 0.68, 0.92]
    };
    const ratios = heightTables[barCount] || heightTables[4];
    const usableStartX = chartLeftX + 0.085 * S;
    const usableEndX = chartRightX - 0.035 * S;
    const usableSpanX = usableEndX - usableStartX;
    const barStepX = barCount > 1 ? usableSpanX / (barCount - 1) : 0;
    const barW = Math.min(0.115 * S, (usableSpanX / Math.max(barCount, 1)) * 0.72);

    const barTopPoints = [];
    for (let i = 0; i < barCount; i++) {
        const bx = usableStartX + i * barStepX;
        const bh = Math.max(0.12 * S, chartHeight * ratios[i]);
        const isPeak = i === barCount - 1;
        const barMat = isPeak ? matBarPeak : matBarMain;

        const barCollar = makeMesh(`graph_bar_collar_${i + 1}`, makeRoundedBox(barW + 0.016 * S, 0.022 * S, L.barDepth + 0.014 * S, 0.006 * S, 2, 2.4), matFrame);
        barCollar.position.set(bx, chartBaseY + L.axisThick * 0.5 + 0.006 * S, chartZ + 0.012 * S);

        const barMesh = markNamedPart(makeMesh(`graph_bar_${i + 1}`, makeRoundedBox(barW, bh, L.barDepth, 0.018 * S, 3, 2.5), barMat));
        barMesh.position.set(bx, chartBaseY + L.axisThick * 0.35 + bh * 0.5, chartZ + 0.012 * S);

        const capY = chartBaseY + L.axisThick * 0.35 + bh + 0.006 * S;
        const barCap = makeMesh(`graph_bar_cap_${i + 1}`, makeRoundedBox(barW * 0.86, 0.018 * S, L.barDepth * 0.84, 0.006 * S, 2, 2.5), matGlow, false);
        barCap.position.set(bx, capY, chartZ + 0.012 * S);

        animGroup.add(barCollar, barMesh, barCap);
        barTopPoints.push([bx, capY + 0.055 * S, chartZ + 0.036 * S]);
    }

    if (hasTrendArrow && barTopPoints.length >= 2) {
        const firstPt = barTopPoints[0];
        const lastPt = barTopPoints[barTopPoints.length - 1];
        const midIdx = Math.floor(barTopPoints.length * 0.5);
        const midPt = barTopPoints[midIdx];
        const curvePts = [
            [firstPt[0] - 0.02 * S, firstPt[1] - 0.01 * S, firstPt[2]],
            [midPt[0], Math.max(midPt[1], (firstPt[1] + lastPt[1]) * 0.5 - 0.02 * S), midPt[2]],
            [lastPt[0] - 0.02 * S, lastPt[1] + 0.01 * S, lastPt[2]]
        ];

        const trendGeo = makeTaperedTube(curvePts, [0.016 * S, 0.018 * S, 0.018 * S], 18, 8, {
            profile: 'strap', aspect: 0.72, widthHint: [0, 0, 1], capEnds: true
        });
        const trendMesh = markNamedPart(makeMesh('graph_trend_line', trendGeo, matMetal));
        animGroup.add(trendMesh);

        for (let s = 0; s < curvePts.length; s += 2) {
            const p = curvePts[s];
            makeStrutBetween(
                `graph_trend_pin_${s === 0 ? 'start' : 'end'}`,
                [p[0], p[1], p[2] - 0.006 * S],
                [p[0], p[1], frameFrontZ - 0.018 * S],
                0.009 * S,
                matMetal,
                { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
            );
        }

        const arrowPts = [
            [-0.048 * S, -0.036 * S],
            [0.058 * S, 0.0],
            [-0.048 * S, 0.036 * S],
            [-0.026 * S, 0.0]
        ];
        const arrowGeo = makeBeveledExtrude(arrowPts, 0.028 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 });
        const arrowMesh = markNamedPart(makeMesh('graph_trend_arrowhead', arrowGeo, matGlow, false));
        const dx = curvePts[2][0] - curvePts[1][0];
        const dy = curvePts[2][1] - curvePts[1][1];
        arrowMesh.position.set(curvePts[2][0] + 0.020 * S, curvePts[2][1] + 0.012 * S, curvePts[2][2]);
        arrowMesh.rotation.z = Math.atan2(dy, dx);
        animGroup.add(arrowMesh);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [lastPt[0] + 0.04 * S, chartTopY + 0.09 * S, chartZ + 0.02 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
        }));
        const gemMesh = makeMesh('graph_kpi_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0))), matGlow, false);
        gemMesh.userData.allowFloat = true;
        corePivot.add(gemMesh);
    }

    addSocket('label_anchor', animGroup, [0, frameCenterY + L.frameH * 0.5 + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_graph_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}