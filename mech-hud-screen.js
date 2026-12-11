// Asset: mech_hud_screen | Pack: cockpit_driver_pack | OpenPoly3D V1.0 Recipe
// Archetype: #3 fps_cockpit | Rig: fps_rig | Pivot: camera-origin (-Z forward, locked)

export const meta = {
    id: 'mech_hud_screen',
    name: 'Mech HUD Screen',
    pack: 'cockpit_driver_pack',
    archetype: 'fps_cockpit',
    rigClass: 'fps_rig',
    pivot: 'camera-origin',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '-Z', upAxis: '+Y' },
    affordances: ['first_person_cockpit', 'mech_hud_screen', 'mfd_telemetry', 'tactical_controls'],
    sceneTags: ['mech', 'hud', 'cockpit', 'screen', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 155, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_cobalt', options: ['vanguard_cobalt', 'hazard_amber', 'obsidian_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        consoleWidth: { type: 'number', group: 'proportion', default: 0.88, min: 0.74, max: 1.04, step: 0.04 },
        screenCount: { type: 'select', group: 'structure', default: 'triple_mfd', options: ['single_core', 'triple_mfd', 'panoramic_wing'] },
        hasCombinerGlass: { type: 'boolean', group: 'structure', default: true },
        throttleTilt: { type: 'number', group: 'state', default: 0.12, min: -0.25, max: 0.35, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Triple HUD',
            values: { colorway: 'vanguard_cobalt', accentColor: '', consoleWidth: 0.88, screenCount: 'triple_mfd', hasCombinerGlass: true, throttleTilt: 0.12, nightMode: false }
        },
        compact_min: {
            label: 'Compact Recon Core',
            values: { colorway: 'obsidian_crimson', accentColor: '', consoleWidth: 0.74, screenCount: 'single_core', hasCombinerGlass: false, throttleTilt: -0.15, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Panoramic Command',
            values: { colorway: 'hazard_amber', accentColor: '', consoleWidth: 1.04, screenCount: 'panoramic_wing', hasCombinerGlass: true, throttleTilt: 0.28, nightMode: false }
        },
        night_or_state: {
            label: 'Night Ops Backlit HUD',
            values: { colorway: 'obsidian_crimson', accentColor: '#00E5FF', consoleWidth: 0.92, screenCount: 'triple_mfd', hasCombinerGlass: true, throttleTilt: 0.20, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Brow Panoramic',
            values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', consoleWidth: 0.82, screenCount: 'panoramic_wing', hasCombinerGlass: false, throttleTilt: 0.0, nightMode: false }
        }
    },
    relatedAssets: ['mech_pilot_hands', 'mech_joy_throttle', 'mech_radar_dome', 'scifi_energy_cell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_cobalt', 'hazard_amber', 'obsidian_crimson'], 'vanguard_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const consoleWidth = clamp(options.consoleWidth, 0.74, 1.04, 0.88);
    const screenCount = pick(options.screenCount, ['single_core', 'triple_mfd', 'panoramic_wing'], 'triple_mfd');
    const hasCombinerGlass = options.hasCombinerGlass !== undefined ? Boolean(options.hasCombinerGlass) : true;
    const throttleTilt = clamp(options.throttleTilt, -0.25, 0.35, 0.12);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, consoleWidth, screenCount, hasCombinerGlass, throttleTilt, nightMode });

    const PALETTES = {
        vanguard_cobalt: { hull: '#385278', bezel: '#272D36', metal: '#B4C0CC', grip: '#1F242C', brass: '#D4A24C', glow: '#00E5FF', warn: '#FF9E2C' },
        hazard_amber: { hull: '#D99429', bezel: '#2A2D34', metal: '#ABB6C2', grip: '#1E2128', brass: '#C87D32', glow: '#FF9E2C', warn: '#FF4B4B' },
        obsidian_crimson: { hull: '#313742', bezel: '#1D2129', metal: '#8E99A6', grip: '#181B22', brass: '#C93B4B', glow: '#FF3B6B', warn: '#FFB020' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        consoleW: consoleWidth,
        halfW: consoleWidth * 0.5,
        dashY: -0.35,
        dashZ: -0.71,
        dashH: 0.125,
        dashD: 0.22,
        apronY: -0.335,
        apronZ: -0.49,
        apronW: consoleWidth * 0.68,
        apronH: 0.055,
        apronD: 0.19,
        browY: -0.025,
        browZ: -0.62,
        browW: consoleWidth * 0.84,
        browH: 0.044,
        browD: 0.20,
        mfdY: -0.155,
        mfdZ: -0.545,
        mfdW: 0.275,
        mfdH: 0.185,
        mfdD: 0.044,
        wingW: 0.195,
        wingH: 0.155,
        wingD: 0.040,
        wingX: 0.258 + (consoleWidth - 0.88) * 0.28,
        wingZ: -0.505,
        auxW: 0.115,
        auxH: 0.145,
        auxD: 0.036,
        auxX: 0.422 + (consoleWidth - 0.88) * 0.44,
        auxZ: -0.425,
        controlY: -0.325,
        controlZ: -0.345,
        throttleX: -(consoleWidth * 0.36),
        stickX: consoleWidth * 0.36,
        combinerY: 0.015,
        combinerZ: -0.565,
        combinerW: 0.22,
        combinerH: 0.14
    });

    const matHull = makeMat('mat_hud_hull', 'primary_surface', { color: pal.hull, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines' });
    const matBezel = makeMat('mat_hud_bezel', 'secondary_trim', { color: pal.bezel, roughness: 0.82, metalness: 0.04, microKind: 'rubber' });
    const matMetal = makeMat('mat_hud_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal' });
    const matGrip = makeMat('mat_hud_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'knurled_grip' });
    const matBrass = makeMat('mat_hud_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matGlass = makeMat('mat_hud_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_hud_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matWarn = makeMat('mat_hud_warn', 'emissive_core', {
        color: pal.warn, roughness: 0.16, metalness: 0.08,
        emissive: pal.warn, emissiveIntensity: nightMode ? 1.25 : 0.35,
        dayEmissive: pal.warn, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.warn, nightEmissiveIntensity: 1.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hud_hull) matByName.mat_hud_hull.color.set(p.hull);
        if (matByName.mat_hud_bezel) matByName.mat_hud_bezel.color.set(p.bezel);
        if (matByName.mat_hud_metal) matByName.mat_hud_metal.color.set(p.metal);
        if (matByName.mat_hud_grip) matByName.mat_hud_grip.color.set(p.grip);
        if (matByName.mat_hud_brass) matByName.mat_hud_brass.color.set(p.brass);
        if (matByName.mat_hud_glow) {
            matByName.mat_hud_glow.color.set(g);
            setDayEmissive(matByName.mat_hud_glow, g, 0.40);
            setNightEmissive(matByName.mat_hud_glow, g, 1.45);
        }
        if (matByName.mat_hud_warn) {
            matByName.mat_hud_warn.color.set(p.warn);
            setDayEmissive(matByName.mat_hud_warn, p.warn, 0.35);
            setNightEmissive(matByName.mat_hud_warn, p.warn, 1.25);
        }
    });

    // ---- 1. Primary Cockpit Console Deck, Apron & Armored Glare Shield ----
    const consoleGroup = markNamedPart(makeGroup('cockpit_console_group'));
    animGroup.add(consoleGroup);

    const dashDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.dashH, L.dashD, 0.020, 2, 2.45));
    const dashDeck = markNamedPart(makeMesh('dash_main_deck', dashDeckGeo, matHull));
    dashDeck.position.set(0, L.dashY, L.dashZ);
    dashDeck.userData.aoOccluder = false;
    consoleGroup.add(dashDeck);
    dashDeckGeo.dispose();

    const lowerSubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW * 0.88, 0.068, L.dashD * 0.86, 0.014, 2, 2.4));
    const lowerSub = makeMesh('dash_lower_chassis', lowerSubGeo, matBezel);
    lowerSub.position.set(0, L.dashY - L.dashH * 0.5 - 0.022, L.dashZ - 0.012);
    consoleGroup.add(lowerSub);
    lowerSubGeo.dispose();

    const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.014, 2, 2.45));
    const switchApron = markNamedPart(makeMesh('dash_switch_apron', apronGeo, matBezel));
    switchApron.position.set(0, L.apronY, L.apronZ);
    switchApron.rotation.x = 0.20;
    switchApron.userData.aoOccluder = false;
    consoleGroup.add(switchApron);
    apronGeo.dispose();

    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.browW, L.browH, L.browD, 0.016, 2, 2.5));
    const glareShield = markNamedPart(makeMesh('dash_glare_shield', browGeo, matHull));
    glareShield.position.set(0, L.browY, L.browZ);
    glareShield.rotation.x = -0.06;
    glareShield.userData.aoOccluder = false;
    consoleGroup.add(glareShield);
    browGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.34, 0.16, 0.012, 2, 2.4));
    const boltGeo = makeFaceted(makeLatheProfile([[0, 0], [0.013, 0], [0.013, 0.008], [0.009, 0.012], [0, 0.012]], 6));
    boltGeo.rotateX(Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'r' ? 1 : -1;
        const cheek = markNamedPart(makeMesh(`cockpit_cheek_${side}`, cheekGeo, matHull));
        cheek.position.set(sgn * (L.browW * 0.47), -0.185, L.browZ - 0.04);
        cheek.rotation.z = sgn * -0.10;
        cheek.userData.aoOccluder = false;
        consoleGroup.add(cheek);

        makeStrutBetween(
            `canopy_strut_${side}`,
            [sgn * (L.halfW * 0.88), L.dashY + 0.03, L.dashZ + 0.04],
            [sgn * (L.browW * 0.46), L.browY - 0.01, L.browZ + 0.02],
            [0.018, 0.015], matMetal, { parent: consoleGroup, embed: 0.018 }
        );

        const browBolt = makeMesh(`brow_bolt_${side}`, boltGeo, matMetal);
        browBolt.position.set(sgn * (L.browW * 0.42), L.browY + 0.002, L.browZ + L.browD * 0.5 + 0.002);
        consoleGroup.add(browBolt);

        const deckBolt = makeMesh(`deck_bolt_${side}`, boltGeo, matBrass);
        deckBolt.position.set(sgn * (L.apronW * 0.44), L.apronY + 0.015, L.apronZ + L.apronD * 0.46);
        consoleGroup.add(deckBolt);
    }
    cheekGeo.dispose();
    boltGeo.dispose();

    // ---- 2. Rear Armored Heatsinks & Conduit Cables (Back-3/4 & Top-Down Detail) ----
    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.075, 0.036, 0.006, 1, 2.3));
    for (const side of ['l', 'r']) {
        const sgn = side === 'r' ? 1 : -1;
        const heatsink = makeMesh(`rear_heatsink_${side}`, finGeo, matMetal);
        heatsink.position.set(sgn * (L.halfW * 0.48), L.dashY + 0.012, L.dashZ - L.dashD * 0.5 - 0.008);
        consoleGroup.add(heatsink);

        const cablePts = [
            [sgn * 0.09, L.mfdY - 0.02, L.mfdZ - L.mfdD * 0.5],
            [sgn * 0.14, L.mfdY - 0.07, L.dashZ - 0.02],
            [sgn * 0.22, L.dashY + 0.03, L.dashZ - 0.04],
            [sgn * 0.24, L.dashY - 0.02, L.dashZ - L.dashD * 0.42]
        ];
        const cableGeo = makeTaperedTube(cablePts, [0.013, 0.013, 0.014, 0.015], 12, 8);
        const cable = makeMesh(`rear_cable_${side}`, cableGeo, matGrip);
        consoleGroup.add(cable);
        cableGeo.dispose();
    }
    finGeo.dispose();

    // ---- 3. Primary Center MFD Screen & Dynamic Wing / Panoramic MFDs ----
    const mfdCenterHousing = markNamedPart(makeMesh(
        'mfd_center_housing',
        makeRecessedPanel(L.mfdW, L.mfdH, L.mfdD, 0.018, 0.016, 0.006),
        matBezel
    ));
    mfdCenterHousing.position.set(0, L.mfdY, L.mfdZ);
    mfdCenterHousing.rotation.x = -0.14;
    mfdCenterHousing.userData.aoOccluder = false;
    consoleGroup.add(mfdCenterHousing);

    const matCenterScreen = makeCanvasDecal('mat_mfd_center_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0B121B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 5;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.30)';
        ctx.lineWidth = 2;
        for (let gx = 64; gx < w; gx += 64) {
            ctx.beginPath(); ctx.moveTo(gx, 16); ctx.lineTo(gx, h - 16); ctx.stroke();
        }
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.52, 58, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5 - 86, h * 0.52); ctx.lineTo(w * 0.5 - 32, h * 0.52);
        ctx.moveTo(w * 0.5 + 32, h * 0.52); ctx.lineTo(w * 0.5 + 86, h * 0.52);
        ctx.moveTo(w * 0.5, h * 0.52 - 74); ctx.lineTo(w * 0.5, h * 0.52 - 26);
        ctx.stroke();
        ctx.fillStyle = pal.warn;
        ctx.fillRect(30, 56, 76, 18);
        ctx.fillStyle = glowHex;
        ctx.fillRect(30, 86, 102, 16);
        ctx.fillRect(30, 114, 88, 16);
        ctx.fillRect(w - 122, 56, 92, 18);
        ctx.fillRect(w - 104, 86, 74, 16);
        ctx.fillStyle = '#E8F7FF';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('MECH-01 // TARGET LOCK', 28, 40, w - 56);
        ctx.font = 'bold 16px monospace';
        ctx.fillText('ALT 042M   VEL 18KPH   CORE 98%', 28, h - 26, w - 56);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('mfd_center_screen', mfdCenterHousing, matCenterScreen, [L.mfdW - 0.042, L.mfdH - 0.042], {
        face: '+z', insideRecess: true, surfaceOffset: 0.0045, parent: consoleGroup
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'r' ? 1 : -1;
        makeStrutBetween(
            `mfd_center_mount_${side}`,
            [sgn * 0.085, L.dashY + 0.03, L.dashZ + 0.06],
            [sgn * 0.085, L.mfdY - 0.03, L.mfdZ - 0.015],
            0.014, matMetal, { parent: consoleGroup, embed: 0.016 }
        );
    }

    if (screenCount === 'triple_mfd' || screenCount === 'panoramic_wing') {
        const matWingLeftScreen = makeCanvasDecal('mat_mfd_left_screen', (ctx, w, h) => {
            ctx.fillStyle = '#0D141F';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = glowHex;
            ctx.lineWidth = 5;
            ctx.strokeRect(12, 12, w - 24, h - 24);
            ctx.fillStyle = '#E8F7FF';
            ctx.font = 'bold 20px monospace';
            ctx.fillText('REACTOR & ARMOR', 26, 42, w - 52);
            const bars = [0.88, 0.94, 0.72, 0.96, 0.81];
            bars.forEach((v, idx) => {
                ctx.fillStyle = idx === 2 ? pal.warn : glowHex;
                ctx.fillRect(32 + idx * 44, h - 38 - v * 140, 28, v * 140);
            });
            ctx.strokeStyle = glowHex;
            ctx.lineWidth = 6;
            ctx.beginPath(); ctx.arc(w - 115, h * 0.56, 56, 0, Math.PI * 1.65); ctx.stroke();
        }, {
            width: 512, height: 256, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
        });

        const matWingRightScreen = makeCanvasDecal('mat_mfd_right_screen', (ctx, w, h) => {
            ctx.fillStyle = '#0D141F';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = glowHex;
            ctx.lineWidth = 5;
            ctx.strokeRect(12, 12, w - 24, h - 24);
            ctx.fillStyle = '#E8F7FF';
            ctx.font = 'bold 20px monospace';
            ctx.fillText('RADAR // ORDNANCE', 26, 42, w - 52);
            ctx.strokeStyle = glowHex;
            ctx.lineWidth = 3;
            [28, 56, 84].forEach((rad) => {
                ctx.beginPath(); ctx.arc(130, h * 0.56, rad, 0, Math.PI * 2); ctx.stroke();
            });
            ctx.fillStyle = pal.warn;
            ctx.beginPath(); ctx.arc(166, h * 0.44, 9, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = glowHex;
            ctx.fillRect(256, 74, 210, 24);
            ctx.fillRect(256, 114, 170, 24);
            ctx.fillStyle = pal.warn;
            ctx.fillRect(256, 154, 130, 24);
        }, {
            width: 512, height: 256, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
        });

        for (const side of ['l', 'r']) {
            const sgn = side === 'r' ? 1 : -1;
            const wingHousing = markNamedPart(makeMesh(
                `mfd_wing_${side}_housing`,
                makeRecessedPanel(L.wingW, L.wingH, L.wingD, 0.015, 0.014, 0.005),
                matBezel
            ));
            wingHousing.position.set(sgn * L.wingX, L.mfdY - 0.006, L.wingZ);
            wingHousing.rotation.set(-0.12, -sgn * 0.34, 0);
            wingHousing.userData.aoOccluder = false;
            consoleGroup.add(wingHousing);

            mountSurfaceDecal(
                `mfd_wing_${side}_screen`,
                wingHousing,
                side === 'l' ? matWingLeftScreen : matWingRightScreen,
                [L.wingW - 0.036, L.wingH - 0.036],
                { face: '+z', insideRecess: true, surfaceOffset: 0.0045, parent: consoleGroup }
            );

            makeStrutBetween(
                `mfd_wing_arm_${side}`,
                [sgn * (L.mfdW * 0.44), L.mfdY - 0.01, L.mfdZ - 0.018],
                [sgn * (L.wingX - 0.035), L.mfdY - 0.01, L.wingZ - 0.018],
                0.012, matMetal, { parent: consoleGroup, embed: 0.015 }
            );
        }
    }

    if (screenCount === 'panoramic_wing') {
        const matAuxScreen = makeCanvasDecal('mat_mfd_aux_screen', (ctx, w, h) => {
            ctx.fillStyle = '#0B111A';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = glowHex;
            ctx.lineWidth = 6;
            ctx.strokeRect(14, 14, w - 28, h - 28);
            ctx.fillStyle = '#E8F7FF';
            ctx.font = 'bold 22px monospace';
            ctx.fillText('AUX SYS', 28, 48, w - 56);
            for (let i = 0; i < 6; i++) {
                ctx.fillStyle = i === 4 ? pal.warn : glowHex;
                ctx.fillRect(32, 74 + i * 26, (w - 80) * (0.45 + ((i * 37) % 50) / 100), 16);
            }
        }, {
            width: 256, height: 256, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });

        for (const side of ['l', 'r']) {
            const sgn = side === 'r' ? 1 : -1;
            const auxHousing = markNamedPart(makeMesh(
                `mfd_aux_${side}_housing`,
                makeRecessedPanel(L.auxW, L.auxH, L.auxD, 0.013, 0.012, 0.004),
                matBezel
            ));
            auxHousing.position.set(sgn * L.auxX, L.mfdY - 0.012, L.auxZ);
            auxHousing.rotation.set(-0.10, -sgn * 0.56, 0);
            auxHousing.userData.aoOccluder = false;
            consoleGroup.add(auxHousing);

            mountSurfaceDecal(`mfd_aux_${side}_screen`, auxHousing, matAuxScreen, [L.auxW - 0.030, L.auxH - 0.030], {
                face: '+z', insideRecess: true, surfaceOffset: 0.0045, parent: consoleGroup
            });

            makeStrutBetween(
                `mfd_aux_arm_${side}`,
                [sgn * (L.wingX + 0.065), L.mfdY - 0.015, L.wingZ - 0.012],
                [sgn * (L.auxX - 0.025), L.mfdY - 0.015, L.auxZ - 0.012],
                0.010, matMetal, { parent: consoleGroup, embed: 0.014 }
            );
        }
    }

    // ---- 4. Overhead Holographic HUD Combiner / Sensor Bar (`hud_group`) ----
    const hudGroup = markNamedPart(mountPivotAtLocal('hud_group', animGroup, [0, L.combinerY, L.combinerZ], {
        role: 'hud_combiner', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 15] }
    }));

    const projGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.044, 0.11, 0.012, 2, 2.45));
    const hudProjector = markNamedPart(makeMesh('hud_projector_housing', projGeo, matBezel));
    hudProjector.position.set(0, -0.024, -0.012);
    hudProjector.userData.aoOccluder = false;
    hudGroup.add(hudProjector);
    projGeo.dispose();

    const lensGeo = makeLatheProfile([[0, 0], [0.026, 0], [0.024, 0.014], [0, 0.014]], 14);
    const hudLens = makeMesh('hud_projector_lens', lensGeo, matGlow);
    hudLens.position.set(0, -0.004, -0.008);
    hudGroup.add(hudLens);
    lensGeo.dispose();

    if (hasCombinerGlass) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'r' ? 1 : -1;
            makeStrutBetween(
                `hud_combiner_strut_${side}`,
                [sgn * 0.072, -0.016, -0.010],
                [sgn * (L.combinerW * 0.48), L.combinerH * 0.45, 0.018],
                0.009, matMetal, { parent: hudGroup, embed: 0.015 }
            );
        }

        const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.combinerW, L.combinerH, 0.016, 0.014, 0.008, 0.004));
        const combinerFrame = markNamedPart(makeMesh('hud_combiner_frame', frameGeo, matMetal));
        combinerFrame.position.set(0, L.combinerH * 0.5 + 0.012, 0.016);
        combinerFrame.rotation.x = -0.22;
        combinerFrame.userData.aoOccluder = false;
        hudGroup.add(combinerFrame);
        frameGeo.dispose();

        const glassGeo = makeRoundedBox(L.combinerW - 0.026, L.combinerH - 0.026, 0.006, 0.002, 1, 2.2);
        const combinerGlass = markNamedPart(makeMesh('hud_combiner_glass', glassGeo, matGlass, false));
        combinerGlass.position.set(0, L.combinerH * 0.5 + 0.012, 0.017);
        combinerGlass.rotation.x = -0.22;
        combinerGlass.userData.aoOccluder = false;
        hudGroup.add(combinerGlass);
        glassGeo.dispose();

        const matReticle = makeCanvasDecal('mat_hud_reticle', (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            ctx.strokeStyle = glowHex;
            ctx.lineWidth = 6;
            ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, 48, 0, Math.PI * 2); ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(w * 0.5 - 92, h * 0.5); ctx.lineTo(w * 0.5 - 56, h * 0.5);
            ctx.moveTo(w * 0.5 + 56, h * 0.5); ctx.lineTo(w * 0.5 + 92, h * 0.5);
            ctx.moveTo(w * 0.5 - 120, 42); ctx.lineTo(w * 0.5 + 120, 42);
            ctx.stroke();
            ctx.fillStyle = glowHex;
            ctx.font = 'bold 20px monospace';
            ctx.fillText('HDG 274   LOCK', w * 0.5 - 86, 30, 180);
            ctx.fillStyle = pal.warn;
            ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, 7, 0, Math.PI * 2); ctx.fill();
        }, {
            width: 512, height: 256, transparent: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
        });
        mountSurfaceDecal('hud_combiner_reticle', combinerGlass, matReticle, [L.combinerW - 0.036, L.combinerH - 0.036], {
            face: '+z', surfaceOffset: 0.0045, parent: hudGroup
        });
    } else {
        const capBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.022, 0.048, 0.006, 2, 2.4));
        const sensorBar = makeMesh('hud_sensor_bar', capBarGeo, matMetal);
        sensorBar.position.set(0, 0.004, -0.012);
        hudGroup.add(sensorBar);
        capBarGeo.dispose();
    }

    // ---- 5. Lower Switch Bank, Rotary Dials & Eject Guard ----
    const rockerGeo = makeRoundedBox(0.022, 0.018, 0.030, 0.004, 1, 2.3);
    const dialGeo = makeLatheProfile([[0, 0], [0.020, 0], [0.020, 0.016], [0.016, 0.022], [0, 0.022]], 12);
    for (let i = 0; i < 4; i++) {
        const sx = -0.075 + i * 0.050;
        const sw = makeMesh(`tactical_switch_${i + 1}`, rockerGeo, i === 3 ? matWarn : matGlow);
        sw.position.set(sx, L.apronY + 0.032, L.apronZ + 0.012);
        sw.rotation.x = 0.20;
        consoleGroup.add(sw);
    }
    for (const side of ['l', 'r']) {
        const sgn = side === 'r' ? 1 : -1;
        const dial = makeMesh(`tactical_dial_${side}`, dialGeo, matMetal);
        dial.position.set(sgn * (L.apronW * 0.34), L.apronY + 0.024, L.apronZ - 0.016);
        dial.rotation.x = 0.20;
        consoleGroup.add(dial);
    }
    const guardGeo = makeTaperedTube([[-0.032, 0, 0], [-0.032, 0.026, 0], [0.032, 0.026, 0], [0.032, 0, 0]], 0.0045, 12, 8);
    const ejectGuard = makeMesh('eject_guard_bar', guardGeo, matBrass);
    ejectGuard.position.set(0, L.apronY + 0.022, L.apronZ - 0.045);
    ejectGuard.rotation.x = 0.20;
    consoleGroup.add(ejectGuard);
    rockerGeo.dispose(); dialGeo.dispose(); guardGeo.dispose();

    // ---- 6. Articulated Left Throttle Quadrant (`lever_pivot`) ----
    const leverBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.064, 0.16, 0.014, 2, 2.45));
    const leverBase = markNamedPart(makeMesh('throttle_quadrant_base', leverBaseGeo, matBezel));
    leverBase.position.set(L.throttleX, L.controlY - 0.018, L.controlZ);
    consoleGroup.add(leverBase);
    leverBaseGeo.dispose();

    makeStrutBetween(
        'throttle_mount_arm',
        [L.throttleX + 0.03, L.dashY - 0.01, L.dashZ + 0.08],
        [L.throttleX + 0.01, L.controlY - 0.02, L.controlZ - 0.04],
        0.016, matMetal, { parent: consoleGroup, embed: 0.016 }
    );

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.throttleX, L.controlY, L.controlZ], {
        role: 'throttle_lever', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 35] }
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [throttleTilt, 0, 0] });

    const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.095, 0.026, 0.006, 2, 2.4));
    const leverArm = makeMesh('throttle_lever_arm', leverArmGeo, matMetal);
    leverArm.position.set(0, 0.044, 0);
    const leverHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096, 0.036, 0.044, 0.012, 2, 2.55));
    const leverHandle = markNamedPart(makeMesh('throttle_lever_handle', leverHandleGeo, matGrip));
    leverHandle.position.set(0, 0.092, 0);
    const leverLedGeo = makeRoundedBox(0.034, 0.010, 0.012, 0.003, 1, 2.3);
    const leverLed = makeMesh('throttle_lever_led', leverLedGeo, matGlow);
    leverLed.position.set(0, 0.110, 0.010);
    leverOffset.add(leverArm, leverHandle, leverLed);
    leverArmGeo.dispose(); leverHandleGeo.dispose(); leverLedGeo.dispose();

    // ---- 7. Articulated Right HOTAS Mech Stick (`steering_pivot`) ----
    const stickBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.064, 0.145, 0.014, 2, 2.45));
    const stickBase = markNamedPart(makeMesh('mech_stick_base', stickBaseGeo, matBezel));
    stickBase.position.set(L.stickX, L.controlY - 0.018, L.controlZ);
    consoleGroup.add(stickBase);
    stickBaseGeo.dispose();

    makeStrutBetween(
        'stick_mount_arm',
        [L.stickX - 0.03, L.dashY - 0.01, L.dashZ + 0.08],
        [L.stickX - 0.01, L.controlY - 0.02, L.controlZ - 0.04],
        0.016, matMetal, { parent: consoleGroup, embed: 0.016 }
    );

    const steeringPivot = markNamedPart(mountPivotAtLocal('steering_pivot', animGroup, [L.stickX, L.controlY, L.controlZ], {
        role: 'mech_stick', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-22, 22], z: [-22, 22] }
    }));
    const bootGeo = makeLatheProfile([[0, 0], [0.038, 0], [0.030, 0.016], [0.034, 0.030], [0.022, 0.044], [0, 0.044]], 14);
    const stickBoot = makeMesh('mech_stick_boot', bootGeo, matGrip);
    stickBoot.position.set(0, 0.004, 0);
    const shaftGeo = makeLatheProfile([[0, 0], [0.019, 0], [0.022, 0.055], [0.026, 0.105], [0, 0.105]], 12);
    const stickShaft = markNamedPart(makeMesh('mech_stick_shaft', shaftGeo, matGrip));
    stickShaft.position.set(0, 0.032, 0);
    const stickHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.042, 0.048, 0.012, 2, 2.5));
    const stickHead = makeMesh('mech_stick_head', stickHeadGeo, matHull);
    stickHead.position.set(0, 0.136, -0.004);
    const fireBtnGeo = makeLatheProfile([[0, 0], [0.010, 0], [0.010, 0.010], [0, 0.010]], 10);
    fireBtnGeo.rotateX(Math.PI * 0.5);
    const stickLed = makeMesh('mech_stick_fire_led', fireBtnGeo, matWarn);
    stickLed.position.set(0, 0.144, 0.018);
    steeringPivot.add(stickBoot, stickShaft, stickHead, stickLed);
    bootGeo.dispose(); shaftGeo.dispose(); stickHeadGeo.dispose(); fireBtnGeo.dispose();

    // ---- 8. Standard FPS Sockets & Analytical Colliders ----
    addSocket('hand_l', leverOffset, [0, 0.095, 0], [0, Math.PI, 0], {
        accepts: ['weapon_ranged', 'weapon_melee', 'tool']
    });
    addSocket('hand_r', steeringPivot, [0, 0.105, 0], [0, Math.PI, 0], {
        accepts: ['weapon_ranged', 'weapon_melee', 'tool']
    });
    addSocket('hud_anchor', hudGroup, [0, 0.08, 0.02], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addAutoCollider([dashDeck, glareShield, mfdCenterHousing], {
        name: 'col_hud_console', type: 'box', parentNode: animGroup, layer: 'cockpit'
    });
    addAutoCollider([switchApron, leverBase, stickBase], {
        name: 'col_hud_controls', type: 'box', parentNode: animGroup, layer: 'cockpit'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}