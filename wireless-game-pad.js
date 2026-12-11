// Asset: wireless_game_pad | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'wireless_game_pad',
    name: 'Wireless Game Pad',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display', 'charging_dock'],
    sceneTags: ['gamepad', 'controller', 'wireless', 'gaming', 'electronics', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arctic_frost', options: ['arctic_frost', 'obsidian_pro', 'cyber_coral', 'retro_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyThickness: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.28, step: 0.03 },
        hasChargingDock: { type: 'boolean', group: 'structure', default: true },
        hasProPaddles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arctic Frost Pro', values: { colorway: 'arctic_frost', accentColor: '', bodyThickness: 0.22, hasChargingDock: true, hasProPaddles: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slim Mint Portable', values: { colorway: 'retro_mint', accentColor: '', bodyThickness: 0.16, hasChargingDock: false, hasProPaddles: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian Grand Edition', values: { colorway: 'obsidian_pro', accentColor: '#FF9E2C', bodyThickness: 0.28, hasChargingDock: true, hasProPaddles: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night RGB Telemetry', values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', bodyThickness: 0.22, hasChargingDock: true, hasProPaddles: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Cyber Coral Esports', values: { colorway: 'cyber_coral', accentColor: '#FF3B6B', bodyThickness: 0.25, hasChargingDock: false, hasProPaddles: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gaming_headset_stand', 'mechanical_rgb_keyboard', 'pro_esports_mouse', 'handheld_retro_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arctic_frost', 'obsidian_pro', 'cyber_coral', 'retro_mint'], 'arctic_frost');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyThickness = clamp(options.bodyThickness, 0.16, 0.28, 0.22);
    const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
    const hasProPaddles = options.hasProPaddles !== undefined ? Boolean(options.hasProPaddles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyThickness, hasChargingDock, hasProPaddles, nightMode, scale: S });

    const PALETTES = {
        arctic_frost: { body: '#EAEFF5', trim: '#252B36', rubber: '#1D222B', metal: '#B8C4D0', button: '#1E2530', dock: '#222731', glow: '#00E5FF' },
        obsidian_pro: { body: '#2C313C', trim: '#191D24', rubber: '#14171D', metal: '#8E99A8', button: '#3A4252', dock: '#1A1E26', glow: '#FF9E2C' },
        cyber_coral: { body: '#E85D68', trim: '#232733', rubber: '#1B1F29', metal: '#D4A24C', button: '#FFF6E5', dock: '#24222B', glow: '#FF3B6B' },
        retro_mint: { body: '#CBE6DB', trim: '#4A5568', rubber: '#333C4A', metal: '#B8C4D0', button: '#2F6FD6', dock: '#2C363F', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.arctic_frost;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const dockH = hasChargingDock ? 0.13 * S : 0;
    const padCenterY = hasChargingDock ? (dockH + 0.44 * S) : (0.39 * S);
    const bodyD = bodyThickness * S;
    const frontZ = bodyD * 0.5 + 0.022 * S;
    const backZ = -(bodyD * 0.5 + 0.022 * S);

    const L = strictLayout({
        S,
        dockW: 0.82 * S,
        dockH,
        dockD: 0.54 * S,
        padCenterY,
        padCenterZ: hasChargingDock ? 0.02 * S : 0,
        padTiltX: hasChargingDock ? -0.34 : -0.26,
        bodyW: 0.94 * S,
        bodyH: 0.50 * S,
        bodyD,
        frontZ,
        backZ,
        rStickWell: 0.088 * S,
        rStickCap: 0.068 * S,
        rButton: 0.036 * S,
        rButtonRing: 0.044 * S,
        rGuide: 0.048 * S,
        rPin: 0.011 * S,
        labelY: padCenterY + 0.44 * S
    });

    const matBody = makeMat('mat_pad_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.16
    });
    const matTrim = makeMat('mat_pad_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_pad_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_pad_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_pad_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matButton = makeMat('mat_pad_button', 'glass_clear', {
        color: pal.button, roughness: 0.10, metalness: 0.12, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08
    });
    const matDock = makeMat('mat_dock_plinth', 'secondary_trim', {
        color: pal.dock, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_pad_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matOled = makeCanvasDecal('mat_pad_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1018';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E6F1FF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('P1 · 2.4GHz', 36, 76, w - 180);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('98%', w - 36, 76, 120);
        for (let i = 0; i < 10; i++) {
            const bh = 24 + ((i * 19 + 13) % 52);
            ctx2d.fillStyle = i < 7 ? glowHex : '#2D3A4F';
            ctx2d.fillRect(36 + i * 44, h - 34 - bh, 28, bh);
        }
    }, {
        width: 512, height: 224, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matRearLabel = makeCanvasDecal('mat_pad_rear_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181D26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6C7A8E';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OPENPOLY PRO WIRELESS', w * 0.5, 56, w - 40);
        ctx2d.fillStyle = '#9AA6B8';
        ctx2d.font = '22px monospace';
        ctx2d.fillText('MODEL OP-WGP1 · 5V 1.5A · HALL-FX', w * 0.5, 104, w - 40);
        ctx2d.fillStyle = '#525964';
        for (let i = 0; i < 18; i++) {
            ctx2d.fillRect(48 + i * 22, 124, i % 3 === 0 ? 12 : 6, 22);
        }
    }, { width: 512, height: 168, transparent: false, roughness: 0.55, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arctic_frost;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pad_body) matByName.mat_pad_body.color.set(p.body);
        if (matByName.mat_pad_trim) matByName.mat_pad_trim.color.set(p.trim);
        if (matByName.mat_pad_rubber) matByName.mat_pad_rubber.color.set(p.rubber);
        if (matByName.mat_pad_metal) matByName.mat_pad_metal.color.set(p.metal);
        if (matByName.mat_pad_button) matByName.mat_pad_button.color.set(p.button);
        if (matByName.mat_dock_plinth) matByName.mat_dock_plinth.color.set(p.dock);
        if (matByName.mat_pad_glow) {
            matByName.mat_pad_glow.color.set(g);
            setDayEmissive(matByName.mat_pad_glow, g, 0.35);
            setNightEmissive(matByName.mat_pad_glow, g, 1.55);
        }
    });

    // ---- 1. Optional Weighted Charging Dock Pedestal ----
    const dockGroup = makeGroup('charging_dock_group');
    if (hasChargingDock) {
        const dockPlinth = markNamedPart(makeMesh(
            'dock_plinth',
            makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.036 * S, 3, 2.6),
            matDock
        ));
        dockPlinth.position.set(0, L.dockH * 0.5, 0);
        dockGroup.add(dockPlinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.022 * S, 0.11 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`dock_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.dockW * 0.40), 0.011 * S, sz * (L.dockD * 0.37));
                dockGroup.add(foot);
            }
        }
        footGeo.dispose();

        const dockAccentBar = makeMesh(
            'dock_status_lightbar',
            makeRoundedBox(0.46 * S, 0.016 * S, 0.026 * S, 0.005 * S, 2, 2.4),
            matGlow,
            false
        );
        dockAccentBar.position.set(0, L.dockH - 0.018 * S, L.dockD * 0.5 - 0.006 * S);
        dockGroup.add(dockAccentBar);

        const dockPlaqueHousing = markNamedPart(makeMesh(
            'dock_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.078 * S, 0.038 * S, 0.010 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(dockPlaqueHousing, dockPlinth, '+z', 0.010 * S, [0, -0.012 * S, 0], dockGroup);

        const matDockPlaque = makeCanvasDecal('mat_dock_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F141D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('RAPID DOCK', 34, 68, 250);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 30px monospace';
            ctx2d.textAlign = 'right';
            ctx2d.fillText('CHG · 98%', w - 34, 68, 175);
            ctx2d.fillStyle = '#2A3342';
            ctx2d.fillRect(34, 96, w - 68, 24);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(34, 96, (w - 68) * 0.92, 24);
        }, {
            width: 512, height: 148, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
        });
        mountSurfaceDecal('dock_plaque_face', dockPlaqueHousing, matDockPlaque, [0.31 * S, 0.056 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: dockGroup
        });

        const cradleDeck = makeMesh(
            'dock_cradle_deck',
            makeRoundedBox(0.50 * S, 0.14 * S, 0.28 * S, 0.030 * S, 2, 2.5),
            matTrim
        );
        cradleDeck.position.set(0, L.dockH + 0.055 * S, -0.02 * S);
        dockGroup.add(cradleDeck);

        const armGeo = makeRoundedBox(0.085 * S, 0.22 * S, 0.16 * S, 0.022 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            const arm = makeMesh(`dock_cradle_arm_${sx > 0 ? 'r' : 'l'}`, armGeo, matMetal);
            arm.position.set(sx * 0.18 * S, L.dockH + 0.14 * S, -0.03 * S);
            arm.rotation.x = -0.22;
            dockGroup.add(arm);
        }
        armGeo.dispose();

        const pinGeo = makeLatheProfile([[0, 0], [L.rPin, 0], [L.rPin, 0.036 * S], [L.rPin * 0.65, 0.048 * S], [0, 0.050 * S]], 10);
        for (const px of [-0.045 * S, 0, 0.045 * S]) {
            const pin = makeMesh(`dock_pogo_pin_${px < 0 ? 'l' : px > 0 ? 'r' : 'c'}`, pinGeo, matBrass);
            pin.position.set(px, L.dockH + 0.115 * S, 0.02 * S);
            dockGroup.add(pin);
        }
        pinGeo.dispose();

        const dockRearUsb = makeMesh(
            'dock_rear_usbc_bay',
            makeRecessedPanel(0.14 * S, 0.055 * S, 0.036 * S, 0.014 * S, 0.020 * S, 0.005 * S),
            matMetal
        );
        dockRearUsb.rotation.y = Math.PI;
        dockRearUsb.position.set(0, L.dockH * 0.5, -L.dockD * 0.5 + 0.012 * S);
        dockGroup.add(dockRearUsb);

        animGroup.add(dockGroup);
    }

    // ---- 2. Main Ergonomic Wireless Game Pad Assembly ----
    const padGroup = makeGroup('gamepad_body_group');
    padGroup.position.set(0, L.padCenterY, L.padCenterZ);
    padGroup.rotation.x = L.padTiltX;
    animGroup.add(padGroup);

    const chassisPts = [
        [-0.44 * S, 0.08 * S],
        [-0.36 * S, 0.24 * S],
        [-0.18 * S, 0.26 * S],
        [0.18 * S, 0.26 * S],
        [0.36 * S, 0.24 * S],
        [0.44 * S, 0.08 * S],
        [0.40 * S, -0.10 * S],
        [0.24 * S, -0.17 * S],
        [0.10 * S, -0.14 * S],
        [-0.10 * S, -0.14 * S],
        [-0.24 * S, -0.17 * S],
        [-0.40 * S, -0.10 * S]
    ];
    const mainChassis = markNamedPart(makeMesh(
        'gamepad_main_chassis',
        makeBeveledExtrude(chassisPts, L.bodyD, 0.028 * S, { cornerRadius: 0.055 * S, bevelSegments: 3, smoothBevel: true }),
        matBody
    ));
    padGroup.add(mainChassis);

    const chinPts = [
        [-0.28 * S, -0.02 * S],
        [0.28 * S, -0.02 * S],
        [0.24 * S, -0.155 * S],
        [0.09 * S, -0.125 * S],
        [-0.09 * S, -0.125 * S],
        [-0.24 * S, -0.155 * S]
    ];
    const frontChinTrim = markNamedPart(makeMesh(
        'gamepad_front_chin_trim',
        makeBeveledExtrude(chinPts, 0.032 * S, 0.008 * S, { cornerRadius: 0.030 * S, bevelSegments: 2, smoothBevel: true }),
        matTrim
    ));
    frontChinTrim.position.set(0, 0, L.frontZ - 0.012 * S);
    padGroup.add(frontChinTrim);

    // Sculpted Left & Right Ergonomic Handles + Rubberized Grip Wraps
    for (const sx of [-1, 1]) {
        const tag = sx < 0 ? 'l' : 'r';
        const gripPath = [
            [sx * 0.34 * S, 0.05 * S, 0.0 * S],
            [sx * 0.39 * S, -0.08 * S, -0.018 * S],
            [sx * 0.44 * S, -0.22 * S, -0.042 * S],
            [sx * 0.47 * S, -0.34 * S, -0.058 * S]
        ];
        const gripStations = [
            { t: 0.0, profile: 'circle', scaleX: 0.115 * S, scaleY: L.bodyD * 0.56 },
            { t: 0.35, profile: 'circle', scaleX: 0.108 * S, scaleY: L.bodyD * 0.54 },
            { t: 0.72, profile: 'circle', scaleX: 0.098 * S, scaleY: L.bodyD * 0.50 },
            { t: 1.0, profile: 'circle', scaleX: 0.068 * S, scaleY: L.bodyD * 0.36 }
        ];
        const handleMesh = markNamedPart(makeMesh(
            `gamepad_grip_${tag}`,
            makeLoftSurface(gripPath, gripStations, { tubularSeg: 14, radialSeg: 14, smoothCapNormals: true, normalHint: [sx, 0, 0] }),
            matBody
        ));
        padGroup.add(handleMesh);

        const wrapPath = [
            [sx * 0.405 * S, -0.07 * S, -0.024 * S],
            [sx * 0.452 * S, -0.21 * S, -0.048 * S],
            [sx * 0.475 * S, -0.31 * S, -0.060 * S]
        ];
        const wrapStations = [
            { t: 0.0, profile: 'circle', scaleX: 0.076 * S, scaleY: L.bodyD * 0.42 },
            { t: 0.5, profile: 'circle', scaleX: 0.082 * S, scaleY: L.bodyD * 0.44 },
            { t: 1.0, profile: 'circle', scaleX: 0.058 * S, scaleY: L.bodyD * 0.31 }
        ];
        const wrapMesh = makeMesh(
            `gamepad_grip_rubber_${tag}`,
            makeLoftSurface(wrapPath, wrapStations, { tubularSeg: 10, radialSeg: 12, smoothCapNormals: true, normalHint: [sx, 0, 0] }),
            matRubber
        );
        padGroup.add(wrapMesh);
    }

    // ---- 3. Central OLED Touchpad & RGB Lightbar ----
    const oledBay = markNamedPart(makeMesh(
        'gamepad_oled_touchpad',
        makeRecessedPanel(0.28 * S, 0.14 * S, 0.036 * S, 0.018 * S, 0.018 * S, 0.006 * S),
        matTrim
    ));
    oledBay.position.set(0, 0.135 * S, L.frontZ - 0.006 * S);
    padGroup.add(oledBay);

    mountSurfaceDecal('gamepad_oled_screen', oledBay, matOled, [0.228 * S, 0.096 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.016 * S, surfaceOffset: 0.0045 * S, parent: padGroup
    });

    const lightbar = markNamedPart(makeMesh(
        'gamepad_top_lightbar',
        makeRoundedBox(0.30 * S, 0.018 * S, 0.028 * S, 0.006 * S, 2, 2.4),
        matGlow,
        false
    ));
    lightbar.position.set(0, 0.222 * S, L.frontZ - 0.002 * S);
    padGroup.add(lightbar);

    // ---- 4. Twin Articulated Hall-Effect Thumbsticks ----
    const stickPositions = [
        { tag: 'l', x: -0.265 * S, y: 0.085 * S },
        { tag: 'r', x: 0.165 * S, y: -0.055 * S }
    ];
    const wellRingGeo = makeLatheProfile([
        [0, 0], [L.rStickWell, 0], [L.rStickWell, 0.018 * S],
        [L.rStickWell * 0.78, 0.022 * S], [L.rStickWell * 0.72, 0.008 * S], [0, 0.008 * S]
    ], 18);
    const stickStemGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.048 * S, 0.026 * S], [0.024 * S, 0.042 * S],
        [0.024 * S, 0.088 * S], [L.rStickCap, 0.104 * S], [L.rStickCap, 0.124 * S],
        [L.rStickCap * 0.82, 0.128 * S], [L.rStickCap * 0.50, 0.118 * S], [0, 0.114 * S]
    ], 18);
    const stickRimGeo = new THREE.TorusGeometry(L.rStickCap * 0.90, 0.009 * S, 8, 20);

    for (const st of stickPositions) {
        const ring = makeMesh(`stick_well_ring_${st.tag}`, wellRingGeo, matMetal);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(st.x, st.y, L.frontZ - 0.006 * S);
        padGroup.add(ring);

        const stickPivot = markNamedPart(mountPivotAtLocal(
            `stick_${st.tag}_pivot`,
            padGroup,
            [st.x, st.y, L.frontZ - 0.018 * S],
            { role: 'analog_stick', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-28, 28], z: [-28, 28] } }
        ));
        const stickMesh = makeMesh(`stick_cap_${st.tag}`, stickStemGeo, matRubber);
        stickMesh.rotation.x = Math.PI * 0.5;
        stickPivot.add(stickMesh);

        const stickRim = makeMesh(`stick_accent_rim_${st.tag}`, stickRimGeo, matGlow, false);
        stickRim.position.set(0, 0, 0.120 * S);
        stickPivot.add(stickRim);
    }
    wellRingGeo.dispose();
    stickStemGeo.dispose();
    stickRimGeo.dispose();

    // ---- 5. Sculpted 8-Way D-Pad (Lower-Left) ----
    const dpadX = -0.165 * S;
    const dpadY = -0.055 * S;
    const dpadDish = makeMesh(
        'gamepad_dpad_dish',
        makeLatheProfile([[0, 0], [0.088 * S, 0], [0.088 * S, 0.016 * S], [0.072 * S, 0.022 * S], [0, 0.012 * S]], 18),
        matTrim
    );
    dpadDish.rotation.x = Math.PI * 0.5;
    dpadDish.position.set(dpadX, dpadY, L.frontZ - 0.004 * S);
    padGroup.add(dpadDish);

    const a = 0.024 * S;
    const b = 0.072 * S;
    const dpadCrossPts = [
        [-a, b], [a, b], [a, a], [b, a], [b, -a], [a, -a],
        [a, -b], [-a, -b], [-a, -a], [-b, -a], [-b, a], [-a, a]
    ];
    const dpadCross = markNamedPart(makeMesh(
        'gamepad_dpad_cross',
        makeBeveledExtrude(dpadCrossPts, 0.026 * S, 0.006 * S, { cornerRadius: 0.006 * S, bevelSegments: 2, smoothBevel: true }),
        matMetal
    ));
    dpadCross.position.set(dpadX, dpadY, L.frontZ + 0.014 * S);
    padGroup.add(dpadCross);

    // ---- 6. Four Glossy ABXY Face Buttons (Upper-Right Diamond) ----
    const abxyX = 0.270 * S;
    const abxyY = 0.085 * S;
    const abxySpread = 0.078 * S;
    const btnRingGeo = makeLatheProfile([
        [0, 0], [L.rButtonRing, 0], [L.rButtonRing, 0.014 * S], [L.rButtonRing * 0.78, 0.018 * S], [0, 0.014 * S]
    ], 14);
    const btnCapGeo = makeLatheProfile([
        [0, 0], [L.rButton, 0], [L.rButton, 0.022 * S], [L.rButton * 0.80, 0.032 * S], [0, 0.036 * S]
    ], 14);
    const abxyOffsets = [
        { tag: 'n', dx: 0, dy: abxySpread },
        { tag: 's', dx: 0, dy: -abxySpread },
        { tag: 'w', dx: -abxySpread, dy: 0 },
        { tag: 'e', dx: abxySpread, dy: 0 }
    ];
    for (const bt of abxyOffsets) {
        const ring = makeMesh(`abxy_ring_${bt.tag}`, btnRingGeo, matMetal);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(abxyX + bt.dx, abxyY + bt.dy, L.frontZ - 0.004 * S);
        const cap = makeMesh(`abxy_btn_${bt.tag}`, btnCapGeo, matButton);
        cap.rotation.x = Math.PI * 0.5;
        cap.position.set(abxyX + bt.dx, abxyY + bt.dy, L.frontZ + 0.004 * S);
        padGroup.add(ring, cap);
    }
    btnRingGeo.dispose();
    btnCapGeo.dispose();

    // ---- 7. Central Guide Core Pivot + Menu / Share / Mute Micro-Controls ----
    const guideBezel = makeMesh(
        'gamepad_guide_bezel',
        makeLatheProfile([[0, 0], [L.rGuide, 0], [L.rGuide, 0.016 * S], [L.rGuide * 0.76, 0.020 * S], [0, 0.014 * S]], 16),
        matMetal
    );
    guideBezel.rotation.x = Math.PI * 0.5;
    guideBezel.position.set(0, -0.028 * S, L.frontZ - 0.002 * S);
    padGroup.add(guideBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', padGroup, [0, -0.028 * S, L.frontZ + 0.016 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0.003 * S, bobHz: 0.8 }
    }));
    const coreGem = makeMesh(
        'gamepad_guide_core_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))),
        matGlow,
        false
    );
    coreGem.scale.set(1, 1, 0.55);
    corePivot.add(coreGem);

    const auxBtnGeo = makeRoundedBox(0.024 * S, 0.052 * S, 0.024 * S, 0.009 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const auxBtn = makeMesh(`gamepad_aux_btn_${sx < 0 ? 'share' : 'menu'}`, auxBtnGeo, matMetal);
        auxBtn.position.set(sx * 0.165 * S, 0.145 * S, L.frontZ + 0.004 * S);
        padGroup.add(auxBtn);
    }
    auxBtnGeo.dispose();

    const muteBtn = makeMesh('gamepad_mute_btn', makeRoundedBox(0.046 * S, 0.016 * S, 0.020 * S, 0.005 * S, 2, 2.4), matRubber);
    muteBtn.position.set(0, -0.095 * S, L.frontZ + 0.004 * S);
    padGroup.add(muteBtn);

    // ---- 8. Top Shoulder Bumpers (L1/R1), Articulated Adaptive Triggers (L2/R2) & USB-C Port ----
    const bumperPts = [
        [-0.125 * S, -0.022 * S], [0.125 * S, -0.022 * S],
        [0.115 * S, 0.026 * S], [-0.115 * S, 0.026 * S]
    ];
    const bumperGeo = makeBeveledExtrude(bumperPts, 0.068 * S, 0.010 * S, { cornerRadius: 0.014 * S, bevelSegments: 2, smoothBevel: true });
    const triggerPts = [
        [0, 0], [0.068 * S, -0.012 * S], [0.092 * S, -0.082 * S],
        [0.052 * S, -0.095 * S], [0.012 * S, -0.045 * S]
    ];
    const triggerGeo = makeBeveledExtrude(triggerPts, 0.145 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2, smoothBevel: true });

    for (const sx of [-1, 1]) {
        const tag = sx < 0 ? 'l' : 'r';
        const bumper = markNamedPart(makeMesh(`gamepad_bumper_${tag}`, bumperGeo, matMetal));
        bumper.position.set(sx * 0.255 * S, 0.255 * S, 0.020 * S);
        bumper.rotation.z = -sx * 0.14;
        padGroup.add(bumper);

        const triggerPivot = markNamedPart(mountPivotAtLocal(
            `trigger_${tag}_pivot`,
            padGroup,
            [sx * 0.255 * S, 0.235 * S, -0.045 * S],
            { role: 'analog_trigger', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-24, 0] } }
        ));
        const trigMesh = makeMesh(`gamepad_trigger_${tag}`, triggerGeo, matRubber);
        trigMesh.rotation.y = Math.PI;
        triggerPivot.add(trigMesh);
    }
    bumperGeo.dispose();
    triggerGeo.dispose();

    const topUsbBay = makeMesh(
        'gamepad_top_usbc_port',
        makeRecessedPanel(0.095 * S, 0.036 * S, 0.042 * S, 0.012 * S, 0.018 * S, 0.005 * S, { upAxis: '+y' }),
        matMetal
    );
    topUsbBay.position.set(0, 0.255 * S, -0.008 * S);
    padGroup.add(topUsbBay);

    // ---- 9. Back-3/4 Industrial Detail (Rear Spec Bay, Fasteners & Optional Pro Paddles) ----
    const rearBay = markNamedPart(makeMesh(
        'gamepad_rear_spec_bay',
        makeRecessedPanel(0.30 * S, 0.14 * S, 0.032 * S, 0.016 * S, 0.016 * S, 0.005 * S),
        matTrim
    ));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, 0.065 * S, L.backZ + 0.006 * S);
    padGroup.add(rearBay);

    mountSurfaceDecal('gamepad_rear_spec_label', rearBay, matRearLabel, [0.245 * S, 0.094 * S], {
        face: '-z', insideRecess: true, recessDepth: 0.014 * S, surfaceOffset: 0.0045 * S, parent: padGroup
    });

    const screwGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.012 * S, 8);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const screw = makeMesh(`gamepad_rear_screw_${sx < 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
            screw.rotation.x = Math.PI * 0.5;
            screw.position.set(sx * 0.23 * S, 0.06 * S + sy * 0.105 * S, L.backZ + 0.004 * S);
            padGroup.add(screw);
        }
    }
    screwGeo.dispose();

    if (hasProPaddles) {
        const paddlePts = [
            [0, -0.018 * S], [0.155 * S, -0.032 * S],
            [0.165 * S, 0.012 * S], [0, 0.022 * S]
        ];
        const paddleGeo = makeBeveledExtrude(paddlePts, 0.018 * S, 0.005 * S, { cornerRadius: 0.006 * S, bevelSegments: 2, smoothBevel: true });
        const lockGeo = makeRoundedBox(0.038 * S, 0.062 * S, 0.024 * S, 0.007 * S, 2, 2.4);

        for (const sx of [-1, 1]) {
            const tag = sx < 0 ? 'l' : 'r';
            for (const [idx, py] of [0.02 * S, -0.065 * S].entries()) {
                const paddle = makeMesh(`gamepad_pro_paddle_${tag}_${idx + 1}`, paddleGeo, matMetal);
                paddle.position.set(sx * 0.135 * S, py, L.backZ - 0.014 * S);
                paddle.rotation.y = sx > 0 ? 0.22 : (Math.PI - 0.22);
                paddle.rotation.z = -sx * (idx === 0 ? 0.12 : 0.26);
                padGroup.add(paddle);
            }
            const trigLock = makeMesh(`gamepad_trigger_stop_${tag}`, lockGeo, matBrass);
            trigLock.position.set(sx * 0.285 * S, 0.145 * S, L.backZ - 0.006 * S);
            padGroup.add(trigLock);
        }
        paddleGeo.dispose();
        lockGeo.dispose();
    }

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('label_anchor', animGroup, [0, L.labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(padGroup, { name: 'col_gamepad_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasChargingDock) {
        addAutoCollider(dockGroup, { name: 'col_charging_dock', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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