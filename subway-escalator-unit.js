// Asset: subway_escalator_unit | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Archetype: #13 road_track_bridge (6.0m grid-locked modular transit unit) | Rig: static_diorama
// Descending -Z (upper concourse entry_port) to +Z (lower platform exit_port) for hero front-3/4 step readability.

export const meta = {
    id: 'subway_escalator_unit',
    name: 'Subway Escalator Unit',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_transit_6m', 'vertical_circulation', 'walkable_ramp'],
    sceneTags: ['subway', 'metro', 'escalator', 'station', 'transit', 'railway', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_steel', options: ['metro_steel', 'tokyo_ceramic', 'cyber_transit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        riseHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.6, step: 0.2 },
        stepCount: { type: 'number', group: 'structure', default: 14, min: 10, max: 18, step: 2 },
        hasOverheadGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Metro Steel Standard', values: { colorway: 'metro_steel', accentColor: '', riseHeight: 2.2, stepCount: 14, hasOverheadGantry: true, nightMode: false } },
        compact_min: { label: 'Compact Low-Rise Open', values: { colorway: 'metro_steel', accentColor: '', riseHeight: 1.8, stepCount: 10, hasOverheadGantry: false, nightMode: false } },
        grand_max: { label: 'Grand High-Rise Gantry', values: { colorway: 'tokyo_ceramic', accentColor: '', riseHeight: 2.6, stepCount: 18, hasOverheadGantry: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Express', values: { colorway: 'cyber_transit', accentColor: '#00E5FF', riseHeight: 2.4, stepCount: 16, hasOverheadGantry: true, nightMode: true } },
        alt_silhouette: { label: 'Clean Ceramic Open', values: { colorway: 'tokyo_ceramic', accentColor: '#FF9E2C', riseHeight: 2.0, stepCount: 12, hasOverheadGantry: false, nightMode: false } }
    },
    relatedAssets: ['subway_turnstile_gate', 'metro_platform_screen_door', 'subway_ticket_kiosk', 'metro_rail_track_straight'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_steel', 'tokyo_ceramic', 'cyber_transit'], 'metro_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const riseHeight = clamp(options.riseHeight, 1.8, 2.6, 2.2);
    const stepCount = clampInt(options.stepCount, 10, 18, 14);
    const hasOverheadGantry = options.hasOverheadGantry !== undefined ? Boolean(options.hasOverheadGantry) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, riseHeight, stepCount, hasOverheadGantry, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_steel: {
            concrete: '#5E6670', steel: '#B8C4D0', tread: '#3A414A',
            rubber: '#20242A', safety: '#F2C12E', glass: '#8FD3F4', glow: '#3FB950', signBg: '#193556'
        },
        tokyo_ceramic: {
            concrete: '#D6D2C8', steel: '#C8CFD8', tread: '#464E58',
            rubber: '#252930', safety: '#F5B82E', glass: '#A7DFF5', glow: '#FF9E2C', signBg: '#1C4B3B'
        },
        cyber_transit: {
            concrete: '#2A303A', steel: '#6C7A8C', tread: '#242A33',
            rubber: '#161920', safety: '#FFB800', glass: '#58C4F6', glow: '#00E5FF', signBg: '#12192B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const snap = 6.0;
    const lowerDeckH = 0.20;
    const upperY = lowerDeckH + riseHeight;
    const lowerLen = 1.30;
    const upperLen = 1.30;
    const slopeZTop = -snap * 0.5 + upperLen;
    const slopeZBot = snap * 0.5 - lowerLen;
    const slopeRunZ = slopeZBot - slopeZTop;
    const slopeAngle = Math.atan2(riseHeight, slopeRunZ);
    const slopeLen = Math.hypot(slopeRunZ, riseHeight);

    const L = strictLayout({
        snap,
        lowerDeckH,
        riseH: riseHeight,
        upperY,
        lowerLen,
        upperLen,
        slopeZTop,
        slopeZBot,
        slopeRunZ,
        slopeAngle,
        slopeLen,
        treadW: 1.12,
        skirtW: 0.24,
        outerW: 1.68,
        landingW: 1.92,
        balustradeH: 0.94,
        glassThick: 0.024,
        trussDepth: 0.54,
        rButton: 0.036,
        rBollard: 0.068,
        gantryH: 2.38,
        stepCount,
        hasOverheadGantry
    });

    const matConcrete = makeMat('mat_esc_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03,
        weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_esc_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'panel_lines'
    });
    const matTread = makeMat('mat_esc_tread', 'metal_hardware', {
        color: pal.tread, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'metal'
    });
    const matRubber = makeMat('mat_esc_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.72, metalness: 0.04,
        microKind: 'rubber'
    });
    const matSafety = makeMat('mat_esc_safety', 'primary_surface', {
        color: pal.safety, roughness: 0.44, metalness: 0.04
    });
    const matGlass = makeMat('mat_esc_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_esc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matStopRed = makeMat('mat_esc_stop_red', 'cloth_accent', {
        color: '#D63845', roughness: 0.34, metalness: 0.08
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_esc_concrete) matByName.mat_esc_concrete.color.set(p.concrete);
        if (matByName.mat_esc_steel) matByName.mat_esc_steel.color.set(p.steel);
        if (matByName.mat_esc_tread) matByName.mat_esc_tread.color.set(p.tread);
        if (matByName.mat_esc_rubber) matByName.mat_esc_rubber.color.set(p.rubber);
        if (matByName.mat_esc_safety) matByName.mat_esc_safety.color.set(p.safety);
        if (matByName.mat_esc_glass) matByName.mat_esc_glass.color.set(p.glass);
        if (matByName.mat_esc_glow) {
            matByName.mat_esc_glow.color.set(g);
            setDayEmissive(matByName.mat_esc_glow, g, 0.32);
            setNightEmissive(matByName.mat_esc_glow, g, 1.55);
        }
    });

    // 1. Primary Structural Landings & Upper Concourse Pier (exact z = ±3.000m flat seams)
    const lowerLanding = markNamedPart(makeMesh(
        'esc_lower_landing',
        makeRoundedBox(L.landingW, L.lowerDeckH, L.lowerLen, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matConcrete
    ));
    lowerLanding.position.set(0, L.lowerDeckH * 0.5, L.snap * 0.5 - L.lowerLen * 0.5);
    animGroup.add(lowerLanding);

    const upperDeckH = 0.22;
    const upperLanding = markNamedPart(makeMesh(
        'esc_upper_landing',
        makeRoundedBox(L.landingW, upperDeckH, L.upperLen, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matConcrete
    ));
    upperLanding.position.set(0, L.upperY - upperDeckH * 0.5, -L.snap * 0.5 + L.upperLen * 0.5);
    animGroup.add(upperLanding);

    const pierH = L.upperY - upperDeckH + 0.02;
    const upperPier = markNamedPart(makeMesh(
        'esc_upper_pier',
        makeRoundedBox(L.outerW - 0.08, pierH, L.upperLen - 0.14, 0.024, { segments: 1, smoothness: 2.5 }),
        matConcrete
    ));
    upperPier.position.set(0, pierH * 0.5, -L.snap * 0.5 + L.upperLen * 0.5 + 0.04);
    animGroup.add(upperPier);

    const motorHatch = markNamedPart(makeMesh(
        'esc_motor_access_hatch',
        makeRecessedPanel(0.76, 0.92, 0.08, 0.05, 0.045, 0.008, { upAxis: '-z' }),
        matTread
    ));
    motorHatch.position.set(0, Math.min(pierH * 0.52, 0.96), -L.snap * 0.5 + 0.10);
    animGroup.add(motorHatch);

    const upperBasePlinth = makeMesh(
        'esc_upper_pier_plinth',
        makeRoundedBox(L.outerW + 0.06, 0.16, L.upperLen - 0.04, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matTread
    );
    upperBasePlinth.position.set(0, 0.08, -L.snap * 0.5 + L.upperLen * 0.5 + 0.01);
    animGroup.add(upperBasePlinth);

    // 2. Inclined Structural Truss & Underbelly Cross-Bracing
    const trussPts = [
        [L.slopeZTop - 0.18, L.upperY - 0.02],
        [L.slopeZBot + 0.18, L.lowerDeckH - 0.02],
        [L.slopeZBot + 0.18, Math.max(0.03, L.lowerDeckH - 0.16)],
        [L.slopeZBot - 0.22, 0.03],
        [L.slopeZTop - 0.18, L.upperY - L.trussDepth - 0.08]
    ];
    const trussSpineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trussPts, L.treadW + 0.08, 0.014, { axis: 'x', bevelSegments: 1 }));
    const trussSpine = markNamedPart(makeMesh('esc_truss_core', trussSpineGeo, matTread));
    animGroup.add(trussSpine);
    trussSpineGeo.dispose();

    const midSupportZ = -0.35;
    const midFrac = (midSupportZ - L.slopeZTop) / L.slopeRunZ;
    const midTrussY = L.upperY - midFrac * L.riseH - L.trussDepth * 0.72;
    const midFootPad = markNamedPart(makeMesh(
        'esc_mid_support_foot',
        makeRoundedBox(L.outerW - 0.24, 0.12, 0.34, 0.014, 1, 2.5),
        matConcrete
    ));
    midFootPad.position.set(0, 0.06, midSupportZ);
    animGroup.add(midFootPad);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.treadW * 0.5 - 0.06);
        makeStrutBetween(`esc_mid_column_${tag}`, [sx, 0.08, midSupportZ], [sx, midTrussY + 0.06, midSupportZ], 0.055, matTread, { embed: 0.03, parent: animGroup });
        makeStrutBetween(`esc_diag_brace_${tag}`, [sx, 0.10, midSupportZ], [sx, L.upperY - L.trussDepth - 0.10, L.slopeZTop + 0.06], 0.038, matSteel, { embed: 0.03, parent: animGroup });
    }
    makeStrutBetween('esc_mid_crossbar', [-(L.treadW * 0.5 - 0.06), midTrussY * 0.55, midSupportZ], [L.treadW * 0.5 - 0.06, midTrussY * 0.55, midSupportZ], 0.032, matSteel, { embed: 0.02, parent: animGroup });

    // 3. Escalator Steps & Raised Yellow Safety Demarcation Treads
    const stepDZ = L.slopeRunZ / L.stepCount;
    const stepDY = L.riseH / L.stepCount;
    const stepGeo = makeRoundedBox(L.treadW, stepDY + 0.05, stepDZ + 0.04, 0.008, 1, 2.6);
    const stepYellowGeo = makeRoundedBox(L.treadW - 0.03, 0.016, 0.044, 0.004, 1, 2.6);
    const stepSideStripeGeo = makeRoundedBox(0.032, 0.015, stepDZ * 0.84, 0.003, 1, 2.6);

    for (let i = 0; i < L.stepCount; i++) {
        const zStep = L.slopeZTop + (i + 0.5) * stepDZ;
        const yStepTop = L.upperY - (i + 1) * stepDY;
        const stepMesh = makeMesh(`esc_step_${i + 1}`, stepGeo, matTread);
        stepMesh.position.set(0, yStepTop - (stepDY + 0.05) * 0.5 + 0.01, zStep);
        animGroup.add(stepMesh);

        const yEdge = makeMesh(`esc_step_edge_${i + 1}`, stepYellowGeo, matSafety);
        yEdge.position.set(0, yStepTop + 0.014, zStep + stepDZ * 0.5 - 0.016);
        animGroup.add(yEdge);

        for (const sgn of [-1, 1]) {
            const sideEdge = makeMesh(`esc_step_side_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, stepSideStripeGeo, matSafety);
            sideEdge.position.set(sgn * (L.treadW * 0.5 - 0.028), yStepTop + 0.014, zStep);
            animGroup.add(sideEdge);
        }
    }
    stepGeo.dispose();
    stepYellowGeo.dispose();
    stepSideStripeGeo.dispose();

    // 4. Comb Plates & Floor Access Plates
    const accessPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.treadW + 0.06, 0.016, 0.62, 0.004, 1, 2.6));
    const combPlateGeo = makeRoundedBox(L.treadW + 0.04, 0.018, 0.14, 0.004, 1, 2.6);

    const lowerAccess = markNamedPart(makeMesh('esc_access_plate_lower', accessPlateGeo, matSteel));
    lowerAccess.position.set(0, L.lowerDeckH + 0.008, L.slopeZBot + 0.44);
    const lowerComb = markNamedPart(makeMesh('esc_comb_plate_lower', combPlateGeo, matSafety));
    lowerComb.position.set(0, L.lowerDeckH + 0.009, L.slopeZBot + 0.05);

    const upperAccess = markNamedPart(makeMesh('esc_access_plate_upper', accessPlateGeo, matSteel));
    upperAccess.position.set(0, L.upperY + 0.008, L.slopeZTop - 0.44);
    const upperComb = markNamedPart(makeMesh('esc_comb_plate_upper', combPlateGeo, matSafety));
    upperComb.position.set(0, L.upperY + 0.009, L.slopeZTop - 0.05);

    animGroup.add(lowerAccess, lowerComb, upperAccess, upperComb);
    accessPlateGeo.dispose();
    combPlateGeo.dispose();

    // 5. Left & Right Stainless Skirt Deckings, Tempered Glass Balustrades & Rubber Handrails
    const skirtPts = [
        [-2.90, L.upperY + 0.16],
        [L.slopeZTop, L.upperY + 0.16],
        [L.slopeZBot, L.lowerDeckH + 0.16],
        [2.90, L.lowerDeckH + 0.16],
        [2.90, L.lowerDeckH - 0.01],
        [L.slopeZBot - 0.12, L.lowerDeckH - 0.01],
        [L.slopeZTop - 0.12, L.upperY - L.trussDepth],
        [-2.90, L.upperY - L.trussDepth]
    ];
    const skirtGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(skirtPts, L.skirtW, 0.012, { axis: 'x', bevelSegments: 1 }));

    const glassPts = [
        [-2.74, L.upperY + L.balustradeH],
        [L.slopeZTop + 0.08, L.upperY + L.balustradeH],
        [L.slopeZBot - 0.08, L.lowerDeckH + L.balustradeH],
        [2.74, L.lowerDeckH + L.balustradeH],
        [2.74, L.lowerDeckH + 0.14],
        [L.slopeZBot, L.lowerDeckH + 0.14],
        [L.slopeZTop, L.upperY + 0.14],
        [-2.74, L.upperY + 0.14]
    ];
    const glassGeo = makeBeveledExtrude(glassPts, L.glassThick, 0.004, { axis: 'x', bevelSegments: 1 });

    const railPath = [
        [0, L.upperY + 0.36, -2.76],
        [0, L.upperY + 0.68, -2.90],
        [0, L.upperY + L.balustradeH + 0.02, -2.78],
        [0, L.upperY + L.balustradeH + 0.03, L.slopeZTop + 0.06],
        [0, L.lowerDeckH + L.balustradeH + 0.03, L.slopeZBot - 0.06],
        [0, L.lowerDeckH + L.balustradeH + 0.02, 2.78],
        [0, L.lowerDeckH + 0.68, 2.90],
        [0, L.lowerDeckH + 0.36, 2.76]
    ];
    const railGeo = makeTaperedTube(railPath, 0.044, {
        profile: 'rect', aspect: 0.62, normalHint: [0, 1, 0],
        tubularSeg: 30, radialSeg: 8
    });

    const ledPath = [
        [0, L.upperY + 0.09, L.slopeZTop - 0.55],
        [0, L.upperY + 0.09, L.slopeZTop],
        [0, L.lowerDeckH + 0.09, L.slopeZBot],
        [0, L.lowerDeckH + 0.09, L.slopeZBot + 0.55]
    ];
    const ledGeo = makeTaperedTube(ledPath, 0.015, {
        profile: 'rect', aspect: 0.85, normalHint: [0, 1, 0],
        tubularSeg: 18, radialSeg: 6
    });

    const newelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skirtW + 0.03, 0.34, 0.24, 0.022, 1, 2.5));
    const stopCollarGeo = makeLatheProfile([[0, 0], [L.rButton * 1.35, 0], [L.rButton * 1.35, 0.024], [L.rButton, 0.028], [0, 0.028]], 10);
    const stopBtnGeo = makeLatheProfile([[0, 0], [L.rButton * 0.9, 0], [L.rButton * 0.9, 0.028], [0, 0.032]], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const deckX = sgn * (L.treadW * 0.5 + L.skirtW * 0.5 + 0.015);
        const innerSkirtX = sgn * (L.treadW * 0.5 + 0.022);

        const skirt = markNamedPart(makeMesh(`esc_skirt_casing_${tag}`, skirtGeo, matSteel));
        skirt.position.set(deckX, 0, 0);
        animGroup.add(skirt);

        const glass = markNamedPart(makeMesh(`esc_glass_balustrade_${tag}`, glassGeo, matGlass, false));
        glass.position.set(deckX, 0, 0);
        animGroup.add(glass);

        const handrail = markNamedPart(makeMesh(`esc_handrail_${tag}`, railGeo, matRubber));
        handrail.position.set(deckX, 0, 0);
        animGroup.add(handrail);

        const ledStrip = makeMesh(`esc_skirt_led_${tag}`, ledGeo, matGlow, false);
        ledStrip.position.set(innerSkirtX, 0, 0);
        animGroup.add(ledStrip);

        const newelLow = makeMesh(`esc_newel_lower_${tag}`, newelGeo, matSteel);
        newelLow.position.set(deckX, L.lowerDeckH + 0.24, 2.74);
        const newelHigh = makeMesh(`esc_newel_upper_${tag}`, newelGeo, matSteel);
        newelHigh.position.set(deckX, L.upperY + 0.24, -2.74);
        animGroup.add(newelLow, newelHigh);

        const stopCollar = makeMesh(`esc_stop_collar_${tag}`, stopCollarGeo, matSafety);
        stopCollar.rotation.x = Math.PI * 0.5;
        stopCollar.position.set(deckX, L.lowerDeckH + 0.26, 2.86);
        const stopBtn = makeMesh(`esc_stop_button_${tag}`, stopBtnGeo, matStopRed);
        stopBtn.rotation.x = Math.PI * 0.5;
        stopBtn.position.set(deckX, L.lowerDeckH + 0.26, 2.88);
        animGroup.add(stopCollar, stopBtn);
    }
    skirtGeo.dispose();
    glassGeo.dispose();
    railGeo.dispose();
    ledGeo.dispose();
    newelGeo.dispose();
    stopCollarGeo.dispose();
    stopBtnGeo.dispose();

    // 6. Tertiary Metro Decals, Directional Bollards & Asymmetric Service Box
    const matDirArrow = makeCanvasDecal('mat_esc_dir_arrow', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.20);
        ctx2d.lineTo(w * 0.76, h * 0.54);
        ctx2d.lineTo(w * 0.60, h * 0.54);
        ctx2d.lineTo(w * 0.60, h * 0.78);
        ctx2d.lineTo(w * 0.40, h * 0.78);
        ctx2d.lineTo(w * 0.40, h * 0.54);
        ctx2d.lineTo(w * 0.24, h * 0.54);
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const bollardGeo = makeRoundedBox(0.14, 0.54, 0.14, 0.020, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bX = sgn * (L.outerW * 0.5 + 0.04);
        const bollard = markNamedPart(makeMesh(`esc_dir_bollard_${tag}`, bollardGeo, matTread));
        bollard.position.set(bX, L.lowerDeckH + 0.26, 2.74);
        animGroup.add(bollard);
        mountSurfaceDecal(`esc_dir_indicator_${tag}`, bollard, matDirArrow, [0.11, 0.11], {
            face: '+z', shape: 'circle', offsetUV: [0, 0.14], surfaceOffset: 0.005, parent: animGroup
        });
    }
    bollardGeo.dispose();

    const matFloorCaution = makeCanvasDecal('mat_esc_floor_caution', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2C12E';
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + 22, 0);
            ctx2d.lineTo(sx + 22 - h * 0.4, h);
            ctx2d.lineTo(sx - h * 0.4, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181D24';
        ctx2d.fillRect(w * 0.12, h * 0.24, w * 0.76, h * 0.52);
        ctx2d.fillStyle = '#F2C12E';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HOLD HANDRAIL', w * 0.5, h * 0.50, w * 0.70);
    }, { width: 512, height: 128, roughness: 0.78 });
    mountSurfaceDecal('esc_floor_caution_decal', lowerLanding, matFloorCaution, [1.08, 0.24], {
        face: '+y', offsetUV: [0, -0.34], surfaceOffset: 0.005, parent: animGroup
    });

    // Asymmetric side service control cabinet on upper pier (+X)
    const serviceBox = markNamedPart(makeMesh(
        'esc_service_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.62, 0.46, 0.016, 1, 2.5)),
        matSteel
    ));
    serviceBox.position.set(L.outerW * 0.5 + 0.03, Math.min(L.upperY * 0.48, 0.95), -2.28);
    animGroup.add(serviceBox);

    const matServiceLabel = makeCanvasDecal('mat_esc_service_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#F2C12E';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#F2C12E';
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('METRO', w * 0.5, h * 0.38, w * 0.8);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('UNIT E-04', w * 0.5, h * 0.68, w * 0.8);
    }, { width: 256, height: 256, roughness: 0.42 });
    mountSurfaceDecal('esc_service_placard', serviceBox, matServiceLabel, [0.34, 0.34], {
        face: '+x', surfaceOffset: 0.005, parent: animGroup
    });

    // 7. Optional Overhead Metro Wayfinding Gantry
    if (L.hasOverheadGantry) {
        const gantryZ = 2.28;
        const postX = L.outerW * 0.5 + 0.04;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.gantryH + 0.04, 0.11, 0.014, 1, 2.6));
        const footGeo = makeRoundedBox(0.18, 0.06, 0.18, 0.012, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`esc_gantry_post_${tag}`, postGeo, matTread));
            post.position.set(sgn * postX, L.lowerDeckH + L.gantryH * 0.5 - 0.01, gantryZ);
            const foot = makeMesh(`esc_gantry_foot_${tag}`, footGeo, matSteel);
            foot.position.set(sgn * postX, L.lowerDeckH + 0.025, gantryZ);
            animGroup.add(post, foot);
        }
        postGeo.dispose();
        footGeo.dispose();

        const signBox = markNamedPart(makeMesh(
            'esc_gantry_signbox',
            bakeConvexEdgeHighlight(makeRoundedBox(postX * 2 + 0.18, 0.42, 0.20, 0.020, 1, 2.5)),
            matTread
        ));
        signBox.position.set(0, L.lowerDeckH + L.gantryH - 0.14, gantryZ);
        animGroup.add(signBox);

        const matGantrySign = makeCanvasDecal('mat_esc_gantry_sign', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.signBg;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(0, h - 18, w, 18);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PLATFORM 1-2  ·  EXIT A', 36, h * 0.46, w * 0.74);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.moveTo(w - 64, h * 0.24);
            ctx2d.lineTo(w - 28, h * 0.66);
            ctx2d.lineTo(w - 100, h * 0.66);
            ctx2d.closePath();
            ctx2d.fill();
        }, {
            width: 512, height: 128, transparent: false, roughness: 0.22,
            dayEmissive: '#DCEEFF', dayEmissiveIntensity: 0.25,
            nightEmissive: '#DCEEFF', nightEmissiveIntensity: 1.25
        });

        mountSurfaceDecal('esc_gantry_sign_front', signBox, matGantrySign, [postX * 2 - 0.08, 0.32], {
            face: '+z', surfaceOffset: 0.005, parent: animGroup
        });
        mountSurfaceDecal('esc_gantry_sign_back', signBox, matGantrySign, [postX * 2 - 0.08, 0.32], {
            face: '-z', surfaceOffset: 0.005, parent: animGroup
        });

        const lampGeo = makeRoundedBox(0.28, 0.03, 0.08, 0.006, 1, 2.5);
        for (const lx of [-0.46, 0.46]) {
            const lamp = makeMesh(`esc_gantry_downlight_${lx > 0 ? 'l' : 'r'}`, lampGeo, matGlow, false);
            lamp.position.set(lx, L.lowerDeckH + L.gantryH - 0.36, gantryZ);
            animGroup.add(lamp);
        }
        lampGeo.dispose();
    }

    // 8. Modular Transit Ports & Analytical Colliders (OBB Ramp + Landings)
    addSocket('entry_port', animGroup, [0, L.upperY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.lowerDeckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_lower_landing', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.lowerDeckH * 0.5, L.snap * 0.5 - L.lowerLen * 0.5],
        halfExtents: [L.landingW * 0.5, L.lowerDeckH * 0.5, L.lowerLen * 0.5]
    });
    addCollider({
        name: 'col_upper_landing', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.upperY * 0.5, -L.snap * 0.5 + L.upperLen * 0.5],
        halfExtents: [L.landingW * 0.5, L.upperY * 0.5, L.upperLen * 0.5]
    });
    addCollider({
        name: 'col_escalator_ramp', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.lowerDeckH + L.riseH * 0.5 - 0.18, 0],
        rot: [L.slopeAngle, 0, 0],
        halfExtents: [L.outerW * 0.5, 0.24, L.slopeLen * 0.5]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}