// Asset: strongback_transporter_erector | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Articulated orbital launch strongback truss with telescoping erector pistons, rail bogies, HPU rotary fan & drive cog

export const meta = {
    id: 'strongback_transporter_erector',
    name: 'Strongback Transporter Erector',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'hydraulic_erector'],
    sceneTags: ['spaceport', 'launchpad', 'strongback', 'transporter', 'erector', 'gantry', 'industrial', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'hazard_yellow', 'graphite_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerBays: { type: 'number', group: 'proportion', default: 5, min: 4, max: 6, step: 1 },
        hasUmbilicalArm: { type: 'boolean', group: 'structure', default: true },
        hasLightningMast: { type: 'boolean', group: 'structure', default: true },
        erectTiltDeg: { type: 'number', group: 'state', default: 8, min: 0, max: 60, step: 5 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Launchpad Rollback (8 deg)',
            values: { colorway: 'orbital_white', accentColor: '', towerBays: 5, hasUmbilicalArm: true, hasLightningMast: true, erectTiltDeg: 8, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Vertical Pad',
            values: { colorway: 'hazard_yellow', accentColor: '', towerBays: 4, hasUmbilicalArm: false, hasLightningMast: false, erectTiltDeg: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 6-Bay Orbital TE',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', towerBays: 6, hasUmbilicalArm: true, hasLightningMast: true, erectTiltDeg: 5, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Cryo Fueling Ops',
            values: { colorway: 'graphite_stealth', accentColor: '#FF9E2C', towerBays: 5, hasUmbilicalArm: true, hasLightningMast: false, erectTiltDeg: 15, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Mid-Erection Tilt (45 deg)',
            values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', towerBays: 5, hasUmbilicalArm: false, hasLightningMast: true, erectTiltDeg: 45, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_launch_rocket', 'cryo_propellant_tank_farm', 'launchpad_flame_trench_pad', 'crawler_transporter_platform'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'hazard_yellow', 'graphite_stealth'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerBays = clampInt(options.towerBays, 4, 6, 5);
    const hasUmbilicalArm = options.hasUmbilicalArm !== undefined ? Boolean(options.hasUmbilicalArm) : true;
    const hasLightningMast = options.hasLightningMast !== undefined ? Boolean(options.hasLightningMast) : true;
    const erectTiltDeg = clamp(options.erectTiltDeg, 0, 60, 8);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, towerBays, hasUmbilicalArm, hasLightningMast, erectTiltDeg, nightMode, scale: S });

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
        orbital_white: { primary: '#DCE4EC', housing: '#363E48', accent: '#D86A2B', base: '#2B3038', glow: '#FF9E2C' },
        hazard_yellow: { primary: '#D9A528', housing: '#2F353E', accent: '#C93B4B', base: '#252A32', glow: '#00E5FF' },
        graphite_stealth: { primary: '#4D5664', housing: '#272C34', accent: '#2F6FD6', base: '#1E2229', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bayH = 0.68 * S;
    const towerH = bayH * towerBays + 0.24 * S;
    const L = strictLayout({
        S,
        towerBays,
        bayH,
        towerH,
        erectTiltRad: (erectTiltDeg * Math.PI) / 180,
        apronW: 2.48 * S,
        apronH: 0.16 * S,
        apronD: 3.46 * S,
        railGaugeHalf: 0.88 * S,
        railH: 0.12 * S,
        deckW: 2.04 * S,
        deckH: 0.24 * S,
        deckD: 2.98 * S,
        deckY: 0.44 * S,
        deckTopY: 0.56 * S,
        trunnionY: 0.90 * S,
        trunnionZ: 0.46 * S,
        towerHalfW: 0.52 * S,
        towerHalfD: 0.34 * S,
        chordSize: 0.11 * S,
        hpuW: 1.24 * S,
        hpuH: 0.72 * S,
        hpuD: 0.86 * S,
        hpuZ: -1.04 * S,
        mountZ: 1.08 * S,
        pistonX: 0.64 * S,
        pistonBaseY: 0.68 * S,
        pistonBaseZ: -0.52 * S,
        pistonTopY: towerH * 0.40,
        pistonTopZ: -0.26 * S,
        rPistonCyl: 0.068 * S,
        rPistonRod: 0.038 * S,
        rWheel: 0.13 * S,
        rGear: 0.22 * S,
        rRotor: 0.24 * S,
        rGauge: 0.105 * S
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matBase = makeMat('mat_te_concrete', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matRubber = makeMat('mat_te_rubber', 'secondary_trim', {
        color: '#20242A', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matPrimary = makeMat('mat_te_truss', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.56, microKind: 'panel_lines'
    });
    const matHousing = makeMat('mat_te_housing', 'metal_hardware', {
        color: pal.housing, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matAccent = makeMat('mat_te_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.72
    });
    const matChrome = makeMat('mat_te_chrome', 'metal_hardware', {
        color: '#C8D4E0', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_te_gear', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matRotor = makeMat('mat_te_rotor', 'metal_hardware', {
        color: '#9BA8B6', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_te_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_te_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D9A528';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, h - 46);
            ctx2d.lineTo(i + 22, h - 46);
            ctx2d.lineTo(i + 4, h);
            ctx2d.lineTo(i - 18, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 70);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TE-01 STRONGBACK', w * 0.5, 92, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('CRYO LOX // 350 BAR', w * 0.5, 152, w - 56);
    }, {
        width: 512, height: 256, roughness: 0.44, metalness: 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_te_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141920';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 1.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.80, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.1,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_te_truss) matByName.mat_te_truss.color.set(p.primary);
        if (matByName.mat_te_housing) matByName.mat_te_housing.color.set(p.housing);
        if (matByName.mat_te_accent) matByName.mat_te_accent.color.set(p.accent);
        if (matByName.mat_te_concrete) matByName.mat_te_concrete.color.set(p.base);
        if (matByName.mat_te_beacon) {
            matByName.mat_te_beacon.color.set(g);
            setDayEmissive(matByName.mat_te_beacon, g, 0.30);
            setNightEmissive(matByName.mat_te_beacon, g, 1.55);
        }
    });

    // 1. Launchpad Apron, Steel Rails & Bogie Undercarriage
    const apron = markNamedPart(makeMesh(
        'te_apron_plinth',
        makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.03 * S, 2, smoothVal),
        matBase
    ));
    apron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apron);

    const railGeo = makeRoundedBox(0.11 * S, L.railH, L.apronD - 0.14 * S, 0.014 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`te_steel_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matChrome);
        rail.position.set(sgn * L.railGaugeHalf, L.apronH + L.railH * 0.45, 0);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const tieGeo = makeRoundedBox(L.railGaugeHalf * 2 + 0.34 * S, 0.045 * S, 0.14 * S, 0.01 * S, 1, 2.6);
    for (let t = 0; t < 6; t++) {
        const tie = makeMesh(`te_rail_tie_${t + 1}`, tieGeo, matHousing);
        tie.position.set(0, L.apronH + 0.018 * S, -1.30 * S + t * 0.52 * S);
        animGroup.add(tie);
    }
    tieGeo.dispose();

    const deck = markNamedPart(makeMesh(
        'te_crawler_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.035 * S, 2, smoothVal)),
        matHousing
    ));
    deck.position.set(0, L.deckY, 0);
    animGroup.add(deck);

    const bogieGeo = makeRoundedBox(0.24 * S, 0.22 * S, 0.66 * S, 0.025 * S, 1, 2.5);
    const wheelGeo = makeLatheProfile([
        [0, -0.055 * S], [L.rWheel, -0.055 * S], [L.rWheel, 0.055 * S], [0, 0.055 * S]
    ], 12);
    wheelGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bogie = makeMesh(`te_bogie_${tag}`, bogieGeo, matAccent);
            bogie.position.set(sx * L.railGaugeHalf, L.apronH + L.railH + 0.08 * S, sz * 1.04 * S);
            animGroup.add(bogie);
            for (const wOff of [-0.20 * S, 0.20 * S]) {
                const wh = makeMesh(`te_bogie_wheel_${tag}_${wOff > 0 ? 'f' : 'b'}`, wheelGeo, matChrome);
                wh.position.set(sx * L.railGaugeHalf, L.apronH + L.railH + 0.02 * S, sz * 1.04 * S + wOff);
                animGroup.add(wh);
            }
        }
    }
    bogieGeo.dispose();
    wheelGeo.dispose();

    // 2. Forward Launch Mount Ring & 4 Hold-Down Clamps
    const mountRingGeo = makeLatheProfile([
        [0.42 * S, 0], [0.64 * S, 0], [0.60 * S, 0.20 * S], [0.46 * S, 0.20 * S], [0.42 * S, 0]
    ], 18);
    const mountRing = markNamedPart(makeMesh('te_launch_mount_ring', mountRingGeo, matHousing));
    mountRing.position.set(0, L.deckTopY - 0.02 * S, L.mountZ);
    animGroup.add(mountRing);
    mountRingGeo.dispose();

    const clampGeo = makeRoundedBox(0.14 * S, 0.24 * S, 0.20 * S, 0.02 * S, 1, 2.5);
    for (let c = 0; c < 4; c++) {
        const ang = (c * Math.PI) * 0.5 + Math.PI * 0.25;
        const clampMesh = makeMesh(`te_holddown_clamp_${c + 1}`, clampGeo, matAccent);
        clampMesh.position.set(Math.cos(ang) * 0.52 * S, L.deckTopY + 0.22 * S, L.mountZ + Math.sin(ang) * 0.52 * S);
        clampMesh.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    // 3. Aft Hydraulic Power Unit (HPU), Cryo Manifold, Rotary Fan & Drive Gear
    const hpuBody = markNamedPart(makeMesh(
        'te_hpu_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hpuW, L.hpuH, L.hpuD, 0.04 * S, 2, smoothVal)),
        matHousing
    ));
    hpuBody.position.set(0, L.deckTopY + L.hpuH * 0.5 - 0.02 * S, L.hpuZ);
    animGroup.add(hpuBody);

    const louverGeo = makeRecessedPanel(0.46 * S, 0.42 * S, 0.07 * S, 0.04 * S, 0.03 * S, 0.01 * S, { upAxis: '+x' });
    const hpuVentL = makeMesh('te_hpu_vent_l', louverGeo, matPrimary);
    hpuVentL.position.set(L.hpuW * 0.5 + 0.015 * S, L.deckTopY + L.hpuH * 0.52, L.hpuZ);
    animGroup.add(hpuVentL);
    louverGeo.dispose();

    // Asymmetric cryo manifold + side pressure tank on -X side of HPU
    const tankGeo = makeLatheProfile([
        [0, -0.34 * S], [0.15 * S, -0.28 * S], [0.16 * S, 0.26 * S], [0.12 * S, 0.34 * S], [0, 0.36 * S]
    ], 14);
    const cryoTank = markNamedPart(makeMesh('te_cryo_accumulator_tank', tankGeo, matPrimary));
    cryoTank.position.set(-L.hpuW * 0.5 - 0.20 * S, L.deckTopY + 0.38 * S, L.hpuZ + 0.06 * S);
    animGroup.add(cryoTank);
    tankGeo.dispose();

    const tankPipe = makeMesh(
        'te_cryo_tank_pipe',
        makeTaperedTube([
            [-L.hpuW * 0.5 - 0.20 * S, L.deckTopY + 0.72 * S, L.hpuZ + 0.06 * S],
            [-L.hpuW * 0.5 - 0.20 * S, L.deckTopY + 0.84 * S, L.hpuZ + 0.06 * S],
            [-L.hpuW * 0.36, L.deckTopY + 0.84 * S, L.hpuZ + 0.06 * S],
            [-L.hpuW * 0.36, L.deckTopY + 0.68 * S, L.hpuZ + 0.06 * S]
        ], 0.036 * S, 14, 8),
        matChrome
    );
    animGroup.add(tankPipe);

    // Side propellant pipe ports (port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.04 * S], [0.105 * S, 0.04 * S], [0.105 * S, 0.22 * S], [0, 0.22 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`te_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matChrome);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.deckW * 0.44), L.deckTopY + 0.14 * S, -0.34 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Circular dial bezel + pressure gauge decal on HPU front-right face
    const dialHousingGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.18, 0], [L.rGauge * 1.18, 0.05 * S], [L.rGauge * 1.04, 0.06 * S], [0, 0.06 * S]
    ], 18);
    dialHousingGeo.rotateX(Math.PI * 0.5);
    const dialBezel = makeMesh('te_pressure_dial_bezel', dialHousingGeo, matChrome);
    dialBezel.position.set(0.34 * S, L.deckTopY + 0.48 * S, L.hpuZ + L.hpuD * 0.5 - 0.01 * S);
    animGroup.add(dialBezel);
    dialHousingGeo.dispose();

    mountSurfaceDecal('te_pressure_gauge_face', dialBezel, matGauge, [L.rGauge * 1.78, L.rGauge * 1.78], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear stencil nameplate on HPU back face (-Z) for back_34 visual richness
    mountSurfaceDecal('te_hpu_rear_stencil', hpuBody, matStencil, [0.78 * S, 0.38 * S], {
        face: '-z', offsetUV: [-0.14 * S, 0.04 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Mandatory Continuous Rotary Node 1: HPU Top Cooling Fan (rotor_pivot, Y-axis, radial_y AO)
    const shroudGeo = makeLatheProfile([
        [L.rRotor * 1.06, 0], [L.rRotor * 1.24, 0], [L.rRotor * 1.20, 0.12 * S], [L.rRotor * 1.04, 0.12 * S], [L.rRotor * 1.06, 0]
    ], 18);
    const fanShroud = makeMesh('te_hpu_fan_shroud', shroudGeo, matAccent);
    fanShroud.position.set(-0.22 * S, L.deckTopY + L.hpuH - 0.03 * S, L.hpuZ);
    animGroup.add(fanShroud);
    shroudGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [-0.22 * S, L.deckTopY + L.hpuH + 0.04 * S, L.hpuZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fanHubGeo = makeLatheProfile([[0, -0.04 * S], [0.075 * S, -0.04 * S], [0.068 * S, 0.045 * S], [0, 0.045 * S]], 12);
    rotorPivot.add(makeMesh('te_cooling_fan_hub', fanHubGeo, matRotor));
    fanHubGeo.dispose();
    const bladeGeo = makeRoundedBox(L.rRotor * 0.88, 0.018 * S, 0.075 * S, 0.005 * S, 1, 2.6);
    for (let b = 0; b < 6; b++) {
        const ang = (b * Math.PI * 2) / 6;
        const blade = makeMesh(`te_cooling_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(Math.cos(ang) * L.rRotor * 0.48, 0, Math.sin(ang) * L.rRotor * 0.48);
        blade.rotation.set(0.28, -ang, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // Mandatory Continuous Rotary Node 2: HPU Rear Drive Cog (gear_pivot, Z-axis, radial_z AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0.40 * S, L.deckTopY + 0.36 * S, L.hpuZ - L.hpuD * 0.5 - 0.07 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.08 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('te_hpu_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const cogHubGeo = makeLatheProfile([[0, -0.06 * S], [0.08 * S, -0.06 * S], [0.08 * S, 0.06 * S], [0, 0.06 * S]], 12);
    cogHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('te_hpu_gear_hub', cogHubGeo, matHousing));
    cogHubGeo.dispose();

    // Status beacon on HPU upper-right corner
    const hpuBeaconBase = makeMesh('te_hpu_beacon_base', makeLatheProfile([[0, 0], [0.07 * S, 0], [0.055 * S, 0.06 * S], [0, 0.06 * S]], 10), matHousing);
    hpuBeaconBase.position.set(0.42 * S, L.deckTopY + L.hpuH - 0.02 * S, L.hpuZ - 0.24 * S);
    const hpuBeacon = makeMesh('te_hpu_status_beacon', new THREE.SphereGeometry(0.055 * S, 10, 8), matGlow, false);
    hpuBeacon.position.set(0.42 * S, L.deckTopY + L.hpuH + 0.06 * S, L.hpuZ - 0.24 * S);
    animGroup.add(hpuBeaconBase, hpuBeacon);

    // 4. Trunnion Hinge Pedestals & Piston Base Clevises
    const trunnionGeo = makeBeveledExtrude([
        [-0.26 * S, 0], [0.26 * S, 0], [0.16 * S, 0.42 * S], [-0.16 * S, 0.42 * S]
    ], 0.14 * S, 0.014 * S, { axis: 'x', bevelSegments: 1 });
    const pinGeo = makeLatheProfile([[0, -0.14 * S], [0.065 * S, -0.14 * S], [0.065 * S, 0.14 * S], [0, 0.14 * S]], 12);
    pinGeo.rotateZ(Math.PI * 0.5);
    const clevisGeo = makeRoundedBox(0.16 * S, 0.18 * S, 0.22 * S, 0.02 * S, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const trun = makeMesh(`te_trunnion_pedestal_${tag}`, trunnionGeo, matAccent);
        trun.position.set(sgn * (L.towerHalfW + 0.11 * S), L.deckTopY - 0.02 * S, L.trunnionZ);
        animGroup.add(trun);

        const pin = makeMesh(`te_trunnion_pin_${tag}`, pinGeo, matChrome);
        pin.position.set(sgn * (L.towerHalfW + 0.06 * S), L.trunnionY, L.trunnionZ);
        animGroup.add(pin);

        const clevis = makeMesh(`te_piston_clevis_${tag}`, clevisGeo, matHousing);
        clevis.position.set(sgn * L.pistonX, L.pistonBaseY - 0.03 * S, L.pistonBaseZ);
        animGroup.add(clevis);
    }
    trunnionGeo.dispose();
    pinGeo.dispose();
    clevisGeo.dispose();

    // 5. Articulated Strongback Lattice Truss (strongback_pivot -> strongback_offset)
    const strongbackPivot = markNamedPart(mountPivotAtLocal('strongback_pivot', animGroup, [0, L.trunnionY, L.trunnionZ], {
        role: 'erector_hinge', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-85, 5] }
    }));
    const strongbackOffset = makeOffsetGroup(strongbackPivot, 'strongback_offset', { rot: [-L.erectTiltRad, 0, 0] });

    // Base yoke beam spanning between trunnion pins
    const yokeBeam = makeMesh(
        'te_strongback_yoke',
        makeRoundedBox((L.towerHalfW + 0.12 * S) * 2, 0.18 * S, L.towerHalfD * 2 + 0.14 * S, 0.024 * S, 1, 2.5),
        matHousing
    );
    yokeBeam.position.set(0, 0, 0);
    strongbackOffset.add(yokeBeam);

    // 4 Corner Main Box-Girder Chords
    const chordGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chordSize, L.towerH, L.chordSize, 0.016 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const chord = makeMesh(`te_truss_chord_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, chordGeo, matPrimary);
            chord.position.set(sx * L.towerHalfW, L.towerH * 0.5, sz * L.towerHalfD);
            strongbackOffset.add(chord);
        }
    }
    chordGeo.dispose();

    // Bay Cross-Braces & Diagonal Lattice Struts
    const braceXGeo = makeRoundedBox(L.towerHalfW * 2 - 0.04 * S, 0.068 * S, 0.068 * S, 0.01 * S, 1, 2.5);
    const braceZGeo = makeRoundedBox(0.068 * S, 0.068 * S, L.towerHalfD * 2 - 0.04 * S, 0.01 * S, 1, 2.5);
    for (let b = 0; b <= L.towerBays; b++) {
        const yLvl = 0.12 * S + b * L.bayH;
        for (const sz of [-1, 1]) {
            const bx = makeMesh(`te_bay_xbrace_${b}_${sz > 0 ? 'f' : 'b'}`, braceXGeo, matPrimary);
            bx.position.set(0, yLvl, sz * L.towerHalfD);
            strongbackOffset.add(bx);
        }
        for (const sx of [-1, 1]) {
            const bz = makeMesh(`te_bay_zbrace_${b}_${sx > 0 ? 'l' : 'r'}`, braceZGeo, matPrimary);
            bz.position.set(sx * L.towerHalfW, yLvl + 0.014 * S, 0);
            strongbackOffset.add(bz);
        }
        if (b < L.towerBays) {
            const yNext = yLvl + L.bayH;
            const flip = b % 2 === 0 ? 1 : -1;
            makeStrutBetween(
                `te_diag_back_${b}`,
                [-flip * L.towerHalfW, yLvl, -L.towerHalfD],
                [flip * L.towerHalfW, yNext, -L.towerHalfD],
                0.028 * S, matHousing, { embed: 0.02 * S, radialSeg: 6, parent: strongbackOffset }
            );
            for (const sx of [-1, 1]) {
                makeStrutBetween(
                    `te_diag_side_${b}_${sx > 0 ? 'l' : 'r'}`,
                    [sx * L.towerHalfW, yLvl, -flip * L.towerHalfD],
                    [sx * L.towerHalfW, yNext, flip * L.towerHalfD],
                    0.026 * S, matHousing, { embed: 0.02 * S, radialSeg: 6, parent: strongbackOffset }
                );
            }
        }
    }
    braceXGeo.dispose();
    braceZGeo.dispose();

    // Central Cryo Propellant Spine Conduit along aft (-Z) truss face
    const spinePipe = makeMesh(
        'te_cryo_spine_pipe',
        makeTaperedTube([
            [0, 0.06 * S, -L.towerHalfD - 0.08 * S],
            [0, L.towerH * 0.5, -L.towerHalfD - 0.08 * S],
            [0, L.towerH - 0.14 * S, -L.towerHalfD - 0.08 * S]
        ], 0.056 * S, 12, 8),
        matChrome
    );
    strongbackOffset.add(spinePipe);

    // Upper Piston Lug Mounts on Strongback Truss
    const lugGeo = makeRoundedBox(0.14 * S, 0.22 * S, 0.20 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const lug = makeMesh(`te_piston_upper_lug_${sgn > 0 ? 'l' : 'r'}`, lugGeo, matAccent);
        lug.position.set(sgn * L.pistonX, L.pistonTopY, L.pistonTopZ + 0.06 * S);
        strongbackOffset.add(lug);
    }
    lugGeo.dispose();

    // Sculpted Rocket Clamp Cradles (Mid & Upper) facing +Z
    const cradlePts = [
        [-0.50 * S, -0.06 * S], [0.50 * S, -0.06 * S], [0.50 * S, 0.44 * S],
        [0.34 * S, 0.44 * S], [0.28 * S, 0.16 * S], [-0.28 * S, 0.16 * S],
        [-0.34 * S, 0.44 * S], [-0.50 * S, 0.44 * S]
    ];
    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.14 * S, 0.014 * S, { axis: 'y', bevelSegments: 1 }));
    const padGeo = makeRoundedBox(0.10 * S, 0.12 * S, 0.24 * S, 0.016 * S, 1, 2.6);
    const cradleLevels = [L.towerH * 0.46, L.towerH * 0.80];
    for (let i = 0; i < cradleLevels.length; i++) {
        const cy = cradleLevels[i];
        const cradle = markNamedPart(makeMesh(`te_rocket_cradle_${i + 1}`, cradleGeo, matAccent));
        cradle.position.set(0, cy, L.towerHalfD + 0.04 * S);
        strongbackOffset.add(cradle);
        for (const sx of [-1, 1]) {
            const pad = makeMesh(`te_cradle_pad_${i + 1}_${sx > 0 ? 'l' : 'r'}`, padGeo, matRubber);
            pad.position.set(sx * 0.30 * S, cy, L.towerHalfD + 0.30 * S);
            strongbackOffset.add(pad);
        }
    }
    cradleGeo.dispose();
    padGeo.dispose();

    // Crown Deck Cap
    const crownCap = markNamedPart(makeMesh(
        'te_crown_platform',
        makeRoundedBox(L.towerHalfW * 2 + 0.20 * S, 0.12 * S, L.towerHalfD * 2 + 0.20 * S, 0.02 * S, 1, 2.5),
        matHousing
    ));
    crownCap.position.set(0, L.towerH + 0.04 * S, 0);
    strongbackOffset.add(crownCap);

    // 6. Optional Structure 1: Quick-Disconnect Umbilical Swing Arm (hasUmbilicalArm)
    if (hasUmbilicalArm) {
        const umbPivot = markNamedPart(mountPivotAtLocal('umbilical_arm_pivot', strongbackOffset, [0, L.towerH - 0.14 * S, L.towerHalfD + 0.04 * S], {
            role: 'umbilical_swing', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 10] }
        }));
        const armBoom = makeMesh('te_umbilical_boom', makeRoundedBox(0.28 * S, 0.14 * S, 0.64 * S, 0.02 * S, 1, 2.5), matPrimary);
        armBoom.position.set(0, 0, 0.30 * S);
        const qdHead = makeMesh('te_umbilical_qd_head', makeRoundedBox(0.36 * S, 0.24 * S, 0.16 * S, 0.022 * S, 1, 2.5), matAccent);
        qdHead.position.set(0, -0.02 * S, 0.62 * S);
        umbPivot.add(armBoom, qdHead);

        for (const sx of [-1, 1]) {
            const hose = makeMesh(
                `te_umbilical_hose_${sx > 0 ? 'l' : 'r'}`,
                makeTaperedTube([
                    [sx * 0.11 * S, -0.04 * S, 0.04 * S],
                    [sx * 0.14 * S, -0.22 * S, 0.30 * S],
                    [sx * 0.11 * S, -0.06 * S, 0.58 * S]
                ], 0.024 * S, 12, 8),
                matRubber
            );
            umbPivot.add(hose);
        }
    }

    // 7. Optional Structure 2: Asymmetric Crown Lightning Mast & Telemetry Box (hasLightningMast)
    if (hasLightningMast) {
        const mastBase = makeMesh('te_telemetry_box', makeRoundedBox(0.26 * S, 0.22 * S, 0.22 * S, 0.022 * S, 1, 2.5), matPrimary);
        mastBase.position.set(L.towerHalfW - 0.08 * S, L.towerH + 0.18 * S, -0.08 * S);
        const mastPoleGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.024 * S, 0.72 * S], [0.012 * S, 0.96 * S], [0, 0.98 * S]
        ], 10);
        const mastPole = markNamedPart(makeMesh('te_lightning_mast', mastPoleGeo, matChrome));
        mastPole.position.set(L.towerHalfW - 0.08 * S, L.towerH + 0.26 * S, -0.08 * S);
        mastPoleGeo.dispose();
        const crownBeacon = makeMesh('te_crown_obstruction_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false);
        crownBeacon.position.set(L.towerHalfW - 0.08 * S, L.towerH + 1.24 * S, -0.08 * S);
        strongbackOffset.add(mastBase, mastPole, crownBeacon);
    }

    // 8. Twin Coupled Hydraulic Erector Pistons (look_at_pair via buildTelescopingPiston)
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `erector_piston_${sgn > 0 ? 'l' : 'r'}`,
            animGroup,
            [sgn * L.pistonX, L.pistonBaseY, L.pistonBaseZ],
            strongbackOffset,
            [sgn * L.pistonX, L.pistonTopY, L.pistonTopZ],
            [L.rPistonCyl, L.rPistonRod],
            { cylinder: matAccent, rod: matChrome },
            { embed: 0.03 * S, overlapRatio: 0.45, maxStrokeRatio: 1.85 }
        );
    }

    // 9. Hardware Interface Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.deckW * 0.44 - 0.22 * S, L.deckTopY + 0.14 * S, -0.34 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.deckW * 0.44 + 0.22 * S, L.deckTopY + 0.14 * S, -0.34 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', strongbackOffset, [0, L.towerH * 0.80, L.towerHalfD + 0.46 * S], [0, 0, 0], { accepts: ['prop_small', 'pipe_port'] });

    addAutoCollider([apron, deck, hpuBody, mountRing], { name: 'col_crawler_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([strongbackOffset], { name: 'col_strongback_truss', type: 'box', parentNode: strongbackOffset, layer: 'mechanism' });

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