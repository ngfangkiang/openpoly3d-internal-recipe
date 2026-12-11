// Asset: spiked_iron_wheel | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy cast-iron rotary spiked wheel mounted on a bolted foundry drive housing with optional curved safety hood.
// Rig: rotary_mechanism (rotor_pivot Z-spin, radial_z AO, pipe_port sockets, analytical mechanism colliders).

export const meta = {
    id: 'spiked_iron_wheel',
    name: 'Spiked Iron Wheel',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hazard_wheel', 'pipe_ports'],
    sceneTags: ['wheel', 'spiked', 'iron', 'crusher', 'factory', 'machinery', 'industrial', 'trap'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'hazard_foundry', 'brass_crusher'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spikeCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        spokeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasSafetyGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Iron Crusher', values: { colorway: 'forged_iron', accentColor: '', spikeCount: 12, spokeCount: 6, hasSafetyGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 8-Spike Rotor', values: { colorway: 'hazard_foundry', accentColor: '', spikeCount: 8, spokeCount: 4, hasSafetyGuard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 16-Spike Mill', values: { colorway: 'brass_crusher', accentColor: '', spikeCount: 16, spokeCount: 8, hasSafetyGuard: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Crusher', values: { colorway: 'forged_iron', accentColor: '#00E5FF', spikeCount: 14, spokeCount: 6, hasSafetyGuard: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open 10-Spike Wheel', values: { colorway: 'hazard_foundry', accentColor: '#FF9E2C', spikeCount: 10, spokeCount: 8, hasSafetyGuard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['foundry_gear_press', 'iron_chain_winch', 'steam_boiler_manifold', 'industrial_belt_crusher'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forged_iron', 'hazard_foundry', 'brass_crusher'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spikeCount = clampInt(options.spikeCount, 8, 16, 12);
    const spokeCount = clampInt(options.spokeCount, 4, 8, 6);
    const hasSafetyGuard = options.hasSafetyGuard !== undefined ? Boolean(options.hasSafetyGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, spikeCount, spokeCount, hasSafetyGuard, nightMode, scale: S });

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
        forged_iron: { housing: '#3A414A', wheel: '#4A525E', spike: '#B8C4D0', trim: '#D4A24C', base: '#282C34', glow: '#FF9E2C' },
        hazard_foundry: { housing: '#323842', wheel: '#3F4652', spike: '#C8D2DC', trim: '#E09F24', base: '#22262E', glow: '#FF3B6B' },
        brass_crusher: { housing: '#483C32', wheel: '#524942', spike: '#D4A24C', trim: '#C68B3A', base: '#2B2826', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.forged_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spikeCount,
        spokeCount,
        baseW: 1.48 * S,
        baseH: 0.16 * S,
        baseD: 1.04 * S,
        housingW: 0.84 * S,
        housingH: 0.78 * S,
        housingD: 0.42 * S,
        rearHousingZ: -0.24 * S,
        axleY: 0.92 * S,
        wheelZ: 0.14 * S,
        rOuter: 0.56 * S,
        rInner: 0.43 * S,
        wheelDepth: 0.18 * S,
        spikeLen: 0.17 * S,
        rHub: 0.165 * S,
        rAxle: 0.082 * S,
        rGuardInner: 0.78 * S,
        rGuardOuter: 0.835 * S
    });

    const matBase = makeMat('mat_wheel_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_wheel_housing', 'metal_hardware', {
        color: pal.housing,
        roughness: 0.42,
        metalness: 0.50,
        hdrMetalness: 0.82,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matIronWheel = makeMat('mat_wheel_iron', 'metal_hardware', {
        color: pal.wheel,
        roughness: 0.36,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microKind: 'metal',
        aoAxis: 'radial_z'
    });
    const matSpikeSteel = makeMat('mat_wheel_spikes', 'metal_hardware', {
        color: pal.spike,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matTrim = makeMat('mat_wheel_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_z'
    });
    const matStaticTrim = makeMat('mat_wheel_static_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_wheel_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matWheelGlow = makeMat('mat_wheel_hub_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        aoAxis: 'radial_z',
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_wheel_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t < 9; t++) {
            const a = (-210 + t * 30) * Math.PI / 180;
            ctx2d.strokeStyle = t >= 7 ? '#FF3B6B' : '#B8C4D0';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15
    });

    const matStencil = makeCanvasDecal('mat_wheel_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242933';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E09F24';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 18, h);
            ctx2d.lineTo(i * 44 - 40, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.14, h * 0.22, w * 0.72, h * 0.56);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAUTION', w * 0.5, h * 0.52, w * 0.64);
    }, { width: 256, height: 128, roughness: 0.55, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wheel_base) matByName.mat_wheel_base.color.set(p.base);
        if (matByName.mat_wheel_housing) matByName.mat_wheel_housing.color.set(p.housing);
        if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.wheel);
        if (matByName.mat_wheel_spikes) matByName.mat_wheel_spikes.color.set(p.spike);
        if (matByName.mat_wheel_trim) matByName.mat_wheel_trim.color.set(p.trim);
        if (matByName.mat_wheel_static_trim) matByName.mat_wheel_static_trim.color.set(p.trim);
        if (matByName.mat_wheel_beacon) {
            matByName.mat_wheel_beacon.color.set(g);
            setDayEmissive(matByName.mat_wheel_beacon, g, 0.30);
            setNightEmissive(matByName.mat_wheel_beacon, g, 1.55);
        }
        if (matByName.mat_wheel_hub_glow) {
            matByName.mat_wheel_hub_glow.color.set(g);
            setDayEmissive(matByName.mat_wheel_hub_glow, g, 0.28);
            setNightEmissive(matByName.mat_wheel_hub_glow, g, 1.45);
        }
    });

    const baseSlab = markNamedPart(makeMesh(
        'wheel_concrete_base',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.5),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const bedPlate = makeMesh(
        'wheel_iron_bedplate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.044 * S, L.baseD - 0.14 * S, 0.012 * S, 2, 2.5)),
        matHousing
    );
    bedPlate.position.set(0, L.baseH + 0.018 * S, 0);
    animGroup.add(bedPlate);

    const housingY = L.baseH + L.housingH * 0.5 + 0.02 * S;
    const housing = markNamedPart(makeMesh(
        'wheel_drive_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.045 * S, 2, 2.55)),
        matHousing
    ));
    housing.position.set(0, housingY, L.rearHousingZ);
    animGroup.add(housing);

    const buttressPts = [
        [-0.24 * S, 0],
        [0.14 * S, 0],
        [0.06 * S, 0.44 * S],
        [-0.18 * S, 0.44 * S]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.10 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
        const buttress = makeMesh(`wheel_side_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matHousing);
        buttress.position.set(sx * (L.housingW * 0.5 + 0.03 * S), L.baseH + 0.02 * S, L.rearHousingZ + 0.02 * S);
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    const anchorBoltGeo = makeRoundedBox(0.062 * S, 0.04 * S, 0.062 * S, 0.012 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`wheel_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matStaticTrim);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.036 * S, sz * (L.baseD * 0.38));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0],
        [0.19 * S, 0],
        [0.19 * S, 0.055 * S],
        [0.145 * S, 0.075 * S],
        [0.145 * S, 0.14 * S],
        [L.rAxle, 0.14 * S],
        [L.rAxle, 0.28 * S],
        [0, 0.28 * S]
    ], 14);
    collarGeo.rotateX(Math.PI * 0.5);
    const axleCollar = markNamedPart(makeMesh('wheel_axle_collar', collarGeo, matHousing));
    axleCollar.position.set(0, L.axleY, L.rearHousingZ + L.housingD * 0.5 - 0.02 * S);
    animGroup.add(axleCollar);
    collarGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.08 * S, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.038 * S],
        [0.112 * S, 0.038 * S],
        [0.112 * S, 0.16 * S],
        [0.08 * S, 0.16 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const flange = makeMesh(`wheel_pipe_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matHousing);
        flange.rotation.z = -sx * Math.PI * 0.5;
        flange.position.set(sx * (L.housingW * 0.5 - 0.01 * S), L.baseH + 0.34 * S, L.rearHousingZ);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    const rearFinGeo = makeRoundedBox(0.64 * S, 0.032 * S, 0.068 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`wheel_rear_fin_${f + 1}`, rearFinGeo, matHousing);
        fin.position.set(0, L.baseH + 0.58 * S + f * 0.095 * S, L.rearHousingZ - L.housingD * 0.5 - 0.024 * S);
        animGroup.add(fin);
    }
    rearFinGeo.dispose();

    const rearHatch = makeMesh(
        'wheel_rear_hatch',
        makeRecessedPanel(0.46 * S, 0.28 * S, 0.044 * S, 0.038 * S, 0.016 * S, 0.008 * S, { upAxis: '-z' }),
        matStaticTrim
    );
    rearHatch.position.set(0, L.baseH + 0.33 * S, L.rearHousingZ - L.housingD * 0.5 - 0.016 * S);
    animGroup.add(rearHatch);

    const gaugeBodyGeo = makeLatheProfile([
        [0, 0],
        [0.105 * S, 0],
        [0.105 * S, 0.045 * S],
        [0.095 * S, 0.056 * S],
        [0, 0.056 * S]
    ], 16);
    const gaugeBody = markNamedPart(makeMesh('wheel_gauge_housing', gaugeBodyGeo, matStaticTrim));
    gaugeBody.rotation.z = -Math.PI * 0.5;
    gaugeBody.position.set(L.housingW * 0.5 - 0.008 * S, L.baseH + 0.62 * S, L.rearHousingZ);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    mountSurfaceDecal('wheel_pressure_gauge', gaugeBody, matGauge, [0.165 * S, 0.165 * S], {
        face: '+x',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const beaconBase = makeMesh(
        'wheel_beacon_base',
        makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.036 * S], [0.052 * S, 0.058 * S], [0, 0.058 * S]], 10),
        matHousing
    );
    beaconBase.position.set(-0.26 * S, L.baseH + L.housingH + 0.008 * S, L.rearHousingZ);
    const beacon = markNamedPart(makeMesh('wheel_status_beacon', new THREE.SphereGeometry(0.062 * S, 10, 8), matGlow, false));
    beacon.position.set(-0.26 * S, L.baseH + L.housingH + 0.078 * S, L.rearHousingZ);
    animGroup.add(beaconBase, beacon);

    const oilCap = makeMesh(
        'wheel_oil_cap',
        makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.045 * S], [0.072 * S, 0.055 * S], [0.072 * S, 0.08 * S], [0, 0.08 * S]], 10),
        matStaticTrim
    );
    oilCap.position.set(0.24 * S, L.baseH + L.housingH + 0.008 * S, L.rearHousingZ);
    animGroup.add(oilCap);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.wheelZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const ringSeg = 32;
    const outerPts = [];
    const innerPts = [];
    for (let i = 0; i < ringSeg; i++) {
        const a = (i / ringSeg) * Math.PI * 2;
        outerPts.push([Math.cos(a) * L.rOuter, Math.sin(a) * L.rOuter]);
        const b = ((ringSeg - i) / ringSeg) * Math.PI * 2;
        innerPts.push([Math.cos(b) * L.rInner, Math.sin(b) * L.rInner]);
    }
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.wheelDepth, 0.016 * S, {
        axis: 'z',
        bevelSegments: 2,
        holes: [innerPts]
    }));
    const wheelRim = markNamedPart(makeMesh('wheel_iron_rim', rimGeo, matIronWheel));
    rotorPivot.add(wheelRim);
    rimGeo.dispose();

    const flangeOuterPts = [];
    const flangeInnerPts = [];
    for (let i = 0; i < ringSeg; i++) {
        const a = (i / ringSeg) * Math.PI * 2;
        flangeOuterPts.push([Math.cos(a) * (L.rInner + 0.032 * S), Math.sin(a) * (L.rInner + 0.032 * S)]);
        const b = ((ringSeg - i) / ringSeg) * Math.PI * 2;
        flangeInnerPts.push([Math.cos(b) * (L.rInner - 0.018 * S), Math.sin(b) * (L.rInner - 0.018 * S)]);
    }
    const innerRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangeOuterPts, L.wheelDepth + 0.022 * S, 0.008 * S, {
        axis: 'z',
        bevelSegments: 1,
        holes: [flangeInnerPts]
    }));
    rotorPivot.add(makeMesh('wheel_inner_flange', innerRingGeo, matTrim));
    innerRingGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.125 * S],
        [L.rHub, -0.125 * S],
        [L.rHub, -0.075 * S],
        [L.rHub * 1.12, -0.06 * S],
        [L.rHub * 1.12, 0.06 * S],
        [L.rHub, 0.075 * S],
        [L.rHub, 0.125 * S],
        [0.095 * S, 0.145 * S],
        [0.075 * S, 0.185 * S],
        [0, 0.195 * S]
    ], 16);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('wheel_hub_boss', hubGeo, matIronWheel)));
    hubGeo.dispose();

    const hubGlowGeo = new THREE.TorusGeometry(0.115 * S, 0.014 * S, 8, 20);
    const hubGlowRing = makeMesh('wheel_hub_glow_ring', hubGlowGeo, matWheelGlow, false);
    hubGlowRing.position.set(0, 0, 0.128 * S);
    rotorPivot.add(hubGlowRing);
    hubGlowGeo.dispose();

    const hubBoltGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.026 * S, 0.007 * S, 1, 2.6);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const bolt = makeMesh(`wheel_hub_bolt_${b + 1}`, hubBoltGeo, matSpikeSteel);
        bolt.position.set(Math.cos(ang) * (L.rHub * 0.78), Math.sin(ang) * (L.rHub * 0.78), 0.126 * S);
        bolt.rotation.z = ang;
        rotorPivot.add(bolt);
    }
    hubBoltGeo.dispose();

    const spokeLen = L.rInner - L.rHub * 0.65 + 0.03 * S;
    const spokeMidR = L.rHub * 0.65 + spokeLen * 0.5;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, spokeLen, 0.088 * S, 0.014 * S, 2, 2.5));
    const spokeRibGeo = makeRoundedBox(0.032 * S, spokeLen * 0.82, 0.106 * S, 0.008 * S, 1, 2.6);
    for (let i = 0; i < L.spokeCount; i++) {
        const ang = (i / L.spokeCount) * Math.PI * 2;
        const sp = makeMesh(`wheel_spoke_${i + 1}`, spokeGeo, matIronWheel);
        sp.position.set(Math.cos(ang) * spokeMidR, Math.sin(ang) * spokeMidR, 0);
        sp.rotation.z = ang - Math.PI * 0.5;
        const rib = makeMesh(`wheel_spoke_rib_${i + 1}`, spokeRibGeo, matTrim);
        rib.position.set(Math.cos(ang) * spokeMidR, Math.sin(ang) * spokeMidR, 0);
        rib.rotation.z = ang - Math.PI * 0.5;
        rotorPivot.add(sp, rib);
    }
    spokeGeo.dispose();
    spokeRibGeo.dispose();

    const rawSpikeGeo = makeLatheProfile([
        [0, 0],
        [0.058 * S, 0],
        [0.058 * S, 0.028 * S],
        [0.044 * S, 0.042 * S],
        [0.022 * S, L.spikeLen * 0.68],
        [0.004 * S, L.spikeLen],
        [0, L.spikeLen]
    ], 6);
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(rawSpikeGeo, true));
    const rivetGeo = makeRoundedBox(0.034 * S, 0.034 * S, L.wheelDepth + 0.036 * S, 0.008 * S, 1, 2.6);
    const rRivet = (L.rOuter + L.rInner) * 0.5;

    for (let i = 0; i < L.spikeCount; i++) {
        const ang = (i / L.spikeCount) * Math.PI * 2;
        const spike = makeMesh(`wheel_spike_${i + 1}`, spikeGeo, matSpikeSteel);
        spike.position.set(Math.cos(ang) * (L.rOuter - 0.018 * S), Math.sin(ang) * (L.rOuter - 0.018 * S), 0);
        spike.rotation.z = ang - Math.PI * 0.5;
        rotorPivot.add(spike);

        const rAng = ang + Math.PI / L.spikeCount;
        const rivet = makeMesh(`wheel_rim_rivet_${i + 1}`, rivetGeo, matTrim);
        rivet.position.set(Math.cos(rAng) * rRivet, Math.sin(rAng) * rRivet, 0);
        rivet.rotation.z = rAng;
        rotorPivot.add(rivet);
    }
    spikeGeo.dispose();
    rivetGeo.dispose();

    if (hasSafetyGuard) {
        const arcSeg = 18;
        const startDeg = 18;
        const endDeg = 162;
        const guardPts = [];
        for (let i = 0; i <= arcSeg; i++) {
            const a = (startDeg + (endDeg - startDeg) * (i / arcSeg)) * Math.PI / 180;
            guardPts.push([Math.cos(a) * L.rGuardOuter, Math.sin(a) * L.rGuardOuter]);
        }
        for (let i = arcSeg; i >= 0; i--) {
            const a = (startDeg + (endDeg - startDeg) * (i / arcSeg)) * Math.PI / 180;
            guardPts.push([Math.cos(a) * L.rGuardInner, Math.sin(a) * L.rGuardInner]);
        }
        const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, L.wheelDepth + 0.12 * S, 0.012 * S, {
            axis: 'z',
            bevelSegments: 2
        }));
        const safetyGuard = markNamedPart(makeMesh('wheel_safety_guard', guardGeo, matHousing));
        safetyGuard.position.set(0, L.axleY, L.wheelZ);
        animGroup.add(safetyGuard);
        guardGeo.dispose();

        const armGeo = makeRoundedBox(0.068 * S, 0.088 * S, 0.44 * S, 0.014 * S, 1, 2.6);
        for (const sx of [-1, 1]) {
            const arm = makeMesh(`wheel_guard_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matStaticTrim);
            arm.position.set(sx * (L.rGuardInner * 0.94), L.axleY + 0.25 * S, L.wheelZ - 0.19 * S);
            animGroup.add(arm);
        }
        armGeo.dispose();

        const stencilPlate = makeMesh(
            'wheel_guard_stencil_plate',
            makeRoundedBox(0.32 * S, 0.14 * S, 0.024 * S, 0.006 * S, 1, 2.5),
            matHousing
        );
        stencilPlate.position.set(0, L.axleY + L.rGuardOuter + 0.01 * S, L.wheelZ + 0.04 * S);
        animGroup.add(stencilPlate);

        mountSurfaceDecal('wheel_hazard_stencil', stencilPlate, matStencil, [0.28 * S, 0.11 * S], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });
    }

    addSocket('port_a', animGroup, [-(L.housingW * 0.5 + 0.15 * S), L.baseH + 0.34 * S, L.rearHousingZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.housingW * 0.5 + 0.15 * S, L.baseH + 0.34 * S, L.rearHousingZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([baseSlab, housing], { name: 'col_wheel_housing', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_wheel_rotor', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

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