// Asset: spray_can | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Style: vinyl_chibi
// Knobs: colorway, accentColor, canHeight, hasClearCap, hasGripBand, nightMode, scale

export const meta = {
    id: 'spray_can',
    name: 'Stylized Graffiti Spray Can',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.16, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'handheld_tool', 'pressable_nozzle'],
    sceneTags: ['spray_can', 'aerosol', 'graffiti', 'paint', 'tool', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_coral', options: ['neon_coral', 'electric_cyan', 'acid_lime', 'royal_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.44, step: 0.04 },
        hasClearCap: { type: 'boolean', group: 'structure', default: true },
        hasGripBand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Street Neon Can',
            values: { colorway: 'neon_coral', accentColor: '', canHeight: 0.34, hasClearCap: true, hasGripBand: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Mini Can',
            values: { colorway: 'electric_cyan', accentColor: '', canHeight: 0.24, hasClearCap: false, hasGripBand: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Jumbo Burner Can',
            values: { colorway: 'acid_lime', accentColor: '', canHeight: 0.44, hasClearCap: true, hasGripBand: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'UV Blacklight Spray',
            values: { colorway: 'royal_violet', accentColor: '#00E5FF', canHeight: 0.36, hasClearCap: true, hasGripBand: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Uncapped Fat-Cap',
            values: { colorway: 'neon_coral', accentColor: '#FF9E2C', canHeight: 0.34, hasClearCap: false, hasGripBand: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['paint_roller_tool', 'stencil_kit_case', 'neon_marker_pack', 'graffiti_backpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_coral', 'electric_cyan', 'acid_lime', 'royal_violet'], 'neon_coral');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canHeight = clamp(options.canHeight, 0.24, 0.44, 0.34);
    const hasClearCap = options.hasClearCap !== undefined ? Boolean(options.hasClearCap) : true;
    const hasGripBand = options.hasGripBand !== undefined ? Boolean(options.hasGripBand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, canHeight, hasClearCap, hasGripBand, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: 'loot_pickup', sceneTags: meta.sceneTags
    });

    const PALETTES = {
        neon_coral: { body: '#2B303A', paint: '#FF3B6B', trim: '#F4F6F9', band: '#232730', labelBg: '#FFF6E5' },
        electric_cyan: { body: '#243142', paint: '#00D4FF', trim: '#F4F6F9', band: '#1D2530', labelBg: '#EEF8FF' },
        acid_lime: { body: '#29332B', paint: '#8CE02C', trim: '#FFF6E5', band: '#1E2420', labelBg: '#F6FFE8' },
        royal_violet: { body: '#2C2540', paint: '#B55CFF', trim: '#F4F6F9', band: '#1F1B2E', labelBg: '#F6EEFF' }
    };
    const pal = PALETTES[colorway] || PALETTES.neon_coral;
    const paintHex = resolveHex(accentColor, pal.paint);

    const bodyH = canHeight * S;
    const rCan = 0.082 * S;
    const domeH = 0.044 * S;
    const shoulderY = bodyH;
    const domeTopY = shoulderY + domeH;
    const valveTopY = domeTopY + 0.014 * S;
    const nozzleH = 0.036 * S;
    const rNozzle = 0.025 * S;
    const capTopY = domeTopY + 0.086 * S;

    const L = strictLayout({
        S,
        bodyH,
        rCan,
        rChime: rCan + 0.005 * S,
        chimeH: 0.014 * S,
        domeH,
        shoulderY,
        domeTopY,
        rValve: 0.030 * S,
        valveTopY,
        rStem: 0.0075 * S,
        stemH: 0.018 * S,
        rNozzle,
        nozzleH,
        nozzleMidY: 0.018 * S + nozzleH * 0.5,
        rCap: rCan - 0.004 * S,
        capH: capTopY - shoulderY,
        capTopY,
        gripY0: bodyH * 0.09,
        gripY1: bodyH * 0.30,
        rGrip: rCan + 0.006 * S,
        totalH: hasClearCap ? capTopY : (valveTopY + 0.018 * S + nozzleH),
        hasClearCap,
        hasGripBand
    });

    const matBody = makeMat('mat_can_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.28, hdrMetalness: 0.55,
        weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_can_metal', 'metal_hardware', {
        color: '#C2CCD6', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_can_rubber', 'secondary_trim', {
        color: pal.band, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matNozzle = makeMat('mat_can_nozzle', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.02
    });
    const matPaint = makeMat('mat_can_paint', 'emissive_core', {
        color: paintHex, roughness: 0.16, metalness: 0.06,
        emissive: paintHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: paintHex, dayEmissiveIntensity: 0.14,
        nightEmissive: paintHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matClearCap = makeMat('mat_can_clear_cap', 'glass_clear', {
        color: '#E6F5FF', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });

    const matFrontLabel = makeCanvasDecal('mat_can_front_label', (ctx, w, h) => {
        ctx.fillStyle = pal.labelBg;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = paintHex;
        ctx.fillRect(0, 0, w, h * 0.18);
        ctx.fillRect(0, h * 0.86, w, h * 0.14);

        ctx.fillStyle = '#1E222B';
        ctx.fillRect(w * 0.06, h * 0.22, w * 0.88, h * 0.04);
        ctx.fillRect(w * 0.06, h * 0.78, w * 0.88, h * 0.03);

        ctx.save();
        ctx.translate(w * 0.5, h * 0.47);
        ctx.fillStyle = paintHex;
        ctx.beginPath();
        ctx.arc(0, 0, w * 0.22, 0, Math.PI * 2);
        ctx.fill();
        for (let i = 0; i < 7; i++) {
            const a = (i / 7) * Math.PI * 2 + 0.3;
            const d = w * (0.24 + (i % 2) * 0.06);
            ctx.beginPath();
            ctx.arc(Math.cos(a) * d, Math.sin(a) * d, w * (0.035 + (i % 3) * 0.012), 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(-w * 0.06, -w * 0.06, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#1E222B';
        ctx.font = '900 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPRAY PRO', w * 0.5, h * 0.10, w * 0.86);

        ctx.fillStyle = '#1E222B';
        ctx.font = '800 34px sans-serif';
        ctx.fillText('HI-PIGMENT', w * 0.5, h * 0.72, w * 0.84);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 26px monospace';
        ctx.fillText('400ML · ULTRA MATTE', w * 0.5, h * 0.93, w * 0.86);
    }, {
        width: 512, height: 512, roughness: 0.46, metalness: 0.04,
        dayEmissive: paintHex, dayEmissiveIntensity: 0.0,
        nightEmissive: paintHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    const matBackLabel = makeCanvasDecal('mat_can_back_label', (ctx, w, h) => {
        ctx.fillStyle = '#1E222B';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = paintHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);

        ctx.fillStyle = paintHex;
        ctx.font = '900 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SHAKE WELL', w * 0.5, h * 0.16, w * 0.80);

        ctx.fillStyle = '#E6EDF3';
        ctx.font = '600 26px monospace';
        ctx.fillText('PRESSURE: 4.2 BAR', w * 0.5, h * 0.32, w * 0.80);
        ctx.fillText('DRY TIME: 05 MIN', w * 0.5, h * 0.43, w * 0.80);
        ctx.fillText('VALVE: FAT-CAP V2', w * 0.5, h * 0.54, w * 0.80);

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(w * 0.16, h * 0.66, w * 0.68, h * 0.20);
        ctx.fillStyle = '#11141A';
        for (let i = 0; i < 18; i++) {
            const bw = (i % 3 === 0) ? 10 : 5;
            ctx.fillRect(w * 0.20 + i * 17, h * 0.69, bw, h * 0.14);
        }
    }, { width: 512, height: 512, roughness: 0.54, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_coral;
        const g = rHex(applied.accentColor, p.paint);
        if (matByName.mat_can_body) matByName.mat_can_body.color.set(p.body);
        if (matByName.mat_can_rubber) matByName.mat_can_rubber.color.set(p.band);
        if (matByName.mat_can_nozzle) matByName.mat_can_nozzle.color.set(p.trim);
        if (matByName.mat_can_paint) {
            matByName.mat_can_paint.color.set(g);
            setDayEmissive(matByName.mat_can_paint, g, 0.14);
            setNightEmissive(matByName.mat_can_paint, g, 1.35);
        }
        if (matByName.mat_can_front_label) {
            setDayEmissive(matByName.mat_can_front_label, g, 0.0);
            setNightEmissive(matByName.mat_can_front_label, g, 0.55);
        }
    });

    const evalCanR = (y) => {
        if (y <= L.shoulderY) return L.rCan;
        const u = Math.min(1, Math.max(0, (y - L.shoulderY) / L.domeH));
        return L.rCan * Math.cos(u * Math.PI * 0.42) + L.rValve * (1 - Math.cos(u * Math.PI * 0.42));
    };

    const bodyGeo = makeLatheProfile([
        [0, 0.010 * S],
        [L.rCan * 0.86, 0.010 * S],
        [L.rCan, 0.018 * S],
        [L.rCan, L.shoulderY - 0.006 * S],
        [L.rCan * 0.96, L.shoulderY],
        [0, L.shoulderY]
    ], 24);
    const bodyMesh = markNamedPart(makeMesh('can_body_shell', bodyGeo, matBody));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const bottomChimeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.008 * S],
        [L.rCan * 0.82, 0.008 * S],
        [L.rCan * 0.92, 0],
        [L.rChime, 0.004 * S],
        [L.rChime, L.chimeH],
        [L.rCan * 0.98, L.chimeH + 0.004 * S],
        [0, L.chimeH + 0.004 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('can_bottom_chime', bottomChimeGeo, matMetal)));
    bottomChimeGeo.dispose();

    const baseBumperGeo = makeLatheProfile([
        [L.rCan * 0.64, 0.001 * S],
        [L.rCan * 0.88, 0.001 * S],
        [L.rCan * 0.90, 0.007 * S],
        [L.rCan * 0.64, 0.007 * S],
        [L.rCan * 0.64, 0.001 * S]
    ], 20);
    animGroup.add(makeMesh('can_base_bumper', baseBumperGeo, matRubber));
    baseBumperGeo.dispose();

    const topChimeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCan * 0.92, L.shoulderY - 0.008 * S],
        [L.rChime, L.shoulderY - 0.004 * S],
        [L.rChime, L.shoulderY + 0.007 * S],
        [L.rCan * 0.93, L.shoulderY + 0.010 * S],
        [L.rCan * 0.92, L.shoulderY - 0.008 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('can_top_chime', topChimeGeo, matMetal)));
    topChimeGeo.dispose();

    const domePts = [[0, L.shoulderY - 0.004 * S], [L.rCan * 0.95, L.shoulderY - 0.004 * S]];
    for (let i = 0; i <= 7; i++) {
        const u = i / 7;
        const y = L.shoulderY + u * L.domeH;
        const r = evalCanR(y);
        domePts.push([r, y]);
    }
    domePts.push([0, L.domeTopY]);
    const domeGeo = makeLatheProfile(domePts, 24);
    animGroup.add(markNamedPart(makeMesh('can_shoulder_dome', domeGeo, matMetal)));
    domeGeo.dispose();

    const donutY0 = L.shoulderY + L.domeH * 0.14;
    const donutY1 = L.shoulderY + L.domeH * 0.48;
    const donutGeo = makeLatheProfile([
        [evalCanR(donutY0) - 0.004 * S, donutY0],
        [evalCanR(donutY0) + 0.006 * S, donutY0 + 0.003 * S],
        [evalCanR(donutY1) + 0.006 * S, donutY1 - 0.002 * S],
        [evalCanR(donutY1) - 0.004 * S, donutY1],
        [evalCanR(donutY0) - 0.004 * S, donutY0]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('can_color_donut', donutGeo, matPaint)));
    donutGeo.dispose();

    const valveCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.domeTopY - 0.006 * S],
        [L.rValve * 1.12, L.domeTopY - 0.004 * S],
        [L.rValve * 1.14, L.valveTopY - 0.003 * S],
        [L.rValve * 0.94, L.valveTopY],
        [L.rValve * 0.72, L.valveTopY - 0.005 * S],
        [0, L.valveTopY - 0.005 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('can_valve_cup', valveCupGeo, matMetal)));
    valveCupGeo.dispose();

    const nozzlePivot = mountPivotAtLocal('nozzle_pivot', animGroup, [0, L.valveTopY - 0.005 * S, 0], {
        role: 'nozzle_press',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.008 * S, 0] },
        slideAxis: [0, 1, 0]
    });

    const stemGeo = makeLatheProfile([
        [0, -0.004 * S],
        [L.rStem, -0.004 * S],
        [L.rStem, L.stemH + 0.004 * S],
        [0, L.stemH + 0.004 * S]
    ], 12);
    nozzlePivot.add(makeMesh('nozzle_stem', stemGeo, matNozzle));
    stemGeo.dispose();

    const actGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.stemH - 0.002 * S],
        [L.rNozzle * 0.94, L.stemH - 0.002 * S],
        [L.rNozzle, L.stemH + 0.004 * S],
        [L.rNozzle * 0.96, L.stemH + L.nozzleH - 0.005 * S],
        [L.rNozzle * 0.80, L.stemH + L.nozzleH],
        [0, L.stemH + L.nozzleH - 0.004 * S]
    ], 18));
    nozzlePivot.add(markNamedPart(makeMesh('nozzle_actuator', actGeo, matNozzle)));
    actGeo.dispose();

    const bezelGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.012 * S, 0.003 * S, 2, 2.3);
    const bezelMesh = makeMesh('nozzle_orifice_bezel', bezelGeo, matRubber);
    bezelMesh.position.set(0, L.nozzleMidY, L.rNozzle - 0.002 * S);
    nozzlePivot.add(bezelMesh);
    bezelGeo.dispose();

    const jetDotGeo = makeLatheProfile([
        [0, 0], [0.0055 * S, 0], [0.0055 * S, 0.006 * S], [0.0025 * S, 0.007 * S], [0, 0.007 * S]
    ], 12);
    const jetDotMesh = makeMesh('nozzle_jet_dot', jetDotGeo, matPaint);
    jetDotMesh.rotation.x = Math.PI * 0.5;
    jetDotMesh.position.set(0, L.nozzleMidY, L.rNozzle + 0.002 * S);
    nozzlePivot.add(jetDotMesh);
    jetDotGeo.dispose();

    const ridgeGeo = makeRoundedBox(L.rNozzle * 1.12, 0.004 * S, 0.004 * S, 0.0015 * S, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const ridge = makeMesh(`nozzle_finger_ridge_${i + 1}`, ridgeGeo, matRubber);
        ridge.position.set(0, L.stemH + L.nozzleH - 0.001 * S, (i - 1) * 0.008 * S);
        nozzlePivot.add(ridge);
    }
    ridgeGeo.dispose();

    const labelH = L.bodyH * (hasGripBand ? 0.56 : 0.68);
    const labelCenterOffsetY = hasGripBand ? L.bodyH * 0.11 : 0.0;
    const labelW = L.rCan * 1.42;

    mountSurfaceDecal('can_front_label', bodyMesh, matFrontLabel, [labelW, labelH], {
        face: '+z',
        surfaceOffset: 0.0045,
        offsetUV: [0, labelCenterOffsetY],
        conformToSurface: 'auto',
        conformSegX: 12,
        conformSegY: 2,
        parent: animGroup
    });

    mountSurfaceDecal('can_back_spec_label', bodyMesh, matBackLabel, [labelW * 0.86, labelH * 0.86], {
        face: '-z',
        surfaceOffset: 0.0045,
        offsetUV: [0, labelCenterOffsetY],
        conformToSurface: 'auto',
        conformSegX: 10,
        conformSegY: 2,
        parent: animGroup
    });

    const dripSpecs = [
        { ang: 0.62, dropLen: 0.068 * S, r: 0.0052 * S },
        { ang: 0.88, dropLen: 0.042 * S, r: 0.0044 * S },
        { ang: -0.74, dropLen: 0.052 * S, r: 0.0048 * S }
    ];
    for (const [idx, dp] of dripSpecs.entries()) {
        const c = Math.cos(dp.ang), s = Math.sin(dp.ang);
        const yStart = L.shoulderY + L.domeH * 0.18;
        const yEnd = L.shoulderY - dp.dropLen;
        const pts = [];
        for (let k = 0; k <= 5; k++) {
            const t = k / 5;
            const y = yStart + (yEnd - yStart) * t;
            const rOut = evalCanR(y) + (y <= L.shoulderY ? 0.0025 * S : 0.004 * S);
            pts.push([s * rOut, y, c * rOut]);
        }
        const dripGeo = makeTaperedTube(pts, [dp.r * 0.9, dp.r * 0.72, dp.r * 1.15], 8, 6);
        animGroup.add(makeMesh(`can_paint_drip_${idx + 1}`, dripGeo, matPaint));
        dripGeo.dispose();
    }

    const beadGeo = makeSmoothBlob(0.0085 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleY: 1.25, seed: 17 });
    const beadMesh = makeMesh('can_paint_drop_bead', beadGeo, matPaint);
    beadMesh.position.set(Math.sin(0.62) * (L.rCan + 0.003 * S), L.shoulderY - 0.070 * S, Math.cos(0.62) * (L.rCan + 0.003 * S));
    animGroup.add(beadMesh);
    beadGeo.dispose();

    if (hasGripBand) {
        const gripGeo = makeLatheProfile([
            [L.rCan - 0.002 * S, L.gripY0],
            [L.rGrip, L.gripY0 + 0.004 * S],
            [L.rGrip, L.gripY1 - 0.004 * S],
            [L.rCan - 0.002 * S, L.gripY1],
            [L.rCan - 0.002 * S, L.gripY0]
        ], 24);
        animGroup.add(markNamedPart(makeMesh('can_grip_band', gripGeo, matRubber)));
        gripGeo.dispose();

        const gripRibGeo = makeRoundedBox(0.007 * S, (L.gripY1 - L.gripY0) * 0.72, 0.006 * S, 0.002 * S, 1, 2.2);
        const gripRibAngles = [0.65, 1.25, 1.85, -0.65, -1.25, -1.85];
        for (const [ri, ang] of gripRibAngles.entries()) {
            const rib = makeMesh(`can_grip_rib_${ri + 1}`, gripRibGeo, matRubber);
            rib.position.set(Math.sin(ang) * (L.rGrip + 0.001 * S), (L.gripY0 + L.gripY1) * 0.5, Math.cos(ang) * (L.rGrip + 0.001 * S));
            rib.rotation.y = ang;
            animGroup.add(rib);
        }
        gripRibGeo.dispose();

        const clipPts = [
            [0, L.gripY1 - 0.008 * S, -(L.rGrip - 0.002 * S)],
            [0, L.gripY1 - 0.002 * S, -(L.rGrip + 0.014 * S)],
            [0, (L.gripY0 + L.gripY1) * 0.5, -(L.rGrip + 0.017 * S)],
            [0, L.gripY0 + 0.006 * S, -(L.rGrip + 0.013 * S)],
            [0, L.gripY0 - 0.004 * S, -(L.rGrip + 0.019 * S)]
        ];
        const clipGeo = makeTaperedTube(clipPts, 0.008 * S, 10, 6, { profile: 'strap', aspect: 0.42, normalHint: [0, 0, -1] });
        animGroup.add(markNamedPart(makeMesh('can_back_clip', clipGeo, matMetal)));
        clipGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        for (const [rIdx, rx] of [-0.012 * S, 0.012 * S].entries()) {
            const rev = makeMesh(`can_clip_rivet_${rIdx + 1}`, rivetGeo, matMetal);
            rev.position.set(rx, L.gripY1 - 0.010 * S, -(L.rGrip + 0.001 * S));
            animGroup.add(rev);
        }
        rivetGeo.dispose();
    }

    if (hasClearCap) {
        const capPivot = mountPivotAtLocal('cap_pivot', animGroup, [0, L.shoulderY + 0.004 * S, 0], {
            role: 'protective_cap',
            kind: 'prismatic_slide',
            axes: ['y'],
            limitsMeters: { y: [0, 0.14 * S] },
            slideAxis: [0, 1, 0]
        });

        const clearDomeGeo = makeLatheProfile([
            [L.rCap * 0.94, 0.008 * S],
            [L.rCap, 0.012 * S],
            [L.rCap * 0.98, L.capH - 0.018 * S],
            [L.rCap * 0.84, L.capH - 0.004 * S],
            [L.rCap * 0.52, L.capH],
            [0, L.capH]
        ], 24);
        capPivot.add(markNamedPart(makeMesh('can_clear_cap_dome', clearDomeGeo, matClearCap, false)));
        clearDomeGeo.dispose();

        const capRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCap * 0.90, -0.002 * S],
            [L.rCap + 0.004 * S, 0.002 * S],
            [L.rCap + 0.004 * S, 0.014 * S],
            [L.rCap * 0.90, 0.016 * S],
            [L.rCap * 0.90, -0.002 * S]
        ], 24));
        capPivot.add(markNamedPart(makeMesh('can_cap_rim_collar', capRimGeo, matRubber)));
        capRimGeo.dispose();

        const capTopRingGeo = makeLatheProfile([
            [L.rCap * 0.44, L.capH - 0.002 * S],
            [L.rCap * 0.56, L.capH - 0.002 * S],
            [L.rCap * 0.56, L.capH + 0.004 * S],
            [L.rCap * 0.44, L.capH + 0.004 * S],
            [L.rCap * 0.44, L.capH - 0.002 * S]
        ], 20);
        capPivot.add(makeMesh('can_cap_top_ring', capTopRingGeo, matPaint));
        capTopRingGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_muzzle', nozzlePivot, [0, L.nozzleMidY, L.rNozzle + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addAutoCollider(animGroup, { name: 'col_spray_can_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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