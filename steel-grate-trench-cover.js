// Asset: steel_grate_trench_cover | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Modular 2.0m industrial floor trench with hinged heavy steel bearing-bar grate and utility conduit channel.
// Rig: hinge_mechanism (lid_pivot at rear rim, -X upward sweep) | Align: locked (top-center y = 0).

export const meta = {
    id: 'steel_grate_trench_cover',
    name: 'Steel Grate Trench Cover',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_hatch', 'industrial_drainage', 'tiling_floor'],
    sceneTags: ['industrial', 'warehouse', 'trench', 'grate', 'steel', 'modular', 'floor', 'drainage'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_industrial', options: ['galvanized_industrial', 'hazard_foundry', 'weathered_dockyard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trenchWidth: { type: 'number', group: 'proportion', default: 0.96, min: 0.76, max: 1.16, step: 0.1 },
        barCount: { type: 'number', group: 'structure', default: 9, min: 6, max: 12, step: 1 },
        hasUtilityPipes: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Galvanized Trench',
            values: { colorway: 'galvanized_industrial', accentColor: '', trenchWidth: 0.96, barCount: 9, hasUtilityPipes: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Narrow Bare Drain',
            values: { colorway: 'galvanized_industrial', accentColor: '', trenchWidth: 0.76, barCount: 6, hasUtilityPipes: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Wide Open Foundry',
            values: { colorway: 'hazard_foundry', accentColor: '', trenchWidth: 1.16, barCount: 12, hasUtilityPipes: true, openAmount: 0.7, nightMode: false }
        },
        night_or_state: {
            label: 'Night Inspection Bay',
            values: { colorway: 'hazard_foundry', accentColor: '#FF9E2C', trenchWidth: 1.06, barCount: 10, hasUtilityPipes: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Dockyard Conduit',
            values: { colorway: 'weathered_dockyard', accentColor: '#00E5FF', trenchWidth: 0.86, barCount: 8, hasUtilityPipes: true, openAmount: 0.5, nightMode: false }
        }
    },
    relatedAssets: ['industrial_pallet_rack', 'heavy_warehouse_bollard', 'steel_catwalk_platform', 'floor_junction_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_industrial', 'hazard_foundry', 'weathered_dockyard'], 'galvanized_industrial');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trenchWidth = clamp(options.trenchWidth, 0.76, 1.16, 0.96);
    const barCount = clampInt(options.barCount, 6, 12, 9);
    const hasUtilityPipes = options.hasUtilityPipes !== undefined ? Boolean(options.hasUtilityPipes) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, trenchWidth, barCount, hasUtilityPipes, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        galvanized_industrial: {
            concrete: '#767E88',
            steel: '#A8B4C0',
            iron: '#3E4550',
            brass: '#D4A24C',
            pipe: '#C25A38',
            led: '#FF9E2C',
            stripeBg: '#E6B422',
            stripeInk: '#252930'
        },
        hazard_foundry: {
            concrete: '#5E636B',
            steel: '#8A949E',
            iron: '#30353D',
            brass: '#D99B38',
            pipe: '#B84A27',
            led: '#FF9E2C',
            stripeBg: '#F0B81D',
            stripeInk: '#1F2329'
        },
        weathered_dockyard: {
            concrete: '#69747A',
            steel: '#8E9FA8',
            iron: '#364149',
            brass: '#C49A52',
            pipe: '#396F8A',
            led: '#00E5FF',
            stripeBg: '#D8A838',
            stripeInk: '#222A30'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_industrial;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        tileW: 2.0,
        tileD: trenchWidth,
        trenchDepth: 0.28,
        floorThick: 0.052,
        curbD: 0.145,
        curbCapH: 0.016,
        channelD: trenchWidth - 0.29,
        grateW: 1.92,
        grateD: trenchWidth - 0.312,
        grateH: 0.044,
        frameThick: 0.042,
        seatLedgeH: 0.026,
        seatLedgeD: 0.036,
        barCount,
        hasUtilityPipes: hasUtilityPipes ? 1 : 0,
        rPipe: 0.036,
        rRod: 0.0085,
        rBolt: 0.014,
        rPin: 0.011
    });

    const smooth = roleProfile.smoothness || 2.35;

    const matConcrete = makeMat('mat_trench_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        aoYRange: [-L.trenchDepth, 0]
    });
    const matSteel = makeMat('mat_grate_steel', 'primary_surface', {
        color: pal.steel,
        roughness: 0.30,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_frame_iron', 'secondary_trim', {
        color: pal.iron,
        roughness: 0.42,
        metalness: 0.52,
        hdrMetalness: 0.82,
        microKind: 'metal',
        aoYRange: [-L.trenchDepth, 0]
    });
    const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matPipe = makeMat('mat_pipe_conduit', 'secondary_trim', {
        color: pal.pipe,
        roughness: 0.54,
        metalness: 0.26,
        hdrMetalness: 0.55,
        microKind: 'panel_lines'
    });
    const matLed = makeMat('mat_safety_led', 'emissive_core', {
        color: ledHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: ledHex,
        emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_decal_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripeInk;
        const stripeW = 34;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, h);
            ctx.lineTo(sx + stripeW, h);
            ctx.lineTo(sx + stripeW + h * 0.75, 0);
            ctx.lineTo(sx + h * 0.75, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = pal.stripeInk;
        ctx.fillRect(w * 0.28, h * 0.14, w * 0.44, h * 0.72);
        ctx.strokeStyle = pal.stripeBg;
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.29, h * 0.18, w * 0.42, h * 0.64);
        ctx.fillStyle = pal.stripeBg;
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TRENCH 12T', w * 0.5, h * 0.52, w * 0.38);
    }, { width: 512, height: 96, roughness: 0.62, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_industrial;
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_trench_concrete) matByName.mat_trench_concrete.color.set(p.concrete);
        if (matByName.mat_grate_steel) matByName.mat_grate_steel.color.set(p.steel);
        if (matByName.mat_frame_iron) matByName.mat_frame_iron.color.set(p.iron);
        if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
        if (matByName.mat_pipe_conduit) matByName.mat_pipe_conduit.color.set(p.pipe);
        if (matByName.mat_safety_led) {
            matByName.mat_safety_led.color.set(lHex);
            setDayEmissive(matByName.mat_safety_led, lHex, 0.22);
            setNightEmissive(matByName.mat_safety_led, lHex, 1.65);
        }
    });

    const baseColliderTargets = [];

    // 1. Concrete trench invert slab (full 2.000m width, flat X mating faces)
    const invertY = -L.trenchDepth + L.floorThick * 0.5;
    const invertGeo = makeRoundedBox(L.tileW, L.floorThick, L.tileD, 0.006, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const invertMesh = markNamedPart(makeMesh('trench_invert_slab', invertGeo, matConcrete));
    invertMesh.position.set(0, invertY, 0);
    animGroup.add(invertMesh);
    baseColliderTargets.push(invertMesh);
    invertGeo.dispose();

    // 2. Front & Rear concrete shoulder curbs + steel angle-iron coping caps + recessed seat ledges
    const curbWallH = L.trenchDepth - L.floorThick - L.curbCapH;
    const curbWallY = -L.trenchDepth + L.floorThick + curbWallH * 0.5;
    const curbZMag = L.tileD * 0.5 - L.curbD * 0.5;
    const curbWallGeo = makeRoundedBox(L.tileW, curbWallH, L.curbD, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const curbCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW, L.curbCapH, L.curbD + 0.008, 0.005, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }));
    const seatLedgeGeo = makeRoundedBox(L.tileW - 0.008, L.seatLedgeH, L.seatLedgeD, 0.004, 1, 2.4);
    const boltHeadGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014, 6);
    const ledHouseGeo = makeRoundedBox(0.54, 0.018, 0.020, 0.004, 1, 2.4);
    const ledLensGeo = makeRoundedBox(0.48, 0.010, 0.012, 0.003, 1, 2.2);

    const boltXs = [-0.82, -0.36, 0.36, 0.82];
    let boltIdx = 1;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'rear';
        const curbWall = markNamedPart(makeMesh(`trench_curb_${tag}`, curbWallGeo, matConcrete));
        curbWall.position.set(0, curbWallY, sgn * curbZMag);
        animGroup.add(curbWall);
        baseColliderTargets.push(curbWall);

        const curbCap = markNamedPart(makeMesh(`curb_angle_cap_${tag}`, curbCapGeo, matIron));
        curbCap.position.set(0, -L.curbCapH * 0.5, sgn * (curbZMag - 0.004));
        animGroup.add(curbCap);
        baseColliderTargets.push(curbCap);

        mountSurfaceDecal(`decal_hazard_${tag}`, curbCap, matHazardDecal, [0.92, L.curbD * 0.64], {
            face: '+y',
            surfaceOffset: 0.0045,
            offsetUV: [0, 0]
        });

        const seatLedge = makeMesh(`grate_seat_ledge_${tag}`, seatLedgeGeo, matIron);
        seatLedge.position.set(0, -L.grateH - L.seatLedgeH * 0.5, sgn * (L.channelD * 0.5 - L.seatLedgeD * 0.5));
        animGroup.add(seatLedge);

        for (const bx of boltXs) {
            const bolt = makeMesh(`curb_anchor_bolt_${boltIdx++}`, boltHeadGeo, matBrass);
            bolt.position.set(bx, 0.003, sgn * curbZMag);
            animGroup.add(bolt);
        }

        const ledHouse = makeMesh(`curb_led_housing_${tag}`, ledHouseGeo, matIron);
        ledHouse.position.set(0, -0.028, sgn * (L.channelD * 0.5 - 0.004));
        animGroup.add(ledHouse);

        const ledStrip = makeMesh(`curb_led_strip_${tag}`, ledLensGeo, matLed, false);
        ledStrip.position.set(0, -0.028, sgn * (L.channelD * 0.5 - 0.011));
        animGroup.add(ledStrip);
    }
    curbWallGeo.dispose();
    curbCapGeo.dispose();
    seatLedgeGeo.dispose();
    boltHeadGeo.dispose();
    ledHouseGeo.dispose();
    ledLensGeo.dispose();

    // 3. Trench interior concrete saddles, sump drain & optional utility conduit pipes
    const floorTopY = -L.trenchDepth + L.floorThick;
    const saddleH = 0.044;
    const saddleGeo = makeRoundedBox(0.09, saddleH, L.channelD - 0.024, 0.008, 1, 2.4);
    for (const [si, sx] of [[-0.62, 'l'], [0.62, 'r']].map((v, i) => [i, v])) {
        const saddle = makeMesh(`trench_saddle_${sx[1]}`, saddleGeo, matConcrete);
        saddle.position.set(sx[0], floorTopY + saddleH * 0.5 - 0.006, 0);
        animGroup.add(saddle);
    }
    saddleGeo.dispose();

    const sumpGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.016, 0.22, 0.006, 1, 2.5));
    const sumpMesh = markNamedPart(makeMesh('trench_sump_drain', sumpGeo, matIron));
    sumpMesh.position.set(0, floorTopY + 0.004, 0);
    animGroup.add(sumpMesh);
    sumpGeo.dispose();

    if (hasUtilityPipes) {
        const pipeY = floorTopY + saddleH + L.rPipe - 0.010;
        const pipeZOff = Math.min(L.channelD * 0.24, 0.14);
        const clampGeo = new THREE.CylinderGeometry(L.rPipe + 0.010, L.rPipe + 0.010, 0.038, 12);
        clampGeo.rotateZ(Math.PI * 0.5);
        const flangeGeo = new THREE.CylinderGeometry(L.rPipe + 0.018, L.rPipe + 0.018, 0.024, 10);
        flangeGeo.rotateZ(Math.PI * 0.5);

        let clampIdx = 1;
        for (let pi = 0; pi < 2; pi++) {
            const pSgn = pi === 0 ? -1 : 1;
            const pz = pSgn * pipeZOff;
            const pipeGeo = makeTaperedTube([[-1.0, pipeY, pz], [1.0, pipeY, pz]], L.rPipe, 8, 12, { capEnds: true });
            const pipeMesh = markNamedPart(makeMesh(`trench_pipe_${pi + 1}`, pipeGeo, matPipe));
            animGroup.add(pipeMesh);
            pipeGeo.dispose();

            for (const cx of [-0.62, 0.62]) {
                const clampMesh = makeMesh(`pipe_clamp_${clampIdx++}`, clampGeo, matBrass);
                clampMesh.position.set(cx, pipeY, pz);
                animGroup.add(clampMesh);
            }
            const flange = makeMesh(`pipe_flange_${pi + 1}`, flangeGeo, matIron);
            flange.position.set(pSgn * 0.18, pipeY, pz);
            animGroup.add(flange);
        }
        clampGeo.dispose();
        flangeGeo.dispose();
    }

    // 4. Rear fixed hinge lugs on trench curb
    const hingeZ = -L.channelD * 0.5 + 0.008;
    const hingeXs = [-0.64, 0.64];
    const lugGeo = makeRoundedBox(0.072, 0.032, 0.036, 0.005, 1, 2.4);
    for (const [hi, hx] of hingeXs.entries()) {
        const tag = hi === 0 ? 'r' : 'l';
        const lug = makeMesh(`curb_hinge_lug_${tag}`, lugGeo, matIron);
        lug.position.set(hx, -0.014, hingeZ - 0.016);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 5. Hinged Steel Grate Cover (Zeroed lid_pivot -> lid_open_offset)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, -0.008, hingeZ], {
        role: 'lid_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));
    const lidOpenOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

    const grateCenterY = -L.grateH * 0.5 + 0.008;
    const grateCenterZ = L.grateD * 0.5;
    const innerSpanD = L.grateD - L.frameThick * 2;
    const innerSpanW = L.grateW - L.frameThick * 2;

    const railXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateW, L.grateH, L.frameThick, 0.006, 2, 2.3));
    const rearRail = markNamedPart(makeMesh('grate_frame_rear', railXGeo, matSteel));
    rearRail.position.set(0, grateCenterY, L.frameThick * 0.5);
    const frontRail = markNamedPart(makeMesh('grate_frame_front', railXGeo, matSteel));
    frontRail.position.set(0, grateCenterY, L.grateD - L.frameThick * 0.5);
    lidOpenOffset.add(rearRail, frontRail);
    railXGeo.dispose();

    const railZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, L.grateH, innerSpanD, 0.006, 2, 2.3));
    const leftRail = markNamedPart(makeMesh('grate_frame_l', railZGeo, matSteel));
    leftRail.position.set(L.grateW * 0.5 - L.frameThick * 0.5, grateCenterY, grateCenterZ);
    const rightRail = markNamedPart(makeMesh('grate_frame_r', railZGeo, matSteel));
    rightRail.position.set(-L.grateW * 0.5 + L.frameThick * 0.5, grateCenterY, grateCenterZ);
    lidOpenOffset.add(leftRail, rightRail);
    railZGeo.dispose();

    // Transverse bearing bars (structure knob barCount adds/removes meshes)
    const barThickX = 0.022;
    const barH = L.grateH - 0.004;
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barThickX, barH, innerSpanD + 0.012, 0.004, 1, 2.4));
    const barStep = innerSpanW / (L.barCount + 1);
    for (let bi = 1; bi <= L.barCount; bi++) {
        const bx = -innerSpanW * 0.5 + barStep * bi;
        const bar = makeMesh(`grate_bearing_bar_${bi}`, barGeo, matSteel);
        bar.position.set(bx, grateCenterY, grateCenterZ);
        lidOpenOffset.add(bar);
    }
    barGeo.dispose();

    // Longitudinal twisted cross-rods (offset 0.008m below top plane to eliminate coplanar Z-fighting)
    const rodGeo = new THREE.CylinderGeometry(L.rRod, L.rRod, innerSpanW + 0.016, 8);
    rodGeo.rotateZ(Math.PI * 0.5);
    const rodFracs = [0.24, 0.50, 0.76];
    for (let ri = 0; ri < rodFracs.length; ri++) {
        const rz = L.frameThick + innerSpanD * rodFracs[ri];
        const rod = makeMesh(`grate_crossrod_${ri + 1}`, rodGeo, matIron);
        rod.position.set(0, grateCenterY + 0.004, rz);
        lidOpenOffset.add(rod);
    }
    rodGeo.dispose();

    // Underside welded reinforcement ribs (visible when grate is hinged open)
    const underRibGeo = makeRoundedBox(innerSpanW - 0.04, 0.014, 0.022, 0.003, 1, 2.4);
    for (const [ui, uFrac] of [[1, 0.34], [2, 0.66]]) {
        const uRib = makeMesh(`grate_under_rib_${ui}`, underRibGeo, matIron);
        uRib.position.set(0, grateCenterY - L.grateH * 0.5 + 0.008, L.frameThick + innerSpanD * uFrac);
        lidOpenOffset.add(uRib);
    }
    underRibGeo.dispose();

    // Moving hinge knuckles + brass pins
    const knuckleGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.052, 10);
    knuckleGeo.rotateZ(Math.PI * 0.5);
    const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.092, 8);
    pinGeo.rotateZ(Math.PI * 0.5);
    for (const [hi, hx] of hingeXs.entries()) {
        const tag = hi === 0 ? 'r' : 'l';
        const knuckle = makeMesh(`hinge_knuckle_${tag}`, knuckleGeo, matSteel);
        knuckle.position.set(hx, 0, 0);
        const pin = makeMesh(`hinge_pin_${tag}`, pinGeo, matBrass);
        pin.position.set(hx, 0, 0);
        lidOpenOffset.add(knuckle, pin);
    }
    knuckleGeo.dispose();
    pinGeo.dispose();

    // Front lift handle & twin quarter-turn cam-lock latches
    const handlePts = [
        [-0.085, 0.002, L.grateD - L.frameThick * 0.5],
        [-0.072, 0.022, L.grateD - L.frameThick * 0.5],
        [0.072, 0.022, L.grateD - L.frameThick * 0.5],
        [0.085, 0.002, L.grateD - L.frameThick * 0.5]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.009, 10, 8, { capEnds: true });
    const handleMesh = markNamedPart(makeMesh('grate_lift_handle', handleGeo, matBrass));
    lidOpenOffset.add(handleMesh);
    handleGeo.dispose();

    const latchGeo = new THREE.CylinderGeometry(0.020, 0.022, 0.014, 8);
    for (const [li, lx] of [[-0.70, 'r'], [0.70, 'l']]) {
        const latch = makeMesh(`grate_latch_${lx}`, latchGeo, matBrass);
        latch.position.set(li, 0.008, L.grateD - L.frameThick * 0.5);
        lidOpenOffset.add(latch);
    }
    latchGeo.dispose();

    // 6. Standard Modular 2m & Hinge Mechanism Sockets + Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port', 'prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port', 'prop_small'] });
    addSocket('interior_socket', animGroup, [0, floorTopY + 0.012, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', lidOpenOffset, [0, 0.008, grateCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseColliderTargets, { name: 'col_trench_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([rearRail, frontRail, leftRail, rightRail], { name: 'col_grate_lid', type: 'box', parentNode: lidOpenOffset, layer: 'mechanism' });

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