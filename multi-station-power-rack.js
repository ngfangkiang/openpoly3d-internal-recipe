// Asset: multi_station_power_rack | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Multi-station cable crossover power rack with dual selectorized stacks, sliding pulley carriages, Olympic barbell, and incline bench.
// Knobs: colorway, accentColor, rackWidth, stationKit, openAmount, nightMode, scale.

export const meta = {
    id: 'multi_station_power_rack',
    name: 'Multi-Station Cable Crossover Power Rack',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gym_station', 'cable_crossover', 'power_rack', 'adjustable_pulley', 'barbell_rack'],
    sceneTags: ['gym', 'fitness', 'power_rack', 'cable_crossover', 'strength', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crimson', options: ['obsidian_crimson', 'titanium_volt', 'cobalt_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rackWidth: { type: 'number', group: 'proportion', default: 2.40, min: 2.00, max: 2.80, step: 0.20 },
        stationKit: { type: 'select', group: 'structure', default: 'full_pro', options: ['rack_only', 'barbell_kit', 'full_pro'] },
        openAmount: { type: 'number', group: 'state', default: 0.40, min: 0.0, max: 1.0, step: 0.20 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pro Multi-Station Hero', values: { colorway: 'obsidian_crimson', accentColor: '', rackWidth: 2.40, stationKit: 'full_pro', openAmount: 0.40, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Cage', values: { colorway: 'cobalt_pro', accentColor: '', rackWidth: 2.00, stationKit: 'rack_only', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Commercial Rig', values: { colorway: 'titanium_volt', accentColor: '', rackWidth: 2.80, stationKit: 'full_pro', openAmount: 1.0, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Telemetry', values: { colorway: 'obsidian_crimson', accentColor: '#00E5FF', rackWidth: 2.40, stationKit: 'barbell_kit', openAmount: 0.80, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Olympic Barbell Station', values: { colorway: 'cobalt_pro', accentColor: '#FF9E2C', rackWidth: 2.60, stationKit: 'barbell_kit', openAmount: 0.20, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['adjustable_dumbbell_rack', 'commercial_treadmill_pro', 'olympic_incline_bench', 'kettlebell_storage_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crimson', 'titanium_volt', 'cobalt_pro'], 'obsidian_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rackWidth = clamp(options.rackWidth, 2.00, 2.80, 2.40);
    const stationKit = pick(options.stationKit, ['rack_only', 'barbell_kit', 'full_pro'], 'full_pro');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.40);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rackWidth, stationKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_crimson: { frame: '#2A2F38', trim: '#C93B4B', chrome: '#C8D2DC', rubber: '#22252A', leather: '#333842', shroud: '#383F4B', glow: '#FF3B6B', plateA: '#C93B4B', plateB: '#2F6FD6' },
        titanium_volt: { frame: '#444C58', trim: '#D4A24C', chrome: '#D4DCE4', rubber: '#1F2328', leather: '#2C313A', shroud: '#566070', glow: '#00E5FF', plateA: '#D4A24C', plateB: '#3B8C5A' },
        cobalt_pro: { frame: '#253348', trim: '#2F6FD6', chrome: '#C6D0DC', rubber: '#1E2228', leather: '#28303D', shroud: '#344763', glow: '#00E5FF', plateA: '#2F6FD6', plateB: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasBarbell = stationKit === 'barbell_kit' || stationKit === 'full_pro';
    const hasBench = stationKit === 'full_pro';

    const outerW = rackWidth * S;
    const cageW = Math.min(1.18 * S, outerW * 0.50);
    const L = strictLayout({
        S,
        outerW,
        outerX: outerW * 0.5 - 0.09 * S,
        cageW,
        cageX: cageW * 0.5,
        rackH: 2.22 * S,
        rackD: 1.48 * S,
        frontZ: 0.46 * S,
        cageFrontZ: 0.36 * S,
        rearZ: -0.46 * S,
        padH: 0.026 * S,
        skidH: 0.068 * S,
        skidW: 0.088 * S,
        postW: 0.078 * S,
        beamH: 0.076 * S,
        beamD: 0.064 * S,
        bridgeY: 2.15 * S,
        carriageMinY: 0.34 * S,
        carriageMaxY: 1.84 * S,
        carriageStroke: 1.50 * S,
        stackBaseY: 0.12 * S,
        stackPlateW: 0.25 * S,
        stackPlateH: 0.036 * S,
        stackPlateD: 0.13 * S,
        stackGap: 0.007 * S,
        stackLiftMax: 0.36 * S,
        jHookY: 1.32 * S,
        spotterY: 0.78 * S,
        benchSeatY: 0.45 * S,
        rPulley: 0.048 * S,
        rGuide: 0.012 * S,
        rBar: 0.016 * S,
        rSleeve: 0.026 * S,
        rPlateBig: 0.215 * S,
        rPlateMed: 0.165 * S
    });

    const smooth = roleProfile.smoothness || 2.55;
    const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.48, metalness: 0.42, hdrMetalness: 0.74,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matShroud = makeMat('mat_rack_shroud', 'secondary_trim', {
        color: pal.shroud, roughness: 0.54, metalness: 0.36, hdrMetalness: 0.68,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_rack_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.32, hdrMetalness: 0.62
    });
    const matChrome = makeMat('mat_rack_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPulley = makeMat('mat_rack_pulley', 'metal_hardware', {
        color: '#464E59', roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_rack_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_rack_grip', 'stone_mineral', {
        color: '#252930', roughness: 0.86, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matLeather = makeMat('mat_bench_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.02, microKind: 'leather'
    });
    const matPlateA = makeMat('mat_plate_heavy', 'secondary_trim', {
        color: pal.plateA, roughness: 0.78, metalness: 0.04, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matPlateB = makeMat('mat_plate_medium', 'secondary_trim', {
        color: pal.plateB, roughness: 0.78, metalness: 0.04, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_rack_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const headerDecalMat = makeCanvasDecal('decal_rack_header', (ctx, w, h) => {
        ctx.fillStyle = '#14181F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX-X9000 PRO', w * 0.5, h * 0.36, w - 56);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('DUAL 100KG STACK · 2:1 PULLEY', w * 0.5, h * 0.70, w - 56);
    }, {
        width: 512, height: 160, roughness: 0.28, metalness: 0.10, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const chartDecalMat = makeCanvasDecal('decal_stack_chart', (ctx, w, h) => {
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6C7686';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('LOAD INDEX', w * 0.5, 42, w - 32);
        const rows = ['10 KG · 22 LB', '25 KG · 55 LB', '45 KG · 100 LB', '70 KG · 154 LB', '100 KG · 220 LB'];
        ctx.font = 'bold 22px monospace';
        rows.forEach((txt, i) => {
            ctx.fillStyle = i % 2 === 0 ? '#9AA6B8' : '#D4E0EE';
            ctx.fillText(txt, w * 0.5, 92 + i * 44, w - 32);
        });
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('CHECK PIN BEFORE LIFT', w * 0.5, h - 32, w - 32);
    }, { width: 256, height: 384, roughness: 0.42, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
        if (matByName.mat_rack_shroud) matByName.mat_rack_shroud.color.set(p.shroud);
        if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
        if (matByName.mat_rack_chrome) matByName.mat_rack_chrome.color.set(p.chrome);
        if (matByName.mat_bench_leather) matByName.mat_bench_leather.color.set(p.leather);
        if (matByName.mat_plate_heavy) matByName.mat_plate_heavy.color.set(p.plateA);
        if (matByName.mat_plate_medium) matByName.mat_plate_medium.color.set(p.plateB);
        if (matByName.mat_rack_led) {
            matByName.mat_rack_led.color.set(g);
            setDayEmissive(matByName.mat_rack_led, g, 0.20);
            setNightEmissive(matByName.mat_rack_led, g, 1.55);
        }
        if (matByName.decal_rack_header) {
            setDayEmissive(matByName.decal_rack_header, g, 0.12);
            setNightEmissive(matByName.decal_rack_header, g, 0.95);
        }
    });

    const skidY = L.padH + L.skidH * 0.5;
    const postBotY = L.padH + L.skidH - 0.012 * S;
    const postH = L.bridgeY - postBotY + 0.012 * S;
    const postCenterY = postBotY + postH * 0.5;

    const footPadGeo = makeRoundedBox(0.14 * S, L.padH, 0.16 * S, 0.008 * S, 1, smooth);
    const outerSkidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.rackD, 0.012 * S, 2, smooth));
    const cageSkidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.rackD * 0.88, 0.012 * S, 2, smooth));
    const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.010 * S, 2, smooth));
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.020 * S, 0.006 * S, 1, smooth));
    const boltGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.008 * S], [0.007 * S, 0.013 * S], [0, 0.013 * S]], 8);
    const pulleyGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rPulley, -0.016 * S], [L.rPulley, -0.008 * S],
        [L.rPulley * 0.72, -0.003 * S], [L.rPulley * 0.72, 0.003 * S],
        [L.rPulley, 0.008 * S], [L.rPulley, 0.016 * S], [0, 0.016 * S]
    ], 14);
    const pinKnobGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.026 * S], [0.022 * S, 0.032 * S], [0.022 * S, 0.052 * S], [0, 0.056 * S]], 10);

    // 1. Floor Skids, Rubber Pads & Rear Base Cross-Beam
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ox = sgn * L.outerX;
        const cx = sgn * L.cageX;

        const oSkid = markNamedPart(makeMesh(`base_skid_outer_${tag}`, outerSkidGeo, matFrame));
        oSkid.position.set(ox, skidY, 0);
        const cSkid = markNamedPart(makeMesh(`base_skid_cage_${tag}`, cageSkidGeo, matFrame));
        cSkid.position.set(cx, skidY, -0.04 * S);
        animGroup.add(oSkid, cSkid);

        for (const sz of [-1, 1]) {
            const pTag = sz > 0 ? 'f' : 'b';
            const padO = makeMesh(`foot_pad_outer_${tag}_${pTag}`, footPadGeo, matRubber);
            padO.position.set(ox, L.padH * 0.5, sz * (L.rackD * 0.5 - 0.08 * S));
            const padC = makeMesh(`foot_pad_cage_${tag}_${pTag}`, footPadGeo, matRubber);
            padC.position.set(cx, L.padH * 0.5, -0.04 * S + sz * (L.rackD * 0.44 - 0.08 * S));
            animGroup.add(padO, padC);
        }

        // Lateral tower tie beam connecting outer skid to cage skid at rear & mid
        const tieLen = Math.max(0.12 * S, Math.abs(ox - cx) - L.skidW + 0.016 * S);
        const tieX = (ox + cx) * 0.5;
        const tieRear = makeMesh(`base_tie_rear_${tag}`, makeRoundedBox(tieLen, L.skidH * 0.84, 0.064 * S, 0.008 * S, 1, smooth), matFrame);
        tieRear.position.set(tieX, skidY, L.rearZ);
        const tieFront = makeMesh(`base_tie_front_${tag}`, makeRoundedBox(tieLen, L.skidH * 0.84, 0.064 * S, 0.008 * S, 1, smooth), matFrame);
        tieFront.position.set(tieX, skidY, L.frontZ - 0.08 * S);
        animGroup.add(tieRear, tieFront);
    }

    const rearBaseSpan = L.cageW - L.skidW + 0.016 * S;
    const rearBaseBeam = markNamedPart(makeMesh('base_cross_rear', makeRoundedBox(rearBaseSpan, L.skidH * 0.86, 0.072 * S, 0.008 * S, 2, smooth), matFrame));
    rearBaseBeam.position.set(0, skidY, L.rearZ);
    animGroup.add(rearBaseBeam);

    // 2. Vertical Uprights (Outer Towers + Inner Power Cage) & Top Longitudinal Beams
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ox = sgn * L.outerX;
        const cx = sgn * L.cageX;

        const upOF = markNamedPart(makeMesh(`upright_outer_front_${tag}`, uprightGeo, matFrame));
        upOF.position.set(ox, postCenterY, L.frontZ);
        const upOR = makeMesh(`upright_outer_rear_${tag}`, uprightGeo, matFrame);
        upOR.position.set(ox, postCenterY, L.rearZ);
        const upCF = markNamedPart(makeMesh(`upright_cage_front_${tag}`, uprightGeo, matFrame));
        upCF.position.set(cx, postCenterY, L.cageFrontZ);
        const upCR = makeMesh(`upright_cage_rear_${tag}`, uprightGeo, matFrame);
        upCR.position.set(cx, postCenterY, L.rearZ);
        animGroup.add(upOF, upOR, upCF, upCR);

        // Front upright accent laser-cut number strip (inset from post edges, proud on +Z)
        const stripCF = makeMesh(`upright_strip_${tag}`, makeRoundedBox(0.022 * S, postH * 0.72, 0.008 * S, 0.003 * S, 1, smooth), matTrim);
        stripCF.position.set(cx, postCenterY, L.cageFrontZ + L.postW * 0.5 + 0.003 * S);
        animGroup.add(stripCF);

        // Top longitudinal beams (depth spans between front & rear uprights)
        const topDepthO = (L.frontZ - L.rearZ) + L.postW;
        const topBeamO = makeMesh(`top_beam_outer_${tag}`, makeRoundedBox(L.beamD, L.beamH, topDepthO, 0.010 * S, 2, smooth), matFrame);
        topBeamO.position.set(ox, L.bridgeY, (L.frontZ + L.rearZ) * 0.5);
        const topDepthC = (L.cageFrontZ - L.rearZ) + L.postW;
        const topBeamC = makeMesh(`top_beam_cage_${tag}`, makeRoundedBox(L.beamD, L.beamH, topDepthC, 0.010 * S, 2, smooth), matFrame);
        topBeamC.position.set(cx, L.bridgeY, (L.cageFrontZ + L.rearZ) * 0.5);
        animGroup.add(topBeamO, topBeamC);

        // Top side gussets + bolts (front and rear)
        const gusF = makeMesh(`gusset_top_front_${tag}`, gussetGeo, matTrim);
        gusF.position.set(cx - sgn * 0.09 * S, L.bridgeY - 0.09 * S, L.cageFrontZ + L.postW * 0.5 + 0.008 * S);
        const boltF = makeMesh(`bolt_gusset_${tag}`, boltGeo, matChrome);
        boltF.position.set(cx - sgn * 0.09 * S, L.bridgeY - 0.09 * S, L.cageFrontZ + L.postW * 0.5 + 0.018 * S);
        boltF.rotation.x = Math.PI * 0.5;
        animGroup.add(gusF, boltF);
    }

    // 3. Overhead Crossover Bridge, Multi-Grip Pull-Up Bar & Telemetry Header
    const topBridgeW = L.outerW - 0.08 * S;
    const bridgeFront = markNamedPart(makeMesh('overhead_bridge_front', makeRoundedBox(topBridgeW, L.beamH, L.beamD, 0.010 * S, 2, smooth), matFrame));
    bridgeFront.position.set(0, L.bridgeY, L.frontZ);
    const bridgeRear = makeMesh('overhead_bridge_rear', makeRoundedBox(topBridgeW, L.beamH, L.beamD, 0.010 * S, 2, smooth), matFrame);
    bridgeRear.position.set(0, L.bridgeY, L.rearZ);
    const bridgeMid = makeMesh('overhead_bridge_mid', makeRoundedBox(L.cageW + 0.06 * S, L.beamH * 0.86, L.beamD * 0.86, 0.008 * S, 1, smooth), matFrame);
    bridgeMid.position.set(0, L.bridgeY, 0);
    animGroup.add(bridgeFront, bridgeRear, bridgeMid);

    // Front recessed telemetry signboard & LED accent bar
    const headerW = Math.min(0.86 * S, L.cageW * 0.76);
    const headerH = 0.20 * S;
    const headerD = 0.044 * S;
    const headerPanel = markNamedPart(makeMesh('overhead_header_panel', makeRecessedPanel(headerW, headerH, headerD, 0.018 * S, 0.014 * S, 0.006 * S), matFrame));
    headerPanel.position.set(0, L.bridgeY + 0.055 * S, L.frontZ + L.beamD * 0.5 + headerD * 0.5 - 0.006 * S);
    animGroup.add(headerPanel);
    mountSurfaceDecal('header_telemetry_decal', headerPanel, headerDecalMat, [headerW - 0.042 * S, headerH - 0.042 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.014 * S, surfaceOffset: 0.004
    });

    const ledStrip = makeMesh('overhead_led_accent', makeRoundedBox(headerW * 0.90, 0.014 * S, 0.014 * S, 0.005 * S, 1, smooth), matGlow, false);
    ledStrip.position.set(0, L.bridgeY - L.beamH * 0.5 - 0.008 * S, L.frontZ + 0.012 * S);
    animGroup.add(ledStrip);

    // Multi-grip pull-up bar across front inner cage
    const pullY = L.bridgeY - 0.06 * S;
    const pullZ = L.frontZ + 0.14 * S;
    const pullBarPts = [
        [-L.cageX, pullY + 0.04 * S, L.cageFrontZ],
        [-L.cageX * 0.78, pullY, pullZ],
        [0, pullY + 0.02 * S, pullZ + 0.02 * S],
        [L.cageX * 0.78, pullY, pullZ],
        [L.cageX, pullY + 0.04 * S, L.cageFrontZ]
    ];
    const pullBar = markNamedPart(makeMesh('pullup_bar_main', makeTaperedTube(pullBarPts, 0.017 * S, 18, 8), matGrip));
    animGroup.add(pullBar);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`pullup_neutral_grip_${tag}`, [sgn * 0.24 * S, pullY + 0.015 * S, pullZ + 0.01 * S], [sgn * 0.24 * S, pullY - 0.02 * S, pullZ + 0.16 * S], 0.015 * S, matGrip, { parent: animGroup, embed: 0.010 * S });
        makeStrutBetween(`pullup_brace_${tag}`, [sgn * L.cageX, L.bridgeY, L.frontZ], [sgn * L.cageX * 0.72, pullY + 0.005 * S, pullZ], 0.016 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
    }

    // 4. Dual Selectorized Weight Stacks + Protective Rear Shrouds + Sliding Carriages
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stackPlateW, L.stackPlateH, L.stackPlateD, 0.006 * S, 1, smooth));
    const carriageHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.19 * S, 0.125 * S, 0.012 * S, 2, smooth));
    const carriageOffsetY = openAmount * L.carriageStroke;
    const stackLiftY = openAmount * L.stackLiftMax;
    const carriageHosts = {};

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ox = sgn * L.outerX;
        const cx = sgn * L.cageX;
        const stackX = (ox + cx) * 0.5;
        const stackZ = L.rearZ + 0.12 * S;

        // Twin chrome guide rods for weight stack
        for (const gxOff of [-0.075 * S, 0.075 * S]) {
            makeStrutBetween(`stack_guide_${tag}_${gxOff > 0 ? 'a' : 'b'}`, [stackX + gxOff, skidY + 0.02 * S, stackZ], [stackX + gxOff, L.bridgeY - 0.02 * S, stackZ], L.rGuide, matChrome, { parent: animGroup, embed: 0.012 * S });
        }

        // Bottom 6 static weight plates (spaced with visible 7mm gaps -> zero Z-fighting)
        const pitch = L.stackPlateH + L.stackGap;
        for (let i = 0; i < 6; i++) {
            const pMesh = makeMesh(`weight_plate_static_${tag}_${i}`, plateGeo, matRubber);
            pMesh.position.set(stackX, L.stackBaseY + L.stackPlateH * 0.5 + i * pitch, stackZ);
            animGroup.add(pMesh);
        }

        // Active top 4 weight plates mounted on prismatic_slide stack pivot
        const activeBaseY = L.stackBaseY + 6 * pitch;
        const stackPivot = markNamedPart(mountPivotAtLocal(`weight_stack_${tag}_pivot`, animGroup, [stackX, activeBaseY, stackZ], {
            role: 'weight_stack_slide', kind: 'prismatic_slide', axes: ['y'],
            limitsMeters: { y: [0, L.stackLiftMax] }, defaultOpenRatio: openAmount
        }));
        const stackOff = makeOffsetGroup(stackPivot, `weight_stack_offset_${tag}`, { pos: [0, stackLiftY, 0] });
        for (let i = 0; i < 4; i++) {
            const pMesh = makeMesh(`weight_plate_active_${tag}_${i}`, plateGeo, i === 3 ? matTrim : matRubber);
            pMesh.position.set(0, L.stackPlateH * 0.5 + i * pitch, 0);
            stackOff.add(pMesh);
        }
        const selPin = makeMesh(`selector_pin_${tag}`, pinKnobGeo, matTrim);
        selPin.position.set(0, L.stackPlateH * 0.5, L.stackPlateD * 0.5 - 0.004 * S);
        selPin.rotation.x = Math.PI * 0.5;
        stackOff.add(selPin);

        // Rear protective shroud panel + load index decal (back_34 detail!)
        const shroudW = Math.max(0.32 * S, Math.abs(ox - cx) - L.postW * 0.9);
        const shroudH = 1.46 * S;
        const shroudPanel = markNamedPart(makeMesh(`weight_shroud_rear_${tag}`, makeRecessedPanel(shroudW, shroudH, 0.032 * S, 0.026 * S, 0.012 * S, 0.005 * S), matShroud));
        shroudPanel.rotation.y = Math.PI;
        shroudPanel.position.set(stackX, L.stackBaseY + shroudH * 0.5 + 0.04 * S, L.rearZ - 0.012 * S);
        animGroup.add(shroudPanel);
        mountSurfaceDecal(`shroud_chart_decal_${tag}`, shroudPanel, chartDecalMat, [shroudW * 0.68, shroudH * 0.42], {
            face: '+z', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.004, offsetUV: [0, 0.16 * S]
        });

        // Overhead tower pulleys (rear over stack + front over carriage)
        const topPulleyRear = makeMesh(`pulley_top_rear_${tag}`, pulleyGeo, matPulley);
        topPulleyRear.position.set(stackX, L.bridgeY - 0.06 * S, stackZ);
        topPulleyRear.rotation.z = Math.PI * 0.5;
        const topPulleyFront = makeMesh(`pulley_top_front_${tag}`, pulleyGeo, matPulley);
        topPulleyFront.position.set(ox, L.bridgeY - 0.06 * S, L.frontZ + 0.055 * S);
        topPulleyFront.rotation.z = Math.PI * 0.5;
        animGroup.add(topPulleyRear, topPulleyFront);

        // Front chrome carriage rail alongside outer front upright
        makeStrutBetween(`carriage_rail_${tag}`, [ox, skidY + 0.04 * S, L.frontZ + 0.055 * S], [ox, L.bridgeY - 0.04 * S, L.frontZ + 0.055 * S], L.rGuide * 1.15, matChrome, { parent: animGroup, embed: 0.012 * S });

        // Sliding cable crossover carriage pivot (Zeroed Rest Pose, prismatic_slide on Y)
        const carPivot = markNamedPart(mountPivotAtLocal(`carriage_${tag}_pivot`, animGroup, [ox, L.carriageMinY, L.frontZ], {
            role: 'pulley_carriage_slide', kind: 'prismatic_slide', axes: ['y'],
            limitsMeters: { y: [0, L.carriageStroke] }, defaultOpenRatio: openAmount
        }));
        const carOff = makeOffsetGroup(carPivot, `carriage_offset_${tag}`, { pos: [0, carriageOffsetY, 0] });
        carriageHosts[tag] = carOff;

        const carBox = markNamedPart(makeMesh(`carriage_sleeve_${tag}`, carriageHousingGeo, matFrame));
        carBox.position.set(0, 0, 0.015 * S);
        const carPopPin = makeMesh(`carriage_pop_pin_${tag}`, pinKnobGeo, matTrim);
        carPopPin.position.set(sgn * 0.052 * S, 0.03 * S, 0.015 * S);
        carPopPin.rotation.z = -sgn * Math.PI * 0.5;
        const carPulley = makeMesh(`carriage_pulley_${tag}`, pulleyGeo, matPulley);
        carPulley.position.set(0, 0, 0.095 * S);
        carPulley.rotation.z = Math.PI * 0.5;
        const carCheekL = makeMesh(`carriage_cheek_${tag}_a`, makeRoundedBox(0.012 * S, 0.10 * S, 0.09 * S, 0.004 * S, 1, smooth), matTrim);
        carCheekL.position.set(0.026 * S, 0, 0.08 * S);
        const carCheekR = makeMesh(`carriage_cheek_${tag}_b`, makeRoundedBox(0.012 * S, 0.10 * S, 0.09 * S, 0.004 * S, 1, smooth), matTrim);
        carCheekR.position.set(-0.026 * S, 0, 0.08 * S);

        // Hanging stirrup D-handle attached to carriage
        const handleStopper = makeMesh(`cable_stopper_${tag}`, makeLatheProfile([[0, -0.02 * S], [0.022 * S, -0.015 * S], [0.022 * S, 0.015 * S], [0, 0.02 * S]], 10), matRubber);
        handleStopper.position.set(0, -0.055 * S, 0.135 * S);
        const stirrupPts = [
            [0, -0.065 * S, 0.135 * S],
            [-0.062 * S, -0.145 * S, 0.165 * S],
            [0.062 * S, -0.145 * S, 0.165 * S],
            [0, -0.065 * S, 0.135 * S]
        ];
        const stirrupStrap = makeMesh(`stirrup_strap_${tag}`, makeTaperedTube(stirrupPts, 0.007 * S, 14, 6, { profile: 'strap' }), matRubber);
        const stirrupGrip = makeMesh(`stirrup_grip_${tag}`, makeRoundedBox(0.125 * S, 0.028 * S, 0.028 * S, 0.010 * S, 1, smooth), matGrip);
        stirrupGrip.position.set(0, -0.145 * S, 0.165 * S);
        carOff.add(carBox, carPopPin, carPulley, carCheekL, carCheekR, handleStopper, stirrupStrap, stirrupGrip);

        // Dynamic tension cables matching current carriageOffsetY and stackLiftY
        const carWorldY = L.carriageMinY + carriageOffsetY;
        const stackTopWorldY = activeBaseY + stackLiftY + 4 * pitch;
        makeStrutBetween(`cable_drop_front_${tag}`, [ox, L.bridgeY - 0.06 * S, L.frontZ + 0.082 * S], [ox, carWorldY + 0.02 * S, L.frontZ + 0.082 * S], 0.004 * S, matRubber, { parent: animGroup, embed: 0.005 * S });
        makeStrutBetween(`cable_overhead_${tag}`, [ox, L.bridgeY - 0.04 * S, L.frontZ + 0.04 * S], [stackX, L.bridgeY - 0.04 * S, stackZ], 0.004 * S, matRubber, { parent: animGroup, embed: 0.005 * S });
        makeStrutBetween(`cable_stack_pull_${tag}`, [stackX, L.bridgeY - 0.06 * S, stackZ], [stackX, stackTopWorldY - 0.01 * S, stackZ], 0.004 * S, matRubber, { parent: animGroup, embed: 0.005 * S });
    }

    // 5. Inner Power Rack J-Hooks & Safety Spotter Arms
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * L.cageX;

        const jSleeve = makeMesh(`jhook_sleeve_${tag}`, makeRoundedBox(0.096 * S, 0.14 * S, 0.098 * S, 0.008 * S, 1, smooth), matTrim);
        jSleeve.position.set(cx, L.jHookY, L.cageFrontZ);
        const jCradle = makeMesh(`jhook_cradle_${tag}`, makeRoundedBox(0.064 * S, 0.032 * S, 0.12 * S, 0.006 * S, 1, smooth), matRubber);
        jCradle.position.set(cx, L.jHookY - 0.042 * S, L.cageFrontZ + 0.095 * S);
        const jLip = makeMesh(`jhook_lip_${tag}`, makeRoundedBox(0.064 * S, 0.065 * S, 0.022 * S, 0.005 * S, 1, smooth), matTrim);
        jLip.position.set(cx, L.jHookY - 0.015 * S, L.cageFrontZ + 0.148 * S);

        const spotSleeve = makeMesh(`spotter_sleeve_${tag}`, makeRoundedBox(0.098 * S, 0.16 * S, 0.10 * S, 0.008 * S, 1, smooth), matFrame);
        spotSleeve.position.set(cx, L.spotterY, L.cageFrontZ);
        const spotArm = markNamedPart(makeMesh(`spotter_arm_${tag}`, makeRoundedBox(0.066 * S, 0.064 * S, 0.46 * S, 0.008 * S, 2, smooth), matFrame));
        spotArm.position.set(cx, L.spotterY - 0.035 * S, L.cageFrontZ + 0.25 * S);
        const spotPad = makeMesh(`spotter_pad_${tag}`, makeRoundedBox(0.056 * S, 0.014 * S, 0.42 * S, 0.004 * S, 1, smooth), matRubber);
        spotPad.position.set(cx, L.spotterY + 0.002 * S, L.cageFrontZ + 0.25 * S);
        animGroup.add(jSleeve, jCradle, jLip, spotSleeve, spotArm, spotPad);
    }

    // 6. Hero Asymmetry: Rear-Right Vertical Barbell Storage Tube & Towel Peg
    const storageTube = makeMesh('barbell_storage_tube_r', makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.28 * S], [0.030 * S, 0.28 * S], [0.030 * S, 0.02 * S], [0, 0.02 * S]], 12), matTrim);
    storageTube.position.set(-L.outerX - 0.072 * S, skidY - 0.02 * S, L.rearZ - 0.02 * S);
    const storageBracket = makeMesh('barbell_storage_bracket_r', makeRoundedBox(0.07 * S, 0.05 * S, 0.05 * S, 0.006 * S, 1, smooth), matFrame);
    storageBracket.position.set(-L.outerX - 0.042 * S, skidY + 0.04 * S, L.rearZ - 0.02 * S);
    animGroup.add(storageTube, storageBracket);

    // 7. Structure Kit: Olympic Barbell + Bumper Plates + Rear Storage Horns
    if (hasBarbell) {
        const barY = L.jHookY - 0.008 * S;
        const barZ = L.cageFrontZ + 0.105 * S;
        const barSpan = Math.max(L.cageW + 0.84 * S, 2.04 * S);
        const shaftHalf = barSpan * 0.34;
        const sleeveLen = barSpan * 0.16;

        const barShaft = markNamedPart(makeMesh('olympic_barbell_shaft', makeLatheProfile([
            [0, -shaftHalf], [L.rBar, -shaftHalf], [L.rBar, shaftHalf], [0, shaftHalf]
        ], 12), matChrome));
        barShaft.rotation.z = Math.PI * 0.5;
        barShaft.position.set(0, barY, barZ);
        animGroup.add(barShaft);

        const bigPlateGeo = makeLatheProfile([
            [0, -0.024 * S], [L.rPlateBig, -0.024 * S], [L.rPlateBig, 0.024 * S], [0, 0.024 * S]
        ], 18);
        const medPlateGeo = makeLatheProfile([
            [0, -0.018 * S], [L.rPlateMed, -0.018 * S], [L.rPlateMed, 0.018 * S], [0, 0.018 * S]
        ], 16);
        const hubGeo = makeLatheProfile([
            [0, -0.028 * S], [0.048 * S, -0.028 * S], [0.048 * S, 0.028 * S], [0, 0.028 * S]
        ], 12);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sleeve = makeMesh(`barbell_sleeve_${tag}`, makeLatheProfile([
                [0, 0], [L.rSleeve * 1.35, 0], [L.rSleeve * 1.35, 0.03 * S],
                [L.rSleeve, 0.03 * S], [L.rSleeve, sleeveLen], [0, sleeveLen]
            ], 12), matChrome);
            sleeve.rotation.z = -sgn * Math.PI * 0.5;
            sleeve.position.set(sgn * shaftHalf, barY, barZ);
            animGroup.add(sleeve);

            const p1X = sgn * (shaftHalf + 0.065 * S);
            const p2X = sgn * (shaftHalf + 0.118 * S);
            const plate1 = markNamedPart(makeMesh(`barbell_plate_big_${tag}`, bigPlateGeo, matPlateA));
            plate1.rotation.z = Math.PI * 0.5;
            plate1.position.set(p1X, barY, barZ);
            const hub1 = makeMesh(`barbell_hub_big_${tag}`, hubGeo, matChrome);
            hub1.rotation.z = Math.PI * 0.5;
            hub1.position.set(p1X, barY, barZ);
            const plate2 = makeMesh(`barbell_plate_med_${tag}`, medPlateGeo, matPlateB);
            plate2.rotation.z = Math.PI * 0.5;
            plate2.position.set(p2X, barY, barZ);
            const collar = makeMesh(`barbell_collar_${tag}`, makeRoundedBox(0.032 * S, 0.068 * S, 0.068 * S, 0.008 * S, 1, smooth), matRubber);
            collar.position.set(sgn * (shaftHalf + 0.156 * S), barY, barZ);
            animGroup.add(plate1, hub1, plate2, collar);

            // Rear outer weight storage horns + spare bumper plates (back_34 richness)
            const hornYs = [0.46 * S, 0.96 * S, 1.44 * S];
            hornYs.forEach((hy, idx) => {
                const hornStart = [sgn * (L.outerX + L.postW * 0.45), hy, L.rearZ];
                const hornEnd = [sgn * (L.outerX + 0.25 * S), hy + 0.015 * S, L.rearZ];
                makeStrutBetween(`plate_horn_${tag}_${idx}`, hornStart, hornEnd, 0.018 * S, matChrome, { parent: animGroup, embed: 0.012 * S });
                if (idx < 2) {
                    const storedPlate = makeMesh(`stored_plate_${tag}_${idx}`, idx === 0 ? bigPlateGeo : medPlateGeo, idx === 0 ? matPlateA : matPlateB);
                    storedPlate.rotation.z = Math.PI * 0.5;
                    storedPlate.position.set(sgn * (L.outerX + 0.12 * S), hy + 0.006 * S, L.rearZ);
                    animGroup.add(storedPlate);
                }
            });
        }
        bigPlateGeo.dispose();
        medPlateGeo.dispose();
        hubGeo.dispose();
    }

    // 8. Structure Kit (full_pro): Ergonomic Adjustable Utility Bench + Low-Row Footplate + Lat Bar
    if (hasBench) {
        const bFootH = 0.056 * S;
        const bSpineY = 0.24 * S;
        const bSeatW = 0.30 * S;
        const bPadH = 0.064 * S;
        const bBackH = 0.72 * S;

        // Continuous bench base frame with floor-contacting rubberized T-feet
        const benchFootF = makeMesh('bench_foot_front', makeRoundedBox(0.44 * S, bFootH, 0.072 * S, 0.010 * S, 1, smooth), matRubber);
        benchFootF.position.set(0, bFootH * 0.5, 0.56 * S);
        const benchFootR = makeMesh('bench_foot_rear', makeRoundedBox(0.50 * S, bFootH, 0.078 * S, 0.010 * S, 1, smooth), matRubber);
        benchFootR.position.set(0, bFootH * 0.5, -0.26 * S);
        const benchSpine = markNamedPart(makeMesh('bench_frame_spine', makeRoundedBox(0.078 * S, 0.068 * S, 0.88 * S, 0.008 * S, 2, smooth), matFrame));
        benchSpine.position.set(0, bSpineY, 0.15 * S);
        makeStrutBetween('bench_post_front', [0, bFootH - 0.01 * S, 0.56 * S], [0, bSpineY + 0.01 * S, 0.48 * S], 0.028 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween('bench_post_rear', [0, bFootH - 0.01 * S, -0.26 * S], [0, bSpineY + 0.01 * S, -0.22 * S], 0.032 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween('bench_seat_riser', [0, bSpineY + 0.02 * S, 0.34 * S], [0, L.benchSeatY - bPadH, 0.34 * S], 0.026 * S, matTrim, { parent: animGroup, embed: 0.012 * S });

        const seatPad = markNamedPart(makeMesh('bench_seat_pad', makeRoundedBox(bSeatW, bPadH, 0.34 * S, 0.022 * S, 2, 2.2), matLeather));
        seatPad.position.set(0, L.benchSeatY - bPadH * 0.5, 0.34 * S);
        animGroup.add(benchFootF, benchFootR, benchSpine, seatPad);

        // Hinged incline backrest (Zeroed Rest Pose -> preview incline in makeOffsetGroup)
        const backPivot = markNamedPart(mountPivotAtLocal('bench_back_pivot', animGroup, [0, L.benchSeatY - bPadH * 0.65, 0.14 * S], {
            role: 'bench_incline_hinge', kind: 'rigid_pivot', axes: ['x'],
            limitsDeg: { x: [-65, 0] }, defaultOpenRatio: 0.55
        }));
        const backInclineRad = -(0.28 + openAmount * 0.45);
        const backOff = makeOffsetGroup(backPivot, 'bench_back_offset', { rot: [backInclineRad, 0, 0] });
        const backSupport = makeMesh('bench_back_spine', makeRoundedBox(0.062 * S, 0.032 * S, bBackH * 0.90, 0.006 * S, 1, smooth), matFrame);
        backSupport.position.set(0, -0.022 * S, -bBackH * 0.46);
        const backPad = markNamedPart(makeMesh('bench_backrest_pad', makeRoundedBox(bSeatW * 0.96, bPadH, bBackH, 0.024 * S, 2, 2.2), matLeather));
        backPad.position.set(0, 0.018 * S, -bBackH * 0.50);
        backOff.add(backSupport, backPad);

        // Rear low-row diamond footplate + overhead lat pulldown wide bar
        const footplate = makeMesh('low_row_footplate', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.24 * S, 0.032 * S, 0.006 * S, 1, smooth)), matChrome);
        footplate.position.set(0, skidY + 0.11 * S, L.rearZ + 0.07 * S);
        footplate.rotation.x = -0.32;
        const latPulley = makeMesh('pulley_lat_center', pulleyGeo, matPulley);
        latPulley.position.set(0, L.bridgeY - 0.06 * S, 0);
        latPulley.rotation.z = Math.PI * 0.5;
        const latBarPts = [[-0.50 * S, 1.90 * S, 0], [-0.30 * S, 1.98 * S, 0], [0.30 * S, 1.98 * S, 0], [0.50 * S, 1.90 * S, 0]];
        const latBar = makeMesh('lat_pulldown_bar', makeTaperedTube(latBarPts, 0.015 * S, 14, 8), matGrip);
        makeStrutBetween('lat_center_cable', [0, L.bridgeY - 0.06 * S, 0], [0, 1.98 * S, 0], 0.004 * S, matRubber, { parent: animGroup, embed: 0.005 * S });
        animGroup.add(footplate, latPulley, latBar);
    }

    footPadGeo.dispose();
    outerSkidGeo.dispose();
    cageSkidGeo.dispose();
    uprightGeo.dispose();
    gussetGeo.dispose();
    boltGeo.dispose();
    pulleyGeo.dispose();
    pinKnobGeo.dispose();
    plateGeo.dispose();
    carriageHousingGeo.dispose();

    // Sockets
    addSocket('seat_point', animGroup, [0, L.benchSeatY, 0.34 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.rackH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('slot_1', carriageHosts.l, [0, -0.145 * S, 0.165 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', carriageHosts.r, [0, -0.145 * S, 0.165 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // Tight Analytical Colliders (3-4 boxes: Left Tower, Right Tower, Overhead Bridge, Optional Bench)
    const towerW = Math.abs(L.outerX - L.cageX) + L.postW * 1.4;
    const towerCenterX = (L.outerX + L.cageX) * 0.5;
    addCollider({ name: 'col_tower_l', type: 'box', parentNode: animGroup, center: [towerCenterX, L.rackH * 0.5, 0], halfExtents: [towerW * 0.5, L.rackH * 0.5, L.rackD * 0.5], layer: 'prop' });
    addCollider({ name: 'col_tower_r', type: 'box', parentNode: animGroup, center: [-towerCenterX, L.rackH * 0.5, 0], halfExtents: [towerW * 0.5, L.rackH * 0.5, L.rackD * 0.5], layer: 'prop' });
    addCollider({ name: 'col_overhead_bridge', type: 'box', parentNode: animGroup, center: [0, L.bridgeY, 0], halfExtents: [L.outerW * 0.5, 0.14 * S, L.rackD * 0.42], layer: 'prop' });
    if (hasBench) {
        addCollider({ name: 'col_utility_bench', type: 'box', parentNode: animGroup, center: [0, 0.32 * S, 0.15 * S], halfExtents: [0.26 * S, 0.32 * S, 0.48 * S], layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}