// Asset: tactical_water_jug | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Rugged tactical hydration water jug with recessed sight-glass water gauge, dispensing spigot, MOLLE straps, and chem-light beacon.

export const meta = {
    id: 'tactical_water_jug',
    name: 'Tactical Water Jug',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_hydration', 'field_supply'],
    sceneTags: ['tactical', 'water', 'jug', 'hydration', 'survival', 'military', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_tan', 'arctic_ops', 'rescue_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.78, min: 0.25, max: 0.95, step: 0.05 },
        hasTacticalRig: { type: 'boolean', group: 'structure', default: true },
        hasSpigot: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'OD Field Jug',
            values: { colorway: 'olive_drab', accentColor: '', fillRatio: 0.78, hasTacticalRig: true, hasSpigot: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Patrol Can',
            values: { colorway: 'desert_tan', accentColor: '', fillRatio: 0.35, hasTacticalRig: false, hasSpigot: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Heavy Rescue Reserve',
            values: { colorway: 'rescue_orange', accentColor: '', fillRatio: 0.95, hasTacticalRig: true, hasSpigot: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Night Ops Hydration',
            values: { colorway: 'arctic_ops', accentColor: '#00E5FF', fillRatio: 0.70, hasTacticalRig: true, hasSpigot: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Desert Spigot',
            values: { colorway: 'desert_tan', accentColor: '#FF9E2C', fillRatio: 0.55, hasTacticalRig: false, hasSpigot: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_medkit_case', 'survival_ration_tin', 'field_radio_transceiver', 'tactical_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'arctic_ops', 'rescue_orange'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.25, 0.95, 0.78);
    const hasTacticalRig = options.hasTacticalRig !== undefined ? Boolean(options.hasTacticalRig) : true;
    const hasSpigot = options.hasSpigot !== undefined ? Boolean(options.hasSpigot) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, fillRatio, hasTacticalRig, hasSpigot, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        olive_drab: { body: '#4D5E44', trim: '#2E3430', strap: '#3E4638', metal: '#8F9AA6', valve: '#C93B4B', water: '#2FB4E8', beacon: '#00E5FF', stencil: '#E6DFC8' },
        desert_tan: { body: '#B89B72', trim: '#4A3F33', strap: '#6E5B45', metal: '#9E9689', valve: '#D4573B', water: '#34B8E6', beacon: '#FF9E2C', stencil: '#2D2720' },
        arctic_ops: { body: '#CFD9E2', trim: '#394552', strap: '#4D5B6B', metal: '#A8B7C7', valve: '#2F6FD6', water: '#3AC8FF', beacon: '#00E5FF', stencil: '#2A3440' },
        rescue_orange: { body: '#D95E26', trim: '#2E333B', strap: '#3A414A', metal: '#B8C4D0', valve: '#F2C94C', water: '#2FAEE8', beacon: '#FF9E2C', stencil: '#FFF6E5' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const waterHex = resolveHex(accentColor && nightMode ? accentColor : '', pal.water);

    const L = strictLayout({
        S,
        baseH: 0.030 * S,
        bodyW: 0.280 * S,
        bodyH: 0.340 * S,
        bodyD: 0.172 * S,
        bodyCenterY: 0.030 * S + 0.170 * S,
        shoulderY: 0.030 * S + 0.340 * S,
        handleTopY: 0.030 * S + 0.340 * S + 0.072 * S,
        totalH: 0.442 * S,
        rCorner: 0.026 * S,
        rCap: 0.038 * S,
        rVent: 0.017 * S,
        rSpigot: 0.022 * S,
        rHandle: 0.014 * S,
        rBeacon: 0.011 * S,
        gaugeW: 0.074 * S,
        gaugeH: 0.152 * S,
        gaugeD: 0.024 * S,
        gaugeRecess: 0.014 * S,
        gaugeX: 0.072 * S,
        gaugeZ: 0.086 * S + 0.009 * S,
        spigotY: 0.072 * S,
        strapLowY: 0.090 * S,
        strapHighY: 0.322 * S,
        strapH: 0.022 * S
    });

    const matBody = makeMat('mat_jug_body', 'primary_surface', {
        color: pal.body, roughness: 0.62, metalness: 0.04,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matRubber = makeMat('mat_jug_rubber', 'secondary_trim', {
        color: pal.trim, roughness: 0.86, metalness: 0.02,
        microKind: 'knurled_grip', weathering: 'subtle'
    });
    const matStrap = makeMat('mat_jug_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.82, metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_jug_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matValve = makeMat('mat_jug_valve', 'secondary_trim', {
        color: pal.valve, roughness: 0.36, metalness: 0.08
    });
    const matWater = makeMat('mat_jug_water', 'emissive_core', {
        color: waterHex, roughness: 0.12, metalness: 0.04,
        emissive: waterHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: waterHex, dayEmissiveIntensity: 0.18,
        nightEmissive: waterHex, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_jug_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.16, metalness: 0.04,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.25,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_jug_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });

    const matDecalFront = makeCanvasDecal('mat_jug_stencil_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.fillStyle = pal.stencil;
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillRect(18, 18, w - 36, 46);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 30px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('POTABLE H2O', w * 0.5, 51, w - 60);
        ctx.fillStyle = pal.stencil;
        ctx.font = 'bold 74px monospace';
        ctx.fillText('20L', w * 0.5, 148, w - 56);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 174);
        ctx.bezierCurveTo(w * 0.5 + 34, 218, w * 0.5 + 26, 250, w * 0.5, 250);
        ctx.bezierCurveTo(w * 0.5 - 26, 250, w * 0.5 - 34, 218, w * 0.5, 174);
        ctx.fill();
        ctx.font = 'bold 26px monospace';
        ctx.fillText('FIELD SPEC // 04', w * 0.5, 294, w - 64);
    }, { width: 320, height: 320, roughness: 0.72, metalness: 0.0, alphaTest: 0.15 });

    const matDecalRear = makeCanvasDecal('mat_jug_stencil_rear', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.fillStyle = pal.stencil;
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('NSF-53 // TACTICAL', w * 0.5, 62, w - 40);
        ctx.font = 'bold 24px monospace';
        ctx.fillText('VENT BEFORE POUR', w * 0.5, 102, w - 40);
    }, { width: 384, height: 128, roughness: 0.72, metalness: 0.0, alphaTest: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const bHex = rHex(applied.accentColor, p.beacon);
        const wHex = rHex(applied.accentColor && applied.nightMode ? applied.accentColor : '', p.water);
        if (matByName.mat_jug_body) matByName.mat_jug_body.color.set(p.body);
        if (matByName.mat_jug_rubber) matByName.mat_jug_rubber.color.set(p.trim);
        if (matByName.mat_jug_strap) matByName.mat_jug_strap.color.set(p.strap);
        if (matByName.mat_jug_metal) matByName.mat_jug_metal.color.set(p.metal);
        if (matByName.mat_jug_valve) matByName.mat_jug_valve.color.set(p.valve);
        if (matByName.mat_jug_water) {
            matByName.mat_jug_water.color.set(wHex);
            setDayEmissive(matByName.mat_jug_water, wHex, 0.18);
            setNightEmissive(matByName.mat_jug_water, wHex, 0.95);
        }
        if (matByName.mat_jug_beacon) {
            matByName.mat_jug_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_jug_beacon, bHex, 0.25);
            setNightEmissive(matByName.mat_jug_beacon, bHex, 1.35);
        }
    });

    // 1. Primary Mass: Rubber skid base + 4 corner pads + main polymer jug body
    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.014 * S, L.baseH, L.bodyD + 0.014 * S, 0.012 * S, { segments: 2, smoothness: 2.3 }));
    const baseMesh = makeMesh('jug_base_skid', baseGeo, matRubber);
    baseMesh.position.set(0, L.baseH * 0.5 + 0.006 * S, 0);
    animGroup.add(markNamedPart(baseMesh));
    baseGeo.dispose();

    const footGeo = makeRoundedBox(0.056 * S, 0.012 * S, 0.044 * S, 0.005 * S, 2, 2.3);
    for (const [fi, fx, fz] of [
        [1, -0.098, 0.058], [2, 0.098, 0.058], [3, -0.098, -0.058], [4, 0.098, -0.058]
    ]) {
        const foot = makeMesh(`jug_rubber_foot_${fi}`, footGeo, matRubber);
        foot.position.set(fx * S, 0.006 * S, fz * S);
        animGroup.add(foot);
    }
    footGeo.dispose();

    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, L.rCorner, { segments: 3, smoothness: 2.35, taper: 0.96, taperAnchor: 'bottom' }));
    const bodyMesh = makeMesh('jug_main_body', bodyGeo, matBody);
    bodyMesh.position.set(0, L.bodyCenterY, 0);
    animGroup.add(markNamedPart(bodyMesh));
    bodyGeo.dispose();

    // Upper shoulder deck + sculpted top carry handle
    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.84, 0.022 * S, L.bodyD * 0.78, 0.010 * S, 2, 2.3));
    const deckMesh = makeMesh('jug_shoulder_deck', deckGeo, matBody);
    deckMesh.position.set(0, L.shoulderY - 0.004 * S, 0);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    const handlePts = [
        [-0.072 * S, L.shoulderY - 0.012 * S, 0],
        [-0.068 * S, L.handleTopY - 0.010 * S, 0],
        [-0.048 * S, L.handleTopY, 0],
        [0.018 * S, L.handleTopY, 0],
        [0.036 * S, L.handleTopY - 0.010 * S, 0],
        [0.040 * S, L.shoulderY - 0.012 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, L.rHandle, 18, 10, { profile: 'rect', squareness: 0.55 });
    animGroup.add(markNamedPart(makeMesh('jug_top_handle', handleGeo, matBody)));
    handleGeo.dispose();

    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.rHandle * 2.45, L.rHandle * 2.45, 0.008 * S, 2, 2.3));
    const gripMesh = makeMesh('jug_handle_grip', gripGeo, matRubber);
    gripMesh.position.set(-0.015 * S, L.handleTopY, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    // Side -X auxiliary pour handle + mounting bosses
    const sideHandlePts = [
        [-L.bodyW * 0.46, L.bodyCenterY + 0.068 * S, 0],
        [-L.bodyW * 0.50 - 0.030 * S, L.bodyCenterY + 0.058 * S, 0],
        [-L.bodyW * 0.50 - 0.034 * S, L.bodyCenterY, 0],
        [-L.bodyW * 0.50 - 0.030 * S, L.bodyCenterY - 0.058 * S, 0],
        [-L.bodyW * 0.46, L.bodyCenterY - 0.068 * S, 0]
    ];
    const sideHandleGeo = makeTaperedTube(sideHandlePts, 0.011 * S, 16, 8, { profile: 'rect', squareness: 0.5 });
    animGroup.add(markNamedPart(makeMesh('jug_side_pour_handle', sideHandleGeo, matRubber)));
    sideHandleGeo.dispose();

    const bossGeo = makeRoundedBox(0.022 * S, 0.032 * S, 0.038 * S, 0.006 * S, 2, 2.2);
    for (const [bi, by] of [[1, 0.066], [2, -0.066]]) {
        const boss = makeMesh(`jug_side_handle_boss_${bi}`, bossGeo, matBody);
        boss.position.set(-L.bodyW * 0.48, L.bodyCenterY + by * S, 0);
        animGroup.add(boss);
    }
    bossGeo.dispose();

    // 2. Top Filler Cap Assembly (+X shoulder) & Pressure Bleed Vent (-X shoulder)
    const capX = 0.088 * S;
    const capBaseY = L.shoulderY - 0.010 * S;
    const neckGeo = makeLatheProfile([
        [0, capBaseY], [L.rCap * 0.96, capBaseY], [L.rCap * 0.96, capBaseY + 0.026 * S],
        [L.rCap * 0.86, capBaseY + 0.032 * S], [0, capBaseY + 0.032 * S]
    ], 16);
    const neckMesh = makeMesh('jug_filler_neck', neckGeo, matBody);
    neckMesh.position.set(capX, 0, 0);
    animGroup.add(neckMesh);
    neckGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, capBaseY + 0.020 * S], [L.rCap * 1.10, capBaseY + 0.020 * S],
        [L.rCap * 1.12, capBaseY + 0.048 * S], [L.rCap * 1.00, capBaseY + 0.056 * S],
        [0, capBaseY + 0.056 * S]
    ], 18));
    const capMesh = makeMesh('jug_filler_cap', capGeo, matRubber);
    capMesh.position.set(capX, 0, 0);
    animGroup.add(markNamedPart(capMesh));
    capGeo.dispose();

    const lugGeo = makeRoundedBox(0.010 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const lug = makeMesh(`jug_cap_lug_${i + 1}`, lugGeo, matRubber);
        lug.position.set(capX + Math.cos(a) * L.rCap * 1.08, capBaseY + 0.036 * S, Math.sin(a) * L.rCap * 1.08);
        lug.rotation.y = -a;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const capRingGeo = makeLatheProfile([
        [L.rCap * 0.94, capBaseY + 0.008 * S], [L.rCap * 1.16, capBaseY + 0.008 * S],
        [L.rCap * 1.16, capBaseY + 0.016 * S], [L.rCap * 0.94, capBaseY + 0.016 * S]
    ], 16);
    const capRingMesh = makeMesh('jug_cap_tether_ring', capRingGeo, matValve);
    capRingMesh.position.set(capX, 0, 0);
    animGroup.add(capRingMesh);
    capRingGeo.dispose();

    const lanyardGeo = makeTaperedTube([
        [capX - L.rCap * 1.06, capBaseY + 0.012 * S, 0.014 * S],
        [capX - L.rCap * 1.38, capBaseY + 0.028 * S, 0.024 * S],
        [capX - L.rCap * 1.02, capBaseY + 0.044 * S, 0.012 * S]
    ], 0.004 * S, 10, 6);
    animGroup.add(makeMesh('jug_cap_lanyard', lanyardGeo, matValve));
    lanyardGeo.dispose();

    const ventGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, capBaseY], [L.rVent * 1.10, capBaseY], [L.rVent * 1.10, capBaseY + 0.020 * S],
        [L.rVent * 0.92, capBaseY + 0.028 * S], [0, capBaseY + 0.028 * S]
    ], 12));
    const ventMesh = makeMesh('jug_pressure_vent', ventGeo, matValve);
    ventMesh.position.set(-0.102 * S, 0, 0);
    animGroup.add(markNamedPart(ventMesh));
    ventGeo.dispose();

    // 3. Front Recessed Sight-Glass Water Gauge (+Z face, right-of-center)
    const gaugeGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.gaugeW, L.gaugeH, L.gaugeD, 0.011 * S, L.gaugeRecess, 0.004 * S, { upAxis: '+z' }));
    const gaugeMesh = makeMesh('jug_sight_glass_frame', gaugeGeo, matRubber);
    gaugeMesh.position.set(L.gaugeX, L.bodyCenterY, L.gaugeZ);
    animGroup.add(markNamedPart(gaugeMesh));
    gaugeGeo.dispose();

    const innerGaugeW = L.gaugeW - 0.024 * S;
    const innerGaugeH = L.gaugeH - 0.024 * S;
    const waterH = Math.max(0.018 * S, innerGaugeH * fillRatio);
    const gaugeInnerBotY = L.bodyCenterY - innerGaugeH * 0.5;
    const waterGeo = makeRoundedBox(innerGaugeW - 0.003 * S, waterH, 0.006 * S, 0.002 * S, 1, 2.2);
    const waterMesh = makeMesh('jug_sight_water_column', waterGeo, matWater, false);
    waterMesh.position.set(L.gaugeX, gaugeInnerBotY + waterH * 0.5, L.bodyD * 0.5 + 0.011 * S);
    animGroup.add(markNamedPart(waterMesh));
    waterGeo.dispose();

    const glassGeo = makeRoundedBox(innerGaugeW, innerGaugeH, 0.003 * S, 0.001 * S, 1, 2.0);
    const glassMesh = makeMesh('jug_sight_glass_pane', glassGeo, matGlass, false);
    glassMesh.position.set(L.gaugeX, L.bodyCenterY, L.bodyD * 0.5 + 0.0185 * S);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const tickGeo = makeRoundedBox(innerGaugeW + 0.006 * S, 0.0045 * S, 0.004 * S, 0.0015 * S, 1, 2.0);
    for (let ti = 1; ti <= 3; ti++) {
        const tick = makeMesh(`jug_gauge_tick_${ti}`, tickGeo, matMetal);
        tick.position.set(L.gaugeX, gaugeInnerBotY + innerGaugeH * (ti * 0.25), L.bodyD * 0.5 + 0.022 * S);
        animGroup.add(tick);
    }
    tickGeo.dispose();

    // 4. Rear Embossed X-Brace Ribs (-Z face) & Side Reinforcement Ribs (4-View Polish)
    const rearZ = -L.bodyD * 0.5 - 0.004 * S;
    const xBarA = makeMesh('jug_rear_xbrace_a', makeRoundedBox(0.175 * S, 0.022 * S, 0.012 * S, 0.004 * S, 2, 2.2), matBody);
    xBarA.position.set(0, L.bodyCenterY - 0.008 * S, rearZ);
    xBarA.rotation.z = 0.62;
    animGroup.add(xBarA);

    const xBarB = makeMesh('jug_rear_xbrace_b', makeRoundedBox(0.175 * S, 0.022 * S, 0.012 * S, 0.004 * S, 2, 2.2), matBody);
    xBarB.position.set(0, L.bodyCenterY - 0.008 * S, rearZ - 0.006 * S);
    xBarB.rotation.z = -0.62;
    animGroup.add(xBarB);

    const sideRibGeo = makeRoundedBox(0.012 * S, 0.020 * S, L.bodyD * 0.62, 0.004 * S, 1, 2.2);
    for (const [si, sx, sy] of [
        [1, 1, L.bodyCenterY + 0.044 * S], [2, 1, L.bodyCenterY - 0.044 * S],
        [3, -1, L.bodyCenterY + 0.044 * S], [4, -1, L.bodyCenterY - 0.044 * S]
    ]) {
        const rib = makeMesh(`jug_side_rib_${si}`, sideRibGeo, matBody);
        rib.position.set(sx * (L.bodyW * 0.5 - 0.002 * S), sy, 0);
        animGroup.add(rib);
    }
    sideRibGeo.dispose();

    // Front & Rear Stencil Decals
    mountSurfaceDecal('jug_decal_front', bodyMesh, matDecalFront, [0.112 * S, 0.112 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [-0.048 * S, 0.010 * S], conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('jug_decal_rear', bodyMesh, matDecalRear, [0.156 * S, 0.048 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.082 * S], conformToSurface: 'auto', parent: animGroup
    });

    // 5. Conditional Dispensing Spigot Assembly (or Sealed Heavy-Duty Transport Plug)
    const spigotX = -0.056 * S;
    const frontWallZ = L.bodyD * 0.5;
    if (hasSpigot) {
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.010 * S], [L.rSpigot * 1.18, -0.010 * S], [L.rSpigot * 1.18, 0.014 * S],
            [L.rSpigot * 0.88, 0.018 * S], [0, 0.018 * S]
        ], 14));
        const collarMesh = makeMesh('jug_spigot_collar', collarGeo, matMetal);
        collarMesh.rotation.x = Math.PI * 0.5;
        collarMesh.position.set(spigotX, L.spigotY, frontWallZ);
        animGroup.add(markNamedPart(collarMesh));
        collarGeo.dispose();

        const spoutGeo = makeTaperedTube([
            [spigotX, L.spigotY, frontWallZ + 0.008 * S],
            [spigotX, L.spigotY, frontWallZ + 0.048 * S],
            [spigotX, L.spigotY - 0.012 * S, frontWallZ + 0.062 * S],
            [spigotX, L.spigotY - 0.032 * S, frontWallZ + 0.066 * S]
        ], [0.015 * S, 0.014 * S, 0.012 * S, 0.010 * S], 14, 10);
        animGroup.add(markNamedPart(makeMesh('jug_spigot_nozzle', spoutGeo, matRubber)));
        spoutGeo.dispose();

        const valveStemGeo = makeLatheProfile([
            [0, 0], [0.010 * S, 0], [0.010 * S, 0.018 * S], [0, 0.018 * S]
        ], 10);
        const valveStem = makeMesh('jug_spigot_valve_stem', valveStemGeo, matMetal);
        valveStem.position.set(spigotX, L.spigotY + 0.010 * S, frontWallZ + 0.036 * S);
        animGroup.add(valveStem);
        valveStemGeo.dispose();

        const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.2));
        const leverMesh = makeMesh('jug_spigot_valve_lever', leverGeo, matValve);
        leverMesh.position.set(spigotX, L.spigotY + 0.028 * S, frontWallZ + 0.036 * S);
        animGroup.add(markNamedPart(leverMesh));
        leverGeo.dispose();

        const guardGeo = makeRoundedBox(0.068 * S, 0.010 * S, 0.026 * S, 0.003 * S, 1, 2.2);
        const guardMesh = makeMesh('jug_spigot_guard', guardGeo, matRubber);
        guardMesh.position.set(spigotX, L.spigotY - 0.032 * S, frontWallZ + 0.010 * S);
        animGroup.add(guardMesh);
        guardGeo.dispose();
    } else {
        const plugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S], [L.rSpigot * 1.05, -0.008 * S], [L.rSpigot * 1.05, 0.016 * S],
            [L.rSpigot * 0.85, 0.020 * S], [0, 0.020 * S]
        ], 12));
        const plugMesh = makeMesh('jug_sealed_plug', plugGeo, matRubber);
        plugMesh.rotation.x = Math.PI * 0.5;
        plugMesh.position.set(spigotX, L.spigotY, frontWallZ);
        animGroup.add(markNamedPart(plugMesh));
        plugGeo.dispose();
    }

    // 6. Conditional Tactical MOLLE Cinch Straps, Buckles & Asymmetric Chem-Light Beacon
    if (hasTacticalRig) {
        const strapW = L.bodyW + 0.014 * S;
        const strapD = L.bodyD + 0.014 * S;
        const strapGeo = makeRoundedBox(strapW, L.strapH, strapD, 0.010 * S, { segments: 2, smoothness: 2.3 });
        for (const [si, sy] of [[1, L.strapLowY], [2, L.strapHighY]]) {
            const strap = makeMesh(`jug_molle_strap_${si}`, strapGeo, matStrap);
            strap.position.set(0, sy, 0);
            animGroup.add(markNamedPart(strap));
        }
        strapGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.strapH + 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.2));
        for (const [bi, bx, by] of [
            [1, -0.092, L.strapHighY], [2, 0.092, L.strapHighY],
            [3, 0.092, L.strapLowY], [4, -0.092, L.strapLowY]
        ]) {
            const buckle = makeMesh(`jug_strap_buckle_${bi}`, buckleGeo, matMetal);
            buckle.position.set(bx * S, by, frontWallZ + 0.008 * S);
            animGroup.add(buckle);
        }
        buckleGeo.dispose();

        // Asymmetric +X side luminous hydration beacon / tactical chem-light
        const beaconX = L.bodyW * 0.5 + 0.016 * S;
        const beaconTubeGeo = makeLatheProfile([
            [0, -0.048 * S], [L.rBeacon, -0.048 * S], [L.rBeacon, 0.048 * S], [0, 0.048 * S]
        ], 12);
        const beaconMesh = makeMesh('jug_chemlight_beacon', beaconTubeGeo, matBeacon, false);
        beaconMesh.position.set(beaconX, L.bodyCenterY + 0.012 * S, 0.022 * S);
        animGroup.add(markNamedPart(beaconMesh));
        beaconTubeGeo.dispose();

        const bCapGeo = makeLatheProfile([
            [0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.18, 0.014 * S], [0, 0.014 * S]
        ], 10);
        for (const [ci, cy] of [[1, 0.046], [2, -0.060]]) {
            const bCap = makeMesh(`jug_chemlight_cap_${ci}`, bCapGeo, matRubber);
            bCap.position.set(beaconX, L.bodyCenterY + 0.012 * S + cy * S, 0.022 * S);
            animGroup.add(bCap);
        }
        bCapGeo.dispose();

        const clipGeo = makeRoundedBox(0.024 * S, 0.016 * S, 0.028 * S, 0.004 * S, 1, 2.2);
        const clipMesh = makeMesh('jug_chemlight_clip', clipGeo, matMetal);
        clipMesh.position.set(beaconX - 0.008 * S, L.bodyCenterY + 0.012 * S, 0.022 * S);
        animGroup.add(clipMesh);
        clipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_tactical_water_jug', type: 'box', parentNode: animGroup, layer: 'pickup' });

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