// Asset: hvac_spiral_ducting | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Modular 2.000m galvanized HVAC spiral ducting run with helical lock-seam, twin stanchion cradles,
// interactive quadrant damper lever, pressure gauge pod, and optional louvered branch takeoff.

export const meta = {
    id: 'hvac_spiral_ducting',
    name: 'HVAC Spiral Ducting',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'damper_lever', 'pipe_port_connect'],
    sceneTags: ['hvac', 'ducting', 'spiral', 'ventilation', 'industrial', 'warehouse', 'modular', 'pipe'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_steel', options: ['galvanized_steel', 'industrial_yellow', 'cleanroom_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ductDiameter: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.68, step: 0.06 },
        mountHeight: { type: 'number', group: 'proportion', default: 1.35, min: 1.05, max: 1.65, step: 0.15 },
        hasBranchTakeoff: { type: 'boolean', group: 'structure', default: true },
        damperOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Galvanized Main Run', values: { colorway: 'galvanized_steel', accentColor: '', ductDiameter: 0.56, mountHeight: 1.35, hasBranchTakeoff: true, damperOpen: 0.0, nightMode: false } },
        compact_min: { label: 'Compact Straight Span', values: { colorway: 'galvanized_steel', accentColor: '', ductDiameter: 0.44, mountHeight: 1.05, hasBranchTakeoff: false, damperOpen: 0.0, nightMode: false } },
        grand_max: { label: 'High-Flow Trunk Tee', values: { colorway: 'cleanroom_white', accentColor: '#00E5FF', ductDiameter: 0.68, mountHeight: 1.65, hasBranchTakeoff: true, damperOpen: 1.0, nightMode: false } },
        night_or_state: { label: 'Night Flow Active', values: { colorway: 'galvanized_steel', accentColor: '#00E5FF', ductDiameter: 0.56, mountHeight: 1.35, hasBranchTakeoff: false, damperOpen: 0.75, nightMode: true } },
        alt_silhouette: { label: 'Hazard Yellow Branch', values: { colorway: 'industrial_yellow', accentColor: '#FF9E2C', ductDiameter: 0.62, mountHeight: 1.20, hasBranchTakeoff: true, damperOpen: 0.5, nightMode: false } }
    },
    relatedAssets: ['hvac_spiral_elbow_90', 'rooftop_air_handler_unit', 'industrial_exhaust_fan_housing', 'modular_cable_tray_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_steel', 'industrial_yellow', 'cleanroom_white'], 'galvanized_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ductDiameter = clamp(options.ductDiameter, 0.44, 0.68, 0.56);
    const mountHeight = clamp(options.mountHeight, 1.05, 1.65, 1.35);
    const hasBranchTakeoff = options.hasBranchTakeoff !== undefined ? Boolean(options.hasBranchTakeoff) : true;
    const damperOpen = clamp(options.damperOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, ductDiameter, mountHeight, hasBranchTakeoff, damperOpen, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galvanized_steel: {
            duct: '#BCC6D1', seam: '#9AA6B4', frame: '#4C5561', iron: '#353C46',
            brass: '#D4A24C', rubber: '#262A30', grip: '#D93B3B', led: '#00E5FF',
            stencilBg: '#2A313B', stencilFg: '#F4C430'
        },
        industrial_yellow: {
            duct: '#D8A832', seam: '#B88A20', frame: '#3A414A', iron: '#2C323A',
            brass: '#D4A24C', rubber: '#23272C', grip: '#C93B4B', led: '#FF9E2C',
            stencilBg: '#22262C', stencilFg: '#FFD152'
        },
        cleanroom_white: {
            duct: '#E2E8EE', seam: '#C4CFD9', frame: '#6C7A89', iron: '#434E5A',
            brass: '#C99B49', rubber: '#333A42', grip: '#2F6FD6', led: '#00E5FF',
            stencilBg: '#2B5B84', stencilFg: '#EEF5FB'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        spanW: 2.0,
        halfSpan: 1.0,
        rDuct: ductDiameter * 0.5,
        rFlange: ductDiameter * 0.5 + 0.044,
        flangeThick: 0.028,
        barrelHalfLen: 0.976,
        ductCenterY: mountHeight,
        stanchionX: 0.62,
        stanchionSpreadZ: Math.max(0.28, ductDiameter * 0.56),
        basePlateW: 0.24,
        basePlateH: 0.032,
        basePlateD: Math.max(0.68, ductDiameter * 1.24),
        legThick: 0.048,
        saddleThick: 0.036,
        branchX: 0.24,
        rBranch: ductDiameter * 0.30,
        branchLen: 0.34,
        damperX: -0.24,
        rGauge: 0.072,
        rBolt: 0.014,
        smoothness: roleProfile.smoothness || 2.45
    });

    const aoRangeY = [0, L.ductCenterY + L.rFlange + 0.14];
    const matDuct = makeMat('mat_hvac_duct', 'primary_surface', {
        color: pal.duct, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'panel_lines', weathering: 'subtle', aoYRange: aoRangeY
    });
    const matSeam = makeMat('mat_hvac_seam', 'secondary_trim', {
        color: pal.seam, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84,
        weathering: 'subtle', aoYRange: aoRangeY
    });
    const matFrame = makeMat('mat_hvac_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.28, hdrMetalness: 0.52,
        weathering: 'subtle', aoYRange: aoRangeY
    });
    const matIron = makeMat('mat_hvac_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86,
        microKind: 'metal', aoYRange: aoRangeY
    });
    const matBrass = makeMat('mat_hvac_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_hvac_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_hvac_grip', 'cloth_accent', {
        color: pal.grip, roughness: 0.44, metalness: 0.04
    });
    const matGlass = makeMat('mat_hvac_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false
    });
    const matLed = makeMat('mat_hvac_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.6 : 0.28,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_hvac_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stencilBg;
        ctx.fillRect(14, 24, w - 28, h - 48);
        ctx.strokeStyle = pal.stencilFg;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 34, w - 48, h - 68);
        ctx.fillStyle = pal.stencilFg;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SUPPLY AIR', w * 0.42, h * 0.48, w * 0.56);
        for (let i = 0; i < 3; i++) {
            const cx = w * 0.72 + i * 32;
            ctx.beginPath();
            ctx.moveTo(cx - 14, h * 0.30);
            ctx.lineTo(cx + 10, h * 0.50);
            ctx.lineTo(cx - 14, h * 0.70);
            ctx.lineTo(cx - 2, h * 0.70);
            ctx.lineTo(cx + 22, h * 0.50);
            ctx.lineTo(cx - 2, h * 0.30);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 512, height: 192, roughness: 0.62, metalness: 0.04, alphaTest: 0.35 });

    const matGaugeFace = makeCanvasDecal('mat_hvac_gauge_face', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#F5F7FA';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B313A';
        ctx.lineWidth = 12;
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = (Math.PI * 0.75) + (i / 10) * (Math.PI * 1.5);
            const r0 = rad * (i % 2 === 0 ? 0.68 : 0.76);
            const r1 = rad * 0.88;
            ctx.strokeStyle = i >= 8 ? '#D93B3B' : '#2B313A';
            ctx.lineWidth = i % 2 === 0 ? 8 : 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx.stroke();
        }
        ctx.fillStyle = '#2B313A';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Pa x100', cx, cy + rad * 0.44, rad * 1.2);
        const needleAng = Math.PI * 0.75 + (0.28 + damperOpen * 0.52) * (Math.PI * 1.5);
        ctx.strokeStyle = '#D93B3B';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(needleAng) * rad * 0.72, cy + Math.sin(needleAng) * rad * 0.72);
        ctx.stroke();
        ctx.fillStyle = '#2B313A';
        ctx.beginPath();
        ctx.arc(cx, cy, 20, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, roughness: 0.36, metalness: 0.04, clipCircle: true,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.0,
        nightEmissive: '#D6F6FF', nightEmissiveIntensity: 0.42
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
        const led = rHex(applied.accentColor, p.led);
        if (matByName.mat_hvac_duct) matByName.mat_hvac_duct.color.set(p.duct);
        if (matByName.mat_hvac_seam) matByName.mat_hvac_seam.color.set(p.seam);
        if (matByName.mat_hvac_frame) matByName.mat_hvac_frame.color.set(p.frame);
        if (matByName.mat_hvac_iron) matByName.mat_hvac_iron.color.set(p.iron);
        if (matByName.mat_hvac_grip) matByName.mat_hvac_grip.color.set(p.grip);
        if (matByName.mat_hvac_led) {
            matByName.mat_hvac_led.color.set(led);
            setDayEmissive(matByName.mat_hvac_led, led, 0.28);
            setNightEmissive(matByName.mat_hvac_led, led, 1.6);
        }
        if (matByName.mat_hvac_gauge_face) {
            setDayEmissive(matByName.mat_hvac_gauge_face, '#FFFFFF', 0.0);
            setNightEmissive(matByName.mat_hvac_gauge_face, '#D6F6FF', 0.42);
        }
    });

    const segCirc = lodSeg(24, 16);

    // 1. Primary Massing: Main 2.000m Spiral Duct Barrel + Helical Lock-Seam + Flush Mating Flanges
    const barrelProfile = [
        [0, -L.barrelHalfLen],
        [L.rDuct * 0.84, -L.barrelHalfLen],
        [L.rDuct, -L.barrelHalfLen + 0.008],
        [L.rDuct, L.barrelHalfLen - 0.008],
        [L.rDuct * 0.84, L.barrelHalfLen],
        [0, L.barrelHalfLen]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, segCirc);
    const mainDuct = markNamedPart(makeMesh('hvac_main_duct', barrelGeo, matDuct));
    mainDuct.rotation.z = -Math.PI * 0.5;
    mainDuct.position.set(0, L.ductCenterY, 0);
    animGroup.add(mainDuct);
    barrelGeo.dispose();

    const spiralGeo = bakeConvexEdgeHighlight(wrapRibbonOnSurface(L.rDuct, -0.92, 0.92, {
        turns: 7.0, samples: lodSeg(96, 64), thickness: 0.013, width: 0.022, embed: 0.004, profile: 'strap'
    }));
    const spiralSeam = markNamedPart(makeMesh('hvac_spiral_lock_seam', spiralGeo, matSeam));
    spiralSeam.rotation.z = -Math.PI * 0.5;
    spiralSeam.position.set(0, L.ductCenterY, 0);
    animGroup.add(spiralSeam);
    spiralGeo.dispose();

    // Flush-mating bolted end flanges strictly clamped to x in [-1.000, +1.000]
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [L.rDuct * 0.82, 0],
        [L.rDuct * 0.82, 0.004],
        [L.rFlange, 0.004],
        [L.rFlange, L.flangeThick],
        [L.rDuct * 0.88, L.flangeThick],
        [0, L.flangeThick]
    ], segCirc);
    const gasketGeo = new THREE.TorusGeometry(L.rDuct + 0.014, 0.010, 6, segCirc);
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const flange = markNamedPart(makeMesh(`duct_flange_${tag}`, flangeGeo, matIron));
        flange.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        flange.position.set(sgn * (L.halfSpan - L.flangeThick), L.ductCenterY, 0);
        animGroup.add(flange);

        const gasket = makeMesh(`duct_gasket_${tag}`, gasketGeo, matRubber);
        gasket.rotation.y = Math.PI * 0.5;
        gasket.position.set(sgn * (L.halfSpan - L.flangeThick - 0.004), L.ductCenterY, 0);
        animGroup.add(gasket);

        const boltRingR = L.rDuct + 0.024;
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2 + Math.PI * 0.125;
            const bolt = makeMesh(`flange_bolt_${tag}_${i + 1}`, boltGeo, matBrass, false);
            bolt.rotation.z = Math.PI * 0.5;
            bolt.position.set(
                sgn * (L.halfSpan - L.flangeThick - 0.008),
                L.ductCenterY + Math.sin(ang) * boltRingR,
                Math.cos(ang) * boltRingR
            );
            animGroup.add(bolt);
        }
    }
    flangeGeo.dispose();
    gasketGeo.dispose();
    boltGeo.dispose();

    // 2. Secondary Massing: Twin Galvanized Support Stanchions & Saddle Pipe Clamps (Floor-Seated at y = 0)
    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basePlateW, L.basePlateH, L.basePlateD, 0.008, 1, L.smoothness));
    const anchorGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.024, 6);
    const cradleY = L.ductCenterY - L.rDuct - L.saddleThick * 0.5 + 0.008;
    const legH = cradleY - L.basePlateH + 0.024;
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legThick, legH, L.legThick, 0.006, 1, L.smoothness));
    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legThick * 1.15, L.saddleThick, L.basePlateD * 0.92, 0.008, 1, L.smoothness));
    const strapBandGeo = new THREE.TorusGeometry(L.rDuct + 0.015, 0.016, 8, segCirc);
    const rubberLinerGeo = new THREE.TorusGeometry(L.rDuct + 0.006, 0.011, 6, segCirc);
    const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.072, 0.056, 0.008, 1, L.smoothness));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const sx = sgn * L.stanchionX;

        const basePlate = markNamedPart(makeMesh(`stanchion_base_${tag}`, baseGeo, matFrame));
        basePlate.position.set(sx, L.basePlateH * 0.5, 0);
        animGroup.add(basePlate);

        for (const [ai, az] of [[1, -L.basePlateD * 0.40], [2, L.basePlateD * 0.40]]) {
            const bolt = makeMesh(`stanchion_anchor_${tag}_${ai}`, anchorGeo, matIron, false);
            bolt.position.set(sx, L.basePlateH + 0.006, az);
            animGroup.add(bolt);
        }

        for (const zsgn of [-1, 1]) {
            const ztag = zsgn > 0 ? 'f' : 'b';
            const leg = makeMesh(`stanchion_leg_${tag}_${ztag}`, legGeo, matFrame);
            leg.position.set(sx, L.basePlateH + legH * 0.5 - 0.010, zsgn * L.stanchionSpreadZ);
            animGroup.add(leg);
        }

        const crossBeam = markNamedPart(makeMesh(`stanchion_crossbeam_${tag}`, crossBeamGeo, matFrame));
        crossBeam.position.set(sx, cradleY, 0);
        animGroup.add(crossBeam);

        const midTieY = L.basePlateH + legH * 0.42;
        const brace = makeStrutBetween(
            `stanchion_brace_${tag}`,
            [sx, L.basePlateH + 0.04, -L.stanchionSpreadZ],
            [sx, midTieY + 0.16, L.stanchionSpreadZ],
            0.016, matIron, { embed: 0.014, radialSeg: 8, parent: animGroup }
        );
        brace.castShadow = true;

        const liner = makeMesh(`clamp_liner_${tag}`, rubberLinerGeo, matRubber);
        liner.rotation.y = Math.PI * 0.5;
        liner.position.set(sx, L.ductCenterY, 0);
        animGroup.add(liner);

        const strap = markNamedPart(makeMesh(`clamp_strap_${tag}`, strapBandGeo, matIron));
        strap.rotation.y = Math.PI * 0.5;
        strap.position.set(sx, L.ductCenterY, 0);
        animGroup.add(strap);

        const clevis = makeMesh(`clamp_clevis_${tag}`, clevisGeo, matIron);
        clevis.position.set(sx, L.ductCenterY + L.rDuct + 0.036, 0);
        animGroup.add(clevis);
    }
    baseGeo.dispose();
    anchorGeo.dispose();
    legGeo.dispose();
    crossBeamGeo.dispose();
    strapBandGeo.dispose();
    rubberLinerGeo.dispose();
    clevisGeo.dispose();

    // 3. Interactive Quadrant Volume Damper Mechanism (hinge_mechanism)
    const damperZ = L.rDuct + 0.012;
    const quadrantPts = [
        [-0.025, -0.025], [0.115, -0.025], [0.110, 0.035],
        [0.088, 0.082], [0.042, 0.110], [-0.025, 0.115]
    ];
    const quadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(quadrantPts, 0.022, 0.004, { axis: 'z', cornerRadius: 0.008 }));
    const quadPlate = markNamedPart(makeMesh('damper_quadrant_plate', quadGeo, matIron));
    quadPlate.position.set(L.damperX, L.ductCenterY, damperZ);
    animGroup.add(quadPlate);
    quadGeo.dispose();

    const bossGeo = new THREE.CylinderGeometry(0.026, 0.030, 0.042, 12);
    const damperBoss = makeMesh('damper_pivot_boss', bossGeo, matBrass);
    damperBoss.rotation.x = Math.PI * 0.5;
    damperBoss.position.set(L.damperX, L.ductCenterY, damperZ + 0.012);
    animGroup.add(damperBoss);
    bossGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.damperX, L.ductCenterY, damperZ + 0.034], {
        role: 'damper_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-90, 0] }, defaultOpenRatio: damperOpen
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, -damperOpen * Math.PI * 0.5] });

    const leverArm = markNamedPart(makeMesh('damper_lever_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.17, 0.014, 0.004, 1, 2.6)), matIron));
    leverArm.position.set(0, 0.075, 0);
    leverOff.add(leverArm);

    const leverGrip = markNamedPart(makeMesh('damper_lever_grip', makeRoundedBox(0.036, 0.095, 0.032, 0.012, 2, 2.2), matGrip));
    leverGrip.position.set(0, 0.18, 0);
    leverOff.add(leverGrip);

    const wingNutGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.024, 6);
    const wingNut = makeMesh('damper_lock_nut', wingNutGeo, matBrass, false);
    wingNut.rotation.x = Math.PI * 0.5;
    wingNut.position.set(0, 0.068, 0.010);
    leverOff.add(wingNut);
    wingNutGeo.dispose();

    // 4. Pressure Gauge & Status LED Telemetry Pod (Upper-Front Quadrant)
    const gaugeX = -0.02;
    const gaugeStemY = L.ductCenterY + L.rDuct * 0.72;
    const gaugeStemZ = L.rDuct * 0.68;
    const gaugePodY = gaugeStemY + 0.085;
    const gaugePodZ = gaugeStemZ + 0.085;

    makeStrutBetween('gauge_brass_stem', [gaugeX, gaugeStemY - 0.02, gaugeStemZ - 0.02], [gaugeX, gaugePodY, gaugePodZ], 0.016, matBrass, {
        embed: 0.012, radialSeg: 10, parent: animGroup
    });

    const bezelGeo = makeLatheProfile([
        [0, -0.024], [L.rGauge, -0.024], [L.rGauge + 0.008, -0.014],
        [L.rGauge + 0.008, 0.018], [L.rGauge * 0.92, 0.024], [0, 0.024]
    ], lodSeg(20, 14));
    const gaugeBezel = markNamedPart(makeMesh('pressure_gauge_bezel', bezelGeo, matIron));
    gaugeBezel.rotation.x = Math.PI * 0.5;
    gaugeBezel.position.set(gaugeX, gaugePodY, gaugePodZ);
    animGroup.add(gaugeBezel);
    bezelGeo.dispose();

    mountSurfaceDecal('pressure_gauge_dial', gaugeBezel, matGaugeFace, [L.rGauge * 1.66, L.rGauge * 1.66], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004, parent: animGroup
    });

    const lensGeo = new THREE.CylinderGeometry(L.rGauge * 0.88, L.rGauge * 0.88, 0.006, lodSeg(18, 12));
    const gaugeLens = makeMesh('pressure_gauge_glass', lensGeo, matGlass, false);
    gaugeLens.rotation.x = Math.PI * 0.5;
    gaugeLens.position.set(gaugeX, gaugePodY, gaugePodZ + 0.028);
    animGroup.add(gaugeLens);
    lensGeo.dispose();

    const ledCollar = makeMesh('status_led_collar', makeRoundedBox(0.052, 0.044, 0.044, 0.008, 1, 2.5), matIron);
    ledCollar.position.set(gaugeX + L.rGauge + 0.032, gaugePodY, gaugePodZ - 0.004);
    animGroup.add(ledCollar);

    const ledDomeGeo = new THREE.SphereGeometry(0.018, 10, 8);
    const ledDome = markNamedPart(makeMesh('status_led_beacon', ledDomeGeo, matLed, false));
    ledDome.position.set(gaugeX + L.rGauge + 0.032, gaugePodY, gaugePodZ + 0.018);
    animGroup.add(ledDome);
    ledDomeGeo.dispose();

    // 5. Optional Lateral Branch Takeoff with Louvered Grille (Structure Knob)
    if (hasBranchTakeoff) {
        const saddleRingGeo = new THREE.TorusGeometry(L.rBranch + 0.014, 0.018, 8, lodSeg(18, 12));
        const saddleRing = makeMesh('branch_saddle_collar', saddleRingGeo, matIron);
        saddleRing.position.set(L.branchX, L.ductCenterY, L.rDuct - 0.010);
        animGroup.add(saddleRing);
        saddleRingGeo.dispose();

        const branchGeo = makeLatheProfile([
            [0, -0.04], [L.rBranch, -0.04], [L.rBranch, L.branchLen - 0.02],
            [L.rBranch + 0.026, L.branchLen - 0.02], [L.rBranch + 0.026, L.branchLen],
            [0, L.branchLen]
        ], lodSeg(20, 14));
        const branchTube = markNamedPart(makeMesh('branch_takeoff_duct', branchGeo, matDuct));
        branchTube.rotation.x = Math.PI * 0.5;
        branchTube.position.set(L.branchX, L.ductCenterY, L.rDuct - 0.02);
        animGroup.add(branchTube);
        branchGeo.dispose();

        const branchSeamGeo = wrapRibbonOnSurface(L.rBranch, 0.04, L.branchLen - 0.04, {
            turns: 2.2, samples: 40, thickness: 0.010, width: 0.016, embed: 0.003, profile: 'strap'
        });
        const branchSeam = makeMesh('branch_spiral_seam', branchSeamGeo, matSeam);
        branchSeam.rotation.x = Math.PI * 0.5;
        branchSeam.position.set(L.branchX, L.ductCenterY, L.rDuct - 0.02);
        animGroup.add(branchSeam);
        branchSeamGeo.dispose();

        const grilleSize = L.rBranch * 1.44;
        const grilleFrame = markNamedPart(makeMesh('branch_louver_frame', makeRecessedPanel(grilleSize, grilleSize, 0.042, 0.024, 0.026, 0.006, { upAxis: '+z' }), matIron));
        grilleFrame.position.set(L.branchX, L.ductCenterY, L.rDuct + L.branchLen - 0.018);
        animGroup.add(grilleFrame);

        const vaneGeo = makeRoundedBox(grilleSize - 0.056, 0.014, 0.026, 0.003, 1, 2.6);
        for (let i = 0; i < 4; i++) {
            const vy = (i - 1.5) * (grilleSize * 0.19);
            const vane = makeMesh(`branch_louver_vane_${i + 1}`, vaneGeo, matSeam, false);
            vane.rotation.x = 0.42;
            vane.position.set(L.branchX, L.ductCenterY + vy, L.rDuct + L.branchLen - 0.012);
            animGroup.add(vane);
        }
        vaneGeo.dispose();
    }

    // 6. Back-3/4 Polish: Rear Condensate Drain Valve + Front & Rear Airflow Stencil Decals
    const drainZ = -L.rDuct * 0.78;
    const drainY = L.ductCenterY - L.rDuct * 0.62;
    makeStrutBetween('rear_drain_petcock', [0.06, drainY + 0.02, drainZ + 0.02], [0.06, drainY - 0.075, drainZ - 0.055], 0.015, matBrass, {
        embed: 0.012, radialSeg: 8, parent: animGroup
    });
    const drainHandle = makeMesh('rear_drain_valve_handle', makeRoundedBox(0.068, 0.016, 0.018, 0.004, 1, 2.5), matGrip, false);
    drainHandle.position.set(0.06, drainY - 0.045, drainZ - 0.048);
    animGroup.add(drainHandle);

    const stencilX = hasBranchTakeoff ? -0.34 : 0.0;
    mountSurfaceDecal('airflow_stencil_front', mainDuct, matStencil, [0.42, 0.155], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [stencilX, 0], parent: animGroup
    });
    mountSurfaceDecal('airflow_stencil_rear', mainDuct, matStencil, [0.42, 0.155], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0], parent: animGroup
    });

    // 7. Standard Sockets & Colliders
    addSocket('snap_left', animGroup, [-1.0, L.ductCenterY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('snap_right', animGroup, [1.0, L.ductCenterY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('top_stack', animGroup, [0, L.ductCenterY + L.rDuct + 0.032, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    if (hasBranchTakeoff) {
        addSocket('branch_port', animGroup, [L.branchX, L.ductCenterY, L.rDuct + L.branchLen], [0, 0, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    }

    addAutoCollider(animGroup, { name: 'col_hvac_duct_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}