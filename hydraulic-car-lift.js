// Asset: hydraulic_car_lift | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Two-post industrial hydraulic automotive lift with prismatic carriage, articulated swing arms, and rotary pump fan.

export const meta = {
    id: 'hydraulic_car_lift',
    name: 'Hydraulic Car Lift',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'prismatic_lift', 'pipe_ports'],
    sceneTags: ['hydraulic', 'car_lift', 'garage', 'workshop', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'garage_red', options: ['garage_red', 'cobalt_shop', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        liftHeight: { type: 'number', group: 'proportion', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        bayWidth: { type: 'number', group: 'proportion', default: 2.9, min: 2.5, max: 3.3, step: 0.1 },
        hasOverheadGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Garage Red Clear-Floor', values: { colorway: 'garage_red', accentColor: '', liftHeight: 0.35, bayWidth: 2.9, hasOverheadGantry: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Baseplate Lowered', values: { colorway: 'cobalt_shop', accentColor: '', liftHeight: 0.0, bayWidth: 2.5, hasOverheadGantry: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Wide Max-Elevation', values: { colorway: 'hazard_amber', accentColor: '', liftHeight: 0.95, bayWidth: 3.3, hasOverheadGantry: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Active Lift', values: { colorway: 'garage_red', accentColor: '#00E5FF', liftHeight: 0.60, bayWidth: 2.9, hasOverheadGantry: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cobalt Floor-Bridge Rig', values: { colorway: 'cobalt_shop', accentColor: '#FF9E2C', liftHeight: 0.20, bayWidth: 3.0, hasOverheadGantry: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pneumatic_tire_changer', 'rolling_mechanic_tool_chest', 'industrial_air_compressor', 'hydraulic_engine_hoist'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['garage_red', 'cobalt_shop', 'hazard_amber'], 'garage_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const liftHeight = clamp(options.liftHeight, 0.0, 1.0, 0.35);
    const bayWidth = clamp(options.bayWidth, 2.5, 3.3, 2.9);
    const hasOverheadGantry = options.hasOverheadGantry !== undefined ? Boolean(options.hasOverheadGantry) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, liftHeight, bayWidth, hasOverheadGantry, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        garage_red: { primary: '#C93B4B', darkFrame: '#303640', trim: '#D4A24C', tank: '#DCE4EC', glow: '#FF9E2C' },
        cobalt_shop: { primary: '#2F6FD6', darkFrame: '#2C333E', trim: '#B8C4D0', tank: '#E5ECF2', glow: '#00E5FF' },
        hazard_amber: { primary: '#D99426', darkFrame: '#2A2F38', trim: '#B8C4D0', tank: '#DCE4EC', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.garage_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bayW: bayWidth * S,
        halfSpan: bayWidth * 0.5 * S,
        baseW: 0.72 * S,
        baseH: 0.08 * S,
        baseD: 0.86 * S,
        colW: 0.34 * S,
        colH: 2.96 * S,
        colD: 0.38 * S,
        carriageBaseY: 0.22 * S,
        liftStroke: 1.40 * S,
        rCyl: 0.056 * S,
        rRam: 0.034 * S,
        armOuterLen: 0.62 * S,
        armInnerLen: 0.44 * S,
        rPad: 0.082 * S,
        rFan: 0.135 * S,
        rGauge: 0.068 * S,
        rBeacon: 0.048 * S,
        pUnitX: -(bayWidth * 0.5 + 0.36) * S,
        pUnitY: 1.42 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matPrimary = makeMat('mat_lift_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.32, microKind: 'panel_lines'
    });
    const matDarkFrame = makeMat('mat_lift_frame', 'secondary_trim', {
        color: pal.darkFrame, roughness: 0.54, metalness: 0.44, hdrMetalness: 0.72, microKind: 'metal'
    });
    const matChrome = makeMat('mat_lift_chrome', 'metal_hardware', {
        color: '#C8D4E0', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_lift_rotor', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matTank = makeMat('mat_lift_tank', 'primary_surface', {
        color: pal.tank, roughness: 0.34, metalness: 0.06
    });
    const matRubber = makeMat('mat_lift_rubber', 'secondary_trim', {
        color: '#22262E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_lift_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.garage_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lift_primary) matByName.mat_lift_primary.color.set(p.primary);
        if (matByName.mat_lift_frame) matByName.mat_lift_frame.color.set(p.darkFrame);
        if (matByName.mat_lift_rotor) matByName.mat_lift_rotor.color.set(p.trim);
        if (matByName.mat_lift_tank) matByName.mat_lift_tank.color.set(p.tank);
        if (matByName.mat_lift_beacon) {
            matByName.mat_lift_beacon.color.set(g);
            setDayEmissive(matByName.mat_lift_beacon, g, 0.30);
            setNightEmissive(matByName.mat_lift_beacon, g, 1.55);
        }
    });

    const postGroups = { l: makeGroup('post_l_grp'), r: makeGroup('post_r_grp') };
    animGroup.add(postGroups.l, postGroups.r);

    const gussetPts = [[0, 0], [0.22 * S, 0], [0.02 * S, 0.34 * S], [0, 0.34 * S]];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.036 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.024 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]], 6);
    const cylBarrelGeo = makeLatheProfile([
        [0, 0], [L.rCyl * 1.18, 0], [L.rCyl * 1.18, 0.07 * S],
        [L.rCyl, 0.07 * S], [L.rCyl, 1.72 * S],
        [L.rCyl * 1.24, 1.72 * S], [L.rCyl * 1.24, 1.78 * S], [0, 1.78 * S]
    ], 14);
    const colTopY = L.baseH + L.colH - 0.01 * S;

    let colFrontL = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grp = postGroups[tag];
        const cx = sgn * L.halfSpan;

        const basePlate = markNamedPart(makeMesh(`lift_baseplate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.018 * S, 2, L.smooth)), matDarkFrame));
        basePlate.position.set(cx, L.baseH * 0.5, 0);
        grp.add(basePlate);

        for (const bx of [-0.27 * S, 0.27 * S]) {
            for (const bz of [-0.34 * S, 0, 0.34 * S]) {
                const bolt = makeMesh(`lift_anchor_bolt_${tag}_${bx > 0 ? 'o' : 'i'}_${Math.round(bz * 100)}`, boltGeo, matChrome);
                bolt.position.set(cx + bx, L.baseH - 0.004 * S, bz);
                grp.add(bolt);
            }
        }

        const colMain = markNamedPart(makeMesh(`lift_column_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colD, 0.028 * S, 2, L.smooth)), matPrimary));
        colMain.position.set(cx, L.baseH + L.colH * 0.5 - 0.01 * S, 0);
        grp.add(colMain);
        if (sgn > 0) colFrontL = colMain;

        const trackSlot = makeMesh(`lift_slide_track_${tag}`, makeRoundedBox(0.06 * S, L.colH - 0.22 * S, 0.22 * S, 0.010 * S, 1, 2.5), matDarkFrame);
        trackSlot.position.set(cx - sgn * (L.colW * 0.48), L.baseH + L.colH * 0.5, 0);
        grp.add(trackSlot);

        const rearRib = makeMesh(`lift_rear_stiffener_${tag}`, makeRoundedBox(0.16 * S, L.colH - 0.30 * S, 0.055 * S, 0.012 * S, 1, 2.5), matDarkFrame);
        rearRib.position.set(cx, L.baseH + L.colH * 0.5, -(L.colD * 0.5 + 0.018 * S));
        grp.add(rearRib);

        for (const sz of [-1, 1]) {
            const gusset = makeMesh(`lift_base_gusset_${tag}_${sz > 0 ? 'f' : 'b'}`, gussetGeo, matPrimary);
            gusset.position.set(cx + sgn * (L.colW * 0.46), L.baseH - 0.006 * S, sz * 0.14 * S);
            if (sgn < 0) gusset.rotation.y = Math.PI;
            grp.add(gusset);
        }

        const capCrown = makeMesh(`lift_col_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.07 * S, 0.09 * S, L.colD + 0.07 * S, 0.018 * S, 2, L.smooth)), matDarkFrame);
        capCrown.position.set(cx, colTopY + 0.035 * S, 0);
        grp.add(capCrown);

        const barrel = makeMesh(`lift_hyd_barrel_${tag}`, cylBarrelGeo, matDarkFrame);
        barrel.position.set(cx - sgn * (L.colW * 0.30), L.baseH - 0.008 * S, 0);
        grp.add(barrel);

        const hardLine = makeMesh(`lift_rear_pipe_${tag}`, makeTaperedTube([
            [cx + sgn * 0.08 * S, L.baseH + 0.18 * S, -(L.colD * 0.5 + 0.055 * S)],
            [cx + sgn * 0.08 * S, colTopY - 0.12 * S, -(L.colD * 0.5 + 0.055 * S)],
            [cx, colTopY - 0.04 * S, -0.06 * S]
        ], 0.016 * S, 12, 8), matChrome);
        grp.add(hardLine);
    }
    gussetGeo.dispose();
    boltGeo.dispose();
    cylBarrelGeo.dispose();

    const matPlacard = makeCanvasDecal('mat_lift_placard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E09F24';
        ctx2d.fillRect(14, 14, w - 28, 58);
        ctx2d.fillStyle = '#181C24';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MAX LOAD 4500 KG', w * 0.5, 55, w - 48);
        ctx2d.fillStyle = '#E6EDF5';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('HYDRAULIC SAFETY LOCK', w * 0.5, 126, w - 48);
        ctx2d.fillStyle = '#9BA7B8';
        ctx2d.font = '20px sans-serif';
        ctx2d.fillText('ENGAGE LOCKS BEFORE SERVICE', w * 0.5, 174, w - 48);
        ctx2d.strokeStyle = '#E09F24';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.06 });
    if (colFrontL) {
        mountSurfaceDecal('lift_capacity_placard', colFrontL, matPlacard, [0.24 * S, 0.12 * S], {
            face: '+z', offsetUV: [0, 0.24 * S], surfaceOffset: 0.005 * S, parent: postGroups.l
        });
    }

    const matHazard = makeCanvasDecal('mat_lift_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E09F24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E222A';
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 32, 0);
            ctx2d.lineTo(i - h + 32, h);
            ctx2d.lineTo(i - h, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 512, height: 128, roughness: 0.55, metalness: 0.05 });

    let bridgeOrGantryGrp = makeGroup('lift_span_grp');
    animGroup.add(bridgeOrGantryGrp);
    if (hasOverheadGantry) {
        const gantryBeam = markNamedPart(makeMesh('lift_overhead_gantry', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + L.colW * 0.9, 0.22 * S, 0.26 * S, 0.022 * S, 2, L.smooth)), matPrimary));
        gantryBeam.position.set(0, colTopY + 0.16 * S, 0);
        bridgeOrGantryGrp.add(gantryBeam);

        const shutoffBar = makeMesh('lift_shutoff_bar', makeRoundedBox(L.bayW - L.colW * 1.1, 0.075 * S, 0.085 * S, 0.024 * S, 2, 2.4), matRubber);
        shutoffBar.position.set(0, colTopY - 0.04 * S, 0);
        bridgeOrGantryGrp.add(shutoffBar);

        for (const sgn of [-1, 1]) {
            const hanger = makeMesh(`lift_shutoff_hanger_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.035 * S, 0.18 * S, 0.035 * S, 0.008 * S, 1, 2.5), matChrome);
            hanger.position.set(sgn * (L.halfSpan - 0.36 * S), colTopY + 0.04 * S, 0);
            bridgeOrGantryGrp.add(hanger);
        }
        mountSurfaceDecal('lift_gantry_hazard', gantryBeam, matHazard, [0.92 * S, 0.11 * S], {
            face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: bridgeOrGantryGrp
        });
    } else {
        const floorBridge = markNamedPart(makeMesh('lift_floor_bridge', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - L.colW * 0.4, 0.058 * S, 0.42 * S, 0.016 * S, 2, L.smooth)), matDarkFrame));
        floorBridge.position.set(0, 0.029 * S, 0);
        bridgeOrGantryGrp.add(floorBridge);

        for (const sz of [-1, 1]) {
            const ramp = makeMesh(`lift_bridge_ramp_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(L.bayW - L.colW * 0.5, 0.034 * S, 0.14 * S, 0.010 * S, 1, 2.4), matRubber);
            ramp.position.set(0, 0.018 * S, sz * 0.25 * S);
            ramp.rotation.x = sz * 0.22;
            bridgeOrGantryGrp.add(ramp);
        }
        mountSurfaceDecal('lift_bridge_hazard', floorBridge, matHazard, [1.10 * S, 0.16 * S], {
            face: '+y', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: bridgeOrGantryGrp
        });
    }

    const pMount = makeMesh('lift_punit_bracket', makeRoundedBox(0.24 * S, 0.36 * S, 0.22 * S, 0.014 * S, 1, 2.5), matDarkFrame);
    pMount.position.set(-(L.halfSpan + L.colW * 0.5 + 0.08 * S), L.pUnitY, 0.02 * S);
    postGroups.r.add(pMount);

    const tankBody = markNamedPart(makeMesh('lift_hyd_tank', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.44 * S, 0.28 * S, 0.036 * S, 2, L.smooth)), matTank));
    tankBody.position.set(L.pUnitX, L.pUnitY - 0.24 * S, 0.02 * S);
    postGroups.r.add(tankBody);

    const manifold = markNamedPart(makeMesh('lift_ctrl_box', bakeConvexEdgeHighlight(makeRecessedPanel(0.32 * S, 0.26 * S, 0.30 * S, 0.032 * S, 0.024 * S, 0.010 * S, { upAxis: '+z' })), matDarkFrame));
    manifold.position.set(L.pUnitX, L.pUnitY + 0.09 * S, 0.02 * S);
    postGroups.r.add(manifold);

    const motorGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.05 * S],
        [0.145 * S, 0.05 * S], [0.145 * S, 0.30 * S],
        [0.125 * S, 0.33 * S], [0, 0.33 * S]
    ], 16);
    const motorHousing = markNamedPart(makeMesh('lift_motor_housing', motorGeo, matPrimary));
    motorHousing.position.set(L.pUnitX, L.pUnitY + 0.21 * S, 0.02 * S);
    postGroups.r.add(motorHousing);
    motorGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', postGroups.r, [L.pUnitX, L.pUnitY + 0.56 * S, 0.02 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fanHubGeo = makeLatheProfile([[0, -0.025 * S], [0.048 * S, -0.025 * S], [0.048 * S, 0.032 * S], [0.028 * S, 0.045 * S], [0, 0.045 * S]], 12);
    rotorPivot.add(makeMesh('lift_fan_hub', fanHubGeo, matRotor));
    fanHubGeo.dispose();
    const fanRimGeo = new THREE.TorusGeometry(L.rFan, 0.014 * S, 8, 20);
    fanRimGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('lift_fan_rim', fanRimGeo, matRotor));
    fanRimGeo.dispose();
    const bladeGeo = makeRoundedBox(L.rFan * 0.92, 0.016 * S, 0.034 * S, 0.005 * S, 1, 2.4);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const blade = makeMesh(`lift_fan_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(Math.cos(ang) * L.rFan * 0.48, 0.005 * S, Math.sin(ang) * L.rFan * 0.48);
        blade.rotation.y = -ang;
        blade.rotation.x = 0.28;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    const gaugePodGeo = makeLatheProfile([[0, 0], [L.rGauge * 1.15, 0], [L.rGauge * 1.15, 0.045 * S], [L.rGauge, 0.055 * S], [0, 0.055 * S]], 16);
    gaugePodGeo.rotateX(Math.PI * 0.5);
    const gaugePod = makeMesh('lift_gauge_bezel', gaugePodGeo, matChrome);
    gaugePod.position.set(L.pUnitX - 0.06 * S, L.pUnitY + 0.10 * S, 0.16 * S);
    postGroups.r.add(gaugePod);
    gaugePodGeo.dispose();

    const matGauge = makeCanvasDecal('mat_lift_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#E09F24';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.8, Math.PI * 2.1); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('lift_pressure_gauge', gaugePod, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: postGroups.r
    });

    const eStop = makeMesh('lift_estop_btn', makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.02 * S], [0.036 * S, 0.024 * S], [0.034 * S, 0.042 * S], [0, 0.042 * S]], 12), matPrimary);
    eStop.rotation.x = Math.PI * 0.5;
    eStop.position.set(L.pUnitX + 0.07 * S, L.pUnitY + 0.07 * S, 0.16 * S);
    postGroups.r.add(eStop);

    const beaconBase = makeMesh('lift_beacon_base', makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.035 * S], [0.042 * S, 0.05 * S], [0, 0.05 * S]], 10), matDarkFrame);
    beaconBase.position.set(-L.halfSpan, colTopY + 0.075 * S, 0.10 * S);
    const beaconDome = makeMesh('lift_status_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 8), matGlow, false);
    beaconDome.position.set(-L.halfSpan, colTopY + 0.135 * S, 0.10 * S);
    postGroups.r.add(beaconBase, beaconDome);

    const hydHose = makeMesh('lift_hyd_hose', makeTaperedTube([
        [L.pUnitX + 0.12 * S, L.pUnitY + 0.05 * S, -0.04 * S],
        [L.pUnitX + 0.22 * S, L.pUnitY - 0.14 * S, -0.14 * S],
        [-(L.halfSpan + L.colW * 0.42), L.pUnitY - 0.26 * S, -0.10 * S]
    ], 0.018 * S, 12, 8), matRubber);
    postGroups.r.add(hydHose);

    const toolTray = markNamedPart(makeMesh('lift_tool_tray', bakeConvexEdgeHighlight(makeRecessedPanel(0.28 * S, 0.08 * S, 0.36 * S, 0.022 * S, 0.045 * S, 0.008 * S, { upAxis: '+y' })), matDarkFrame));
    toolTray.position.set(L.halfSpan + L.colW * 0.5 + 0.12 * S, 1.18 * S, 0);
    postGroups.l.add(toolTray);

    const airManifold = makeMesh('lift_air_manifold', makeRoundedBox(0.10 * S, 0.14 * S, 0.14 * S, 0.014 * S, 1, 2.5), matChrome);
    airManifold.position.set(L.halfSpan + L.colW * 0.5 + 0.05 * S, 1.38 * S, 0);
    postGroups.l.add(airManifold);

    const liftCarriagePivot = markNamedPart(mountPivotAtLocal('lift_carriage_pivot', animGroup, [0, L.carriageBaseY, 0], {
        role: 'lift_carriage', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.liftStroke] }, defaultOpenRatio: liftHeight
    }));
    const liftCarriageOffset = makeOffsetGroup(liftCarriagePivot, 'lift_carriage_offset', [0, 0, 0], [0, L.liftStroke * liftHeight, 0]);

    const ramGeo = makeLatheProfile([[0, -0.06 * S], [L.rRam, -0.06 * S], [L.rRam, 0.54 * S], [0, 0.54 * S]], 12);
    const armOuterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armOuterLen, 0.11 * S, 0.12 * S, 0.016 * S, 2, L.smooth));
    const armInnerGeo = makeRoundedBox(L.armInnerLen, 0.082 * S, 0.086 * S, 0.012 * S, 1, 2.5);
    const knuckleGeo = makeLatheProfile([[0, -0.08 * S], [0.072 * S, -0.08 * S], [0.072 * S, 0.08 * S], [0, 0.08 * S]], 12);
    const screwPostGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.095 * S], [L.rPad * 0.96, 0.10 * S], [L.rPad * 0.96, 0.125 * S], [0, 0.125 * S]], 14);
    const rubberPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPad * 1.95, 0.044 * S, L.rPad * 1.95, 0.012 * S, 2, 2.3));

    for (const sgnX of [-1, 1]) {
        const sideTag = sgnX > 0 ? 'l' : 'r';
        const sledX = sgnX * (L.halfSpan - L.colW * 0.52);

        const sled = markNamedPart(makeMesh(`lift_carriage_sled_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.58 * S, 0.44 * S, 0.024 * S, 2, L.smooth)), matPrimary));
        sled.position.set(sledX, 0.28 * S, 0);
        liftCarriageOffset.add(sled);

        const ram = makeMesh(`lift_hyd_ram_${sideTag}`, ramGeo, matChrome);
        ram.position.set(sgnX * (L.halfSpan - L.colW * 0.30), 0, 0);
        liftCarriageOffset.add(ram);

        const yoke = makeMesh(`lift_ram_yoke_${sideTag}`, makeRoundedBox(0.20 * S, 0.075 * S, 0.16 * S, 0.014 * S, 1, 2.5), matDarkFrame);
        yoke.position.set(sgnX * (L.halfSpan - L.colW * 0.40), 0.53 * S, 0);
        liftCarriageOffset.add(yoke);

        const lockLever = makeMesh(`lift_lock_lever_${sideTag}`, makeRoundedBox(0.06 * S, 0.16 * S, 0.04 * S, 0.010 * S, 1, 2.4), matChrome);
        lockLever.position.set(sledX - sgnX * 0.04 * S, 0.42 * S, 0.23 * S);
        lockLever.rotation.x = 0.25;
        liftCarriageOffset.add(lockLever);

        for (const sgnZ of [-1, 1]) {
            const fbTag = sgnZ > 0 ? 'f' : 'r';
            const armName = `arm_${fbTag}${sideTag}`;
            const armPivot = markNamedPart(mountPivotAtLocal(`${armName}_pivot`, liftCarriageOffset, [sledX - sgnX * 0.10 * S, 0.08 * S, sgnZ * 0.14 * S], {
                role: 'swing_arm', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-55, 55] }
            }));
            const armOffset = makeOffsetGroup(armPivot, `${armName}_offset`, [0, sgnX * sgnZ * 0.48, 0]);
            const dir = -sgnX;

            armOffset.add(makeMesh(`${armName}_knuckle`, knuckleGeo, matDarkFrame));

            const outerTube = makeMesh(`${armName}_outer`, armOuterGeo, matPrimary);
            outerTube.position.set(dir * (L.armOuterLen * 0.5), 0, 0);
            armOffset.add(outerTube);

            const innerTube = makeMesh(`${armName}_inner`, armInnerGeo, matDarkFrame);
            innerTube.position.set(dir * (L.armOuterLen + L.armInnerLen * 0.36), 0, 0);
            armOffset.add(innerTube);

            const tipX = dir * (L.armOuterLen + L.armInnerLen * 0.72);
            const screwPost = makeMesh(`${armName}_screw`, screwPostGeo, matChrome);
            screwPost.position.set(tipX, 0.03 * S, 0);
            armOffset.add(screwPost);

            const rubberPad = makeMesh(`${armName}_pad`, rubberPadGeo, matRubber);
            rubberPad.position.set(tipX, 0.168 * S, 0);
            armOffset.add(rubberPad);
        }
    }
    ramGeo.dispose();
    armOuterGeo.dispose();
    armInnerGeo.dispose();
    knuckleGeo.dispose();
    screwPostGeo.dispose();
    rubberPadGeo.dispose();

    addSocket('port_a', animGroup, [L.pUnitX - 0.16 * S, L.pUnitY + 0.06 * S, 0.02 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.halfSpan + L.colW * 0.5 + 0.12 * S, 1.38 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', liftCarriageOffset, [0, 0.27 * S, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(postGroups.l, { name: 'col_post_l', type: 'box', parentNode: postGroups.l, layer: 'mechanism' });
    addAutoCollider(postGroups.r, { name: 'col_post_r', type: 'box', parentNode: postGroups.r, layer: 'mechanism' });
    addAutoCollider(bridgeOrGantryGrp, { name: hasOverheadGantry ? 'col_overhead_gantry' : 'col_floor_bridge', type: 'box', parentNode: bridgeOrGantryGrp, layer: 'mechanism' });
    addAutoCollider(liftCarriageOffset, { name: 'col_lift_carriage', type: 'box', parentNode: liftCarriageOffset, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}