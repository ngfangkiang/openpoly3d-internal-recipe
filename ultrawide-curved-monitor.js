// Asset: ultrawide_curved_monitor | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Ergonomic 34"-49" curved ultrawide workstation monitor with telescopic height slide, VESA tilt/swivel yoke, rear infinity-core RGB ring, and optional monitor lightbar + webcam.

export const meta = {
    id: 'ultrawide_curved_monitor',
    name: 'Ultrawide Curved Monitor',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_display', 'height_adjustable', 'tilt_swivel', 'ambient_lighting'],
    sceneTags: ['monitor', 'ultrawide', 'curved', 'office', 'tech', 'workstation', 'creator_studio', 'minimal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'space_silver', options: ['space_silver', 'obsidian_pro', 'arctic_studio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        screenWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.88, max: 1.32, step: 0.08 },
        hasLightbar: { type: 'boolean', group: 'structure', default: true },
        heightAdjust: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Space Silver 44" Pro', values: { colorway: 'space_silver', accentColor: '', screenWidth: 1.12, hasLightbar: true, heightAdjust: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 34" Studio', values: { colorway: 'arctic_studio', accentColor: '', screenWidth: 0.88, hasLightbar: false, heightAdjust: 0.10, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Super-Ultrawide 49"', values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', screenWidth: 1.32, hasLightbar: true, heightAdjust: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Coding', values: { colorway: 'obsidian_pro', accentColor: '#FF9E2C', screenWidth: 1.18, hasLightbar: true, heightAdjust: 0.50, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Minimal Desk', values: { colorway: 'space_silver', accentColor: '#2F6FD6', screenWidth: 1.04, hasLightbar: false, heightAdjust: 0.65, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['ergonomic_mesh_chair', 'mechanical_keyboard_pro', 'studio_desk_organizer', 'minimal_desk_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCurvedPatch, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['space_silver', 'obsidian_pro', 'arctic_studio'], 'space_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const screenWidth = clamp(options.screenWidth, 0.88, 1.32, 1.12);
    const hasLightbar = options.hasLightbar !== undefined ? Boolean(options.hasLightbar) : true;
    const heightAdjust = clamp(options.heightAdjust, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, screenWidth, hasLightbar, heightAdjust, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smoothVal = roleProfile.smoothness || 2.55;

    const PALETTES = {
        space_silver: { chassis: '#CFD6DF', bezel: '#262B33', metal: '#B8C4D0', rubber: '#2D323A', glow: '#00E5FF', lightbar: '#FFF2DC', uiAccent: '#38BDF8' },
        obsidian_pro: { chassis: '#343B46', bezel: '#1D2128', metal: '#555E6B', rubber: '#22262D', glow: '#FF3B6B', lightbar: '#FFE8C8', uiAccent: '#F43F5E' },
        arctic_studio: { chassis: '#EEF2F7', bezel: '#353C47', metal: '#C7D1DC', rubber: '#454D59', glow: '#2F6FD6', lightbar: '#FFF7EA', uiAccent: '#3B82F6' }
    };
    const pal = PALETTES[colorway] || PALETTES.space_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const panelW = screenWidth * S;
    const panelH = clamp(screenWidth * 0.365, 0.34, 0.44, 0.39) * S;
    const curveDepth = clamp(screenWidth * 0.115, 0.08, 0.16, 0.125) * S;

    const L = strictLayout({
        S,
        panelW,
        panelH,
        screenW: panelW - 0.026 * S,
        screenH: panelH - 0.036 * S,
        chinH: 0.022 * S,
        shellThick: 0.024 * S,
        curveDepth,
        baseW: Math.max(0.46 * S, panelW * 0.44),
        baseD: 0.27 * S,
        baseH: 0.018 * S,
        baseTopY: 0.022 * S,
        colW: 0.072 * S,
        colD: 0.044 * S,
        colH: 0.46 * S,
        colZ: -0.095 * S,
        carriageBaseY: 0.245 * S,
        liftStroke: 0.115 * S,
        vesaZOffset: 0.068 * S,
        rVesaHub: 0.068 * S,
        rGlowRing: 0.074 * S,
        rBar: 0.013 * S,
        barLen: Math.min(panelW * 0.46, 0.46 * S),
        rLens: 0.011 * S,
        rPuck: 0.026 * S
    });

    const matChassis = makeMat('mat_mon_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.82
    });
    const matBezel = makeMat('mat_mon_bezel', 'secondary_trim', {
        color: pal.bezel, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_mon_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_mon_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_mon_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_mon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matLightbarLed = makeMat('mat_mon_lightbar', 'emissive_core', {
        color: pal.lightbar, roughness: 0.16, metalness: 0.02,
        emissive: pal.lightbar, emissiveIntensity: nightMode ? 1.85 : 0.18,
        dayEmissive: pal.lightbar, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.lightbar, nightEmissiveIntensity: 1.85
    });

    const matScreenUI = makeCanvasDecal('mat_mon_screen_ui', (ctx, w, h) => {
        const bgGrad = ctx.createLinearGradient(0, 0, w, h);
        bgGrad.addColorStop(0, '#0B1220');
        bgGrad.addColorStop(0.5, '#111C33');
        bgGrad.addColorStop(1, '#0D1729');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        // Top OS menu bar
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.fillRect(0, 0, w, 18);
        ctx.fillStyle = '#E2E8F0';
        ctx.font = 'bold 9px sans-serif';
        ctx.fillText('STUDIO OS  |  ULTRAWIDE PRO', 14, 12, 180);
        ctx.fillStyle = pal.uiAccent;
        ctx.fillText('144Hz HDR  •  09:42', w - 108, 12, 96);

        // Left pane: Code / Node editor
        ctx.fillStyle = 'rgba(15,23,42,0.88)';
        ctx.fillRect(14, 28, 138, h - 60);
        ctx.strokeStyle = 'rgba(148,163,184,0.28)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(14, 28, 138, h - 60);
        const codeColors = ['#38BDF8', '#A78BFA', '#34D399', '#FBBF24', '#94A3B8'];
        for (let i = 0; i < 11; i++) {
            const indent = (i % 3) * 10;
            ctx.fillStyle = codeColors[i % codeColors.length];
            ctx.fillRect(24 + indent, 42 + i * 13, 38 + ((i * 23) % 58), 5);
        }

        // Center pane: 3D CAD Viewport
        ctx.fillStyle = 'rgba(10,18,34,0.92)';
        ctx.fillRect(162, 28, 188, h - 60);
        ctx.strokeStyle = pal.uiAccent;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(162, 28, 188, h - 60);
        ctx.strokeStyle = 'rgba(56,189,248,0.18)';
        ctx.lineWidth = 1;
        for (let gx = 178; gx < 344; gx += 18) {
            ctx.beginPath(); ctx.moveTo(gx, 36); ctx.lineTo(gx, h - 38); ctx.stroke();
        }
        for (let gy = 44; gy < h - 36; gy += 18) {
            ctx.beginPath(); ctx.moveTo(170, gy); ctx.lineTo(342, gy); ctx.stroke();
        }
        // Stylized wireframe globe in center
        ctx.strokeStyle = pal.uiAccent;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(256, 118, 42, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(256, 118, 42, 16, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(256, 118, 18, 42, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#E2E8F0';
        ctx.font = 'bold 10px sans-serif';
        ctx.fillText('PERSPECTIVE  [PBR]', 172, 44, 160);

        // Right pane: Timeline & Telemetry
        ctx.fillStyle = 'rgba(15,23,42,0.88)';
        ctx.fillRect(360, 28, 138, h - 60);
        ctx.strokeStyle = 'rgba(148,163,184,0.28)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(360, 28, 138, h - 60);
        ctx.fillStyle = '#CBD5E1';
        ctx.font = 'bold 9px sans-serif';
        ctx.fillText('RENDER TELEMETRY', 370, 44, 118);
        for (let b = 0; b < 8; b++) {
            const bh = 18 + ((b * 19 + 11) % 52);
            ctx.fillStyle = b % 2 === 0 ? pal.uiAccent : '#34D399';
            ctx.fillRect(372 + b * 14, 132 - bh, 9, bh);
        }
        ctx.fillStyle = 'rgba(56,189,248,0.25)';
        ctx.fillRect(370, 146, 118, 12);
        ctx.fillStyle = '#F59E0B';
        ctx.fillRect(370, 164, 84, 12);
        ctx.fillStyle = '#A78BFA';
        ctx.fillRect(390, 182, 92, 12);

        // Bottom app dock
        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        ctx.fillRect(176, h - 24, 160, 18);
        const dockColors = ['#38BDF8', '#34D399', '#F59E0B', '#F43F5E', '#A78BFA', '#E2E8F0'];
        for (let d = 0; d < 6; d++) {
            ctx.fillStyle = dockColors[d];
            ctx.fillRect(190 + d * 24, h - 20, 12, 10);
        }
    }, {
        width: 512, height: 256, roughness: 0.14, metalness: 0.06, transparent: false,
        dayEmissive: '#DDEEFF', dayEmissiveIntensity: 0.34,
        nightEmissive: '#EEF6FF', nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.space_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mon_chassis) matByName.mat_mon_chassis.color.set(p.chassis);
        if (matByName.mat_mon_bezel) matByName.mat_mon_bezel.color.set(p.bezel);
        if (matByName.mat_mon_metal) matByName.mat_mon_metal.color.set(p.metal);
        if (matByName.mat_mon_rubber) matByName.mat_mon_rubber.color.set(p.rubber);
        if (matByName.mat_mon_glow) {
            matByName.mat_mon_glow.color.set(g);
            setDayEmissive(matByName.mat_mon_glow, g, 0.28);
            setNightEmissive(matByName.mat_mon_glow, g, 1.65);
        }
        if (matByName.mat_mon_lightbar) {
            matByName.mat_mon_lightbar.color.set(p.lightbar);
            setDayEmissive(matByName.mat_mon_lightbar, p.lightbar, 0.18);
            setNightEmissive(matByName.mat_mon_lightbar, p.lightbar, 1.85);
        }
        if (matByName.mat_mon_screen_ui) {
            setDayEmissive(matByName.mat_mon_screen_ui, '#DDEEFF', 0.34);
            setNightEmissive(matByName.mat_mon_screen_ui, '#EEF6FF', 0.85);
        }
    });

    // ---- 1. Sculpted Aluminum Base & Integrated Dock ----
    const baseGroup = makeGroup('monitor_base_assembly');
    animGroup.add(baseGroup);

    const basePts = [
        [-L.baseW * 0.5, L.baseD * 0.44],
        [-L.baseW * 0.40, L.baseD * 0.50],
        [L.baseW * 0.40, L.baseD * 0.50],
        [L.baseW * 0.5, L.baseD * 0.44],
        [L.baseW * 0.24, -L.baseD * 0.50],
        [-L.baseW * 0.24, -L.baseD * 0.50]
    ];
    const basePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(basePts, L.baseH, 0.004 * S, { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2 }));
    const basePlate = markNamedPart(makeMesh('monitor_base_plate', basePlateGeo, matMetal));
    basePlate.position.set(0, 0.004 * S + L.baseH * 0.5, 0);
    baseGroup.add(basePlate);

    // 4 matte rubber feet under the base corners
    const footCoords = [
        [-L.baseW * 0.36, L.baseD * 0.34], [L.baseW * 0.36, L.baseD * 0.34],
        [-L.baseW * 0.16, -L.baseD * 0.36], [L.baseW * 0.16, -L.baseD * 0.36]
    ];
    for (let i = 0; i < footCoords.length; i++) {
        const [fx, fz] = footCoords[i];
        const foot = makeMesh(`monitor_base_foot_${i + 1}`, makeRoundedBox(0.052 * S, 0.008 * S, 0.036 * S, 0.003 * S, 1, 2.5), matRubber);
        foot.position.set(fx, 0.004 * S, fz);
        baseGroup.add(foot);
    }

    // Front recessed wireless charging / dock tray on base
    const dockPad = markNamedPart(makeMesh('monitor_base_dock_pad', makeRoundedBox(L.baseW * 0.36, 0.007 * S, L.baseD * 0.42, 0.003 * S, 2, 2.5), matRubber));
    dockPad.position.set(-L.baseW * 0.06, L.baseTopY + 0.002 * S, 0.035 * S);
    const dockRing = makeMesh('monitor_dock_ring', new THREE.TorusGeometry(0.028 * S, 0.0022 * S, 8, 20), matMetal);
    dockRing.rotation.x = Math.PI * 0.5;
    dockRing.position.set(-L.baseW * 0.06, L.baseTopY + 0.006 * S, 0.035 * S);
    baseGroup.add(dockPad, dockRing);

    // Asymmetric wireless rotary dial puck resting on right side of base
    const puckX = L.baseW * 0.28, puckZ = 0.035 * S;
    const puckGeo = makeLatheProfile([[0, 0], [L.rPuck, 0], [L.rPuck, 0.012 * S], [L.rPuck * 0.92, 0.022 * S], [0, 0.022 * S]], 16);
    const puckBody = markNamedPart(makeMesh('monitor_control_puck', puckGeo, matBezel));
    puckBody.position.set(puckX, L.baseTopY - 0.002 * S, puckZ);
    const puckTop = makeMesh('monitor_control_puck_cap', makeLatheProfile([[0, 0], [L.rPuck * 0.78, 0], [L.rPuck * 0.78, 0.004 * S], [0, 0.004 * S]], 16), matMetal);
    puckTop.position.set(puckX, L.baseTopY + 0.019 * S, puckZ);
    baseGroup.add(puckBody, puckTop);
    puckGeo.dispose();

    // ---- 2. Rear Telescopic Column & Cable Management ----
    const colBaseCollar = makeMesh('monitor_col_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.colW * 1.38, 0.028 * S, L.colD * 1.48, 0.008 * S, 2, smoothVal)), matBezel);
    colBaseCollar.position.set(0, L.baseTopY + 0.010 * S, L.colZ);
    animGroup.add(colBaseCollar);

    const colMain = markNamedPart(makeMesh('monitor_stand_column', bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colD, 0.014 * S, 2, smoothVal, 0.90)), matMetal));
    colMain.position.set(0, L.baseTopY + L.colH * 0.5 - 0.004 * S, L.colZ);
    animGroup.add(colMain);

    // Recessed rear cable routing channel & rubber grommet clip
    const rearChannel = markNamedPart(makeMesh('monitor_rear_cable_channel', makeRecessedPanel(L.colW * 0.62, L.colH * 0.76, 0.016 * S, 0.009 * S, 0.010 * S, 0.003 * S), matBezel));
    rearChannel.rotation.y = Math.PI;
    rearChannel.position.set(0, L.baseTopY + L.colH * 0.44, L.colZ - L.colD * 0.48);
    const cableClip = makeMesh('monitor_cable_clip', makeRoundedBox(L.colW * 0.84, 0.030 * S, 0.026 * S, 0.007 * S, 2, 2.5), matRubber);
    cableClip.position.set(0, L.baseTopY + 0.085 * S, L.colZ - L.colD * 0.44);
    const colCap = makeMesh('monitor_col_top_cap', makeRoundedBox(L.colW * 0.92, 0.014 * S, L.colD * 0.92, 0.006 * S, 2, 2.5), matBezel);
    colCap.position.set(0, L.baseTopY + L.colH - 0.002 * S, L.colZ);
    animGroup.add(rearChannel, cableClip, colCap);

    // ---- 3. Articulated Height Slide (`stand_height_pivot`) ----
    const heightPivot = markNamedPart(mountPivotAtLocal('stand_height_pivot', animGroup, [0, L.carriageBaseY, L.colZ], {
        role: 'height_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.liftStroke] }, defaultOpenRatio: heightAdjust
    }));
    const heightOff = makeOffsetGroup(heightPivot, 'stand_height_offset', { pos: [0, heightAdjust * L.liftStroke, 0] });

    const carriageSleeve = markNamedPart(makeMesh('monitor_height_carriage', bakeConvexEdgeHighlight(makeRoundedBox(L.colW * 1.18, 0.095 * S, L.colD * 1.24, 0.012 * S, 2, smoothVal)), matBezel));
    carriageSleeve.position.set(0, 0, 0.004 * S);
    const yokeArm = makeMesh('monitor_vesa_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, L.vesaZOffset + 0.02 * S, 0.012 * S, 2, smoothVal)), matMetal);
    yokeArm.position.set(0, 0, L.vesaZOffset * 0.5);
    const releaseLatch = makeMesh('monitor_release_latch', makeRoundedBox(0.032 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5), matRubber);
    releaseLatch.position.set(0, -0.028 * S, -L.colD * 0.62);
    heightOff.add(carriageSleeve, yokeArm, releaseLatch);

    // ---- 4. Articulated Tilt/Swivel Head (`screen_tilt_pivot`) ----
    const tiltPivot = markNamedPart(mountPivotAtLocal('screen_tilt_pivot', heightOff, [0, 0, L.vesaZOffset], {
        role: 'screen_tilt', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-15, 20], y: [-25, 25] }
    }));
    const screenOff = makeOffsetGroup(tiltPivot, 'screen_tilt_offset', { rot: [-0.04, 0, 0] });

    // Rear VESA circular hub & Infinity-Core ambient RGB ring
    const vesaHubGeo = makeLatheProfile([[0, 0], [L.rVesaHub, 0], [L.rVesaHub * 0.92, 0.028 * S], [0, 0.028 * S]], 20);
    const vesaHub = markNamedPart(makeMesh('monitor_vesa_hub', vesaHubGeo, matBezel));
    vesaHub.rotation.x = -Math.PI * 0.5;
    vesaHub.position.set(0, 0, 0.016 * S);
    const glowRing = markNamedPart(makeMesh('monitor_rear_rgb_ring', new THREE.TorusGeometry(L.rGlowRing, 0.0065 * S, 10, 28), matGlow, false));
    glowRing.position.set(0, 0, 0.014 * S);
    const glowBezel = makeMesh('monitor_rear_ring_trim', new THREE.TorusGeometry(L.rGlowRing + 0.009 * S, 0.005 * S, 8, 28), matMetal);
    glowBezel.position.set(0, 0, 0.016 * S);
    screenOff.add(vesaHub, glowRing, glowBezel);
    vesaHubGeo.dispose();

    // Sculpted rear electronics spine hump (provides sculptural depth in back_34 & top_down)
    const rearSpine = makeMesh('monitor_rear_spine', bakeConvexEdgeHighlight(makeRoundedBox(L.panelW * 0.42, L.panelH * 0.56, 0.036 * S, 0.014 * S, 2, smoothVal, 0.86)), matChassis);
    rearSpine.position.set(0, -0.006 * S, 0.036 * S);
    screenOff.add(rearSpine);

    // Curved unibody monitor panel shell (negative curvX bends edges toward +Z viewer)
    const panelZ = 0.056 * S;
    const panelBodyGeo = makeCurvedPatch(L.panelW, L.panelH, L.shellThick, -L.curveDepth, 0, { segX: 22, segY: 4 });
    const panelBody = markNamedPart(makeMesh('monitor_curved_body', panelBodyGeo, matChassis));
    panelBody.position.set(0, 0, panelZ);
    screenOff.add(panelBody);

    // Curved dark front bezel frame + bottom chin bar
    const bezelFrameGeo = makeCurvedPatch(L.panelW - 0.006 * S, L.panelH - 0.006 * S, 0.008 * S, -L.curveDepth, 0, { segX: 22, segY: 4 });
    const bezelFrame = markNamedPart(makeMesh('monitor_front_bezel', bezelFrameGeo, matBezel));
    bezelFrame.position.set(0, 0, panelZ + L.shellThick * 0.5 + 0.002 * S);
    screenOff.add(bezelFrame);

    const chinGeo = makeCurvedPatch(L.panelW - 0.004 * S, L.chinH, 0.010 * S, -L.curveDepth, 0, { segX: 22, segY: 2 });
    const chinBar = makeMesh('monitor_bottom_chin', chinGeo, matMetal);
    chinBar.position.set(0, -L.panelH * 0.5 + L.chinH * 0.5, panelZ + L.shellThick * 0.5 + 0.005 * S);
    screenOff.add(chinBar);

    // Conformed 512x256 curved ultrawide UI screen decal
    mountSurfaceDecal('monitor_screen_decal', bezelFrame, matScreenUI, [L.screenW, L.screenH], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.006 * S],
        conformToSurface: true, conformSegX: 22, conformSegY: 2, parent: screenOff
    });

    // Subtle front power status LED & underside OSD 5-way joystick
    const powerLed = makeMesh('monitor_power_led', new THREE.SphereGeometry(0.0038 * S, 8, 6), matGlow, false);
    powerLed.position.set(0, -L.panelH * 0.5 + L.chinH * 0.5, panelZ + L.shellThick * 0.5 + 0.011 * S);
    const osdNub = makeMesh('monitor_osd_joystick', makeRoundedBox(0.012 * S, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.5), matRubber);
    osdNub.position.set(0, -L.panelH * 0.5 - 0.003 * S, panelZ + 0.004 * S);
    screenOff.add(powerLed, osdNub);

    // Rear I/O port bay + left/right cooling vent arrays (for rich back_34 & top_down inspection)
    const ioBay = markNamedPart(makeMesh('monitor_rear_io_bay', makeRecessedPanel(0.16 * S, 0.042 * S, 0.018 * S, 0.008 * S, 0.012 * S, 0.003 * S), matBezel));
    ioBay.rotation.y = Math.PI;
    ioBay.position.set(0, -L.panelH * 0.24, 0.020 * S);
    screenOff.add(ioBay);

    for (let p = 0; p < 4; p++) {
        const port = makeMesh(`monitor_io_port_${p + 1}`, makeRoundedBox(0.018 * S, 0.009 * S, 0.008 * S, 0.002 * S, 1, 2.4), matMetal);
        port.position.set((-0.048 + p * 0.032) * S, -L.panelH * 0.24, 0.016 * S);
        screenOff.add(port);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vx = sgn * L.panelW * 0.28;
        const vz = panelZ - L.shellThick * 0.45 + L.curveDepth * 0.30;
        const ventPanel = makeMesh(`monitor_rear_vent_${tag}`, makeRecessedPanel(0.12 * S, 0.068 * S, 0.016 * S, 0.009 * S, 0.010 * S, 0.003 * S), matBezel);
        ventPanel.rotation.y = Math.PI - sgn * 0.22;
        ventPanel.position.set(vx, 0.04 * S, vz);
        screenOff.add(ventPanel);
    }

    // ---- 5. Optional Top Monitor Lightbar & 4K Webcam (`hasLightbar`) ----
    if (hasLightbar) {
        const topY = L.panelH * 0.5;
        const clampBody = markNamedPart(makeMesh('monitor_lightbar_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.038 * S, 0.068 * S, 0.009 * S, 2, smoothVal)), matBezel));
        clampBody.position.set(0, topY + 0.008 * S, panelZ - 0.012 * S);
        const counterWeight = makeMesh('monitor_lightbar_weight', makeRoundedBox(0.072 * S, 0.044 * S, 0.032 * S, 0.010 * S, 2, 2.5), matMetal);
        counterWeight.position.set(0, topY - 0.008 * S, panelZ - 0.042 * S);

        const barGeo = makeLatheProfile([[0, -L.barLen * 0.5], [L.rBar, -L.barLen * 0.5], [L.rBar, L.barLen * 0.5], [0, L.barLen * 0.5]], 14);
        const lightBar = markNamedPart(makeMesh('monitor_lightbar_tube', barGeo, matMetal));
        lightBar.rotation.z = Math.PI * 0.5;
        lightBar.position.set(0, topY + 0.022 * S, panelZ + 0.030 * S);
        barGeo.dispose();

        const diffuser = makeMesh('monitor_lightbar_diffuser', makeRoundedBox(L.barLen * 0.88, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.5), matLightbarLed, false);
        diffuser.position.set(0, topY + 0.011 * S, panelZ + 0.031 * S);

        // Center 4K Webcam pod above lightbar clamp
        const camPod = markNamedPart(makeMesh('monitor_webcam_pod', makeRoundedBox(0.064 * S, 0.028 * S, 0.030 * S, 0.008 * S, 2, smoothVal), matBezel));
        camPod.position.set(0, topY + 0.038 * S, panelZ + 0.004 * S);
        const camRing = makeMesh('monitor_webcam_ring', new THREE.TorusGeometry(L.rLens, 0.0024 * S, 8, 16), matMetal);
        camRing.position.set(0, topY + 0.038 * S, panelZ + 0.020 * S);
        const camLens = makeMesh('monitor_webcam_lens', new THREE.SphereGeometry(L.rLens * 0.82, 10, 8), matGlass, false);
        camLens.scale.set(1, 1, 0.45);
        camLens.position.set(0, topY + 0.038 * S, panelZ + 0.019 * S);

        makeStrutBetween('monitor_lightbar_bridge_l', [-0.032 * S, topY + 0.018 * S, panelZ - 0.004 * S], [-0.032 * S, topY + 0.022 * S, panelZ + 0.026 * S], 0.005 * S, matMetal, { parent: screenOff, embed: 0.006 * S });
        makeStrutBetween('monitor_lightbar_bridge_r', [0.032 * S, topY + 0.018 * S, panelZ - 0.004 * S], [0.032 * S, topY + 0.022 * S, panelZ + 0.026 * S], 0.005 * S, matMetal, { parent: screenOff, embed: 0.006 * S });

        screenOff.add(clampBody, counterWeight, lightBar, diffuser, camPod, camRing, camLens);
    }

    // ---- 6. Standard Sockets & Colliders ----
    const topSocketY = L.panelH * 0.5 + (hasLightbar ? 0.052 * S : 0.004 * S);
    addSocket('top_stack', screenOff, [0, topSocketY, panelZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [-L.baseW * 0.06, L.baseTopY + 0.006 * S, 0.035 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('monitor_slot', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'prop_small' });

    addAutoCollider(baseGroup, { name: 'col_monitor_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(screenOff, { name: 'col_monitor_screen', type: 'box', parentNode: screenOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}