// Asset: infrared_ear_thermometer | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (Clinical Lab Pro commercial product) | Rig: handheld_showcase
// Ergonomic IR ear thermometer with 512px backlit LCD, angled optical probe, lens cap, and charging dispenser cradle.

export const meta = {
    id: 'infrared_ear_thermometer',
    name: 'Infrared Ear Thermometer',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'medical_device', 'commercial_product'],
    sceneTags: ['medical', 'clinical', 'thermometer', 'infrared', 'product', 'ecommerce', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'pediatric_mint', 'graphite_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasCradleDock: { type: 'boolean', group: 'structure', default: true },
        hasLensCap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical White Docked', values: { colorway: 'clinical_white', accentColor: '', bodyThickness: 1.0, hasCradleDock: true, hasLensCap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slim Handheld Only', values: { colorway: 'pediatric_mint', accentColor: '', bodyThickness: 0.85, hasCradleDock: false, hasLensCap: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Pro Graphite Station', values: { colorway: 'graphite_pro', accentColor: '', bodyThickness: 1.15, hasCradleDock: true, hasLensCap: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Fever Backlight', values: { colorway: 'clinical_white', accentColor: '#00E5FF', bodyThickness: 1.0, hasCradleDock: true, hasLensCap: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Capped Mint Travel', values: { colorway: 'pediatric_mint', accentColor: '#FF9E2C', bodyThickness: 1.05, hasCradleDock: false, hasLensCap: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['pulse_oximeter_clip', 'digital_blood_pressure_monitor', 'smart_glucometer_kit', 'ultrasonic_mesh_nebulizer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'pediatric_mint', 'graphite_pro'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyThickness = clamp(options.bodyThickness, 0.85, 1.18, 1.0);
    const hasCradleDock = options.hasCradleDock !== undefined ? Boolean(options.hasCradleDock) : true;
    const hasLensCap = options.hasLensCap !== undefined ? Boolean(options.hasLensCap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyThickness, hasCradleDock, hasLensCap, nightMode, scale: S });

    const PALETTES = {
        clinical_white: { body: '#F1F5F9', grip: '#334155', metal: '#C4D0DC', btn: '#2F6FD6', dock: '#27303D', glow: '#00E5FF', lcdBg: '#0E2433' },
        pediatric_mint: { body: '#E6F5F0', grip: '#2C5E52', metal: '#CBD6DF', btn: '#3B8C5A', dock: '#233834', glow: '#3FB950', lcdBg: '#0F2924' },
        graphite_pro: { body: '#3B4452', grip: '#1F252E', metal: '#B8C4D0', btn: '#D4A24C', dock: '#1B2028', glow: '#FF9E2C', lcdBg: '#19222C' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const dockBaseH = hasCradleDock ? 0.14 * S : 0;
    const bodyBaseY = hasCradleDock ? dockBaseH + 0.04 * S : 0.025 * S;
    const bodyH = 0.82 * S;
    const bodyW = 0.25 * S * bodyThickness;
    const bodyD = 0.21 * S * bodyThickness;

    const L = strictLayout({
        S,
        bodyThickness,
        hasCradleDock: hasCradleDock ? 1 : 0,
        hasLensCap: hasLensCap ? 1 : 0,
        dockW: 0.64 * S,
        dockH: dockBaseH,
        dockD: 0.48 * S,
        bodyBaseY,
        bodyH,
        bodyW,
        bodyD,
        bodyTopY: bodyBaseY + bodyH,
        gripCenterY: bodyBaseY + bodyH * 0.34,
        lcdY: bodyBaseY + bodyH * 0.68,
        lcdW: 0.185 * S * bodyThickness,
        lcdH: 0.22 * S,
        lcdZ: bodyD * 0.46 + 0.024 * S,
        scanBtnY: bodyBaseY + bodyH * 0.46,
        rScanBtn: 0.042 * S,
        rLedRing: 0.052 * S,
        probeOriginY: bodyBaseY + bodyH * 0.90,
        probeOriginZ: bodyD * 0.22,
        probeTiltRad: 0.56,
        probeLen: 0.27 * S,
        rProbeBase: 0.068 * S,
        rProbeTip: 0.026 * S,
        topY: bodyBaseY + bodyH + 0.24 * S
    });

    const matBody = makeMat('mat_therm_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.04,
        hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.14
    });
    const matGrip = makeMat('mat_therm_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matDock = makeMat('mat_therm_dock', 'secondary_trim', {
        color: pal.dock, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_therm_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matDarkOptic = makeMat('mat_therm_optic_dark', 'metal_hardware', {
        color: '#141922', roughness: 0.18, metalness: 0.28
    });
    const matBtn = makeMat('mat_therm_btn', 'cloth_accent', {
        color: pal.btn, roughness: 0.50, metalness: 0.05, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_therm_glass', 'glass_clear', {
        color: '#C8ECFF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matFilterFrost = makeMat('mat_therm_filter_frost', 'glass_clear', {
        color: '#E6F4FA', roughness: 0.18, metalness: 0.06,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_therm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matLcdDecal = makeCanvasDecal('mat_therm_lcd_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.lcdBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('EAR MODE', 34, 62, 220);
        ctx2d.fillStyle = '#94A3B8';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('M1  BAT 98%', 276, 62, 200);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 126px monospace';
        ctx2d.fillText('36.8', 32, 222, 340);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.fillText('°C', 384, 174, 96);
        ctx2d.fillStyle = '#22C55E';
        ctx2d.fillRect(36, 274, 210, 26);
        ctx2d.fillStyle = '#F59E0B';
        ctx2d.fillRect(256, 274, 110, 26);
        ctx2d.fillStyle = '#EF4444';
        ctx2d.fillRect(376, 274, 100, 26);
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('NORMAL  •  1.0s SCAN', 36, 344, 440);
    }, {
        width: 512, height: 384, transparent: false, roughness: 0.14, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matRearSpecDecal = makeCanvasDecal('mat_therm_rear_spec', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(20, 26, 36, 0.88)';
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = '#94A3B8';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('IR-900 CLINICAL', 44, 78, 420);
        ctx2d.fillStyle = '#CBD5E1';
        ctx2d.font = '26px monospace';
        ctx2d.fillText('RANGE: 32.0 - 42.9 C', 44, 130, 420);
        ctx2d.fillText('2x AAA 1.5V  |  IP22', 44, 174, 420);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('CE 0197   ISO-80601', 44, 216, 420);
    }, { width: 512, height: 256, transparent: true, roughness: 0.44, metalness: 0.05 });

    const matPlaqueDecal = makeCanvasDecal('mat_dock_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.fillText('THERMOSCAN IR-900', 36, 72, 440);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('PRECISION EAR PROBE  •  1.0s', 36, 124, 440);
    }, {
        width: 512, height: 160, transparent: false, roughness: 0.24, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_therm_body) matByName.mat_therm_body.color.set(p.body);
        if (matByName.mat_therm_grip) matByName.mat_therm_grip.color.set(p.grip);
        if (matByName.mat_therm_dock) matByName.mat_therm_dock.color.set(p.dock);
        if (matByName.mat_therm_metal) matByName.mat_therm_metal.color.set(p.metal);
        if (matByName.mat_therm_btn) matByName.mat_therm_btn.color.set(p.btn);
        if (matByName.mat_therm_glow) {
            matByName.mat_therm_glow.color.set(g);
            setDayEmissive(matByName.mat_therm_glow, g, 0.35);
            setNightEmissive(matByName.mat_therm_glow, g, 1.55);
        }
        if (matByName.mat_therm_lcd_decal) {
            setDayEmissive(matByName.mat_therm_lcd_decal, g, 0.30);
            setNightEmissive(matByName.mat_therm_lcd_decal, g, 1.40);
        }
        if (matByName.mat_dock_plaque_decal) {
            setDayEmissive(matByName.mat_dock_plaque_decal, g, 0.28);
            setNightEmissive(matByName.mat_dock_plaque_decal, g, 1.30);
        }
    });

    const superEllipseRing = [];
    const ringCount = 16;
    for (let i = 0; i < ringCount; i++) {
        const a = (i / ringCount) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.72);
        const sy = Math.sign(sa) * Math.pow(Math.abs(sa), 0.72);
        superEllipseRing.push([sx, sy]);
    }

    const bodyPath = [
        [0, L.bodyBaseY, -0.008 * S],
        [0, L.bodyBaseY + L.bodyH * 0.22, -0.022 * S],
        [0, L.bodyBaseY + L.bodyH * 0.48, -0.012 * S],
        [0, L.bodyBaseY + L.bodyH * 0.74, 0.014 * S],
        [0, L.bodyTopY, 0.032 * S]
    ];
    const bodyStations = [
        { t: 0.00, profile: superEllipseRing, scaleX: L.bodyW * 0.42, scaleY: L.bodyD * 0.40 },
        { t: 0.14, profile: superEllipseRing, scaleX: L.bodyW * 0.46, scaleY: L.bodyD * 0.44 },
        { t: 0.40, profile: superEllipseRing, scaleX: L.bodyW * 0.50, scaleY: L.bodyD * 0.48 },
        { t: 0.68, profile: superEllipseRing, scaleX: L.bodyW * 0.56, scaleY: L.bodyD * 0.52 },
        { t: 0.90, profile: superEllipseRing, scaleX: L.bodyW * 0.48, scaleY: L.bodyD * 0.45 },
        { t: 1.00, profile: superEllipseRing, scaleX: L.bodyW * 0.30, scaleY: L.bodyD * 0.28 }
    ];
    const thermBody = markNamedPart(makeMesh('therm_body_loft', makeLoftSurface(bodyPath, bodyStations, {
        tubularSeg: 18, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    }), matBody));
    animGroup.add(thermBody);

    const heelCap = makeMesh('therm_heel_cap', makeRoundedBox(L.bodyW * 0.84, 0.044 * S, L.bodyD * 0.78, 0.014 * S, 2, roleProfile.smoothness), matMetal);
    heelCap.position.set(0, L.bodyBaseY + 0.008 * S, -0.008 * S);
    const heelPad = makeMesh('therm_heel_pad', makeRoundedBox(L.bodyW * 0.72, 0.018 * S, L.bodyD * 0.66, 0.006 * S, 2, roleProfile.smoothness), matGrip);
    heelPad.position.set(0, L.bodyBaseY - 0.014 * S, -0.008 * S);
    animGroup.add(heelCap, heelPad);

    const pinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.016 * S, 8);
    for (const sx of [-1, 1]) {
        const pin = makeMesh(`therm_charge_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matMetal);
        pin.rotation.x = Math.PI * 0.5;
        pin.position.set(sx * 0.036 * S, L.bodyBaseY + 0.045 * S, -L.bodyD * 0.42 - 0.004 * S);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    for (const sx of [-1, 1]) {
        const sidePts = [
            [sx * (L.bodyW * 0.43), L.bodyBaseY + 0.06 * S, -0.014 * S],
            [sx * (L.bodyW * 0.48), L.bodyBaseY + L.bodyH * 0.30, -0.022 * S],
            [sx * (L.bodyW * 0.51), L.bodyBaseY + L.bodyH * 0.56, -0.006 * S],
            [sx * (L.bodyW * 0.52), L.bodyBaseY + L.bodyH * 0.78, 0.016 * S]
        ];
        const bolster = makeMesh(`therm_grip_bolster_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(
            sidePts, [0.018 * S, 0.024 * S, 0.024 * S, 0.016 * S], 14, 10,
            { profile: 'd_trim', aspect: 1.5, normalHint: [sx, 0, 0] }
        ), matGrip);
        animGroup.add(bolster);
    }

    const headCollar = makeMesh('therm_head_collar', makeRoundedBox(L.bodyW * 0.96, 0.036 * S, L.bodyD * 0.90, 0.012 * S, 2, roleProfile.smoothness), matMetal);
    headCollar.position.set(0, L.bodyBaseY + L.bodyH * 0.86, 0.020 * S);
    animGroup.add(headCollar);

    const lcdHousing = markNamedPart(makeMesh('therm_lcd_housing', makeRoundedBox(L.lcdW + 0.036 * S, L.lcdH + 0.036 * S, 0.048 * S, 0.014 * S, 2, 2.55), matMetal));
    lcdHousing.position.set(0, L.lcdY, L.lcdZ - 0.018 * S);
    const lcdRecess = makeMesh('therm_lcd_recess', makeRecessedPanel(L.lcdW, L.lcdH, 0.026 * S, 0.016 * S, 0.014 * S, 0.005 * S), matDarkOptic);
    lcdRecess.position.set(0, L.lcdY, L.lcdZ + 0.002 * S);
    const lcdBackplate = makeMesh('therm_lcd_backplate', makeRoundedBox(L.lcdW * 0.90, L.lcdH * 0.88, 0.012 * S, 0.004 * S, 1, 2.2), matDarkOptic);
    lcdBackplate.position.set(0, L.lcdY, L.lcdZ + 0.004 * S);
    const lcdGlass = makeMesh('therm_lcd_glass', makeRoundedBox(L.lcdW * 0.94, L.lcdH * 0.92, 0.008 * S, 0.003 * S, 1, 2.4), matGlass, false);
    lcdGlass.position.set(0, L.lcdY, L.lcdZ + 0.019 * S);
    animGroup.add(lcdHousing, lcdRecess, lcdBackplate, lcdGlass);
    mountSurfaceDecal('therm_lcd_screen', lcdBackplate, matLcdDecal, [L.lcdW * 0.86, L.lcdH * 0.84], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const scanBezelGeo = new THREE.CylinderGeometry(L.rScanBtn * 1.24, L.rScanBtn * 1.32, 0.026 * S, 18);
    const scanBezel = makeMesh('therm_scan_bezel', scanBezelGeo, matMetal);
    scanBezel.rotation.x = Math.PI * 0.5;
    scanBezel.position.set(0, L.scanBtnY, L.bodyD * 0.44 + 0.006 * S);
    scanBezelGeo.dispose();

    const scanBtnGeo = makeLatheProfile([
        [0, 0], [L.rScanBtn, 0], [L.rScanBtn, 0.016 * S],
        [L.rScanBtn * 0.82, 0.024 * S], [0, 0.026 * S]
    ], 18);
    const scanBtn = markNamedPart(makeMesh('therm_scan_btn', scanBtnGeo, matBtn));
    scanBtn.rotation.x = Math.PI * 0.5;
    scanBtn.position.set(0, L.scanBtnY, L.bodyD * 0.44 + 0.012 * S);
    scanBtnGeo.dispose();

    const ledRingGeo = new THREE.TorusGeometry(L.rLedRing, 0.0065 * S, 8, 22);
    const ledRing = markNamedPart(makeMesh('therm_fever_led_ring', ledRingGeo, matGlow, false));
    ledRing.position.set(0, L.scanBtnY, L.bodyD * 0.44 + 0.020 * S);
    ledRingGeo.dispose();
    animGroup.add(scanBezel, scanBtn, ledRing);

    const subBtnGeo = makeRoundedBox(0.056 * S, 0.024 * S, 0.024 * S, 0.009 * S, 2, 2.5);
    const btnMem = makeMesh('therm_btn_mem', subBtnGeo, matGrip);
    btnMem.position.set(-0.044 * S, L.scanBtnY - 0.088 * S, L.bodyD * 0.42 + 0.004 * S);
    const btnUnit = makeMesh('therm_btn_unit', subBtnGeo, matGrip);
    btnUnit.position.set(0.044 * S, L.scanBtnY - 0.088 * S, L.bodyD * 0.42 + 0.004 * S);
    animGroup.add(btnMem, btnUnit);
    subBtnGeo.dispose();

    const probeHost = makeOffsetGroup(animGroup, 'therm_probe_offset', [L.probeTiltRad, 0, 0], [0, L.probeOriginY, L.probeOriginZ]);
    const probeCollarGeo = makeLatheProfile([
        [0, -0.025 * S], [L.rProbeBase * 1.16, -0.025 * S], [L.rProbeBase * 1.18, 0.018 * S],
        [L.rProbeBase * 1.02, 0.036 * S], [0, 0.036 * S]
    ], 20);
    const probeCollar = markNamedPart(makeMesh('therm_probe_collar', probeCollarGeo, matMetal));
    probeCollarGeo.dispose();

    const probeConeGeo = makeLatheProfile([
        [0, 0.026 * S], [L.rProbeBase * 0.94, 0.026 * S], [L.rProbeBase * 0.72, 0.11 * S],
        [L.rProbeTip * 1.38, 0.20 * S], [L.rProbeTip * 1.05, L.probeLen],
        [L.rProbeTip * 0.72, L.probeLen], [L.rProbeTip * 0.65, L.probeLen - 0.024 * S], [0, L.probeLen - 0.024 * S]
    ], 20);
    const probeCone = markNamedPart(makeMesh('therm_probe_cone', probeConeGeo, matBody));
    probeConeGeo.dispose();

    const probeBoreGeo = makeLatheProfile([
        [0, L.probeLen - 0.026 * S], [L.rProbeTip * 0.74, L.probeLen - 0.026 * S],
        [L.rProbeTip * 0.74, L.probeLen - 0.003 * S], [0, L.probeLen - 0.003 * S]
    ], 16);
    const probeBore = makeMesh('therm_probe_bore', probeBoreGeo, matDarkOptic);
    probeBoreGeo.dispose();

    const irLensGeo = makeLatheProfile([
        [0, L.probeLen - 0.004 * S], [L.rProbeTip * 0.80, L.probeLen - 0.004 * S],
        [L.rProbeTip * 0.68, L.probeLen + 0.006 * S], [0, L.probeLen + 0.008 * S]
    ], 16);
    const irLensGlass = makeMesh('therm_ir_lens_glass', irLensGeo, matGlass, false);
    irLensGeo.dispose();

    probeHost.add(probeCollar, probeCone, probeBore, irLensGlass);

    if (hasLensCap) {
        const capRingGeo = new THREE.TorusGeometry(L.rProbeBase * 0.98, 0.009 * S, 8, 22);
        const capRing = makeMesh('therm_lens_cap_ring', capRingGeo, matBtn);
        capRing.rotation.x = Math.PI * 0.5;
        capRing.position.set(0, 0.040 * S, 0);
        capRingGeo.dispose();

        const capShellGeo = makeLatheProfile([
            [0, 0.042 * S], [L.rProbeBase * 1.04, 0.042 * S], [L.rProbeBase * 0.88, 0.14 * S],
            [L.rProbeTip * 1.65, L.probeLen + 0.015 * S], [L.rProbeTip * 1.15, L.probeLen + 0.042 * S],
            [0, L.probeLen + 0.046 * S]
        ], 20);
        const lensCap = markNamedPart(makeMesh('therm_hygienic_lens_cap', capShellGeo, matFilterFrost, false));
        capShellGeo.dispose();
        probeHost.add(capRing, lensCap);
    }

    const coreY = L.probeOriginY + Math.cos(L.probeTiltRad) * (L.probeLen - 0.010 * S);
    const coreZ = L.probeOriginZ + Math.sin(L.probeTiltRad) * (L.probeLen - 0.010 * S);
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.003 * S, bobHz: 0.9 }
    }));
    const sensorGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rProbeTip * 0.52, 0)));
    corePivot.add(makeMesh('therm_ir_sensor_core', sensorGeo, matGlow, false));
    sensorGeo.dispose();

    const ejectorBase = makeMesh('therm_ejector_base', makeRoundedBox(0.088 * S, 0.095 * S, 0.044 * S, 0.012 * S, 2, 2.5), matGrip);
    ejectorBase.position.set(0, L.bodyBaseY + L.bodyH * 0.89, -L.bodyD * 0.34);
    const ejectorSlider = markNamedPart(makeMesh('therm_ejector_slider', makeRoundedBox(0.068 * S, 0.056 * S, 0.036 * S, 0.010 * S, 2, 2.5), matBtn));
    ejectorSlider.position.set(0, L.bodyBaseY + L.bodyH * 0.91, -L.bodyD * 0.38 - 0.012 * S);
    animGroup.add(ejectorBase, ejectorSlider);

    const rearTrigger = markNamedPart(makeMesh('therm_rear_trigger', makeRoundedBox(0.066 * S, 0.11 * S, 0.042 * S, 0.014 * S, 2, 2.5), matBtn));
    rearTrigger.position.set(0, L.bodyBaseY + L.bodyH * 0.58, -L.bodyD * 0.45 - 0.008 * S);
    const batteryDoor = makeMesh('therm_battery_door', makeRoundedBox(L.bodyW * 0.68, L.bodyH * 0.30, 0.026 * S, 0.008 * S, 2, 2.4), matBody);
    batteryDoor.position.set(0, L.bodyBaseY + L.bodyH * 0.25, -L.bodyD * 0.43 - 0.004 * S);
    const batteryLatch = makeMesh('therm_battery_latch', makeRoundedBox(0.048 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.4), matMetal);
    batteryLatch.position.set(0, L.bodyBaseY + L.bodyH * 0.39, -L.bodyD * 0.43 - 0.016 * S);
    animGroup.add(rearTrigger, batteryDoor, batteryLatch);

    mountSurfaceDecal('therm_rear_spec_decal', batteryDoor, matRearSpecDecal, [L.bodyW * 0.58, L.bodyH * 0.18], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const slotGeo = makeRoundedBox(0.064 * S, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const slot = makeMesh(`therm_speaker_slot_${i + 1}`, slotGeo, matDarkOptic);
        slot.position.set(0, L.bodyBaseY + L.bodyH * (0.70 + i * 0.032), -L.bodyD * 0.46 - 0.003 * S);
        animGroup.add(slot);
    }
    slotGeo.dispose();

    const dockNodes = [];
    if (hasCradleDock) {
        const dockBase = markNamedPart(makeMesh('dock_plinth_base', makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.036 * S, 3, 2.6), matDock));
        dockBase.position.set(0, L.dockH * 0.5, 0);
        const dockTrimRing = makeMesh('dock_metal_trim', makeRoundedBox(L.dockW * 0.94, 0.022 * S, L.dockD * 0.94, 0.012 * S, 2, 2.6), matMetal);
        dockTrimRing.position.set(0, L.dockH - 0.004 * S, 0);
        const cradleCup = markNamedPart(makeMesh('dock_cradle_holster', makeRoundedBox(L.bodyW * 1.14, 0.18 * S, L.bodyD * 1.12, 0.028 * S, 2, 2.55), matBody));
        cradleCup.position.set(0, L.dockH + 0.075 * S, -0.008 * S);
        const cradleCollar = makeMesh('dock_cradle_collar', makeRoundedBox(L.bodyW * 1.18, 0.024 * S, L.bodyD * 1.16, 0.010 * S, 2, 2.55), matMetal);
        cradleCollar.position.set(0, L.dockH + 0.155 * S, -0.008 * S);
        const dockChargeLed = makeMesh('dock_charge_led_bar', makeRoundedBox(0.085 * S, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.2), matGlow, false);
        dockChargeLed.position.set(0, L.dockH + 0.065 * S, L.bodyD * 0.56 + 0.002 * S);
        animGroup.add(dockBase, dockTrimRing, cradleCup, cradleCollar, dockChargeLed);
        dockNodes.push(dockBase, cradleCup);

        const footGeo = makeRoundedBox(0.095 * S, 0.022 * S, 0.095 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`dock_rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGrip);
                foot.position.set(sx * (L.dockW * 0.38), 0.011 * S, sz * (L.dockD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh('dock_plaque_bezel', makeRoundedBox(0.32 * S, 0.092 * S, 0.038 * S, 0.012 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueBezel, dockBase, '+z', 0.010 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('dock_plaque_face', plaqueBezel, matPlaqueDecal, [0.27 * S, 0.066 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const dispX = L.dockW * 0.30;
        const dispBase = markNamedPart(makeMesh('dock_filter_dispenser_base', makeRoundedBox(0.14 * S, 0.16 * S, 0.14 * S, 0.020 * S, 2, 2.55), matBody));
        dispBase.position.set(dispX, L.dockH + 0.068 * S, -0.02 * S);
        const dispStackGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.048 * S, 0.08 * S], [0.038 * S, 0.15 * S], [0, 0.15 * S]
        ], 16);
        const dispStack = makeMesh('dock_filter_sleeve_stack', dispStackGeo, matFilterFrost, false);
        dispStack.position.set(dispX, L.dockH + 0.12 * S, -0.02 * S);
        dispStackGeo.dispose();
        const dispCap = makeMesh('dock_filter_cap', makeRoundedBox(0.11 * S, 0.022 * S, 0.11 * S, 0.008 * S, 2, 2.5), matMetal);
        dispCap.position.set(dispX, L.dockH + 0.145 * S, -0.02 * S);
        animGroup.add(dispBase, dispStack, dispCap);
        dockNodes.push(dispBase);
    }

    addSocket('label_anchor', animGroup, [0, L.topY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', animGroup, [0, L.gripCenterY, 0], [0, 0, 0], { provides: 'tool' });

    addAutoCollider(thermBody, { name: 'col_thermometer_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasCradleDock && dockNodes.length > 0) {
        addAutoCollider(dockNodes, { name: 'col_thermometer_dock', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}