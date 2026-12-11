// Asset: music_stage_truss_pillar | Pack: music_stage | OpenPoly3D V1.0 Recipe
// 4-Chord Stylized Concert Box Truss Pillar with Articulated Moving-Head Spotlight, Side PAR Cans & Rear DMX Loom
export const meta = {
    id: 'music_stage_truss_pillar',
    name: 'Music Stage Truss Pillar',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['stage_truss', 'lighting_rig', 'cable_management', 'top_mount'],
    sceneTags: ['music_stage', 'truss', 'pillar', 'concert', 'lighting', 'rig', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tour_silver', options: ['tour_silver', 'stealth_black', 'festival_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trussHeight: { type: 'number', group: 'proportion', default: 2.80, min: 2.20, max: 3.40, step: 0.30 },
        bayCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 1 },
        hasSideParCans: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Touring Silver Rig', values: { colorway: 'tour_silver', accentColor: '', trussHeight: 2.80, bayCount: 6, hasSideParCans: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Club Pillar', values: { colorway: 'stealth_black', accentColor: '', trussHeight: 2.20, bayCount: 4, hasSideParCans: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Arena Main Tower', values: { colorway: 'tour_silver', accentColor: '', trussHeight: 3.40, bayCount: 8, hasSideParCans: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Live Concert Show', values: { colorway: 'stealth_black', accentColor: '#00E5FF', trussHeight: 3.10, bayCount: 7, hasSideParCans: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Festival Gold Column', values: { colorway: 'festival_gold', accentColor: '#FF3B6B', trussHeight: 2.50, bayCount: 5, hasSideParCans: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stage_monitor_wedge', 'concert_line_array_speaker', 'dj_mixer_console', 'stage_spotlight_bar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tour_silver', 'stealth_black', 'festival_gold'], 'tour_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trussHeight = clamp(options.trussHeight, 2.20, 3.40, 2.80);
    const bayCount = clampInt(options.bayCount, 4, 8, 6);
    const hasSideParCans = options.hasSideParCans !== undefined ? Boolean(options.hasSideParCans) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trussHeight, bayCount, hasSideParCans, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tour_silver: { truss: '#C4CFD9', base: '#2D333C', hardware: '#D4A24C', rubber: '#22262C', strap: '#E69F24', glow: '#00E5FF' },
        stealth_black: { truss: '#3A414B', base: '#21252C', hardware: '#B8C4D0', rubber: '#181B20', strap: '#C93B4B', glow: '#FF3B6B' },
        festival_gold: { truss: '#CFA454', base: '#2B2E36', hardware: '#E5D3A6', rubber: '#202228', strap: '#2F6FD6', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.tour_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const footH = 0.024 * S;
    const basePlateH = 0.046 * S;
    const baseTopY = footH + basePlateH - 0.004 * S;
    const topPlateH = 0.036 * S;
    const headBaseH = 0.095 * S;
    const chordH = Math.max(1.4 * S, (trussHeight - 0.56) * S);
    const trussTopY = baseTopY + chordH;

    const L = strictLayout({
        S,
        bayCount,
        footH,
        basePlateW: 0.78 * S,
        basePlateH,
        basePlateD: 0.78 * S,
        baseTopY,
        chordHalf: 0.145 * S,
        chordH,
        trussTopY,
        rChord: 0.024 * S,
        rCoupler: 0.033 * S,
        rBrace: 0.0115 * S,
        rDiag: 0.0095 * S,
        topPlateW: 0.42 * S,
        topPlateH,
        topPlateD: 0.42 * S,
        headBaseW: 0.28 * S,
        headBaseH,
        headBaseD: 0.24 * S,
        yokeSpanX: 0.24 * S,
        yokeArmH: 0.23 * S,
        headW: 0.175 * S,
        headH: 0.165 * S,
        headD: 0.22 * S,
        rLens: 0.062 * S,
        rPar: 0.068 * S,
        rCable: 0.014 * S
    });

    const matTruss = makeMat('mat_truss_metal', 'primary_surface', {
        color: pal.truss, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matBase = makeMat('mat_base_steel', 'secondary_trim', {
        color: pal.base, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.72,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matHardware = makeMat('mat_hardware_brass', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_rubber_cable', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matStrap = makeMat('mat_safety_accent', 'cloth_accent', {
        color: pal.strap, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.56,
        depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_stage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalPlaqueMat = makeCanvasDecal('decal_stage_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#1E222A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E6A822';
        for (let i = -h; i < w + h; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 22, 0);
            ctx.lineTo(i + 22 - h * 0.35, 28);
            ctx.lineTo(i - h * 0.35, 28);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(i, h - 28);
            ctx.lineTo(i + 22, h - 28);
            ctx.lineTo(i + 22 - h * 0.35, h);
            ctx.lineTo(i - h * 0.35, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#9BA7B6';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 34, w - 20, h - 68);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STAGE RIG · T-01', w * 0.5, h * 0.44, w - 52);
        ctx.fillStyle = '#E6A822';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('MAX LOAD 250KG · DMX512', w * 0.5, h * 0.68, w - 52);
    }, { width: 512, height: 224, roughness: 0.36, metalness: 0.15, transparent: false });

    const decalDmxMat = makeCanvasDecal('decal_dmx_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0B1622';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 5;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CH 001', w * 0.5, h * 0.42, w - 32);
        ctx.fillStyle = '#7CEEFF';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('DMX LOCK · OK', w * 0.5, h * 0.74, w - 32);
    }, {
        width: 256, height: 128, roughness: 0.18, metalness: 0.08, transparent: false,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tour_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_truss_metal) matByName.mat_truss_metal.color.set(p.truss);
        if (matByName.mat_base_steel) matByName.mat_base_steel.color.set(p.base);
        if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.hardware);
        if (matByName.mat_rubber_cable) matByName.mat_rubber_cable.color.set(p.rubber);
        if (matByName.mat_safety_accent) matByName.mat_safety_accent.color.set(p.strap);
        if (matByName.mat_stage_glow) {
            matByName.mat_stage_glow.color.set(g);
            setDayEmissive(matByName.mat_stage_glow, g, 0.28);
            setNightEmissive(matByName.mat_stage_glow, g, 1.55);
        }
        if (matByName.decal_dmx_screen) {
            setDayEmissive(matByName.decal_dmx_screen, g, 0.25);
            setNightEmissive(matByName.decal_dmx_screen, g, 0.95);
        }
    });

    // ---- 1. Heavy Weighted Base Plate & Outrigger Feet ----
    const baseGroup = makeGroup('truss_base_group');
    animGroup.add(baseGroup);

    const basePlate = markNamedPart(makeMesh(
        'truss_base_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.basePlateW, L.basePlateH, L.basePlateD, 0.016 * S, 2, 2.5)),
        matBase
    ));
    basePlate.position.set(0, L.footH + L.basePlateH * 0.5 - 0.004 * S, 0);
    baseGroup.add(basePlate);

    const baseSubPlate = makeMesh(
        'truss_base_riser_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chordHalf * 2 + 0.14 * S, 0.022 * S, L.chordHalf * 2 + 0.14 * S, 0.008 * S, 2, 2.5)),
        matTruss
    );
    baseSubPlate.position.set(0, L.baseTopY + 0.009 * S, 0);
    baseGroup.add(baseSubPlate);

    const footGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.052 * S, L.footH], [0, L.footH]], 10);
    const boltGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.016 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.basePlateW * 0.5 - 0.08 * S);
            const fz = sz * (L.basePlateD * 0.5 - 0.08 * S);
            const foot = makeMesh(`base_rubber_foot_${tag}`, footGeo, matRubber);
            foot.position.set(fx, 0, fz);
            const bolt = makeMesh(`base_ballast_bolt_${tag}`, boltGeo, matHardware);
            bolt.position.set(fx, L.baseTopY - 0.002 * S, fz);
            baseGroup.add(foot, bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    const plaqueFrame = markNamedPart(makeMesh(
        'base_id_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.092 * S, 0.022 * S, 0.006 * S, 1, 2.6)),
        matBase
    ));
    plaqueFrame.position.set(0, L.baseTopY + 0.036 * S, L.basePlateD * 0.5 - 0.048 * S);
    plaqueFrame.rotation.x = -0.35;
    baseGroup.add(plaqueFrame);
    mountSurfaceDecal('base_id_plaque_decal', plaqueFrame, decalPlaqueMat, [0.285 * S, 0.078 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: plaqueFrame
    });

    // ---- 2. 4-Chord Box Truss Column & Zigzag Web Bracing ----
    const columnGroup = makeGroup('truss_column_group');
    animGroup.add(columnGroup);

    const chordGeo = makeLatheProfile([
        [0, -0.015 * S], [L.rChord, -0.015 * S], [L.rChord, L.chordH + 0.015 * S], [0, L.chordH + 0.015 * S]
    ], 10);
    const couplerGeo = makeLatheProfile([
        [0, 0], [L.rCoupler, 0], [L.rCoupler, 0.068 * S], [L.rChord + 0.004 * S, 0.082 * S], [0, 0.082 * S]
    ], 10);
    const pinGeo = makeRoundedBox(L.rCoupler * 2.55, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5);

    const corners = [
        [L.chordHalf, L.chordHalf, 'lf'],
        [-L.chordHalf, L.chordHalf, 'rf'],
        [-L.chordHalf, -L.chordHalf, 'rb'],
        [L.chordHalf, -L.chordHalf, 'lb']
    ];

    for (const [cx, cz, tag] of corners) {
        const chord = markNamedPart(makeMesh(`truss_chord_${tag}`, chordGeo, matTruss));
        chord.position.set(cx, L.baseTopY, cz);
        const coupBot = makeMesh(`truss_coupler_bot_${tag}`, couplerGeo, matHardware);
        coupBot.position.set(cx, L.baseTopY + 0.014 * S, cz);
        const coupTop = makeMesh(`truss_coupler_top_${tag}`, couplerGeo, matHardware);
        coupTop.position.set(cx, L.trussTopY - 0.004 * S, cz);
        coupTop.rotation.x = Math.PI;
        const pinBot = makeMesh(`truss_pin_bot_${tag}`, pinGeo, matStrap);
        pinBot.position.set(cx, L.baseTopY + 0.048 * S, cz);
        const pinTop = makeMesh(`truss_pin_top_${tag}`, pinGeo, matStrap);
        pinTop.position.set(cx, L.trussTopY - 0.044 * S, cz);
        columnGroup.add(chord, coupBot, coupTop, pinBot, pinTop);
    }
    chordGeo.dispose();
    couplerGeo.dispose();
    pinGeo.dispose();

    const webBotY = L.baseTopY + 0.095 * S;
    const webTopY = L.trussTopY - 0.095 * S;
    const bayH = (webTopY - webBotY) / L.bayCount;

    for (let b = 0; b <= L.bayCount; b++) {
        const yRing = webBotY + b * bayH;
        for (let f = 0; f < 4; f++) {
            const cA = corners[f];
            const cB = corners[(f + 1) % 4];
            makeStrutBetween(`truss_horiz_b${b}_f${f}`, [cA[0], yRing, cA[1]], [cB[0], yRing, cB[1]], L.rBrace, matTruss, {
                parent: columnGroup, embed: 0.012 * S, radialSeg: 6
            });
            if (b < L.bayCount) {
                const yLo = yRing + 0.018 * S;
                const yHi = yRing + bayH - 0.018 * S;
                const flip = (b + f) % 2 === 0;
                const pStart = flip ? [cA[0], yLo, cA[1]] : [cB[0], yLo, cB[1]];
                const pEnd = flip ? [cB[0], yHi, cB[1]] : [cA[0], yHi, cA[1]];
                makeStrutBetween(`truss_diag_b${b}_f${f}`, pStart, pEnd, L.rDiag, matTruss, {
                    parent: columnGroup, embed: 0.012 * S, radialSeg: 6
                });
            }
        }
    }

    // Internal vertical LED uplight bar (localized <= 10% emissive accent)
    const ledHousingH = (webTopY - webBotY) * 0.86;
    const ledBarY = (webBotY + webTopY) * 0.5;
    const ledHousing = markNamedPart(makeMesh(
        'truss_inner_led_bar',
        makeRoundedBox(0.036 * S, ledHousingH, 0.026 * S, 0.006 * S, 1, 2.6),
        matBase
    ));
    ledHousing.position.set(0, ledBarY, -0.02 * S);
    const ledStrip = makeMesh(
        'truss_inner_led_strip',
        makeRoundedBox(0.018 * S, ledHousingH - 0.04 * S, 0.012 * S, 0.004 * S, 1, 2.5),
        matGlow,
        false
    );
    ledStrip.position.set(0, ledBarY, -0.003 * S);
    columnGroup.add(ledHousing, ledStrip);
    makeStrutBetween('led_bar_mount_bot', [0, webBotY + 0.05 * S, -0.02 * S], [0, webBotY + 0.05 * S, -L.chordHalf], 0.009 * S, matBase, { parent: columnGroup, embed: 0.012 * S, radialSeg: 6 });
    makeStrutBetween('led_bar_mount_top', [0, webTopY - 0.05 * S, -0.02 * S], [0, webTopY - 0.05 * S, -L.chordHalf], 0.009 * S, matBase, { parent: columnGroup, embed: 0.012 * S, radialSeg: 6 });

    // ---- 3. Top Rigging Plate & Articulated Moving-Head Spotlight ----
    const topPlateY = L.trussTopY + L.topPlateH * 0.5 - 0.004 * S;
    const topPlate = markNamedPart(makeMesh(
        'truss_top_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.topPlateW, L.topPlateH, L.topPlateD, 0.012 * S, 2, 2.5)),
        matBase
    ));
    topPlate.position.set(0, topPlateY, 0);
    columnGroup.add(topPlate);

    const eyeboltGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const eb = makeMesh(`top_rigging_eyebolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, eyeboltGeo, matHardware);
            eb.position.set(sx * (L.topPlateW * 0.5 - 0.042 * S), L.trussTopY + L.topPlateH + 0.008 * S, sz * (L.topPlateD * 0.5 - 0.042 * S));
            eb.rotation.y = Math.PI * 0.25 * sx * sz;
            columnGroup.add(eb);
        }
    }
    eyeboltGeo.dispose();

    const headBaseY = L.trussTopY + L.topPlateH + L.headBaseH * 0.5 - 0.006 * S;
    const headBase = markNamedPart(makeMesh(
        'moving_head_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headBaseW, L.headBaseH, L.headBaseD, 0.016 * S, 2, 2.4)),
        matBase
    ));
    headBase.position.set(0, headBaseY, 0);
    animGroup.add(headBase);

    const dmxBezel = makeMesh(
        'moving_head_dmx_bezel',
        makeRecessedPanel(0.115 * S, 0.056 * S, 0.018 * S, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '+z' }),
        matTruss
    );
    dmxBezel.position.set(0, headBaseY, L.headBaseD * 0.5 + 0.003 * S);
    animGroup.add(dmxBezel);
    mountSurfaceDecal('moving_head_dmx_screen', dmxBezel, decalDmxMat, [0.094 * S, 0.038 * S], {
        face: '+z', surfaceOffset: 0.004 * S, parent: dmxBezel
    });

    const yawY = L.trussTopY + L.topPlateH + L.headBaseH - 0.008 * S;
    const spotYawPivot = markNamedPart(mountPivotAtLocal('spot_yaw_pivot', animGroup, [0, yawY, 0], {
        role: 'spotlight_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    }));

    const yokeCollarGeo = makeLatheProfile([[0, -0.012 * S], [0.068 * S, -0.012 * S], [0.064 * S, 0.028 * S], [0, 0.028 * S]], 12);
    const yokeCollar = makeMesh('spot_yoke_collar', yokeCollarGeo, matHardware);
    yokeCollarGeo.dispose();
    const yokeCross = markNamedPart(makeMesh(
        'spot_yoke_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.yokeSpanX + 0.052 * S, 0.038 * S, 0.072 * S, 0.010 * S, 2, 2.4)),
        matBase
    ));
    yokeCross.position.set(0, 0.038 * S, 0);
    spotYawPivot.add(yokeCollar, yokeCross);

    const tiltKnobGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.018 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]], 10);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const arm = makeMesh(
            `spot_yoke_arm_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.yokeArmH, 0.068 * S, 0.010 * S, 2, 2.4)),
            matBase
        );
        arm.position.set(sx * (L.yokeSpanX * 0.5 + 0.006 * S), 0.036 * S + L.yokeArmH * 0.5, 0);
        const knob = makeMesh(`spot_tilt_knob_${tag}`, tiltKnobGeo, matHardware);
        knob.position.set(sx * (L.yokeSpanX * 0.5 + 0.022 * S), 0.036 * S + L.yokeArmH - 0.042 * S, 0);
        knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        spotYawPivot.add(arm, knob);
    }
    tiltKnobGeo.dispose();

    const tiltLocalY = 0.036 * S + L.yokeArmH - 0.042 * S;
    const spotTiltPivot = markNamedPart(mountPivotAtLocal('spot_tilt_pivot', spotYawPivot, [0, tiltLocalY, 0], {
        role: 'spotlight_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-110, 110] }
    }));
    const spotTiltOff = makeOffsetGroup(spotTiltPivot, 'spot_tilt_offset', { rot: [-0.26, 0, 0] });

    const headBody = markNamedPart(makeMesh(
        'spot_head_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.022 * S, 2, 2.4)),
        matBase
    ));
    spotTiltOff.add(headBody);

    for (let i = 0; i < 4; i++) {
        const finY = (-0.048 + i * 0.032) * S;
        const fin = makeMesh(`spot_heatsink_fin_${i}`, makeRoundedBox(L.headW * 0.78, 0.012 * S, 0.026 * S, 0.003 * S, 1, 2.5), matTruss);
        fin.position.set(0, finY, -L.headD * 0.5 - 0.006 * S);
        spotTiltOff.add(fin);
    }

    const bezelGeo = makeLatheProfile([
        [0, 0], [L.rLens + 0.018 * S, 0], [L.rLens + 0.022 * S, 0.034 * S],
        [L.rLens + 0.006 * S, 0.044 * S], [L.rLens - 0.004 * S, 0.036 * S], [0, 0.036 * S]
    ], 14);
    const frontBezel = markNamedPart(makeMesh('spot_lens_bezel', bezelGeo, matHardware));
    frontBezel.rotation.x = Math.PI * 0.5;
    frontBezel.position.set(0, 0, L.headD * 0.5 - 0.006 * S);
    bezelGeo.dispose();

    const ledCoreGeo = makeLatheProfile([[0, 0], [L.rLens * 0.86, 0], [L.rLens * 0.82, 0.014 * S], [0, 0.014 * S]], 12);
    const ledCore = makeMesh('spot_led_emitter', ledCoreGeo, matGlow, false);
    ledCore.rotation.x = Math.PI * 0.5;
    ledCore.position.set(0, 0, L.headD * 0.5 + 0.006 * S);
    ledCoreGeo.dispose();

    const lensGeo = new THREE.SphereGeometry(L.rLens * 0.94, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.42);
    const frontLens = makeMesh('spot_fresnel_lens', lensGeo, matGlass, false);
    frontLens.rotation.x = Math.PI * 0.5;
    frontLens.position.set(0, 0, L.headD * 0.5 + 0.014 * S);
    lensGeo.dispose();
    spotTiltOff.add(frontBezel, ledCore, frontLens);

    // ---- 4. Optional Asymmetric Side PAR Can Spotlights (Structure Knob) ----
    if (hasSideParCans) {
        const parSpecs = [
            { tag: 'l', sx: 1, y: L.trussTopY - 0.52 * S, yaw: 0.38, pitch: 0.28 },
            { tag: 'r', sx: -1, y: L.trussTopY - 0.96 * S, yaw: -0.44, pitch: 0.22 }
        ];
        const parBodyGeo = makeLatheProfile([
            [0, -0.095 * S], [L.rPar * 0.72, -0.095 * S], [L.rPar * 0.86, -0.068 * S],
            [L.rPar, 0.048 * S], [L.rPar * 1.06, 0.072 * S], [L.rPar * 0.88, 0.072 * S], [0, 0.046 * S]
        ], 12);
        const parCoreGeo = makeLatheProfile([[0, 0], [L.rPar * 0.78, 0], [L.rPar * 0.74, 0.012 * S], [0, 0.012 * S]], 10);
        const parLensGeo = new THREE.SphereGeometry(L.rPar * 0.82, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.36);
        const clampGeo = makeRoundedBox(0.056 * S, 0.048 * S, 0.062 * S, 0.010 * S, 1, 2.5);

        for (const ps of parSpecs) {
            const parGrp = makeGroup(`side_par_can_${ps.tag}`);
            parGrp.position.set(ps.sx * (L.chordHalf + 0.095 * S), ps.y, L.chordHalf * 0.65);
            animGroup.add(parGrp);

            const cClamp = makeMesh(`par_c_clamp_${ps.tag}`, clampGeo, matHardware);
            cClamp.position.set(-ps.sx * 0.095 * S, 0, L.chordHalf * 0.35);
            parGrp.add(cClamp);
            makeStrutBetween(`par_mount_arm_${ps.tag}`, [-ps.sx * 0.095 * S, 0, L.chordHalf * 0.35], [0, 0, 0], 0.013 * S, matHardware, {
                parent: parGrp, embed: 0.012 * S, radialSeg: 6
            });

            const canAim = makeGroup(`par_can_aim_${ps.tag}`);
            canAim.rotation.set(ps.pitch, ps.yaw, 0);
            parGrp.add(canAim);

            const parBody = markNamedPart(makeMesh(`par_can_barrel_${ps.tag}`, parBodyGeo, matBase));
            parBody.rotation.x = Math.PI * 0.5;
            const parCore = makeMesh(`par_can_led_${ps.tag}`, parCoreGeo, matGlow, false);
            parCore.rotation.x = Math.PI * 0.5;
            parCore.position.set(0, 0, 0.052 * S);
            const parLens = makeMesh(`par_can_lens_${ps.tag}`, parLensGeo, matGlass, false);
            parLens.rotation.x = Math.PI * 0.5;
            parLens.position.set(0, 0, 0.058 * S);
            canAim.add(parBody, parCore, parLens);
        }
        parBodyGeo.dispose();
        parCoreGeo.dispose();
        parLensGeo.dispose();
        clampGeo.dispose();
    }

    // ---- 5. Rear DMX Distribution Box, Vertical Cable Loom & Floor Coil (Back-3/4 Polish) ----
    const dmxBoxY = L.baseTopY + 0.34 * S;
    const dmxBox = markNamedPart(makeMesh(
        'rear_dmx_distro_box',
        makeRecessedPanel(0.24 * S, 0.16 * S, 0.095 * S, 0.018 * S, 0.022 * S, 0.006 * S, { upAxis: '-z' }),
        matBase
    ));
    dmxBox.position.set(0, dmxBoxY, -L.chordHalf - 0.032 * S);
    animGroup.add(dmxBox);

    const xlrGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.022 * S], [0, 0.022 * S]], 8);
    for (let p = -1; p <= 1; p++) {
        const portMat = p === 0 ? matStrap : matHardware;
        const port = makeMesh(`rear_xlr_port_${p + 1}`, xlrGeo, portMat);
        port.rotation.x = -Math.PI * 0.5;
        port.position.set(p * 0.058 * S, dmxBoxY, -L.chordHalf - 0.068 * S);
        animGroup.add(port);
    }
    xlrGeo.dispose();

    const loomX = -L.chordHalf - 0.028 * S;
    const loomZ = -L.chordHalf - 0.012 * S;
    const loomPts = [
        [-0.08 * S, dmxBoxY + 0.06 * S, -L.chordHalf - 0.03 * S],
        [loomX, dmxBoxY + 0.18 * S, loomZ],
        [loomX - 0.008 * S, (dmxBoxY + L.trussTopY) * 0.5, loomZ - 0.008 * S],
        [loomX, L.trussTopY - 0.14 * S, loomZ],
        [-0.06 * S, headBaseY, -L.headBaseD * 0.45]
    ];
    const cableLoom = markNamedPart(makeMesh(
        'rear_power_cable_loom',
        makeTaperedTube(loomPts, L.rCable, 18, 8),
        matRubber
    ));
    animGroup.add(cableLoom);

    const tieGeo = makeRoundedBox(0.064 * S, 0.022 * S, 0.056 * S, 0.006 * S, 1, 2.5);
    for (let t = 0; t < 3; t++) {
        const ty = webBotY + (t + 0.75) * ((webTopY - webBotY) / 3);
        const tie = makeMesh(`cable_velcro_tie_${t}`, tieGeo, matStrap);
        tie.position.set(-L.chordHalf - 0.012 * S, ty, -L.chordHalf - 0.004 * S);
        animGroup.add(tie);
    }
    tieGeo.dispose();

    const coilCenterX = 0.23 * S;
    const coilCenterZ = -0.22 * S;
    const coilR = 0.095 * S;
    const coilPts = [];
    for (let k = 0; k < 16; k++) {
        const ang = (k / 16) * Math.PI * 2;
        coilPts.push([
            coilCenterX + Math.cos(ang) * coilR,
            L.baseTopY + L.rCable * 0.92,
            coilCenterZ + Math.sin(ang) * coilR
        ]);
    }
    const floorCoil = markNamedPart(makeMesh(
        'base_spare_cable_coil',
        makeTaperedTube(coilPts, L.rCable * 0.95, 24, 8, { closed: true }),
        matRubber
    ));
    animGroup.add(floorCoil);

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('top_stack', animGroup, [0, L.trussTopY + L.topPlateH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('vfx_muzzle', spotTiltOff, [0, 0, L.headD * 0.5 + 0.045 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });
    addSocket('slot_1', animGroup, [0, L.baseTopY, L.basePlateD * 0.28], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseGroup, { name: 'col_truss_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(columnGroup, { name: 'col_truss_column', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(spotYawPivot, { name: 'col_moving_head', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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