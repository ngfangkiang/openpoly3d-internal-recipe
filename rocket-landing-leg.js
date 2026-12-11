// Asset: rocket_landing_leg | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Reusable Orbital Booster Articulated Landing Leg (16C_precision_machinery · rotary_mechanism)
// Features A-frame strut, telescoping oleo-pneumatic piston, gimbaled crush-core footpad & rotary winch drive.

export const meta = {
    id: 'rocket_landing_leg',
    name: 'Rocket Landing Leg',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hydraulic_actuator', 'pipe_ports'],
    sceneTags: ['rocket', 'landing_leg', 'aerospace', 'space_pack', 'hydraulic', 'machinery', 'booster'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'carbon_stealth', 'lunar_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        legSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasThermalShield: { type: 'boolean', group: 'structure', default: true },
        hasAuxThruster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Booster Deployed',
            values: { colorway: 'orbital_white', accentColor: '', legSpan: 1.0, hasThermalShield: true, hasAuxThruster: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bare Strut',
            values: { colorway: 'carbon_stealth', accentColor: '', legSpan: 0.85, hasThermalShield: false, hasAuxThruster: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Deep-Space Leg',
            values: { colorway: 'lunar_gold', accentColor: '', legSpan: 1.18, hasThermalShield: true, hasAuxThruster: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Pad Touchdown',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', legSpan: 1.05, hasThermalShield: true, hasAuxThruster: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stealth Skeletal Frame',
            values: { colorway: 'carbon_stealth', accentColor: '#FF9E2C', legSpan: 0.95, hasThermalShield: false, hasAuxThruster: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_booster_engine_bell', 'cryogenic_umbilical_tower', 'space_launch_flame_trench', 'lunar_lander_cargo_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'carbon_stealth', 'lunar_gold'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const legSpan = clamp(options.legSpan, 0.85, 1.2, 1.0);
    const hasThermalShield = options.hasThermalShield !== undefined ? Boolean(options.hasThermalShield) : true;
    const hasAuxThruster = options.hasAuxThruster !== undefined ? Boolean(options.hasAuxThruster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, legSpan, hasThermalShield, hasAuxThruster, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#DCE4EC', frame: '#3A414A', thermal: '#2B3038', gear: '#D4A24C', chrome: '#C8D4E0', rubber: '#23272F', glow: '#00E5FF' },
        carbon_stealth: { hull: '#383F4B', frame: '#252A33', thermal: '#1E222A', gear: '#B8C4D0', chrome: '#BAC6D2', rubber: '#1B1E24', glow: '#FF9E2C' },
        lunar_gold: { hull: '#D4A24C', frame: '#3B424D', thermal: '#463C32', gear: '#E5B962', chrome: '#D2DCE6', rubber: '#262A30', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        legSpan,
        plinthW: 1.24 * S,
        plinthH: 0.14 * S,
        plinthD: 0.86 * S,
        bulkheadZ: -0.58 * S,
        bulkheadW: 1.02 * S,
        bulkheadH: 2.24 * S,
        bulkheadD: 0.62 * S,
        hingeY: 0.56 * S,
        hingeZ: -0.26 * S,
        hingeHalfX: 0.34 * S,
        upperMountY: 2.08 * S,
        upperMountZ: -0.27 * S,
        legReach: 1.22 * S * legSpan,
        ankleY: 0.20 * S,
        rPad: 0.38 * S,
        rGear: 0.20 * S,
        rPistonCyl: 0.072 * S,
        rPistonRod: 0.044 * S,
        rStrut: 0.056 * S,
        rTank: 0.14 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matHull = makeMat('mat_leg_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.36, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_leg_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.80, microKind: 'carbon_weave'
    });
    const matThermal = makeMat('mat_leg_thermal', 'secondary_trim', {
        color: pal.thermal, roughness: 0.78, metalness: 0.08, microKind: 'panel_lines'
    });
    const matChrome = makeMat('mat_leg_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_leg_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_leg_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_leg_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_leg_hull) matByName.mat_leg_hull.color.set(p.hull);
        if (matByName.mat_leg_frame) matByName.mat_leg_frame.color.set(p.frame);
        if (matByName.mat_leg_thermal) matByName.mat_leg_thermal.color.set(p.thermal);
        if (matByName.mat_leg_chrome) matByName.mat_leg_chrome.color.set(p.chrome);
        if (matByName.mat_leg_gear) matByName.mat_leg_gear.color.set(p.gear);
        if (matByName.mat_leg_rubber) matByName.mat_leg_rubber.color.set(p.rubber);
        if (matByName.mat_leg_beacon) {
            matByName.mat_leg_beacon.color.set(g);
            setDayEmissive(matByName.mat_leg_beacon, g, 0.28);
            setNightEmissive(matByName.mat_leg_beacon, g, 1.55);
        }
    });

    // ---- 1. Booster Skirt Bulkhead & Ground Test Plinth ----
    const plinth = markNamedPart(makeMesh(
        'leg_test_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 2, L.smoothness),
        matRubber
    ));
    plinth.position.set(0, L.plinthH * 0.5, L.bulkheadZ);
    animGroup.add(plinth);

    const anchorBoltGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.056 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`leg_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matChrome);
            bolt.position.set(sx * (L.plinthW * 0.42), L.plinthH + 0.012 * S, L.bulkheadZ + sz * (L.plinthD * 0.38));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    const bulkhead = markNamedPart(makeMesh(
        'leg_booster_bulkhead',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bulkheadW, L.bulkheadH, L.bulkheadD, 0.05 * S, 2, L.smoothness)),
        matHull
    ));
    bulkhead.position.set(0, L.plinthH + L.bulkheadH * 0.5 - 0.02 * S, L.bulkheadZ);
    animGroup.add(bulkhead);

    const collarCrown = markNamedPart(makeMesh(
        'leg_interstage_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bulkheadW * 1.06, 0.14 * S, L.bulkheadD * 1.08, 0.028 * S, 2, L.smoothness)),
        matFrame
    ));
    collarCrown.position.set(0, L.plinthH + L.bulkheadH - 0.03 * S, L.bulkheadZ);
    animGroup.add(collarCrown);

    const collarCap = makeMesh(
        'leg_interstage_cap',
        makeRoundedBox(L.bulkheadW * 0.82, 0.05 * S, L.bulkheadD * 0.78, 0.014 * S, 2, 2.5),
        matThermal
    );
    collarCap.position.set(0, L.plinthH + L.bulkheadH + 0.06 * S, L.bulkheadZ);
    animGroup.add(collarCap);

    // Front & Rear recessed avionics/hydraulic bays
    const frontBay = makeMesh(
        'leg_front_avionics_bay',
        makeRecessedPanel(0.56 * S, 0.52 * S, 0.07 * S, 0.048 * S, 0.036 * S, 0.012 * S, { upAxis: '+z' }),
        matFrame
    );
    frontBay.position.set(0, 1.38 * S, L.bulkheadZ + L.bulkheadD * 0.5 + 0.026 * S);
    animGroup.add(frontBay);

    const rearBay = makeMesh(
        'leg_rear_umbilical_bay',
        makeRecessedPanel(0.64 * S, 0.88 * S, 0.07 * S, 0.055 * S, 0.042 * S, 0.012 * S, { upAxis: '-z' }),
        matFrame
    );
    rearBay.position.set(0, 1.24 * S, L.bulkheadZ - L.bulkheadD * 0.5 - 0.026 * S);
    animGroup.add(rearBay);

    // Structural vertical hull stringer ribs (back-3/4 & side silhouette polish)
    const ribGeo = makeRoundedBox(0.055 * S, L.bulkheadH * 0.86, 0.065 * S, 0.014 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const rearRib = makeMesh(`leg_rear_stringer_${sx > 0 ? 'l' : 'r'}`, ribGeo, matFrame);
        rearRib.position.set(sx * 0.42 * S, L.plinthH + L.bulkheadH * 0.48, L.bulkheadZ - L.bulkheadD * 0.5 - 0.015 * S);
        animGroup.add(rearRib);
    }
    ribGeo.dispose();

    // Side cryogenic/hydraulic pipe flanges (port_a & port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.135 * S, 0.038 * S],
        [0.098 * S, 0.038 * S], [0.098 * S, 0.14 * S],
        [0.118 * S, 0.14 * S], [0.118 * S, 0.165 * S], [0, 0.165 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`leg_feed_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.bulkheadW * 0.5 - 0.01 * S), 0.96 * S, L.bulkheadZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Top-right status beacon dome (asymmetric focal accent)
    const beaconCollar = makeMesh(
        'leg_beacon_collar',
        makeLatheProfile([[0, 0], [0.078 * S, 0], [0.078 * S, 0.045 * S], [0.056 * S, 0.065 * S], [0, 0.065 * S]], 12),
        matFrame
    );
    beaconCollar.position.set(0.32 * S, L.plinthH + L.bulkheadH + 0.03 * S, L.bulkheadZ + 0.12 * S);
    const beaconDome = makeMesh('leg_status_beacon', new THREE.SphereGeometry(0.062 * S, 12, 8), matGlow, false);
    beaconDome.position.set(0.32 * S, L.plinthH + L.bulkheadH + 0.105 * S, L.bulkheadZ + 0.12 * S);
    animGroup.add(beaconCollar, beaconDome);

    // Pressure dial housing on front-left of bulkhead + circular gauge decal
    const dialBodyGeo = makeLatheProfile([
        [0, 0], [0.12 * S, 0], [0.12 * S, 0.042 * S], [0.105 * S, 0.056 * S], [0, 0.056 * S]
    ], 16);
    dialBodyGeo.rotateX(Math.PI * 0.5);
    const dialHousing = makeMesh('leg_pressure_dial_housing', dialBodyGeo, matFrame);
    dialHousing.position.set(0.30 * S, 1.78 * S, L.bulkheadZ + L.bulkheadD * 0.5 - 0.008 * S);
    animGroup.add(dialHousing);
    dialBodyGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_leg_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.4, 0.55); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('320 BAR', w * 0.5, h * 0.76, w * 0.65);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('leg_pressure_gauge_face', dialHousing, matGaugeDecal, [0.18 * S, 0.18 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Front telemetry & hazard stencil decal on upper bulkhead
    const matFrontStencil = makeCanvasDecal('mat_leg_front_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FF9E2C';
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(24 + i * 76, 20, 44, 24);
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LANDING LEG 04', w * 0.5, h * 0.58, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('HYDRAULIC DEPLOY READY', w * 0.5, h * 0.82, w - 64);
    }, {
        width: 512, height: 256,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('leg_front_stencil_decal', bulkhead, matFrontStencil, [0.58 * S, 0.28 * S], {
        face: '+z', offsetUV: [-0.08 * S, 0.56 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear access hatch warning decal
    const matRearStencil = makeCanvasDecal('mat_leg_rear_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CRYO VALVE', w * 0.5, h * 0.44, w - 48);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('HIGH PRESSURE', w * 0.5, h * 0.72, w - 48);
    }, { width: 256, height: 256 });
    mountSurfaceDecal('leg_rear_stencil_decal', bulkhead, matRearStencil, [0.36 * S, 0.36 * S], {
        face: '-z', offsetUV: [0, 0.72 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // ---- 2. Rotary Deployment Winch Gear (`gear_pivot`, X-axis radial AO) ----
    const gearMountBox = makeMesh(
        'leg_gearbox_housing',
        makeRoundedBox(0.16 * S, 0.34 * S, 0.32 * S, 0.022 * S, 2, 2.4),
        matFrame
    );
    gearMountBox.position.set(L.bulkheadW * 0.5 + 0.04 * S, 1.94 * S, L.bulkheadZ + 0.08 * S);
    animGroup.add(gearMountBox);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.bulkheadW * 0.5 + 0.14 * S, 1.94 * S, L.bulkheadZ + 0.08 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.80, 0.46), 0.09 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('leg_winch_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([[0, -0.075 * S], [0.082 * S, -0.075 * S], [0.082 * S, 0.075 * S], [0, 0.075 * S]], 12);
    gearHubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('leg_winch_hub', gearHubGeo, matChrome));
    gearHubGeo.dispose();

    // ---- 3. Upper & Lower Clevis Brackets on Bulkhead ----
    const upperClevisGeo = makeRoundedBox(0.068 * S, 0.24 * S, 0.22 * S, 0.016 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`leg_upper_clevis_${sx > 0 ? 'l' : 'r'}`, upperClevisGeo, matFrame);
        cheek.position.set(sx * 0.115 * S, L.upperMountY, L.upperMountZ - 0.04 * S);
        animGroup.add(cheek);
    }
    upperClevisGeo.dispose();

    const upperPinGeo = makeLatheProfile([[0, -0.17 * S], [0.036 * S, -0.17 * S], [0.036 * S, 0.17 * S], [0, 0.17 * S]], 12);
    upperPinGeo.rotateZ(-Math.PI * 0.5);
    const upperPin = makeMesh('leg_upper_trunnion_pin', upperPinGeo, matChrome);
    upperPin.position.set(0, L.upperMountY, L.upperMountZ);
    animGroup.add(upperPin);
    upperPinGeo.dispose();

    const lowerClevisGeo = makeRoundedBox(0.11 * S, 0.22 * S, 0.22 * S, 0.018 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`leg_lower_clevis_${sx > 0 ? 'l' : 'r'}`, lowerClevisGeo, matFrame);
        lug.position.set(sx * L.hingeHalfX, L.hingeY, L.hingeZ - 0.05 * S);
        animGroup.add(lug);
    }
    lowerClevisGeo.dispose();

    // ---- 4. Articulated A-Frame Landing Leg (`leg_hinge_pivot`) ----
    const legHingePivot = markNamedPart(mountPivotAtLocal('leg_hinge_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'landing_leg_hinge', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-72, 8] }
    }));

    const ankleLocalY = L.ankleY - L.hingeY;
    const ankleLocalZ = L.legReach;

    // Twin splayed A-frame lower struts + hinge knuckle collars
    const hingePinGeo = makeLatheProfile([[0, -0.08 * S], [0.042 * S, -0.08 * S], [0.042 * S, 0.08 * S], [0, 0.08 * S]], 12);
    hingePinGeo.rotateZ(-Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pin = makeMesh(`leg_hinge_pin_${tag}`, hingePinGeo, matChrome);
        pin.position.set(sx * L.hingeHalfX, 0, 0);
        legHingePivot.add(pin);

        makeStrutBetween(
            `leg_aframe_strut_${tag}`,
            [sx * L.hingeHalfX, 0, 0],
            [sx * 0.08 * S, ankleLocalY, ankleLocalZ],
            [L.rStrut * 1.15, L.rStrut * 0.92],
            matFrame,
            { embed: 0.03 * S, radialSeg: 12, parent: legHingePivot }
        );
    }
    hingePinGeo.dispose();

    // Cross-braces & mid-leg piston yoke
    const yokeT = 0.72;
    const yokeY = ankleLocalY * yokeT;
    const yokeZ = ankleLocalZ * yokeT;
    const yokeHalfX = L.hingeHalfX * (1 - yokeT) + 0.08 * S * yokeT;

    const midBrace = makeMesh(
        'leg_aframe_mid_brace',
        makeRoundedBox(yokeHalfX * 2.15, 0.085 * S, 0.14 * S, 0.018 * S, 2, 2.4),
        matFrame
    );
    midBrace.position.set(0, yokeY, yokeZ);
    legHingePivot.add(midBrace);

    const upperBrace = makeMesh(
        'leg_aframe_inner_brace',
        makeRoundedBox(L.hingeHalfX * 1.48, 0.068 * S, 0.09 * S, 0.014 * S, 2, 2.4),
        matFrame
    );
    upperBrace.position.set(0, ankleLocalY * 0.34, ankleLocalZ * 0.34);
    legHingePivot.add(upperBrace);

    const pistonYoke = markNamedPart(makeMesh(
        'leg_piston_yoke_bracket',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.18 * S, 0.02 * S, 2, 2.4)),
        matHull
    ));
    pistonYoke.position.set(0, yokeY + 0.06 * S, yokeZ);
    legHingePivot.add(pistonYoke);

    // Ankle ball-joint housing at distal tip of A-frame
    const ankleCollar = markNamedPart(makeMesh(
        'leg_ankle_housing',
        makeLatheProfile([
            [0, -0.05 * S], [0.135 * S, -0.05 * S], [0.155 * S, 0.02 * S],
            [0.125 * S, 0.09 * S], [0, 0.09 * S]
        ], 16),
        matFrame
    ));
    ankleCollar.position.set(0, ankleLocalY, ankleLocalZ);
    legHingePivot.add(ankleCollar);

    // ---- 5. Telescoping Oleo-Pneumatic Main Actuator (`look_at_pair`) ----
    buildTelescopingPiston(
        'leg_hydro_piston',
        animGroup,
        [0, L.upperMountY, L.upperMountZ],
        legHingePivot,
        [0, yokeY + 0.08 * S, yokeZ],
        [L.rPistonCyl, L.rPistonRod],
        { cylinder: matHull, rod: matChrome },
        { embed: 0.03 * S, overlapRatio: 0.56, maxStrokeRatio: 1.75 }
    );

    // ---- 6. Self-Leveling Gimbaled Crush-Core Footpad (`footpad_pivot`) ----
    const footpadPivot = markNamedPart(mountPivotAtLocal('footpad_pivot', legHingePivot, [0, ankleLocalY, ankleLocalZ], {
        role: 'footpad_gimbal', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-22, 22], z: [-18, 18] }
    }));

    const ankleBall = makeMesh('leg_ankle_gimbal_ball', new THREE.SphereGeometry(0.088 * S, 12, 10), matChrome);
    footpadPivot.add(ankleBall);

    const padDishGeo = makeLatheProfile([
        [0, -0.17 * S], [L.rPad * 0.96, -0.17 * S], [L.rPad, -0.135 * S],
        [L.rPad * 0.82, -0.075 * S], [0.14 * S, -0.055 * S], [0.105 * S, -0.02 * S], [0, -0.02 * S]
    ], 18);
    const padDish = markNamedPart(makeMesh('leg_footpad_dish', padDishGeo, matFrame));
    footpadPivot.add(padDish);
    padDishGeo.dispose();

    const padSoleGeo = makeLatheProfile([
        [0, -0.20 * S], [L.rPad * 0.92, -0.20 * S], [L.rPad * 0.98, -0.168 * S], [0, -0.168 * S]
    ], 18);
    const padSole = markNamedPart(makeMesh('leg_footpad_rubber_sole', padSoleGeo, matRubber));
    footpadPivot.add(padSole);
    padSoleGeo.dispose();

    const gussetGeo = makeRoundedBox(0.044 * S, 0.088 * S, L.rPad * 0.62, 0.01 * S, 1, 2.4);
    const padLedGeo = makeRoundedBox(0.056 * S, 0.026 * S, 0.032 * S, 0.006 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const guss = makeMesh(`leg_footpad_gusset_${i + 1}`, gussetGeo, matHull);
        guss.position.set(Math.sin(ang) * L.rPad * 0.48, -0.095 * S, Math.cos(ang) * L.rPad * 0.48);
        guss.rotation.y = ang;
        footpadPivot.add(guss);

        const led = makeMesh(`leg_footpad_led_${i + 1}`, padLedGeo, matGlow, false);
        led.position.set(Math.sin(ang) * L.rPad * 0.88, -0.135 * S, Math.cos(ang) * L.rPad * 0.88);
        led.rotation.y = ang;
        footpadPivot.add(led);
    }
    gussetGeo.dispose();
    padLedGeo.dispose();

    // ---- 7. Optional Ceramic TPS Heat-Shield Shroud (`hasThermalShield`) ----
    if (hasThermalShield) {
        const shieldLen = Math.hypot(ankleLocalY, ankleLocalZ) * 0.72;
        const shieldPitch = Math.atan2(-ankleLocalY, ankleLocalZ);
        const shieldGroup = markNamedPart(mountPivotAtLocal('thermal_shield_mount', legHingePivot, [0, ankleLocalY * 0.44 + 0.09 * S, ankleLocalZ * 0.44], null));
        shieldGroup.rotation.x = shieldPitch;

        const shroudMain = markNamedPart(makeMesh(
            'leg_tps_aero_shroud',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.085 * S, shieldLen, 0.024 * S, 2, L.smoothness, 0.72)),
            matThermal
        ));
        shieldGroup.add(shroudMain);

        const tileRibGeo = makeRoundedBox(0.50 * S, 0.024 * S, 0.09 * S, 0.006 * S, 1, 2.4);
        for (let r = 0; r < 3; r++) {
            const tile = makeMesh(`leg_tps_tile_rib_${r + 1}`, tileRibGeo, matHull);
            tile.position.set(0, 0.044 * S, (-0.28 + r * 0.28) * shieldLen);
            shieldGroup.add(tile);
        }
        tileRibGeo.dispose();

        const blastCollar = makeMesh(
            'leg_tps_blast_deflector',
            makeRoundedBox(0.68 * S, 0.14 * S, 0.12 * S, 0.022 * S, 2, 2.4),
            matThermal
        );
        blastCollar.position.set(0, 0.01 * S, -shieldLen * 0.48);
        shieldGroup.add(blastCollar);
    }

    // ---- 8. Optional Auxiliary RCS Vernier & Accumulator Pod (`hasAuxThruster`, Hero Asymmetry) ----
    if (hasAuxThruster) {
        const podX = -(L.bulkheadW * 0.5 + 0.13 * S);
        const podY = 1.46 * S;
        const podZ = L.bulkheadZ + 0.04 * S;

        const podBracket = makeMesh(
            'leg_aux_pod_bracket',
            makeRoundedBox(0.18 * S, 0.42 * S, 0.24 * S, 0.02 * S, 2, 2.4),
            matFrame
        );
        podBracket.position.set(-(L.bulkheadW * 0.5 + 0.04 * S), podY, podZ);
        animGroup.add(podBracket);

        const tankGeo = makeLatheProfile([
            [0, -0.24 * S], [0.095 * S, -0.23 * S], [L.rTank, -0.16 * S],
            [L.rTank, 0.16 * S], [0.095 * S, 0.23 * S], [0, 0.24 * S]
        ], 14);
        const tank = markNamedPart(makeMesh('leg_nitrogen_accumulator', tankGeo, matHull));
        tank.position.set(podX, podY + 0.08 * S, podZ);
        animGroup.add(tank);
        tankGeo.dispose();

        const nozzleGeo = makeLatheProfile([
            [0, 0], [0.045 * S, 0], [0.036 * S, -0.05 * S],
            [0.092 * S, -0.19 * S], [0.082 * S, -0.19 * S], [0, -0.14 * S]
        ], 14);
        const nozzle = markNamedPart(makeMesh('leg_rcs_vernier_nozzle', nozzleGeo, matChrome));
        nozzle.position.set(podX, podY - 0.14 * S, podZ);
        nozzle.rotation.z = -0.22;
        animGroup.add(nozzle);
        nozzleGeo.dispose();

        const conduitGeo = makeTaperedTube([
            [podX, podY + 0.28 * S, podZ],
            [podX + 0.04 * S, podY + 0.40 * S, podZ],
            [-(L.bulkheadW * 0.5 - 0.03 * S), podY + 0.36 * S, podZ]
        ], 0.026 * S, 12, 8);
        animGroup.add(makeMesh('leg_aux_hydraulic_conduit', conduitGeo, matChrome));
        conduitGeo.dispose();
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.bulkheadW * 0.5 + 0.155 * S), 0.96 * S, L.bulkheadZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.bulkheadW * 0.5 + 0.155 * S, 0.96 * S, L.bulkheadZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    if (hasAuxThruster) {
        addSocket('thruster_fx', animGroup, [-(L.bulkheadW * 0.5 + 0.17 * S), 1.13 * S, L.bulkheadZ + 0.04 * S], [Math.PI, 0, -0.22], { accepts: ['vfx_thruster'] });
    }

    addAutoCollider([plinth, bulkhead, collarCrown], { name: 'col_bulkhead_hull', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(legHingePivot, { name: 'col_landing_leg_strut', type: 'box', parentNode: legHingePivot, layer: 'mechanism' });
    addAutoCollider(footpadPivot, { name: 'col_footpad_assembly', type: 'box', parentNode: footpadPivot, layer: 'mechanism' });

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