// Asset: precision_blade_trimmer | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted cordless precision T-blade trimmer with skeletonized rotary drive neck, OLED readout, optional charging dock & snap-on guide comb.

export const meta = {
    id: 'precision_blade_trimmer',
    name: 'Precision T-Blade Trimmer',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_hero', 'grooming_tool'],
    sceneTags: ['ecommerce', 'product', 'trimmer', 'grooming', 'barber', 'metal', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_gold', options: ['obsidian_gold', 'titanium_cobalt', 'emerald_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeWidth: { type: 'number', group: 'proportion', default: 0.42, min: 0.34, max: 0.52, step: 0.04 },
        hasChargingDock: { type: 'boolean', group: 'structure', default: true },
        hasGuideComb: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Gold Detailer',
            values: { colorway: 'obsidian_gold', accentColor: '', bladeWidth: 0.42, hasChargingDock: true, hasGuideComb: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Travel Trimmer',
            values: { colorway: 'titanium_cobalt', accentColor: '', bladeWidth: 0.34, hasChargingDock: false, hasGuideComb: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Master Barber Pro Kit',
            values: { colorway: 'emerald_brass', accentColor: '', bladeWidth: 0.52, hasChargingDock: true, hasGuideComb: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Charging Dock',
            values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', bladeWidth: 0.44, hasChargingDock: true, hasGuideComb: false, nightMode: true, scale: 1.02 }
        },
        alt_silhouette: {
            label: 'Guarded Precision Trimmer',
            values: { colorway: 'titanium_cobalt', accentColor: '#FF9E2C', bladeWidth: 0.46, hasChargingDock: false, hasGuideComb: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cordless_hair_dryer', 'electric_sonic_toothbrush', 'rotary_foil_shaver', 'usb_charging_dock_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeCogPoints, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_gold', 'titanium_cobalt', 'emerald_brass'], 'obsidian_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeWidth = clamp(options.bladeWidth, 0.34, 0.52, 0.42);
    const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
    const hasGuideComb = options.hasGuideComb !== undefined ? Boolean(options.hasGuideComb) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeWidth, hasChargingDock, hasGuideComb, nightMode, scale: S });

    const PALETTES = {
        obsidian_gold: { body: '#2B3038', grip: '#1D2127', blade: '#D4A24C', trim: '#C89B4B', dock: '#22262E', glow: '#FF9E2C' },
        titanium_cobalt: { body: '#B8C4D0', grip: '#2C333E', blade: '#DCE4EC', trim: '#2F6FD6', dock: '#252B36', glow: '#00E5FF' },
        emerald_brass: { body: '#285C47', grip: '#1F2624', blade: '#D6AC5B', trim: '#C99642', dock: '#232826', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const dockHVal = hasChargingDock ? 0.16 * S : 0;
    const bodyBaseYVal = hasChargingDock ? 0.135 * S : 0.028 * S;
    const bodyHVal = 0.78 * S;
    const neckHVal = 0.135 * S;
    const bodyTopYVal = bodyBaseYVal + bodyHVal;
    const headPivotYVal = bodyTopYVal + neckHVal;
    const L = strictLayout({
        S,
        dockW: 0.54 * S,
        dockH: dockHVal,
        dockD: 0.48 * S,
        bodyBaseY: bodyBaseYVal,
        bodyH: bodyHVal,
        bodyTopY: bodyTopYVal,
        rBodyBot: 0.118 * S,
        rBodyMid: 0.146 * S,
        rBodyWaist: 0.132 * S,
        rBodyTop: 0.128 * S,
        bodyDepthScale: 0.88,
        neckH: neckHVal,
        neckY: bodyTopYVal + neckHVal * 0.48,
        headPivotY: headPivotYVal,
        headPivotZ: 0.012 * S,
        bladeW: bladeWidth * S,
        bladeD: 0.165 * S,
        bladeThick: 0.022 * S,
        rBtn: 0.036 * S,
        rScrew: 0.016 * S,
        rCore: 0.044 * S
    });

    const matBody = makeMat('mat_trimmer_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.38, hdrMetalness: 0.74, hdrClearcoat: 0.48, microKind: 'panel_lines'
    });
    const matGrip = makeMat('mat_trimmer_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matBlade = makeMat('mat_trimmer_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94, microKind: 'metal'
    });
    const matTrim = makeMat('mat_trimmer_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90
    });
    const matDock = makeMat('mat_trimmer_dock', 'secondary_trim', {
        color: pal.dock, roughness: 0.82, metalness: 0.05, microKind: 'rubber'
    });
    const matDark = makeMat('mat_trimmer_dark', 'secondary_trim', {
        color: '#191D24', roughness: 0.78, metalness: 0.08
    });
    const matGuardGlass = makeMat('mat_trimmer_guard', 'glass_clear', {
        color: '#8DA4B8', roughness: 0.11, metalness: 0.08, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_trimmer_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_trimmer_body) matByName.mat_trimmer_body.color.set(p.body);
        if (matByName.mat_trimmer_grip) matByName.mat_trimmer_grip.color.set(p.grip);
        if (matByName.mat_trimmer_blade) matByName.mat_trimmer_blade.color.set(p.blade);
        if (matByName.mat_trimmer_trim) matByName.mat_trimmer_trim.color.set(p.trim);
        if (matByName.mat_trimmer_dock) matByName.mat_trimmer_dock.color.set(p.dock);
        if (matByName.mat_trimmer_glow) {
            matByName.mat_trimmer_glow.color.set(g);
            setDayEmissive(matByName.mat_trimmer_glow, g, 0.35);
            setNightEmissive(matByName.mat_trimmer_glow, g, 1.45);
        }
    });

    const segRound = lodSeg(24, 14);

    if (hasChargingDock) {
        const dockBase = markNamedPart(makeMesh(
            'trimmer_dock_base',
            makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.048 * S, 3, roleProfile.smoothness),
            matDock
        ));
        dockBase.position.set(0, L.dockH * 0.5, 0);
        animGroup.add(dockBase);

        const dockTrim = makeMesh(
            'trimmer_dock_trim_ring',
            makeRoundedBox(L.dockW * 0.88, 0.024 * S, L.dockD * 0.86, 0.012 * S, 2, roleProfile.smoothness),
            matTrim
        );
        dockTrim.position.set(0, L.dockH + 0.004 * S, 0);
        animGroup.add(dockTrim);

        const dockCradle = makeMesh(
            'trimmer_dock_cradle_well',
            makeRecessedPanel(L.rBodyBot * 2.45, 0.046 * S, L.rBodyBot * 2.20, 0.028 * S, 0.032 * S, 0.008 * S, { upAxis: '+y' }),
            matDark
        );
        dockCradle.position.set(0, L.dockH + 0.008 * S, 0);
        animGroup.add(dockCradle);

        const dockLed = makeMesh(
            'trimmer_dock_led_strip',
            makeRoundedBox(L.dockW * 0.44, 0.014 * S, 0.018 * S, 0.005 * S, 2, 2.4),
            matGlow,
            false
        );
        dockLed.position.set(0, L.dockH * 0.80, L.dockD * 0.5 - 0.002 * S);
        animGroup.add(dockLed);

        const footGeo = makeRoundedBox(0.088 * S, 0.022 * S, 0.088 * S, 0.008 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`trimmer_dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
                foot.position.set(sx * L.dockW * 0.36, 0.011 * S, sz * L.dockD * 0.35);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh(
            'trimmer_dock_plaque_bezel',
            makeRoundedBox(0.28 * S, 0.074 * S, 0.034 * S, 0.010 * S, 2, 2.6),
            matTrim
        ));
        mountOnBounds(plaqueBezel, dockBase, '+z', 0.010 * S, [0, -0.012 * S, 0], animGroup);

        const matPlaqueDecal = makeCanvasDecal('mat_trimmer_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#10141C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F4F7FA';
            ctx2d.font = 'bold 44px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PRO T-BLADE 7200', w * 0.5, h * 0.38, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('ZERO-GAP TITANIUM', w * 0.5, h * 0.72, w - 64);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('trimmer_dock_plaque_face', plaqueBezel, matPlaqueDecal, [0.24 * S, 0.056 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const dockUsb = makeMesh(
            'trimmer_dock_usb_port',
            makeRecessedPanel(0.095 * S, 0.052 * S, 0.028 * S, 0.012 * S, 0.016 * S, 0.005 * S),
            matDark
        );
        dockUsb.rotation.y = Math.PI;
        dockUsb.position.set(0, L.dockH * 0.42, -L.dockD * 0.5 + 0.006 * S);
        animGroup.add(dockUsb);
    }

    const handleProfile = [
        [0, L.bodyBaseY],
        [L.rBodyBot * 0.84, L.bodyBaseY],
        [L.rBodyBot, L.bodyBaseY + 0.025 * S],
        [L.rBodyBot * 1.04, L.bodyBaseY + L.bodyH * 0.16],
        [L.rBodyMid, L.bodyBaseY + L.bodyH * 0.42],
        [L.rBodyWaist, L.bodyBaseY + L.bodyH * 0.72],
        [L.rBodyTop, L.bodyBaseY + L.bodyH * 0.94],
        [L.rBodyTop * 0.86, L.bodyTopY],
        [0, L.bodyTopY]
    ];
    const handleShell = markNamedPart(makeMesh(
        'trimmer_handle_shell',
        makeLatheProfile(handleProfile, segRound, [1.0, 1.0, L.bodyDepthScale], 38),
        matBody
    ));
    animGroup.add(handleShell);

    const heelCapProfile = [
        [0, L.bodyBaseY - 0.022 * S],
        [L.rBodyBot * 0.82, L.bodyBaseY - 0.022 * S],
        [L.rBodyBot * 1.02, L.bodyBaseY - 0.004 * S],
        [L.rBodyBot * 1.04, L.bodyBaseY + 0.036 * S],
        [0, L.bodyBaseY + 0.036 * S]
    ];
    const heelCap = markNamedPart(makeMesh(
        'trimmer_heel_cap',
        makeLatheProfile(heelCapProfile, segRound, [1.0, 1.0, L.bodyDepthScale], 34),
        matTrim
    ));
    animGroup.add(heelCap);

    const pinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.022 * S, 8);
    for (const sx of [-1, 1]) {
        const pin = makeMesh(`trimmer_charge_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBlade);
        pin.position.set(sx * 0.036 * S, L.bodyBaseY - 0.018 * S, -0.024 * S);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    const hangLoop = makeMesh(
        'trimmer_hang_loop',
        makeTaperedTube([
            [-0.034 * S, L.bodyBaseY + 0.008 * S, -L.rBodyBot * L.bodyDepthScale + 0.012 * S],
            [-0.028 * S, L.bodyBaseY - 0.008 * S, -L.rBodyBot * L.bodyDepthScale - 0.028 * S],
            [0, L.bodyBaseY - 0.012 * S, -L.rBodyBot * L.bodyDepthScale - 0.036 * S],
            [0.028 * S, L.bodyBaseY - 0.008 * S, -L.rBodyBot * L.bodyDepthScale - 0.028 * S],
            [0.034 * S, L.bodyBaseY + 0.008 * S, -L.rBodyBot * L.bodyDepthScale + 0.012 * S]
        ], 0.010 * S, 12, 8),
        matTrim
    );
    animGroup.add(hangLoop);

    const gripProfile = [
        [0, L.bodyBaseY + L.bodyH * 0.18],
        [L.rBodyMid * 0.98, L.bodyBaseY + L.bodyH * 0.18],
        [L.rBodyMid * 1.055, L.bodyBaseY + L.bodyH * 0.24],
        [L.rBodyMid * 1.065, L.bodyBaseY + L.bodyH * 0.45],
        [L.rBodyWaist * 1.075, L.bodyBaseY + L.bodyH * 0.68],
        [L.rBodyWaist * 1.02, L.bodyBaseY + L.bodyH * 0.72],
        [0, L.bodyBaseY + L.bodyH * 0.72]
    ];
    const gripSleeve = markNamedPart(makeMesh(
        'trimmer_grip_sleeve',
        makeLatheProfile(gripProfile, segRound, [1.0, 1.0, L.bodyDepthScale], 32),
        matGrip
    ));
    animGroup.add(gripSleeve);

    for (const sx of [-1, 1]) {
        const sideRail = makeMesh(
            `trimmer_side_rail_${sx > 0 ? 'l' : 'r'}`,
            makeTaperedTube([
                [sx * (L.rBodyBot * 0.99), L.bodyBaseY + L.bodyH * 0.12, 0.014 * S],
                [sx * (L.rBodyMid * 1.05), L.bodyBaseY + L.bodyH * 0.44, 0.016 * S],
                [sx * (L.rBodyWaist * 1.05), L.bodyBaseY + L.bodyH * 0.72, 0.014 * S],
                [sx * (L.rBodyTop * 0.98), L.bodyBaseY + L.bodyH * 0.92, 0.010 * S]
            ], [0.012 * S, 0.016 * S, 0.015 * S, 0.012 * S], 14, 8, { profile: 'd_trim', aspect: 1.35 }),
            matTrim
        );
        animGroup.add(sideRail);
    }

    const frontFaceZ = L.rBodyMid * L.bodyDepthScale;
    const panelY = L.bodyBaseY + L.bodyH * 0.56;
    const frontPanel = markNamedPart(makeMesh(
        'trimmer_front_panel_bezel',
        makeRoundedBox(0.145 * S, 0.34 * S, 0.056 * S, 0.018 * S, 3, 2.6),
        matBody
    ));
    frontPanel.position.set(0, panelY, frontFaceZ - 0.008 * S);
    animGroup.add(frontPanel);

    const oledRecess = makeMesh(
        'trimmer_oled_recess',
        makeRecessedPanel(0.106 * S, 0.142 * S, 0.024 * S, 0.012 * S, 0.014 * S, 0.005 * S),
        matDark
    );
    oledRecess.position.set(0, panelY - 0.068 * S, frontFaceZ + 0.014 * S);
    animGroup.add(oledRecess);

    const matOledDecal = makeCanvasDecal('mat_trimmer_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#090D14';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 92px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('98%', w * 0.5, h * 0.32, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('7200 RPM', w * 0.5, h * 0.58, w - 64);
        for (let i = 0; i < 5; i++) {
            ctx2d.fillStyle = i < 4 ? glowHex : '#283240';
            ctx2d.fillRect(62 + i * 78, h * 0.74, 58, 36);
        }
    }, {
        width: 512, height: 512, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('trimmer_oled_screen', oledRecess, matOledDecal, [0.082 * S, 0.112 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, insideRecess: true, recessDepth: 0.012 * S, parent: animGroup
    });

    const btnY = panelY + 0.082 * S;
    const btnZ = frontFaceZ + 0.020 * S;
    const powerRingGeo = new THREE.TorusGeometry(L.rBtn * 1.12, 0.0075 * S, 8, 20);
    const powerRing = makeMesh('trimmer_power_ring', powerRingGeo, matGlow, false);
    powerRing.position.set(0, btnY, btnZ + 0.004 * S);
    animGroup.add(powerRing);
    powerRingGeo.dispose();

    const powerBtn = markNamedPart(makeMesh(
        'trimmer_power_button',
        makeLatheProfile([
            [0, -0.012 * S],
            [L.rBtn, -0.012 * S],
            [L.rBtn * 0.94, 0.010 * S],
            [L.rBtn * 0.62, 0.013 * S],
            [0, 0.008 * S]
        ], 16, null, 30),
        matTrim
    ));
    powerBtn.rotation.x = Math.PI * 0.5;
    powerBtn.position.set(0, btnY, btnZ + 0.005 * S);
    animGroup.add(powerBtn);

    const rearFaceZ = -L.rBodyMid * L.bodyDepthScale;
    const rearVentY = L.bodyBaseY + L.bodyH * 0.52;
    const rearVent = makeMesh(
        'trimmer_rear_vent_recess',
        makeRecessedPanel(0.115 * S, 0.24 * S, 0.036 * S, 0.016 * S, 0.022 * S, 0.006 * S),
        matDark
    );
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, rearVentY, rearFaceZ + 0.008 * S);
    animGroup.add(rearVent);

    const louverGeo = makeRoundedBox(0.082 * S, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`trimmer_rear_louver_${i + 1}`, louverGeo, matTrim);
        louver.position.set(0, rearVentY - 0.068 * S + i * 0.045 * S, rearFaceZ - 0.002 * S);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const neckCollar = markNamedPart(makeMesh(
        'trimmer_neck_collar',
        makeLatheProfile([
            [0, L.bodyTopY - 0.016 * S],
            [L.rBodyTop * 1.03, L.bodyTopY - 0.016 * S],
            [L.rBodyTop * 1.05, L.bodyTopY + 0.016 * S],
            [L.rBodyTop * 0.86, L.bodyTopY + 0.032 * S],
            [0, L.bodyTopY + 0.032 * S]
        ], segRound, [1.0, 1.0, L.bodyDepthScale], 32),
        matTrim
    ));
    animGroup.add(neckCollar);

    for (const sx of [-1, 1]) {
        const yoke = makeStrutBetween(
            `trimmer_neck_yoke_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.rBodyTop * 0.66), L.bodyTopY + 0.012 * S, -0.008 * S],
            [sx * (L.bladeW * 0.28), L.headPivotY + 0.006 * S, L.headPivotZ - 0.008 * S],
            [0.024 * S, 0.019 * S],
            matTrim,
            { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
        );
        markNamedPart(yoke);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.neckY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const driveShaft = makeMesh(
        'trimmer_drive_shaft',
        makeLatheProfile([
            [0, -L.neckH * 0.56],
            [0.024 * S, -L.neckH * 0.56],
            [0.024 * S, L.neckH * 0.56],
            [0, L.neckH * 0.56]
        ], 14, null, 30),
        matBlade
    );
    const driveCog = makeMesh(
        'trimmer_drive_flywheel',
        bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rCore, L.rCore * 0.72, 0.48), 0.028 * S, 0.004 * S, { axis: 'y', bevelSegments: 2 })),
        matGlow,
        false
    );
    corePivot.add(driveShaft, driveCog);

    const bladeHeadPivot = markNamedPart(mountPivotAtLocal('blade_head_pivot', animGroup, [0, L.headPivotY, L.headPivotZ], {
        role: 'blade_hinge',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-10, 40] }
    }));
    const bladeHeadOffset = makeOffsetGroup(bladeHeadPivot, 'blade_head_offset', { rot: [0.16, 0, 0] });

    const headBlock = markNamedPart(makeMesh(
        'trimmer_blade_mount_block',
        makeRoundedBox(L.bladeW * 0.66, 0.072 * S, 0.135 * S, 0.018 * S, 3, roleProfile.smoothness),
        matBody
    ));
    headBlock.position.set(0, 0.022 * S, -0.018 * S);
    bladeHeadOffset.add(headBlock);

    const tensionBridge = makeMesh(
        'trimmer_tension_bridge',
        makeRoundedBox(L.bladeW * 0.52, 0.036 * S, 0.034 * S, 0.008 * S, 2, 2.5),
        matTrim
    );
    tensionBridge.position.set(0, 0.026 * S, -0.088 * S);
    bladeHeadOffset.add(tensionBridge);

    const halfBW = L.bladeW * 0.5;
    const tBasePts = [
        [-halfBW * 0.52, -L.bladeD * 0.50],
        [halfBW * 0.52, -L.bladeD * 0.50],
        [halfBW * 0.58, -L.bladeD * 0.12],
        [halfBW, -L.bladeD * 0.04],
        [halfBW, L.bladeD * 0.34],
        [-halfBW, L.bladeD * 0.34],
        [-halfBW, -L.bladeD * 0.04],
        [-halfBW * 0.58, -L.bladeD * 0.12]
    ];
    const tBladeBase = markNamedPart(makeMesh(
        'trimmer_t_blade_base',
        bakeConvexEdgeHighlight(makeBeveledExtrude(tBasePts, L.bladeThick, 0.004 * S, { axis: 'y', bevelSegments: 2, cornerRadius: 0.008 * S })),
        matBlade
    ));
    tBladeBase.position.set(0, 0.056 * S, 0.022 * S);
    bladeHeadOffset.add(tBladeBase);

    const toothCount = Math.max(9, Math.round(bladeWidth * 32));
    const teethW = L.bladeW * 0.96;
    const toothStep = teethW / toothCount;
    const toothPts = [[-teethW * 0.5, 0]];
    for (let i = 0; i < toothCount; i++) {
        const x0 = -teethW * 0.5 + i * toothStep;
        toothPts.push([x0 + toothStep * 0.18, 0.048 * S]);
        toothPts.push([x0 + toothStep * 0.52, 0.048 * S]);
        toothPts.push([x0 + toothStep * 0.72, 0.006 * S]);
    }
    toothPts.push([teethW * 0.5, 0]);
    const stationaryTeeth = markNamedPart(makeMesh(
        'trimmer_t_blade_teeth',
        bakeConvexEdgeHighlight(makeBeveledExtrude(toothPts, 0.011 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 })),
        matBlade
    ));
    stationaryTeeth.position.set(0, 0.056 * S, 0.022 * S + L.bladeD * 0.30);
    bladeHeadOffset.add(stationaryTeeth);

    const bladeOscPivot = markNamedPart(mountPivotAtLocal('blade_oscillator_pivot', bladeHeadOffset, [0, 0.072 * S, 0.024 * S], {
        role: 'blade_oscillator',
        kind: 'prismatic_slide',
        axes: ['x'],
        limitsMeters: { x: [-0.010 * S, 0.010 * S] }
    }));
    const cutterW = L.bladeW * 0.88;
    const cutterCount = Math.max(7, toothCount - 2);
    const cutterStep = cutterW / cutterCount;
    const cutterPts = [[-cutterW * 0.5, -0.055 * S], [cutterW * 0.5, -0.055 * S], [cutterW * 0.5, 0]];
    for (let i = cutterCount - 1; i >= 0; i--) {
        const x0 = -cutterW * 0.5 + i * cutterStep;
        cutterPts.push([x0 + cutterStep * 0.72, 0.004 * S]);
        cutterPts.push([x0 + cutterStep * 0.52, 0.036 * S]);
        cutterPts.push([x0 + cutterStep * 0.18, 0.036 * S]);
    }
    cutterPts.push([-cutterW * 0.5, 0]);
    const cutterBar = markNamedPart(makeMesh(
        'trimmer_cutter_bar',
        bakeConvexEdgeHighlight(makeBeveledExtrude(cutterPts, 0.012 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 })),
        matTrim
    ));
    cutterBar.position.set(0, 0, L.bladeD * 0.24);
    bladeOscPivot.add(cutterBar);

    const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.018 * S, 6);
    for (const sx of [-1, 1]) {
        const screw = makeMesh(`trimmer_blade_screw_${sx > 0 ? 'l' : 'r'}`, screwGeo, matDark);
        screw.position.set(sx * (L.bladeW * 0.22), 0.072 * S, 0.002 * S);
        bladeHeadOffset.add(screw);
    }
    screwGeo.dispose();

    if (hasGuideComb) {
        const combClip = markNamedPart(makeMesh(
            'trimmer_guide_comb_clip',
            makeRoundedBox(L.bladeW * 1.06, 0.052 * S, L.bladeD * 0.76, 0.014 * S, 2, 2.5),
            matGuardGlass,
            false
        ));
        combClip.position.set(0, 0.068 * S, 0.022 * S);
        bladeHeadOffset.add(combClip);

        const tineCount = 7;
        for (let i = 0; i < tineCount; i++) {
            const frac = tineCount > 1 ? (i / (tineCount - 1)) - 0.5 : 0;
            const tx = frac * L.bladeW * 0.90;
            const tine = makeMesh(
                `trimmer_guide_comb_tine_${i + 1}`,
                makeTaperedTube([
                    [tx, 0.048 * S, 0.012 * S],
                    [tx, 0.052 * S, L.bladeD * 0.64],
                    [tx, 0.088 * S, L.bladeD * 0.72],
                    [tx, 0.104 * S, 0.044 * S]
                ], [0.009 * S, 0.008 * S, 0.007 * S, 0.008 * S], 10, 6),
                matGuardGlass,
                false
            );
            bladeHeadOffset.add(tine);
        }
    }

    addSocket('label_anchor', animGroup, [0, L.headPivotY + 0.22 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', animGroup, [0, L.bodyBaseY + L.bodyH * 0.44, 0], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_trimmer_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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