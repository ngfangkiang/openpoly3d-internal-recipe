// Asset: rugged_rover_wheel | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (X-axis spin)
// Features: Chevron-lugged tire, beadlock rock-guard, planetary hub dial, optional bogie yoke

export const meta = {
    id: 'rugged_rover_wheel',
    name: 'Rugged Rover Wheel',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['rover', 'wheel', 'space', 'mars', 'lunar', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mars_titanium', options: ['mars_titanium', 'lunar_gold', 'industrial_hazard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spokeCount: { type: 'number', group: 'proportion', default: 6, min: 5, max: 8, step: 1 },
        hasSuspensionYoke: { type: 'boolean', group: 'structure', default: true },
        hasRockGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mars Titanium Assembly',
            values: { colorway: 'mars_titanium', accentColor: '', spokeCount: 6, hasSuspensionYoke: true, hasRockGuard: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Spare Wheel',
            values: { colorway: 'lunar_gold', accentColor: '', spokeCount: 5, hasSuspensionYoke: false, hasRockGuard: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Spoke Bogie',
            values: { colorway: 'industrial_hazard', accentColor: '', spokeCount: 8, hasSuspensionYoke: true, hasRockGuard: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Telemetry Active',
            values: { colorway: 'mars_titanium', accentColor: '#00E5FF', spokeCount: 6, hasSuspensionYoke: true, hasRockGuard: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Armored Lunar Spare',
            values: { colorway: 'lunar_gold', accentColor: '#FF9E2C', spokeCount: 7, hasSuspensionYoke: false, hasRockGuard: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mars_exploration_rover', 'rover_suspension_bogie', 'lunar_cargo_trailer', 'planetary_drill_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mars_titanium', 'lunar_gold', 'industrial_hazard'], 'mars_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spokeCount = clampInt(options.spokeCount, 5, 8, 6);
    const hasSuspensionYoke = options.hasSuspensionYoke !== undefined ? Boolean(options.hasSuspensionYoke) : true;
    const hasRockGuard = options.hasRockGuard !== undefined ? Boolean(options.hasRockGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, spokeCount, hasSuspensionYoke, hasRockGuard, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        mars_titanium: { rim: '#B8C4D0', hub: '#3A414A', yoke: '#525964', accent: '#D46A3C', tire: '#2A2E36', tread: '#20242B', glow: '#00E5FF' },
        lunar_gold: { rim: '#D4A24C', hub: '#343A44', yoke: '#4A5260', accent: '#E6C26E', tire: '#2B2F36', tread: '#22262C', glow: '#FF9E2C' },
        industrial_hazard: { rim: '#C89D3C', hub: '#2F353E', yoke: '#3E4550', accent: '#E07A2E', tire: '#262A31', tread: '#1D2026', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.mars_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rWheel: 0.50 * S,
        rOuter: 0.536 * S,
        rRim: 0.325 * S,
        rHub: 0.155 * S,
        rCap: 0.105 * S,
        rYokeClear: 0.585 * S,
        tireW: 0.44 * S,
        halfW: 0.22 * S,
        lugCount: 16,
        boltCount: 12,
        spokeCount,
        axleY: 0.536 * S,
        gaugeDia: 0.175 * S
    });

    const matTire = makeMat('mat_rover_tire', 'primary_surface', {
        color: pal.tire, roughness: 0.88, metalness: 0.04, aoAxis: 'radial_x', microKind: 'rubber'
    });
    const matTread = makeMat('mat_rover_tread', 'secondary_trim', {
        color: pal.tread, roughness: 0.84, metalness: 0.06, aoAxis: 'radial_x', microKind: 'knurled_grip'
    });
    const matRim = makeMat('mat_rover_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x', microKind: 'panel_lines'
    });
    const matHub = makeMat('mat_rover_hub', 'metal_hardware', {
        color: pal.hub, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82, aoAxis: 'radial_x', microKind: 'metal'
    });
    const matAccentSpin = makeMat('mat_rover_accent_spin', 'secondary_trim', {
        color: pal.accent, roughness: 0.36, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matYoke = makeMat('mat_rover_yoke', 'metal_hardware', {
        color: pal.yoke, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matYokeAccent = makeMat('mat_rover_yoke_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.34, metalness: 0.24
    });
    const matChrome = makeMat('mat_rover_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_rover_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.30, depthWrite: false
    });
    const matGlowSpin = makeMat('mat_rover_glow_spin', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08, aoAxis: 'radial_x',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlowStatic = makeMat('mat_rover_glow_static', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_rover_hub_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.78, Math.PI * 2.12);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('420 NM', w * 0.5, h * 0.78, w * 0.58);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_rover_yoke_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(0, 0, w, 24);
        ctx2d.fillRect(0, h - 18, w, 18);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RV-07 AXLE', w * 0.5, h * 0.58, w * 0.86);
        ctx2d.fillStyle = '#9FB0C4';
        ctx2d.font = 'bold 18px sans-serif';
        ctx2d.fillText('TORQUE LOCK ACTIVE', w * 0.5, h * 0.80, w * 0.86);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mars_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rover_tire) matByName.mat_rover_tire.color.set(p.tire);
        if (matByName.mat_rover_tread) matByName.mat_rover_tread.color.set(p.tread);
        if (matByName.mat_rover_rim) matByName.mat_rover_rim.color.set(p.rim);
        if (matByName.mat_rover_hub) matByName.mat_rover_hub.color.set(p.hub);
        if (matByName.mat_rover_accent_spin) matByName.mat_rover_accent_spin.color.set(p.accent);
        if (matByName.mat_rover_yoke) matByName.mat_rover_yoke.color.set(p.yoke);
        if (matByName.mat_rover_yoke_accent) matByName.mat_rover_yoke_accent.color.set(p.accent);
        if (matByName.mat_rover_glow_spin) {
            matByName.mat_rover_glow_spin.color.set(g);
            setDayEmissive(matByName.mat_rover_glow_spin, g, 0.28);
            setNightEmissive(matByName.mat_rover_glow_spin, g, 1.55);
        }
        if (matByName.mat_rover_glow_static) {
            matByName.mat_rover_glow_static.color.set(g);
            setDayEmissive(matByName.mat_rover_glow_static, g, 0.30);
            setNightEmissive(matByName.mat_rover_glow_static, g, 1.50);
        }
    });

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
        role: 'wheel_roll',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hw = L.halfW;
    const tireProfile = [
        [L.rRim - 0.012 * S, -hw * 0.86],
        [L.rRim + 0.055 * S, -hw * 0.96],
        [L.rWheel - 0.065 * S, -hw * 1.00],
        [L.rWheel - 0.015 * S, -hw * 0.93],
        [L.rWheel, -hw * 0.72],
        [L.rWheel + 0.008 * S, 0],
        [L.rWheel, hw * 0.72],
        [L.rWheel - 0.015 * S, hw * 0.93],
        [L.rWheel - 0.065 * S, hw * 1.00],
        [L.rRim + 0.055 * S, hw * 0.96],
        [L.rRim - 0.012 * S, hw * 0.86],
        [L.rRim - 0.012 * S, -hw * 0.86]
    ];
    const tireGeo = makeLatheProfile(tireProfile, 24);
    tireGeo.rotateZ(Math.PI * 0.5);
    const tireMesh = markNamedPart(makeMesh('rover_tire_carcass', tireGeo, matTire));
    rotorPivot.add(tireMesh);
    tireGeo.dispose();

    const rimProfile = [
        [L.rRim - 0.048 * S, -hw * 0.88],
        [L.rRim + 0.016 * S, -hw * 0.88],
        [L.rRim + 0.016 * S, -hw * 0.72],
        [L.rRim - 0.005 * S, -hw * 0.68],
        [L.rRim - 0.005 * S, hw * 0.68],
        [L.rRim + 0.016 * S, hw * 0.72],
        [L.rRim + 0.016 * S, hw * 0.88],
        [L.rRim - 0.048 * S, hw * 0.88],
        [L.rRim - 0.048 * S, hw * 0.62],
        [L.rRim - 0.032 * S, hw * 0.54],
        [L.rRim - 0.032 * S, -hw * 0.54],
        [L.rRim - 0.048 * S, -hw * 0.62],
        [L.rRim - 0.048 * S, -hw * 0.88]
    ];
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile(rimProfile, 24));
    rimGeo.rotateZ(Math.PI * 0.5);
    const rimMesh = markNamedPart(makeMesh('rover_rim_barrel', rimGeo, matRim));
    rotorPivot.add(rimMesh);
    rimGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tireW * 0.50, 0.052 * S, 0.072 * S, 0.012 * S, 1, 2.4));
    const centerLugGeo = makeRoundedBox(L.tireW * 0.24, 0.048 * S, 0.056 * S, 0.010 * S, 1, 2.4);
    for (let i = 0; i < L.lugCount; i++) {
        const ang = (i / L.lugCount) * Math.PI * 2;
        const sideSign = i % 2 === 0 ? 1 : -1;
        const rMid = L.rWheel + 0.010 * S;
        const lug = makeMesh(`rover_tread_lug_${i + 1}`, lugGeo, matTread);
        lug.position.set(sideSign * L.tireW * 0.21, Math.cos(ang) * rMid, Math.sin(ang) * rMid);
        lug.rotation.set(ang, sideSign * 0.26, 0);
        rotorPivot.add(lug);

        if (i % 2 === 0) {
            const cAng = ang + (Math.PI / L.lugCount);
            const cLug = makeMesh(`rover_center_lug_${(i >> 1) + 1}`, centerLugGeo, matTread);
            cLug.position.set(0, Math.cos(cAng) * (L.rWheel + 0.011 * S), Math.sin(cAng) * (L.rWheel + 0.011 * S));
            cLug.rotation.set(cAng, 0, 0);
            rotorPivot.add(cLug);
        }
    }
    lugGeo.dispose();
    centerLugGeo.dispose();

    const hubProfile = [
        [0, -hw * 0.82],
        [L.rHub * 0.88, -hw * 0.82],
        [L.rHub * 0.96, -hw * 0.68],
        [L.rHub, -hw * 0.52],
        [L.rHub, hw * 0.52],
        [L.rHub * 0.92, hw * 0.70],
        [L.rHub * 0.78, hw * 0.80],
        [0, hw * 0.80]
    ];
    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile(hubProfile, 20));
    hubGeo.rotateZ(Math.PI * 0.5);
    const hubDrum = markNamedPart(makeMesh('rover_hub_drum', hubGeo, matHub));
    rotorPivot.add(hubDrum);
    hubGeo.dispose();

    const capProfile = [
        [0, hw * 0.74],
        [L.rCap * 1.12, hw * 0.74],
        [L.rCap * 1.12, hw * 0.88],
        [L.rCap, hw * 0.96],
        [0, hw * 0.96]
    ];
    const capGeo = makeLatheProfile(capProfile, 20);
    capGeo.rotateZ(Math.PI * 0.5);
    const hubCap = markNamedPart(makeMesh('rover_hub_cap', capGeo, matRim));
    rotorPivot.add(hubCap);
    capGeo.dispose();

    mountSurfaceDecal('rover_hub_gauge', hubCap, matGauge, [L.gaugeDia, L.gaugeDia], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: rotorPivot
    });

    const bezelGeo = new THREE.TorusGeometry(L.rCap * 0.94, 0.012 * S, 8, 20);
    bezelGeo.rotateY(Math.PI * 0.5);
    const hubBezel = makeMesh('rover_hub_bezel', bezelGeo, matAccentSpin);
    hubBezel.position.set(hw * 0.96, 0, 0);
    rotorPivot.add(hubBezel);
    bezelGeo.dispose();

    const lensGeo = new THREE.CylinderGeometry(L.rCap * 0.88, L.rCap * 0.88, 0.008 * S, 18);
    lensGeo.rotateZ(Math.PI * 0.5);
    const hubGlass = makeMesh('rover_hub_glass', lensGeo, matGlass, false);
    hubGlass.position.set(hw * 0.972, 0, 0);
    rotorPivot.add(hubGlass);
    lensGeo.dispose();

    const ledGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const led = makeMesh(`rover_hub_led_${i + 1}`, ledGeo, matGlowSpin, false);
        led.position.set(hw * 0.82, Math.cos(ang) * (L.rHub * 0.82), Math.sin(ang) * (L.rHub * 0.82));
        led.rotation.x = ang;
        rotorPivot.add(led);
    }
    ledGeo.dispose();

    const spokeLen = (L.rRim - L.rHub) + 0.048 * S;
    const spokeMidR = (L.rRim + L.rHub) * 0.5;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, spokeLen, 0.054 * S, 0.012 * S, 1, 2.5));
    const ribGeo = makeRoundedBox(0.036 * S, spokeLen * 0.92, 0.026 * S, 0.007 * S, 1, 2.5);
    for (let i = 0; i < L.spokeCount; i++) {
        const ang = (i / L.spokeCount) * Math.PI * 2;
        const spokeOut = makeMesh(`rover_spoke_outer_${i + 1}`, spokeGeo, matRim);
        spokeOut.position.set(hw * 0.44, Math.cos(ang) * spokeMidR, Math.sin(ang) * spokeMidR);
        spokeOut.rotation.set(ang, 0, -0.14);
        rotorPivot.add(spokeOut);

        const spokeIn = makeMesh(`rover_spoke_inner_${i + 1}`, ribGeo, matHub);
        spokeIn.position.set(-hw * 0.36, Math.cos(ang + 0.16) * spokeMidR, Math.sin(ang + 0.16) * spokeMidR);
        spokeIn.rotation.set(ang + 0.16, 0, 0.12);
        rotorPivot.add(spokeIn);
    }
    spokeGeo.dispose();
    ribGeo.dispose();

    const innerFlangeGeo = makeLatheProfile([
        [0, -hw * 0.94],
        [L.rHub * 0.72, -hw * 0.94],
        [L.rHub * 0.78, -hw * 0.84],
        [0, -hw * 0.84]
    ], 16);
    innerFlangeGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('rover_inner_flange', innerFlangeGeo, matRim)));
    innerFlangeGeo.dispose();

    const studGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.028 * S, 6);
    studGeo.rotateZ(Math.PI * 0.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const stud = makeMesh(`rover_inner_stud_${i + 1}`, studGeo, matChrome);
        stud.position.set(-hw * 0.95, Math.cos(ang) * (L.rHub * 0.54), Math.sin(ang) * (L.rHub * 0.54));
        rotorPivot.add(stud);
    }
    studGeo.dispose();

    if (hasRockGuard) {
        const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            makeCogPoints(12, L.rRim + 0.044 * S, L.rRim + 0.016 * S, 0.52),
            0.036 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }
        ));
        const guardOuter = markNamedPart(makeMesh('rover_beadlock_guard_outer', guardGeo, matAccentSpin));
        guardOuter.position.set(hw * 0.86, 0, 0);
        const guardInner = makeMesh('rover_beadlock_guard_inner', guardGeo, matHub);
        guardInner.position.set(-hw * 0.86, 0, 0);
        rotorPivot.add(guardOuter, guardInner);
        guardGeo.dispose();

        const boltGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.026 * S, 6);
        boltGeo.rotateZ(Math.PI * 0.5);
        for (let i = 0; i < L.boltCount; i++) {
            const ang = (i / L.boltCount) * Math.PI * 2;
            const bOut = makeMesh(`rover_beadlock_bolt_${i + 1}`, boltGeo, matChrome);
            bOut.position.set(hw * 0.90, Math.cos(ang) * (L.rRim - 0.006 * S), Math.sin(ang) * (L.rRim - 0.006 * S));
            rotorPivot.add(bOut);
        }
        boltGeo.dispose();

        const cleatGeo = makeRoundedBox(0.032 * S, 0.068 * S, 0.046 * S, 0.008 * S, 1, 2.4);
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
            const cleat = makeMesh(`rover_shoulder_cleat_${i + 1}`, cleatGeo, matRim);
            cleat.position.set(hw * 0.96, Math.cos(ang) * (L.rWheel - 0.075 * S), Math.sin(ang) * (L.rWheel - 0.075 * S));
            cleat.rotation.x = ang;
            rotorPivot.add(cleat);
        }
        cleatGeo.dispose();
    } else {
        const lipGeo = new THREE.TorusGeometry(L.rRim - 0.004 * S, 0.018 * S, 8, 24);
        lipGeo.rotateY(Math.PI * 0.5);
        const lipOut = makeMesh('rover_rim_lip_outer', lipGeo, matAccentSpin);
        lipOut.position.set(hw * 0.86, 0, 0);
        const lipIn = makeMesh('rover_rim_lip_inner', lipGeo, matHub);
        lipIn.position.set(-hw * 0.86, 0, 0);
        rotorPivot.add(lipOut, lipIn);
        lipGeo.dispose();
    }

    if (hasSuspensionYoke) {
        const yokeGroup = markNamedPart(makeGroup('rover_suspension_yoke'));
        animGroup.add(yokeGroup);

        const spindleX = -hw - 0.065 * S;
        const spindleGeo = makeLatheProfile([
            [0, -0.06 * S],
            [0.115 * S, -0.06 * S],
            [0.125 * S, 0.03 * S],
            [0.095 * S, 0.08 * S],
            [0, 0.08 * S]
        ], 14);
        spindleGeo.rotateZ(Math.PI * 0.5);
        const spindleCollar = markNamedPart(makeMesh('rover_spindle_collar', spindleGeo, matYoke));
        spindleCollar.position.set(spindleX, L.axleY, 0);
        yokeGroup.add(spindleCollar);
        spindleGeo.dispose();

        const bogiePos = [spindleX - 0.04 * S, L.axleY + 0.36 * S, -0.44 * S];
        const bogieMount = markNamedPart(makeMesh(
            'rover_bogie_mount',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.32 * S, 0.025 * S, 2, 2.5)),
            matYoke
        ));
        bogieMount.position.set(bogiePos[0], bogiePos[1], bogiePos[2]);
        yokeGroup.add(bogieMount);

        const panelGeo = makeRecessedPanel(0.032 * S, 0.14 * S, 0.22 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '-x' });
        const accessBay = makeMesh('rover_bogie_access_bay', panelGeo, matHub);
        accessBay.position.set(bogiePos[0] - 0.082 * S, bogiePos[1], bogiePos[2]);
        yokeGroup.add(accessBay);
        panelGeo.dispose();

        mountSurfaceDecal('rover_yoke_stencil', bogieMount, matStencil, [0.22 * S, 0.11 * S], {
            face: '-x', surfaceOffset: 0.022 * S, parent: yokeGroup
        });

        makeStrutBetween('rover_swingarm_main', [spindleX - 0.02 * S, L.axleY, -0.02 * S], [bogiePos[0], bogiePos[1] - 0.04 * S, bogiePos[2] + 0.06 * S], [0.052 * S, 0.060 * S], matYoke, { embed: 0.03 * S, radialSeg: 8, parent: yokeGroup });
        makeStrutBetween('rover_swingarm_brace', [spindleX - 0.02 * S, L.axleY - 0.04 * S, 0.04 * S], [bogiePos[0], bogiePos[1] - 0.09 * S, bogiePos[2] - 0.02 * S], [0.034 * S, 0.038 * S], matHub, { embed: 0.025 * S, radialSeg: 8, parent: yokeGroup });

        const dampBot = [spindleX - 0.02 * S, L.axleY + 0.09 * S, 0.04 * S];
        const dampMid = [spindleX - 0.035 * S, L.axleY + 0.24 * S, -0.15 * S];
        const dampTop = [bogiePos[0] + 0.01 * S, bogiePos[1] + 0.06 * S, bogiePos[2] + 0.11 * S];
        makeStrutBetween('rover_damper_cylinder', dampMid, dampTop, [0.038 * S, 0.040 * S], matYokeAccent, { embed: 0.025 * S, radialSeg: 10, parent: yokeGroup });
        makeStrutBetween('rover_damper_rod', dampBot, dampMid, [0.020 * S, 0.020 * S], matChrome, { embed: 0.03 * S, radialSeg: 10, parent: yokeGroup });

        const fenderR = L.rYokeClear + 0.026 * S;
        const fenderSegGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tireW * 0.96, 0.032 * S, 0.19 * S, 0.008 * S, 1, 2.5));
        const fenderAngles = [-0.62, -0.31, 0.0, 0.31];
        for (let f = 0; f < fenderAngles.length; f++) {
            const fa = fenderAngles[f];
            const plate = makeMesh(`rover_fender_plate_${f + 1}`, fenderSegGeo, f === 1 || f === 2 ? matYokeAccent : matYoke);
            plate.position.set(0, L.axleY + Math.cos(fa) * fenderR, Math.sin(fa) * fenderR);
            plate.rotation.x = fa;
            yokeGroup.add(plate);
        }
        fenderSegGeo.dispose();

        makeStrutBetween('rover_fender_strut_rear', [bogiePos[0] + 0.04 * S, bogiePos[1] + 0.07 * S, bogiePos[2] + 0.06 * S], [-hw * 0.56, L.axleY + Math.cos(-0.62) * fenderR, Math.sin(-0.62) * fenderR], [0.022 * S, 0.024 * S], matHub, { embed: 0.02 * S, radialSeg: 8, parent: yokeGroup });
        makeStrutBetween('rover_fender_strut_top', [bogiePos[0] + 0.04 * S, bogiePos[1] + 0.09 * S, bogiePos[2] + 0.12 * S], [-hw * 0.42, L.axleY + Math.cos(-0.12) * fenderR, Math.sin(-0.12) * fenderR], [0.022 * S, 0.024 * S], matHub, { embed: 0.02 * S, radialSeg: 8, parent: yokeGroup });

        const beaconBase = makeMesh('rover_yoke_beacon_base', makeLatheProfile([[0.046 * S, 0], [0.046 * S, 0.028 * S], [0.036 * S, 0.042 * S], [0, 0.042 * S]], 10), matHub);
        beaconBase.position.set(bogiePos[0], bogiePos[1] + 0.115 * S, bogiePos[2] - 0.06 * S);
        const beaconLens = makeMesh('rover_yoke_beacon_led', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlowStatic, false);
        beaconLens.position.set(bogiePos[0], bogiePos[1] + 0.16 * S, bogiePos[2] - 0.06 * S);
        yokeGroup.add(beaconBase, beaconLens);

        addSocket('port_a', animGroup, [bogiePos[0], bogiePos[1], bogiePos[2] - 0.17 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
        addSocket('port_b', animGroup, [spindleX - 0.07 * S, L.axleY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
        addAutoCollider(yokeGroup, { name: 'col_rover_yoke', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    } else {
        addSocket('port_a', animGroup, [-hw - 0.03 * S, L.axleY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
        addSocket('port_b', animGroup, [hw + 0.03 * S, L.axleY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    }

    addAutoCollider(rotorPivot, { name: 'col_rover_wheel', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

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