// Asset: trend_line_graph_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Blueprint: G2 beveled Web3D showcase tile with recessed 512px telemetry grid, translucent bars,
// rising 3D trend line + arrowhead, orbiting telemetry ring, rear heatsink detail, and optional plinth.

export const meta = {
    id: 'trend_line_graph_icon',
    name: 'Trend Line Graph Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'dataviz_icon', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'graph', 'chart', 'trend', 'analytics', 'saas', 'dataviz', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_emerald', options: ['saas_emerald', 'fintech_cobalt', 'amber_exec'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.24, step: 0.02 },
        barCount: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'SaaS Emerald Growth', values: { colorway: 'saas_emerald', accentColor: '', extrudeDepth: 0.18, barCount: 4, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Floating Compact Icon', values: { colorway: 'fintech_cobalt', accentColor: '', extrudeDepth: 0.14, barCount: 3, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Executive 5-Bar Display', values: { colorway: 'amber_exec', accentColor: '', extrudeDepth: 0.24, barCount: 5, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Pulse', values: { colorway: 'fintech_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.18, barCount: 5, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Floating Gold Plaque', values: { colorway: 'amber_exec', accentColor: '#FF9E2C', extrudeDepth: 0.20, barCount: 4, hasPedestal: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['pie_chart_3d_icon', 'kpi_dashboard_tile_icon', 'revenue_bar_chart_icon', 'growth_arrow_badge_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_emerald', 'fintech_cobalt', 'amber_exec'], 'saas_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.24, 0.18);
    const barCount = clampInt(options.barCount, 3, 5, 4);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, barCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        saas_emerald: { frame: '#E4ECF2', metal: '#3B8C5A', plinth: '#232933', bar: '#72D5A0', glow: '#2EE6A6' },
        fintech_cobalt: { frame: '#DCE6F2', metal: '#2F6FD6', plinth: '#1E2530', bar: '#78B9F5', glow: '#00E5FF' },
        amber_exec: { frame: '#F2EAE0', metal: '#D4A24C', plinth: '#2A2420', bar: '#F5C46B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.82 * S,
        plinthH: 0.15 * S,
        plinthD: 0.50 * S,
        stemH: 0.18 * S,
        tileW: 0.92 * S,
        tileH: 0.78 * S,
        tileD: extrudeDepth * S,
        bayW: 0.76 * S,
        bayH: 0.62 * S,
        bayD: 0.052 * S,
        bayRecess: 0.034 * S,
        rTube: 0.020 * S,
        rNode: 0.032 * S,
        rStud: 0.018 * S,
        rOrbit: 0.63 * S,
        rPip: 0.024 * S,
        tileY: hasPedestal ? (0.15 + 0.17 + 0.39) * S : 0
    });

    const matFrame = makeMat('mat_graph_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.58
    });
    const matMetal = makeMat('mat_graph_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_graph_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.85, metalness: 0.04, microKind: 'rubber'
    });
    const matBar = makeMat('mat_graph_bar', 'glass_clear', {
        color: pal.bar, roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.80, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_graph_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_graph_frame) matByName.mat_graph_frame.color.set(p.frame);
        if (matByName.mat_graph_metal) matByName.mat_graph_metal.color.set(p.metal);
        if (matByName.mat_graph_plinth) matByName.mat_graph_plinth.color.set(p.plinth);
        if (matByName.mat_graph_bar) matByName.mat_graph_bar.color.set(p.bar);
        if (matByName.mat_graph_glow) {
            matByName.mat_graph_glow.color.set(g);
            setDayEmissive(matByName.mat_graph_glow, g, 0.38);
            setNightEmissive(matByName.mat_graph_glow, g, 1.55);
        }
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'graph_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.10 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`graph_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.41), 0.013 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'graph_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.092 * S, 0.042 * S, 0.011 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_graph_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#111722';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.fillText('+24.8%', 34, 96, 220);
            ctx2d.fillStyle = '#DCE6F2';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.fillText('TREND INDEX', 268, 72, 210);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(272, 118);
            ctx2d.lineTo(322, 108);
            ctx2d.lineTo(366, 116);
            ctx2d.lineTo(422, 92);
            ctx2d.lineTo(472, 86);
            ctx2d.stroke();
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('graph_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stem = makeMesh('graph_stem', makeRoundedBox(0.16 * S, L.stemH + 0.04 * S, 0.14 * S, 0.024 * S, 2, 2.5), matMetal);
        stem.position.set(0, L.plinthH + L.stemH * 0.5, 0);
        const collarGeo = makeRoundedBox(0.24 * S, 0.034 * S, 0.21 * S, 0.012 * S, 2, roleProfile.smoothness);
        const stemCollarBot = makeMesh('graph_stem_collar_bot', collarGeo, matFrame);
        stemCollarBot.position.set(0, L.plinthH + 0.016 * S, 0);
        const stemCollarTop = makeMesh('graph_stem_collar_top', collarGeo, matFrame);
        stemCollarTop.position.set(0, L.plinthH + L.stemH - 0.012 * S, 0);
        animGroup.add(stem, stemCollarBot, stemCollarTop);
        collarGeo.dispose();
    }

    const tileOuter = markNamedPart(makeMesh(
        'graph_tile_frame',
        makeRoundedBox(L.tileW, L.tileH, L.tileD, 0.088 * S, 3, 2.6),
        matFrame
    ));
    tileOuter.position.set(0, L.tileY, 0);

    const chartBay = markNamedPart(makeMesh(
        'graph_chart_cavity',
        makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.036 * S, L.bayRecess, 0.008 * S),
        matPlinth
    ));
    chartBay.position.set(0, L.tileY, L.tileD * 0.5 - 0.016 * S);

    const rearVent = makeMesh(
        'graph_rear_vent',
        makeRecessedPanel(L.tileW * 0.62, L.tileH * 0.44, 0.042 * S, 0.030 * S, 0.024 * S, 0.006 * S),
        matPlinth
    );
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.tileY + 0.04 * S, -L.tileD * 0.5 + 0.012 * S);
    animGroup.add(tileOuter, chartBay, rearVent);

    const slatGeo = makeRoundedBox(L.tileW * 0.48, 0.024 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`graph_rear_slat_${i}`, slatGeo, matMetal);
        slat.position.set(0, L.tileY + (0.11 - i * 0.072) * S, -L.tileD * 0.5 - 0.002 * S);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const rearBadge = makeMesh('graph_rear_badge', makeRoundedBox(0.34 * S, 0.10 * S, 0.026 * S, 0.008 * S, 2, 2.5), matMetal);
    rearBadge.position.set(0, L.tileY - 0.21 * S, -L.tileD * 0.5 - 0.006 * S);
    animGroup.add(rearBadge);

    const matRearSpec = makeCanvasDecal('mat_graph_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#8FA3B8';
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#DCE6F2';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('DATAVIZ // V1.0', 22, 76, w - 44);
    }, { width: 256, height: 128, transparent: false, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('graph_rear_badge_face', rearBadge, matRearSpec, [0.29 * S, 0.074 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const matGridDecal = makeCanvasDecal('mat_graph_grid_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121824';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(140, 175, 215, 0.26)';
        ctx2d.lineWidth = 3;
        for (let r = 1; r <= 4; r++) {
            const gy = h * (0.14 + r * 0.17);
            ctx2d.beginPath();
            ctx2d.moveTo(76, gy);
            ctx2d.lineTo(w - 34, gy);
            ctx2d.stroke();
        }
        for (let c = 1; c <= 5; c++) {
            const gx = 76 + (w - 110) * (c / 5);
            ctx2d.beginPath();
            ctx2d.moveTo(gx, h * 0.14);
            ctx2d.lineTo(gx, h * 0.84);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#9BB0C9';
        ctx2d.font = 'bold 22px sans-serif';
        const yLabels = ['100', '75', '50', '25'];
        for (let i = 0; i < yLabels.length; i++) {
            ctx2d.fillText(yLabels[i], 18, h * (0.18 + i * 0.17), 50);
        }
        const xLabels = ['Q1', 'Q2', 'Q3', 'Q4'];
        for (let i = 0; i < xLabels.length; i++) {
            ctx2d.fillText(xLabels[i], 102 + i * 102, h * 0.93, 60);
        }
        const grad = ctx2d.createLinearGradient(0, h * 0.20, 0, h * 0.84);
        grad.addColorStop(0, 'rgba(46, 230, 166, 0.24)');
        grad.addColorStop(1, 'rgba(46, 230, 166, 0.02)');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.moveTo(92, h * 0.82);
        ctx2d.lineTo(92, h * 0.68);
        ctx2d.lineTo(205, h * 0.52);
        ctx2d.lineTo(318, h * 0.60);
        ctx2d.lineTo(448, h * 0.24);
        ctx2d.lineTo(448, h * 0.82);
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        width: 512, height: 512, transparent: false, roughness: 0.36, metalness: 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    mountSurfaceDecal('graph_grid_face', chartBay, matGridDecal, [L.bayW - 0.082 * S, L.bayH - 0.082 * S], {
        face: '+z', insideRecess: true, recessDepth: L.bayRecess, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const bayFrontZ = L.tileD * 0.5 - 0.016 * S + L.bayD * 0.5;
    const bayBackZ = bayFrontZ - L.bayRecess;
    const axisZ = bayBackZ + 0.018 * S;
    const axisLeftX = -L.bayW * 0.38;
    const axisBotY = L.tileY - L.bayH * 0.34;

    const axisY = makeMesh('graph_axis_y', makeRoundedBox(0.024 * S, L.bayH * 0.72, 0.024 * S, 0.007 * S, 2, 2.5), matMetal);
    axisY.position.set(axisLeftX, L.tileY + 0.01 * S, axisZ);
    const axisX = makeMesh('graph_axis_x', makeRoundedBox(L.bayW * 0.78, 0.024 * S, 0.024 * S, 0.007 * S, 2, 2.5), matMetal);
    axisX.position.set(0.01 * S, axisBotY, axisZ);
    animGroup.add(axisY, axisX);

    const BAR_PROFILES = {
        3: [0.32, 0.56, 0.86],
        4: [0.28, 0.52, 0.44, 0.88],
        5: [0.24, 0.48, 0.38, 0.66, 0.90]
    };
    const normHeights = BAR_PROFILES[barCount] || BAR_PROFILES[4];
    const plotMinX = -L.bayW * 0.28;
    const plotMaxX = L.bayW * 0.31;
    const plotSpanX = plotMaxX - plotMinX;
    const plotMaxH = L.bayH * 0.60;
    const barW = clamp((plotSpanX / barCount) * 0.54, 0.055 * S, 0.095 * S, 0.072 * S);
    const barZ = bayBackZ + 0.026 * S;
    const trendZ = bayFrontZ + 0.022 * S;

    const trendPoints = [];
    const nodeRingGeo = new THREE.TorusGeometry(L.rNode, 0.009 * S, 8, 18);
    const nodeCoreGeo = new THREE.SphereGeometry(L.rNode * 0.72, 10, 8);

    for (let i = 0; i < barCount; i++) {
        const u = barCount > 1 ? i / (barCount - 1) : 0.5;
        const px = plotMinX + u * plotSpanX;
        const barH = normHeights[i] * plotMaxH;
        const barCenterY = axisBotY + 0.010 * S + barH * 0.5;

        const barMesh = makeMesh(
            `graph_bar_${i}`,
            makeRoundedBox(barW, barH, 0.032 * S, 0.010 * S, 2, 2.5),
            matBar,
            false
        );
        barMesh.position.set(px, barCenterY, barZ);
        animGroup.add(barMesh);

        const capMesh = makeMesh(
            `graph_bar_cap_${i}`,
            makeRoundedBox(barW * 1.08, 0.018 * S, 0.038 * S, 0.005 * S, 2, 2.5),
            matMetal
        );
        capMesh.position.set(px, axisBotY + 0.014 * S, barZ);
        animGroup.add(capMesh);

        const py = axisBotY + 0.055 * S + normHeights[i] * (plotMaxH * 0.96);
        trendPoints.push([px, py, trendZ]);

        if (i < barCount - 1) {
            const ringNode = makeMesh(`graph_node_ring_${i}`, nodeRingGeo, matMetal);
            ringNode.position.set(px, py, trendZ);
            const coreNode = makeMesh(`graph_node_core_${i}`, nodeCoreGeo, matGlow, false);
            coreNode.position.set(px, py, trendZ);
            animGroup.add(ringNode, coreNode);
        }
    }
    nodeRingGeo.dispose();
    nodeCoreGeo.dispose();

    const trendTubeGeo = makeTaperedTube(trendPoints, L.rTube, 28, 10, { capEnds: true });
    const trendTube = markNamedPart(makeMesh('graph_trend_tube', trendTubeGeo, matGlow, false));
    animGroup.add(trendTube);

    const pPrev = trendPoints[trendPoints.length - 2];
    const pLast = trendPoints[trendPoints.length - 1];
    const dx = pLast[0] - pPrev[0];
    const dy = pLast[1] - pPrev[1];
    const segAngle = Math.atan2(dy, dx);

    const arrowPts = [
        [0.095 * S, 0],
        [-0.048 * S, 0.068 * S],
        [-0.018 * S, 0],
        [-0.048 * S, -0.068 * S]
    ];
    const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, 0.046 * S, 0.008 * S, {
        bevelSegments: 2, cornerRadius: 0.006 * S
    }));
    const arrowMesh = markNamedPart(makeMesh('graph_trend_arrow', arrowGeo, matGlow, false));
    arrowMesh.position.set(pLast[0] + Math.cos(segAngle) * 0.032 * S, pLast[1] + Math.sin(segAngle) * 0.032 * S, trendZ);
    arrowMesh.rotation.z = segAngle;
    animGroup.add(arrowMesh);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [pLast[0], pLast[1], trendZ + 0.036 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.9 }
    }));
    const peakGem = makeMesh('graph_peak_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0))), matGlow, false);
    corePivot.add(peakGem);

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`graph_corner_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matMetal);
            stud.position.set(sx * (L.tileW * 0.435), L.tileY + sy * (L.tileH * 0.425), L.tileD * 0.5 + 0.003 * S);
            animGroup.add(stud);
        }
        const sideFin = makeMesh(
            `graph_side_fin_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.034 * S, L.tileH * 0.50, 0.056 * S, 0.010 * S, 2, roleProfile.smoothness),
            matMetal
        );
        sideFin.position.set(sx * (L.tileW * 0.5 + 0.012 * S), L.tileY, 0);
        animGroup.add(sideFin);
    }
    studGeo.dispose();

    const railGeo = makeRoundedBox(L.tileW * 0.54, 0.026 * S, 0.048 * S, 0.008 * S, 2, roleProfile.smoothness);
    const topRail = makeMesh('graph_top_rail', railGeo, matMetal);
    topRail.position.set(0, L.tileY + L.tileH * 0.5 + 0.008 * S, 0);
    const botRail = makeMesh('graph_bot_rail', railGeo, matMetal);
    botRail.position.set(0, L.tileY - L.tileH * 0.5 - 0.008 * S, 0);
    animGroup.add(topRail, botRail);
    railGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.tileY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const orbitRingGeo = new THREE.TorusGeometry(L.rOrbit, 0.015 * S, 8, 32);
    const orbitRing = makeMesh('graph_orbit_ring', orbitRingGeo, matMetal);
    orbitRing.rotation.set(Math.PI * 0.5 + 0.24, 0, -0.14);
    ringPivot.add(orbitRing);
    orbitRingGeo.dispose();

    const pipGeo = new THREE.SphereGeometry(L.rPip, 10, 8);
    for (let i = 0; i < 2; i++) {
        const ang = i * Math.PI + 0.45;
        const pip = makeMesh(`graph_orbit_pip_${i}`, pipGeo, matGlow, false);
        const rx = Math.cos(ang) * L.rOrbit;
        const rz = Math.sin(ang) * L.rOrbit;
        pip.position.set(rx, -rz * Math.sin(0.24) - rx * Math.sin(0.14), rz * Math.cos(0.24));
        ringPivot.add(pip);
    }
    pipGeo.dispose();

    addSocket('label_anchor', animGroup, [0, L.tileY + L.tileH * 0.5 + 0.14 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_trend_graph_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}