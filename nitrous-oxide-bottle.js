// Asset: nitrous_oxide_bottle | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized racing N2O boost canister with rotary valve wheel, pressure gauge, sight-core & bracket.
// Rig: handheld_showcase (anim_root, valve_wheel_pivot, core_pivot) | Sockets: pickup_center, nozzle_fx.

export const meta = {
    id: 'nitrous_oxide_bottle',
    name: 'Nitrous Oxide Bottle',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'speed_boost_consumable'],
    sceneTags: ['nitrous', 'nos', 'bottle', 'boost', 'racing', 'pickup', 'powerup', 'canister', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobalt_nos', options: ['cobalt_nos', 'crimson_turbo', 'stealth_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tankHeight: { type: 'number', group: 'proportion', default: 0.42, min: 0.34, max: 0.50, step: 0.04 },
        hasMountBracket: { type: 'boolean', group: 'structure', default: true },
        hasPressureGauge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cobalt N2O Pro', values: { colorway: 'cobalt_nos', accentColor: '', tankHeight: 0.42, hasMountBracket: true, hasPressureGauge: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Street Shot', values: { colorway: 'crimson_turbo', accentColor: '', tankHeight: 0.34, hasMountBracket: false, hasPressureGauge: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Drag Bottle', values: { colorway: 'cobalt_nos', accentColor: '', tankHeight: 0.50, hasMountBracket: true, hasPressureGauge: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Midnight Carbon Charge', values: { colorway: 'stealth_carbon', accentColor: '#00E5FF', tankHeight: 0.44, hasMountBracket: true, hasPressureGauge: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Bare Canister', values: { colorway: 'crimson_turbo', accentColor: '#FF9E2C', tankHeight: 0.38, hasMountBracket: false, hasPressureGauge: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['racing_turbo_charger', 'pit_stop_impact_wrench', 'neon_boost_pad', 'fuel_jerrycan_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobalt_nos', 'crimson_turbo', 'stealth_carbon'], 'cobalt_nos');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tankHeight = clamp(options.tankHeight, 0.34, 0.50, 0.42);
    const hasMountBracket = options.hasMountBracket !== undefined ? Boolean(options.hasMountBracket) : true;
    const hasPressureGauge = options.hasPressureGauge !== undefined ? Boolean(options.hasPressureGauge) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, tankHeight, hasMountBracket, hasPressureGauge, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: colorway === 'stealth_carbon' ? 'epic' : 'rare'
    });

    const PALETTES = {
        cobalt_nos: { tank: '#1F6FEB', valve: '#D9383A', brass: '#D4A24C', steel: '#B8C4D0', dark: '#323842', core: '#00E5FF', stripe: '#FFF6E5' },
        crimson_turbo: { tank: '#C93B4B', valve: '#E6B84C', brass: '#D4A24C', steel: '#C2CCD8', dark: '#2E333B', core: '#FF9E2C', stripe: '#FFF6E5' },
        stealth_carbon: { tank: '#2E3440', valve: '#56A846', brass: '#CFA04A', steel: '#A8B5C4', dark: '#222730', core: '#00E5FF', stripe: '#56A846' }
    };
    const pal = PALETTES[colorway] || PALETTES.cobalt_nos;
    const coreHex = resolveHex(accentColor, pal.core);

    const bodyH = tankHeight * S;
    const bootH = 0.052 * S;
    const cylTopY = bodyH * 0.72;
    const shoulderTopY = bodyH * 0.91;
    const neckTopY = bodyH;
    const yCylMid = (bootH + cylTopY) * 0.5;
    const tankBboxMidY = (0.012 * S + neckTopY) * 0.5;
    const manifoldH = 0.052 * S;
    const manifoldY = neckTopY + 0.016 * S + manifoldH * 0.5;
    const manifoldTopY = manifoldY + manifoldH * 0.5;

    const L = strictLayout({
        S,
        bodyH,
        rTank: 0.094 * S,
        rBoot: 0.101 * S,
        rNeck: 0.028 * S,
        bootH,
        cylTopY,
        shoulderTopY,
        neckTopY,
        straightWallH: cylTopY - bootH,
        yCylMid,
        labelOffsetY: yCylMid - tankBboxMidY,
        manifoldW: 0.054 * S,
        manifoldH,
        manifoldD: 0.048 * S,
        manifoldY,
        manifoldTopY,
        valveWheelY: manifoldTopY + 0.040 * S,
        rWheel: 0.046 * S,
        outletTipX: -0.068 * S,
        sightW: 0.036 * S,
        sightH: (cylTopY - bootH) * 0.58,
        sightDepth: 0.020 * S,
        rGauge: 0.030 * S,
        gaugeDepth: 0.020 * S,
        yRingLo: bootH + (cylTopY - bootH) * 0.14,
        yRingHi: bootH + (cylTopY - bootH) * 0.86,
        hasMountBracket,
        hasPressureGauge
    });

    const matTank = makeMat('mat_nos_tank', 'primary_surface', {
        color: pal.tank,
        roughness: colorway === 'stealth_carbon' ? 0.42 : 0.28,
        metalness: 0.24,
        hdrMetalness: 0.48,
        clearcoat: 0.65,
        clearcoatRoughness: 0.14,
        microKind: colorway === 'stealth_carbon' ? 'carbon_weave' : 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matRubber = makeMat('mat_nos_rubber', 'secondary_trim', {
        color: pal.dark,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matBrass = makeMat('mat_nos_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_nos_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matHose = makeMat('mat_nos_hose', 'metal_hardware', {
        color: '#8D99A8',
        roughness: 0.36,
        metalness: 0.50,
        hdrMetalness: 0.82,
        microKind: 'carbon_weave'
    });
    const matValve = makeMat('mat_nos_valve', 'cloth_accent', {
        color: pal.valve,
        roughness: 0.38,
        metalness: 0.16,
        microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_nos_glass', 'glass_clear', {
        color: '#D8F3FF',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.38,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matCore = makeMat('mat_nos_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matNosLabel = makeCanvasDecal('mat_nos_label', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#141923';
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 22);
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = pal.stripe;
        ctx.stroke();

        ctx.fillStyle = pal.valve;
        ctx.fillRect(22, 26, w - 44, 34);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HIGH PRESSURE BOOST SYSTEM', w * 0.5, 44, w - 72);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '900 104px sans-serif';
        ctx.fillText('N2O', w * 0.44, h * 0.56, w * 0.62);

        ctx.fillStyle = coreHex;
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('NITROUS', w * 0.44, h * 0.82, w * 0.60);

        const dx = w * 0.81;
        const dy = h * 0.58;
        ctx.save();
        ctx.translate(dx, dy);
        ctx.rotate(Math.PI * 0.25);
        ctx.fillStyle = '#FFB020';
        ctx.fillRect(-38, -38, 76, 76);
        ctx.lineWidth = 5;
        ctx.strokeStyle = '#141923';
        ctx.strokeRect(-32, -32, 64, 64);
        ctx.restore();

        ctx.fillStyle = '#141923';
        ctx.font = '900 22px sans-serif';
        ctx.fillText('1100', dx, dy - 6, 62);
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('PSI', dx, dy + 16, 56);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.05 });

    const matGaugeDial = makeCanvasDecal('mat_nos_gauge_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F7F9FC';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.lineWidth = 8;
        ctx.strokeStyle = '#2A303C';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, -Math.PI * 0.25, Math.PI * 0.22);
        ctx.lineWidth = 14;
        ctx.strokeStyle = '#D9383A';
        ctx.stroke();

        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
            const x0 = cx + Math.cos(ang) * r * 0.66;
            const y0 = cy + Math.sin(ang) * r * 0.66;
            const x1 = cx + Math.cos(ang) * r * 0.86;
            const y1 = cy + Math.sin(ang) * r * 0.86;
            ctx.beginPath();
            ctx.moveTo(x0, y0);
            ctx.lineTo(x1, y1);
            ctx.lineWidth = i % 2 === 0 ? 5 : 3;
            ctx.strokeStyle = i >= 8 ? '#D9383A' : '#1E242E';
            ctx.stroke();
        }

        ctx.fillStyle = '#1E242E';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PSI', cx, cy + r * 0.42, r * 0.9);
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('N2O', cx, cy - r * 0.34, r * 0.9);

        const needleAng = -Math.PI * 0.14;
        ctx.beginPath();
        ctx.moveTo(cx - Math.cos(needleAng) * r * 0.16, cy - Math.sin(needleAng) * r * 0.16);
        ctx.lineTo(cx + Math.cos(needleAng) * r * 0.72, cy + Math.sin(needleAng) * r * 0.72);
        ctx.lineWidth = 6;
        ctx.strokeStyle = '#D9383A';
        ctx.stroke();

        ctx.fillStyle = '#2A303C';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, transparent: true, roughness: 0.32, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobalt_nos;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_nos_tank) matByName.mat_nos_tank.color.set(p.tank);
        if (matByName.mat_nos_valve) matByName.mat_nos_valve.color.set(p.valve);
        if (matByName.mat_nos_brass) matByName.mat_nos_brass.color.set(p.brass);
        if (matByName.mat_nos_steel) matByName.mat_nos_steel.color.set(p.steel);
        if (matByName.mat_nos_rubber) matByName.mat_nos_rubber.color.set(p.dark);
        if (matByName.mat_nos_core) {
            matByName.mat_nos_core.color.set(cHex);
            setDayEmissive(matByName.mat_nos_core, cHex, 0.32);
            setNightEmissive(matByName.mat_nos_core, cHex, 1.50);
        }
    });

    const tankPts = [
        [0, 0.012 * S],
        [L.rTank * 0.88, 0.012 * S],
        [L.rTank, 0.030 * S],
        [L.rTank, L.cylTopY]
    ];
    const domeSteps = 6;
    for (let i = 1; i <= domeSteps; i++) {
        const t = i / domeSteps;
        const ang = t * Math.PI * 0.5;
        const r = L.rNeck + (L.rTank - L.rNeck) * Math.cos(ang);
        const y = L.cylTopY + (L.shoulderTopY - L.cylTopY) * Math.sin(ang);
        tankPts.push([r, y]);
    }
    tankPts.push([L.rNeck, L.neckTopY], [0, L.neckTopY]);
    const tankGeo = makeLatheProfile(tankPts, 24);
    const tankMesh = markNamedPart(makeMesh('tank_body', tankGeo, matTank));
    animGroup.add(tankMesh);
    tankGeo.dispose();

    mountSurfaceDecal('tank_nos_label', tankMesh, matNosLabel, [L.rTank * 1.46, L.straightWallH * 0.52], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        offsetUV: [0, L.labelOffsetY]
    });

    const bootGeo = makeLatheProfile([
        [0, 0],
        [L.rBoot * 0.92, 0],
        [L.rBoot, 0.010 * S],
        [L.rBoot, L.bootH - 0.008 * S],
        [L.rTank + 0.003 * S, L.bootH],
        [0, L.bootH - 0.012 * S]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('tank_rubber_boot', bootGeo, matRubber)));
    bootGeo.dispose();

    const bootRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBoot - 0.002 * S, 0.018 * S],
        [L.rBoot + 0.004 * S, 0.022 * S],
        [L.rBoot + 0.004 * S, 0.032 * S],
        [L.rBoot - 0.002 * S, 0.036 * S]
    ], 22));
    animGroup.add(makeMesh('tank_boot_trim_ring', bootRingGeo, matSteel));
    bootRingGeo.dispose();

    const shoulderCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.shoulderTopY - 0.006 * S],
        [L.rNeck * 1.44, L.shoulderTopY + 0.002 * S],
        [L.rNeck * 1.38, L.neckTopY - 0.008 * S],
        [L.rNeck * 0.96, L.neckTopY - 0.004 * S]
    ], 16));
    animGroup.add(makeMesh('tank_shoulder_collar', shoulderCollarGeo, matSteel));
    shoulderCollarGeo.dispose();

    const sightHousingGeo = makeRecessedPanel(L.sightDepth, L.sightH, L.sightW, 0.006 * S, 0.008 * S, 0.003 * S, { upAxis: '+x' });
    const sightHousing = markNamedPart(makeMesh('sight_gauge_housing', sightHousingGeo, matRubber));
    sightHousing.position.set(L.rTank - 0.002 * S, L.yCylMid, 0);
    animGroup.add(sightHousing);
    sightHousingGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.rTank + 0.003 * S, L.yCylMid, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['y'],
        limitsDeg: { y: [0, 0] }
    });
    const coreBarGeo = makeRoundedBox(0.006 * S, L.sightH * 0.74, L.sightW * 0.44, 0.002 * S, 1, 2.2);
    corePivot.add(markNamedPart(makeMesh('sight_core_bar', coreBarGeo, matCore, false)));
    coreBarGeo.dispose();

    const pipGeo = makeRoundedBox(0.004 * S, 0.004 * S, L.sightW * 0.52, 0.001 * S, 1, 2.0);
    for (let i = -1; i <= 1; i++) {
        const pip = makeMesh(`sight_divider_${i + 2}`, pipGeo, matSteel, false);
        pip.position.set(0.0025 * S, i * L.sightH * 0.20, 0);
        corePivot.add(pip);
    }
    pipGeo.dispose();

    const sightGlassGeo = makeRoundedBox(0.0025 * S, L.sightH * 0.80, L.sightW * 0.58, 0.001 * S, 1, 2.0);
    const sightGlass = makeMesh('sight_glass_cover', sightGlassGeo, matGlass, false);
    sightGlass.position.set(L.rTank + 0.0082 * S, L.yCylMid, 0);
    animGroup.add(sightGlass);
    sightGlassGeo.dispose();

    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        hexPts.push([Math.cos(a) * L.rNeck * 1.18, Math.sin(a) * L.rNeck * 1.18]);
    }
    const neckHexGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.022 * S, 0.003 * S, { axis: 'y', bevelSegments: 2 }));
    const neckHex = makeMesh('valve_neck_hex', neckHexGeo, matBrass);
    neckHex.position.set(0, L.neckTopY + 0.008 * S, 0);
    animGroup.add(neckHex);
    neckHexGeo.dispose();

    const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.manifoldW, L.manifoldH, L.manifoldD, 0.008 * S, 2, 2.3));
    const manifoldMesh = markNamedPart(makeMesh('valve_manifold_body', manifoldGeo, matBrass));
    manifoldMesh.position.set(0, L.manifoldY, 0);
    animGroup.add(manifoldMesh);
    manifoldGeo.dispose();

    const outletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.014 * S, 0],
        [0.015 * S, 0.024 * S],
        [0.012 * S, 0.026 * S],
        [0.012 * S, 0.044 * S],
        [0.008 * S, 0.046 * S],
        [0, 0.046 * S]
    ], 12));
    const outletMesh = markNamedPart(makeMesh('valve_outlet_nipple', outletGeo, matSteel));
    outletMesh.position.set(-L.manifoldW * 0.42, L.manifoldY, 0);
    outletMesh.rotation.z = Math.PI * 0.5;
    animGroup.add(outletMesh);
    outletGeo.dispose();

    const outletNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts.map(([x, y]) => [x * 0.58, y * 0.58]), 0.014 * S, 0.002 * S, { axis: 'x', bevelSegments: 2 }));
    const outletNut = makeMesh('valve_outlet_nut', outletNutGeo, matBrass);
    outletNut.position.set(-L.manifoldW * 0.62, L.manifoldY, 0);
    animGroup.add(outletNut);
    outletNutGeo.dispose();

    const safetyPlugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.011 * S, 0],
        [0.011 * S, 0.018 * S],
        [0.007 * S, 0.022 * S],
        [0, 0.022 * S]
    ], 8));
    const safetyPlug = makeMesh('valve_safety_plug', safetyPlugGeo, matSteel);
    safetyPlug.position.set(0, L.manifoldY, -L.manifoldD * 0.44);
    safetyPlug.rotation.x = -Math.PI * 0.5;
    animGroup.add(safetyPlug);
    safetyPlugGeo.dispose();

    const stemGeo = makeLatheProfile([
        [0, L.manifoldTopY - 0.006 * S],
        [0.015 * S, L.manifoldTopY - 0.006 * S],
        [0.013 * S, L.manifoldTopY + 0.014 * S],
        [0.009 * S, L.manifoldTopY + 0.016 * S],
        [0.009 * S, L.valveWheelY + 0.008 * S],
        [0, L.valveWheelY + 0.008 * S]
    ], 12);
    animGroup.add(makeMesh('valve_stem', stemGeo, matSteel));
    stemGeo.dispose();

    const valveWheelPivot = mountPivotAtLocal('valve_wheel_pivot', animGroup, [0, L.valveWheelY, 0], {
        role: 'valve_turn',
        kind: 'rigid_pivot',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });

    const wheelRimPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        wheelRimPts.push([Math.cos(a) * L.rWheel, 0, Math.sin(a) * L.rWheel]);
    }
    const wheelRimGeo = makeTaperedTube(wheelRimPts, 0.0085 * S, 24, 8, { closed: true });
    valveWheelPivot.add(markNamedPart(makeMesh('valve_handwheel_rim', wheelRimGeo, matValve)));
    wheelRimGeo.dispose();

    const wheelHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.009 * S],
        [0.016 * S, -0.009 * S],
        [0.017 * S, 0.008 * S],
        [0.012 * S, 0.011 * S],
        [0, 0.011 * S]
    ], 14));
    valveWheelPivot.add(makeMesh('valve_handwheel_hub', wheelHubGeo, matValve));
    wheelHubGeo.dispose();

    const wheelNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts.map(([x, y]) => [x * 0.36, y * 0.36]), 0.010 * S, 0.002 * S, { axis: 'y', bevelSegments: 2 }));
    const wheelNut = makeMesh('valve_handwheel_nut', wheelNutGeo, matBrass);
    wheelNut.position.set(0, 0.010 * S, 0);
    valveWheelPivot.add(wheelNut);
    wheelNutGeo.dispose();

    const spokeGeo = makeRoundedBox(0.009 * S, 0.009 * S, L.rWheel - 0.006 * S, 0.0025 * S, 1, 2.2);
    const lobeGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.4);
    for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const spoke = makeMesh(`valve_wheel_spoke_${i + 1}`, spokeGeo, matValve);
        spoke.position.set(Math.sin(a) * L.rWheel * 0.5, 0, Math.cos(a) * L.rWheel * 0.5);
        spoke.rotation.y = a;
        valveWheelPivot.add(spoke);

        const lobe = makeMesh(`valve_wheel_lobe_${i + 1}`, lobeGeo, matValve);
        lobe.position.set(Math.sin(a) * (L.rWheel + 0.005 * S), 0, Math.cos(a) * (L.rWheel + 0.005 * S));
        lobe.rotation.y = a;
        valveWheelPivot.add(lobe);
    }
    spokeGeo.dispose();
    lobeGeo.dispose();

    if (hasPressureGauge) {
        const gAngle = Math.PI * 0.24;
        const gStart = [Math.sin(gAngle) * L.manifoldW * 0.38, L.manifoldY + 0.004 * S, Math.cos(gAngle) * L.manifoldD * 0.38];
        const gEnd = [Math.sin(gAngle) * 0.068 * S, L.manifoldY + 0.018 * S, Math.cos(gAngle) * 0.068 * S];
        animGroup.add(makeStrutBetween('gauge_manifold_stem', gStart, gEnd, 0.0075 * S, matBrass, { embed: 0.010 * S }));

        const gaugeGroup = makeGroup('pressure_gauge_group');
        gaugeGroup.position.set(gEnd[0], gEnd[1], gEnd[2]);
        gaugeGroup.rotation.set(-0.26, gAngle, 0);
        animGroup.add(gaugeGroup);

        const gPts = [];
        for (let i = 0; i < 18; i++) {
            const a = (i / 18) * Math.PI * 2;
            gPts.push([Math.cos(a) * L.rGauge, Math.sin(a) * L.rGauge]);
        }
        const gaugeCaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gPts, L.gaugeDepth, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
        const gaugeCase = markNamedPart(makeMesh('pressure_gauge_case', gaugeCaseGeo, matBrass));
        gaugeGroup.add(gaugeCase);
        gaugeCaseGeo.dispose();

        const dialDiam = L.rGauge * 1.66;
        mountSurfaceDecal('pressure_gauge_dial', gaugeCase, matGaugeDial, [dialDiam, dialDiam], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0025 * S,
            parent: gaugeGroup
        });

        const bezelGeo = makeTaperedTube(
            Array.from({ length: 18 }, (_, i) => {
                const a = (i / 18) * Math.PI * 2;
                return [Math.cos(a) * (L.rGauge * 0.94), Math.sin(a) * (L.rGauge * 0.94), L.gaugeDepth * 0.5 + 0.002 * S];
            }),
            0.0036 * S, 20, 6, { closed: true }
        );
        gaugeGroup.add(makeMesh('pressure_gauge_bezel', bezelGeo, matSteel));
        bezelGeo.dispose();

        const lensGeo = makeLatheProfile([
            [0, 0.005 * S],
            [L.rGauge * 0.60, 0.004 * S],
            [L.rGauge * 0.88, 0],
            [0, 0]
        ], 16);
        const lensMesh = makeMesh('pressure_gauge_lens', lensGeo, matGlass, false);
        lensMesh.position.set(0, 0, L.gaugeDepth * 0.5 + 0.0035 * S);
        lensMesh.rotation.x = Math.PI * 0.5;
        gaugeGroup.add(lensMesh);
        lensGeo.dispose();
    }

    if (hasMountBracket) {
        const ringR = L.rTank + 0.007 * S;
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rTank + 0.001 * S, -0.014 * S],
            [ringR + 0.006 * S, -0.012 * S],
            [ringR + 0.006 * S, 0.012 * S],
            [L.rTank + 0.001 * S, 0.014 * S]
        ], 24));
        const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.018 * S, 0.004 * S, 1, 2.2));
        const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.014 * S, 0.010 * S, 0.002 * S, 1, 2.0));

        for (const [idx, ry] of [L.yRingLo, L.yRingHi].entries()) {
            const ring = markNamedPart(makeMesh(`bracket_clamp_ring_${idx + 1}`, ringGeo, matSteel));
            ring.position.set(0, ry, 0);
            animGroup.add(ring);

            const latch = makeMesh(`bracket_clamp_latch_${idx + 1}`, latchGeo, matRubber);
            latch.position.set(-ringR * 0.72, ry, ringR * 0.72);
            latch.rotation.y = -Math.PI * 0.25;
            animGroup.add(latch);

            const bolt = makeMesh(`bracket_clamp_bolt_${idx + 1}`, boltGeo, matBrass);
            bolt.position.set(-ringR * 0.78, ry, ringR * 0.78);
            bolt.rotation.y = -Math.PI * 0.25;
            animGroup.add(bolt);
        }
        ringGeo.dispose();
        latchGeo.dispose();
        boltGeo.dispose();

        const railH = (L.yRingHi - L.yRingLo) + 0.068 * S;
        const railZ = -(L.rTank + 0.022 * S);
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, railH, 0.020 * S, 0.005 * S, 2, 2.3));
        const railMesh = markNamedPart(makeMesh('bracket_rear_rail', railGeo, matRubber));
        railMesh.position.set(0, L.yCylMid, railZ);
        animGroup.add(railMesh);
        railGeo.dispose();

        const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.026 * S, 0.012 * S, 0.004 * S, 1, 2.2));
        const studGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.014 * S, 8);
        for (const [ti, ty] of [L.yRingLo - 0.016 * S, L.yRingHi + 0.016 * S].entries()) {
            const tab = makeMesh(`bracket_mount_flange_${ti + 1}`, tabGeo, matSteel);
            tab.position.set(0, ty, railZ - 0.006 * S);
            animGroup.add(tab);

            for (const [si, sx] of [-0.032 * S, 0.032 * S].entries()) {
                const stud = makeMesh(`bracket_mount_bolt_${ti * 2 + si + 1}`, studGeo, matBrass);
                stud.position.set(sx, ty, railZ - 0.012 * S);
                stud.rotation.x = Math.PI * 0.5;
                animGroup.add(stud);
            }
        }
        tabGeo.dispose();
        studGeo.dispose();

        const bulkheadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.026 * S, 0.024 * S, 0.004 * S, 1, 2.2));
        const bulkhead = makeMesh('hose_bulkhead_block', bulkheadGeo, matBrass);
        bulkhead.position.set(-(L.rTank + 0.020 * S), L.yRingLo, -0.018 * S);
        animGroup.add(bulkhead);
        bulkheadGeo.dispose();

        const hosePts = [
            [L.outletTipX + 0.008 * S, L.manifoldY, 0],
            [-(L.rTank + 0.026 * S), L.manifoldY - 0.010 * S, -0.006 * S],
            [-(L.rTank + 0.032 * S), L.shoulderTopY - 0.010 * S, -0.014 * S],
            [-(L.rTank + 0.026 * S), L.yCylMid, -0.020 * S],
            [-(L.rTank + 0.020 * S), L.yRingLo + 0.006 * S, -0.018 * S]
        ];
        const hoseGeo = makeTaperedTube(hosePts, 0.0078 * S, 18, 8);
        animGroup.add(markNamedPart(makeMesh('nos_braided_hose', hoseGeo, matHose)));
        hoseGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('nozzle_fx', animGroup, [L.outletTipX, L.manifoldY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['vfx_thruster'] });
    addAutoCollider(animGroup, { name: 'col_nos_bottle', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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