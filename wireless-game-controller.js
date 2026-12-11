// Asset: wireless_game_controller | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Sculpted wireless pro game controller with articulated sticks/triggers, back paddles, and optional charging dock.

export const meta = {
    id: 'wireless_game_controller',
    name: 'Pro Wireless Game Controller',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'handheld_controller', 'interactive_input'],
    sceneTags: ['controller', 'gamepad', 'gaming', 'electronics', 'product', 'showcase', 'ecommerce'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lunar_white', options: ['lunar_white', 'obsidian_pro', 'cobalt_pulse', 'retro_famicom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gripWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.14, step: 0.06 },
        hasChargingDock: { type: 'boolean', group: 'structure', default: true },
        hasBackPaddles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Lunar White Pro Dock',
            values: { colorway: 'lunar_white', accentColor: '', gripWidth: 1.0, hasChargingDock: true, hasBackPaddles: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Retro Compact Pad',
            values: { colorway: 'retro_famicom', accentColor: '', gripWidth: 0.88, hasChargingDock: false, hasBackPaddles: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Obsidian Wide Elite',
            values: { colorway: 'obsidian_pro', accentColor: '#FF9E2C', gripWidth: 1.14, hasChargingDock: true, hasBackPaddles: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Cobalt Pulse Night Dock',
            values: { colorway: 'cobalt_pulse', accentColor: '#00E5FF', gripWidth: 1.0, hasChargingDock: true, hasBackPaddles: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Obsidian Standalone Pro',
            values: { colorway: 'obsidian_pro', accentColor: '#FF3B6B', gripWidth: 1.06, hasChargingDock: false, hasBackPaddles: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['wireless_gaming_headset', 'mechanical_rgb_keyboard', 'pro_esports_mouse', 'handheld_gaming_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLoftSurface, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lunar_white', 'obsidian_pro', 'cobalt_pulse', 'retro_famicom'], 'lunar_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gripWidth = clamp(options.gripWidth, 0.88, 1.14, 1.0);
    const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
    const hasBackPaddles = options.hasBackPaddles !== undefined ? Boolean(options.hasBackPaddles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, gripWidth, hasChargingDock, hasBackPaddles, nightMode, scale: S });

    const PALETTES = {
        lunar_white: {
            shell: '#EAEEF3', trim: '#252A34', rubber: '#1D2129', metal: '#B8C4D0',
            brass: '#D4A24C', dock: '#2A303B', glow: '#00E5FF', btnFace: '#1B2028'
        },
        obsidian_pro: {
            shell: '#2B303A', trim: '#191D24', rubber: '#14171C', metal: '#6E7886',
            brass: '#D4A24C', dock: '#1E232B', glow: '#FF9E2C', btnFace: '#15181F'
        },
        cobalt_pulse: {
            shell: '#2F6FD6', trim: '#1D2538', rubber: '#181E2B', metal: '#C2CEDB',
            brass: '#D4A24C', dock: '#1E2636', glow: '#00E5FF', btnFace: '#151C2B'
        },
        retro_famicom: {
            shell: '#E8DFCE', trim: '#8F2D36', rubber: '#3A3230', metal: '#D4A24C',
            brass: '#D4A24C', dock: '#3B3430', glow: '#FF9E2C', btnFace: '#2D2624'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.lunar_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const W = S * gripWidth;
    const L = strictLayout({
        S,
        W,
        bodyW: 1.08 * W,
        bodyH: 0.48 * S,
        bodyD: 0.19 * S,
        gripSpanX: 0.39 * W,
        gripLen: 0.44 * S,
        dockW: 0.82 * W,
        dockH: 0.14 * S,
        dockD: 0.56 * S,
        ctrlY: hasChargingDock ? 0.52 * S : 0.42 * S,
        tiltRad: -0.36,
        touchW: 0.33 * W,
        touchH: 0.175 * S,
        touchY: 0.115 * S,
        stickX: 0.185 * W,
        stickY: -0.078 * S,
        rStickWell: 0.088 * S,
        rStickCap: 0.068 * S,
        dpadX: -0.355 * W,
        dpadY: 0.062 * S,
        rDpad: 0.088 * S,
        abxyX: 0.355 * W,
        abxyY: 0.062 * S,
        abxySpread: 0.072 * S,
        rBtn: 0.036 * S,
        rHome: 0.034 * S,
        rPogo: 0.011 * S
    });

    const matShell = makeMat('mat_ctrl_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.45, aoMode: 'warm'
    });
    const matTrim = makeMat('mat_ctrl_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.08, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_ctrl_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matDock = makeMat('mat_ctrl_dock', 'secondary_trim', {
        color: pal.dock, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_ctrl_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_ctrl_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBtnCap = makeMat('mat_ctrl_glass', 'glass_clear', {
        color: pal.btnFace, roughness: 0.10, metalness: 0.12, hdrClearcoat: 0.90
    });
    const matGlow = makeMat('mat_ctrl_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matTouchDecal = makeCanvasDecal('mat_ctrl_touchpad_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181D26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(255,255,255,0.12)';
        for (let gy = 22; gy < h - 16; gy += 22) {
            for (let gx = 24; gx < w - 20; gx += 24) {
                ctx2d.fillRect(gx, gy, 4, 4);
            }
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.36, 22, w * 0.28, 6);
    }, {
        width: 512, height: 256, roughness: 0.42, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matRearSpecDecal = makeCanvasDecal('mat_ctrl_rear_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#171B22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#525964';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('PRO-WIRELESS CTRL V1', 28, 56, w - 56);
        ctx2d.fillStyle = '#9AA5B4';
        ctx2d.font = '20px monospace';
        ctx2d.fillText('INPUT: 5V == 1.5A  USB-C', 28, 96, w - 56);
        ctx2d.fillText('FCC ID: OP3D-90210-PRO', 28, 128, w - 56);
        ctx2d.fillStyle = '#DCE4EC';
        for (let bx = 28; bx < w - 32; bx += 14) {
            const bw = (bx % 28 === 0) ? 7 : 3;
            ctx2d.fillRect(bx, 152, bw, 36);
        }
    }, { width: 512, height: 216, roughness: 0.55, metalness: 0.05 });

    const btnGlyphDefs = [
        { id: 'y', label: 'Y', color: '#FF9E2C', dx: 0, dy: 1 },
        { id: 'a', label: 'A', color: '#56A846', dx: 0, dy: -1 },
        { id: 'x', label: 'X', color: '#00E5FF', dx: -1, dy: 0 },
        { id: 'b', label: 'B', color: '#FF3B6B', dx: 1, dy: 0 }
    ];
    const btnDecalMats = {};
    for (const def of btnGlyphDefs) {
        btnDecalMats[def.id] = makeCanvasDecal(`mat_ctrl_btn_${def.id}_decal`, (ctx2d, w, h) => {
            ctx2d.fillStyle = '#161A22';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = def.color;
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = def.color;
            ctx2d.font = 'bold 132px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(def.label, w * 0.5, h * 0.53, w * 0.65);
        }, {
            width: 256, height: 256, clipCircle: true, roughness: 0.14, metalness: 0.08,
            dayEmissive: def.color, dayEmissiveIntensity: 0.25,
            nightEmissive: def.color, nightEmissiveIntensity: 1.25
        });
    }

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lunar_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ctrl_shell) matByName.mat_ctrl_shell.color.set(p.shell);
        if (matByName.mat_ctrl_trim) matByName.mat_ctrl_trim.color.set(p.trim);
        if (matByName.mat_ctrl_rubber) matByName.mat_ctrl_rubber.color.set(p.rubber);
        if (matByName.mat_ctrl_dock) matByName.mat_ctrl_dock.color.set(p.dock);
        if (matByName.mat_ctrl_metal) matByName.mat_ctrl_metal.color.set(p.metal);
        if (matByName.mat_ctrl_glass) matByName.mat_ctrl_glass.color.set(p.btnFace);
        if (matByName.mat_ctrl_glow) {
            matByName.mat_ctrl_glow.color.set(g);
            setDayEmissive(matByName.mat_ctrl_glow, g, 0.35);
            setNightEmissive(matByName.mat_ctrl_glow, g, 1.55);
        }
        if (matByName.mat_ctrl_touchpad_decal) {
            setDayEmissive(matByName.mat_ctrl_touchpad_decal, g, 0.20);
            setNightEmissive(matByName.mat_ctrl_touchpad_decal, g, 0.95);
        }
        if (matByName.mat_dock_plaque_decal) {
            setDayEmissive(matByName.mat_dock_plaque_decal, g, 0.28);
            setNightEmissive(matByName.mat_dock_plaque_decal, g, 1.35);
        }
    });

    // ---- 1. Optional Sculpted Charging Dock Plinth ----
    if (hasChargingDock) {
        const dockBase = markNamedPart(makeMesh(
            'dock_plinth_base',
            makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.036 * S, 3, 2.6),
            matDock
        ));
        dockBase.position.set(0, L.dockH * 0.5 + 0.018 * S, -0.02 * S);
        animGroup.add(dockBase);

        const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (L.dockW * 0.40), 0.014 * S, -0.02 * S + sz * (L.dockD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const dockDeck = makeMesh(
            'dock_upper_deck',
            makeRoundedBox(L.dockW * 0.86, 0.052 * S, L.dockD * 0.74, 0.020 * S, 2, 2.55),
            matTrim
        );
        dockDeck.position.set(0, L.dockH + 0.032 * S, -0.03 * S);
        animGroup.add(dockDeck);

        const dockBridge = markNamedPart(makeMesh(
            'dock_cradle_bridge',
            makeRoundedBox(0.32 * W, 0.22 * S, 0.16 * S, 0.028 * S, 2, 2.5),
            matTrim
        ));
        dockBridge.position.set(0, L.dockH + 0.13 * S, -0.05 * S);
        animGroup.add(dockBridge);

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'r' : 'l';
            const cradleWing = makeMesh(
                `dock_cradle_wing_${sideTag}`,
                makeRoundedBox(0.14 * W, 0.14 * S, 0.24 * S, 0.024 * S, 2, 2.5),
                matShell
            );
            cradleWing.position.set(sx * (0.31 * W), L.dockH + 0.095 * S, 0.02 * S);
            cradleWing.rotation.set(-0.22, 0, sx * -0.18);
            animGroup.add(cradleWing);

            const pogoPin = makeMesh(
                `dock_pogo_pin_${sideTag}`,
                new THREE.CylinderGeometry(L.rPogo, L.rPogo * 1.15, 0.045 * S, 8),
                matBrass
            );
            pogoPin.position.set(sx * 0.045 * S, L.dockH + 0.245 * S, -0.045 * S);
            animGroup.add(pogoPin);
        }

        const dockLed = makeMesh(
            'dock_charge_led',
            makeRoundedBox(0.36 * W, 0.018 * S, 0.024 * S, 0.006 * S, 2, 2.4),
            matGlow,
            false
        );
        dockLed.position.set(0, L.dockH + 0.046 * S, L.dockD * 0.37 - 0.02 * S);
        animGroup.add(dockLed);

        const plaqueBezel = markNamedPart(makeMesh(
            'dock_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueBezel, dockBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matDockPlaque = makeCanvasDecal('mat_dock_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 38px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('PRO DOCK · 100%', 32, 66, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(32, 92, w * 0.62, 24);
            ctx2d.fillStyle = '#2A3342';
            ctx2d.fillRect(32 + w * 0.65, 92, w * 0.22, 24);
        }, {
            width: 512, height: 152,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('dock_plaque_face', plaqueBezel, matDockPlaque, [0.29 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const dockRearPort = makeMesh(
            'dock_rear_usbc',
            makeRecessedPanel(0.14 * S, 0.056 * S, 0.036 * S, 0.016 * S, 0.020 * S, 0.006 * S),
            matMetal
        );
        dockRearPort.rotation.y = Math.PI;
        dockRearPort.position.set(0, L.dockH * 0.5 + 0.018 * S, -0.02 * S - L.dockD * 0.5 + 0.006 * S);
        animGroup.add(dockRearPort);
    }

    // ---- 2. Main Controller Assembly (Showcase Tilt Sunk into Offset Group) ----
    const ctrlOffset = makeOffsetGroup(animGroup, 'controller_offset', {
        rot: [L.tiltRad, 0, 0],
        pos: [0, L.ctrlY, 0]
    });

    // Sculpted central hourglass chassis silhouette (extruded along Z)
    const bridgePts = [
        [-0.46 * W, 0.14 * S],
        [-0.36 * W, 0.235 * S],
        [-0.17 * W, 0.225 * S],
        [0.0, 0.215 * S],
        [0.17 * W, 0.225 * S],
        [0.36 * W, 0.235 * S],
        [0.46 * W, 0.14 * S],
        [0.49 * W, -0.02 * S],
        [0.37 * W, -0.175 * S],
        [0.21 * W, -0.195 * S],
        [0.09 * W, -0.155 * S],
        [-0.09 * W, -0.155 * S],
        [-0.21 * W, -0.195 * S],
        [-0.37 * W, -0.175 * S],
        [-0.49 * W, -0.02 * S]
    ];
    const bridgeGeo = makeBeveledExtrude(bridgePts, L.bodyD, 0.038 * S, {
        axis: 'z', cornerRadius: 0.045 * S, cornerSegments: 4, bevelSegments: 3, smoothBevel: true
    });
    const ctrlBody = markNamedPart(makeMesh('ctrl_main_chassis', bridgeGeo, matShell));
    ctrlOffset.add(ctrlBody);

    // Two-tone sculpted lower front faceplate shroud
    const faceplatePts = [
        [-0.29 * W, 0.01 * S],
        [-0.16 * W, 0.025 * S],
        [0.16 * W, 0.025 * S],
        [0.29 * W, 0.01 * S],
        [0.32 * W, -0.155 * S],
        [0.18 * W, -0.195 * S],
        [0.08 * W, -0.158 * S],
        [-0.08 * W, -0.158 * S],
        [-0.18 * W, -0.195 * S],
        [-0.32 * W, -0.155 * S]
    ];
    const faceplateGeo = makeBeveledExtrude(faceplatePts, 0.046 * S, 0.014 * S, {
        axis: 'z', cornerRadius: 0.032 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
    });
    const faceplate = markNamedPart(makeMesh('ctrl_faceplate_trim', faceplateGeo, matTrim));
    faceplate.position.set(0, 0, L.bodyD * 0.5 - 0.010 * S);
    ctrlOffset.add(faceplate);

    // Left & Right Ergonomic Sculpted Grips (Loft Surface + Knurled Rubber Sleeves)
    const gripStations = [
        { t: 0.0, profile: 'circle', scaleX: 0.105 * W, scaleY: 0.092 * S },
        { t: 0.25, profile: 'circle', scaleX: 0.118 * W, scaleY: 0.102 * S },
        { t: 0.58, profile: 'circle', scaleX: 0.098 * W, scaleY: 0.088 * S },
        { t: 0.85, profile: 'circle', scaleX: 0.072 * W, scaleY: 0.068 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.032 * W, scaleY: 0.032 * S }
    ];
    const rubberStations = [
        { t: 0.0, profile: 'circle', scaleX: 0.094 * W, scaleY: 0.084 * S },
        { t: 0.5, profile: 'circle', scaleX: 0.092 * W, scaleY: 0.082 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.066 * W, scaleY: 0.062 * S }
    ];
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'r' : 'l';
        const gripPath = [
            [sx * 0.36 * W, 0.04 * S, 0.0],
            [sx * 0.42 * W, -0.09 * S, -0.012 * S],
            [sx * 0.465 * W, -0.23 * S, -0.035 * S],
            [sx * 0.485 * W, -0.35 * S, -0.062 * S],
            [sx * 0.475 * W, -0.415 * S, -0.078 * S]
        ];
        const gripGeo = makeLoftSurface(gripPath, gripStations, {
            tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(14, 10), smoothCapNormals: true, normalHint: [0, 0, 1]
        });
        const gripMesh = markNamedPart(makeMesh(`ctrl_grip_${sideTag}`, gripGeo, matShell));
        ctrlOffset.add(gripMesh);

        const rubberPath = [
            [sx * 0.425 * W, -0.105 * S, -0.028 * S],
            [sx * 0.468 * W, -0.235 * S, -0.052 * S],
            [sx * 0.484 * W, -0.345 * S, -0.076 * S]
        ];
        const rubberGeo = makeLoftSurface(rubberPath, rubberStations, {
            tubularSeg: lodSeg(10, 8), radialSeg: lodSeg(12, 8), smoothCapNormals: true, normalHint: [0, 0, 1]
        });
        const rubberMesh = makeMesh(`ctrl_grip_rubber_${sideTag}`, rubberGeo, matRubber);
        ctrlOffset.add(rubberMesh);
    }

    // ---- 3. Front Face Controls (+Z Face) ----
    const frontZ = L.bodyD * 0.5 + 0.012 * S;

    // Capacitive Touchpad + Twin Lightbar Strips
    const touchRecess = markNamedPart(makeMesh(
        'ctrl_touchpad_housing',
        makeRecessedPanel(L.touchW + 0.03 * S, L.touchH + 0.026 * S, 0.040 * S, 0.016 * S, 0.018 * S, 0.006 * S),
        matTrim
    ));
    touchRecess.position.set(0, L.touchY, frontZ - 0.002 * S);
    ctrlOffset.add(touchRecess);

    const touchPlate = markNamedPart(makeMesh(
        'ctrl_touchpad_plate',
        makeRoundedBox(L.touchW, L.touchH, 0.026 * S, 0.012 * S, 2, 2.5),
        matShell
    ));
    touchPlate.position.set(0, L.touchY, frontZ + 0.010 * S);
    ctrlOffset.add(touchPlate);
    mountSurfaceDecal('ctrl_touchpad_face', touchPlate, matTouchDecal, [L.touchW * 0.88, L.touchH * 0.84], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: ctrlOffset
    });

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'r' : 'l';
        const lightbar = makeMesh(
            `ctrl_lightbar_${sideTag}`,
            makeRoundedBox(0.016 * S, L.touchH * 0.96, 0.022 * S, 0.006 * S, 2, 2.4),
            matGlow,
            false
        );
        lightbar.position.set(sx * (L.touchW * 0.5 + 0.016 * S), L.touchY, frontZ + 0.012 * S);
        lightbar.rotation.z = sx * 0.14;
        ctrlOffset.add(lightbar);

        const auxBtn = makeMesh(
            `ctrl_aux_btn_${sideTag}`,
            makeRoundedBox(0.022 * S, 0.056 * S, 0.026 * S, 0.008 * S, 2, 2.4),
            matMetal
        );
        auxBtn.position.set(sx * (L.touchW * 0.5 + 0.056 * S), L.touchY + 0.032 * S, frontZ + 0.010 * S);
        auxBtn.rotation.z = sx * -0.18;
        ctrlOffset.add(auxBtn);
    }

    // Center Home / Power Core Medallion (core_pivot with idleMotion) + Speaker Grille
    const homeBezel = makeMesh(
        'ctrl_home_bezel',
        new THREE.TorusGeometry(L.rHome, 0.009 * S, 8, 20),
        matMetal
    );
    homeBezel.position.set(0, -0.055 * S, frontZ + 0.022 * S);
    ctrlOffset.add(homeBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', ctrlOffset, [0, -0.055 * S, frontZ + 0.024 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rHome * 0.72, 0)));
    coreGemGeo.scale(1.0, 1.0, 0.45);
    corePivot.add(makeMesh('ctrl_home_core_gem', coreGemGeo, matGlow, false));

    const speakerPlate = makeMesh(
        'ctrl_speaker_grille',
        makeRoundedBox(0.092 * S, 0.038 * S, 0.018 * S, 0.008 * S, 2, 2.4),
        matRubber
    );
    speakerPlate.position.set(0, -0.118 * S, frontZ + 0.016 * S);
    ctrlOffset.add(speakerPlate);

    // Sculpted Cross D-Pad (Left Wing)
    const dpadDish = makeMesh(
        'ctrl_dpad_dish',
        new THREE.CylinderGeometry(L.rDpad * 1.12, L.rDpad * 1.18, 0.024 * S, lodSeg(18, 12)),
        matTrim
    );
    dpadDish.rotation.x = Math.PI * 0.5;
    dpadDish.position.set(L.dpadX, L.dpadY, frontZ + 0.004 * S);
    ctrlOffset.add(dpadDish);

    const dpA = 0.029 * S;
    const dpB = L.rDpad * 0.94;
    const dpadPts = [
        [-dpA, dpB], [dpA, dpB], [dpA, dpA], [dpB, dpA],
        [dpB, -dpA], [dpA, -dpA], [dpA, -dpB], [-dpA, -dpB],
        [-dpA, -dpA], [-dpB, -dpA], [-dpB, dpA], [-dpA, dpA]
    ];
    const dpadCross = markNamedPart(makeMesh(
        'ctrl_dpad_cross',
        makeBeveledExtrude(dpadPts, 0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }),
        matRubber
    ));
    dpadCross.position.set(L.dpadX, L.dpadY, frontZ + 0.016 * S);
    ctrlOffset.add(dpadCross);

    const dpadCenterDimple = makeMesh(
        'ctrl_dpad_dimple',
        new THREE.CylinderGeometry(0.016 * S, 0.020 * S, 0.012 * S, 10),
        matMetal
    );
    dpadCenterDimple.rotation.x = Math.PI * 0.5;
    dpadCenterDimple.position.set(L.dpadX, L.dpadY, frontZ + 0.034 * S);
    ctrlOffset.add(dpadCenterDimple);

    // 4 Glossy ABXY Action Buttons (Right Wing) with Circular Glyph Decals
    const btnCollarGeo = new THREE.CylinderGeometry(L.rBtn * 1.12, L.rBtn * 1.16, 0.024 * S, 14);
    const btnCapGeo = makeLatheProfile([
        [0, 0], [L.rBtn * 0.98, 0], [L.rBtn, 0.022 * S], [L.rBtn * 0.88, 0.032 * S], [0, 0.035 * S]
    ], lodSeg(16, 10));
    for (const def of btnGlyphDefs) {
        const bx = L.abxyX + def.dx * L.abxySpread;
        const by = L.abxyY + def.dy * L.abxySpread;

        const collar = makeMesh(`ctrl_btn_${def.id}_collar`, btnCollarGeo, matTrim);
        collar.rotation.x = Math.PI * 0.5;
        collar.position.set(bx, by, frontZ + 0.004 * S);
        ctrlOffset.add(collar);

        const cap = markNamedPart(makeMesh(`ctrl_btn_${def.id}`, btnCapGeo, matBtnCap));
        cap.rotation.x = Math.PI * 0.5;
        cap.position.set(bx, by, frontZ + 0.010 * S);
        ctrlOffset.add(cap);

        mountSurfaceDecal(`ctrl_btn_${def.id}_glyph`, cap, btnDecalMats[def.id], [L.rBtn * 1.56, L.rBtn * 1.56], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: ctrlOffset
        });
    }
    btnCollarGeo.dispose();
    btnCapGeo.dispose();

    // Twin Articulated Analog Thumbsticks (stick_l_pivot, stick_r_pivot)
    const stickDomeGeo = new THREE.SphereGeometry(L.rStickWell * 0.68, lodSeg(14, 10), lodSeg(10, 8));
    const stickShaftGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.022 * S, 0.056 * S],
        [L.rStickCap * 0.88, 0.068 * S], [L.rStickCap, 0.086 * S],
        [L.rStickCap * 0.84, 0.094 * S], [L.rStickCap * 0.52, 0.082 * S], [0, 0.080 * S]
    ], lodSeg(18, 12));
    const stickRingGeo = new THREE.TorusGeometry(L.rStickWell, 0.011 * S, 8, lodSeg(22, 14));
    const stickCapRingGeo = new THREE.TorusGeometry(L.rStickCap * 0.90, 0.008 * S, 8, lodSeg(18, 12));

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'r' : 'l';
        const sxPos = sx * L.stickX;

        const glideRing = makeMesh(`ctrl_stick_ring_${sideTag}`, stickRingGeo, matMetal);
        glideRing.position.set(sxPos, L.stickY, frontZ + 0.018 * S);
        ctrlOffset.add(glideRing);

        const stickPivot = markNamedPart(mountPivotAtLocal(`stick_${sideTag}_pivot`, ctrlOffset, [sxPos, L.stickY, frontZ - 0.004 * S], {
            role: 'thumbstick', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-28, 28], y: [-28, 28] }
        }));

        const dome = makeMesh(`ctrl_stick_dome_${sideTag}`, stickDomeGeo, matTrim);
        stickPivot.add(dome);

        const shaft = makeMesh(`ctrl_stick_cap_${sideTag}`, stickShaftGeo, matRubber);
        shaft.rotation.x = Math.PI * 0.5;
        shaft.position.set(0, 0, 0.012 * S);
        stickPivot.add(shaft);

        const capTrim = makeMesh(`ctrl_stick_trim_${sideTag}`, stickCapRingGeo, matMetal);
        capTrim.position.set(0, 0, 0.098 * S);
        stickPivot.add(capTrim);
    }
    stickDomeGeo.dispose();
    stickShaftGeo.dispose();
    stickRingGeo.dispose();
    stickCapRingGeo.dispose();

    // ---- 4. Top Shoulder Bumpers, Articulated Analog Triggers & Ports ----
    const usbcHousing = makeMesh(
        'ctrl_usbc_housing',
        makeRecessedPanel(0.11 * S, 0.036 * S, 0.052 * S, 0.014 * S, 0.018 * S, 0.005 * S, { upAxis: '+y' }),
        matMetal
    );
    usbcHousing.position.set(0, 0.222 * S, 0);
    ctrlOffset.add(usbcHousing);

    const audioJack = makeMesh(
        'ctrl_audio_jack',
        new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.028 * S, 10),
        matMetal
    );
    audioJack.position.set(0, -0.158 * S, 0);
    ctrlOffset.add(audioJack);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'r' : 'l';

        const bumper = markNamedPart(makeMesh(
            `ctrl_bumper_${sideTag}`,
            makeRoundedBox(0.22 * W, 0.044 * S, 0.088 * S, 0.016 * S, 2, 2.5),
            matTrim
        ));
        bumper.position.set(sx * 0.305 * W, 0.232 * S, 0.018 * S);
        bumper.rotation.z = sx * -0.16;
        ctrlOffset.add(bumper);

        const trigPivot = markNamedPart(mountPivotAtLocal(`trigger_${sideTag}_pivot`, ctrlOffset, [sx * 0.305 * W, 0.195 * S, -0.052 * S], {
            role: 'analog_trigger', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-26, 0] }
        }));
        const trigOffset = makeOffsetGroup(trigPivot, `trigger_${sideTag}_offset`, {
            rot: [0.22, 0, sx * -0.14],
            pos: [0, -0.022 * S, -0.042 * S]
        });
        const trigMesh = makeMesh(
            `ctrl_trigger_${sideTag}`,
            makeRoundedBox(0.165 * W, 0.095 * S, 0.072 * S, 0.020 * S, 2, 2.5),
            matMetal
        );
        trigOffset.add(trigMesh);

        const ctrlPogo = makeMesh(
            `ctrl_pogo_pad_${sideTag}`,
            new THREE.CylinderGeometry(L.rPogo * 1.2, L.rPogo * 1.2, 0.014 * S, 8),
            matBrass
        );
        ctrlPogo.position.set(sx * 0.045 * S, -0.158 * S, -0.018 * S);
        ctrlOffset.add(ctrlPogo);
    }

    // ---- 5. Rear Shell Detail (-Z Face: Spec Plate + Optional Pro Back Paddles) ----
    const rearZ = -L.bodyD * 0.5 - 0.010 * S;
    const rearBay = markNamedPart(makeMesh(
        'ctrl_rear_battery_bay',
        makeRecessedPanel(0.36 * W, 0.175 * S, 0.036 * S, 0.022 * S, 0.016 * S, 0.006 * S),
        matTrim
    ));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, 0.025 * S, rearZ + 0.004 * S);
    ctrlOffset.add(rearBay);

    const specPlate = makeMesh(
        'ctrl_rear_spec_plate',
        makeRoundedBox(0.28 * W, 0.118 * S, 0.016 * S, 0.006 * S, 2, 2.4),
        matTrim
    );
    specPlate.position.set(0, 0.025 * S, rearZ - 0.002 * S);
    ctrlOffset.add(specPlate);
    mountSurfaceDecal('ctrl_rear_spec_decal', specPlate, matRearSpecDecal, [0.25 * W, 0.102 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: ctrlOffset
    });

    const screwGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.014 * S, 8);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'r' : 'l';
        const screw = makeMesh(`ctrl_rear_screw_${sideTag}`, screwGeo, matBrass);
        screw.rotation.x = Math.PI * 0.5;
        screw.position.set(sx * 0.24 * W, -0.115 * S, rearZ + 0.006 * S);
        ctrlOffset.add(screw);
    }
    screwGeo.dispose();

    if (hasBackPaddles) {
        const paddleHub = markNamedPart(makeMesh(
            'ctrl_paddle_spine',
            makeRoundedBox(0.11 * W, 0.18 * S, 0.034 * S, 0.012 * S, 2, 2.5),
            matMetal
        ));
        paddleHub.position.set(0, -0.068 * S, rearZ - 0.012 * S);
        ctrlOffset.add(paddleHub);

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'r' : 'l';
            const upperPaddle = makeMesh(
                `ctrl_paddle_upper_${sideTag}`,
                makeRoundedBox(0.175 * W, 0.034 * S, 0.018 * S, 0.008 * S, 2, 2.4),
                matMetal
            );
            upperPaddle.position.set(sx * 0.125 * W, -0.028 * S, rearZ - 0.026 * S);
            upperPaddle.rotation.set(0, sx * -0.18, sx * -0.22);
            ctrlOffset.add(upperPaddle);

            const lowerPaddle = makeMesh(
                `ctrl_paddle_lower_${sideTag}`,
                makeRoundedBox(0.205 * W, 0.036 * S, 0.018 * S, 0.008 * S, 2, 2.4),
                matMetal
            );
            lowerPaddle.position.set(sx * 0.145 * W, -0.092 * S, rearZ - 0.028 * S);
            lowerPaddle.rotation.set(0, sx * -0.22, sx * -0.28);
            ctrlOffset.add(lowerPaddle);

            const lockRail = makeMesh(
                `ctrl_trigger_lock_rail_${sideTag}`,
                makeRoundedBox(0.064 * S, 0.026 * S, 0.022 * S, 0.006 * S, 2, 2.4),
                matRubber
            );
            lockRail.position.set(sx * 0.255 * W, 0.095 * S, rearZ - 0.004 * S);
            ctrlOffset.add(lockRail);

            const lockNub = makeMesh(
                `ctrl_trigger_lock_nub_${sideTag}`,
                makeRoundedBox(0.024 * S, 0.020 * S, 0.028 * S, 0.005 * S, 2, 2.4),
                matBrass
            );
            lockNub.position.set(sx * 0.268 * W, 0.095 * S, rearZ - 0.014 * S);
            ctrlOffset.add(lockNub);
        }
    }

    // ---- 6. Standard Showcase Socket & Analytical Collider ----
    addSocket('label_anchor', animGroup, [0, L.ctrlY + 0.34 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_controller_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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