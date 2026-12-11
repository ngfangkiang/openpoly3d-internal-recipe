// Asset: subway_escalator | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (6.0m modular metro vertical transit span) | Rig: static_diorama
// Features: Inclined truss, grooved treads, glass/steel balustrades, looped handrails, skirt LEDs, wayfinding totem

export const meta = {
    id: 'subway_escalator',
    name: 'Subway Escalator',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_metro_6m', 'vertical_transit', 'elevated_walkway'],
    sceneTags: ['subway', 'metro', 'escalator', 'transit', 'station', 'modular', 'urban'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_steel', options: ['metro_steel', 'tokyo_emerald', 'cyber_transit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        riseHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.6, max: 2.4, step: 0.2 },
        stepCount: { type: 'number', group: 'structure', default: 12, min: 10, max: 16, step: 2 },
        hasGlassBalustrade: { type: 'boolean', group: 'structure', default: true },
        hasEntryBollards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Metro Stainless Hero', values: { colorway: 'metro_steel', accentColor: '', riseHeight: 2.0, stepCount: 12, hasGlassBalustrade: true, hasEntryBollards: true, nightMode: false } },
        compact_min: { label: 'Low-Rise Heavy Steel', values: { colorway: 'metro_steel', accentColor: '', riseHeight: 1.6, stepCount: 10, hasGlassBalustrade: false, hasEntryBollards: false, nightMode: false } },
        grand_max: { label: 'High-Rise Emerald Glass', values: { colorway: 'tokyo_emerald', accentColor: '', riseHeight: 2.4, stepCount: 16, hasGlassBalustrade: true, hasEntryBollards: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Express', values: { colorway: 'cyber_transit', accentColor: '#00E5FF', riseHeight: 2.0, stepCount: 14, hasGlassBalustrade: true, hasEntryBollards: true, nightMode: true } },
        alt_silhouette: { label: 'Industrial Armored Span', values: { colorway: 'tokyo_emerald', accentColor: '#FF9E2C', riseHeight: 2.2, stepCount: 12, hasGlassBalustrade: false, hasEntryBollards: true, nightMode: false } }
    },
    relatedAssets: ['metro_ticket_gate', 'subway_platform_screen_door', 'metro_station_signage_totem', 'subway_tunnel_track'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_steel', 'tokyo_emerald', 'cyber_transit'], 'metro_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const riseHeight = clamp(options.riseHeight, 1.6, 2.4, 2.0);
    const stepCount = clampInt(options.stepCount, 10, 16, 12);
    const hasGlassBalustrade = options.hasGlassBalustrade !== undefined ? Boolean(options.hasGlassBalustrade) : true;
    const hasEntryBollards = options.hasEntryBollards !== undefined ? Boolean(options.hasEntryBollards) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, riseHeight, stepCount, hasGlassBalustrade, hasEntryBollards, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_steel: { truss: '#B8C4D0', trim: '#3A414A', tread: '#525964', pier: '#7A828E', yellow: '#F2C94C', glass: '#8FD3F4', glow: '#3FB950', lineBg: '#2F6FD6', lineCode: 'M1' },
        tokyo_emerald: { truss: '#DCE4EC', trim: '#2E5E4E', tread: '#464E58', pier: '#6E757E', yellow: '#F5B82E', glass: '#A2E3D4', glow: '#3FB950', lineBg: '#2E6F40', lineCode: 'G4' },
        cyber_transit: { truss: '#3A424E', trim: '#1E232C', tread: '#2E3440', pier: '#262B34', yellow: '#FF9E2C', glass: '#6AD8FF', glow: '#00E5FF', lineBg: '#C93B4B', lineCode: 'C9' }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const snap = 6.0;
    const halfSnap = snap * 0.5;
    const lowerLen = 1.05;
    const upperLen = 1.05;
    const zRunStart = -halfSnap + lowerLen;
    const zRunEnd = halfSnap - upperLen;
    const runLen = zRunEnd - zRunStart;
    const deckH = 0.16;
    const upperDeckY = deckH + riseHeight;
    const slopeRad = Math.atan2(riseHeight, runLen);
    const slopeLen = Math.hypot(runLen, riseHeight);
    const treadW = 1.12;
    const sideWallW = 0.24;
    const totalW = treadW + sideWallW * 2;
    const trussDepth = 0.54;
    const balH = 0.90;
    const rHandrail = 0.042;

    const L = strictLayout({
        snap, halfSnap, lowerLen, upperLen, zRunStart, zRunEnd, runLen,
        deckH, riseH: riseHeight, upperDeckY, slopeRad, slopeLen,
        treadW, sideWallW, totalW, trussDepth, balH, rHandrail,
        stepCount, hasGlassBalustrade, hasEntryBollards
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matTruss = makeMat('mat_esc_truss', 'metal_hardware', {
        color: pal.truss, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_esc_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82
    });
    const matTread = makeMat('mat_esc_tread', 'metal_hardware', {
        color: pal.tread, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.80, microKind: 'knurled_grip'
    });
    const matPier = makeMat('mat_esc_pier', 'stone_mineral', {
        color: pal.pier, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matRubber = makeMat('mat_esc_rubber', 'secondary_trim', {
        color: '#20242B', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matYellow = makeMat('mat_esc_yellow', 'primary_surface', {
        color: pal.yellow, roughness: 0.52, metalness: 0.04
    });
    const matGlass = makeMat('mat_esc_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_esc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_esc_truss) matByName.mat_esc_truss.color.set(p.truss);
        if (matByName.mat_esc_trim) matByName.mat_esc_trim.color.set(p.trim);
        if (matByName.mat_esc_tread) matByName.mat_esc_tread.color.set(p.tread);
        if (matByName.mat_esc_pier) matByName.mat_esc_pier.color.set(p.pier);
        if (matByName.mat_esc_yellow) matByName.mat_esc_yellow.color.set(p.yellow);
        if (matByName.mat_esc_glass) matByName.mat_esc_glass.color.set(p.glass);
        if (matByName.mat_esc_glow) {
            matByName.mat_esc_glow.color.set(g);
            setDayEmissive(matByName.mat_esc_glow, g, 0.25);
            setNightEmissive(matByName.mat_esc_glow, g, 1.50);
        }
    });

    // 1. Lower & Upper Landing Decks (strictly flat Z-seams at z = ±3.000m)
    const lowerDeck = markNamedPart(makeMesh(
        'esc_lower_landing_deck',
        makeRoundedBox(L.totalW, L.deckH, L.lowerLen, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matPier
    ));
    lowerDeck.position.set(0, L.deckH * 0.5, -L.halfSnap + L.lowerLen * 0.5);
    animGroup.add(lowerDeck);

    const upperDeck = markNamedPart(makeMesh(
        'esc_upper_landing_deck',
        makeRoundedBox(L.totalW, L.deckH, L.upperLen, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matPier
    ));
    upperDeck.position.set(0, L.upperDeckY - L.deckH * 0.5, L.halfSnap - L.upperLen * 0.5);
    animGroup.add(upperDeck);

    // Grooved stainless floor plates & yellow safety comb thresholds
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.treadW - 0.04, 0.022, L.lowerLen - 0.22, 0.005, 1, 2.6));
    const lowerPlate = markNamedPart(makeMesh('esc_lower_access_plate', plateGeo, matTruss));
    lowerPlate.position.set(0, L.deckH + 0.008, -L.halfSnap + L.lowerLen * 0.5 - 0.06);
    const upperPlate = markNamedPart(makeMesh('esc_upper_access_plate', plateGeo, matTruss));
    upperPlate.position.set(0, L.upperDeckY + 0.008, L.halfSnap - L.upperLen * 0.5 + 0.06);
    animGroup.add(lowerPlate, upperPlate);
    plateGeo.dispose();

    const combGeo = makeRoundedBox(L.treadW - 0.02, 0.026, 0.14, 0.005, 1, 2.6);
    const lowerComb = makeMesh('esc_lower_comb_plate', combGeo, matYellow);
    lowerComb.position.set(0, L.deckH + 0.010, L.zRunStart - 0.08);
    const upperComb = makeMesh('esc_upper_comb_plate', combGeo, matYellow);
    upperComb.position.set(0, L.upperDeckY + 0.010, L.zRunEnd + 0.08);
    animGroup.add(lowerComb, upperComb);
    combGeo.dispose();

    // 2. Grounded Rear Mezzanine Support Pier & Maintenance Bay (Back-3/4 Polish)
    const pierH = L.upperDeckY - L.deckH + 0.02;
    const pierD = L.upperLen - 0.08;
    const pierW = L.totalW - 0.10;
    const rearPier = markNamedPart(makeMesh(
        'esc_rear_support_pier',
        makeRoundedBox(pierW, pierH, pierD, 0.024, { segments: 2, smoothness: smoothVal, flatAxes: ['y'] }),
        matPier
    ));
    rearPier.position.set(0, pierH * 0.5, L.halfSnap - L.upperLen * 0.5 - 0.02);
    animGroup.add(rearPier);

    const bayW = Math.min(0.92, pierW * 0.62);
    const bayH = Math.min(1.18, pierH * 0.66);
    const maintBay = markNamedPart(makeMesh(
        'esc_rear_maint_bay',
        makeRecessedPanel(bayW, bayH, 0.08, 0.06, 0.048, 0.008, { face: '+z' }),
        matTrim
    ));
    maintBay.position.set(0, pierH * 0.48, L.halfSnap - 0.06);
    animGroup.add(maintBay);

    const louverGeo = makeRoundedBox(bayW - 0.22, 0.036, 0.036, 0.006, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const lv = makeMesh(`esc_rear_louver_${i + 1}`, louverGeo, matTruss);
        lv.position.set(0, pierH * 0.48 + bayH * 0.16 - i * 0.085, L.halfSnap - 0.052);
        lv.rotation.x = 0.28;
        animGroup.add(lv);
    }
    louverGeo.dispose();

    const matMaintDecal = makeCanvasDecal('mat_esc_maint_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.yellow;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.yellow;
        ctx2d.fillRect(10, 10, w - 20, 44);
        ctx2d.fillStyle = '#14181F';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('METRO DRIVE UNIT 04', w * 0.5, 42, w - 32);
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('AUTHORIZED SERVICE ONLY', w * 0.5, 92, w - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillText('400V AC · AUTO-STOP', w * 0.5, 126, w - 36);
    }, { width: 512, height: 160, dayEmissive: '#000000', dayEmissiveIntensity: 0, nightEmissive: glowHex, nightEmissiveIntensity: 0.45 });
    mountSurfaceDecal('esc_rear_maint_decal', maintBay, matMaintDecal, [bayW * 0.72, 0.22], {
        face: '+z', offsetUV: [0, -bayH * 0.26], surfaceOffset: 0.005, parent: animGroup
    });

    // 3. Inclined Structural Truss Side Walls & Underside Belly Pan
    const trussPoly = [
        [-L.halfSnap + 0.04, 0.02],
        [-L.halfSnap + 0.04, L.deckH + 0.14],
        [L.zRunStart, L.deckH + 0.14],
        [L.zRunEnd, L.upperDeckY + 0.14],
        [L.halfSnap - 0.04, L.upperDeckY + 0.14],
        [L.halfSnap - 0.04, L.upperDeckY - L.trussDepth],
        [L.zRunEnd + 0.14, L.upperDeckY - L.trussDepth],
        [L.zRunStart + 0.26, 0.02]
    ];
    const sideTrussGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trussPoly, L.sideWallW - 0.02, 0.012, { axis: 'x', bevelSegments: 2 }));
    const trussSideX = L.treadW * 0.5 + L.sideWallW * 0.5;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const trussMesh = markNamedPart(makeMesh(`esc_side_truss_${tag}`, sideTrussGeo, matTruss));
        trussMesh.position.set(sgn * trussSideX, 0, 0);
        animGroup.add(trussMesh);

        // Side skirt dark inner trim strip & recessed skirt LED lighting
        const ledStrip = makeMesh(
            `esc_skirt_led_${tag}`,
            makeRoundedBox(0.028, 0.026, L.slopeLen - 0.08, 0.005, 1, 2.6),
            matGlow,
            false
        );
        ledStrip.position.set(sgn * (L.treadW * 0.5 + 0.008), L.deckH + L.riseH * 0.5 + 0.11, 0);
        ledStrip.rotation.x = -L.slopeRad;
        animGroup.add(ledStrip);

        // External diagonal structural rib braces along outer truss flanks
        const outX = sgn * (L.totalW * 0.5 + 0.012);
        const ribA = makeStrutBetween(
            `esc_truss_rib_${tag}_1`,
            [outX, L.deckH + 0.06, L.zRunStart + 0.10],
            [outX, L.upperDeckY + 0.06, L.zRunEnd - 0.10],
            0.024, matTrim, { embed: 0.018, radialSeg: 8, parent: animGroup }
        );
        const ribB = makeStrutBetween(
            `esc_truss_rib_${tag}_2`,
            [outX, 0.14, L.zRunStart + 0.45],
            [outX, L.upperDeckY - L.trussDepth + 0.12, L.zRunEnd + 0.06],
            0.026, matTrim, { embed: 0.018, radialSeg: 8, parent: animGroup }
        );
        if (ribA) ribA.castShadow = true;
        if (ribB) ribB.castShadow = true;
    }
    sideTrussGeo.dispose();

    // Solid inclined belly pan underneath the steps
    const bellyPan = markNamedPart(makeMesh(
        'esc_inclined_belly_pan',
        makeRoundedBox(L.treadW + 0.06, 0.28, L.slopeLen + 0.36, 0.016, 1, 2.5),
        matTrim
    ));
    bellyPan.position.set(0, L.deckH + L.riseH * 0.5 - 0.18, 0);
    bellyPan.rotation.x = -L.slopeRad;
    animGroup.add(bellyPan);

    // 4. Stepped Escalator Treads & Yellow Safety Demarcation Nosings
    const stepDZ = L.runLen / L.stepCount;
    const stepDY = L.riseH / L.stepCount;
    const treadGeo = makeRoundedBox(L.treadW - 0.03, stepDY + 0.09, stepDZ + 0.05, 0.008, 1, 2.6);
    const nosingGeo = makeRoundedBox(L.treadW - 0.05, 0.018, 0.038, 0.004, 1, 2.8);
    const sideLineGeo = makeRoundedBox(0.028, 0.016, stepDZ - 0.01, 0.004, 1, 2.8);

    for (let i = 0; i < L.stepCount; i++) {
        const sz = L.zRunStart + (i + 0.5) * stepDZ;
        const sy = L.deckH + (i + 1) * stepDY;
        const tread = makeMesh(`esc_step_tread_${i + 1}`, treadGeo, matTread);
        tread.position.set(0, sy - (stepDY + 0.09) * 0.5, sz);
        animGroup.add(tread);

        const nosing = makeMesh(`esc_step_nosing_${i + 1}`, nosingGeo, matYellow);
        nosing.position.set(0, sy + 0.004, sz - stepDZ * 0.5 + 0.022);
        animGroup.add(nosing);

        if (i % 2 === 0) {
            for (const sgn of [-1, 1]) {
                const sLine = makeMesh(`esc_step_edge_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, sideLineGeo, matYellow);
                sLine.position.set(sgn * (L.treadW * 0.5 - 0.042), sy + 0.004, sz);
                animGroup.add(sLine);
            }
        }
    }
    treadGeo.dispose();
    nosingGeo.dispose();
    sideLineGeo.dispose();

    // 5. Balustrades (Glass vs Heavy Industrial Steel) & Continuous Looped Rubber Handrails
    const balPoly = [
        [-L.halfSnap + 0.24, L.deckH + 0.12],
        [-L.halfSnap + 0.24, L.deckH + L.balH],
        [L.zRunStart - 0.06, L.deckH + L.balH],
        [L.zRunEnd + 0.06, L.upperDeckY + L.balH],
        [L.halfSnap - 0.24, L.upperDeckY + L.balH],
        [L.halfSnap - 0.24, L.upperDeckY + 0.12],
        [L.zRunEnd + 0.02, L.upperDeckY + 0.12],
        [L.zRunStart - 0.02, L.deckH + 0.12]
    ];
    const balThick = L.hasGlassBalustrade ? 0.028 : 0.12;
    const balGeo = makeBeveledExtrude(balPoly, balThick, L.hasGlassBalustrade ? 0.005 : 0.012, { axis: 'x', bevelSegments: 1 });

    // Continuous handrail path along top of balustrade, curving smoothly into both newel boots
    const hrPts = [
        [0, L.deckH + 0.34, -L.halfSnap + 0.22],
        [0, L.deckH + 0.58, -L.halfSnap + 0.10],
        [0, L.deckH + L.balH - 0.04, -L.halfSnap + 0.18],
        [0, L.deckH + L.balH + 0.04, -L.halfSnap + 0.42],
        [0, L.deckH + L.balH + 0.04, L.zRunStart - 0.06],
        [0, L.deckH + L.balH + 0.04 + L.riseH * 0.5, 0],
        [0, L.upperDeckY + L.balH + 0.04, L.zRunEnd + 0.06],
        [0, L.upperDeckY + L.balH + 0.04, L.halfSnap - 0.42],
        [0, L.upperDeckY + L.balH - 0.04, L.halfSnap - 0.18],
        [0, L.upperDeckY + 0.58, L.halfSnap - 0.10],
        [0, L.upperDeckY + 0.34, L.halfSnap - 0.22]
    ];
    const handrailGeo = makeTaperedTube(hrPts, L.rHandrail, 28, 8, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0], capEnds: true });

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.12, 0.16, 0.010, 1, 2.6));
    const newelBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.30, 0.26, 0.018, 2, 2.5));
    const inletBootGeo = makeLatheProfile([[0, 0], [0.055, 0], [0.055, 0.07], [0.042, 0.09], [0, 0.09]], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * trussSideX;

        const balMesh = markNamedPart(makeMesh(
            `esc_balustrade_${tag}`,
            balGeo,
            L.hasGlassBalustrade ? matGlass : matTrim,
            !L.hasGlassBalustrade
        ));
        balMesh.position.set(bx, 0, 0);
        animGroup.add(balMesh);

        const handrail = markNamedPart(makeMesh(`esc_handrail_${tag}`, handrailGeo, matRubber));
        handrail.position.set(bx, 0, 0);
        animGroup.add(handrail);

        // Lower & upper newel end-caps & handrail inlet boots
        const lowerNewel = makeMesh(`esc_newel_lower_${tag}`, newelBaseGeo, matTrim);
        lowerNewel.position.set(bx, L.deckH + 0.24, -L.halfSnap + 0.26);
        const upperNewel = makeMesh(`esc_newel_upper_${tag}`, newelBaseGeo, matTrim);
        upperNewel.position.set(bx, L.upperDeckY + 0.24, L.halfSnap - 0.26);
        animGroup.add(lowerNewel, upperNewel);

        const lowerBoot = makeMesh(`esc_inlet_boot_low_${tag}`, inletBootGeo, matRubber);
        lowerBoot.position.set(bx, L.deckH + 0.34, -L.halfSnap + 0.20);
        lowerBoot.rotation.x = -Math.PI * 0.42;
        const upperBoot = makeMesh(`esc_inlet_boot_up_${tag}`, inletBootGeo, matRubber);
        upperBoot.position.set(bx, L.upperDeckY + 0.34, L.halfSnap - 0.20);
        upperBoot.rotation.x = Math.PI * 0.42;
        animGroup.add(lowerBoot, upperBoot);

        if (L.hasGlassBalustrade) {
            // Stainless glass base clamps along the slope and landings
            const clampFracs = [0.15, 0.40, 0.65, 0.85];
            for (let c = 0; c < clampFracs.length; c++) {
                const u = clampFracs[c];
                const cz = L.zRunStart + u * L.runLen;
                const cy = L.deckH + u * L.riseH + 0.18;
                const cl = makeMesh(`esc_glass_clamp_${tag}_${c + 1}`, clampGeo, matTruss);
                cl.position.set(bx, cy, cz);
                cl.rotation.x = -L.slopeRad;
                animGroup.add(cl);
            }
        } else {
            // Heavy steel rub-rail along armored side balustrade
            const rubRail = makeMesh(
                `esc_armored_rubrail_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.065, L.slopeLen - 0.14, 0.012, 1, 2.5)),
                matTruss
            );
            rubRail.position.set(bx, L.deckH + L.riseH * 0.5 + 0.56, 0);
            rubRail.rotation.x = -L.slopeRad;
            animGroup.add(rubRail);
        }
    }
    balGeo.dispose();
    handrailGeo.dispose();
    clampGeo.dispose();
    newelBaseGeo.dispose();
    inletBootGeo.dispose();

    // 6. Entry/Exit Directional Status Bollards & Asymmetric Hero Wayfinding Totem
    if (L.hasEntryBollards) {
        const matArrowUp = makeCanvasDecal('mat_esc_arrow_up', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121A16';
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
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true });

        const matNoEntry = makeCanvasDecal('mat_esc_no_entry', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#241216';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#E03E4E';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.fillRect(w * 0.22, h * 0.42, w * 0.56, h * 0.16);
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: '#E03E4E', dayEmissiveIntensity: 0.35, nightEmissive: '#FF3B6B', nightEmissiveIntensity: 1.40 });

        const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.76, 0.16, 0.022, 2, 2.5));
        const capGlowGeo = makeRoundedBox(0.14, 0.036, 0.12, 0.008, 1, 2.6);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * trussSideX;

            // Lower entry status bollard (faces -Z toward approaching passengers)
            const lowBol = markNamedPart(makeMesh(`esc_bollard_low_${tag}`, bollardGeo, matTrim));
            lowBol.position.set(bx, L.deckH + 0.36, -L.halfSnap + 0.11);
            animGroup.add(lowBol);

            const lowCap = makeMesh(`esc_bollard_cap_low_${tag}`, capGlowGeo, matGlow, false);
            lowCap.position.set(bx, L.deckH + 0.75, -L.halfSnap + 0.11);
            animGroup.add(lowCap);

            mountSurfaceDecal(`esc_decal_arrow_low_${tag}`, lowBol, matArrowUp, [0.13, 0.13], {
                face: '-z', shape: 'circle', offsetUV: [0, 0.12], surfaceOffset: 0.005, parent: animGroup
            });

            // Upper exit status bollard (faces +Z toward upper concourse)
            const upBol = markNamedPart(makeMesh(`esc_bollard_up_${tag}`, bollardGeo, matTrim));
            upBol.position.set(bx, L.upperDeckY + 0.36, L.halfSnap - 0.11);
            animGroup.add(upBol);

            mountSurfaceDecal(`esc_decal_noentry_up_${tag}`, upBol, matNoEntry, [0.13, 0.13], {
                face: '+z', shape: 'circle', offsetUV: [0, 0.12], surfaceOffset: 0.005, parent: animGroup
            });
        }
        bollardGeo.dispose();
        capGlowGeo.dispose();

        // Asymmetric Hero Wayfinding Totem on Left (+X) Lower Landing
        const totemX = trussSideX + 0.02;
        const totemZ = -L.halfSnap + 0.62;
        const totemPost = markNamedPart(makeMesh(
            'esc_wayfinding_totem_post',
            bakeConvexEdgeHighlight(makeRoundedBox(0.09, 1.56, 0.09, 0.014, 1, 2.5)),
            matTruss
        ));
        totemPost.position.set(totemX, L.deckH + 0.76, totemZ);
        animGroup.add(totemPost);

        const signBox = markNamedPart(makeMesh(
            'esc_wayfinding_sign_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.36, 0.56, 0.018, 2, 2.5)),
            matTrim
        ));
        signBox.position.set(totemX, L.deckH + 1.58, totemZ);
        animGroup.add(signBox);

        const matWayfinding = makeCanvasDecal('mat_esc_wayfinding_sign', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141923';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = pal.lineBg;
            ctx2d.fillRect(14, 14, 96, h - 28);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 48px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText(pal.lineCode, 62, h * 0.62, 84);
            ctx2d.textAlign = 'left';
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('CONCOURSE', 128, 74, w - 144);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('EXIT A · TRACKS 1-2', 128, 120, w - 144);
        }, { width: 512, height: 180, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.18, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95 });

        mountSurfaceDecal('esc_wayfinding_decal_out', signBox, matWayfinding, [0.50, 0.28], {
            face: '+x', surfaceOffset: 0.005, parent: animGroup
        });
        mountSurfaceDecal('esc_wayfinding_decal_in', signBox, matWayfinding, [0.50, 0.28], {
            face: '-x', surfaceOffset: 0.005, parent: animGroup
        });
    }

    // 7. Sockets & Analytical OBB Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.upperDeckY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_lower_landing', type: 'box', parentNode: animGroup,
        center: [0, L.deckH * 0.5, -L.halfSnap + L.lowerLen * 0.5],
        halfExtents: [L.totalW * 0.5, L.deckH * 0.5, L.lowerLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_inclined_ramp', type: 'box', parentNode: animGroup,
        center: [0, L.deckH + L.riseH * 0.5 + 0.30, 0],
        rot: [-L.slopeRad, 0, 0],
        halfExtents: [L.totalW * 0.5, 0.62, L.slopeLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_upper_landing', type: 'box', parentNode: animGroup,
        center: [0, L.upperDeckY * 0.5, L.halfSnap - L.upperLen * 0.5],
        halfExtents: [L.totalW * 0.5, L.upperDeckY * 0.5, L.upperLen * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}