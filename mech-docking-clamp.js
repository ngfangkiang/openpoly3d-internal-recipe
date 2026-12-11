// Asset: mech_docking_clamp | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Heavy hangar gantry docking clamp with rotary torque drive, coupled telescoping pistons,
// articulated twin C-clamp jaws, pressure gauge, and optional overhead umbilical arch.

export const meta = {
    id: 'mech_docking_clamp',
    name: 'Mech Docking Clamp',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'docking_clamp'],
    sceneTags: ['mech', 'docking', 'clamp', 'gantry', 'hangar', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'naval_steel', 'orbital_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        clampOpen: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.05 },
        hasUmbilicalArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hangar Hazard Clamp', values: { colorway: 'hazard_amber', accentColor: '', teethCount: 12, clampOpen: 0.25, hasUmbilicalArch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Locked Cradle', values: { colorway: 'naval_steel', accentColor: '', teethCount: 8, clampOpen: 0.0, hasUmbilicalArch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Orbital Heavy Bay', values: { colorway: 'orbital_white', accentColor: '', teethCount: 16, clampOpen: 0.65, hasUmbilicalArch: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Lock', values: { colorway: 'hazard_amber', accentColor: '#00E5FF', teethCount: 12, clampOpen: 0.15, hasUmbilicalArch: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Top Naval Clamp', values: { colorway: 'naval_steel', accentColor: '#FF9E2C', teethCount: 14, clampOpen: 0.85, hasUmbilicalArch: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mech_maintenance_gantry', 'hangar_hydraulic_lift', 'orbital_power_conduit', 'heavy_mech_bay_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'naval_steel', 'orbital_white'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 8, 16, 12);
    const clampOpen = clamp(options.clampOpen, 0.0, 1.0, 0.25);
    const hasUmbilicalArch = options.hasUmbilicalArch !== undefined ? Boolean(options.hasUmbilicalArch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, clampOpen, hasUmbilicalArch, nightMode, scale: S });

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
        hazard_amber: { armor: '#D8962C', frame: '#3A414A', gear: '#D4A24C', base: '#2B3038', rubber: '#262A30', glow: '#FF9E2C' },
        naval_steel: { armor: '#52687E', frame: '#323A45', gear: '#B8C4D0', base: '#252A32', rubber: '#22262C', glow: '#00E5FF' },
        orbital_white: { armor: '#DCE4EC', frame: '#3E4652', gear: '#D4A24C', base: '#2C313A', rubber: '#282C34', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        teethCount,
        clampOpen,
        hasUmbilicalArch,
        baseW: 1.92 * S,
        baseH: 0.20 * S,
        baseD: 1.52 * S,
        towerW: 1.08 * S,
        towerH: 1.48 * S,
        towerD: 0.54 * S,
        towerZ: -0.38 * S,
        gearY: 0.96 * S,
        gearZ: -0.02 * S,
        rGear: 0.28 * S,
        armY: 0.96 * S,
        trunnionX: 0.58 * S,
        trunnionZ: -0.20 * S,
        upperX: 0.24 * S,
        upperZ: 0.62 * S,
        forearmX: -0.34 * S,
        forearmZ: 0.34 * S,
        pistonBaseX: 0.44 * S,
        pistonBaseZ: -0.52 * S,
        pistonArmX: 0.16 * S,
        pistonArmZ: 0.34 * S,
        portX: 0.64 * S,
        portY: 0.54 * S,
        rFlange: 0.14 * S,
        rTank: 0.12 * S,
        rGauge: 0.105 * S,
        rBeacon: 0.08 * S,
        rPin: 0.055 * S,
        archTopY: 1.98 * S
    });

    const matArmor = makeMat('mat_clamp_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.42,
        metalness: 0.20,
        hdrMetalness: 0.35,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_clamp_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.40,
        metalness: 0.50,
        hdrMetalness: 0.84,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matGear = makeMat('mat_clamp_gear', 'metal_hardware', {
        color: pal.gear,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matRotor = makeMat('mat_clamp_rotor', 'metal_hardware', {
        color: pal.gear,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_clamp_chrome', 'metal_hardware', {
        color: '#C8D4E0',
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matBase = makeMat('mat_clamp_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04
    });
    const matRubber = makeMat('mat_clamp_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.85,
        metalness: 0.03,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_clamp_glass', 'glass_clear', {
        color: '#9AD8F6',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matGlow = makeMat('mat_clamp_glow', 'emissive_core', {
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

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_clamp_armor) matByName.mat_clamp_armor.color.set(p.armor);
        if (matByName.mat_clamp_frame) matByName.mat_clamp_frame.color.set(p.frame);
        if (matByName.mat_clamp_gear) matByName.mat_clamp_gear.color.set(p.gear);
        if (matByName.mat_clamp_rotor) matByName.mat_clamp_rotor.color.set(p.gear);
        if (matByName.mat_clamp_base) matByName.mat_clamp_base.color.set(p.base);
        if (matByName.mat_clamp_glow) {
            matByName.mat_clamp_glow.color.set(g);
            setDayEmissive(matByName.mat_clamp_glow, g, 0.30);
            setNightEmissive(matByName.mat_clamp_glow, g, 1.55);
        }
    });

    const baseSlab = markNamedPart(makeMesh(
        'dock_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const deckPlate = markNamedPart(makeMesh(
        'dock_bay_deck_plate',
        makeRecessedPanel(1.16 * S, 0.05 * S, 0.88 * S, 0.08 * S, 0.022 * S, 0.010 * S, { upAxis: '+y' }),
        matFrame
    ));
    deckPlate.position.set(0, L.baseH + 0.018 * S, 0.24 * S);
    animGroup.add(deckPlate);

    const boltGeo = makeRoundedBox(0.075 * S, 0.044 * S, 0.075 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`dock_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.016 * S, sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.11 * S, 0.24 * S, 0.02 * S, 2, 2.4, 0.82));
    for (const sx of [-1, 1]) {
        const chock = makeMesh(`dock_foot_chock_${sx > 0 ? 'l' : 'r'}`, chockGeo, matArmor);
        chock.position.set(sx * 0.46 * S, L.baseH + 0.05 * S, 0.56 * S);
        animGroup.add(chock);
    }
    chockGeo.dispose();

    const curbGeo = makeRoundedBox(0.12 * S, 0.06 * S, 0.84 * S, 0.014 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const curb = makeMesh(`dock_side_curb_${sx > 0 ? 'l' : 'r'}`, curbGeo, matRubber);
        curb.position.set(sx * 0.78 * S, L.baseH + 0.024 * S, 0.20 * S);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    const towerBody = markNamedPart(makeMesh(
        'dock_umbilical_tower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.045 * S, 2, 2.5)),
        matFrame
    ));
    towerBody.position.set(0, L.baseH + L.towerH * 0.5 - 0.02 * S, L.towerZ);
    animGroup.add(towerBody);

    const frontBay = makeMesh(
        'dock_tower_front_bay',
        makeRecessedPanel(0.82 * S, 0.78 * S, 0.09 * S, 0.07 * S, 0.04 * S, 0.012 * S, { upAxis: '+z' }),
        matArmor
    );
    frontBay.position.set(0, L.baseH + 0.78 * S, L.towerZ + L.towerD * 0.5 + 0.03 * S);
    animGroup.add(frontBay);

    const finGeo = makeRoundedBox(0.84 * S, 0.038 * S, 0.09 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`dock_rear_fin_${i + 1}`, finGeo, matFrame);
        fin.position.set(0, L.baseH + 0.34 * S + i * 0.22 * S, L.towerZ - L.towerD * 0.5 - 0.03 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const tankGeo = makeLatheProfile([
        [0, 0],
        [L.rTank * 0.78, 0],
        [L.rTank, 0.06 * S],
        [L.rTank, 0.66 * S],
        [L.rTank * 0.72, 0.74 * S],
        [0.035 * S, 0.76 * S],
        [0.035 * S, 0.80 * S],
        [0, 0.80 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const tank = makeMesh(`dock_accumulator_tank_${sx > 0 ? 'l' : 'r'}`, tankGeo, matArmor);
        tank.position.set(sx * 0.32 * S, L.baseH + 0.16 * S, L.towerZ - L.towerD * 0.5 - 0.11 * S);
        animGroup.add(tank);

        const hosePts = [
            [sx * 0.32 * S, L.baseH + 0.94 * S, L.towerZ - L.towerD * 0.5 - 0.11 * S],
            [sx * 0.34 * S, L.baseH + 1.12 * S, L.towerZ - L.towerD * 0.5 - 0.09 * S],
            [sx * 0.26 * S, L.baseH + 1.16 * S, L.towerZ - L.towerD * 0.35]
        ];
        const hose = makeMesh(`dock_rear_hose_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(hosePts, 0.026 * S, 10, 8), matRubber);
        animGroup.add(hose);
    }
    tankGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [L.rFlange, 0],
        [L.rFlange, 0.04 * S],
        [L.rFlange * 0.78, 0.04 * S],
        [L.rFlange * 0.78, 0.16 * S],
        [L.rFlange * 0.58, 0.16 * S],
        [0, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`dock_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.towerW * 0.5 - 0.02 * S), L.portY, L.towerZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.gearY, L.gearZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.teethCount, L.rGear, L.rGear * 0.78, 0.46),
        0.09 * S,
        0.012 * S,
        { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('dock_torque_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.075 * S],
        [0.105 * S, -0.075 * S],
        [0.105 * S, 0.075 * S],
        [0.065 * S, 0.09 * S],
        [0, 0.09 * S]
    ], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('dock_gear_hub', hubGeo, matFrame));
    hubGeo.dispose();

    const gaugeCaseGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge, 0],
        [L.rGauge, 0.055 * S],
        [L.rGauge * 0.88, 0.065 * S],
        [0, 0.065 * S]
    ], 16);
    gaugeCaseGeo.rotateX(Math.PI * 0.5);
    const gaugeCase = makeMesh('dock_pressure_gauge_case', gaugeCaseGeo, matFrame);
    gaugeCase.position.set(-0.28 * S, L.baseH + 0.48 * S, L.towerZ + L.towerD * 0.5 + 0.04 * S);
    animGroup.add(gaugeCase);
    gaugeCaseGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_dock_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, -Math.PI * 0.25, Math.PI * 0.22);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(w * 0.75, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('dock_pressure_gauge_face', gaugeCase, matGaugeDecal, [0.16 * S, 0.16 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const beaconBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rBeacon * 1.18, 0],
        [L.rBeacon * 1.18, 0.045 * S],
        [L.rBeacon * 0.92, 0.065 * S],
        [0, 0.065 * S]
    ], 12);
    const beaconBase = makeMesh('dock_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(0.32 * S, L.baseH + L.towerH - 0.03 * S, L.towerZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0.32 * S, L.baseH + L.towerH + 0.06 * S, L.towerZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const reflector = makeMesh('dock_beacon_reflector', makeRoundedBox(0.068 * S, 0.08 * S, 0.036 * S, 0.008 * S, 1, 2.4), matRotor);
    rotorPivot.add(reflector);
    const beaconCore = makeMesh('dock_beacon_core', new THREE.SphereGeometry(0.034 * S, 10, 8), matGlow, false);
    beaconCore.position.set(0, 0, 0.022 * S);
    rotorPivot.add(beaconCore);

    const domeGeo = makeLatheProfile([
        [0, 0],
        [L.rBeacon, 0],
        [L.rBeacon, 0.095 * S],
        [L.rBeacon * 0.72, 0.145 * S],
        [0, 0.16 * S]
    ], 14);
    const beaconDome = makeMesh('dock_beacon_dome', domeGeo, matGlass, false);
    beaconDome.position.set(0.32 * S, L.baseH + L.towerH + 0.02 * S, L.towerZ);
    animGroup.add(beaconDome);
    domeGeo.dispose();

    const consolePedestal = makeMesh(
        'dock_console_pedestal',
        makeRoundedBox(0.24 * S, 0.86 * S, 0.24 * S, 0.022 * S, 2, 2.5),
        matFrame
    );
    consolePedestal.position.set(-0.78 * S, L.baseH + 0.41 * S, -0.46 * S);
    animGroup.add(consolePedestal);

    const consoleHead = markNamedPart(makeMesh(
        'dock_console_head',
        bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.28 * S, 0.22 * S, 0.024 * S, 2, 2.5)),
        matArmor
    ));
    consoleHead.position.set(-0.78 * S, L.baseH + 0.92 * S, -0.44 * S);
    animGroup.add(consoleHead);

    const matConsoleScreen = makeCanvasDecal('mat_dock_console_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('CLAMP LOCK', 28, 66, w - 56);
        ctx2d.fillStyle = '#9AD8F6';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('HYD: 240 BAR', 28, 114, w - 56);
        ctx2d.fillText('TORQ: NOMINAL', 28, 152, w - 56);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(28, 182, w - 90, 26);
    }, {
        width: 256,
        height: 256,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.30
    });
    mountSurfaceDecal('dock_console_screen', consoleHead, matConsoleScreen, [0.25 * S, 0.19 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const consoleConduit = makeMesh(
        'dock_console_conduit',
        makeTaperedTube([
            [-0.78 * S, L.baseH + 0.26 * S, -0.46 * S],
            [-0.66 * S, L.baseH + 0.26 * S, -0.44 * S],
            [-0.50 * S, L.baseH + 0.32 * S, L.towerZ]
        ], 0.028 * S, 10, 8),
        matRubber
    );
    animGroup.add(consoleConduit);

    const openYawRad = 0.06 + L.clampOpen * 0.48;
    const forearmCurlRad = 0.38 - L.clampOpen * 0.28;
    const clampRoots = {};

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        const trunnion = makeMesh(
            `dock_trunnion_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.30 * S, 0.28 * S, 0.024 * S, 2, 2.5)),
            matFrame
        );
        trunnion.position.set(sgn * (L.towerW * 0.5 + 0.04 * S), L.armY, L.trunnionZ);
        animGroup.add(trunnion);

        const clampPivot = markNamedPart(mountPivotAtLocal(`clamp_${side}_pivot`, animGroup, [sgn * L.trunnionX, L.armY, L.trunnionZ], {
            role: 'clamp_shoulder',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [-15, 45] : [-45, 15] }
        }));
        const clampOffset = makeOffsetGroup(clampPivot, `clamp_${side}_offset`, { rot: [0, sgn * openYawRad, 0] });

        const shoulderPin = makeMesh(
            `dock_shoulder_pin_${side}`,
            makeLatheProfile([
                [0, -0.17 * S],
                [L.rPin, -0.17 * S],
                [L.rPin, 0.17 * S],
                [0, 0.17 * S]
            ], 12),
            matChrome
        );
        clampOffset.add(shoulderPin);

        const upperBoom = makeStrutBetween(
            `dock_upper_boom_${side}`,
            [0, 0, 0],
            [sgn * L.upperX, 0, L.upperZ],
            [0.085 * S, 0.072 * S],
            matFrame,
            { embed: 0.02 * S, radialSeg: 10, parent: clampOffset }
        );
        const boomMidX = sgn * L.upperX * 0.5;
        const boomMidZ = L.upperZ * 0.5;
        const boomYaw = Math.atan2(sgn * L.upperX, L.upperZ);

        const boomArmor = markNamedPart(makeMesh(
            `dock_boom_armor_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.22 * S, 0.54 * S, 0.026 * S, 2, 2.4)),
            matArmor
        ));
        boomArmor.position.set(boomMidX, 0, boomMidZ);
        boomArmor.rotation.y = boomYaw;
        clampOffset.add(boomArmor);

        const forearmPivot = markNamedPart(mountPivotAtLocal(`clamp_${side}_forearm_pivot`, clampOffset, [sgn * L.upperX, 0, L.upperZ], {
            role: 'clamp_jaw',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [-45, 20] : [-20, 45] }
        }));
        const forearmOffset = makeOffsetGroup(forearmPivot, `clamp_${side}_forearm_offset`, { rot: [0, -sgn * forearmCurlRad, 0] });

        const elbowPin = makeMesh(
            `dock_elbow_pin_${side}`,
            makeLatheProfile([
                [0, -0.14 * S],
                [L.rPin * 0.92, -0.14 * S],
                [L.rPin * 0.92, 0.14 * S],
                [0, 0.14 * S]
            ], 12),
            matChrome
        );
        forearmOffset.add(elbowPin);

        const jawBeam = makeStrutBetween(
            `dock_jaw_beam_${side}`,
            [0, 0, 0],
            [sgn * L.forearmX, 0, L.forearmZ],
            [0.068 * S, 0.062 * S],
            matFrame,
            { embed: 0.02 * S, radialSeg: 10, parent: forearmOffset }
        );

        const jawYaw = Math.atan2(sgn * L.forearmX, L.forearmZ);
        const jawShell = markNamedPart(makeMesh(
            `dock_jaw_housing_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.26 * S, 0.44 * S, 0.024 * S, 2, 2.4)),
            matArmor
        ));
        jawShell.position.set(sgn * L.forearmX * 0.56, 0, L.forearmZ * 0.56);
        jawShell.rotation.y = jawYaw;
        forearmOffset.add(jawShell);

        const gripPad = makeMesh(
            `dock_jaw_grip_pad_${side}`,
            makeRoundedBox(0.075 * S, 0.24 * S, 0.36 * S, 0.016 * S, 2, 2.5),
            matRubber
        );
        gripPad.position.set(sgn * (L.forearmX * 0.56 - 0.078 * S), 0, L.forearmZ * 0.56 - 0.045 * S);
        gripPad.rotation.y = jawYaw;
        forearmOffset.add(gripPad);

        const lockStrip = makeMesh(
            `dock_jaw_lock_strip_${side}`,
            makeRoundedBox(0.024 * S, 0.16 * S, 0.045 * S, 0.006 * S, 1, 2.4),
            matGlow,
            false
        );
        lockStrip.position.set(sgn * (L.forearmX * 0.56 + 0.078 * S), 0, L.forearmZ * 0.56 + 0.04 * S);
        lockStrip.rotation.y = jawYaw;
        forearmOffset.add(lockStrip);

        buildTelescopingPiston(
            `clamp_piston_${side}`,
            animGroup,
            [sgn * L.pistonBaseX, L.armY, L.pistonBaseZ],
            clampOffset,
            [sgn * L.pistonArmX, 0, L.pistonArmZ],
            [0.052 * S, 0.028 * S],
            { cylinder: matArmor, rod: matChrome },
            { embed: 0.02 * S, maxStrokeRatio: 1.55 }
        );

        clampRoots[side] = { clampPivot, clampOffset, forearmPivot, forearmOffset, upperBoom, jawBeam };
    }

    let archGroup = null;
    if (L.hasUmbilicalArch) {
        archGroup = K.makeGroup('dock_umbilical_arch');
        const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.42 * S, 0.22 * S, 0.02 * S, 2, 2.5));
        for (const sx of [-1, 1]) {
            const riser = makeMesh(`dock_arch_riser_${sx > 0 ? 'l' : 'r'}`, riserGeo, matFrame);
            riser.position.set(sx * 0.42 * S, L.baseH + L.towerH + 0.14 * S, L.towerZ);
            archGroup.add(riser);
        }
        riserGeo.dispose();

        const archBeam = markNamedPart(makeMesh(
            'dock_arch_crossbeam',
            bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.18 * S, 0.72 * S, 0.028 * S, 2, 2.5)),
            matArmor
        ));
        archBeam.position.set(0, L.archTopY, L.towerZ + 0.24 * S);
        archGroup.add(archBeam);

        const tetherHead = makeMesh(
            'dock_overhead_tether_head',
            makeLatheProfile([
                [0, 0],
                [0.14 * S, 0],
                [0.14 * S, 0.05 * S],
                [0.095 * S, 0.11 * S],
                [0.095 * S, 0.18 * S],
                [0, 0.18 * S]
            ], 12),
            matFrame
        );
        tetherHead.rotation.x = Math.PI;
        tetherHead.position.set(0, L.archTopY - 0.06 * S, L.towerZ + 0.46 * S);
        archGroup.add(tetherHead);

        const tetherRing = makeMesh('dock_tether_ring', new THREE.TorusGeometry(0.11 * S, 0.016 * S, 8, 16), matGlow, false);
        tetherRing.rotation.x = Math.PI * 0.5;
        tetherRing.position.set(0, L.archTopY - 0.16 * S, L.towerZ + 0.46 * S);
        archGroup.add(tetherRing);

        const matBayPlate = makeCanvasDecal('mat_dock_bay_plate', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1E232B';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#F5B82E';
            for (let x = -h; x < w + h; x += 48) {
                ctx2d.beginPath();
                ctx2d.moveTo(x, 0);
                ctx2d.lineTo(x + 22, 0);
                ctx2d.lineTo(x + 22 - h * 0.45, h * 0.24);
                ctx2d.lineTo(x - h * 0.45, h * 0.24);
                ctx2d.closePath();
                ctx2d.fill();
            }
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAY-04 // DOCK', w * 0.5, h * 0.78, w - 32);
        }, { width: 512, height: 128, transparent: false });
        mountSurfaceDecal('dock_arch_stencil', archBeam, matBayPlate, [0.76 * S, 0.13 * S], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            conformToSurface: 'auto',
            parent: archGroup
        });

        animGroup.add(archGroup);
    }

    addSocket('port_a', animGroup, [-L.portX, L.portY, L.towerZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, L.towerZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', clampRoots.l.forearmOffset, [L.forearmX, 0, L.forearmZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([baseSlab, towerBody, consolePedestal, consoleHead], { name: 'col_dock_chassis', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(clampRoots.l.clampPivot, { name: 'col_clamp_l', type: 'box', parentNode: clampRoots.l.clampPivot, layer: 'mechanism' });
    addAutoCollider(clampRoots.r.clampPivot, { name: 'col_clamp_r', type: 'box', parentNode: clampRoots.r.clampPivot, layer: 'mechanism' });
    if (archGroup) {
        addAutoCollider(archGroup, { name: 'col_umbilical_arch', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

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