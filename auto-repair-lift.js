// Asset: auto_repair_lift | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Two-post clear-floor hydraulic auto repair lift with articulated swing arms, HPU pump impeller, and prismatic carriage.

export const meta = {
    id: 'auto_repair_lift',
    name: 'Auto Repair Lift',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'prismatic_lift', 'pipe_ports'],
    sceneTags: ['auto', 'garage', 'workshop', 'lift', 'hydraulic', 'machinery', 'factory', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shop_red', options: ['shop_red', 'garage_blue', 'hazard_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bayWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        liftHeight: { type: 'number', group: 'proportion', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasOverheadBeam: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Shop Red Clear-Floor',
            values: { colorway: 'shop_red', accentColor: '', bayWidth: 1.0, liftHeight: 0.35, hasOverheadBeam: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Low-Ceiling Bay',
            values: { colorway: 'garage_blue', accentColor: '', bayWidth: 0.85, liftHeight: 0.0, hasOverheadBeam: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Wide Heavy-Duty Raised',
            values: { colorway: 'hazard_yellow', accentColor: '', bayWidth: 1.15, liftHeight: 0.90, hasOverheadBeam: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Active Bay',
            values: { colorway: 'shop_red', accentColor: '#00E5FF', bayWidth: 1.0, liftHeight: 0.60, hasOverheadBeam: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Floor-Plate Service Lift',
            values: { colorway: 'garage_blue', accentColor: '#FF9E2C', bayWidth: 1.05, liftHeight: 0.50, hasOverheadBeam: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rolling_tool_cabinet', 'pneumatic_tire_changer', 'hydraulic_floor_jack', 'engine_hoist_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shop_red', 'garage_blue', 'hazard_yellow'], 'shop_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bayWidth = clamp(options.bayWidth, 0.85, 1.15, 1.0);
    const liftHeight = clamp(options.liftHeight, 0.0, 1.0, 0.35);
    const hasOverheadBeam = options.hasOverheadBeam !== undefined ? Boolean(options.hasOverheadBeam) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bayWidth, liftHeight, hasOverheadBeam, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        shop_red: { body: '#C93B4B', frame: '#343B45', hazard: '#E8A825', tank: '#E6E2D6', glow: '#3FB950' },
        garage_blue: { body: '#2F6FD6', frame: '#323942', hazard: '#F0B429', tank: '#EAE7DE', glow: '#00E5FF' },
        hazard_yellow: { body: '#D99B26', frame: '#2E333B', hazard: '#C93B4B', tank: '#E5E1D5', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.shop_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const postH = (hasOverheadBeam ? 3.22 : 2.74) * S;
    const L = strictLayout({
        S,
        bayWidth,
        liftHeight,
        hasOverheadBeam,
        halfSpan: 1.34 * bayWidth * S,
        baseW: 0.56 * S,
        baseH: 0.065 * S,
        baseD: 0.64 * S,
        postW: 0.28 * S,
        postD: 0.34 * S,
        postH,
        wallThick: 0.048 * S,
        carriageH: 0.68 * S,
        carriageRestY: 0.16 * S,
        maxStrokeY: 1.54 * S,
        armBaseLen: 0.78 * S,
        armExtLen: 0.46 * S,
        rCyl: 0.052 * S,
        rRod: 0.032 * S,
        rPad: 0.092 * S,
        rTank: 0.115 * S,
        rMotor: 0.112 * S,
        rRotor: 0.095 * S,
        rDial: 0.064 * S,
        rPulley: 0.095 * S,
        rPin: 0.028 * S
    });

    const sm = roleProfile.smoothness || 2.4;
    const matBody = makeMat('mat_lift_body', 'primary_surface', {
        color: pal.body, roughness: 0.38, metalness: 0.42, hdrMetalness: 0.74, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_lift_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matChrome = makeMat('mat_lift_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRotor = makeMat('mat_lift_rotor', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matHazard = makeMat('mat_lift_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.48, metalness: 0.12
    });
    const matRubber = makeMat('mat_lift_rubber', 'secondary_trim', {
        color: '#22262D', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTank = makeMat('mat_lift_tank', 'primary_surface', {
        color: pal.tank, roughness: 0.44, metalness: 0.04
    });
    const matBeacon = makeMat('mat_lift_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shop_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lift_body) matByName.mat_lift_body.color.set(p.body);
        if (matByName.mat_lift_frame) matByName.mat_lift_frame.color.set(p.frame);
        if (matByName.mat_lift_hazard) matByName.mat_lift_hazard.color.set(p.hazard);
        if (matByName.mat_lift_tank) matByName.mat_lift_tank.color.set(p.tank);
        if (matByName.mat_lift_beacon) {
            matByName.mat_lift_beacon.color.set(g);
            setDayEmissive(matByName.mat_lift_beacon, g, 0.30);
            setNightEmissive(matByName.mat_lift_beacon, g, 1.55);
        }
    });

    // ---- Shared Decals ----
    const matGauge = makeCanvasDecal('mat_lift_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2A3038';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.22); ctx2d.stroke();
        ctx2d.strokeStyle = '#1E232A';
        ctx2d.lineWidth = 6;
        for (let i = 0; i < 9; i++) {
            const a = -Math.PI * 1.2 + (i / 8) * Math.PI * 1.4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.27, h * 0.5 + Math.sin(a) * h * 0.27);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.37, h * 0.5 + Math.sin(a) * h * 0.37);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.34); ctx2d.stroke();
        ctx2d.fillStyle = '#1E232A';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.06, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.76, w * 0.45);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });

    const matPlacard = makeCanvasDecal('mat_lift_placard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2026';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8A825';
        ctx2d.fillRect(10, 10, w - 20, 56);
        ctx2d.fillStyle = '#14171C';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAUTION', w * 0.5, 50, w - 36);
        ctx2d.fillStyle = '#EEF3F8';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('4.5 TON', w * 0.5, 134, w - 36);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('MAX LIFT LOAD', w * 0.5, 174, w - 36);
        ctx2d.fillStyle = '#C93B4B';
        ctx2d.fillRect(24, 202, w - 48, 30);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('ENGAGE LOCKS', w * 0.5, 224, w - 56);
    }, { width: 256, height: 256, roughness: 0.36 });

    // ---- 1. Twin Structural Posts (Left +X, Right -X) ----
    const postGroups = { l: makeGroup('post_l_group'), r: makeGroup('post_r_group') };
    animGroup.add(postGroups.l, postGroups.r);

    const boltGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.026 * S], [0.016 * S, 0.036 * S], [0, 0.036 * S]], 6);
    const gussetPts = [[0, 0], [0.16 * S, 0], [0.16 * S, 0.024 * S], [0.028 * S, 0.24 * S], [0, 0.24 * S]];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.026 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.05 * S, 0.065 * S, L.postD + 0.05 * S, 0.014 * S, 2, sm));
    const cylGeo = makeLatheProfile([[0, 0], [L.rCyl, 0], [L.rCyl, L.postH * 0.56], [L.rCyl * 0.88, L.postH * 0.58], [0, L.postH * 0.58]], lodSeg(14, 10));
    const rodGeo = makeLatheProfile([[0, 0], [L.rRod, 0], [L.rRod, L.postH * 0.42], [0, L.postH * 0.42]], lodSeg(12, 8));

    let postLFrontMesh = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pGroup = postGroups[side];
        const postX = sgn * L.halfSpan;

        const basePlate = markNamedPart(makeMesh(`lift_base_plate_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.014 * S, 2, sm)), matFrame));
        basePlate.position.set(postX, L.baseH * 0.5, 0);
        pGroup.add(basePlate);

        for (const bx of [-1, 1]) {
            for (const bz of [-1, 1]) {
                const bolt = makeMesh(`lift_anchor_bolt_${side}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matChrome);
                bolt.position.set(postX + bx * (L.baseW * 0.37), L.baseH - 0.004 * S, bz * (L.baseD * 0.37));
                pGroup.add(bolt);
            }
        }

        // Open-channel C-column: outer spine + front/rear cheeks (inner face faces toward X=0 bay)
        const spineW = L.wallThick + 0.025 * S;
        const spine = markNamedPart(makeMesh(`lift_post_spine_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(spineW, L.postH, L.postD, 0.016 * S, 2, sm)), matBody));
        spine.position.set(postX + sgn * (L.postW * 0.5 - spineW * 0.5), L.baseH + L.postH * 0.5 - 0.01 * S, 0);
        pGroup.add(spine);

        const cheekD = L.wallThick + 0.014 * S;
        const cheekW = L.postW - spineW + 0.016 * S;
        for (const sz of [-1, 1]) {
            const cheek = makeMesh(`lift_post_cheek_${side}_${sz > 0 ? 'f' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(cheekW, L.postH - 0.01 * S, cheekD, 0.012 * S, 2, sm)), matBody);
            cheek.position.set(postX - sgn * (spineW * 0.5 - 0.006 * S), L.baseH + L.postH * 0.5 - 0.01 * S, sz * (L.postD * 0.5 - cheekD * 0.5 - 0.004 * S));
            pGroup.add(cheek);
            if (side === 'l' && sz === 1) postLFrontMesh = cheek;
        }

        // Outer structural gussets welding column to baseplate
        for (const sz of [-1, 1]) {
            const gus = makeMesh(`lift_post_gusset_${side}_${sz > 0 ? 'f' : 'r'}`, gussetGeo, matFrame);
            gus.position.set(postX + sgn * (L.postW * 0.5 - 0.014 * S), L.baseH - 0.008 * S, sz * (L.postD * 0.34));
            if (sgn < 0) gus.rotation.y = Math.PI;
            pGroup.add(gus);
        }

        // Top post cap
        const cap = makeMesh(`lift_post_cap_${side}`, capGeo, matFrame);
        cap.position.set(postX, L.baseH + L.postH + 0.012 * S, 0);
        pGroup.add(cap);

        // Internal hydraulic cylinder & chrome ram rod inside column channel
        const cyl = makeMesh(`lift_hyd_cyl_${side}`, cylGeo, matFrame);
        cyl.position.set(postX - sgn * 0.018 * S, L.baseH - 0.006 * S, 0);
        pGroup.add(cyl);

        const rod = makeMesh(`lift_hyd_rod_${side}`, rodGeo, matChrome);
        rod.position.set(postX - sgn * 0.018 * S, L.baseH + L.postH * 0.52, 0);
        pGroup.add(rod);
    }
    boltGeo.dispose();
    gussetGeo.dispose();
    capGeo.dispose();
    cylGeo.dispose();
    rodGeo.dispose();

    // Mount safety load placard on front face of left post
    if (postLFrontMesh) {
        mountSurfaceDecal('lift_safety_placard', postLFrontMesh, matPlacard, [0.18 * S, 0.22 * S], {
            face: '+z', offsetUV: [0, 0.32 * S], surfaceOffset: 0.005 * S, parent: postGroups.l
        });
    }

    // ---- 2. Overhead Clear-Floor Gantry Beam OR Low-Profile Floor Ramp ----
    const bridgeGroup = makeGroup('lift_bridge_group');
    animGroup.add(bridgeGroup);

    if (L.hasOverheadBeam) {
        const beamSpan = L.halfSpan * 2 + L.postW * 0.55;
        const beamY = L.baseH + L.postH + 0.095 * S;
        const beam = markNamedPart(makeMesh('lift_overhead_beam', bakeConvexEdgeHighlight(makeRoundedBox(beamSpan, 0.14 * S, 0.24 * S, 0.022 * S, 2, sm)), matBody));
        beam.position.set(0, beamY, 0);
        bridgeGroup.add(beam);

        // Overhead hydraulic equalizer line
        const eqTube = makeMesh('lift_equalizer_line', makeTaperedTube([
            [-L.halfSpan, beamY + 0.05 * S, -0.06 * S],
            [-L.halfSpan * 0.45, beamY + 0.095 * S, -0.06 * S],
            [L.halfSpan * 0.45, beamY + 0.095 * S, -0.06 * S],
            [L.halfSpan, beamY + 0.05 * S, -0.06 * S]
        ], 0.016 * S, 16, 8), matChrome);
        bridgeGroup.add(eqTube);

        // Twin overhead cable pulley housings
        const pulleyGeo = makeLatheProfile([
            [0, -0.032 * S], [L.rPulley, -0.032 * S], [L.rPulley, -0.014 * S],
            [L.rPulley * 0.78, 0], [L.rPulley, 0.014 * S], [L.rPulley, 0.032 * S], [0, 0.032 * S]
        ], lodSeg(14, 10));
        pulleyGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const pBox = makeMesh(`lift_pulley_housing_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.24 * S, 0.16 * S, 0.28 * S, 0.016 * S, 2, sm), matFrame);
            pBox.position.set(sgn * (L.halfSpan - 0.16 * S), beamY + 0.02 * S, 0);
            bridgeGroup.add(pBox);

            const pulley = makeMesh(`lift_overhead_pulley_${sgn > 0 ? 'l' : 'r'}`, pulleyGeo, matChrome);
            pulley.position.set(sgn * (L.halfSpan - 0.16 * S), beamY + 0.02 * S, 0.12 * S);
            bridgeGroup.add(pulley);
        }
        pulleyGeo.dispose();

        // Auto-shutoff padded safety bar suspended beneath gantry
        const shutoffY = beamY - 0.18 * S;
        const shutoffBar = markNamedPart(makeMesh('lift_shutoff_bar', makeRoundedBox(L.halfSpan * 1.62, 0.062 * S, 0.068 * S, 0.024 * S, 2, 2.2), matHazard));
        shutoffBar.position.set(0, shutoffY, 0);
        bridgeGroup.add(shutoffBar);

        for (const sgn of [-1, 1]) {
            const hanger = makeStrutBetween(`lift_shutoff_hanger_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * L.halfSpan * 0.68, beamY - 0.05 * S, 0],
                [sgn * L.halfSpan * 0.68, shutoffY + 0.02 * S, 0],
                0.016 * S, matFrame, { embed: 0.015 * S, parent: bridgeGroup });
            hanger.castShadow = true;
        }
    } else {
        // Low-profile bevelled floor-plate threshold ramp between bases
        const rampSpan = L.halfSpan * 2 - L.baseW * 0.72;
        const rampPts = [
            [-0.22 * S, 0], [0.22 * S, 0], [0.14 * S, 0.044 * S], [-0.14 * S, 0.044 * S]
        ];
        const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampPts, rampSpan, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
        const floorRamp = markNamedPart(makeMesh('lift_floor_threshold_ramp', rampGeo, matFrame));
        floorRamp.position.set(0, 0, 0);
        bridgeGroup.add(floorRamp);
        rampGeo.dispose();

        // Hazard safety edge strips along floor ramp
        for (const sz of [-1, 1]) {
            const strip = makeMesh(`lift_ramp_stripe_${sz > 0 ? 'f' : 'r'}`, makeRoundedBox(rampSpan - 0.04 * S, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.5), matHazard);
            strip.position.set(0, 0.044 * S, sz * 0.115 * S);
            bridgeGroup.add(strip);
        }
    }

    // ---- 3. Right Post Asymmetric Hero Assembly: Hydraulic Power Unit (HPU) ----
    const hpuGroup = makeGroup('lift_hpu_group');
    const hpuX = -L.halfSpan - L.postW * 0.5 - 0.15 * S;
    const hpuY = L.baseH + 1.18 * S;
    hpuGroup.position.set(hpuX, hpuY, 0.02 * S);
    postGroups.r.add(hpuGroup);

    // Mounting bracket welding HPU to right post outer spine
    const hpuBracket = makeMesh('lift_hpu_bracket', makeRoundedBox(0.22 * S, 0.24 * S, 0.22 * S, 0.014 * S, 2, sm), matFrame);
    hpuBracket.position.set(0.08 * S, 0.06 * S, 0);
    hpuGroup.add(hpuBracket);

    // Manifold block
    const manifold = markNamedPart(makeMesh('lift_hpu_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.14 * S, 0.20 * S, 0.016 * S, 2, sm)), matFrame));
    manifold.position.set(-0.02 * S, 0.06 * S, 0);
    hpuGroup.add(manifold);

    // Lower hydraulic fluid reservoir tank
    const tankGeo = makeLatheProfile([
        [0, -0.44 * S], [L.rTank * 0.90, -0.44 * S], [L.rTank, -0.41 * S],
        [L.rTank, -0.02 * S], [L.rTank * 0.88, 0.01 * S], [0, 0.01 * S]
    ], lodSeg(16, 12));
    const tank = markNamedPart(makeMesh('lift_hyd_tank', tankGeo, matTank));
    tank.position.set(-0.02 * S, 0, 0);
    hpuGroup.add(tank);
    tankGeo.dispose();

    // Upper cast-iron electric pump motor
    const motorGeo = makeLatheProfile([
        [0, 0], [L.rMotor * 0.94, 0], [L.rMotor, 0.03 * S],
        [L.rMotor, 0.34 * S], [L.rMotor * 0.92, 0.37 * S], [0, 0.37 * S]
    ], lodSeg(16, 12));
    const motor = markNamedPart(makeMesh('lift_pump_motor', motorGeo, matFrame));
    motor.position.set(-0.02 * S, 0.12 * S, 0);
    hpuGroup.add(motor);
    motorGeo.dispose();

    // Motor cooling fin rings
    const ringGeo = new THREE.TorusGeometry(L.rMotor + 0.008 * S, 0.011 * S, 6, lodSeg(16, 12));
    ringGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`lift_motor_fin_${i + 1}`, ringGeo, matFrame);
        fin.position.set(-0.02 * S, 0.19 * S + i * 0.056 * S, 0);
        hpuGroup.add(fin);
    }
    ringGeo.dispose();

    // Ventilated fan shroud ring on top of pump motor
    const shroudGeo = new THREE.TorusGeometry(L.rRotor + 0.018 * S, 0.014 * S, 8, lodSeg(16, 12));
    shroudGeo.rotateX(Math.PI * 0.5);
    const shroud = makeMesh('lift_motor_shroud', shroudGeo, matBody);
    shroud.position.set(-0.02 * S, 0.50 * S, 0);
    hpuGroup.add(shroud);
    shroudGeo.dispose();

    // Mandatory rotary_mechanism continuous spin node: Top Motor Cooling Impeller (`rotor_pivot`)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', hpuGroup, [-0.02 * S, 0.51 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 45, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hubGeo = makeLatheProfile([[0, -0.026 * S], [0.032 * S, -0.026 * S], [0.032 * S, 0.026 * S], [0, 0.026 * S]], 10);
    rotorPivot.add(makeMesh('lift_impeller_hub', hubGeo, matRotor));
    hubGeo.dispose();
    const bladeGeo = makeRoundedBox(L.rRotor * 0.88, 0.016 * S, 0.036 * S, 0.004 * S, 1, 2.4);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const blade = makeMesh(`lift_impeller_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(Math.cos(ang) * L.rRotor * 0.48, 0, Math.sin(ang) * L.rRotor * 0.48);
        blade.rotation.set(0.28, -ang, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // Pressure gauge housing + circular dial decal
    const gaugeCaseGeo = makeLatheProfile([
        [0, -0.028 * S], [L.rDial + 0.008 * S, -0.028 * S], [L.rDial + 0.008 * S, 0.022 * S],
        [L.rDial, 0.028 * S], [0, 0.028 * S]
    ], lodSeg(16, 12));
    gaugeCaseGeo.rotateX(Math.PI * 0.5);
    const gaugeCase = makeMesh('lift_gauge_housing', gaugeCaseGeo, matChrome);
    gaugeCase.position.set(-0.02 * S, 0.08 * S, 0.125 * S);
    hpuGroup.add(gaugeCase);
    gaugeCaseGeo.dispose();
    mountSurfaceDecal('lift_pressure_gauge', gaugeCase, matGauge, [L.rDial * 1.78, L.rDial * 1.78], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: hpuGroup
    });

    // Control box + UP/DOWN buttons + emergency stop + status LED beacon
    const ctrlBox = markNamedPart(makeMesh('lift_control_box', makeRecessedPanel(0.18 * S, 0.24 * S, 0.10 * S, 0.018 * S, 0.016 * S, 0.008 * S, { face: '+z' }), matFrame));
    ctrlBox.position.set(-0.02 * S, 0.22 * S, 0.135 * S);
    hpuGroup.add(ctrlBox);

    const btnGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.024 * S], [0, 0.024 * S]], 10);
    btnGeo.rotateX(Math.PI * 0.5);
    const btnUp = makeMesh('lift_btn_up', btnGeo, matBeacon);
    btnUp.position.set(-0.055 * S, 0.26 * S, 0.178 * S);
    const btnStop = makeMesh('lift_btn_estop', btnGeo, matHazard);
    btnStop.position.set(0.015 * S, 0.18 * S, 0.178 * S);
    hpuGroup.add(btnUp, btnStop);
    btnGeo.dispose();

    // Hydraulic release lever
    const leverRod = makeStrutBetween('lift_release_lever', [-0.08 * S, 0.04 * S, 0.05 * S], [-0.22 * S, -0.06 * S, 0.12 * S], 0.012 * S, matChrome, { embed: 0.012 * S, parent: hpuGroup });
    const leverKnob = makeMesh('lift_release_knob', new THREE.SphereGeometry(0.028 * S, 10, 8), matRubber);
    leverKnob.position.set(-0.22 * S, -0.06 * S, 0.12 * S);
    hpuGroup.add(leverKnob);
    leverRod.castShadow = true;

    // Status beacon mounted on top of right post cap
    const beaconBase = makeMesh('lift_beacon_base', makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.032 * S], [0.044 * S, 0.048 * S], [0, 0.048 * S]], 10), matFrame);
    beaconBase.position.set(-L.halfSpan, L.baseH + L.postH + 0.04 * S, 0.08 * S);
    const beaconDome = markNamedPart(makeMesh('lift_status_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matBeacon, false));
    beaconDome.position.set(-L.halfSpan, L.baseH + L.postH + 0.095 * S, 0.08 * S);
    postGroups.r.add(beaconBase, beaconDome);

    // Braided hydraulic hose connecting HPU manifold into right post column
    const hydHose = makeMesh('lift_hyd_hose', makeTaperedTube([
        [hpuX + 0.06 * S, hpuY + 0.02 * S, -0.04 * S],
        [hpuX + 0.12 * S, hpuY - 0.16 * S, -0.10 * S],
        [-L.halfSpan - L.postW * 0.42, hpuY - 0.34 * S, -0.06 * S]
    ], 0.016 * S, 14, 8), matRubber);
    postGroups.r.add(hydHose);

    // ---- 4. Left Post Asymmetric Accent: Tool & Lug-Nut Tray + Air Utility Box ----
    const trayX = L.halfSpan + L.postW * 0.5 + 0.11 * S;
    const trayY = L.baseH + 1.05 * S;
    const toolTray = markNamedPart(makeMesh('lift_tool_tray', makeRecessedPanel(0.24 * S, 0.065 * S, 0.34 * S, 0.024 * S, 0.036 * S, 0.008 * S, { face: '+y' }), matFrame));
    toolTray.position.set(trayX, trayY, 0);
    postGroups.l.add(toolTray);

    const trayBracket = makeStrutBetween('lift_tray_brace',
        [L.halfSpan + L.postW * 0.46, trayY - 0.16 * S, 0],
        [trayX + 0.05 * S, trayY - 0.02 * S, 0],
        0.018 * S, matFrame, { embed: 0.014 * S, parent: postGroups.l });
    trayBracket.castShadow = true;

    const airBox = makeMesh('lift_air_outlet_box', makeRoundedBox(0.14 * S, 0.18 * S, 0.16 * S, 0.014 * S, 2, sm), matHazard);
    airBox.position.set(L.halfSpan + L.postW * 0.5 + 0.06 * S, trayY + 0.24 * S, 0);
    postGroups.l.add(airBox);

    // ---- 5. Prismatic Lift Carriage & 4 Articulated Swing Arms ----
    const carriagePivot = markNamedPart(mountPivotAtLocal('lift_carriage_pivot', animGroup, [0, L.carriageRestY, 0], {
        role: 'lift_carriage',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['y'],
        limitsMeters: { y: [0, L.maxStrokeY] },
        defaultOpenRatio: L.liftHeight
    }));
    const carriageOffset = makeOffsetGroup(carriagePivot, 'lift_carriage_offset', {
        rot: [0, 0, 0],
        pos: [0, L.liftHeight * L.maxStrokeY, 0]
    });

    const armConfigs = [
        { key: 'fl', side: 'l', sgnX: 1, sgnZ: 1, yawDeg: -34 },
        { key: 'fr', side: 'r', sgnX: -1, sgnZ: 1, yawDeg: 34 },
        { key: 'rl', side: 'l', sgnX: 1, sgnZ: -1, yawDeg: 34 },
        { key: 'rr', side: 'r', sgnX: -1, sgnZ: -1, yawDeg: -34 }
    ];

    const pinGeo = makeLatheProfile([[0, -0.095 * S], [L.rPin, -0.095 * S], [L.rPin, 0.095 * S], [L.rPin * 1.25, 0.11 * S], [0, 0.11 * S]], 10);
    const spindleGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.09 * S], [0.048 * S, 0.09 * S], [0.048 * S, 0.105 * S], [0, 0.105 * S]], 10);
    const padBaseGeo = makeLatheProfile([[0, 0], [L.rPad, 0], [L.rPad, 0.022 * S], [L.rPad * 0.96, 0.032 * S], [0, 0.032 * S]], 8);
    const padRubberGeo = makeLatheProfile([[0, 0], [L.rPad * 0.92, 0], [L.rPad * 0.92, 0.032 * S], [L.rPad * 0.84, 0.040 * S], [0, 0.040 * S]], 8);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const carX = sgn * (L.halfSpan - L.postW * 0.44);

        const sleeve = markNamedPart(makeMesh(`lift_carriage_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.carriageH, L.postD + 0.08 * S, 0.018 * S, 2, sm)), matFrame));
        sleeve.position.set(carX, L.carriageH * 0.5, 0);
        carriageOffset.add(sleeve);

        // Rubber door-guard bumper facing inward into the vehicle bay
        const bumper = makeMesh(`lift_door_bumper_${side}`, makeRoundedBox(0.045 * S, 0.34 * S, 0.14 * S, 0.016 * S, 2, 2.2), matRubber);
        bumper.position.set(carX - sgn * 0.085 * S, L.carriageH * 0.58, 0);
        carriageOffset.add(bumper);

        // Safety lock pawl tab
        const lockTab = makeMesh(`lift_safety_lock_${side}`, makeRoundedBox(0.06 * S, 0.08 * S, 0.09 * S, 0.010 * S, 1, 2.4), matHazard);
        lockTab.position.set(carX + sgn * 0.06 * S, L.carriageH * 0.82, 0.16 * S);
        carriageOffset.add(lockTab);
    }

    for (const cfg of armConfigs) {
        const pivotX = cfg.sgnX * (L.halfSpan - L.postW * 0.72);
        const pivotY = 0.085 * S;
        const pivotZ = cfg.sgnZ * 0.145 * S;

        const armPivot = markNamedPart(mountPivotAtLocal(`arm_${cfg.key}_pivot`, carriageOffset, [pivotX, pivotY, pivotZ], {
            role: 'swing_arm',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-58, 58] }
        }));
        const armOffset = makeOffsetGroup(armPivot, `arm_${cfg.key}_offset`, {
            rot: [0, THREE.MathUtils.degToRad(cfg.yawDeg), 0],
            pos: [0, 0, 0]
        });

        // Heavy forged clevis + vertical hinge pin
        const clevis = makeMesh(`lift_clevis_${cfg.key}`, makeRoundedBox(0.14 * S, 0.15 * S, 0.14 * S, 0.018 * S, 2, sm), matFrame);
        armOffset.add(clevis);
        const pin = makeMesh(`lift_hinge_pin_${cfg.key}`, pinGeo, matChrome);
        armOffset.add(pin);

        // Outer square tubular arm extending inward toward -cfg.sgnX
        const dirX = -cfg.sgnX;
        const outerArm = markNamedPart(makeMesh(`lift_arm_outer_${cfg.key}`, bakeConvexEdgeHighlight(makeRoundedBox(L.armBaseLen, 0.105 * S, 0.105 * S, 0.014 * S, 2, sm)), matBody));
        outerArm.position.set(dirX * (L.armBaseLen * 0.5 - 0.02 * S), 0, 0);
        armOffset.add(outerArm);

        // Inner telescoping steel extension tube
        const innerArm = makeMesh(`lift_arm_inner_${cfg.key}`, makeRoundedBox(L.armExtLen, 0.076 * S, 0.076 * S, 0.010 * S, 2, sm), matFrame);
        innerArm.position.set(dirX * (L.armBaseLen + L.armExtLen * 0.36), 0, 0);
        armOffset.add(innerArm);

        // Screw spindle + octagonal rubber lift pad at arm tip
        const padX = dirX * (L.armBaseLen + L.armExtLen * 0.72);
        const spindle = makeMesh(`lift_pad_spindle_${cfg.key}`, spindleGeo, matChrome);
        spindle.position.set(padX, 0.024 * S, 0);
        armOffset.add(spindle);

        const padBase = makeMesh(`lift_pad_base_${cfg.key}`, padBaseGeo, matFrame);
        padBase.position.set(padX, 0.120 * S, 0);
        armOffset.add(padBase);

        const padTop = markNamedPart(makeMesh(`lift_pad_rubber_${cfg.key}`, padRubberGeo, matRubber));
        padTop.position.set(padX, 0.148 * S, 0);
        armOffset.add(padTop);
    }
    pinGeo.dispose();
    spindleGeo.dispose();
    padBaseGeo.dispose();
    padRubberGeo.dispose();

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', postGroups.r, [hpuX - 0.12 * S, hpuY - 0.24 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', postGroups.l, [L.halfSpan + L.postW * 0.5 + 0.13 * S, trayY + 0.24 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('tool_tray_slot', postGroups.l, [trayX, trayY + 0.032 * S, 0], [0, 0, 0], { accepts: ['tool', 'prop_small'] });

    addAutoCollider(postGroups.l, { name: 'col_lift_post_l', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(postGroups.r, { name: 'col_lift_post_r', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(bridgeGroup, { name: L.hasOverheadBeam ? 'col_lift_overhead_beam' : 'col_lift_floor_ramp', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(carriageOffset, { name: 'col_lift_carriage_arms', type: 'box', parentNode: carriageOffset, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}