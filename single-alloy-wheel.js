// Asset: single_alloy_wheel | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (X-axis spin)
// Features: Treaded tire, deep-dish alloy rim, configurable spokes, optional ventilated brake assembly

export const meta = {
    id: 'single_alloy_wheel',
    name: 'Single Alloy Wheel',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['wheel', 'tire', 'alloy', 'brake', 'factory', 'machinery', 'automotive', 'rotary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'graphite_alloy', options: ['graphite_alloy', 'rally_gold', 'crimson_sport'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spokeCount: { type: 'number', group: 'proportion', default: 5, min: 5, max: 8, step: 1 },
        tireWidthRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        hasBrakeAssembly: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Graphite Sport Alloy',
            values: { colorway: 'graphite_alloy', accentColor: '', spokeCount: 5, tireWidthRatio: 1.0, hasBrakeAssembly: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Spare Wheel',
            values: { colorway: 'crimson_sport', accentColor: '', spokeCount: 5, tireWidthRatio: 0.8, hasBrakeAssembly: false, nightMode: false, scale: 0.75 }
        },
        grand_max: {
            label: 'Wide Rally 8-Spoke',
            values: { colorway: 'rally_gold', accentColor: '', spokeCount: 8, tireWidthRatio: 1.3, hasBrakeAssembly: true, nightMode: false, scale: 1.3 }
        },
        night_or_state: {
            label: 'Night Telemetry Rim',
            values: { colorway: 'graphite_alloy', accentColor: '#00E5FF', spokeCount: 6, tireWidthRatio: 1.0, hasBrakeAssembly: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Gold 7-Spoke Bare Rim',
            values: { colorway: 'rally_gold', accentColor: '#FF9E2C', spokeCount: 7, tireWidthRatio: 1.1, hasBrakeAssembly: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['hydraulic_car_jack', 'pneumatic_impact_wrench', 'automotive_tire_rack', 'ventilated_disc_brake_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['graphite_alloy', 'rally_gold', 'crimson_sport'], 'graphite_alloy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spokeCount = clampInt(options.spokeCount, 5, 8, 5);
    const tireWidthRatio = clamp(options.tireWidthRatio, 0.8, 1.3, 1.0);
    const hasBrakeAssembly = options.hasBrakeAssembly !== undefined ? Boolean(options.hasBrakeAssembly) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.3, 1.0);

    setAppliedOptions({ colorway, accentColor, spokeCount, tireWidthRatio, hasBrakeAssembly, nightMode, scale: S });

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
        graphite_alloy: { rim: '#8C96A4', hub: '#3A414A', tire: '#252930', caliper: '#C93B4B', accent: '#D4A24C', glow: '#00E5FF' },
        rally_gold: { rim: '#D4A24C', hub: '#2E333B', tire: '#23272E', caliper: '#2F6FD6', accent: '#E8C56E', glow: '#FF9E2C' },
        crimson_sport: { rim: '#B8C4D0', hub: '#343A44', tire: '#22262C', caliper: '#D93848', accent: '#C93B4B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.graphite_alloy;
    const glowHex = resolveHex(accentColor, pal.glow);
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        spokeCount,
        tireWidthRatio,
        hasBrakeAssembly,
        rWheel: 0.42 * S,
        rRim: 0.275 * S,
        rRimInner: 0.238 * S,
        rHub: 0.102 * S,
        rCap: 0.056 * S,
        rBoltCircle: 0.076 * S,
        rRotor: 0.215 * S,
        tireW: 0.28 * tireWidthRatio * S,
        rimW: 0.245 * tireWidthRatio * S,
        hubW: 0.15 * tireWidthRatio * S
    });

    const matTire = makeMat('mat_wheel_tire', 'primary_surface', {
        color: pal.tire,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber',
        weathering: roleProfile.weatheringPreset,
        aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_wheel_rim', 'metal_hardware', {
        color: pal.rim,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matHub = makeMat('mat_wheel_hub', 'secondary_trim', {
        color: pal.hub,
        roughness: 0.42,
        metalness: 0.48,
        hdrMetalness: 0.80,
        microKind: 'panel_lines',
        aoAxis: 'radial_x'
    });
    const matHardware = makeMat('mat_wheel_hardware', 'metal_hardware', {
        color: '#DCE4EC',
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_x'
    });
    const matAccent = makeMat('mat_wheel_accent', 'secondary_trim', {
        color: accentHex,
        roughness: 0.26,
        metalness: 0.52,
        hdrMetalness: 0.86,
        aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_wheel_caliper', 'secondary_trim', {
        color: pal.caliper,
        roughness: 0.30,
        metalness: 0.36,
        hdrMetalness: 0.68
    });
    const matRotor = makeMat('mat_wheel_rotor', 'metal_hardware', {
        color: '#A8B2BE',
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_x'
    });
    const matGlow = makeMat('mat_wheel_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true,
        aoAxis: 'radial_x'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.graphite_alloy;
        const g = rHex(applied.accentColor, p.glow);
        const a = rHex(applied.accentColor, p.accent);
        if (matByName.mat_wheel_rim) matByName.mat_wheel_rim.color.set(p.rim);
        if (matByName.mat_wheel_hub) matByName.mat_wheel_hub.color.set(p.hub);
        if (matByName.mat_wheel_tire) matByName.mat_wheel_tire.color.set(p.tire);
        if (matByName.mat_wheel_caliper) matByName.mat_wheel_caliper.color.set(p.caliper);
        if (matByName.mat_wheel_accent) matByName.mat_wheel_accent.color.set(a);
        if (matByName.mat_wheel_glow) {
            matByName.mat_wheel_glow.color.set(g);
            setDayEmissive(matByName.mat_wheel_glow, g, 0.25);
            setNightEmissive(matByName.mat_wheel_glow, g, 1.50);
        }
    });

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rWheel, 0], {
        role: 'wheel_roll',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const halfTireW = L.tireW * 0.5;
    const halfRimW = L.rimW * 0.5;
    const halfHubW = L.hubW * 0.5;

    const tireProfile = [
        [L.rRim - 0.016 * S, -halfRimW * 0.92],
        [L.rRim + 0.032 * S, -halfTireW * 0.94],
        [L.rWheel - 0.036 * S, -halfTireW],
        [L.rWheel - 0.010 * S, -halfTireW * 0.84],
        [L.rWheel - 0.004 * S, -halfTireW * 0.42],
        [L.rWheel - 0.004 * S, halfTireW * 0.42],
        [L.rWheel - 0.010 * S, halfTireW * 0.84],
        [L.rWheel - 0.036 * S, halfTireW],
        [L.rRim + 0.032 * S, halfTireW * 0.94],
        [L.rRim - 0.016 * S, halfRimW * 0.92],
        [L.rRim - 0.016 * S, -halfRimW * 0.92]
    ];
    const tireGeo = makeLatheProfile(tireProfile, 24);
    tireGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('wheel_tire_carcass', tireGeo, matTire)));

    const treadGeo = makeRoundedBox(L.tireW * 0.78, 0.022 * S, 0.058 * S, 0.007 * S, 1, 2.5);
    const treadCount = 12;
    for (let i = 0; i < treadCount; i++) {
        const ang = (i / treadCount) * Math.PI * 2;
        const tread = makeMesh(`wheel_tread_block_${i + 1}`, treadGeo, matTire);
        const rTread = L.rWheel - 0.009 * S;
        tread.position.set(0, Math.cos(ang) * rTread, Math.sin(ang) * rTread);
        tread.rotation.set(ang, (i % 2 === 0 ? 1 : -1) * 0.14, 0);
        rotorPivot.add(tread);
    }
    treadGeo.dispose();

    const rimProfile = [
        [L.rRimInner, -halfRimW],
        [L.rRim + 0.012 * S, -halfRimW],
        [L.rRim + 0.012 * S, -halfRimW + 0.022 * S],
        [L.rRim - 0.014 * S, -halfRimW + 0.030 * S],
        [L.rRim - 0.014 * S, halfRimW - 0.030 * S],
        [L.rRim + 0.012 * S, halfRimW - 0.022 * S],
        [L.rRim + 0.012 * S, halfRimW],
        [L.rRimInner, halfRimW],
        [L.rRimInner, halfRimW - 0.035 * S],
        [L.rRimInner - 0.014 * S, 0],
        [L.rRimInner, -halfRimW + 0.035 * S],
        [L.rRimInner, -halfRimW]
    ];
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile(rimProfile, 24));
    rimGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('wheel_rim_barrel', rimGeo, matRim)));

    const lipGeo = new THREE.TorusGeometry(L.rRim + 0.004 * S, 0.010 * S, 8, 24);
    lipGeo.rotateY(Math.PI * 0.5);
    const outerLip = markNamedPart(makeMesh('wheel_rim_pinstripe', lipGeo, matAccent));
    outerLip.position.set(halfRimW - 0.006 * S, 0, 0);
    rotorPivot.add(outerLip);

    const glowRingGeo = new THREE.TorusGeometry(L.rRimInner - 0.004 * S, 0.006 * S, 8, 24);
    glowRingGeo.rotateY(Math.PI * 0.5);
    const glowRing = makeMesh('wheel_status_ring', glowRingGeo, matGlow, false);
    glowRing.position.set(halfRimW - 0.028 * S, 0, 0);
    rotorPivot.add(glowRing);

    const hubProfile = [
        [0, -halfHubW],
        [L.rHub, -halfHubW],
        [L.rHub + 0.008 * S, -halfHubW * 0.55],
        [L.rHub + 0.008 * S, halfHubW * 0.65],
        [L.rHub * 0.92, halfHubW],
        [0, halfHubW]
    ];
    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile(hubProfile, 16));
    hubGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('wheel_hub_core', hubGeo, matHub)));

    const capDepth = 0.028 * S;
    const capProfile = [
        [0, 0],
        [L.rCap, 0],
        [L.rCap * 0.88, capDepth],
        [0, capDepth]
    ];
    const capGeoL = makeLatheProfile(capProfile, 16);
    capGeoL.rotateZ(-Math.PI * 0.5);
    const centerCapL = markNamedPart(makeMesh('wheel_center_cap_l', capGeoL, matAccent));
    centerCapL.position.set(halfHubW - 0.006 * S, 0, 0);
    rotorPivot.add(centerCapL);

    const capGeoR = makeLatheProfile(capProfile, 16);
    capGeoR.rotateZ(Math.PI * 0.5);
    const centerCapR = makeMesh('wheel_center_cap_r', capGeoR, matHub);
    centerCapR.position.set(-halfHubW + 0.006 * S, 0, 0);
    rotorPivot.add(centerCapR);

    const matEmblem = makeCanvasDecal('mat_wheel_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = accentHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP3D', w * 0.5, h * 0.52, w * 0.68);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.35 });

    mountSurfaceDecal('wheel_hub_emblem', centerCapL, matEmblem, [L.rCap * 1.4, L.rCap * 1.4], {
        face: '+x',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: rotorPivot
    });

    const spokeLen = (L.rRimInner - L.rHub) + 0.044 * S;
    const spokeW = clamp(0.056 * (6 / spokeCount), 0.036, 0.062, 0.048) * S;
    const spokeThick = 0.032 * S;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(spokeThick, spokeLen, spokeW, 0.007 * S, 1, 2.5));
    const rSpokeMid = (L.rHub + L.rRimInner) * 0.5;
    const spokeX = halfRimW * 0.36;
    for (let i = 0; i < spokeCount; i++) {
        const ang = (i / spokeCount) * Math.PI * 2;
        const spoke = makeMesh(`wheel_alloy_spoke_${i + 1}`, spokeGeo, matRim);
        spoke.position.set(spokeX, Math.cos(ang) * rSpokeMid, Math.sin(ang) * rSpokeMid);
        spoke.rotation.set(ang, 0, 0);
        rotorPivot.add(spoke);
    }
    spokeGeo.dispose();

    const lugGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.015 * S, 0.024 * S], [0.011 * S, 0.030 * S], [0, 0.030 * S]], 6);
    lugGeo.rotateZ(-Math.PI * 0.5);
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.31;
        const lug = makeMesh(`wheel_lug_bolt_${i + 1}`, lugGeo, matHardware);
        lug.position.set(halfHubW - 0.010 * S, Math.cos(ang) * L.rBoltCircle, Math.sin(ang) * L.rBoltCircle);
        rotorPivot.add(lug);
    }
    lugGeo.dispose();

    const valveGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.007 * S, 0.036 * S], [0.010 * S, 0.044 * S], [0, 0.044 * S]], 8);
    const valveStem = markNamedPart(makeMesh('wheel_valve_stem', valveGeo, matHardware));
    valveStem.position.set(halfRimW * 0.56, L.rRimInner - 0.036 * S, 0);
    valveStem.rotation.set(0, 0, Math.PI);
    rotorPivot.add(valveStem);

    const weightGeo = makeRoundedBox(0.016 * S, 0.012 * S, 0.048 * S, 0.003 * S, 1, 2.5);
    const balanceWeight = makeMesh('wheel_balance_weight', weightGeo, matHardware);
    balanceWeight.position.set(-halfRimW * 0.62, -(L.rRimInner - 0.010 * S), 0);
    rotorPivot.add(balanceWeight);

    if (hasBrakeAssembly) {
        const rotorX = -halfHubW * 0.45;
        const discProfile = [
            [L.rHub * 0.85, -0.016 * S],
            [L.rRotor, -0.016 * S],
            [L.rRotor, 0.016 * S],
            [L.rHub * 0.85, 0.016 * S],
            [L.rHub * 0.85, -0.016 * S]
        ];
        const discGeo = makeLatheProfile(discProfile, 24);
        discGeo.rotateZ(-Math.PI * 0.5);
        const brakeRotor = markNamedPart(makeMesh('wheel_brake_rotor', discGeo, matRotor));
        brakeRotor.position.set(rotorX, 0, 0);
        rotorPivot.add(brakeRotor);

        const hatProfile = [
            [0, -0.028 * S],
            [L.rHub * 1.18, -0.028 * S],
            [L.rHub * 1.12, 0.022 * S],
            [0, 0.022 * S]
        ];
        const hatGeo = makeLatheProfile(hatProfile, 16);
        hatGeo.rotateZ(-Math.PI * 0.5);
        const brakeHat = makeMesh('wheel_brake_hat', hatGeo, matHub);
        brakeHat.position.set(rotorX + 0.014 * S, 0, 0);
        rotorPivot.add(brakeHat);

        const knuckleGeo = makeLatheProfile([[0, -0.065 * S], [0.052 * S, -0.065 * S], [0.058 * S, 0.020 * S], [0, 0.020 * S]], 12);
        knuckleGeo.rotateZ(-Math.PI * 0.5);
        const axleKnuckle = markNamedPart(makeMesh('wheel_axle_knuckle', knuckleGeo, matHub));
        axleKnuckle.position.set(-halfHubW - 0.015 * S, L.rWheel, 0);
        animGroup.add(axleKnuckle);

        const caliperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.145 * S, 0.095 * S, 0.018 * S, 2, 2.5));
        const caliper = markNamedPart(makeMesh('wheel_brake_caliper', caliperGeo, matCaliper));
        caliper.position.set(rotorX, L.rWheel + 0.06 * S, -(L.rRotor - 0.024 * S));
        caliper.rotation.set(0.28, 0, 0);
        animGroup.add(caliper);

        makeStrutBetween(
            'wheel_caliper_bracket',
            [-halfHubW - 0.028 * S, L.rWheel, 0],
            [rotorX - 0.020 * S, L.rWheel + 0.055 * S, -(L.rRotor - 0.040 * S)],
            [0.022 * S, 0.020 * S],
            matHub,
            { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
        );
    }

    addSocket('port_a', animGroup, [halfHubW + capDepth, L.rWheel, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-halfHubW - (hasBrakeAssembly ? 0.075 * S : capDepth), L.rWheel, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_single_wheel_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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