// Asset: conduit_pipe_bundle | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m modular industrial conduit pipe bundle rack with stanchions, bolted flanges, shutoff valve & pressure gauge.

export const meta = {
    id: 'conduit_pipe_bundle',
    name: 'Industrial Conduit Pipe Bundle',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'pipe_routing', 'industrial_utility'],
    sceneTags: ['warehouse', 'industrial', 'conduit', 'pipe', 'modular', 'utility', 'factory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_steel', options: ['hazard_steel', 'copper_steam', 'cleanroom_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mountHeight: { type: 'number', group: 'proportion', default: 1.25, min: 0.85, max: 1.65, step: 0.2 },
        pipeCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasJunctionBox: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Hazard 3-Pipe Bundle', values: { colorway: 'hazard_steel', accentColor: '', mountHeight: 1.25, pipeCount: 3, hasJunctionBox: true, nightMode: false } },
        compact_min: { label: 'Low Dual-Pipe Run', values: { colorway: 'hazard_steel', accentColor: '', mountHeight: 0.85, pipeCount: 2, hasJunctionBox: false, nightMode: false } },
        grand_max: { label: 'Tall Copper Quad-Run', values: { colorway: 'copper_steam', accentColor: '', mountHeight: 1.65, pipeCount: 4, hasJunctionBox: true, nightMode: false } },
        night_or_state: { label: 'Night Shift Telemetry', values: { colorway: 'hazard_steel', accentColor: '#FF9E2C', mountHeight: 1.45, pipeCount: 3, hasJunctionBox: true, nightMode: true } },
        alt_silhouette: { label: 'Cleanroom 4-Line Rack', values: { colorway: 'cleanroom_white', accentColor: '#00E5FF', mountHeight: 1.05, pipeCount: 4, hasJunctionBox: false, nightMode: false } }
    },
    relatedAssets: ['warehouse_pallet_rack', 'industrial_catwalk_2m', 'factory_junction_wall', 'cargo_forklift_hero'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_steel', 'copper_steam', 'cleanroom_white'], 'hazard_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mountHeight = clamp(options.mountHeight, 0.85, 1.65, 1.25);
    const pipeCount = clampInt(options.pipeCount, 2, 4, 3);
    const hasJunctionBox = options.hasJunctionBox !== undefined ? Boolean(options.hasJunctionBox) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, mountHeight, pipeCount, hasJunctionBox, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_steel: {
            frame: '#4B535E', pipeMain: '#6E7A89', pipeSec: '#4F6D7A', pipeAux: '#C98A2E',
            hardware: '#B8C4D0', rubber: '#2B3038', valve: '#C93B4B', glow: '#FF9E2C', stencilBg: '#D8A528'
        },
        copper_steam: {
            frame: '#3F444C', pipeMain: '#B56E45', pipeSec: '#8D583B', pipeAux: '#5A7664',
            hardware: '#D4A24C', rubber: '#2E2826', valve: '#A83232', glow: '#FF9E2C', stencilBg: '#C48A3E'
        },
        cleanroom_white: {
            frame: '#D6DEE6', pipeMain: '#9DB0C2', pipeSec: '#4C7DA6', pipeAux: '#3B8C5A',
            hardware: '#C2CDD8', rubber: '#3A424D', valve: '#2F6FD6', glow: '#00E5FF', stencilBg: '#3A7CA5'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        spanW: 2.0,
        halfSpan: 1.0,
        rackH: mountHeight,
        rackD: 0.44,
        baseH: 0.088,
        stanchionX: 0.72,
        stanchionW: 0.095,
        stanchionD: 0.11,
        rMain: 0.092,
        rMid: 0.068,
        rSmall: 0.046,
        rAux: 0.038,
        flangeX: 0.948,
        pipeCount,
        hasJunctionBox
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.65, 2.48);

    const matFrame = makeMat('mat_conduit_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.72, metalness: 0.14, hdrMetalness: 0.35,
        microKind: 'panel_lines', weathering: 'subtle', aoYRange: [0, L.rackH + 0.18]
    });
    const matPipeMain = makeMat('mat_conduit_pipe_main', 'secondary_trim', {
        color: pal.pipeMain, roughness: 0.42, metalness: 0.42, hdrMetalness: 0.80,
        microKind: 'metal', weathering: 'subtle', aoYRange: [0, L.rackH + 0.18]
    });
    const matPipeSec = makeMat('mat_conduit_pipe_sec', 'secondary_trim', {
        color: pal.pipeSec, roughness: 0.46, metalness: 0.36, hdrMetalness: 0.74,
        microKind: 'metal', weathering: 'subtle', aoYRange: [0, L.rackH + 0.18]
    });
    const matPipeAux = makeMat('mat_conduit_pipe_aux', 'cloth_accent', {
        color: pal.pipeAux, roughness: 0.50, metalness: 0.24, hdrMetalness: 0.55,
        aoYRange: [0, L.rackH + 0.18]
    });
    const matHardware = makeMat('mat_conduit_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matRubber = makeMat('mat_conduit_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.03,
        microKind: 'rubber', aoYRange: [0, L.rackH + 0.18]
    });
    const matValve = makeMat('mat_conduit_valve', 'primary_surface', {
        color: pal.valve, roughness: 0.36, metalness: 0.22, hdrMetalness: 0.45
    });
    const matGlass = makeMat('mat_conduit_glass', 'glass_clear', {
        color: '#9ED8F5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matEmissive = makeMat('mat_conduit_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_conduit_stencil', (ctx, w, h) => {
        ctx.fillStyle = pal.stencilBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        for (let i = -h; i < w + h; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 20, 0);
            ctx.lineTo(i - h + 20, h);
            ctx.lineTo(i - h, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#20252C';
        ctx.fillRect(22, 22, w - 44, h - 44);
        ctx.strokeStyle = pal.stencilBg;
        ctx.lineWidth = 5;
        ctx.strokeRect(28, 28, w - 56, h - 56);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CONDUIT // 04', w * 0.5, h * 0.38, w - 84);
        ctx.fillStyle = pal.stencilBg;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('HIGH PRESSURE · 2.0M', w * 0.5, h * 0.68, w - 84);
    }, { width: 512, height: 256, roughness: 0.58, metalness: 0.08 });

    const matGaugeDecal = makeCanvasDecal('mat_conduit_gauge_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#F3EFE4';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B313A';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = (Math.PI * 0.75) + (i / 10) * (Math.PI * 1.5);
            const r0 = rad * (i % 2 === 0 ? 0.66 : 0.76);
            const r1 = rad * 0.88;
            ctx.strokeStyle = i >= 8 ? '#C93B4B' : '#262C34';
            ctx.lineWidth = i % 2 === 0 ? 7 : 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx.stroke();
        }
        ctx.fillStyle = '#262C34';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + rad * 0.48, rad * 1.1);
        const needleAng = -Math.PI * 0.22;
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(cx - Math.cos(needleAng) * rad * 0.18, cy - Math.sin(needleAng) * rad * 0.18);
        ctx.lineTo(cx + Math.cos(needleAng) * rad * 0.74, cy + Math.sin(needleAng) * rad * 0.74);
        ctx.stroke();
        ctx.fillStyle = '#1E242B';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.04,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_conduit_frame) matByName.mat_conduit_frame.color.set(p.frame);
        if (matByName.mat_conduit_pipe_main) matByName.mat_conduit_pipe_main.color.set(p.pipeMain);
        if (matByName.mat_conduit_pipe_sec) matByName.mat_conduit_pipe_sec.color.set(p.pipeSec);
        if (matByName.mat_conduit_pipe_aux) matByName.mat_conduit_pipe_aux.color.set(p.pipeAux);
        if (matByName.mat_conduit_hardware) matByName.mat_conduit_hardware.color.set(p.hardware);
        if (matByName.mat_conduit_rubber) matByName.mat_conduit_rubber.color.set(p.rubber);
        if (matByName.mat_conduit_valve) matByName.mat_conduit_valve.color.set(p.valve);
        if (matByName.mat_conduit_emissive) {
            matByName.mat_conduit_emissive.color.set(g);
            setDayEmissive(matByName.mat_conduit_emissive, g, 0.28);
            setNightEmissive(matByName.mat_conduit_emissive, g, 1.55);
        }
        if (matByName.mat_conduit_gauge_dial) {
            setDayEmissive(matByName.mat_conduit_gauge_dial, '#000000', 0.0);
            setNightEmissive(matByName.mat_conduit_gauge_dial, g, 0.55);
        }
    });

    // ---- 1. Seamless 2.000m Floor Cable-Tray Base Rail ----
    const baseRailGeo = makeRoundedBox(L.spanW, L.baseH, L.rackD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const baseRail = markNamedPart(makeMesh('conduit_base_rail', baseRailGeo, matFrame));
    baseRail.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseRail);
    baseRailGeo.dispose();

    const trayRecessGeo = makeRecessedPanel(1.84, 0.036, L.rackD - 0.10, 0.032, 0.022, 0.006, { upAxis: '+y' });
    const trayRecess = markNamedPart(makeMesh('base_cable_tray', trayRecessGeo, matRubber));
    trayRecess.position.set(0, L.baseH + 0.010, 0);
    animGroup.add(trayRecess);
    trayRecessGeo.dispose();

    const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.068, 0.018, 0.005, 1, 2.5));
    const basePlate = makeMesh('base_stencil_plate', basePlateGeo, matFrame);
    basePlate.position.set(0.0, L.baseH * 0.5, L.rackD * 0.5 + 0.006);
    animGroup.add(basePlate);
    basePlateGeo.dispose();
    mountSurfaceDecal('base_hazard_decal', basePlate, matStencilDecal, [0.31, 0.052], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // ---- 2. Twin Heavy-Duty Stanchion Uprights, Footplates, Gussets & Rear Bracing ----
    const stanchionTopY = L.rackH + 0.06;
    const stanchionH = stanchionTopY - L.baseH * 0.4;
    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stanchionW, stanchionH, L.stanchionD, 0.012, 2, smoothVal));
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.034, L.rackD + 0.04, 0.008, 1, 2.5));
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[0, 0], [0.11, 0], [0, 0.16]], 0.026, 0.005, { axis: 'z', cornerRadius: 0.006 }));
    const boltGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.022, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.stanchionX;

        const upright = markNamedPart(makeMesh(`stanchion_upright_${tag}`, stanchionGeo, matFrame));
        upright.position.set(sx, L.baseH * 0.4 + stanchionH * 0.5, -0.02);
        animGroup.add(upright);

        const foot = makeMesh(`stanchion_foot_${tag}`, footGeo, matRubber);
        foot.position.set(sx, L.baseH + 0.012, 0);
        animGroup.add(foot);

        for (const bz of [-0.16, 0.16]) {
            const bolt = makeMesh(`foot_anchor_bolt_${tag}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
            bolt.position.set(sx + sgn * 0.068, L.baseH + 0.032, bz);
            animGroup.add(bolt);
        }

        const gusset = makeMesh(`stanchion_gusset_${tag}`, gussetGeo, matFrame);
        gusset.position.set(sx - sgn * 0.042, L.baseH + 0.018, -0.02);
        if (sgn > 0) gusset.rotation.y = Math.PI;
        animGroup.add(gusset);

        const cap = makeMesh(`stanchion_cap_${tag}`, makeRoundedBox(L.stanchionW + 0.024, 0.034, L.stanchionD + 0.024, 0.008, 1, 2.5), matHardware);
        cap.position.set(sx, stanchionTopY + 0.008, -0.02);
        animGroup.add(cap);
    }
    stanchionGeo.dispose();
    footGeo.dispose();
    gussetGeo.dispose();

    const topTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stanchionX * 2 + 0.16, 0.052, 0.064, 0.010, 1, smoothVal));
    const topTie = markNamedPart(makeMesh('stanchion_top_tie', topTieGeo, matFrame));
    topTie.position.set(0, stanchionTopY - 0.028, -0.02);
    animGroup.add(topTie);
    topTieGeo.dispose();

    const midRailY = L.baseH + (L.rackH - L.baseH) * 0.46;
    const midRailGeo = makeRoundedBox(L.stanchionX * 2, 0.044, 0.048, 0.008, 1, smoothVal);
    const midRail = makeMesh('stanchion_mid_crossbar', midRailGeo, matFrame);
    midRail.position.set(0, midRailY, -0.02);
    animGroup.add(midRail);
    midRailGeo.dispose();

    makeStrutBetween('rear_brace_a', [-L.stanchionX, L.baseH + 0.08, -0.065], [L.stanchionX, stanchionTopY - 0.08, -0.065], 0.016, matHardware, { embed: 0.02, parent: animGroup });
    makeStrutBetween('rear_brace_b', [L.stanchionX, L.baseH + 0.08, -0.078], [-L.stanchionX, stanchionTopY - 0.08, -0.078], 0.016, matHardware, { embed: 0.02, parent: animGroup });

    // ---- 3. Tiered 2.000m Conduit Pipes, Bolted Flanges & Saddle Clamps ----
    const pipeSpecs = [
        { id: 'main_trunk', r: L.rMain, y: L.rackH - 0.16, z: 0.115, mat: matPipeMain },
        { id: 'return_line', r: L.rMid, y: Math.max(L.baseH + 0.19, L.rackH * 0.45), z: 0.105, mat: matPipeSec },
        { id: 'coolant_line', r: L.rSmall, y: L.rackH - 0.12, z: -0.115, mat: matPipeAux },
        { id: 'hydraulic_line', r: L.rAux, y: Math.max(L.baseH + 0.14, L.rackH * 0.34), z: -0.105, mat: matPipeMain }
    ].slice(0, L.pipeCount);

    const buildPipeGeo = (rPipe) => {
        const ribR = rPipe + 0.008;
        const pts = [
            [0, -L.halfSpan],
            [rPipe, -L.halfSpan],
            [rPipe, -0.38],
            [ribR, -0.36],
            [ribR, -0.32],
            [rPipe, -0.30],
            [rPipe, 0.30],
            [ribR, 0.32],
            [ribR, 0.36],
            [rPipe, 0.38],
            [rPipe, L.halfSpan],
            [0, L.halfSpan]
        ];
        return makeLatheProfile(pts, 16);
    };

    const buildFlangeGeo = (rPipe) => {
        const rOuter = rPipe + 0.032;
        const halfT = 0.018;
        return makeLatheProfile([
            [0, -halfT],
            [rOuter - 0.004, -halfT],
            [rOuter, -halfT + 0.004],
            [rOuter, halfT - 0.004],
            [rOuter - 0.004, halfT],
            [0, halfT]
        ], 16);
    };

    for (let i = 0; i < pipeSpecs.length; i++) {
        const sp = pipeSpecs[i];
        const pGeo = buildPipeGeo(sp.r);
        const pipeMesh = markNamedPart(makeMesh(`conduit_pipe_${sp.id}`, pGeo, sp.mat));
        pipeMesh.rotation.z = -Math.PI * 0.5;
        pipeMesh.position.set(0, sp.y, sp.z);
        animGroup.add(pipeMesh);
        pGeo.dispose();

        const fGeo = buildFlangeGeo(sp.r);
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const flange = makeMesh(`pipe_flange_${sp.id}_${sideTag}`, fGeo, matHardware);
            flange.rotation.z = -Math.PI * 0.5;
            flange.position.set(sgn * L.flangeX, sp.y, sp.z);
            animGroup.add(flange);

            const gasket = makeMesh(`pipe_gasket_${sp.id}_${sideTag}`, new THREE.CylinderGeometry(sp.r + 0.022, sp.r + 0.022, 0.012, 12), matRubber);
            gasket.rotation.z = -Math.PI * 0.5;
            gasket.position.set(sgn * (L.flangeX + 0.020), sp.y, sp.z);
            animGroup.add(gasket);
        }
        fGeo.dispose();

        // Stanchion saddle clamps & cantilever arms
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, sp.r * 2 + 0.028, sp.r * 2 + 0.028, 0.010, 1, 2.5));
        const armZ = sp.z > 0 ? (sp.z - 0.02) * 0.5 : (sp.z - 0.02) * 0.5;
        const armLen = Math.abs(sp.z - (-0.02)) + 0.04;
        const armGeo = makeRoundedBox(0.046, 0.046, armLen, 0.008, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * L.stanchionX;
            const clamp = makeMesh(`pipe_clamp_${sp.id}_${sideTag}`, clampGeo, matRubber);
            clamp.position.set(sx, sp.y, sp.z);
            animGroup.add(clamp);

            const arm = makeMesh(`pipe_bracket_arm_${sp.id}_${sideTag}`, armGeo, matFrame);
            arm.position.set(sx, sp.y, armZ);
            animGroup.add(arm);
        }
        clampGeo.dispose();
        armGeo.dispose();
    }

    // ---- 4. Flexible Armored Cable Loops to Base Tray ----
    const flexCableL = makeMesh('flex_conduit_loop_l', makeTaperedTube([
        [-L.stanchionX + 0.06, pipeSpecs[1].y, pipeSpecs[1].z],
        [-L.stanchionX + 0.14, pipeSpecs[1].y - 0.12, pipeSpecs[1].z + 0.04],
        [-L.stanchionX + 0.18, L.baseH + 0.08, 0.06],
        [-L.stanchionX + 0.12, L.baseH + 0.01, 0.02]
    ], 0.017, 14, 8), matRubber);
    const flexCableR = makeMesh('flex_conduit_loop_r', makeTaperedTube([
        [L.stanchionX - 0.06, pipeSpecs[1].y, pipeSpecs[1].z],
        [L.stanchionX - 0.14, pipeSpecs[1].y - 0.12, pipeSpecs[1].z + 0.04],
        [L.stanchionX - 0.18, L.baseH + 0.08, 0.06],
        [L.stanchionX - 0.12, L.baseH + 0.01, 0.02]
    ], 0.017, 14, 8), matRubber);
    animGroup.add(flexCableL, flexCableR);

    // ---- 5. Hero Asymmetric Junction Box, Pressure Gauge, Shutoff Valve & Night Beacon ----
    if (L.hasJunctionBox) {
        const mainPipe = pipeSpecs[0];
        const jx = -0.26;
        const jy = midRailY + 0.02;
        const jz = 0.095;

        const jBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.32, 0.28, 0.16, 0.026, 0.028, 0.010, { upAxis: '+z' }));
        const jBox = markNamedPart(makeMesh('junction_control_box', jBoxGeo, matFrame));
        jBox.position.set(jx, jy, jz);
        animGroup.add(jBox);
        jBoxGeo.dispose();

        const jDoorGeo = makeRoundedBox(0.25, 0.21, 0.024, 0.008, 1, 2.5);
        const jDoor = makeMesh('junction_box_plate', jDoorGeo, matPipeSec);
        jDoor.position.set(jx, jy, jz + 0.072);
        animGroup.add(jDoor);
        jDoorGeo.dispose();

        mountSurfaceDecal('junction_box_decal', jDoor, matStencilDecal, [0.21, 0.11], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        for (const [bx, by] of [[-0.12, 0.095], [0.12, 0.095], [-0.12, -0.095], [0.12, -0.095]]) {
            const jBolt = makeMesh(`jbox_bolt_${bx > 0 ? 'l' : 'r'}_${by > 0 ? 't' : 'b'}`, boltGeo, matHardware);
            jBolt.rotation.x = Math.PI * 0.5;
            jBolt.position.set(jx + bx, jy + by, jz + 0.084);
            animGroup.add(jBolt);
        }

        // Mounting bridge into stanchion crossbar & conduit feed tube
        makeStrutBetween('jbox_mount_strut', [jx, jy, jz - 0.05], [jx, midRailY, -0.02], 0.022, matHardware, { embed: 0.02, parent: animGroup });
        makeStrutBetween('jbox_conduit_feed', [jx + 0.08, jy + 0.12, jz + 0.01], [jx + 0.08, mainPipe.y - mainPipe.r + 0.02, mainPipe.z], 0.018, matHardware, { embed: 0.02, parent: animGroup });

        // Localized Night Status Beacon Strip (<= 10% accent)
        const beaconBase = makeMesh('status_beacon_base', makeRoundedBox(0.14, 0.032, 0.068, 0.008, 1, 2.5), matRubber);
        beaconBase.position.set(jx - 0.05, jy + 0.152, jz + 0.01);
        animGroup.add(beaconBase);

        const beaconLens = markNamedPart(makeMesh('status_beacon_lens', makeRoundedBox(0.11, 0.038, 0.044, 0.012, 2, 2.4), matEmissive, false));
        beaconLens.position.set(jx - 0.05, jy + 0.180, jz + 0.01);
        animGroup.add(beaconLens);

        // Circular Pressure Gauge mounted above Main Trunk
        const gx = 0.04;
        const gy = mainPipe.y + mainPipe.r + 0.115;
        const gz = mainPipe.z;
        const rGauge = 0.072;
        makeStrutBetween('pressure_gauge_stem', [gx, mainPipe.y + mainPipe.r - 0.02, gz], [gx, gy - rGauge + 0.01, gz], 0.016, matHardware, { embed: 0.015, parent: animGroup });

        const gaugeGeo = makeLatheProfile([
            [0, -0.028],
            [rGauge - 0.006, -0.028],
            [rGauge, -0.022],
            [rGauge, 0.022],
            [rGauge - 0.008, 0.028],
            [0, 0.028]
        ], 20);
        const gaugeBody = markNamedPart(makeMesh('pressure_gauge_body', gaugeGeo, matHardware));
        gaugeBody.rotation.x = Math.PI * 0.5;
        gaugeBody.position.set(gx, gy, gz);
        animGroup.add(gaugeBody);
        gaugeGeo.dispose();

        const dialDiam = rGauge * 2 * 0.78;
        mountSurfaceDecal('pressure_gauge_dial', gaugeBody, matGaugeDecal, [dialDiam, dialDiam], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const lensGeo = new THREE.CylinderGeometry(rGauge * 0.80, rGauge * 0.80, 0.006, 18);
        const gaugeLens = makeMesh('pressure_gauge_glass', lensGeo, matGlass, false);
        gaugeLens.rotation.x = Math.PI * 0.5;
        gaugeLens.position.set(gx, gy, gz + 0.036);
        animGroup.add(gaugeLens);
        lensGeo.dispose();

        // Shutoff Valve Bonnet & Zeroed Rotary Handwheel Pivot
        const vx = 0.36;
        const vy = mainPipe.y;
        const vz = mainPipe.z;
        const bonnetGeo = makeLatheProfile([
            [0, 0], [0.058, 0], [0.052, 0.04], [0.036, 0.07], [0.030, 0.12], [0, 0.12]
        ], 12);
        const valveBonnet = markNamedPart(makeMesh('shutoff_valve_bonnet', bonnetGeo, matHardware));
        valveBonnet.rotation.x = Math.PI * 0.5;
        valveBonnet.position.set(vx, vy, vz + mainPipe.r - 0.018);
        animGroup.add(valveBonnet);
        bonnetGeo.dispose();

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [vx, vy, vz + mainPipe.r + 0.105], {
            role: 'valve_handwheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] }
        }));
        const valveOff = makeOffsetGroup(valvePivot, 'valve_wheel_offset', { rot: [0, 0, 0.35] });
        const rWheel = 0.088;
        const rimGeo = new THREE.TorusGeometry(rWheel, 0.014, 8, 20);
        const valveRim = markNamedPart(makeMesh('valve_wheel_rim', rimGeo, matValve));
        valveOff.add(valveRim);
        rimGeo.dispose();

        const spokeGeo = new THREE.CylinderGeometry(0.009, 0.009, rWheel * 1.9, 8);
        for (const ang of [0, Math.PI * 0.5]) {
            const spoke = makeMesh(`valve_spoke_${ang === 0 ? 'v' : 'h'}`, spokeGeo, matValve);
            spoke.rotation.z = ang;
            valveOff.add(spoke);
        }
        spokeGeo.dispose();

        const hubNut = makeMesh('valve_hub_nut', boltGeo, matHardware);
        hubNut.rotation.x = Math.PI * 0.5;
        hubNut.position.set(0, 0, 0.008);
        valveOff.add(hubNut);
    }

    boltGeo.dispose();

    // ---- 6. Mandatory 2.000m Modular Snap Sockets & Analytical Collider ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('top_stack', animGroup, [0, stanchionTopY + 0.025, -0.02], [0, 0, 0], { accepts: ['prop_small', 'pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_conduit_bundle_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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