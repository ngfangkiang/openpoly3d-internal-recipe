// Asset: science_lux_meter | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Digital Class-A Photometric Lux Meter with articulated cosine-corrected dome sensor, backlit LCD telemetry, and lab calibration plinth.

export const meta = {
    id: 'science_lux_meter',
    name: 'Digital Photometric Lux Meter',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'scientific_instrument', 'telemetry_display'],
    sceneTags: ['science', 'lab', 'lux_meter', 'photometer', 'sensor', 'instrument', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lab_white', options: ['lab_white', 'field_amber', 'stealth_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyDepth: { type: 'number', group: 'proportion', default: 0.19, min: 0.16, max: 0.24, step: 0.02 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinical Lab Standard',
            values: { colorway: 'lab_white', accentColor: '', bodyDepth: 0.19, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Field Unit',
            values: { colorway: 'stealth_slate', accentColor: '', bodyDepth: 0.16, hasPedestal: false, hasOrbitRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Industrial Rig',
            values: { colorway: 'field_amber', accentColor: '', bodyDepth: 0.24, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Darkroom Backlit Mode',
            values: { colorway: 'stealth_slate', accentColor: '#00E5FF', bodyDepth: 0.20, hasPedestal: true, hasOrbitRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Standalone Field Amber',
            values: { colorway: 'field_amber', accentColor: '#FF9E2C', bodyDepth: 0.22, hasPedestal: false, hasOrbitRing: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['science_oscilloscope', 'science_digital_multimeter', 'science_spectrometer', 'science_thermal_camera'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lab_white', 'field_amber', 'stealth_slate'], 'lab_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyDepth = clamp(options.bodyDepth, 0.16, 0.24, 0.19);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyDepth, hasPedestal, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        lab_white: {
            body: '#E8EEF4',
            rubber: '#2B333E',
            metal: '#B8C4D0',
            brass: '#D4A24C',
            accent: '#2F6FD6',
            glow: '#00E5FF',
            lcdBg: '#0E1C26'
        },
        field_amber: {
            body: '#E59A28',
            rubber: '#262A30',
            metal: '#9CA6B2',
            brass: '#D4A24C',
            accent: '#C93B4B',
            glow: '#FF9E2C',
            lcdBg: '#1A1E16'
        },
        stealth_slate: {
            body: '#485260',
            rubber: '#1F242C',
            metal: '#B2BECB',
            brass: '#D4A24C',
            accent: '#3B8C5A',
            glow: '#00E5FF',
            lcdBg: '#0C1820'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.lab_white;
    const glowHex = resolveHex(accentColor, pal.glow);
    const accentHex = resolveHex(accentColor, pal.accent);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.68 * S,
        plinthH: 0.13 * S,
        plinthD: 0.52 * S,
        bodyW: 0.46 * S,
        bodyH: 0.70 * S,
        bodyD: bodyDepth * S,
        bumperPad: 0.022 * S,
        lcdW: 0.31 * S,
        lcdH: 0.24 * S,
        rNeck: 0.068 * S,
        neckH: 0.095 * S,
        rSensor: 0.132 * S,
        sensorH: 0.092 * S,
        rDome: 0.104 * S,
        domeH: 0.084 * S,
        rDial: 0.072 * S,
        rOrbit: 0.22 * S,
        rLed: 0.015 * S,
        baseY: hasPedestal ? 0.14 * S : 0.028 * S
    });

    const matBody = makeMat('mat_lux_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.55
    });
    const matRubber = makeMat('mat_lux_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_lux_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
    });
    const matBrass = makeMat('mat_lux_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
    });
    const matAccent = makeMat('mat_lux_accent', 'secondary_trim', {
        color: accentHex, roughness: 0.44, metalness: 0.06
    });
    const matDome = makeMat('mat_lux_dome', 'glass_clear', {
        color: '#F6FAFF', roughness: 0.14, metalness: 0.08,
        transparent: true, opacity: 0.74, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lux_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matLcdDecal = makeCanvasDecal('mat_lux_lcd_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.lcdBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = 'rgba(255,255,255,0.08)';
        ctx2d.fillRect(24, 24, w - 48, 44);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('AUTO   HOLD   MAX', 36, 55, w - 72);
        ctx2d.fillStyle = '#F0FAFF';
        ctx2d.font = 'bold 116px monospace';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('12480', w - 120, 198, w - 160);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('LUX', w - 108, 194, 86);
        const bars = 16;
        const barAreaW = w - 72;
        const step = barAreaW / bars;
        for (let i = 0; i < bars; i++) {
            ctx2d.fillStyle = i < 12 ? glowHex : 'rgba(255,255,255,0.16)';
            ctx2d.fillRect(36 + i * step, 242, step * 0.72, 34);
        }
        ctx2d.fillStyle = '#A8C8D8';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('CIE-V(λ)   5500K   CLASS A', 36, 316, w - 72);
    }, {
        width: 512, height: 360, transparent: false, roughness: 0.14, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matRearDecal = makeCanvasDecal('mat_lux_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#191E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#9CA8B8';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('CAL ISO-17025 · LX-900', 26, 48, w - 52);
        ctx2d.fillStyle = '#B8C4D0';
        for (let i = 0; i < 28; i++) {
            const bw = (i % 3 === 0) ? 8 : 4;
            ctx2d.fillRect(26 + i * 16, 70, bw, 58);
        }
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('SN: 2026-PH-0481', 26, 158, w - 52);
    }, { width: 512, height: 180, transparent: false, roughness: 0.35, metalness: 0.15 });

    const matDialDecal = makeCanvasDecal('mat_lux_dial_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#1D232B';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E8EEF4';
        ctx2d.lineWidth = 5;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.28, cy + Math.sin(a) * w * 0.28);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.37, cy + Math.sin(a) * w * 0.37);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ZERO', cx, cy + 12, w * 0.52);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lab_white;
        const g = rHex(applied.accentColor, p.glow);
        const a = rHex(applied.accentColor, p.accent);
        if (matByName.mat_lux_body) matByName.mat_lux_body.color.set(p.body);
        if (matByName.mat_lux_rubber) matByName.mat_lux_rubber.color.set(p.rubber);
        if (matByName.mat_lux_metal) matByName.mat_lux_metal.color.set(p.metal);
        if (matByName.mat_lux_accent) matByName.mat_lux_accent.color.set(a);
        if (matByName.mat_lux_glow) {
            matByName.mat_lux_glow.color.set(g);
            setDayEmissive(matByName.mat_lux_glow, g, 0.32);
            setNightEmissive(matByName.mat_lux_glow, g, 1.45);
        }
        if (matByName.mat_lux_lcd_decal) {
            setDayEmissive(matByName.mat_lux_lcd_decal, g, 0.24);
            setNightEmissive(matByName.mat_lux_lcd_decal, g, 1.25);
        }
        if (matByName.mat_lux_plaque_decal) {
            setDayEmissive(matByName.mat_lux_plaque_decal, g, 0.26);
            setNightEmissive(matByName.mat_lux_plaque_decal, g, 1.20);
        }
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('lux_calibration_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6), matRubber));
        plinth.position.set(0, L.plinthH * 0.5 + 0.014 * S, 0);
        animGroup.add(plinth);

        const cradleDeck = makeMesh('lux_plinth_cradle', makeRoundedBox(L.bodyW + 0.09 * S, 0.034 * S, L.bodyD + 0.09 * S, 0.016 * S, 2, roleProfile.smoothness), matMetal);
        cradleDeck.position.set(0, L.plinthH + 0.016 * S, 0);
        animGroup.add(cradleDeck);

        const footGeo = makeRoundedBox(0.10 * S, 0.026 * S, 0.10 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`lux_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh('lux_plaque_bezel', makeRoundedBox(0.32 * S, 0.086 * S, 0.038 * S, 0.010 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        const matPlaque = makeCanvasDecal('mat_lux_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121822';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F2F7FC';
            ctx2d.font = 'bold 38px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('LUX METER · CLASS A', 30, 68, w - 60);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(30, 96, w * 0.56, 18);
            ctx2d.fillStyle = '#D4A24C';
            ctx2d.fillRect(30 + w * 0.60, 96, w * 0.24, 18);
        }, {
            width: 512, height: 144, transparent: false, roughness: 0.22,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
        });
        mountSurfaceDecal('lux_plaque_face', plaqueBezel, matPlaque, [0.27 * S, 0.062 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });
    } else {
        const heelPadGeo = makeRoundedBox(0.12 * S, 0.028 * S, L.bodyD * 0.78, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            const pad = makeMesh(`lux_heel_pad_${sx > 0 ? 'l' : 'r'}`, heelPadGeo, matRubber);
            pad.position.set(sx * (L.bodyW * 0.30), 0.014 * S, 0);
            animGroup.add(pad);
        }
        heelPadGeo.dispose();
    }

    const bodyY = L.baseY + L.bodyH * 0.5;
    const bodyMain = markNamedPart(makeMesh('lux_chassis_body', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.056 * S, 3, 2.55, 0.94), matBody));
    bodyMain.position.set(0, bodyY, 0);
    animGroup.add(bodyMain);

    const bumperBot = markNamedPart(makeMesh('lux_rubber_boot', makeRoundedBox(L.bodyW + L.bumperPad * 2, 0.14 * S, L.bodyD + L.bumperPad * 2, 0.044 * S, 3, 2.45), matRubber));
    bumperBot.position.set(0, L.baseY + 0.058 * S, 0);
    animGroup.add(bumperBot);

    const bumperTop = makeMesh('lux_shoulder_collar', makeRoundedBox(L.bodyW + 0.018 * S, 0.072 * S, L.bodyD + 0.018 * S, 0.032 * S, 2, 2.5), matRubber);
    bumperTop.position.set(0, L.baseY + L.bodyH - 0.028 * S, 0);
    animGroup.add(bumperTop);

    const sideGuardGeo = makeRoundedBox(0.036 * S, L.bodyH * 0.66, L.bodyD * 0.76, 0.014 * S, 2, roleProfile.smoothness);
    const gripRibGeo = makeRoundedBox(0.016 * S, 0.022 * S, L.bodyD * 0.56, 0.006 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const guard = makeMesh(`lux_side_bumper_${tag}`, sideGuardGeo, matRubber);
        guard.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), bodyY - 0.01 * S, 0);
        animGroup.add(guard);
        for (let i = 0; i < 4; i++) {
            const rib = makeMesh(`lux_grip_rib_${tag}_${i + 1}`, gripRibGeo, matMetal);
            rib.position.set(sx * (L.bodyW * 0.5 + 0.022 * S), bodyY - 0.14 * S + i * 0.056 * S, 0);
            animGroup.add(rib);
        }
    }
    sideGuardGeo.dispose();
    gripRibGeo.dispose();

    const lcdY = bodyY + 0.135 * S;
    const lcdBezel = markNamedPart(makeMesh('lux_lcd_bezel', makeRecessedPanel(L.lcdW + 0.058 * S, L.lcdH + 0.052 * S, 0.032 * S, 0.026 * S, 0.018 * S, 0.008 * S), matRubber));
    lcdBezel.position.set(0, lcdY, L.bodyD * 0.5 + 0.008 * S);
    animGroup.add(lcdBezel);

    const lcdBacking = markNamedPart(makeMesh('lux_lcd_panel', makeRoundedBox(L.lcdW + 0.006 * S, L.lcdH + 0.006 * S, 0.010 * S, 0.003 * S, 2, 2.4), matRubber));
    lcdBacking.position.set(0, lcdY, L.bodyD * 0.5 + 0.014 * S);
    animGroup.add(lcdBacking);
    mountSurfaceDecal('lux_lcd_screen', lcdBacking, matLcdDecal, [L.lcdW, L.lcdH], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const ledMesh = makeMesh('lux_status_led', new THREE.SphereGeometry(L.rLed, 10, 8), matGlow, false);
    ledMesh.position.set(L.lcdW * 0.42, lcdY + L.lcdH * 0.5 + 0.044 * S, L.bodyD * 0.5 + 0.006 * S);
    animGroup.add(ledMesh);

    const keypadY = bodyY - 0.155 * S;
    const dialGeo = makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial, 0.016 * S], [L.rDial * 0.88, 0.026 * S], [0, 0.026 * S]
    ], 20);
    const dialKnob = markNamedPart(makeMesh('lux_mode_dial', dialGeo, matMetal));
    dialKnob.rotation.x = Math.PI * 0.5;
    dialKnob.position.set(0, keypadY - 0.048 * S, L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(dialKnob);
    mountSurfaceDecal('lux_dial_face', dialKnob, matDialDecal, [L.rDial * 1.56, L.rDial * 1.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const keyGeo = makeRoundedBox(0.072 * S, 0.038 * S, 0.024 * S, 0.010 * S, 2, 2.5);
    const keySpecs = [
        { name: 'lux_btn_hold', x: -0.115 * S, y: keypadY + 0.072 * S, mat: matRubber },
        { name: 'lux_btn_max', x: 0, y: keypadY + 0.072 * S, mat: matRubber },
        { name: 'lux_btn_range', x: 0.115 * S, y: keypadY + 0.072 * S, mat: matRubber },
        { name: 'lux_btn_power', x: -0.132 * S, y: keypadY - 0.048 * S, mat: matAccent },
        { name: 'lux_btn_unit', x: 0.132 * S, y: keypadY - 0.048 * S, mat: matBrass }
    ];
    for (const ks of keySpecs) {
        const btn = makeMesh(ks.name, keyGeo, ks.mat);
        btn.position.set(ks.x, ks.y, L.bodyD * 0.5 + 0.006 * S);
        animGroup.add(btn);
    }
    keyGeo.dispose();

    const portPlug = makeMesh('lux_usbc_port_cover', makeRoundedBox(0.026 * S, 0.088 * S, 0.048 * S, 0.009 * S, 2, 2.4), matAccent);
    portPlug.position.set(-L.bodyW * 0.5 - 0.012 * S, bodyY + 0.16 * S, 0);
    animGroup.add(portPlug);

    const lanyardGeo = makeTaperedTube([
        [L.bodyW * 0.48, L.baseY + 0.10 * S, -0.01 * S],
        [L.bodyW * 0.58, L.baseY + 0.08 * S, -0.02 * S],
        [L.bodyW * 0.62, L.baseY + 0.16 * S, -0.01 * S],
        [L.bodyW * 0.56, L.baseY + 0.24 * S, 0.01 * S],
        [L.bodyW * 0.48, L.baseY + 0.22 * S, 0.01 * S]
    ], 0.012 * S, 16, 8, { profile: 'round' });
    animGroup.add(makeMesh('lux_side_tether_loop', lanyardGeo, matAccent));

    const batteryBay = markNamedPart(makeMesh('lux_rear_battery_hatch', makeRecessedPanel(L.bodyW * 0.62, L.bodyH * 0.34, 0.028 * S, 0.022 * S, 0.016 * S, 0.006 * S), matRubber));
    batteryBay.rotation.y = Math.PI;
    batteryBay.position.set(0, bodyY - 0.12 * S, -L.bodyD * 0.5 - 0.006 * S);
    animGroup.add(batteryBay);

    const tripodBoss = makeMesh('lux_tripod_boss', makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.016 * S], [0.026 * S, 0.022 * S], [0, 0.022 * S]
    ], 16), matBrass);
    tripodBoss.rotation.x = -Math.PI * 0.5;
    tripodBoss.position.set(0, L.baseY + 0.068 * S, -L.bodyD * 0.5 - 0.006 * S);
    animGroup.add(tripodBoss);

    const kickstand = markNamedPart(makeMesh('lux_rear_kickstand', makeRoundedBox(L.bodyW * 0.42, 0.24 * S, 0.022 * S, 0.008 * S, 2, 2.5), matMetal));
    kickstand.position.set(0, bodyY - 0.13 * S, -L.bodyD * 0.5 - 0.038 * S);
    kickstand.rotation.x = -0.22;
    animGroup.add(kickstand);

    const hingeGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.044 * S, 10);
    for (const sx of [-1, 1]) {
        const knuckle = makeMesh(`lux_stand_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matBrass);
        knuckle.rotation.z = Math.PI * 0.5;
        knuckle.position.set(sx * 0.065 * S, bodyY - 0.025 * S, -L.bodyD * 0.5 - 0.012 * S);
        animGroup.add(knuckle);
    }
    hingeGeo.dispose();

    const rearPlate = markNamedPart(makeMesh('lux_rear_spec_plate', makeRoundedBox(0.25 * S, 0.115 * S, 0.016 * S, 0.006 * S, 2, 2.4), matMetal));
    rearPlate.position.set(0, bodyY + 0.16 * S, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(rearPlate);
    mountSurfaceDecal('lux_rear_cal_decal', rearPlate, matRearDecal, [0.22 * S, 0.088 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const neckTopY = L.baseY + L.bodyH + L.neckH - 0.012 * S;
    const neckCollar = markNamedPart(makeMesh('lux_sensor_neck', makeLatheProfile([
        [0, 0], [L.rNeck * 1.24, 0], [L.rNeck * 1.20, 0.024 * S],
        [L.rNeck * 0.92, 0.040 * S], [L.rNeck * 0.96, 0.072 * S],
        [L.rNeck * 1.12, L.neckH], [0, L.neckH]
    ], 20), matMetal));
    neckCollar.position.set(0, L.baseY + L.bodyH - 0.016 * S, 0);
    animGroup.add(neckCollar);

    const sensorPivot = markNamedPart(mountPivotAtLocal('sensor_pivot', animGroup, [0, neckTopY, 0], {
        role: 'turret_aim', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-40, 40], y: [-135, 135] }
    }));
    const sensorOffset = makeOffsetGroup(sensorPivot, 'sensor_offset', { rot: [0.16, 0, 0] });

    const sensorBaseGeo = makeLatheProfile([
        [0, -0.010 * S], [L.rSensor * 0.86, -0.010 * S], [L.rSensor, 0.014 * S],
        [L.rSensor, L.sensorH * 0.72], [L.rSensor * 0.94, L.sensorH], [0, L.sensorH]
    ], 24);
    const sensorHousing = markNamedPart(makeMesh('lux_sensor_housing', sensorBaseGeo, matRubber));
    sensorOffset.add(sensorHousing);

    const bezelRingGeo = makeLatheProfile([
        [0, 0], [L.rSensor * 1.04, 0], [L.rSensor * 1.04, 0.028 * S],
        [L.rDome * 1.04, 0.042 * S], [0, 0.042 * S]
    ], 24);
    const sensorBezel = markNamedPart(makeMesh('lux_sensor_bezel', bezelRingGeo, matMetal));
    sensorBezel.position.set(0, L.sensorH - 0.014 * S, 0);
    sensorOffset.add(sensorBezel);

    const wafer = makeMesh('lux_photodiode_wafer', makeLatheProfile([
        [0, 0], [L.rDome * 0.62, 0], [L.rDome * 0.58, 0.014 * S], [0, 0.014 * S]
    ], 16), matBrass);
    wafer.position.set(0, L.sensorH + 0.022 * S, 0);
    sensorOffset.add(wafer);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', sensorOffset, [0, L.sensorH + 0.058 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.8 }
    }));
    corePivot.add(makeMesh('lux_photodiode_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matGlow, false));

    const domePts = [[0, 0], [L.rDome, 0]];
    const domeSegs = 10;
    for (let i = 1; i <= domeSegs; i++) {
        const a = (i / domeSegs) * Math.PI * 0.5;
        domePts.push([Math.cos(a) * L.rDome, Math.sin(a) * L.domeH]);
    }
    const domeMesh = markNamedPart(makeMesh('lux_cosine_dome', makeLatheProfile(domePts, 24), matDome, false));
    domeMesh.position.set(0, L.sensorH + 0.024 * S, 0);
    sensorOffset.add(domeMesh);

    const guardEarGeo = makeRoundedBox(0.032 * S, 0.072 * S, 0.056 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const ear = makeMesh(`lux_sensor_guard_${sx > 0 ? 'l' : 'r'}`, guardEarGeo, matAccent);
        ear.position.set(sx * (L.rSensor + 0.006 * S), L.sensorH * 0.52, 0);
        sensorOffset.add(ear);
    }
    guardEarGeo.dispose();

    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', sensorOffset, [0, L.sensorH + 0.056 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.014 * S, 8, 28);
        const ringMesh = makeMesh('lux_calibration_ring', ringGeo, matBrass);
        ringMesh.rotation.set(Math.PI * 0.5 + 0.24, 0, 0.16);
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const tickGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.026 * S, 0.006 * S, 2, 2.4);
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2;
            const tick = makeMesh(`lux_ring_tick_${i + 1}`, tickGeo, matGlow, false);
            tick.position.set(Math.cos(ang) * L.rOrbit, Math.sin(ang) * L.rOrbit * Math.sin(0.24), Math.sin(ang) * L.rOrbit * Math.cos(0.24));
            ringPivot.add(tick);
        }
        tickGeo.dispose();
    }

    const totalTopY = neckTopY + L.sensorH + L.domeH + 0.14 * S;
    addSocket('label_anchor', animGroup, [0, totalTopY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_lux_meter_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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