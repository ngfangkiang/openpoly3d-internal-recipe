// Asset: holographic_menu | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (#9) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'holographic_menu',
    name: 'Holographic Menu',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'holographic_ui', 'orbital_icon'],
    sceneTags: ['ui', 'hologram', 'menu', 'interface', 'showcase', 'saas', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyber_cyan', options: ['cyber_cyan', 'amber_console', 'violet_matrix'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.24, step: 0.04 },
        menuRows: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasSideWidgets: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cyber Cyan Holo Menu', values: { colorway: 'cyber_cyan', accentColor: '', extrudeDepth: 0.16, menuRows: 4, hasSideWidgets: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Minimal Menu', values: { colorway: 'cyber_cyan', accentColor: '', extrudeDepth: 0.12, menuRows: 3, hasSideWidgets: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Amber Command Deck', values: { colorway: 'amber_console', accentColor: '', extrudeDepth: 0.24, menuRows: 5, hasSideWidgets: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Violet Matrix', values: { colorway: 'violet_matrix', accentColor: '#FF3B6B', extrudeDepth: 0.20, menuRows: 4, hasSideWidgets: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Vertical Console', values: { colorway: 'amber_console', accentColor: '#FF9E2C', extrudeDepth: 0.20, menuRows: 5, hasSideWidgets: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['holo_data_globe', 'floating_kpi_card', 'neon_toggle_switch', 'cyber_notification_bell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyber_cyan', 'amber_console', 'violet_matrix'], 'cyber_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.12, 0.24, 0.16);
    const menuRows = clampInt(options.menuRows, 3, 5, 4);
    const hasSideWidgets = options.hasSideWidgets !== undefined ? Boolean(options.hasSideWidgets) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, menuRows, hasSideWidgets, nightMode, scale: S });

    const PALETTES = {
        cyber_cyan: { frame: '#DCE6F2', metal: '#3B4D66', plinth: '#1E242E', glass: '#7CE8FF', glow: '#00E5FF', trim: '#2F6FD6' },
        amber_console: { frame: '#EFE6D8', metal: '#C89844', plinth: '#26211D', glass: '#FFD599', glow: '#FF9E2C', trim: '#8F5B28' },
        violet_matrix: { frame: '#E4DEF4', metal: '#4C4370', plinth: '#1D1B2A', glass: '#C7A6FF', glow: '#B84DFF', trim: '#7A3CE0' }
    };
    const pal = PALETTES[colorway] || PALETTES.cyber_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        menuRows,
        plinthW: 0.78 * S,
        plinthH: 0.13 * S,
        plinthD: 0.54 * S,
        deckW: 0.64 * S,
        deckH: 0.055 * S,
        deckD: 0.42 * S,
        deckTopY: (0.13 + 0.055) * S,
        menuW: 0.76 * S,
        menuH: (0.58 + (menuRows - 3) * 0.075) * S,
        frameD: extrudeDepth * S,
        menuBaseY: 0.34 * S,
        menuCenterY: (0.34 + (0.58 + (menuRows - 3) * 0.075) * 0.5) * S,
        rLens: 0.11 * S,
        rCore: 0.052 * S,
        rRing: 0.54 * S,
        rPip: 0.016 * S,
        sideW: 0.25 * S,
        sideH: 0.38 * S,
        sideD: 0.048 * S
    });

    const matPlinth = makeMat('mat_holo_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.85, metalness: 0.04, microKind: 'rubber'
    });
    const matFrame = makeMat('mat_holo_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.34, metalness: 0.12, hdrClearcoat: 0.55
    });
    const matMetal = makeMat('mat_holo_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_holo_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.22
    });
    const matGlass = makeMat('mat_holo_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_holo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyber_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_holo_plinth) matByName.mat_holo_plinth.color.set(p.plinth);
        if (matByName.mat_holo_frame) matByName.mat_holo_frame.color.set(p.frame);
        if (matByName.mat_holo_metal) matByName.mat_holo_metal.color.set(p.metal);
        if (matByName.mat_holo_trim) matByName.mat_holo_trim.color.set(p.trim);
        if (matByName.mat_holo_glass) matByName.mat_holo_glass.color.set(p.glass);
        if (matByName.mat_holo_glow) {
            matByName.mat_holo_glow.color.set(g);
            setDayEmissive(matByName.mat_holo_glow, g, 0.40);
            setNightEmissive(matByName.mat_holo_glow, g, 1.55);
        }
    });

    // 1. Weighted Holo-Projector Plinth & Emitter Deck
    const plinth = markNamedPart(makeMesh('holo_projector_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`holo_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const emitterDeck = markNamedPart(makeMesh('holo_emitter_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.020 * S, 3, roleProfile.smoothness), matMetal));
    emitterDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.008 * S, 0);
    animGroup.add(emitterDeck);

    const emitterWell = makeMesh('holo_emitter_well', makeRecessedPanel(0.32 * S, 0.036 * S, 0.26 * S, 0.028 * S, 0.020 * S, 0.006 * S, { upAxis: '+y' }), matPlinth);
    emitterWell.position.set(0, L.deckTopY + 0.004 * S, 0);
    animGroup.add(emitterWell);

    const lensGeo = makeLatheProfile([
        [0, 0],
        [L.rLens, 0],
        [L.rLens * 0.92, 0.022 * S],
        [L.rLens * 0.58, 0.036 * S],
        [0, 0.042 * S]
    ], 20);
    const emitterLens = markNamedPart(makeMesh('holo_emitter_lens', lensGeo, matGlow, false));
    emitterLens.position.set(0, L.deckTopY + 0.004 * S, 0);
    animGroup.add(emitterLens);

    const finGeo = makeRoundedBox(0.055 * S, 0.038 * S, 0.022 * S, 0.006 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const fin = makeMesh(`holo_emitter_fin_${i + 1}`, finGeo, matFrame);
        fin.position.set(Math.cos(ang) * (L.rLens + 0.032 * S), L.deckTopY + 0.012 * S, Math.sin(ang) * (L.rLens + 0.028 * S));
        fin.rotation.y = -ang;
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Front Spec Plaque (Gate 0 compliant: mountOnBounds + mountSurfaceDecal)
    const plaqueHousing = markNamedPart(makeMesh('holo_plaque_bezel', makeRoundedBox(0.32 * S, 0.082 * S, 0.040 * S, 0.010 * S, 2, 2.6), matMetal));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    const matPlaqueDecal = makeCanvasDecal('mat_holo_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('HOLO-UI // V4', 36, 72, w - 72);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(36, 98, w * 0.48, 16);
        ctx2d.fillStyle = '#7A8BA3';
        ctx2d.fillRect(36 + w * 0.52, 98, w * 0.26, 16);
    }, {
        width: 512, height: 144, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('holo_plaque_face', plaqueHousing, matPlaqueDecal, [0.27 * S, 0.060 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Rear Plinth I/O Vent & Power Conduits (Back 3/4 polish)
    const rearPlinthVent = makeMesh('holo_plinth_rear_vent', makeRecessedPanel(0.36 * S, 0.072 * S, 0.036 * S, 0.018 * S, 0.018 * S, 0.005 * S), matMetal);
    rearPlinthVent.rotation.y = Math.PI;
    rearPlinthVent.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 - 0.006 * S);
    animGroup.add(rearPlinthVent);

    for (const sx of [-1, 1]) {
        const port = makeMesh(`holo_rear_port_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.048 * S, 0.044 * S, 0.034 * S, 0.008 * S, 2, 2.4), matFrame);
        port.position.set(sx * 0.24 * S, L.plinthH * 0.52, -L.plinthD * 0.5 - 0.004 * S);
        animGroup.add(port);
    }

    // 2. Sculpted Dual Gantry Arms (widthHint [0,0,1] on XY arch)
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const armPts = [
            [sx * (L.deckW * 0.36), L.deckTopY - 0.014 * S, 0],
            [sx * (L.menuW * 0.44), L.deckTopY + 0.075 * S, 0],
            [sx * (L.menuW * 0.42), L.menuBaseY + 0.045 * S, 0]
        ];
        const armGeo = makeTaperedTube(armPts, [0.030 * S, 0.024 * S, 0.022 * S], 12, 10, {
            profile: 'strap', aspect: 0.55, widthHint: [0, 0, 1], capEnds: true
        });
        animGroup.add(makeMesh(`holo_gantry_arm_${sideTag}`, armGeo, matMetal));

        const collar = makeMesh(`holo_arm_collar_${sideTag}`, makeRoundedBox(0.072 * S, 0.034 * S, 0.078 * S, 0.009 * S, 2, 2.5), matFrame);
        collar.position.set(sx * (L.deckW * 0.36), L.deckTopY + 0.006 * S, 0);
        animGroup.add(collar);
    }

    // 3. Main Holographic Menu Frame (3-Layer Sandwich + Rear Spine)
    const menuFrame = markNamedPart(makeMesh('holo_menu_frame', makeRoundedBox(L.menuW, L.menuH, L.frameD, 0.048 * S, 3, roleProfile.smoothness), matFrame));
    menuFrame.position.set(0, L.menuCenterY, 0);
    animGroup.add(menuFrame);

    const frontCavity = makeMesh('holo_menu_front_cavity', makeRecessedPanel(L.menuW * 0.86, L.menuH * 0.84, 0.044 * S, 0.032 * S, 0.024 * S, 0.007 * S), matPlinth);
    frontCavity.position.set(0, L.menuCenterY - 0.010 * S, L.frameD * 0.5 + 0.008 * S);
    animGroup.add(frontCavity);

    const rearSpine = makeMesh('holo_menu_rear_spine', makeRecessedPanel(L.menuW * 0.66, L.menuH * 0.62, 0.040 * S, 0.028 * S, 0.022 * S, 0.006 * S), matMetal);
    rearSpine.rotation.y = Math.PI;
    rearSpine.position.set(0, L.menuCenterY, -L.frameD * 0.5 - 0.008 * S);
    animGroup.add(rearSpine);

    const rearCapacitor = makeMesh('holo_rear_capacitor', makeRoundedBox(0.16 * S, L.menuH * 0.34, 0.044 * S, 0.014 * S, 2, 2.5), matPlinth);
    rearCapacitor.position.set(0, L.menuCenterY, -L.frameD * 0.5 - 0.018 * S);
    animGroup.add(rearCapacitor);

    const topSensorBar = markNamedPart(makeMesh('holo_top_sensor_bar', makeRoundedBox(L.menuW * 0.44, 0.042 * S, L.frameD * 0.64, 0.014 * S, 2, 2.5), matMetal));
    topSensorBar.position.set(0, L.menuCenterY + L.menuH * 0.5 + 0.012 * S, 0);
    animGroup.add(topSensorBar);

    const pipGeo = new THREE.SphereGeometry(L.rPip, 10, 8);
    for (let i = 0; i < 3; i++) {
        const pip = makeMesh(`holo_header_pip_${i + 1}`, pipGeo, i === 0 ? matGlow : matTrim, false);
        pip.position.set(-L.menuW * 0.34 + i * 0.046 * S, L.menuCenterY + L.menuH * 0.44, L.frameD * 0.5 + 0.008 * S);
        animGroup.add(pip);
    }
    pipGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`holo_frame_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matMetal);
            stud.position.set(sx * (L.menuW * 0.44), L.menuCenterY + sy * (L.menuH * 0.43), -L.frameD * 0.5 - 0.002 * S);
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    // Screen Backing + 512px Holographic UI Decal + Frosted Glass Overlay
    const screenW = L.menuW * 0.74;
    const screenH = L.menuH * 0.72;
    const screenPlate = makeMesh('holo_screen_backing', makeRoundedBox(screenW, screenH, 0.014 * S, 0.006 * S, 2, 2.4), matPlinth);
    screenPlate.position.set(0, L.menuCenterY - 0.010 * S, L.frameD * 0.5 + 0.010 * S);
    animGroup.add(screenPlate);

    const matScreenDecal = makeCanvasDecal('mat_holo_screen_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0A121E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(255,255,255,0.07)';
        ctx2d.lineWidth = 2;
        for (let y = 24; y < h; y += 22) {
            ctx2d.beginPath();
            ctx2d.moveTo(16, y);
            ctx2d.lineTo(w - 16, y);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('SYSTEM MENU', 36, 66, w - 160);
        ctx2d.fillStyle = '#9BB2CC';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('ONLINE', w - 126, 62, 100);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(36, 84, w - 72, 4);
        ctx2d.fillStyle = 'rgba(255,255,255,0.16)';
        ctx2d.fillRect(36, h - 46, w * 0.38, 12);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w - 148, h - 46, 112, 12);
    }, {
        width: 512, height: 512, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });
    mountSurfaceDecal('holo_screen_ui_face', screenPlate, matScreenDecal, [screenW * 0.94, screenH * 0.94], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const glassPane = markNamedPart(makeMesh('holo_glass_pane', makeRoundedBox(screenW * 0.96, screenH * 0.96, 0.010 * S, 0.005 * S, 2, 2.4), matGlass, false));
    glassPane.position.set(0, L.menuCenterY - 0.010 * S, L.frameD * 0.5 + 0.024 * S);
    animGroup.add(glassPane);

    // 4. Sculpted 3D Holographic Menu Option Bars (menuRows: 3..5)
    const rowSpanH = screenH * 0.68;
    const rowStep = rowSpanH / L.menuRows;
    const rowStartY = (L.menuCenterY - 0.032 * S) + rowSpanH * 0.5 - rowStep * 0.5;
    const activeIdx = 1;
    let activeRowY = rowStartY;

    for (let i = 0; i < L.menuRows; i++) {
        const isActive = i === activeIdx;
        const ry = rowStartY - i * rowStep;
        if (isActive) activeRowY = ry;
        const barW = screenW * (isActive ? 0.72 : 0.62);
        const barH = Math.min(rowStep * 0.56, 0.056 * S);
        const barD = (isActive ? 0.026 : 0.016) * S;
        const barZ = L.frameD * 0.5 + (isActive ? 0.044 : 0.036) * S;

        const bar = makeMesh(`holo_menu_row_${i + 1}`, makeRoundedBox(barW, barH, barD, 0.008 * S, 2, 2.5), isActive ? matGlow : matFrame, false);
        bar.position.set(0.022 * S, ry, barZ);
        animGroup.add(bar);

        const iconPuck = makeMesh(`holo_row_icon_${i + 1}`, makeRoundedBox(barH * 0.85, barH * 0.85, barD * 1.15, 0.006 * S, 2, 2.4), isActive ? matMetal : matTrim, false);
        iconPuck.position.set(-screenW * 0.36, ry, barZ);
        animGroup.add(iconPuck);
    }

    // Floating Selection Cursor / Energy Core Pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-screenW * 0.44, activeRowY, L.frameD * 0.5 + 0.056 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.9 }
    }));
    const coreGem = makeMesh('holo_active_cursor_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))), matGlow, false);
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);

    // 5. Flanking Holographic Side Widgets & Orbiting Scanner Ring
    if (hasSideWidgets) {
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const wingX = sx * (L.menuW * 0.5 + L.sideW * 0.5 + 0.055 * S);
            const wingZ = 0.045 * S;
            const wingGroup = new THREE.Group();
            wingGroup.name = `holo_side_widget_${sideTag}_grp`;
            wingGroup.position.set(wingX, L.menuCenterY + 0.02 * S, wingZ);
            wingGroup.rotation.y = -sx * 0.30;

            const wingFrame = markNamedPart(makeMesh(`holo_side_panel_${sideTag}`, makeRoundedBox(L.sideW, L.sideH, L.sideD, 0.018 * S, 2, roleProfile.smoothness), matFrame));
            wingGroup.add(wingFrame);

            const wingGlass = makeMesh(`holo_side_glass_${sideTag}`, makeRoundedBox(L.sideW * 0.78, L.sideH * 0.78, 0.014 * S, 0.006 * S, 2, 2.4), matGlass, false);
            wingGlass.position.set(0, 0, L.sideD * 0.5 + 0.006 * S);
            wingGroup.add(wingGlass);

            for (let b = 0; b < 3; b++) {
                const bh = (0.065 + ((b + (sx > 0 ? 1 : 0)) % 3) * 0.055) * S;
                const miniBar = makeMesh(`holo_side_bar_${sideTag}_${b + 1}`, makeRoundedBox(0.034 * S, bh, 0.016 * S, 0.005 * S, 2, 2.4), b === 1 ? matGlow : matTrim, false);
                miniBar.position.set((b - 1) * 0.052 * S, -L.sideH * 0.24 + bh * 0.5, L.sideD * 0.5 + 0.014 * S);
                wingGroup.add(miniBar);
            }
            animGroup.add(wingGroup);

            makeStrutBetween(
                `holo_side_strut_${sideTag}`,
                [sx * (L.menuW * 0.48), L.menuCenterY + 0.02 * S, 0],
                [wingX - sx * (L.sideW * 0.40), L.menuCenterY + 0.02 * S, wingZ],
                [0.016 * S, 0.014 * S],
                matMetal,
                { embed: 0.018 * S, parent: animGroup }
            );
        }

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.menuCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.65 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.018 * S, 8, 32);
        const ringMesh = makeMesh('holo_scanner_ring', ringGeo, matMetal);
        ringMesh.rotation.set(1.18, 0, 0.22);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const nodeGeo = new THREE.OctahedronGeometry(0.032 * S, 0);
        for (const sx of [-1, 1]) {
            const orb = makeMesh(`holo_orbit_node_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeFaceted(nodeGeo.clone())), matGlow, false);
            orb.position.set(sx * L.rRing, 0, 0);
            orb.userData.allowFloat = true;
            ringPivot.add(orb);
        }
        nodeGeo.dispose();
    }

    // 6. Standard Socket & Analytical Collider
    addSocket('label_anchor', animGroup, [0, L.menuCenterY + L.menuH * 0.5 + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_holographic_menu_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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