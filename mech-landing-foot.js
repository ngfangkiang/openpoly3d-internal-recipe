// Asset: mech_landing_foot | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Hydraulic orbital mech landing foot with articulated stabilizer toes, slew-gear ring, and telescoping ankle shock dampers.

export const meta = {
    id: 'mech_landing_foot',
    name: 'Mech Landing Foot',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['mech', 'landing_foot', 'hydraulic', 'space', 'machinery', 'industrial', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'hazard_industrial', 'tactical_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        toeSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasSideStabilizers: { type: 'boolean', group: 'structure', default: true },
        hasShinGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Lander Foot',
            values: { colorway: 'orbital_white', accentColor: '', toeSpread: 1.0, hasSideStabilizers: true, hasShinGuard: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Recon Foot',
            values: { colorway: 'tactical_olive', accentColor: '', toeSpread: 0.85, hasSideStabilizers: false, hasShinGuard: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Siege Foot',
            values: { colorway: 'hazard_industrial', accentColor: '', toeSpread: 1.2, hasSideStabilizers: true, hasShinGuard: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Beacon Landing',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', toeSpread: 1.05, hasSideStabilizers: true, hasShinGuard: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Industrial Stripped',
            values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', toeSpread: 1.1, hasSideStabilizers: false, hasShinGuard: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['mech_hydraulic_shin', 'orbital_lander_thruster', 'mech_servo_knee_joint', 'hangar_umbilical_coupler'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'hazard_industrial', 'tactical_olive'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const toeSpread = clamp(options.toeSpread, 0.85, 1.2, 1.0);
    const hasSideStabilizers = options.hasSideStabilizers !== undefined ? Boolean(options.hasSideStabilizers) : true;
    const hasShinGuard = options.hasShinGuard !== undefined ? Boolean(options.hasShinGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, toeSpread, hasSideStabilizers, hasShinGuard, nightMode, scale: S });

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
        orbital_white: { armor: '#DCE4EC', frame: '#3A414A', gear: '#D4A24C', rubber: '#252932', glow: '#00E5FF' },
        hazard_industrial: { armor: '#D99B26', frame: '#323842', gear: '#B8C4D0', rubber: '#22262E', glow: '#FF9E2C' },
        tactical_olive: { armor: '#556B4E', frame: '#2E343B', gear: '#BFA05A', rubber: '#20242A', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = roleProfile.smoothness || 2.35;
    const bevelSeg = Math.max(2, roleProfile.bevelSegments || 2);

    const L = strictLayout({
        S,
        toeSpread,
        soleH: 0.085 * S,
        plinthH: 0.24 * S,
        rHub: 0.44 * S,
        rGear: 0.36 * S,
        slewRingY: 0.36 * S,
        slewY: 0.46 * S,
        anklePitchY: 0.28 * S,
        couplerH: 0.42 * S,
        rCoupler: 0.22 * S,
        rPistonCyl: 0.056 * S,
        rPistonRod: 0.032 * S,
        toeLen: 0.56 * S * toeSpread,
        toeW: 0.26 * S,
        toeH: 0.17 * S,
        rAccum: 0.068 * S,
        rGauge: 0.062 * S
    });

    const matArmor = makeMat('mat_foot_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.32, hdrMetalness: 0.62,
        microKind: 'panel_lines', aoMode: 'cool'
    });
    const matArmorSpin = makeMat('mat_foot_armor_spin', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.32, hdrMetalness: 0.62,
        microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matFrame = makeMat('mat_foot_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'metal'
    });
    const matFrameSpin = makeMat('mat_foot_frame_spin', 'metal_hardware', {
        color: pal.frame, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'metal', aoAxis: 'radial_y'
    });
    const matGear = makeMat('mat_foot_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_foot_chrome', 'metal_hardware', {
        color: '#D8E2EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94,
        aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_foot_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.03, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_foot_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_foot_armor) matByName.mat_foot_armor.color.set(p.armor);
        if (matByName.mat_foot_armor_spin) matByName.mat_foot_armor_spin.color.set(p.armor);
        if (matByName.mat_foot_frame) matByName.mat_foot_frame.color.set(p.frame);
        if (matByName.mat_foot_frame_spin) matByName.mat_foot_frame_spin.color.set(p.frame);
        if (matByName.mat_foot_gear) matByName.mat_foot_gear.color.set(p.gear);
        if (matByName.mat_foot_rubber) matByName.mat_foot_rubber.color.set(p.rubber);
        if (matByName.mat_foot_beacon) {
            matByName.mat_foot_beacon.color.set(g);
            setDayEmissive(matByName.mat_foot_beacon, g, 0.28);
            setNightEmissive(matByName.mat_foot_beacon, g, 1.55);
        }
    });

    // ---- 1. Grounded Central Armored Sole Plinth & Traction Treads ----
    const soleCore = markNamedPart(makeMesh(
        'foot_rubber_sole',
        makeRoundedBox(L.rHub * 1.92, L.soleH, L.rHub * 1.92, 0.024 * S, bevelSeg, smooth),
        matRubber
    ));
    soleCore.position.set(0, L.soleH * 0.5, 0);
    animGroup.add(soleCore);

    const treadGeo = makeRoundedBox(0.18 * S, 0.045 * S, 0.28 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tread = makeMesh(`foot_tread_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, treadGeo, matRubber);
            tread.position.set(sx * L.rHub * 0.62, 0.023 * S, sz * L.rHub * 0.62);
            animGroup.add(tread);
        }
    }
    treadGeo.dispose();

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(a) * L.rHub * 1.02, Math.sin(a) * L.rHub * 1.02]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.028 * S, { axis: 'y', bevelSegments: bevelSeg }));
    const centralPlinth = markNamedPart(makeMesh('foot_central_plinth', plinthGeo, matArmor));
    centralPlinth.position.set(0, L.soleH + L.plinthH * 0.5 - 0.012 * S, 0);
    animGroup.add(centralPlinth);
    plinthGeo.dispose();

    const lowerCollarGeo = makeLatheProfile([
        [0, 0], [L.rHub * 0.90, 0], [L.rHub * 0.88, 0.05 * S],
        [L.rHub * 0.78, 0.09 * S], [L.rHub * 0.78, 0.14 * S], [0, 0.14 * S]
    ], 16);
    const lowerCollar = markNamedPart(makeMesh('foot_shock_collar', lowerCollarGeo, matFrame));
    lowerCollar.position.set(0, L.soleH + L.plinthH - 0.02 * S, 0);
    animGroup.add(lowerCollar);
    lowerCollarGeo.dispose();

    const ribGeo = makeRoundedBox(0.065 * S, 0.14 * S, 0.14 * S, 0.012 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`foot_collar_rib_${i + 1}`, ribGeo, matFrame);
        rib.position.set(Math.cos(ang) * L.rHub * 0.82, L.soleH + L.plinthH * 0.52, Math.sin(ang) * L.rHub * 0.82);
        rib.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // ---- 2. Articulated Landing Toes (Front-Left, Front-Right, Rear Heel) ----
    const buildToe = (namePrefix, pivotPos, yawRad, toeLength, toeWidth, clampRad) => {
        const toePivot = markNamedPart(mountPivotAtLocal(`${namePrefix}_pivot`, animGroup, pivotPos, {
            role: 'landing_toe', order: 'YXZ', axes: ['x'], limitsDeg: { x: [-22, 18] }
        }));
        const toeFrame = makeOffsetGroup(toePivot, `${namePrefix}_offset`, { rot: [clampRad, yawRad, 0] });

        const knuckleGeo = makeLatheProfile([
            [0, -toeWidth * 0.42], [0.068 * S, -toeWidth * 0.42],
            [0.068 * S, toeWidth * 0.42], [0, toeWidth * 0.42]
        ], 12);
        knuckleGeo.rotateZ(Math.PI * 0.5);
        toeFrame.add(makeMesh(`${namePrefix}_knuckle`, knuckleGeo, matFrame));
        knuckleGeo.dispose();

        const padH = 0.072 * S;
        const rubberPad = makeMesh(
            `${namePrefix}_sole_pad`,
            makeRoundedBox(toeWidth * 1.04, padH, toeLength * 0.92, 0.016 * S, 1, 2.5),
            matRubber
        );
        rubberPad.position.set(0, -pivotPos[1] + padH * 0.5, toeLength * 0.46);
        toeFrame.add(rubberPad);

        const armorGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            toeWidth * 0.96, L.toeH, toeLength * 0.86, 0.026 * S, bevelSeg, smooth, 0.86
        ));
        const armorMesh = markNamedPart(makeMesh(`${namePrefix}_armor`, armorGeo, matArmor));
        armorMesh.position.set(0, -pivotPos[1] + padH + L.toeH * 0.42, toeLength * 0.44);
        toeFrame.add(armorMesh);
        armorGeo.dispose();

        const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            toeWidth * 0.72, 0.11 * S, 0.14 * S, 0.018 * S, 1, 2.4, 0.74
        ));
        const cleat = makeMesh(`${namePrefix}_anchor_cleat`, cleatGeo, matFrame);
        cleat.position.set(0, -pivotPos[1] + 0.062 * S, toeLength * 0.88);
        toeFrame.add(cleat);
        cleatGeo.dispose();

        const capGeo = makeLatheProfile([[0, -0.024 * S], [0.044 * S, -0.024 * S], [0.044 * S, 0.024 * S], [0, 0.024 * S]], 8);
        capGeo.rotateZ(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const cap = makeMesh(`${namePrefix}_bolt_${sgn > 0 ? 'l' : 'r'}`, capGeo, matGear);
            cap.position.set(sgn * toeWidth * 0.46, 0, 0);
            toeFrame.add(cap);
        }
        capGeo.dispose();

        makeStrutBetween(
            `${namePrefix}_actuator_link`,
            [0, 0.10 * S, -0.04 * S],
            [0, -pivotPos[1] + padH + L.toeH * 0.72, toeLength * 0.52],
            [0.028 * S, 0.024 * S],
            matFrame,
            { embed: 0.018 * S, parent: toeFrame }
        );

        return toePivot;
    };

    const frontSpreadX = 0.25 * S * toeSpread;
    buildToe('toe_front_l', [frontSpreadX, 0.18 * S, L.rHub * 0.86], 0.34, L.toeLen, L.toeW, 0.0);
    buildToe('toe_front_r', [-frontSpreadX, 0.18 * S, L.rHub * 0.86], -0.34, L.toeLen, L.toeW, 0.0);
    buildToe('toe_rear', [0, 0.18 * S, -L.rHub * 0.86], Math.PI, L.toeLen * 0.94, L.toeW * 1.12, 0.0);

    // ---- 3. Optional Lateral Stabilizer Outriggers (Structure Knob) ----
    if (hasSideStabilizers) {
        const stabArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S * toeSpread, 0.12 * S, 0.18 * S, 0.020 * S, bevelSeg, smooth));
        const stabPadGeo = makeRoundedBox(0.22 * S, 0.068 * S, 0.26 * S, 0.016 * S, 1, 2.5);
        const stabCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.08 * S, 0.20 * S, 0.016 * S, 1, 2.4, 0.84));
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const outX = sgn * (L.rHub * 0.88 + 0.14 * S * toeSpread);
            const arm = markNamedPart(makeMesh(`foot_side_stab_arm_${sideTag}`, stabArmGeo, matFrame));
            arm.position.set(sgn * (L.rHub * 0.82 + 0.06 * S * toeSpread), 0.15 * S, 0);
            const pad = makeMesh(`foot_side_stab_sole_${sideTag}`, stabPadGeo, matRubber);
            pad.position.set(outX + sgn * 0.10 * S, 0.034 * S, 0);
            const cap = makeMesh(`foot_side_stab_cap_${sideTag}`, stabCapGeo, matArmor);
            cap.position.set(outX + sgn * 0.10 * S, 0.098 * S, 0);
            animGroup.add(arm, pad, cap);
        }
        stabArmGeo.dispose();
        stabPadGeo.dispose();
        stabCapGeo.dispose();
    }

    // ---- 4. Stationary Lower Manifold, Pressure Gauge, Asymmetric Accumulator & Beacon ----
    const manifoldGeo = makeRecessedPanel(0.28 * S, 0.17 * S, 0.12 * S, 0.024 * S, 0.022 * S, 0.012 * S, { upAxis: '+z' });
    const manifold = markNamedPart(makeMesh('foot_hydraulic_manifold', manifoldGeo, matFrame));
    manifold.position.set(0, L.soleH + 0.12 * S, L.rHub * 0.94);
    animGroup.add(manifold);
    manifoldGeo.dispose();

    const matGauge = makeCanvasDecal('mat_foot_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, -Math.PI * 0.25, Math.PI * 0.2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.26);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('foot_pressure_gauge', manifold, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', offsetUV: [-0.055 * S, 0],
        surfaceOffset: 0.0045 * S, insideRecess: true, recessDepth: 0.022 * S, parent: animGroup
    });

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.90, 0.009 * S, 8, 16);
    const gaugeRim = makeMesh('foot_gauge_bezel', gaugeRimGeo, matGear);
    gaugeRim.position.set(-0.055 * S, L.soleH + 0.12 * S, L.rHub * 0.94 + 0.045 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const manifoldLed = makeMesh('foot_manifold_led', makeRoundedBox(0.055 * S, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.5), matGlow, false);
    manifoldLed.position.set(0.068 * S, L.soleH + 0.12 * S, L.rHub * 0.94 + 0.044 * S);
    animGroup.add(manifoldLed);

    // Asymmetric Right-Flank Hydraulic Accumulator Canister + Hose (strictly below L.slewY)
    const accumGeo = makeLatheProfile([
        [0, -0.15 * S], [L.rAccum * 0.78, -0.15 * S], [L.rAccum, -0.11 * S],
        [L.rAccum, 0.11 * S], [L.rAccum * 0.78, 0.15 * S], [0, 0.15 * S]
    ], 14);
    accumGeo.rotateX(Math.PI * 0.5);
    const accumCanister = markNamedPart(makeMesh('foot_hydraulic_accumulator', accumGeo, matGear));
    accumCanister.position.set(-L.rHub * 0.98, L.soleH + 0.17 * S, -0.16 * S);
    animGroup.add(accumCanister);
    accumGeo.dispose();

    const hoseGeo = makeTaperedTube([
        [-L.rHub * 0.96, L.soleH + 0.17 * S, -0.02 * S],
        [-L.rHub * 1.06, L.soleH + 0.15 * S, 0.18 * S],
        [-L.rHub * 0.76, L.soleH + 0.13 * S, L.rHub * 0.86]
    ], [0.020 * S, 0.020 * S, 0.020 * S], 14, 8);
    animGroup.add(makeMesh('foot_hydraulic_hose', hoseGeo, matRubber));
    hoseGeo.dispose();

    // Asymmetric Left-Flank Proximity Beacon Pod (strictly below L.slewY)
    const beaconPod = markNamedPart(makeMesh(
        'foot_beacon_pod',
        makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.055 * S], [0.054 * S, 0.08 * S], [0, 0.08 * S]], 12),
        matFrame
    ));
    beaconPod.position.set(L.rHub * 0.92, L.soleH + 0.21 * S, -0.18 * S);
    const beaconDome = makeMesh('foot_beacon_dome', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false);
    beaconDome.position.set(L.rHub * 0.92, L.soleH + 0.295 * S, -0.18 * S);
    animGroup.add(beaconPod, beaconDome);

    // Umbilical Pipe Ports (port_a Left, port_b Rear)
    const flangeGeo = makeLatheProfile([
        [0.052 * S, 0], [0.098 * S, 0], [0.098 * S, 0.028 * S],
        [0.074 * S, 0.028 * S], [0.074 * S, 0.11 * S], [0.052 * S, 0.11 * S]
    ], 12);
    const portAFlange = makeMesh('foot_port_a_flange', flangeGeo, matFrame);
    portAFlange.rotation.z = -Math.PI * 0.5;
    portAFlange.position.set(L.rHub * 0.92, L.soleH + 0.12 * S, 0.16 * S);
    const portBFlange = makeMesh('foot_port_b_flange', flangeGeo, matFrame);
    portBFlange.rotation.x = -Math.PI * 0.5;
    portBFlange.position.set(-0.24 * S, L.soleH + 0.14 * S, -L.rHub * 0.90);
    animGroup.add(portAFlange, portBFlange);
    flangeGeo.dispose();

    // ---- 5. Concentric Slew-Gear Ring (`gear_pivot`, radial_y AO) ----
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.slewRingY, 0], {
        role: 'slew_gear', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const slewCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(16, L.rGear, L.rGear * 0.84, 0.46), 0.085 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('foot_slew_gear', slewCogGeo, matGear)));
    slewCogGeo.dispose();

    const raceGeo = makeLatheProfile([
        [0, -0.055 * S], [L.rGear * 0.72, -0.055 * S], [L.rGear * 0.72, 0.055 * S], [0, 0.055 * S]
    ], 16);
    gearPivot.add(makeMesh('foot_slew_race', raceGeo, matFrameSpin));
    raceGeo.dispose();

    // ---- 6. Rotary Ankle Turntable (`turret_yaw_pivot`, 360 deg unobstructed) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'ankle_turntable', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const yokeBaseGeo = makeLatheProfile([
        [0, -0.04 * S], [0.33 * S, -0.04 * S], [0.35 * S, 0.04 * S],
        [0.31 * S, 0.11 * S], [0, 0.11 * S]
    ], 16);
    turretYawPivot.add(markNamedPart(makeMesh('foot_turntable_deck', yokeBaseGeo, matFrameSpin)));
    yokeBaseGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.30 * S, 0.30 * S, 0.020 * S, bevelSeg, smooth, 0.86));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`foot_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmorSpin);
        cheek.position.set(sgn * 0.185 * S, 0.19 * S, 0);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    const finGeo = makeRoundedBox(0.24 * S, 0.026 * S, 0.065 * S, 0.007 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`foot_yoke_cooling_fin_${f + 1}`, finGeo, matFrameSpin);
        fin.position.set(0, 0.09 * S + f * 0.055 * S, -0.18 * S);
        turretYawPivot.add(fin);
    }
    finGeo.dispose();

    const sideLedGeo = makeRoundedBox(0.018 * S, 0.075 * S, 0.028 * S, 0.005 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const led = makeMesh(`foot_yoke_status_led_${sgn > 0 ? 'l' : 'r'}`, sideLedGeo, matGlow, false);
        led.position.set(sgn * 0.236 * S, 0.22 * S, 0.04 * S);
        turretYawPivot.add(led);
    }
    sideLedGeo.dispose();

    // ---- 7. Articulated Ankle Pitch Column & Telescoping Hydraulic Shock Dampers ----
    const anklePitchPivot = markNamedPart(mountPivotAtLocal('ankle_pitch_pivot', turretYawPivot, [0, L.anklePitchY, 0], {
        role: 'ankle_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-24, 24] }
    }));

    const axlePinGeo = makeLatheProfile([
        [0, -0.255 * S], [0.062 * S, -0.255 * S], [0.062 * S, 0.255 * S], [0, 0.255 * S]
    ], 12);
    axlePinGeo.rotateZ(Math.PI * 0.5);
    anklePitchPivot.add(makeMesh('foot_ankle_trunnion_pin', axlePinGeo, matGear));
    axlePinGeo.dispose();

    const colGeo = makeLatheProfile([
        [0, -0.05 * S], [0.135 * S, -0.05 * S], [0.135 * S, 0.14 * S],
        [0.165 * S, 0.19 * S], [0.165 * S, 0.30 * S], [L.rCoupler, 0.33 * S],
        [L.rCoupler, L.couplerH], [0.145 * S, L.couplerH], [0.145 * S, L.couplerH - 0.045 * S], [0, L.couplerH - 0.045 * S]
    ], 16);
    anklePitchPivot.add(markNamedPart(makeMesh('foot_ankle_column', colGeo, matFrameSpin)));
    colGeo.dispose();

    const collarRingGeo = new THREE.TorusGeometry(0.185 * S, 0.022 * S, 8, 16);
    collarRingGeo.rotateX(Math.PI * 0.5);
    const collarRing = makeMesh('foot_coupler_ring', collarRingGeo, matGear);
    collarRing.position.set(0, L.couplerH - 0.03 * S, 0);
    anklePitchPivot.add(collarRing);
    collarRingGeo.dispose();

    const boltGeo = makeRoundedBox(0.036 * S, 0.028 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    for (let b = 0; b < 6; b++) {
        const ba = (b / 6) * Math.PI * 2;
        const bolt = makeMesh(`foot_coupler_bolt_${b + 1}`, boltGeo, matGear);
        bolt.position.set(Math.cos(ba) * L.rCoupler * 0.80, L.couplerH + 0.008 * S, Math.sin(ba) * L.rCoupler * 0.80);
        anklePitchPivot.add(bolt);
    }
    boltGeo.dispose();

    // Twin Coupled Hydraulic Shock Dampers (turret_yaw_pivot -> ankle_pitch_pivot)
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `ankle_damper_${sideTag}`,
            turretYawPivot,
            [sgn * 0.255 * S, 0.065 * S, -0.095 * S],
            anklePitchPivot,
            [sgn * 0.225 * S, L.couplerH - 0.075 * S, -0.055 * S],
            [L.rPistonCyl, L.rPistonRod],
            { cylinder: matFrameSpin, rod: matChrome },
            { embed: 0.02 * S, overlapRatio: 0.48, maxStrokeRatio: 0.35 }
        );
    }

    // ---- 8. Optional Front Armored Shin-Deflector Shield (Structure Knob) ----
    if (hasShinGuard) {
        const shinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.34 * S, 0.075 * S, 0.020 * S, bevelSeg, smooth, 1.12));
        const shinPlate = markNamedPart(makeMesh('foot_shin_deflector', shinGeo, matArmorSpin));
        shinPlate.position.set(0, 0.24 * S, 0.185 * S);
        shinPlate.rotation.x = -0.16;
        anklePitchPivot.add(shinPlate);
        shinGeo.dispose();

        const browGeo = makeRoundedBox(0.28 * S, 0.048 * S, 0.095 * S, 0.012 * S, 1, 2.4);
        const brow = makeMesh('foot_shin_brow', browGeo, matFrameSpin);
        brow.position.set(0, 0.40 * S, 0.16 * S);
        anklePitchPivot.add(brow);
        browGeo.dispose();

        const spotBar = makeMesh('foot_shin_spotlight', makeRoundedBox(0.18 * S, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.5), matGlow, false);
        spotBar.position.set(0, 0.35 * S, 0.215 * S);
        spotBar.rotation.x = -0.16;
        anklePitchPivot.add(spotBar);

        const matStencil = makeCanvasDecal('mat_foot_stencil', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#1E242E';
            ctx2d.fillRect(16, 16, w - 32, h - 32);
            ctx2d.fillStyle = '#E6A82E';
            for (let i = -2; i < 8; i++) {
                ctx2d.beginPath();
                ctx2d.moveTo(20 + i * 48, 22);
                ctx2d.lineTo(44 + i * 48, 22);
                ctx2d.lineTo(24 + i * 48, 68);
                ctx2d.lineTo(0 + i * 48, 68);
                ctx2d.closePath();
                ctx2d.fill();
            }
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 44px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('LND-04', w * 0.5, 146, w - 48);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText('HYD-LOCK', w * 0.5, 200, w - 48);
        }, { width: 256, height: 256 });

        mountSurfaceDecal('foot_shin_stencil', shinPlate, matStencil, [0.22 * S, 0.22 * S], {
            face: '+z', offsetUV: [0, -0.02 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: anklePitchPivot
        });
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [L.rHub * 1.04, L.soleH + 0.12 * S, 0.16 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-0.24 * S, L.soleH + 0.14 * S, -L.rHub * 1.02], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', anklePitchPivot, [0, L.couplerH, 0], [0, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_foot_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_ankle_turntable', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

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