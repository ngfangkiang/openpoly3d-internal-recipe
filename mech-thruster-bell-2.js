// Asset: mech_thruster_bell | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Gimbal-mounted mech propulsion thruster bell with regenerative cooling petals, spinning turbopump rotor & plasma core.

export const meta = {
    id: 'mech_thruster_bell',
    name: 'Mech Thruster Bell',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thruster'],
    sceneTags: ['mech', 'thruster', 'bell', 'nozzle', 'engine', 'propulsion', 'space', 'scifi', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_titanium', options: ['orbital_titanium', 'vanguard_cobalt', 'hazard_prototype'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        petalCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        bellLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasArmorShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Titanium Bell',
            values: { colorway: 'orbital_titanium', accentColor: '', petalCount: 8, bellLength: 1.0, hasArmorShroud: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Unshrouded Nozzle',
            values: { colorway: 'hazard_prototype', accentColor: '', petalCount: 6, bellLength: 0.85, hasArmorShroud: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 12-Petal Booster',
            values: { colorway: 'vanguard_cobalt', accentColor: '', petalCount: 12, bellLength: 1.25, hasArmorShroud: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Plasma Ignition',
            values: { colorway: 'orbital_titanium', accentColor: '#00E5FF', petalCount: 8, bellLength: 1.05, hasArmorShroud: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Test-Stand Bell',
            values: { colorway: 'vanguard_cobalt', accentColor: '#FF9E2C', petalCount: 10, bellLength: 1.15, hasArmorShroud: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mech_reactor_core', 'mech_hydraulic_actuator', 'space_cryo_fuel_tank', 'orbital_docking_clamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_titanium', 'vanguard_cobalt', 'hazard_prototype'], 'orbital_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const petalCount = clampInt(options.petalCount, 6, 12, 8);
    const bellLength = clamp(options.bellLength, 0.85, 1.25, 1.0);
    const hasArmorShroud = options.hasArmorShroud !== undefined ? Boolean(options.hasArmorShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, petalCount, bellLength, hasArmorShroud, nightMode, scale: S });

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
        orbital_titanium: { armor: '#DCE4EC', bell: '#8A95A5', frame: '#3A414A', rotor: '#D4A24C', base: '#242932', glow: '#00E5FF' },
        vanguard_cobalt: { armor: '#2F6FD6', bell: '#7B8798', frame: '#2E3540', rotor: '#DCE4EC', base: '#20252E', glow: '#38BDF8' },
        hazard_prototype: { armor: '#E59A2C', bell: '#68717E', frame: '#343A42', rotor: '#D4A24C', base: '#23272F', glow: '#FF5A36' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bellLen = 0.72 * bellLength * S;
    const L = strictLayout({
        S,
        petalCount,
        bellLength,
        hasArmorShroud,
        baseW: 1.28 * S,
        baseH: 0.16 * S,
        baseD: 1.16 * S,
        axleY: 0.78 * S,
        chamberZ: -0.24 * S,
        throatZ: 0.04 * S,
        bellLen,
        exitZ: 0.04 * S + bellLen,
        rearZ: -0.56 * S,
        rearGearZ: -0.66 * S,
        rChamber: 0.34 * S,
        rThroat: 0.25 * S,
        rExit: 0.44 * S,
        rRotor: 0.20 * S,
        rCore: 0.13 * S,
        rGear: 0.24 * S,
        rTank: 0.105 * S,
        rGauge: 0.11 * S,
        yokeX: 0.44 * S,
        portX: 0.62 * S
    });

    const matArmor = makeMat('mat_thruster_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.26, hdrMetalness: 0.52, microKind: 'panel_lines'
    });
    const matBell = makeMat('mat_thruster_bell', 'metal_hardware', {
        color: pal.bell, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matFrame = makeMat('mat_thruster_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matRotor = makeMat('mat_thruster_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matBase = makeMat('mat_thruster_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_thruster_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08, aoAxis: 'radial_z',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_thruster_armor) matByName.mat_thruster_armor.color.set(p.armor);
        if (matByName.mat_thruster_bell) matByName.mat_thruster_bell.color.set(p.bell);
        if (matByName.mat_thruster_frame) matByName.mat_thruster_frame.color.set(p.frame);
        if (matByName.mat_thruster_rotor) matByName.mat_thruster_rotor.color.set(p.rotor);
        if (matByName.mat_thruster_base) matByName.mat_thruster_base.color.set(p.base);
        if (matByName.mat_thruster_glow) {
            matByName.mat_thruster_glow.color.set(g);
            setDayEmissive(matByName.mat_thruster_glow, g, 0.32);
            setNightEmissive(matByName.mat_thruster_glow, g, 1.65);
        }
    });

    // 1. Heavy Test-Stand Plinth & Gimbal Yoke Cradle
    const basePlinth = markNamedPart(makeMesh(
        'thruster_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, -0.06 * S);
    animGroup.add(basePlinth);

    const boltGeo = makeRoundedBox(0.065 * S, 0.038 * S, 0.065 * S, 0.010 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`thruster_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBell);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.014 * S, -0.06 * S + sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const cradleSaddle = markNamedPart(makeMesh(
        'thruster_cradle_saddle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.24 * S, 0.68 * S, 0.028 * S, 2, 2.5)),
        matFrame
    ));
    cradleSaddle.position.set(0, L.baseH + 0.11 * S, L.chamberZ);
    animGroup.add(cradleSaddle);

    const yokeProfile = [
        [-0.30 * S, 0],
        [0.30 * S, 0],
        [0.20 * S, 0.64 * S],
        [-0.20 * S, 0.64 * S]
    ];
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokeProfile, 0.13 * S, 0.016 * S, { axis: 'x', bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const yoke = markNamedPart(makeMesh(`thruster_yoke_${sgn > 0 ? 'l' : 'r'}`, yokeGeo, matFrame));
        yoke.position.set(sgn * L.yokeX, L.baseH + 0.08 * S, L.chamberZ);
        animGroup.add(yoke);
    }
    yokeGeo.dispose();

    // 2. Combustion Chamber & Watertight Parabolic Thruster Bell
    const chamberPairs = [
        [0, -0.32 * S],
        [L.rChamber * 0.86, -0.32 * S],
        [L.rChamber, -0.26 * S],
        [L.rChamber * 1.03, -0.08 * S],
        [L.rChamber * 0.96, 0.14 * S],
        [L.rThroat * 1.12, 0.28 * S],
        [0, 0.28 * S]
    ];
    const chamberGeo = makeLatheProfile(chamberPairs, 20);
    chamberGeo.rotateX(Math.PI * 0.5);
    const chamberMesh = markNamedPart(makeMesh('thruster_combustion_chamber', chamberGeo, matFrame));
    chamberMesh.position.set(0, L.axleY, L.chamberZ);
    animGroup.add(chamberMesh);
    chamberGeo.dispose();

    const throatCollarPairs = [
        [L.rThroat * 0.92, -0.09 * S],
        [L.rThroat * 1.38, -0.09 * S],
        [L.rThroat * 1.44, -0.04 * S],
        [L.rThroat * 1.44, 0.04 * S],
        [L.rThroat * 1.38, 0.09 * S],
        [L.rThroat * 0.92, 0.09 * S]
    ];
    const throatCollarGeo = makeLatheProfile(throatCollarPairs, 20);
    throatCollarGeo.rotateX(Math.PI * 0.5);
    const throatCollar = markNamedPart(makeMesh('thruster_throat_collar', throatCollarGeo, matArmor));
    throatCollar.position.set(0, L.axleY, L.throatZ);
    animGroup.add(throatCollar);
    throatCollarGeo.dispose();

    const bellPairs = [];
    const bellSteps = 10;
    const wallT = 0.030 * S;
    bellPairs.push([0, -0.03 * S]);
    for (let i = 0; i <= bellSteps; i++) {
        const u = i / bellSteps;
        const zLocal = u * L.bellLen;
        const flare = Math.pow(u, 0.72);
        const rOuter = L.rThroat + (L.rExit - L.rThroat) * flare;
        bellPairs.push([rOuter, zLocal]);
    }
    bellPairs.push([L.rExit + 0.012 * S, L.bellLen + 0.012 * S]);
    bellPairs.push([L.rExit - wallT * 0.5, L.bellLen + 0.020 * S]);
    for (let i = bellSteps; i >= 0; i--) {
        const u = i / bellSteps;
        const zLocal = u * L.bellLen;
        const flare = Math.pow(u, 0.72);
        const rInner = Math.max(0.06 * S, (L.rThroat + (L.rExit - L.rThroat) * flare) - wallT);
        bellPairs.push([rInner, zLocal]);
    }
    bellPairs.push([0, -0.01 * S]);

    const bellGeo = makeLatheProfile(bellPairs, 24);
    bellGeo.rotateX(Math.PI * 0.5);
    const bellMesh = markNamedPart(makeMesh('thruster_nozzle_bell', bellGeo, matBell));
    bellMesh.position.set(0, L.axleY, L.throatZ);
    animGroup.add(bellMesh);
    bellGeo.dispose();

    // Mid-bell regenerative cooling manifold bands
    for (const [idx, uBand] of [0.36, 0.74].entries()) {
        const zBand = L.throatZ + uBand * L.bellLen;
        const rBand = L.rThroat + (L.rExit - L.rThroat) * Math.pow(uBand, 0.72) + 0.014 * S;
        const bandGeo = new THREE.TorusGeometry(rBand, 0.022 * S, 8, 22);
        const band = makeMesh(`thruster_cooling_ring_${idx + 1}`, bandGeo, matFrame);
        band.position.set(0, L.axleY, zBand);
        animGroup.add(band);
        bandGeo.dispose();
    }

    // 3. Thrust-Vectoring Petals & Hydraulic Actuator Struts
    const petalLen = L.bellLen * 0.78;
    const petalSlope = Math.atan2(L.rExit - L.rThroat, L.bellLen);
    const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.036 * S, petalLen, 0.008 * S, 1, 2.5));
    for (let i = 0; i < L.petalCount; i++) {
        const ang = (i / L.petalCount) * Math.PI * 2;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const rMid = L.rThroat + (L.rExit - L.rThroat) * 0.48 + 0.018 * S;
        const zMid = L.throatZ + L.bellLen * 0.48;

        const petalHolder = new THREE.Group();
        petalHolder.position.set(cosA * rMid, L.axleY + sinA * rMid, zMid);
        petalHolder.rotation.z = ang - Math.PI * 0.5;
        const petal = makeMesh(`thruster_vector_petal_${i + 1}`, petalGeo, i % 2 === 0 ? matArmor : matFrame);
        petal.rotation.x = -petalSlope;
        petalHolder.add(petal);
        animGroup.add(petalHolder);

        const rBaseMount = L.rThroat * 1.32;
        const rTipMount = L.rThroat + (L.rExit - L.rThroat) * 0.62 + 0.030 * S;
        const pA = [cosA * rBaseMount, L.axleY + sinA * rBaseMount, L.throatZ + 0.03 * S];
        const pB = [cosA * rTipMount, L.axleY + sinA * rTipMount, L.throatZ + L.bellLen * 0.62];
        makeStrutBetween(`thruster_actuator_strut_${i + 1}`, pA, pB, [0.018 * S, 0.013 * S], matBell, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
    }
    petalGeo.dispose();

    // 4. Concentric Spinning Turbopump Impeller (rotor_pivot) & Plasma Core (core_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.throatZ + 0.08 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([[0, -0.05 * S], [0.085 * S, -0.05 * S], [0.075 * S, 0.05 * S], [0, 0.07 * S]], 12);
    rotorHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('thruster_rotor_hub', rotorHubGeo, matRotor));
    rotorHubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.032 * S, L.rRotor * 0.86, 0.045 * S, 0.006 * S, 1, 2.5);
    for (let b = 0; b < 8; b++) {
        const ang = (b / 8) * Math.PI * 2;
        const bladeWrap = new THREE.Group();
        bladeWrap.rotation.z = ang;
        const blade = makeMesh(`thruster_impeller_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(0, L.rRotor * 0.54, 0);
        blade.rotation.y = 0.42;
        bladeWrap.add(blade);
        rotorPivot.add(bladeWrap);
    }
    bladeGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.axleY, L.throatZ + 0.16 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRingGeo = new THREE.TorusGeometry(L.rCore, 0.024 * S, 8, 18);
    corePivot.add(markNamedPart(makeMesh('thruster_plasma_ring', coreRingGeo, matGlow, false)));
    coreRingGeo.dispose();
    const pintleGeo = makeLatheProfile([[0, -0.04 * S], [0.055 * S, -0.03 * S], [0.032 * S, 0.07 * S], [0, 0.10 * S]], 12);
    pintleGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('thruster_plasma_pintle', pintleGeo, matGlow, false));
    pintleGeo.dispose();

    // 5. Rear Cryogenic Manifold, Flanged Propellant Ports & Spinning Drive Gear (gear_pivot)
    const rearManifold = markNamedPart(makeMesh(
        'thruster_rear_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.62 * S, 0.24 * S, 0.036 * S, 2, 2.5)),
        matFrame
    ));
    rearManifold.position.set(0, L.axleY - 0.04 * S, L.rearZ);
    animGroup.add(rearManifold);

    const flangeGeo = makeLatheProfile([
        [0.075 * S, 0], [0.145 * S, 0], [0.145 * S, 0.038 * S],
        [0.110 * S, 0.038 * S], [0.110 * S, 0.18 * S], [0.075 * S, 0.18 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`thruster_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matBell);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.portX - 0.16 * S), L.axleY, L.chamberZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, L.rearGearZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.45), 0.08 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('thruster_turbopump_gear', cogGeo, matRotor)));
    cogGeo.dispose();
    const gearCapGeo = makeLatheProfile([[0, -0.055 * S], [0.09 * S, -0.055 * S], [0.09 * S, 0.055 * S], [0, 0.055 * S]], 12);
    gearCapGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('thruster_gear_hub', gearCapGeo, matFrame));
    gearCapGeo.dispose();

    const rearFinGeo = makeRoundedBox(0.58 * S, 0.028 * S, 0.07 * S, 0.007 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`thruster_rear_fin_${f + 1}`, rearFinGeo, matBell);
        fin.position.set(0, L.baseH + 0.16 * S + f * 0.09 * S, L.rearZ - 0.12 * S);
        animGroup.add(fin);
    }
    rearFinGeo.dispose();

    // 6. Toggleable Heavy Armor Shroud & Dorsal Louver Cowling (structure knob)
    if (L.hasArmorShroud) {
        const shroudHood = markNamedPart(makeMesh(
            'thruster_armor_shroud',
            bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.22 * S, 0.66 * S, 0.045 * S, 2, 2.45)),
            matArmor
        ));
        shroudHood.position.set(0, L.axleY + L.rChamber + 0.06 * S, L.chamberZ + 0.08 * S);
        animGroup.add(shroudHood);

        const dorsalVent = makeMesh(
            'thruster_dorsal_louver',
            makeRecessedPanel(0.46 * S, 0.06 * S, 0.34 * S, 0.045 * S, 0.032 * S, 0.010 * S, { upAxis: '+y' }),
            matFrame
        );
        dorsalVent.position.set(0, L.axleY + L.rChamber + 0.175 * S, L.chamberZ + 0.08 * S);
        animGroup.add(dorsalVent);

        const vaneProfile = [
            [0, 0], [0.34 * S, 0], [0.22 * S, 0.24 * S], [0.02 * S, 0.18 * S]
        ];
        const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vaneProfile, 0.042 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }));
        for (const sgn of [-1, 1]) {
            const vane = makeMesh(`thruster_side_vane_${sgn > 0 ? 'l' : 'r'}`, vaneGeo, matArmor);
            vane.position.set(sgn * (L.yokeX + 0.07 * S), L.axleY + 0.12 * S, L.chamberZ - 0.06 * S);
            vane.rotation.z = -sgn * 0.24;
            animGroup.add(vane);
        }
        vaneGeo.dispose();
    }

    // 7. Hero Asymmetry: Left (+X) Telemetry Beacon & Gauge + Right (-X) Cryo Canister
    const beaconBase = makeMesh(
        'thruster_beacon_mount',
        makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.045 * S], [0.050 * S, 0.070 * S], [0, 0.070 * S]], 12),
        matFrame
    );
    beaconBase.position.set(L.yokeX, L.baseH + 0.70 * S, L.chamberZ - 0.10 * S);
    const beaconDome = makeMesh('thruster_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
    beaconDome.position.set(L.yokeX, L.baseH + 0.78 * S, L.chamberZ - 0.10 * S);
    animGroup.add(beaconBase, beaconDome);

    const antennaGeo = makeTaperedTube(
        [[L.yokeX + 0.03 * S, L.baseH + 0.68 * S, L.chamberZ - 0.20 * S], [L.yokeX + 0.05 * S, L.baseH + 1.06 * S, L.chamberZ - 0.24 * S]],
        [0.014 * S, 0.005 * S], 6, 8
    );
    animGroup.add(makeMesh('thruster_telemetry_antenna', antennaGeo, matBell));
    antennaGeo.dispose();

    const gaugePodGeo = makeLatheProfile([[0, -0.04 * S], [L.rGauge * 1.15, -0.04 * S], [L.rGauge * 1.15, 0.035 * S], [0, 0.035 * S]], 16);
    gaugePodGeo.rotateZ(-Math.PI * 0.5);
    const gaugePod = makeMesh('thruster_pressure_gauge_bezel', gaugePodGeo, matBell);
    gaugePod.position.set(L.yokeX + 0.065 * S, L.baseH + 0.42 * S, L.chamberZ + 0.04 * S);
    animGroup.add(gaugePod);
    gaugePodGeo.dispose();

    const matGauge = makeCanvasDecal('mat_thruster_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.26); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.45);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    const gaugeDia = L.rGauge * 1.80;
    mountSurfaceDecal('thruster_pressure_gauge_face', gaugePod, matGauge, [gaugeDia, gaugeDia], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric Right (-X) Cryogenic Accumulator Tank + Feed Hose
    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.78, 0.02 * S], [L.rTank, 0.07 * S],
        [L.rTank, 0.40 * S], [L.rTank * 0.78, 0.46 * S], [0, 0.48 * S]
    ], 14);
    const cryoTank = markNamedPart(makeMesh('thruster_cryo_canister', tankGeo, matArmor));
    cryoTank.position.set(-L.yokeX - 0.13 * S, L.baseH + 0.18 * S, L.chamberZ - 0.12 * S);
    animGroup.add(cryoTank);
    tankGeo.dispose();

    const feedPipeGeo = makeTaperedTube([
        [-L.yokeX - 0.13 * S, L.baseH + 0.62 * S, L.chamberZ - 0.12 * S],
        [-L.yokeX - 0.04 * S, L.axleY + 0.16 * S, L.chamberZ - 0.16 * S],
        [-L.rChamber * 0.72, L.axleY + 0.10 * S, L.chamberZ - 0.10 * S]
    ], 0.024 * S, 10, 8);
    animGroup.add(makeMesh('thruster_cryo_feed_pipe', feedPipeGeo, matBell));
    feedPipeGeo.dispose();

    // Hazard Stencil Decal on Rear Manifold
    const matStencil = makeCanvasDecal('mat_thruster_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(10, 28, w - 20, h - 56);
        ctx2d.fillStyle = '#FF9E2C';
        for (let sx = -40; sx < w + 40; sx += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 28); ctx2d.lineTo(sx + 18, 28);
            ctx2d.lineTo(sx - 6, 56); ctx2d.lineTo(sx - 24, 56);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('THR-09', w * 0.5, h * 0.64, w * 0.82);
    }, { width: 256, height: 128 });
    mountSurfaceDecal('thruster_hazard_stencil', cradleSaddle, matStencil, [0.44 * S, 0.16 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.axleY, L.chamberZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.axleY, L.chamberZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, L.axleY, L.exitZ + 0.04 * S], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(animGroup, { name: 'col_thruster_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(bellMesh, { name: 'col_thruster_bell', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'mechanism' });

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