// Asset: stainless_cell_toilet | Pack: interior | OpenPoly3D V1.0 Recipe
// Heavy-duty institutional stainless steel prison cell toilet & combi washbasin unit
// with recessed rear plumbing chase, outward-swinging service hatch, and ergonomic seat ring.

export const meta = {
    id: 'stainless_cell_toilet',
    name: 'Stainless Cell Toilet',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_fixture', 'openable_service_hatch', 'washbasin_combi', 'surface_placement'],
    sceneTags: ['toilet', 'prison', 'cell', 'stainless_steel', 'bathroom', 'fixture', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brushed_steel', options: ['brushed_steel', 'detention_slate', 'clinic_chrome'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        unitWidth: { type: 'number', group: 'proportion', default: 0.54, min: 0.48, max: 0.64, step: 0.04 },
        hasIntegratedSink: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Combi Cell Toilet', values: { colorway: 'brushed_steel', accentColor: '', unitWidth: 0.54, hasIntegratedSink: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Cell Toilet', values: { colorway: 'detention_slate', accentColor: '', unitWidth: 0.48, hasIntegratedSink: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Service', values: { colorway: 'clinic_chrome', accentColor: '', unitWidth: 0.64, hasIntegratedSink: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Sensor Active', values: { colorway: 'brushed_steel', accentColor: '#00E5FF', unitWidth: 0.54, hasIntegratedSink: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Slate Utility Unit', values: { colorway: 'detention_slate', accentColor: '#FF9E2C', unitWidth: 0.60, hasIntegratedSink: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['steel_cell_bunk', 'prison_cell_door', 'wall_mounted_washbasin', 'institutional_metal_locker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brushed_steel', 'detention_slate', 'clinic_chrome'], 'brushed_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const unitWidth = clamp(options.unitWidth, 0.48, 0.64, 0.54);
    const hasIntegratedSink = options.hasIntegratedSink !== undefined ? Boolean(options.hasIntegratedSink) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, unitWidth, hasIntegratedSink, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        brushed_steel: { steel: '#B4C0CC', steelDark: '#828E9C', chrome: '#DCE6F0', trim: '#2E343D', pipe: '#B87444', paper: '#F2EFE8', soap: '#9AD4C8', water: '#7EC8E3', led: '#00E5FF' },
        detention_slate: { steel: '#8B96A4', steelDark: '#5E6875', chrome: '#C6D2DE', trim: '#252A32', pipe: '#9E683E', paper: '#EBE6DC', soap: '#E2C285', water: '#6CB8D4', led: '#FF9E2C' },
        clinic_chrome: { steel: '#CFD9E3', steelDark: '#99A6B5', chrome: '#EEF4FA', trim: '#38414C', pipe: '#C8894B', paper: '#FAF8F4', soap: '#78C2AD', water: '#8FD3F4', led: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.brushed_steel;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        S,
        baseW: unitWidth * S,
        baseD: 0.34 * S,
        chaseZ: -0.14 * S,
        gasketH: 0.024 * S,
        chaseH: (hasIntegratedSink ? 0.86 : 0.60) * S,
        seatY: 0.43 * S,
        bowlZ: 0.21 * S,
        rBowl: 0.175 * S,
        rPedestal: 0.118 * S,
        hatchW: (unitWidth - 0.11) * S,
        hatchH: (hasIntegratedSink ? 0.56 : 0.42) * S,
        hatchY: (hasIntegratedSink ? 0.38 : 0.30) * S,
        sinkDeckH: 0.135 * S,
        sinkDeckD: 0.40 * S,
        sinkTopY: (hasIntegratedSink ? 0.995 : 0.625) * S,
        backsplashH: 0.155 * S,
        smooth: roleProfile.smoothness || 2.5
    });

    const matSteel = makeMat('mat_cell_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle'
    });
    const matSteelDark = makeMat('mat_cell_steel_dark', 'primary_surface', {
        color: pal.steelDark, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'metal', weathering: 'subtle'
    });
    const matChrome = makeMat('mat_cell_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_cell_rubber', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matPipe = makeMat('mat_cell_pipe', 'metal_hardware', {
        color: pal.pipe, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matPaper = makeMat('mat_cell_paper', 'cloth_accent', {
        color: pal.paper, roughness: 0.88, metalness: 0.0
    });
    const matSoap = makeMat('mat_cell_soap', 'secondary_trim', {
        color: pal.soap, roughness: 0.66, metalness: 0.02
    });
    const matWater = makeMat('mat_cell_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.78, depthWrite: false
    });
    const matLed = makeMat('mat_cell_led', 'emissive_core', {
        color: ledHex, roughness: 0.12, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHotRing = makeMat('mat_cell_hot', 'secondary_trim', { color: '#C93B4B', roughness: 0.42, metalness: 0.08 });
    const matColdRing = makeMat('mat_cell_cold', 'secondary_trim', { color: '#2F6FD6', roughness: 0.42, metalness: 0.08 });

    const matIdDecal = makeCanvasDecal('mat_cell_id_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B323C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#DCE6F0';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('UNIT-04B', w * 0.5, h * 0.46, w - 44);
        ctx.fillStyle = '#9BA8B6';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('SS-304 SECURITY', w * 0.5, h * 0.78, w - 44);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
        const g = rHex(applied.accentColor, p.led);
        if (matByName.mat_cell_steel) matByName.mat_cell_steel.color.set(p.steel);
        if (matByName.mat_cell_steel_dark) matByName.mat_cell_steel_dark.color.set(p.steelDark);
        if (matByName.mat_cell_chrome) matByName.mat_cell_chrome.color.set(p.chrome);
        if (matByName.mat_cell_rubber) matByName.mat_cell_rubber.color.set(p.trim);
        if (matByName.mat_cell_pipe) matByName.mat_cell_pipe.color.set(p.pipe);
        if (matByName.mat_cell_paper) matByName.mat_cell_paper.color.set(p.paper);
        if (matByName.mat_cell_soap) matByName.mat_cell_soap.color.set(p.soap);
        if (matByName.mat_cell_water) matByName.mat_cell_water.color.set(p.water);
        if (matByName.mat_cell_led) {
            matByName.mat_cell_led.color.set(g);
            setDayEmissive(matByName.mat_cell_led, g, 0.22);
            setNightEmissive(matByName.mat_cell_led, g, 1.55);
        }
    });

    // 1. Floor Mounting Plinth & Tamper-Proof Anchor Bolts
    const baseGasket = markNamedPart(makeMesh(
        'chase_base_gasket',
        makeRoundedBox(L.baseW + 0.024 * S, L.gasketH, L.baseD + 0.024 * S, 0.008 * S, 2, L.smooth),
        matTrim
    ));
    baseGasket.position.set(0, L.gasketH * 0.5, L.chaseZ);
    animGroup.add(baseGasket);

    const rBolt = 0.011 * S;
    const boltGeo = makeLatheProfile([[0, 0], [rBolt, 0], [rBolt, 0.008 * S], [rBolt * 0.65, 0.015 * S], [0, 0.016 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`base_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.gasketH - 0.002 * S, L.chaseZ + sz * (L.baseD * 0.5 - 0.018 * S));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Main Stainless Chase Cabinet with True Recessed Rear Plumbing Cavity (-Z)
    const bodyH = L.chaseH - L.gasketH;
    const chaseBody = markNamedPart(makeMesh(
        'chase_cabinet_body',
        makeRecessedPanel(L.baseW, bodyH, L.baseD, 0.046 * S, 0.16 * S, 0.014 * S, { upAxis: '-z' }),
        matSteel
    ));
    chaseBody.position.set(0, L.gasketH + bodyH * 0.5, L.chaseZ);
    animGroup.add(chaseBody);

    // Internal Plumbing Assembly inside the Recessed Rear Chase
    const pipeZ = L.chaseZ - 0.06 * S;
    makeStrutBetween('chase_pipe_supply_v', [-0.08 * S, L.gasketH + 0.03 * S, pipeZ], [-0.08 * S, L.chaseH - 0.06 * S, pipeZ], 0.016 * S, matPipe, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('chase_pipe_branch_h', [-0.08 * S, L.hatchY + 0.04 * S, pipeZ], [0.09 * S, L.hatchY + 0.04 * S, pipeZ], 0.014 * S, matPipe, { parent: animGroup, embed: 0.012 * S });

    const rWaste = 0.048 * S;
    const wasteGeo = makeLatheProfile([[0, 0], [rWaste, 0], [rWaste, 0.10 * S], [rWaste * 1.16, 0.10 * S], [rWaste * 1.16, 0.125 * S], [0, 0.125 * S]], 12);
    const wastePipe = makeMesh('chase_waste_stub', wasteGeo, matSteelDark);
    wastePipe.rotation.x = Math.PI * 0.5;
    wastePipe.position.set(0, 0.18 * S, L.chaseZ - 0.01 * S);
    animGroup.add(wastePipe);
    wasteGeo.dispose();

    const valveWheel = makeMesh('chase_shutoff_valve', new THREE.TorusGeometry(0.032 * S, 0.007 * S, 6, 12), matHotRing);
    valveWheel.position.set(0.09 * S, L.hatchY + 0.04 * S, pipeZ - 0.032 * S);
    const valveStem = makeMesh('chase_valve_stem', makeRoundedBox(0.018 * S, 0.018 * S, 0.036 * S, 0.004 * S, 1, 2.5), matChrome);
    valveStem.position.set(0.09 * S, L.hatchY + 0.04 * S, pipeZ - 0.014 * S);
    animGroup.add(valveWheel, valveStem);

    // 3. Outward-Swinging Rear Plumbing Service Hatch (door_l_pivot at -X edge, +Y opens outward toward -Z)
    const hatchZ = L.chaseZ - L.baseD * 0.5 - 0.008 * S;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.hatchW * 0.5, L.hatchY, hatchZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, openAmount * 1.45, 0] });

    const hatchPanel = markNamedPart(makeMesh(
        'rear_service_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, L.hatchH, 0.018 * S, 0.006 * S, 2, L.smooth)),
        matSteelDark
    ));
    hatchPanel.position.set(L.hatchW * 0.5, 0, 0);
    doorOff.add(hatchPanel);

    const louverGeo = makeRoundedBox(L.hatchW * 0.62, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`rear_hatch_louver_${i + 1}`, louverGeo, matSteel);
        louver.position.set(L.hatchW * 0.5, L.hatchH * 0.24 - i * 0.042 * S, -0.010 * S);
        louver.rotation.x = 0.26;
        doorOff.add(louver);
    }
    louverGeo.dispose();

    const rCamLock = 0.016 * S;
    const camLockGeo = makeLatheProfile([[0, 0], [rCamLock, 0], [rCamLock, 0.010 * S], [rCamLock * 0.65, 0.014 * S], [0, 0.014 * S]], 10);
    const camLock = makeMesh('rear_hatch_lock', camLockGeo, matChrome);
    camLock.rotation.x = -Math.PI * 0.5;
    camLock.position.set(L.hatchW - 0.042 * S, 0, -0.008 * S);
    doorOff.add(camLock);
    camLockGeo.dispose();

    const hingeGeo = makeRoundedBox(0.018 * S, 0.044 * S, 0.024 * S, 0.005 * S, 1, 2.5);
    for (const [hi, hy] of [[1, L.hatchH * 0.30], [2, -L.hatchH * 0.30]]) {
        const knuckle = makeMesh(`rear_hatch_hinge_${hi}`, hingeGeo, matChrome);
        knuckle.position.set(0.006 * S, hy, -0.004 * S);
        doorOff.add(knuckle);
    }
    hingeGeo.dispose();

    // 4. Sculpted Stainless Toilet Bowl, Pedestal Foot & Contoured Seat Rim (+Z)
    const pedGasketGeo = makeLatheProfile([[0, 0], [L.rPedestal + 0.016 * S, 0], [L.rPedestal + 0.014 * S, 0.020 * S], [0, 0.020 * S]], 18, [1.0, 1.0, 1.24]);
    const pedGasket = makeMesh('toilet_pedestal_gasket', pedGasketGeo, matTrim);
    pedGasket.position.set(0, 0, L.bowlZ - 0.01 * S);
    animGroup.add(pedGasket);
    pedGasketGeo.dispose();

    const bowlOuterGeo = makeLatheProfile([
        [0, 0.018 * S],
        [L.rPedestal, 0.018 * S],
        [L.rPedestal * 0.94, 0.14 * S],
        [L.rPedestal * 1.08, 0.24 * S],
        [L.rBowl * 0.96, 0.34 * S],
        [L.rBowl, 0.405 * S],
        [L.rBowl * 0.95, 0.416 * S],
        [L.rBowl * 0.78, 0.416 * S],
        [L.rBowl * 0.72, 0.375 * S],
        [L.rBowl * 0.46, 0.24 * S],
        [L.rBowl * 0.26, 0.17 * S],
        [0, 0.165 * S]
    ], 22, [1.0, 1.0, 1.26]);
    const bowlOuter = markNamedPart(makeMesh('toilet_bowl_body', bowlOuterGeo, matSteel));
    bowlOuter.position.set(0, 0, L.bowlZ);
    animGroup.add(bowlOuter);
    bowlOuterGeo.dispose();

    const waterGeo = makeLatheProfile([[0, 0], [L.rBowl * 0.48, 0], [L.rBowl * 0.47, 0.008 * S], [0, 0.008 * S]], 16, [1.0, 1.0, 1.22]);
    const bowlWater = markNamedPart(makeMesh('toilet_bowl_water', waterGeo, matWater, false));
    bowlWater.position.set(0, 0.245 * S, L.bowlZ);
    animGroup.add(bowlWater);
    waterGeo.dispose();

    // Rear Shroud Transition Fairing bridging Toilet Bowl into Chase Cabinet
    const shroudFairing = markNamedPart(makeMesh(
        'toilet_rear_shroud',
        makeRoundedBox(L.rBowl * 1.72, 0.39 * S, 0.24 * S, 0.028 * S, 2, L.smooth),
        matSteel
    ));
    shroudFairing.position.set(0, 0.215 * S, 0.04 * S);
    animGroup.add(shroudFairing);

    // Ergonomic Contoured Seat Ring around Bowl Rim (y = L.seatY)
    const seatPts = [];
    const seatSegs = 24;
    for (let i = 0; i < seatSegs; i++) {
        const a = (i / seatSegs) * Math.PI * 2;
        seatPts.push([Math.cos(a) * L.rBowl * 0.88, 0, Math.sin(a) * L.rBowl * 1.11]);
    }
    const seatGeo = makeTaperedTube(seatPts, 0.028 * S, 28, 10, {
        closed: true, profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0]
    });
    const seatRing = markNamedPart(makeMesh('toilet_seat_rim', seatGeo, matTrim));
    seatRing.position.set(0, L.seatY - 0.004 * S, L.bowlZ);
    animGroup.add(seatRing);
    seatGeo.dispose();

    // 5. Upper Deck — Integrated Washbasin Tower OR Compact Flush Deck
    if (hasIntegratedSink) {
        const sinkDeck = markNamedPart(makeMesh(
            'sink_washbasin_deck',
            makeRecessedPanel(L.baseW + 0.024 * S, L.sinkDeckH, L.sinkDeckD, 0.052 * S, 0.098 * S, 0.015 * S, { upAxis: '+y' }),
            matSteel
        ));
        sinkDeck.position.set(0, L.chaseH + L.sinkDeckH * 0.5 - 0.012 * S, L.chaseZ + 0.025 * S);
        animGroup.add(sinkDeck);

        const rDrain = 0.026 * S;
        const drainGeo = makeLatheProfile([[0, 0], [rDrain, 0], [rDrain, 0.006 * S], [rDrain * 0.72, 0.006 * S], [0, 0.004 * S]], 12);
        const drainMesh = makeMesh('sink_drain_strainer', drainGeo, matChrome);
        drainMesh.position.set(0, L.chaseH + 0.024 * S, L.chaseZ + 0.04 * S);
        animGroup.add(drainMesh);
        drainGeo.dispose();

        const backsplash = markNamedPart(makeMesh(
            'sink_control_backsplash',
            bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.016 * S, L.backsplashH, 0.095 * S, 0.014 * S, 2, L.smooth)),
            matSteelDark
        ));
        backsplash.position.set(0, L.sinkTopY + L.backsplashH * 0.5 - 0.02 * S, L.chaseZ - L.baseD * 0.5 + 0.048 * S);
        animGroup.add(backsplash);

        // Anti-Ligature Bubbler Spout
        const spoutZ = L.chaseZ - L.baseD * 0.5 + 0.092 * S;
        const spoutY = L.sinkTopY + 0.055 * S;
        const spoutFlangeGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.022 * S, 0.014 * S], [0, 0.014 * S]], 10);
        const spoutFlange = makeMesh('sink_spout_flange', spoutFlangeGeo, matChrome);
        spoutFlange.rotation.x = Math.PI * 0.5;
        spoutFlange.position.set(0, spoutY, spoutZ - 0.005 * S);
        const spoutTube = markNamedPart(makeMesh(
            'sink_bubbler_spout',
            makeTaperedTube([[0, spoutY, spoutZ], [0, spoutY + 0.018 * S, spoutZ + 0.042 * S], [0, spoutY - 0.010 * S, spoutZ + 0.072 * S]], [0.014 * S, 0.012 * S, 0.010 * S], 12, 8),
            matChrome
        ));
        animGroup.add(spoutFlange, spoutTube);
        spoutFlangeGeo.dispose();

        // Twin Hot/Cold Pneumatic Push Buttons & Main Flush Button
        const rBtn = 0.019 * S;
        const btnGeo = makeLatheProfile([[0, 0], [rBtn * 1.25, 0], [rBtn * 1.25, 0.008 * S], [rBtn, 0.010 * S], [rBtn, 0.020 * S], [rBtn * 0.82, 0.023 * S], [0, 0.023 * S]], 12);
        const ringGeo = new THREE.TorusGeometry(rBtn * 1.12, 0.0035 * S, 6, 12);
        for (const [bx, bTag, bMat] of [[-0.12 * S, 'hot', matHotRing], [0.12 * S, 'cold', matColdRing]]) {
            const btn = makeMesh(`sink_valve_btn_${bTag}`, btnGeo, matChrome);
            btn.rotation.x = Math.PI * 0.5;
            btn.position.set(bx, spoutY, spoutZ - 0.002 * S);
            const ring = makeMesh(`sink_valve_ring_${bTag}`, ringGeo, bMat);
            ring.position.set(bx, spoutY, spoutZ + 0.008 * S);
            animGroup.add(btn, ring);
        }
        const flushBtn = markNamedPart(makeMesh('toilet_flush_button', btnGeo, matChrome));
        flushBtn.rotation.x = Math.PI * 0.5;
        flushBtn.scale.set(1.25, 1.0, 1.25);
        flushBtn.position.set(0.16 * S, L.chaseH - 0.14 * S, L.chaseZ + L.baseD * 0.5 - 0.002 * S);
        animGroup.add(flushBtn);
        btnGeo.dispose(); ringGeo.dispose();

        // Top Ledge Soap Bar Accent (Micro-Tilt)
        const soap = makeMesh('sink_soap_bar', makeRoundedBox(0.088 * S, 0.026 * S, 0.056 * S, 0.010 * S, 2, 2.2), matSoap);
        soap.position.set(-L.baseW * 0.28, L.sinkTopY + L.backsplashH - 0.008 * S, L.chaseZ - L.baseD * 0.5 + 0.048 * S);
        soap.rotation.y = (rand() - 0.5) * 0.14;
        animGroup.add(soap);

        // Localized Sensor Status LED
        const ledHousing = makeMesh('sensor_led_bezel', makeRoundedBox(0.056 * S, 0.024 * S, 0.016 * S, 0.005 * S, 1, 2.5), matTrim);
        ledHousing.position.set(-0.16 * S, L.chaseH - 0.14 * S, L.chaseZ + L.baseD * 0.5 + 0.005 * S);
        const ledLens = markNamedPart(makeMesh('sensor_led_lens', makeRoundedBox(0.036 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.4), matLed, false));
        ledLens.position.set(-0.16 * S, L.chaseH - 0.14 * S, L.chaseZ + L.baseD * 0.5 + 0.012 * S);
        animGroup.add(ledHousing, ledLens);
    } else {
        const topCap = markNamedPart(makeMesh(
            'compact_chase_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.018 * S, 0.042 * S, L.baseD + 0.018 * S, 0.014 * S, 2, L.smooth)),
            matSteelDark
        ));
        topCap.position.set(0, L.chaseH + 0.016 * S, L.chaseZ);
        animGroup.add(topCap);

        const rFlush = 0.028 * S;
        const flushGeo = makeLatheProfile([[0, 0], [rFlush * 1.25, 0], [rFlush * 1.25, 0.010 * S], [rFlush, 0.012 * S], [rFlush, 0.022 * S], [0, 0.024 * S]], 12);
        const flushBtn = markNamedPart(makeMesh('toilet_flush_button', flushGeo, matChrome));
        flushBtn.position.set(0, L.chaseH + 0.035 * S, L.chaseZ + 0.04 * S);
        animGroup.add(flushBtn);
        flushGeo.dispose();

        const ledHousing = makeMesh('sensor_led_bezel', makeRoundedBox(0.052 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.5), matTrim);
        ledHousing.position.set(-0.14 * S, L.chaseH - 0.09 * S, L.chaseZ + L.baseD * 0.5 + 0.005 * S);
        const ledLens = markNamedPart(makeMesh('sensor_led_lens', makeRoundedBox(0.034 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.4), matLed, false));
        ledLens.position.set(-0.14 * S, L.chaseH - 0.09 * S, L.chaseZ + L.baseD * 0.5 + 0.012 * S);
        animGroup.add(ledHousing, ledLens);
    }

    // 6. Asymmetric Side Hardware: Recessed Toilet-Paper Alcove (-X) & Grab Bar (+X)
    const tpBox = markNamedPart(makeMesh(
        'tp_recess_housing',
        makeRecessedPanel(0.11 * S, 0.16 * S, 0.16 * S, 0.016 * S, 0.088 * S, 0.008 * S, { upAxis: '-x' }),
        matSteelDark
    ));
    tpBox.position.set(-L.baseW * 0.5 - 0.038 * S, 0.41 * S, L.chaseZ + 0.02 * S);
    animGroup.add(tpBox);

    const rRoll = 0.052 * S;
    const rollGeo = makeLatheProfile([[0, 0], [rRoll, 0], [rRoll, 0.105 * S], [0, 0.105 * S]], 14);
    const tpRoll = markNamedPart(makeMesh('tp_paper_roll', rollGeo, matPaper));
    tpRoll.rotation.x = Math.PI * 0.5;
    tpRoll.position.set(-L.baseW * 0.5 - 0.042 * S, 0.41 * S, L.chaseZ - 0.032 * S);
    const tpSpindle = makeMesh('tp_spindle_rod', makeRoundedBox(0.014 * S, 0.014 * S, 0.135 * S, 0.004 * S, 1, 2.5), matChrome);
    tpSpindle.position.set(-L.baseW * 0.5 - 0.042 * S, 0.41 * S, L.chaseZ + 0.02 * S);
    animGroup.add(tpRoll, tpSpindle);
    rollGeo.dispose();

    const barX = L.baseW * 0.5 + 0.046 * S;
    const barY = 0.48 * S;
    makeStrutBetween('grab_bar_rail', [barX, barY, L.chaseZ - 0.10 * S], [barX, barY, L.chaseZ + 0.11 * S], 0.015 * S, matChrome, { parent: animGroup, embed: 0.006 * S });
    makeStrutBetween('grab_bar_standoff_b', [L.baseW * 0.5 - 0.012 * S, barY, L.chaseZ - 0.10 * S], [barX, barY, L.chaseZ - 0.10 * S], 0.013 * S, matChrome, { parent: animGroup });
    makeStrutBetween('grab_bar_standoff_f', [L.baseW * 0.5 - 0.012 * S, barY, L.chaseZ + 0.11 * S], [barX, barY, L.chaseZ + 0.11 * S], 0.013 * S, matChrome, { parent: animGroup });

    // 7. Front Institutional ID Plate & Decal (Unobstructed Front Fascia)
    const plaqueFrame = markNamedPart(makeMesh(
        'cell_id_plaque',
        makeRoundedBox(0.15 * S, 0.072 * S, 0.010 * S, 0.003 * S, 1, 2.6),
        matSteelDark
    ));
    const plaqueOffsetY = hasIntegratedSink ? (bodyH * 0.24) : (bodyH * 0.28);
    mountOnBounds(plaqueFrame, chaseBody, '+z', 0.002 * S, [0, plaqueOffsetY, 0], animGroup);
    mountSurfaceDecal('cell_id_decal', plaqueFrame, matIdDecal, [0.138 * S, 0.062 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 8. Standard Sockets & Analytical Collider
    addSocket('seat_point', animGroup, [0, L.seatY, L.bowlZ], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('tabletop_center', animGroup, [0, hasIntegratedSink ? L.sinkTopY + L.backsplashH - 0.02 * S : L.chaseH + 0.036 * S, L.chaseZ - 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.hatchY - 0.06 * S, L.chaseZ - 0.09 * S], [0, Math.PI, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_cell_toilet_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}