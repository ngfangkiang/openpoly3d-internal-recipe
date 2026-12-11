// Asset: radial_decoupler_strut | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Aerospace booster separation strut with rotary breech lock, telescoping pistons, and pyro pack.

export const meta = {
    id: 'radial_decoupler_strut',
    name: 'Radial Decoupler Strut',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'pyro_decoupler'],
    sceneTags: ['space', 'rocket', 'decoupler', 'strut', 'aerospace', 'machinery', 'booster'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'hazard_titan', 'stealth_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        strutSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasPyroPack: { type: 'boolean', group: 'structure', default: true },
        deployAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Flight Spec',
            values: { colorway: 'orbital_white', accentColor: '', strutSpan: 1.0, hasPyroPack: true, deployAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stealth Strut',
            values: { colorway: 'stealth_carbon', accentColor: '', strutSpan: 0.85, hasPyroPack: false, deployAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Booster Decoupler',
            values: { colorway: 'hazard_titan', accentColor: '', strutSpan: 1.25, hasPyroPack: true, deployAmount: 0.3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Pyro Separation',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', strutSpan: 1.05, hasPyroPack: true, deployAmount: 0.8, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Mechanical Pusher',
            values: { colorway: 'hazard_titan', accentColor: '#FF9E2C', strutSpan: 1.15, hasPyroPack: false, deployAmount: 0.0, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['booster_fuel_tank_core', 'orbital_docking_collar', 'cryo_umbilical_manifold', 'rcs_thruster_quad_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'hazard_titan', 'stealth_carbon'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const strutSpan = clamp(options.strutSpan, 0.85, 1.25, 1.0);
    const hasPyroPack = options.hasPyroPack !== undefined ? Boolean(options.hasPyroPack) : true;
    const deployAmount = clamp(options.deployAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, strutSpan, hasPyroPack, deployAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: { shell: '#DCE4EC', frame: '#3A414A', wheel: '#D4A24C', hazard: '#E88A1A', base: '#252A33', glow: '#00E5FF' },
        hazard_titan: { shell: '#7A8492', frame: '#2E343D', wheel: '#D4A24C', hazard: '#F2B705', base: '#20242C', glow: '#FF9E2C' },
        stealth_carbon: { shell: '#3E4552', frame: '#232830', wheel: '#B8C4D0', hazard: '#D94B3D', base: '#1B1F26', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfSpan = 0.62 * strutSpan * S;
    const baseH = 0.14 * S;
    const axisY = baseH + 0.56 * S;
    const housingW = 0.54 * S;
    const housingH = 0.52 * S;
    const housingD = 0.44 * S;
    const breechX = -halfSpan + 0.38 * S;
    const maxStroke = 0.34 * S;
    const saddleLocalX = halfSpan - breechX;

    const L = strictLayout({
        S,
        strutSpan,
        hasPyroPack,
        deployAmount,
        halfSpan,
        baseW: (halfSpan * 2 + 0.44 * S),
        baseH,
        baseD: 0.78 * S,
        axisY,
        housingW,
        housingH,
        housingD,
        breechX,
        breechFrontZ: housingD * 0.5 + 0.045 * S,
        maxStroke,
        saddleLocalX,
        saddleH: 0.78 * S,
        saddleD: 0.56 * S,
        rWheel: 0.19 * S,
        rFlange: 0.12 * S,
        rPistonCyl: 0.044 * S,
        rPistonRod: 0.026 * S,
        rCanister: 0.095 * S,
        rDial: 0.082 * S,
        pistonAX: breechX + housingW * 0.36,
        pistonOffY: 0.145 * S,
        pistonOffZ: 0.115 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matBase = makeMat('mat_decoupler_base', 'stone_mineral', {
        color: pal.base, roughness: 0.86, metalness: 0.04
    });
    const matRubber = makeMat('mat_decoupler_rubber', 'secondary_trim', {
        color: '#22262E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matShell = makeMat('mat_decoupler_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.28, hdrMetalness: 0.46, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_decoupler_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matWheel = makeMat('mat_decoupler_wheel', 'metal_hardware', {
        color: pal.wheel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matChrome = makeMat('mat_decoupler_chrome', 'metal_hardware', {
        color: '#CFD9E3', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
    });
    const matHazard = makeMat('mat_decoupler_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.48, metalness: 0.14
    });
    const matGlow = makeMat('mat_decoupler_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_decoupler_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        const stripeW = 28;
        for (let i = -h; i < w + h; i += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + stripeW, 0);
            ctx2d.lineTo(i + stripeW - 36, 42);
            ctx2d.lineTo(i - 36, 42);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 44px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('DEC-04 PYRO', w * 0.5, h * 0.56, w - 44);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('STAGE SEPARATION', w * 0.5, h * 0.80, w - 44);
    }, {
        width: 512, height: 256, roughness: 0.46, metalness: 0.08,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.25
    });

    const matDial = makeCanvasDecal('mat_decoupler_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t < 9; t++) {
            const ang = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = t >= 6 ? '#FF3B6B' : '#B8C4D0';
            ctx2d.lineWidth = 7;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.28, h * 0.5 + Math.sin(ang) * h * 0.28);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.37, h * 0.5 + Math.sin(ang) * h * 0.37);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.42);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_decoupler_shell) matByName.mat_decoupler_shell.color.set(p.shell);
        if (matByName.mat_decoupler_frame) matByName.mat_decoupler_frame.color.set(p.frame);
        if (matByName.mat_decoupler_wheel) matByName.mat_decoupler_wheel.color.set(p.wheel);
        if (matByName.mat_decoupler_hazard) matByName.mat_decoupler_hazard.color.set(p.hazard);
        if (matByName.mat_decoupler_base) matByName.mat_decoupler_base.color.set(p.base);
        if (matByName.mat_decoupler_glow) {
            matByName.mat_decoupler_glow.color.set(g);
            setDayEmissive(matByName.mat_decoupler_glow, g, 0.28);
            setNightEmissive(matByName.mat_decoupler_glow, g, 1.55);
        }
        if (matByName.mat_decoupler_dial) {
            setDayEmissive(matByName.mat_decoupler_dial, g, 0.22);
            setNightEmissive(matByName.mat_decoupler_dial, g, 1.15);
        }
        if (matByName.mat_decoupler_stencil) {
            setDayEmissive(matByName.mat_decoupler_stencil, '#000000', 0.0);
            setNightEmissive(matByName.mat_decoupler_stencil, g, 0.25);
        }
    });

    // ---- 1. Launch-Cradle Test Plinth & Isolation Pads ----
    const basePlinth = markNamedPart(makeMesh(
        'decoupler_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, smooth, 0.96)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const padGeo = makeRoundedBox(0.22 * S, 0.036 * S, 0.20 * S, 0.010 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.052 * S, 0.038 * S, 0.052 * S, 0.009 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`decoupler_iso_pad_${tag}`, padGeo, matRubber);
            pad.position.set(sx * (L.baseW * 0.40), L.baseH + 0.014 * S, sz * (L.baseD * 0.34));
            const bolt = makeMesh(`decoupler_anchor_bolt_${tag}`, boltGeo, matWheel);
            bolt.position.set(sx * (L.baseW * 0.40), L.baseH + 0.044 * S, sz * (L.baseD * 0.34));
            animGroup.add(pad, bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    const cradlePillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.32 * S, 0.34 * S, 0.022 * S, 2, smooth));
    const cradleLeft = makeMesh('decoupler_cradle_pillar_core', cradlePillarGeo, matFrame);
    cradleLeft.position.set(L.breechX, L.baseH + 0.15 * S, 0);
    animGroup.add(cradleLeft);
    cradlePillarGeo.dispose();

    const guideRailBaseGeo = makeRoundedBox(L.halfSpan * 1.45, 0.065 * S, 0.24 * S, 0.014 * S, 2, smooth);
    const guideRailBase = makeMesh('decoupler_slide_bed', guideRailBaseGeo, matFrame);
    guideRailBase.position.set(0.06 * S, L.baseH + 0.03 * S, 0);
    animGroup.add(guideRailBase);
    guideRailBaseGeo.dispose();

    // ---- 2. Core-Stage Curved Mounting Saddle (-X) ----
    const saddleCurvePts = [
        [-0.08 * S, -L.saddleD * 0.50],
        [0.03 * S, -L.saddleD * 0.44],
        [0.09 * S, -L.saddleD * 0.18],
        [0.09 * S, L.saddleD * 0.18],
        [0.03 * S, L.saddleD * 0.44],
        [-0.08 * S, L.saddleD * 0.50],
        [-0.14 * S, L.saddleD * 0.38],
        [-0.05 * S, L.saddleD * 0.14],
        [-0.05 * S, -L.saddleD * 0.14],
        [-0.14 * S, -L.saddleD * 0.38]
    ];
    const coreSaddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddleCurvePts, L.saddleH, 0.016 * S, { axis: 'z', bevelSegments: 2 }));
    const coreSaddle = markNamedPart(makeMesh('decoupler_core_saddle', coreSaddleGeo, matShell));
    coreSaddle.rotation.x = Math.PI * 0.5;
    coreSaddle.position.set(-L.halfSpan, L.axisY, 0);
    animGroup.add(coreSaddle);
    coreSaddleGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [L.rFlange * 1.15, 0],
        [L.rFlange * 1.15, 0.038 * S],
        [L.rFlange * 0.85, 0.038 * S],
        [L.rFlange * 0.85, 0.12 * S],
        [0, 0.12 * S]
    ], 14);
    const corePort = markNamedPart(makeMesh('decoupler_core_port_flange', flangeGeo, matFrame));
    corePort.rotation.z = Math.PI * 0.5;
    corePort.position.set(-L.halfSpan - 0.01 * S, L.axisY, 0);
    animGroup.add(corePort);

    for (const sy of [-1, 1]) {
        const gusset = makeStrutBetween(
            `decoupler_core_gusset_${sy > 0 ? 'top' : 'bot'}`,
            [-L.halfSpan + 0.04 * S, L.axisY + sy * 0.29 * S, 0],
            [L.breechX - L.housingW * 0.34, L.axisY + sy * 0.18 * S, 0],
            [0.036 * S, 0.036 * S],
            matFrame,
            { embed: 0.025 * S, parent: animGroup }
        );
        gusset.visible = true;
    }

    // ---- 3. Central Separation Breech Housing & 4-View Details ----
    const housing = markNamedPart(makeMesh(
        'decoupler_breech_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.036 * S, 2, smooth)),
        matShell
    ));
    housing.position.set(L.breechX, L.axisY, 0);
    animGroup.add(housing);

    const topBay = makeMesh(
        'decoupler_top_conduit_bay',
        makeRecessedPanel(L.housingW * 0.78, 0.075 * S, L.housingD * 0.72, 0.038 * S, 0.045 * S, 0.010 * S, { upAxis: '+y' }),
        matFrame
    );
    topBay.position.set(L.breechX, L.axisY + L.housingH * 0.5 + 0.022 * S, 0);
    animGroup.add(topBay);

    const stencilPlate = makeMesh(
        'decoupler_front_plate',
        makeRoundedBox(0.32 * S, 0.15 * S, 0.024 * S, 0.008 * S, 1, 2.5),
        matFrame
    );
    stencilPlate.position.set(L.breechX, L.axisY - 0.155 * S, L.housingD * 0.5 + 0.008 * S);
    animGroup.add(stencilPlate);
    mountSurfaceDecal('decoupler_hazard_stencil', stencilPlate, matStencil, [0.29 * S, 0.13 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const finGeo = makeRoundedBox(L.housingW * 0.76, 0.028 * S, 0.068 * S, 0.007 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`decoupler_rear_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(L.breechX, L.axisY - 0.16 * S + f * 0.105 * S, -L.housingD * 0.5 - 0.026 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    for (const sy of [-1, 1]) {
        const tubeGeo = makeTaperedTube([
            [L.breechX - 0.16 * S, L.axisY + sy * 0.18 * S, -L.housingD * 0.44],
            [L.breechX, L.axisY + sy * 0.21 * S, -L.housingD * 0.58],
            [L.breechX + 0.16 * S, L.axisY + sy * 0.18 * S, -L.housingD * 0.44]
        ], 0.022 * S, 10, 8);
        animGroup.add(makeMesh(`decoupler_rear_manifold_${sy > 0 ? 'top' : 'bot'}`, tubeGeo, matChrome));
        tubeGeo.dispose();
    }

    // ---- 4. Rotary Breech Lock Wheel (rotary_mechanism core) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.breechX, L.axisY + 0.045 * S, L.breechFrontZ], {
        role: 'breech_lock_wheel',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(10, L.rWheel, L.rWheel * 0.80, 0.44),
        0.056 * S,
        0.009 * S,
        { axis: 'z', bevelSegments: 1 }
    ));
    rotorPivot.add(markNamedPart(makeMesh('decoupler_lock_cog', cogGeo, matWheel)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.05 * S],
        [0.068 * S, -0.05 * S],
        [0.068 * S, 0.048 * S],
        [0.042 * S, 0.062 * S],
        [0, 0.062 * S]
    ], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('decoupler_lock_hub', hubGeo, matFrame));
    hubGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rWheel * 1.48, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.6);
    const spA = makeMesh('decoupler_lock_spoke_a', spokeGeo, matFrame);
    spA.position.set(0, 0, 0.022 * S);
    const spB = makeMesh('decoupler_lock_spoke_b', spokeGeo, matFrame);
    spB.position.set(0, 0, 0.022 * S);
    spB.rotation.z = Math.PI * 0.5;
    rotorPivot.add(spA, spB);
    spokeGeo.dispose();

    const ledRingGeo = new THREE.TorusGeometry(0.052 * S, 0.010 * S, 8, 16);
    const ledRing = makeMesh('decoupler_lock_led_ring', ledRingGeo, matGlow, false);
    ledRing.position.set(0, 0, 0.052 * S);
    rotorPivot.add(ledRing);
    ledRingGeo.dispose();

    // ---- 5. Prismatic Separation Pusher & Booster Saddle (+X) ----
    const pusherPivot = markNamedPart(mountPivotAtLocal('pusher_slide_pivot', animGroup, [L.breechX, L.axisY, 0], {
        role: 'decoupler_slide',
        kind: 'prismatic_slide',
        axes: ['x'],
        limitsMeters: { x: [0, L.maxStroke] },
        defaultOpenRatio: L.deployAmount
    }));
    const pusherOffset = makeOffsetGroup(pusherPivot, 'pusher_offset', {
        rot: [0, 0, 0],
        pos: [L.deployAmount * L.maxStroke, 0, 0]
    });

    const boosterSaddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddleCurvePts, L.saddleH, 0.016 * S, { axis: 'z', bevelSegments: 2 }));
    const boosterSaddle = markNamedPart(makeMesh('decoupler_booster_saddle', boosterSaddleGeo, matShell));
    boosterSaddle.rotation.x = Math.PI * 0.5;
    boosterSaddle.rotation.z = Math.PI;
    boosterSaddle.position.set(L.saddleLocalX, 0, 0);
    pusherOffset.add(boosterSaddle);
    boosterSaddleGeo.dispose();

    const boosterPort = markNamedPart(makeMesh('decoupler_booster_port_flange', flangeGeo, matFrame));
    boosterPort.rotation.z = -Math.PI * 0.5;
    boosterPort.position.set(L.saddleLocalX + 0.01 * S, 0, 0);
    pusherOffset.add(boosterPort);
    flangeGeo.dispose();

    const bumperGeo = makeRoundedBox(0.07 * S, 0.14 * S, L.saddleD * 0.78, 0.014 * S, 2, 2.5);
    for (const sy of [-1, 1]) {
        const bumper = makeMesh(`decoupler_hazard_bumper_${sy > 0 ? 'top' : 'bot'}`, bumperGeo, matHazard);
        bumper.position.set(L.saddleLocalX - 0.075 * S, sy * 0.24 * S, 0);
        pusherOffset.add(bumper);
    }
    bumperGeo.dispose();

    const pusherBlock = makeMesh(
        'decoupler_pusher_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.44 * S, 0.34 * S, 0.022 * S, 2, smooth)),
        matFrame
    );
    pusherBlock.position.set(L.saddleLocalX - 0.13 * S, 0, 0);
    pusherOffset.add(pusherBlock);

    const guideRodGeo = makeLatheProfile([
        [0, 0],
        [0.030 * S, 0],
        [0.030 * S, L.saddleLocalX + L.maxStroke * 0.4],
        [0, L.saddleLocalX + L.maxStroke * 0.4]
    ], 12);
    const guideRod = makeMesh('decoupler_center_guide_rod', guideRodGeo, matChrome);
    guideRod.rotation.z = Math.PI * 0.5;
    guideRod.position.set(L.saddleLocalX - 0.10 * S, 0, 0);
    pusherOffset.add(guideRod);
    guideRodGeo.dispose();

    // Articulated upper & lower capture jaws on booster saddle
    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.055 * S, 0.14 * S, 0.012 * S, 2, 2.5));
    const knuckleGeo = new THREE.CylinderGeometry(0.034 * S, 0.034 * S, 0.18 * S, 10);
    knuckleGeo.rotateX(Math.PI * 0.5);
    for (const sy of [-1, 1]) {
        const tag = sy > 0 ? 'top' : 'bot';
        const jawPivot = markNamedPart(mountPivotAtLocal(`jaw_${tag}_pivot`, pusherOffset, [L.saddleLocalX - 0.05 * S, sy * (L.saddleH * 0.44), 0], {
            role: 'capture_jaw',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: sy > 0 ? [0, 35] : [-35, 0] }
        }));
        const jawOffset = makeOffsetGroup(jawPivot, `jaw_${tag}_offset`, {
            rot: [0, 0, sy * L.deployAmount * 0.45],
            pos: [0, 0, 0]
        });
        jawOffset.add(makeMesh(`decoupler_jaw_knuckle_${tag}`, knuckleGeo, matWheel));
        const jawArm = makeMesh(`decoupler_jaw_arm_${tag}`, jawGeo, matHazard);
        jawArm.position.set(0.075 * S, sy * 0.025 * S, 0);
        jawOffset.add(jawArm);
    }
    jawGeo.dispose();
    knuckleGeo.dispose();

    // ---- 6. Coupled Telescoping Ejection Pistons (look_at_pair) ----
    for (const sy of [-1, 1]) {
        const tag = sy > 0 ? 'upper' : 'lower';
        buildTelescopingPiston(
            `ejection_piston_${tag}`,
            animGroup,
            [L.pistonAX, L.axisY + sy * L.pistonOffY, sy > 0 ? L.pistonOffZ : -L.pistonOffZ],
            pusherOffset,
            [L.saddleLocalX - 0.14 * S, sy * L.pistonOffY, sy > 0 ? L.pistonOffZ : -L.pistonOffZ],
            [L.rPistonCyl, L.rPistonRod],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.022 * S, overlapRatio: 0.38, maxStrokeRatio: 0.95 }
        );
    }

    // ---- 7. Conditional Dorsal Pyrotechnic Pack (Hero Asymmetry) ----
    if (L.hasPyroPack) {
        const pyroY = L.axisY + L.housingH * 0.5 + 0.095 * S;
        const pyroX = L.breechX - 0.06 * S;
        const pyroZ = 0.035 * S;

        const canisterGeo = makeLatheProfile([
            [0, -0.17 * S],
            [L.rCanister * 0.72, -0.17 * S],
            [L.rCanister, -0.13 * S],
            [L.rCanister, 0.13 * S],
            [L.rCanister * 0.72, 0.17 * S],
            [0, 0.17 * S]
        ], 14);
        const canister = markNamedPart(makeMesh('decoupler_pyro_canister', canisterGeo, matHazard));
        canister.rotation.z = Math.PI * 0.5;
        canister.position.set(pyroX, pyroY, pyroZ);
        animGroup.add(canister);
        canisterGeo.dispose();

        const strapGeo = new THREE.TorusGeometry(L.rCanister + 0.008 * S, 0.012 * S, 8, 16);
        strapGeo.rotateY(Math.PI * 0.5);
        for (const sx of [-0.085 * S, 0.085 * S]) {
            const strap = makeMesh(`decoupler_pyro_strap_${sx > 0 ? 'f' : 'b'}`, strapGeo, matFrame);
            strap.position.set(pyroX + sx, pyroY, pyroZ);
            animGroup.add(strap);
        }
        strapGeo.dispose();

        const cableGeo = makeTaperedTube([
            [pyroX + 0.15 * S, pyroY, pyroZ],
            [pyroX + 0.24 * S, pyroY - 0.02 * S, pyroZ - 0.09 * S],
            [L.breechX + 0.16 * S, L.axisY + L.housingH * 0.46, -0.10 * S]
        ], 0.018 * S, 10, 8);
        animGroup.add(makeMesh('decoupler_pyro_umbilical', cableGeo, matRubber));
        cableGeo.dispose();

        const dialBezelGeo = makeLatheProfile([
            [0, 0],
            [L.rDial, 0],
            [L.rDial, 0.036 * S],
            [L.rDial * 0.88, 0.042 * S],
            [0, 0.042 * S]
        ], 16);
        const dialBezel = markNamedPart(makeMesh('decoupler_pressure_bezel', dialBezelGeo, matWheel));
        dialBezel.rotation.x = Math.PI * 0.5;
        dialBezel.position.set(L.breechX + 0.16 * S, L.axisY + L.housingH * 0.5 + 0.09 * S, 0.06 * S);
        animGroup.add(dialBezel);
        dialBezelGeo.dispose();

        mountSurfaceDecal('decoupler_pressure_dial', dialBezel, matDial, [L.rDial * 1.56, L.rDial * 1.56], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const beaconBaseGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.056 * S, 0.032 * S], [0.042 * S, 0.050 * S], [0, 0.050 * S]
        ], 10);
        const beaconBase = makeMesh('decoupler_arming_beacon_base', beaconBaseGeo, matFrame);
        beaconBase.position.set(pyroX - 0.14 * S, pyroY + L.rCanister - 0.01 * S, pyroZ - 0.02 * S);
        const beaconDome = makeMesh('decoupler_arming_beacon', new THREE.SphereGeometry(0.044 * S, 10, 8), matGlow, false);
        beaconDome.position.set(pyroX - 0.14 * S, pyroY + L.rCanister + 0.042 * S, pyroZ - 0.02 * S);
        animGroup.add(beaconBase, beaconDome);
        beaconBaseGeo.dispose();
    } else {
        const hatchCover = makeMesh(
            'decoupler_dorsal_service_hatch',
            bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.048 * S, 0.24 * S, 0.012 * S, 2, 2.5)),
            matShell
        );
        hatchCover.position.set(L.breechX, L.axisY + L.housingH * 0.5 + 0.045 * S, 0);
        const miniLed = makeMesh('decoupler_status_led', new THREE.SphereGeometry(0.034 * S, 10, 8), matGlow, false);
        miniLed.position.set(L.breechX - 0.11 * S, L.axisY + L.housingH * 0.5 + 0.072 * S, 0.06 * S);
        animGroup.add(hatchCover, miniLed);
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.halfSpan - 0.12 * S, L.axisY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', pusherOffset, [L.saddleLocalX + 0.12 * S, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [L.breechX, L.axisY + L.housingH * 0.5 + 0.08 * S, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(animGroup, { name: 'col_decoupler_core', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(pusherOffset, { name: 'col_decoupler_pusher', type: 'box', parentNode: pusherOffset, layer: 'mechanism' });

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