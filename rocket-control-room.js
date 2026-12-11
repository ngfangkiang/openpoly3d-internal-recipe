// Asset: rocket_control_room | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Cutaway miniature diorama of a Rocket Launch Control Room with tiered consoles, main telemetry wall, observation bay, and rooftop comms array.
export const meta = {
    id: 'rocket_control_room',
    name: 'Rocket Control Room Diorama',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['diorama', 'space', 'rocket', 'control_room', 'mission_control', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apollo_cream', options: ['apollo_cream', 'orbital_navy', 'cyber_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roomWidth: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        consoleRows: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasOverheadGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apollo Mission Control',
            values: { colorway: 'apollo_cream', accentColor: '', roomWidth: 5.6, consoleRows: 2, hasOverheadGantry: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Launch Booth',
            values: { colorway: 'apollo_cream', accentColor: '', roomWidth: 4.8, consoleRows: 1, hasOverheadGantry: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Orbital Command',
            values: { colorway: 'orbital_navy', accentColor: '', roomWidth: 6.4, consoleRows: 2, hasOverheadGantry: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Launch Alert',
            values: { colorway: 'cyber_obsidian', accentColor: '#00E5FF', roomWidth: 5.6, consoleRows: 2, hasOverheadGantry: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Single-Tier Deep Space',
            values: { colorway: 'orbital_navy', accentColor: '#FF9E2C', roomWidth: 6.0, consoleRows: 1, hasOverheadGantry: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rocket_launch_pad', 'space_capsule_module', 'mission_control_console', 'orbital_radar_dish'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, inferWorldTerrainRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apollo_cream', 'orbital_navy', 'cyber_obsidian'], 'apollo_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roomWidth = clamp(options.roomWidth, 4.8, 6.4, 5.6);
    const consoleRows = clampInt(options.consoleRows, 1, 2, 2);
    const hasOverheadGantry = options.hasOverheadGantry !== undefined ? Boolean(options.hasOverheadGantry) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, roomWidth, consoleRows, hasOverheadGantry, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apollo_cream: { wall: '#E5DFD3', console: '#5C7285', floor: '#58606B', trim: '#B8C4D0', dark: '#313740', glow: '#00E5FF', alert: '#E63946', amber: '#FF9E2C' },
        orbital_navy: { wall: '#CBD5E1', console: '#344966', floor: '#3E4652', trim: '#C9A24B', dark: '#232933', glow: '#38BDF8', alert: '#EF4444', amber: '#F59E0B' },
        cyber_obsidian: { wall: '#3B4252', console: '#2A303C', floor: '#232832', trim: '#94A3B8', dark: '#181C24', glow: '#00E5FF', alert: '#FF3B6B', amber: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.apollo_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        roomW: roomWidth * S,
        roomD: 4.8 * S,
        plinthH: 0.34 * S,
        wallH: 3.15 * S,
        wallT: 0.32 * S,
        upperDeckH: 0.24 * S,
        upperDeckD: 1.75 * S,
        screenW: Math.min(roomWidth * 0.56, 3.25) * S,
        screenH: 1.56 * S,
        screenD: 0.20 * S,
        consoleRows,
        hasOverheadGantry
    });

    const matFloor = makeMat('mat_rcr_floor', 'stone_mineral', {
        color: pal.floor, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matWall = makeMat('mat_rcr_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.76, metalness: 0.03, microKind: 'panel_lines'
    });
    const matConsole = makeMat('mat_rcr_console', 'secondary_trim', {
        color: pal.console, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_rcr_metal', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDark = makeMat('mat_rcr_dark', 'cloth_accent', {
        color: pal.dark, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matGlass = makeMat('mat_rcr_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.40, depthWrite: false
    });
    const matGlow = makeMat('mat_rcr_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matAlert = makeMat('mat_rcr_alert', 'emissive_core', {
        color: pal.alert, roughness: 0.18, metalness: 0.06,
        emissive: pal.alert, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: pal.alert, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.alert, nightEmissiveIntensity: 1.45
    });
    const matAmber = makeMat('mat_rcr_amber', 'emissive_core', {
        color: pal.amber, roughness: 0.18, metalness: 0.06,
        emissive: pal.amber, emissiveIntensity: nightMode ? 1.40 : 0.28,
        dayEmissive: pal.amber, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.amber, nightEmissiveIntensity: 1.40
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apollo_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rcr_wall) matByName.mat_rcr_wall.color.set(p.wall);
        if (matByName.mat_rcr_console) matByName.mat_rcr_console.color.set(p.console);
        if (matByName.mat_rcr_floor) matByName.mat_rcr_floor.color.set(p.floor);
        if (matByName.mat_rcr_metal) matByName.mat_rcr_metal.color.set(p.trim);
        if (matByName.mat_rcr_dark) matByName.mat_rcr_dark.color.set(p.dark);
        if (matByName.mat_rcr_glow) {
            matByName.mat_rcr_glow.color.set(g);
            setDayEmissive(matByName.mat_rcr_glow, g, 0.38);
            setNightEmissive(matByName.mat_rcr_glow, g, 1.55);
        }
        if (matByName.mat_rcr_main_screen) {
            setDayEmissive(matByName.mat_rcr_main_screen, g, 0.42);
            setNightEmissive(matByName.mat_rcr_main_screen, g, 1.30);
        }
        if (matByName.mat_rcr_countdown) {
            setDayEmissive(matByName.mat_rcr_countdown, p.amber, 0.35);
            setNightEmissive(matByName.mat_rcr_countdown, p.amber, 1.25);
        }
    });

    // 1. Plinth & Cutaway Floor Architecture
    const plinth = markNamedPart(makeMesh(
        'rcr_plinth_base',
        makeRoundedBox(L.roomW + 0.36 * S, L.plinthH, L.roomD + 0.36 * S, 0.08 * S, 2, 2.45),
        matDark
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const floorY = L.plinthH;
    const floorDeck = markNamedPart(makeMesh(
        'rcr_main_floor',
        makeRoundedBox(L.roomW - 0.04 * S, 0.08 * S, L.roomD - 0.04 * S, 0.02 * S, 2, 2.5),
        matFloor
    ));
    floorDeck.position.set(0, floorY + 0.02 * S, 0);
    animGroup.add(floorDeck);

    const innerBackZ = -L.roomD * 0.5 + L.wallT;
    const innerLeftX = -L.roomW * 0.5 + L.wallT;
    const deckTopY = floorY + 0.06 * S;

    // Raised Director Platform (front-left / mid-rear amphitheater tier)
    const upperPlatformZ = L.roomD * 0.5 - L.upperDeckD * 0.5 - 0.16 * S;
    const upperPlatformW = L.roomW - L.wallT - 0.24 * S;
    const upperPlatform = markNamedPart(makeMesh(
        'rcr_upper_tier_deck',
        makeRoundedBox(upperPlatformW, L.upperDeckH, L.upperDeckD, 0.03 * S, 2, 2.5),
        matConsole
    ));
    upperPlatform.position.set(L.wallT * 0.5, deckTopY + L.upperDeckH * 0.5 - 0.01 * S, upperPlatformZ);
    animGroup.add(upperPlatform);

    const tierStep = makeMesh(
        'rcr_tier_step',
        makeRoundedBox(1.35 * S, L.upperDeckH * 0.52, 0.36 * S, 0.02 * S, 1, 2.5),
        matMetal
    );
    tierStep.position.set(L.roomW * 0.20, deckTopY + L.upperDeckH * 0.25, upperPlatformZ - L.upperDeckD * 0.5 - 0.16 * S);
    animGroup.add(tierStep);

    // Cable floor trench strips on lower floor
    const trenchGeo = makeRoundedBox(L.roomW * 0.68, 0.03 * S, 0.16 * S, 0.01 * S, 1, 2.5);
    for (let ti = 0; ti < 2; ti++) {
        const trench = makeMesh(`rcr_floor_cable_trench_${ti + 1}`, trenchGeo, matDark);
        trench.position.set(0.22 * S, deckTopY + 0.01 * S, innerBackZ + (0.85 + ti * 1.15) * S);
        animGroup.add(trench);
    }
    trenchGeo.dispose();

    // Cutaway L-Walls (-Z back wall & -X left wall) + Corner Structural Pillar
    const backWall = markNamedPart(makeMesh(
        'rcr_back_wall',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roomW - 0.06 * S, L.wallH, L.wallT, 0.05 * S, 2, 2.5)),
        matWall
    ));
    backWall.position.set(0.03 * S, deckTopY + L.wallH * 0.5 - 0.02 * S, -L.roomD * 0.5 + L.wallT * 0.5);
    animGroup.add(backWall);

    const sideWall = markNamedPart(makeMesh(
        'rcr_side_wall',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, L.wallH, L.roomD - L.wallT - 0.04 * S, 0.05 * S, 2, 2.5)),
        matWall
    ));
    sideWall.position.set(-L.roomW * 0.5 + L.wallT * 0.5, deckTopY + L.wallH * 0.5 - 0.02 * S, L.wallT * 0.5);
    animGroup.add(sideWall);

    const cornerCol = markNamedPart(makeMesh(
        'rcr_corner_pillar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.10 * S, L.wallH + 0.12 * S, L.wallT + 0.10 * S, 0.05 * S, 2, 2.5)),
        matMetal
    ));
    cornerCol.position.set(-L.roomW * 0.5 + L.wallT * 0.5, deckTopY + L.wallH * 0.5 + 0.03 * S, -L.roomD * 0.5 + L.wallT * 0.5);
    animGroup.add(cornerCol);

    // Top parapet coping trims (stepped proud by 0.04*S to avoid Z-fighting)
    const backParapet = makeMesh(
        'rcr_back_parapet',
        makeRoundedBox(L.roomW + 0.06 * S, 0.14 * S, L.wallT + 0.08 * S, 0.03 * S, 2, 2.5),
        matMetal
    );
    backParapet.position.set(0.03 * S, deckTopY + L.wallH + 0.04 * S, -L.roomD * 0.5 + L.wallT * 0.5);
    const sideParapet = makeMesh(
        'rcr_side_parapet',
        makeRoundedBox(L.wallT + 0.08 * S, 0.14 * S, L.roomD - L.wallT + 0.06 * S, 0.03 * S, 2, 2.5),
        matMetal
    );
    sideParapet.position.set(-L.roomW * 0.5 + L.wallT * 0.5, deckTopY + L.wallH + 0.04 * S, L.wallT * 0.5 + 0.03 * S);
    animGroup.add(backParapet, sideParapet);

    // 2. Main Telemetry Wall Screen & Countdown Clock (-Z inner wall)
    const screenCenterX = 0.25 * S;
    const screenCenterY = deckTopY + 1.52 * S;
    const mainScreenFrame = markNamedPart(makeMesh(
        'rcr_main_screen_frame',
        makeRecessedPanel(L.screenW, L.screenH, L.screenD, 0.13 * S, 0.11 * S, 0.03 * S),
        matDark
    ));
    mainScreenFrame.position.set(screenCenterX, screenCenterY, innerBackZ + L.screenD * 0.5 - 0.02 * S);
    animGroup.add(mainScreenFrame);

    const matMainScreen = makeCanvasDecal('mat_rcr_main_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1622';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.22)';
        ctx2d.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
        }
        for (let gy = 32; gy < h; gy += 40) {
            ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
        }
        // Earth curvature & trajectory arc
        ctx2d.strokeStyle = '#38BDF8';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.36, h * 1.45, h * 0.92, Math.PI * 1.24, Math.PI * 1.76);
        ctx2d.stroke();

        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 5;
        ctx2d.setLineDash([12, 6]);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.14, h * 0.78);
        ctx2d.quadraticCurveTo(w * 0.38, h * 0.16, w * 0.72, h * 0.28);
        ctx2d.stroke();
        ctx2d.setLineDash([]);

        // Rocket blip marker
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.beginPath(); ctx2d.arc(w * 0.56, h * 0.26, 9, 0, Math.PI * 2); ctx2d.fill();

        // Right telemetry sidebar
        ctx2d.fillStyle = '#13263A';
        ctx2d.fillRect(w * 0.74, 20, w * 0.22, h - 40);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('ORBIT TELEMETRY', 24, 34, 220);
        ctx2d.fillStyle = '#4ADE80';
        ctx2d.font = 'bold 18px monospace';
        ctx2d.fillText('STAGE 1: GO', w * 0.76, 54, w * 0.19);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillText('LOX: 98%', w * 0.76, 92, w * 0.19);
        ctx2d.fillStyle = '#38BDF8';
        ctx2d.fillText('ALT: 142KM', w * 0.76, 130, w * 0.19);
        // Fuel bars
        for (let bi = 0; bi < 3; bi++) {
            ctx2d.fillStyle = '#1E3A5F';
            ctx2d.fillRect(w * 0.76, 154 + bi * 26, w * 0.17, 16);
            ctx2d.fillStyle = bi === 0 ? '#4ADE80' : (bi === 1 ? '#00E5FF' : '#FF9E2C');
            ctx2d.fillRect(w * 0.76, 154 + bi * 26, w * (0.14 - bi * 0.02), 16);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    mountSurfaceDecal('rcr_main_screen_display', mainScreenFrame, matMainScreen, [L.screenW - 0.30 * S, L.screenH - 0.30 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.11 * S, surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Mission Countdown Clock above main screen
    const clockFrame = markNamedPart(makeMesh(
        'rcr_countdown_clock',
        makeRecessedPanel(1.52 * S, 0.44 * S, 0.14 * S, 0.06 * S, 0.06 * S, 0.02 * S),
        matDark
    ));
    clockFrame.position.set(screenCenterX, screenCenterY + L.screenH * 0.5 + 0.34 * S, innerBackZ + 0.05 * S);
    animGroup.add(clockFrame);

    const matCountdown = makeCanvasDecal('mat_rcr_countdown', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#140B0B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('T - 00:08', w * 0.5, h * 0.68, w - 40);
    }, {
        width: 256, height: 96, transparent: false, roughness: 0.20, metalness: 0.05,
        emissive: pal.amber, emissiveIntensity: nightMode ? 1.25 : 0.35,
        dayEmissive: pal.amber, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.amber, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('rcr_countdown_display', clockFrame, matCountdown, [1.34 * S, 0.28 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.06 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Launch Status Light Stack beside main screen (+X side of back wall)
    const statusBoxX = screenCenterX + L.screenW * 0.5 + 0.42 * S;
    const statusBox = markNamedPart(makeMesh(
        'rcr_status_light_box',
        makeRoundedBox(0.32 * S, 0.92 * S, 0.16 * S, 0.03 * S, 2, 2.5),
        matDark
    ));
    statusBox.position.set(statusBoxX, screenCenterY + 0.16 * S, innerBackZ + 0.06 * S);
    animGroup.add(statusBox);

    const lensGeo = new THREE.SphereGeometry(0.08 * S, 10, 8);
    const lensMats = [matAlert, matAmber, matGlow];
    for (let li = 0; li < 3; li++) {
        const lens = makeMesh(`rcr_status_lens_${li + 1}`, lensGeo, lensMats[li], false);
        lens.position.set(statusBoxX, screenCenterY + (0.42 - li * 0.26) * S, innerBackZ + 0.13 * S);
        animGroup.add(lens);
    }
    lensGeo.dispose();

    // Server Cabinet on left side of back wall (-X inner corner)
    const rackX = innerLeftX + 0.48 * S;
    const rackW = 0.72 * S, rackH = 2.15 * S, rackD = 0.62 * S;
    const serverRack = markNamedPart(makeMesh(
        'rcr_telemetry_server_rack',
        makeRecessedPanel(rackW, rackH, rackD, 0.07 * S, 0.08 * S, 0.03 * S),
        matDark
    ));
    serverRack.position.set(rackX, deckTopY + rackH * 0.5 - 0.01 * S, innerBackZ + rackD * 0.5 - 0.02 * S);
    animGroup.add(serverRack);

    const bladeGeo = makeRoundedBox(rackW - 0.18 * S, 0.18 * S, 0.08 * S, 0.015 * S, 1, 2.5);
    const ledGeo = makeRoundedBox(0.14 * S, 0.035 * S, 0.03 * S, 0.008 * S, 1, 2.5);
    for (let si = 0; si < 5; si++) {
        const sy = deckTopY + (0.42 + si * 0.34) * S;
        const blade = makeMesh(`rcr_server_blade_${si + 1}`, bladeGeo, matConsole);
        blade.position.set(rackX, sy, innerBackZ + rackD - 0.08 * S);
        const led = makeMesh(`rcr_server_led_${si + 1}`, ledGeo, si === 0 ? matAmber : matGlow, false);
        led.position.set(rackX + 0.16 * S, sy, innerBackZ + rackD - 0.03 * S);
        animGroup.add(blade, led);
    }
    bladeGeo.dispose(); ledGeo.dispose();

    // 3. Observation Window Bay on -X Side Wall
    const obsWinFrame = markNamedPart(makeMesh(
        'rcr_observation_window',
        makeRecessedPanel(0.24 * S, 1.28 * S, 2.15 * S, 0.12 * S, 0.12 * S, 0.03 * S, { upAxis: '+x' }),
        matMetal
    ));
    obsWinFrame.position.set(innerLeftX + 0.08 * S, deckTopY + 1.66 * S, 0.52 * S);
    animGroup.add(obsWinFrame);

    const obsGlass = makeMesh(
        'rcr_observation_glass',
        makeRoundedBox(0.04 * S, 1.04 * S, 1.92 * S, 0.01 * S, 1, 2.5),
        matGlass,
        false
    );
    obsGlass.position.set(innerLeftX + 0.06 * S, deckTopY + 1.66 * S, 0.52 * S);
    animGroup.add(obsGlass);

    const obsSill = makeMesh(
        'rcr_observation_sill',
        makeRoundedBox(0.26 * S, 0.10 * S, 2.28 * S, 0.02 * S, 2, 2.5),
        matConsole
    );
    obsSill.position.set(innerLeftX + 0.10 * S, deckTopY + 0.98 * S, 0.52 * S);
    animGroup.add(obsSill);

    // 4. Operator Consoles & Ergonomic Swivel Chairs
    const buildControlDesk = (prefix, cx, floorLevelY, cz, deskW, isDirector) => {
        const deskH = 0.78 * S, deskD = 0.74 * S;
        const body = markNamedPart(makeMesh(
            `${prefix}_chassis`,
            bakeConvexEdgeHighlight(makeRoundedBox(deskW, deskH, deskD, 0.05 * S, 2, 2.5, 0.94)),
            matConsole
        ));
        body.position.set(cx, floorLevelY + deskH * 0.5 - 0.01 * S, cz);
        animGroup.add(body);

        const deskTop = makeMesh(
            `${prefix}_worktop`,
            makeRoundedBox(deskW + 0.06 * S, 0.07 * S, deskD + 0.08 * S, 0.02 * S, 2, 2.5),
            matMetal
        );
        deskTop.position.set(cx, floorLevelY + deskH + 0.015 * S, cz);
        animGroup.add(deskTop);

        // Angled Instrument Riser facing +Z operators (sits on -Z edge of desk)
        const riserH = 0.34 * S;
        const riser = makeMesh(
            `${prefix}_riser`,
            makeRoundedBox(deskW - 0.08 * S, riserH, 0.28 * S, 0.04 * S, 2, 2.5),
            matDark
        );
        riser.position.set(cx, floorLevelY + deskH + riserH * 0.5, cz - deskD * 0.26);
        animGroup.add(riser);

        // Dual telemetry monitors on riser
        const monCount = isDirector ? 3 : 2;
        const monSpan = deskW - 0.32 * S;
        const monGeo = makeRecessedPanel(0.46 * S, 0.32 * S, 0.10 * S, 0.04 * S, 0.04 * S, 0.015 * S);
        const paneGeo = makeRoundedBox(0.36 * S, 0.22 * S, 0.03 * S, 0.008 * S, 1, 2.5);
        for (let mi = 0; mi < monCount; mi++) {
            const frac = monCount === 1 ? 0 : (mi / (monCount - 1) - 0.5);
            const mx = cx + frac * monSpan * 0.76;
            const my = floorLevelY + deskH + riserH + 0.14 * S;
            const mz = cz - deskD * 0.28;
            const mon = makeMesh(`${prefix}_monitor_${mi + 1}`, monGeo, matDark);
            mon.position.set(mx, my, mz);
            const pane = makeMesh(`${prefix}_screen_${mi + 1}`, paneGeo, mi === 1 && isDirector ? matAmber : matGlow, false);
            pane.position.set(mx, my, mz + 0.03 * S);
            animGroup.add(mon, pane);
        }
        monGeo.dispose(); paneGeo.dispose();

        // Keyboard / Button bank on worktop
        const keyPad = makeMesh(
            `${prefix}_keybank`,
            makeRoundedBox(deskW * 0.56, 0.05 * S, 0.24 * S, 0.015 * S, 1, 2.5),
            matDark
        );
        keyPad.position.set(cx, floorLevelY + deskH + 0.065 * S, cz + 0.10 * S);
        animGroup.add(keyPad);

        if (isDirector) {
            // Big Red Launch Ignition Button + Coffee Mug
            const btnBase = makeMesh(`${prefix}_launch_housing`, makeRoundedBox(0.20 * S, 0.07 * S, 0.20 * S, 0.02 * S, 1, 2.5), matMetal);
            btnBase.position.set(cx + deskW * 0.36, floorLevelY + deskH + 0.07 * S, cz + 0.10 * S);
            const btnCap = makeMesh(`${prefix}_launch_button`, new THREE.CylinderGeometry(0.055 * S, 0.062 * S, 0.05 * S, 10), matAlert, false);
            btnCap.position.set(cx + deskW * 0.36, floorLevelY + deskH + 0.12 * S, cz + 0.10 * S);
            const mugGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.052 * S, 0.10 * S], [0.042 * S, 0.105 * S], [0, 0.09 * S]], 10);
            const mug = makeMesh(`${prefix}_coffee_mug`, mugGeo, matWall);
            mug.position.set(cx - deskW * 0.36, floorLevelY + deskH + 0.045 * S, cz + 0.14 * S);
            mugGeo.dispose();
            animGroup.add(btnBase, btnCap, mug);
        }
    };

    const buildSwivelChair = (prefix, cx, floorLevelY, cz, yawRad) => {
        const chairGrp = new THREE.Group();
        chairGrp.name = `${prefix}_group`;
        chairGrp.position.set(cx, floorLevelY, cz);
        chairGrp.rotation.y = yawRad;

        const basePed = makeMesh(`${prefix}_base`, new THREE.CylinderGeometry(0.24 * S, 0.28 * S, 0.07 * S, 8), matMetal);
        basePed.position.set(0, 0.035 * S, 0);
        const stem = makeMesh(`${prefix}_stem`, new THREE.CylinderGeometry(0.045 * S, 0.055 * S, 0.38 * S, 8), matDark);
        stem.position.set(0, 0.23 * S, 0);
        const seat = makeMesh(`${prefix}_seat`, makeRoundedBox(0.48 * S, 0.10 * S, 0.46 * S, 0.04 * S, 2, 2.5), matDark);
        seat.position.set(0, 0.44 * S, 0);
        const back = makeMesh(`${prefix}_backrest`, makeRoundedBox(0.46 * S, 0.50 * S, 0.10 * S, 0.04 * S, 2, 2.5), matConsole);
        back.position.set(0, 0.70 * S, 0.20 * S);
        back.rotation.x = 0.10;
        chairGrp.add(basePed, stem, seat, back);
        animGroup.add(chairGrp);
    };

    // Row 1 (Always present): Flight Director's Console on the raised upper tier
    const dirFloorY = deckTopY + L.upperDeckH;
    const dirDeskX = 0.18 * S;
    const dirDeskZ = upperPlatformZ - 0.12 * S;
    buildControlDesk('rcr_director_desk', dirDeskX, dirFloorY, dirDeskZ, Math.min(L.roomW * 0.46, 2.55 * S), true);
    buildSwivelChair('rcr_director_chair', dirDeskX, dirFloorY, dirDeskZ + 0.62 * S, 0.12);

    // Row 2 (Structural knob: consoleRows === 2): Lower Dual Operator Desks
    const lowerDeskZ = innerBackZ + 1.48 * S;
    if (L.consoleRows >= 2) {
        const pairOffset = Math.min(L.roomW * 0.20, 1.15 * S);
        buildControlDesk('rcr_ops_desk_l', 0.32 * S - pairOffset, deckTopY, lowerDeskZ, 1.52 * S, false);
        buildSwivelChair('rcr_ops_chair_l', 0.32 * S - pairOffset, deckTopY, lowerDeskZ + 0.62 * S, -0.18);
        buildControlDesk('rcr_ops_desk_r', 0.32 * S + pairOffset, deckTopY, lowerDeskZ, 1.52 * S, false);
        buildSwivelChair('rcr_ops_chair_r', 0.32 * S + pairOffset, deckTopY, lowerDeskZ + 0.62 * S, 0.15);
    }

    // 5. Overhead Lighting Gantry Truss & Rooftop Telemetry Dish (Structural knob)
    const parapetTopY = deckTopY + L.wallH + 0.11 * S;
    if (L.hasOverheadGantry) {
        const beamY = deckTopY + L.wallH - 0.22 * S;
        const gantrySpanX = L.roomW * 0.5 - 0.22 * S;
        const gantryFrontZ = 0.65 * S;

        makeStrutBetween('rcr_gantry_rail_back', [-L.roomW * 0.5 + L.wallT, beamY, innerBackZ + 0.55 * S], [gantrySpanX, beamY, innerBackZ + 0.55 * S], 0.055 * S, matMetal, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('rcr_gantry_rail_front', [-L.roomW * 0.5 + L.wallT, beamY, gantryFrontZ], [gantrySpanX * 0.72, beamY, gantryFrontZ], 0.055 * S, matMetal, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('rcr_gantry_cross_1', [-0.65 * S, beamY, innerBackZ], [-0.65 * S, beamY, gantryFrontZ], 0.048 * S, matMetal, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('rcr_gantry_cross_2', [1.05 * S, beamY, innerBackZ], [1.05 * S, beamY, gantryFrontZ], 0.048 * S, matMetal, { parent: animGroup, embed: 0.04 * S });

        const lampBoxGeo = makeRoundedBox(0.32 * S, 0.10 * S, 0.18 * S, 0.02 * S, 1, 2.5);
        const lampGlowGeo = makeRoundedBox(0.24 * S, 0.03 * S, 0.12 * S, 0.008 * S, 1, 2.5);
        for (const [li, lx, lz] of [[1, -0.65 * S, innerBackZ + 0.55 * S], [2, 1.05 * S, innerBackZ + 0.55 * S], [3, 0.20 * S, gantryFrontZ]]) {
            const lamp = makeMesh(`rcr_gantry_lamp_${li}`, lampBoxGeo, matDark);
            lamp.position.set(lx, beamY - 0.07 * S, lz);
            const bulb = makeMesh(`rcr_gantry_bulb_${li}`, lampGlowGeo, matGlow, false);
            bulb.position.set(lx, beamY - 0.12 * S, lz);
            animGroup.add(lamp, bulb);
        }
        lampBoxGeo.dispose(); lampGlowGeo.dispose();

        // Asymmetric Rooftop Telemetry Dish & Beacon on -Z/-X parapet corner
        const dishBaseX = -L.roomW * 0.5 + 0.75 * S;
        const dishBaseZ = -L.roomD * 0.5 + L.wallT * 0.5;
        const dishMast = markNamedPart(makeMesh('rcr_comms_mast', new THREE.CylinderGeometry(0.10 * S, 0.14 * S, 0.62 * S, 10), matMetal));
        dishMast.position.set(dishBaseX, parapetTopY + 0.28 * S, dishBaseZ);
        animGroup.add(dishMast);

        const dishGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.02 * S], [0.36 * S, 0.10 * S], [0.52 * S, 0.22 * S],
            [0.50 * S, 0.26 * S], [0.34 * S, 0.14 * S], [0.12 * S, 0.06 * S], [0, 0.05 * S]
        ], 14);
        const dish = markNamedPart(makeMesh('rcr_comms_dish', dishGeo, matWall));
        dish.position.set(dishBaseX, parapetTopY + 0.66 * S, dishBaseZ);
        dish.rotation.set(0.72, 0.48, 0);
        dishGeo.dispose();
        animGroup.add(dish);

        const feedHorn = makeMesh('rcr_comms_feedhorn', new THREE.CylinderGeometry(0.03 * S, 0.05 * S, 0.28 * S, 8), matAmber, false);
        feedHorn.position.set(dishBaseX + 0.10 * S, parapetTopY + 0.80 * S, dishBaseZ + 0.14 * S);
        feedHorn.rotation.set(0.72, 0.48, 0);
        animGroup.add(feedHorn);
    }

    // 6. Back-3/4 & Exterior Mechanical Detailing (-Z & -X outer walls)
    const extBackZ = -L.roomD * 0.5;
    const extLeftX = -L.roomW * 0.5;
    const hvacUnit = markNamedPart(makeMesh(
        'rcr_exterior_hvac',
        makeRecessedPanel(1.35 * S, 0.92 * S, 0.34 * S, 0.08 * S, 0.08 * S, 0.03 * S, { upAxis: '-z' }),
        matConsole
    ));
    hvacUnit.position.set(0.85 * S, deckTopY + 0.62 * S, extBackZ - 0.14 * S);
    animGroup.add(hvacUnit);

    const extRibGeo = makeRoundedBox(0.22 * S, L.wallH - 0.14 * S, 0.16 * S, 0.03 * S, 1, 2.5);
    for (const [ri, rx] of [[1, -1.25 * S], [2, 0.0 * S], [3, 1.85 * S]]) {
        const rib = makeMesh(`rcr_back_wall_rib_${ri}`, extRibGeo, matMetal);
        rib.position.set(rx, deckTopY + L.wallH * 0.5, extBackZ - 0.05 * S);
        animGroup.add(rib);
    }
    extRibGeo.dispose();

    // Exterior conduit pipes running from HVAC up to parapet
    const pipeCurve = [
        [0.45 * S, deckTopY + 1.02 * S, extBackZ - 0.16 * S],
        [0.45 * S, deckTopY + 2.35 * S, extBackZ - 0.14 * S],
        [-0.35 * S, deckTopY + 2.35 * S, extBackZ - 0.14 * S],
        [-0.35 * S, deckTopY + 2.95 * S, extBackZ - 0.08 * S]
    ];
    const conduitPipe = makeMesh('rcr_exterior_conduit', makeTaperedTube(pipeCurve, 0.055 * S, 14, 8), matMetal);
    animGroup.add(conduitPipe);

    // Exterior blast shutter hood over -X observation window
    const shutterHood = makeMesh(
        'rcr_exterior_window_hood',
        makeRoundedBox(0.28 * S, 0.14 * S, 2.28 * S, 0.03 * S, 2, 2.5),
        matDark
    );
    shutterHood.position.set(extLeftX - 0.10 * S, deckTopY + 2.36 * S, 0.52 * S);
    shutterHood.rotation.z = 0.25;
    animGroup.add(shutterHood);

    // Exterior hazard badge on -Z wall
    const matHazard = makeCanvasDecal('mat_rcr_ext_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232832';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(10, 10, w - 20, 22);
        ctx2d.fillRect(10, h - 32, w - 20, 22);
        ctx2d.fillStyle = '#EAE4D8';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LAUNCH CTRL 01', w * 0.5, h * 0.58, w - 32);
    }, { width: 256, height: 128, transparent: false, roughness: 0.45, metalness: 0.12 });
    mountSurfaceDecal('rcr_exterior_sign', backWall, matHazard, [1.22 * S, 0.58 * S], {
        face: '-z', offsetUV: [-0.65 * S, 0.42 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // 7. Sockets & Colliders
    addSocket('front_entry', animGroup, [0.18 * S, deckTopY, L.roomD * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('roof_mount', animGroup, [0.45 * S, parapetTopY + 0.06 * S, -L.roomD * 0.5 + L.wallT * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('seat_point_1', animGroup, [dirDeskX, dirFloorY + 0.48 * S, dirDeskZ + 0.62 * S], [0, Math.PI, 0], { accepts: ['character_driver'] });
    if (L.consoleRows >= 2) {
        const pairOffset = Math.min(L.roomW * 0.20, 1.15 * S);
        addSocket('seat_point_2', animGroup, [0.32 * S - pairOffset, deckTopY + 0.48 * S, lowerDeskZ + 0.62 * S], [0, Math.PI, 0], { accepts: ['character_driver'] });
    }
    addSocket('tabletop_center', animGroup, [dirDeskX, dirFloorY + 0.84 * S, dirDeskZ + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(plinth, { name: 'col_rcr_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(backWall, { name: 'col_rcr_back_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(sideWall, { name: 'col_rcr_side_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}