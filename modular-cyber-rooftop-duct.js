// Asset: modular_cyber_rooftop_duct | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: hinge_mechanism | 2.000m Grid-Locked Cyber Rooftop HVAC Duct

export const meta = {
    id: 'modular_cyber_rooftop_duct',
    name: 'Modular Cyber Rooftop Duct',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    uvLayout: 'tiling',
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_hatch', 'rooftop_duct', 'tiling_module'],
    sceneTags: ['cyberpunk', 'rooftop', 'duct', 'hvac', 'modular', 'scifi', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neo_slate', options: ['neo_slate', 'hazard_ochre', 'cobalt_corp'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ductHeight: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.55, step: 0.15 },
        hasIntakeTower: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Neo Slate Duct', values: { colorway: 'neo_slate', accentColor: '', ductHeight: 1.25, hasIntakeTower: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Profile Trunk', values: { colorway: 'neo_slate', accentColor: '', ductHeight: 0.95, hasIntakeTower: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Hazard High-Flow Open', values: { colorway: 'hazard_ochre', accentColor: '', ductHeight: 1.55, hasIntakeTower: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Neon Night Purge', values: { colorway: 'neo_slate', accentColor: '#00E5FF', ductHeight: 1.40, hasIntakeTower: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Cobalt Flat Deck', values: { colorway: 'cobalt_corp', accentColor: '#FF3B6B', ductHeight: 1.25, hasIntakeTower: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['cyber_rooftop_corner_duct', 'cyber_rooftop_chiller_unit', 'cyber_neon_access_walkway', 'cyber_rooftop_relay_dish'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neo_slate', 'hazard_ochre', 'cobalt_corp'], 'neo_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ductHeight = clamp(options.ductHeight, 0.95, 1.55, 1.25);
    const hasIntakeTower = options.hasIntakeTower !== undefined ? Boolean(options.hasIntakeTower) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, ductHeight, hasIntakeTower, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        neo_slate: { hull: '#505A68', trim: '#2E343E', metal: '#A8B6C6', rubber: '#23272E', accent: '#E09F3E', glow: '#00E5FF' },
        hazard_ochre: { hull: '#C28A32', trim: '#343942', metal: '#B2BECB', rubber: '#22262C', accent: '#2A2E35', glow: '#FF9E2C' },
        cobalt_corp: { hull: '#385C8A', trim: '#283344', metal: '#B8C6D6', rubber: '#21262E', accent: '#D8DEE9', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.neo_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const legH = 0.28 + (ductHeight - 0.95) * 0.22;
    const trunkH = ductHeight - legH;
    const trunkD = 0.84;
    const bayW = 0.68;
    const bayH = Math.min(trunkH - 0.14, 0.66);
    const bayD = 0.24;
    const bayRecess = 0.185;
    const bayZCenter = trunkD * 0.5 + 0.078;
    const bayFrontZ = bayZCenter + bayD * 0.5;
    const bayFloorZ = bayFrontZ - bayRecess;
    const totalRefH = hasIntakeTower ? ductHeight + 0.58 : ductHeight + 0.18;

    const L = strictLayout({
        moduleW: 2.0,
        legH,
        trunkH,
        trunkD,
        trunkCenterY: legH + trunkH * 0.5,
        trunkTopY: legH + trunkH,
        flangeW: 0.085,
        bayW,
        bayH,
        bayD,
        bayRecess,
        bayZCenter,
        bayFrontZ,
        bayFloorZ,
        bayCenterY: legH + trunkH * 0.5,
        towerH: 0.48,
        towerW: 0.66,
        towerD: 0.54,
        towerX: -0.22,
        totalRefH
    });

    const matHull = makeMat('mat_duct_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.58, metalness: 0.22, hdrMetalness: 0.44,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle', aoYRange: [0, L.totalRefH]
    });
    const matTrim = makeMat('mat_duct_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.64, aoYRange: [0, L.totalRefH]
    });
    const matMetal = makeMat('mat_duct_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_duct_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_duct_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.48, metalness: 0.08
    });
    const matGlow = makeMat('mat_duct_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matHatchDecal = makeCanvasDecal('mat_decal_hatch', (ctx, w, h) => {
        ctx.fillStyle = '#1D222B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E09F3E';
        for (let i = -h; i < w + h; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 20, 0);
            ctx.lineTo(i - 6, 36);
            ctx.lineTo(i - 26, 36);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 46, w - 20, h - 56);
        ctx.fillStyle = '#EEF4FA';
        ctx.font = 'bold 46px monospace';
        ctx.fillText('HVAC-04', 28, 114, w - 56);
        ctx.fillStyle = '#9FB3C8';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('CRYO AIR // HIGH PSI', 28, 162, w - 56);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(28, 188, 150, 14);
        ctx.fillStyle = '#E09F3E';
        ctx.fillRect(192, 188, 60, 14);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12 });

    const matRearDecal = makeCanvasDecal('mat_decal_rear', (ctx, w, h) => {
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E09F3E';
        ctx.lineWidth = 5;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#E5EDF5';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('SEC-09', 20, 56, w - 40);
        ctx.fillStyle = '#E09F3E';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('2M MODULAR DUCT', 20, 96, w - 40);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neo_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_duct_hull) matByName.mat_duct_hull.color.set(p.hull);
        if (matByName.mat_duct_trim) matByName.mat_duct_trim.color.set(p.trim);
        if (matByName.mat_duct_metal) matByName.mat_duct_metal.color.set(p.metal);
        if (matByName.mat_duct_accent) matByName.mat_duct_accent.color.set(p.accent);
        if (matByName.mat_duct_glow) {
            matByName.mat_duct_glow.color.set(g);
            setDayEmissive(matByName.mat_duct_glow, g, 0.35);
            setNightEmissive(matByName.mat_duct_glow, g, 1.65);
        }
    });

    // 1. Primary 2.000m Locked Main Duct Trunk & Flush Mating Flanges
    const trunkGeo = makeRoundedBox(L.moduleW, L.trunkH, L.trunkD, 0.024, {
        segments: 2, smoothness: roleProfile.smoothness, flatAxes: ['x']
    });
    const ductTrunk = markNamedPart(makeMesh('duct_main_trunk', trunkGeo, matHull));
    ductTrunk.position.set(0, L.trunkCenterY, 0);
    animGroup.add(ductTrunk);
    trunkGeo.dispose();

    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.trunkH + 0.072, L.trunkD + 0.072, 0.014, {
        segments: 1, smoothness: 2.5, flatAxes: ['x']
    }));
    const rBolt = 0.018;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.032, 6);
    boltGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const flange = markNamedPart(makeMesh(`duct_flange_${tag}`, flangeGeo, matTrim));
        flange.position.set(sgn * (L.moduleW * 0.5 - L.flangeW * 0.5), L.trunkCenterY, 0);
        animGroup.add(flange);

        const boltX = sgn * (L.moduleW * 0.5 - L.flangeW - 0.008);
        const boltYOff = L.trunkH * 0.5 + 0.016;
        const boltZOff = L.trunkD * 0.5 + 0.016;
        const boltCoords = [
            [boltYOff, boltZOff], [-boltYOff, boltZOff],
            [boltYOff, -boltZOff], [-boltYOff, -boltZOff]
        ];
        for (let bi = 0; bi < boltCoords.length; bi++) {
            const bolt = makeMesh(`flange_bolt_${tag}_${bi + 1}`, boltGeo, matMetal);
            bolt.position.set(boltX, L.trunkCenterY + boltCoords[bi][0], boltCoords[bi][1]);
            animGroup.add(bolt);
        }
    }
    flangeGeo.dispose();
    boltGeo.dispose();

    const ribGeo = makeRoundedBox(0.068, L.trunkH + 0.032, L.trunkD + 0.032, 0.010, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rib = makeMesh(`duct_rib_${sgn > 0 ? 'l' : 'r'}`, ribGeo, matTrim);
        rib.position.set(sgn * 0.54, L.trunkCenterY, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 2. Rooftop Vibration-Damped Support Saddles & Under-Duct Coolant Pipe
    const padH = 0.045;
    const footPadGeo = makeRoundedBox(0.24, padH, L.trunkD + 0.06, 0.010, 1, 2.5);
    const legColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.legH - padH + 0.025, L.trunkD - 0.08, 0.012, 1, 2.4));
    const clampGeo = new THREE.TorusGeometry(0.056, 0.012, 6, 12);
    clampGeo.rotateY(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * 0.64;
        const pad = makeMesh(`support_rubber_pad_${tag}`, footPadGeo, matRubber);
        pad.position.set(px, padH * 0.5, 0);
        const col = markNamedPart(makeMesh(`support_saddle_${tag}`, legColGeo, matTrim));
        col.position.set(px, padH + (L.legH - padH + 0.025) * 0.5, 0);
        animGroup.add(pad, col);

        const brace = makeStrutBetween(
            `support_brace_${tag}`,
            [px, padH + 0.02, L.trunkD * 0.36],
            [px - sgn * 0.14, L.legH + 0.02, L.trunkD * 0.36],
            0.022, matMetal, { embed: 0.015, parent: animGroup }
        );
        brace.castShadow = true;

        const clampMesh = makeMesh(`under_pipe_clamp_${tag}`, clampGeo, matMetal);
        clampMesh.position.set(px, L.legH * 0.48, 0);
        animGroup.add(clampMesh);
    }
    footPadGeo.dispose();
    legColGeo.dispose();
    clampGeo.dispose();

    const rUnderPipe = 0.048;
    const underPipeGeo = new THREE.CylinderGeometry(rUnderPipe, rUnderPipe, L.moduleW, 12);
    underPipeGeo.rotateZ(Math.PI * 0.5);
    const underPipe = markNamedPart(makeMesh('under_coolant_pipe', underPipeGeo, matMetal));
    underPipe.position.set(0, L.legH * 0.48, 0);
    animGroup.add(underPipe);
    underPipeGeo.dispose();

    const tieBar = makeMesh('support_tie_bar', makeRoundedBox(1.28, 0.052, 0.075, 0.008, 1, 2.5), matTrim);
    tieBar.position.set(0, padH + 0.05, -0.24);
    animGroup.add(tieBar);

    // 3. Front Recessed Service Bay + Internal Filter/Coolant Core + Hinged Access Hatch
    const serviceBay = markNamedPart(makeMesh(
        'service_bay_housing',
        makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.055, L.bayRecess, 0.010),
        matTrim
    ));
    serviceBay.position.set(0, L.bayCenterY, L.bayZCenter);
    serviceBay.userData.aoOccluder = false;
    animGroup.add(serviceBay);

    const finGeo = makeRoundedBox(0.026, L.bayH - 0.15, 0.095, 0.004, 1, 2.4);
    for (let fi = -1; fi <= 1; fi++) {
        const fin = makeMesh(`bay_filter_fin_${fi + 2}`, finGeo, matMetal);
        fin.position.set(fi * 0.11 - 0.06, L.bayCenterY, L.bayFloorZ + 0.052);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const coreBarGeo = makeRoundedBox(0.044, L.bayH - 0.18, 0.044, 0.008, 1, 2.4);
    for (let ci = 0; ci < 2; ci++) {
        const coreBar = makeMesh(`bay_coolant_core_${ci + 1}`, coreBarGeo, matGlow, false);
        coreBar.position.set(0.14 + ci * 0.085, L.bayCenterY, L.bayFloorZ + 0.056);
        animGroup.add(coreBar);
    }
    coreBarGeo.dispose();

    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.bayW * 0.5 + 0.035, L.bayCenterY, L.bayFrontZ + 0.006], {
        role: 'service_hatch', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

    const leafW = L.bayW - 0.07;
    const leafH = L.bayH - 0.07;
    const hatchLeaf = markNamedPart(makeMesh('service_hatch_leaf', bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafH, 0.046, 0.010, 2, 2.5)), matHull));
    hatchLeaf.position.set(leafW * 0.5, 0, 0.022);
    doorOff.add(hatchLeaf);

    const hingeGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.075, 8);
    for (const hy of [-leafH * 0.30, leafH * 0.30]) {
        const knuckle = makeMesh(`hatch_hinge_${hy > 0 ? 'top' : 'bot'}`, hingeGeo, matMetal);
        knuckle.position.set(0.006, hy, 0.024);
        doorOff.add(knuckle);
    }
    hingeGeo.dispose();

    const handleBar = makeMesh('hatch_latch_handle', makeRoundedBox(0.036, 0.14, 0.042, 0.008, 1, 2.6), matMetal);
    handleBar.position.set(leafW - 0.06, 0, 0.056);
    doorOff.add(handleBar);

    const hatchAccent = makeMesh('hatch_accent_trim', makeRoundedBox(leafW - 0.14, 0.036, 0.014, 0.004, 1, 2.4), matAccent);
    hatchAccent.position.set(leafW * 0.46, -leafH * 0.34, 0.050);
    doorOff.add(hatchAccent);

    mountSurfaceDecal('decal_hatch_plate', hatchLeaf, matHatchDecal, [leafW * 0.68, leafH * 0.44], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [-0.02, 0.04], parent: doorOff
    });

    // Front Side Status Indicator Strips (Localized Emissive)
    const ledStripGeo = makeRoundedBox(0.16, 0.028, 0.022, 0.006, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const led = makeMesh(`front_status_led_${sgn > 0 ? 'l' : 'r'}`, ledStripGeo, matGlow, false);
        led.position.set(sgn * 0.72, L.trunkTopY - 0.11, L.trunkD * 0.5 + 0.012);
        animGroup.add(led);
    }
    ledStripGeo.dispose();

    // 4. Rear Facade (-Z) Exhaust Louver Bank, Bypass Pipe & Junction Box
    const rearBoxW = 0.72;
    const rearBoxH = Math.min(L.trunkH - 0.22, 0.54);
    const rearLouvHousing = markNamedPart(makeMesh(
        'rear_exhaust_housing',
        makeRecessedPanel(rearBoxW, rearBoxH, 0.12, 0.045, 0.08, 0.008, { upAxis: '-z' }),
        matTrim
    ));
    rearLouvHousing.position.set(-0.24, L.trunkCenterY, -L.trunkD * 0.5 - 0.028);
    animGroup.add(rearLouvHousing);

    const slatGeo = makeRoundedBox(rearBoxW - 0.12, 0.042, 0.024, 0.004, 1, 2.4);
    for (let si = -1; si <= 1; si++) {
        const slat = makeMesh(`rear_louver_slat_${si + 2}`, slatGeo, matMetal);
        slat.position.set(-0.24, L.trunkCenterY + si * 0.105, -L.trunkD * 0.5 - 0.068);
        slat.rotation.x = 0.42;
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const rearPipePts = [
        [0.36, L.trunkCenterY + 0.16, -L.trunkD * 0.5 + 0.02],
        [0.36, L.trunkCenterY + 0.16, -L.trunkD * 0.5 - 0.11],
        [0.72, L.trunkCenterY + 0.16, -L.trunkD * 0.5 - 0.11],
        [0.72, L.trunkCenterY - 0.16, -L.trunkD * 0.5 - 0.11],
        [0.72, L.trunkCenterY - 0.16, -L.trunkD * 0.5 + 0.02]
    ];
    const rearBypassPipe = markNamedPart(makeMesh('rear_bypass_pipe', makeTaperedTube(rearPipePts, 0.036, 18, 8), matMetal));
    animGroup.add(rearBypassPipe);

    const jBox = markNamedPart(makeMesh('rear_junction_box', makeRoundedBox(0.24, 0.28, 0.11, 0.012, 1, 2.5), matTrim));
    jBox.position.set(0.54, L.trunkCenterY - 0.04, -L.trunkD * 0.5 - 0.048);
    animGroup.add(jBox);

    const rearLed = makeMesh('rear_junction_led', makeRoundedBox(0.12, 0.022, 0.018, 0.004, 1, 2.4), matGlow, false);
    rearLed.position.set(0.54, L.trunkCenterY + 0.05, -L.trunkD * 0.5 - 0.104);
    animGroup.add(rearLed);

    mountSurfaceDecal('decal_rear_stencil', ductTrunk, matRearDecal, [0.42, 0.20], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [-0.54, 0.16], parent: animGroup
    });

    // 5. Top-Down Polish: Catwalk Grate, Condenser Canisters & Optional Cyber Intake Tower
    const catwalk = markNamedPart(makeMesh('top_service_grate', makeRoundedBox(1.72, 0.036, 0.24, 0.008, 1, 2.4), matTrim));
    catwalk.position.set(0, L.trunkTopY + 0.018, 0.24);
    animGroup.add(catwalk);

    const rTank = 0.095;
    const tankGeo = new THREE.CylinderGeometry(rTank, rTank, 0.24, 12);
    for (let ti = 0; ti < 2; ti++) {
        const tank = makeMesh(`top_pressure_canister_${ti + 1}`, tankGeo, matMetal);
        tank.position.set(0.46 + ti * 0.23, L.trunkTopY + 0.12, -0.14);
        animGroup.add(tank);
    }
    tankGeo.dispose();

    const conduitPts = [
        [0.54, L.trunkCenterY + 0.08, -L.trunkD * 0.5 - 0.04],
        [0.54, L.trunkTopY + 0.08, -L.trunkD * 0.5 - 0.04],
        [0.46, L.trunkTopY + 0.08, -0.14]
    ];
    const topConduit = makeMesh('top_data_conduit', makeTaperedTube(conduitPts, 0.020, 12, 6), matRubber);
    animGroup.add(topConduit);

    const towerNodes = [];
    if (hasIntakeTower) {
        const riser = markNamedPart(makeMesh('intake_tower_riser', makeRoundedBox(L.towerW, L.towerH * 0.55, L.towerD, 0.018, 2, 2.5), matTrim));
        riser.position.set(L.towerX, L.trunkTopY + L.towerH * 0.275, -0.10);
        animGroup.add(riser);
        towerNodes.push(riser);

        const cowlPts = [
            [-L.towerW * 0.54, 0],
            [L.towerW * 0.54, 0],
            [L.towerW * 0.44, L.towerH * 0.52],
            [-L.towerW * 0.44, L.towerH * 0.52]
        ];
        const cowlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cowlPts, L.towerD + 0.08, 0.016, { axis: 'z', cornerRadius: 0.016 }));
        const cowl = markNamedPart(makeMesh('intake_tower_cowl', cowlGeo, matHull));
        cowl.position.set(L.towerX, L.trunkTopY + L.towerH * 0.50, -0.10);
        animGroup.add(cowl);
        towerNodes.push(cowl);
        cowlGeo.dispose();

        const cowlStrip = makeMesh('intake_tower_accent', makeRoundedBox(L.towerW * 0.88, 0.042, L.towerD + 0.10, 0.008, 1, 2.4), matAccent);
        cowlStrip.position.set(L.towerX, L.trunkTopY + L.towerH * 0.84, -0.10);
        animGroup.add(cowlStrip);
        towerNodes.push(cowlStrip);

        const towerGlow = makeMesh('intake_tower_vent_glow', makeRoundedBox(L.towerW * 0.72, 0.055, 0.024, 0.006, 1, 2.4), matGlow, false);
        towerGlow.position.set(L.towerX, L.trunkTopY + L.towerH * 0.34, -0.10 + L.towerD * 0.5 + 0.008);
        animGroup.add(towerGlow);

        const rAnt = 0.012;
        const antGeo = new THREE.CylinderGeometry(rAnt * 0.5, rAnt, 0.34, 6);
        for (let ai = 0; ai < 2; ai++) {
            const ant = makeMesh(`tower_sensor_antenna_${ai + 1}`, antGeo, matMetal);
            ant.position.set(L.towerX - L.towerW * 0.32 + ai * 0.12, L.trunkTopY + L.towerH + 0.14, -0.22);
            animGroup.add(ant);
            towerNodes.push(ant);
        }
        antGeo.dispose();
    } else {
        const blindCap = markNamedPart(makeMesh('top_blind_flange', makeRoundedBox(L.towerW, 0.055, L.towerD, 0.012, 1, 2.5), matTrim));
        blindCap.position.set(L.towerX, L.trunkTopY + 0.026, -0.10);
        animGroup.add(blindCap);

        const capBadge = makeMesh('top_blind_accent', makeRoundedBox(L.towerW * 0.65, 0.018, 0.08, 0.004, 1, 2.4), matAccent);
        capBadge.position.set(L.towerX, L.trunkTopY + 0.058, -0.10);
        animGroup.add(capBadge);
    }

    // 6. Standard Sockets & Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('interior_socket', animGroup, [0, L.bayCenterY, L.bayFloorZ + 0.06], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0.35, L.trunkTopY + 0.036, 0.24], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider([ductTrunk, serviceBay], { name: 'col_duct_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (hasIntakeTower && towerNodes.length > 0) {
        addAutoCollider(towerNodes, { name: 'col_intake_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}