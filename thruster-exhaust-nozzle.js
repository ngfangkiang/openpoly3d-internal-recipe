// Asset: thruster_exhaust_nozzle | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'thruster_exhaust_nozzle',
    name: 'Thruster Exhaust Nozzle',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thruster_mount'],
    sceneTags: ['thruster', 'nozzle', 'rocket', 'exhaust', 'space', 'machinery', 'propulsion', 'turbine'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_titanium', options: ['orbital_titanium', 'hazard_foundry', 'cryo_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        petalCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasTurbopump: { type: 'boolean', group: 'structure', default: true },
        hasCoolingRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Titanium Bell',
            values: { colorway: 'orbital_titanium', accentColor: '', petalCount: 8, hasTurbopump: true, hasCoolingRings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stripped Nozzle',
            values: { colorway: 'hazard_foundry', accentColor: '', petalCount: 6, hasTurbopump: false, hasCoolingRings: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 12-Petal Booster',
            values: { colorway: 'cryo_cobalt', accentColor: '', petalCount: 12, hasTurbopump: true, hasCoolingRings: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Active Burn Night State',
            values: { colorway: 'orbital_titanium', accentColor: '#00E5FF', petalCount: 10, hasTurbopump: true, hasCoolingRings: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Cryo Test Stand',
            values: { colorway: 'cryo_cobalt', accentColor: '#FF9E2C', petalCount: 8, hasTurbopump: false, hasCoolingRings: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cryo_propellant_tank', 'orbital_gimbal_mount', 'plasma_injector_manifold', 'launch_pad_blast_deflector'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_titanium', 'hazard_foundry', 'cryo_cobalt'], 'orbital_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const petalCount = clampInt(options.petalCount, 6, 12, 8);
    const hasTurbopump = options.hasTurbopump !== undefined ? Boolean(options.hasTurbopump) : true;
    const hasCoolingRings = options.hasCoolingRings !== undefined ? Boolean(options.hasCoolingRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, petalCount, hasTurbopump, hasCoolingRings, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_titanium: { housing: '#D4DCE4', bell: '#3D444E', brass: '#D4A24C', rotor: '#B8C4D0', base: '#2B3038', hose: '#363B44', glow: '#00E5FF' },
        hazard_foundry: { housing: '#D98A2B', bell: '#343A42', brass: '#C8B078', rotor: '#DCE4EC', base: '#252930', hose: '#2E323A', glow: '#FF9E2C' },
        cryo_cobalt: { housing: '#34649C', bell: '#2F3846', brass: '#D4A24C', rotor: '#C8D6E4', base: '#232934', hose: '#303946', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        petalCount,
        baseW: 1.38 * S,
        baseH: 0.16 * S,
        baseD: 1.26 * S,
        baseZ: -0.04 * S,
        nozzleY: 0.78 * S,
        chamberZ0: -0.48 * S,
        chamberZ1: -0.06 * S,
        rChamber: 0.34 * S,
        throatZ: 0.08 * S,
        rThroat: 0.21 * S,
        rThroatInner: 0.165 * S,
        exitZ: 0.66 * S,
        rExit: 0.43 * S,
        rExitInner: 0.382 * S,
        rRotor: 0.152 * S,
        rSyncRing: 0.275 * S,
        rGauge: 0.082 * S,
        rGear: 0.135 * S
    });

    const matBase = makeMat('mat_thruster_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matHousing = makeMat('mat_thruster_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.44, metalness: 0.38, hdrMetalness: 0.76, microKind: 'panel_lines'
    });
    const matBell = makeMat('mat_thruster_bell', 'secondary_trim', {
        color: pal.bell, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matBrass = makeMat('mat_thruster_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_thruster_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matHose = makeMat('mat_thruster_hose', 'secondary_trim', {
        color: pal.hose, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_thruster_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matCore = makeMat('mat_thruster_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_thruster_housing) matByName.mat_thruster_housing.color.set(p.housing);
        if (matByName.mat_thruster_bell) matByName.mat_thruster_bell.color.set(p.bell);
        if (matByName.mat_thruster_brass) matByName.mat_thruster_brass.color.set(p.brass);
        if (matByName.mat_thruster_rotor) matByName.mat_thruster_rotor.color.set(p.rotor);
        if (matByName.mat_thruster_base) matByName.mat_thruster_base.color.set(p.base);
        if (matByName.mat_thruster_hose) matByName.mat_thruster_hose.color.set(p.hose);
        if (matByName.mat_thruster_core) {
            matByName.mat_thruster_core.color.set(g);
            setDayEmissive(matByName.mat_thruster_core, g, 0.36);
            setNightEmissive(matByName.mat_thruster_core, g, 1.65);
        }
    });

    // 1. Primary Test-Stand Plinth & Tie-Down Hardware
    const baseSlab = markNamedPart(makeMesh(
        'thruster_test_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, L.baseZ);
    animGroup.add(baseSlab);

    const subDeck = makeMesh(
        'thruster_plinth_deck',
        makeRoundedBox(L.baseW * 0.86, 0.045 * S, L.baseD * 0.84, 0.014 * S, 2, 2.5),
        matBell
    );
    subDeck.position.set(0, L.baseH + 0.016 * S, L.baseZ);
    animGroup.add(subDeck);

    const clampGeo = makeRoundedBox(0.14 * S, 0.06 * S, 0.14 * S, 0.016 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.032 * S], [0.020 * S, 0.038 * S], [0, 0.038 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`thruster_anchor_pad_${tag}`, clampGeo, matHose);
            pad.position.set(sx * (L.baseW * 0.41), L.baseH + 0.022 * S, L.baseZ + sz * (L.baseD * 0.40));
            animGroup.add(pad);
            const bolt = makeMesh(`thruster_anchor_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.046 * S, L.baseZ + sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    clampGeo.dispose();
    boltGeo.dispose();

    // 2. Heavy Twin-Arm Mounting Yoke & Saddle Cradle
    const saddleBlock = markNamedPart(makeMesh(
        'thruster_cradle_saddle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.34 * S, 0.44 * S, 0.035 * S, 2, 2.5)),
        matHousing
    ));
    saddleBlock.position.set(0, L.baseH + 0.19 * S, -0.24 * S);
    animGroup.add(saddleBlock);

    const yokePillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.56 * S, 0.30 * S, 0.028 * S, 2, 2.5));
    const trunnionCapGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.06 * S], [0.08 * S, 0.08 * S], [0, 0.08 * S]], 12);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const pillar = makeMesh(`thruster_yoke_arm_${side}`, yokePillarGeo, matHousing);
        pillar.position.set(sx * 0.38 * S, L.baseH + 0.36 * S, -0.24 * S);
        animGroup.add(pillar);

        const cap = makeMesh(`thruster_trunnion_cap_${side}`, trunnionCapGeo, matBrass);
        cap.rotation.z = -sx * Math.PI * 0.5;
        cap.position.set(sx * 0.44 * S, L.nozzleY - 0.06 * S, -0.24 * S);
        animGroup.add(cap);

        makeStrutBetween(
            `thruster_yoke_brace_f_${side}`,
            [sx * 0.44 * S, L.baseH + 0.03 * S, 0.18 * S],
            [sx * 0.36 * S, L.nozzleY - 0.12 * S, -0.14 * S],
            [0.038 * S, 0.032 * S],
            matBell,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `thruster_yoke_brace_b_${side}`,
            [sx * 0.42 * S, L.baseH + 0.03 * S, -0.54 * S],
            [sx * 0.36 * S, L.nozzleY - 0.10 * S, -0.34 * S],
            [0.036 * S, 0.030 * S],
            matBell,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }
    yokePillarGeo.dispose();
    trunnionCapGeo.dispose();

    // 3. Combustion Chamber & Rear Cryo-Injector Dome (Closed Watertight Lathe -> +Z)
    const chamberPts = [
        [0, -0.68 * S],
        [0.14 * S, -0.68 * S],
        [0.24 * S, -0.62 * S],
        [0.31 * S, -0.52 * S],
        [0.36 * S, -0.46 * S],
        [0.36 * S, -0.40 * S],
        [L.rChamber, -0.39 * S],
        [L.rChamber, -0.12 * S],
        [0.36 * S, -0.11 * S],
        [0.36 * S, -0.05 * S],
        [0.25 * S, -0.04 * S],
        [0, -0.04 * S]
    ];
    const chamberGeo = bakeConvexEdgeHighlight(makeLatheProfile(chamberPts, 24));
    chamberGeo.rotateX(Math.PI * 0.5);
    const chamberMesh = markNamedPart(makeMesh('thruster_combustion_chamber', chamberGeo, matHousing));
    chamberMesh.position.set(0, L.nozzleY, 0);
    animGroup.add(chamberMesh);

    const rearCapGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.05 * S], [0.09 * S, 0.08 * S], [0, 0.08 * S]], 12);
    rearCapGeo.rotateX(-Math.PI * 0.5);
    const rearCap = makeMesh('thruster_injector_cap', rearCapGeo, matBrass);
    rearCap.position.set(0, L.nozzleY, -0.67 * S);
    animGroup.add(rearCap);

    const finGeo = makeRoundedBox(0.032 * S, 0.22 * S, 0.10 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const fin = makeMesh(`thruster_rear_fin_${i + 1}`, finGeo, matBell);
        fin.position.set(Math.cos(ang) * 0.24 * S, L.nozzleY + Math.sin(ang) * 0.24 * S, -0.56 * S);
        fin.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 4. Hero Double-Walled De Laval Exhaust Bell (Watertight Hollow Cavity -> +Z)
    const bellPts = [
        [0, -0.07 * S],
        [0.24 * S, -0.07 * S],
        [0.26 * S, -0.02 * S],
        [L.rThroat, L.throatZ],
        [0.25 * S, 0.18 * S],
        [0.31 * S, 0.30 * S],
        [0.37 * S, 0.44 * S],
        [0.415 * S, 0.57 * S],
        [L.rExit, 0.63 * S],
        [L.rExit, L.exitZ],
        [L.rExitInner, L.exitZ],
        [0.365 * S, 0.57 * S],
        [0.315 * S, 0.44 * S],
        [0.255 * S, 0.30 * S],
        [0.195 * S, 0.18 * S],
        [L.rThroatInner, L.throatZ],
        [0.185 * S, -0.02 * S],
        [0, -0.02 * S]
    ];
    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile(bellPts, 28));
    bellGeo.rotateX(Math.PI * 0.5);
    const bellMesh = markNamedPart(makeMesh('thruster_exhaust_bell', bellGeo, matBell));
    bellMesh.position.set(0, L.nozzleY, 0);
    animGroup.add(bellMesh);

    const lipRingGeo = new THREE.TorusGeometry((L.rExit + L.rExitInner) * 0.5, 0.026 * S, 10, 28);
    const lipRing = makeMesh('thruster_exit_lip_ring', lipRingGeo, matBrass);
    lipRing.position.set(0, L.nozzleY, L.exitZ - 0.008 * S);
    animGroup.add(lipRing);
    lipRingGeo.dispose();

    // 5. Internal Plasma Throat Core & Concentric Spinning Impeller Rotor
    const coreGeo = makeLatheProfile([[0, -0.01 * S], [0.16 * S, -0.01 * S], [0.14 * S, 0.05 * S], [0.07 * S, 0.08 * S], [0, 0.08 * S]], 16);
    coreGeo.rotateX(Math.PI * 0.5);
    const plasmaCore = markNamedPart(makeMesh('thruster_plasma_core', coreGeo, matCore, false));
    plasmaCore.position.set(0, L.nozzleY, 0.01 * S);
    animGroup.add(plasmaCore);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.nozzleY, 0.11 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const noseConeGeo = makeLatheProfile([[0, -0.05 * S], [0.068 * S, -0.05 * S], [0.062 * S, 0.03 * S], [0.026 * S, 0.10 * S], [0, 0.12 * S]], 14);
    noseConeGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('thruster_rotor_cone', noseConeGeo, matRotor)));
    noseConeGeo.dispose();

    const vaneGeo = makeRoundedBox(0.022 * S, 0.095 * S, 0.055 * S, 0.005 * S, 1, 2.4);
    for (let v = 0; v < 8; v++) {
        const ang = (v / 8) * Math.PI * 2;
        const vane = makeMesh(`thruster_rotor_vane_${v + 1}`, vaneGeo, matRotor);
        vane.position.set(Math.cos(ang) * 0.10 * S, Math.sin(ang) * 0.10 * S, 0);
        vane.rotation.z = ang - Math.PI * 0.5;
        vane.rotation.y = 0.38;
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    const shroudGeo = new THREE.TorusGeometry(L.rRotor, 0.012 * S, 8, 20);
    rotorPivot.add(makeMesh('thruster_rotor_shroud', shroudGeo, matRotor));
    shroudGeo.dispose();

    // 6. Rotating Throat Actuator Synchronization Ring
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.nozzleY, L.throatZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const syncRingGeo = new THREE.TorusGeometry(L.rSyncRing, 0.034 * S, 10, 24);
    ringOuterPivot.add(markNamedPart(makeMesh('thruster_sync_ring', syncRingGeo, matRotor)));
    syncRingGeo.dispose();

    const lugGeo = makeRoundedBox(0.048 * S, 0.068 * S, 0.072 * S, 0.010 * S, 1, 2.4);
    for (let k = 0; k < 6; k++) {
        const ang = (k / 6) * Math.PI * 2;
        const lug = makeMesh(`thruster_sync_lug_${k + 1}`, lugGeo, matRotor);
        lug.position.set(Math.cos(ang) * (L.rSyncRing + 0.024 * S), Math.sin(ang) * (L.rSyncRing + 0.024 * S), 0);
        lug.rotation.z = ang - Math.PI * 0.5;
        ringOuterPivot.add(lug);
    }
    lugGeo.dispose();

    // 7. Radial Vectoring Petals & Hydraulic Actuator Rods (Driven by petalCount)
    const petalShape = [
        [-0.068 * S, 0],
        [0.068 * S, 0],
        [0.095 * S, 0.36 * S],
        [0.052 * S, 0.42 * S],
        [-0.052 * S, 0.42 * S],
        [-0.095 * S, 0.36 * S]
    ];
    const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(petalShape, 0.032 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    for (let p = 0; p < L.petalCount; p++) {
        const ang = (p / L.petalCount) * Math.PI * 2;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const holder = makeGroup(`thruster_petal_mount_${p + 1}`);
        holder.position.set(cosA * 0.255 * S, L.nozzleY + sinA * 0.255 * S, 0.21 * S);
        holder.rotation.z = ang - Math.PI * 0.5;
        const petal = makeMesh(`thruster_vector_petal_${p + 1}`, petalGeo, p % 2 === 0 ? matHousing : matBell);
        petal.rotation.x = Math.PI * 0.5 - 0.37;
        holder.add(petal);
        animGroup.add(holder);

        makeStrutBetween(
            `thruster_petal_rod_${p + 1}`,
            [cosA * 0.31 * S, L.nozzleY + sinA * 0.31 * S, -0.06 * S],
            [cosA * 0.33 * S, L.nozzleY + sinA * 0.33 * S, 0.31 * S],
            [0.017 * S, 0.013 * S],
            matBrass,
            { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
        );
    }
    petalGeo.dispose();

    // 8. Optional External Regenerative Cooling Rings & Spine Rail (Structure Knob)
    if (hasCoolingRings) {
        const ringSpecs = [
            { z: 0.25 * S, r: 0.305 * S, tube: 0.020 * S },
            { z: 0.41 * S, r: 0.375 * S, tube: 0.022 * S },
            { z: 0.55 * S, r: 0.425 * S, tube: 0.020 * S }
        ];
        ringSpecs.forEach((spec, idx) => {
            const cGeo = new THREE.TorusGeometry(spec.r, spec.tube, 8, 24);
            const cMesh = makeMesh(`thruster_cooling_ring_${idx + 1}`, cGeo, idx === 1 ? matBrass : matBell);
            cMesh.position.set(0, L.nozzleY, spec.z);
            animGroup.add(cMesh);
            cGeo.dispose();
        });
        const spinePipeGeo = makeTaperedTube([
            [0, L.nozzleY + L.rChamber + 0.04 * S, -0.46 * S],
            [0, L.nozzleY + L.rChamber + 0.09 * S, -0.10 * S],
            [0, L.nozzleY + 0.31 * S, 0.25 * S],
            [0, L.nozzleY + 0.38 * S, 0.41 * S]
        ], [0.028 * S, 0.026 * S, 0.024 * S, 0.020 * S], 18, 10);
        animGroup.add(makeMesh('thruster_cooling_spine_pipe', spinePipeGeo, matBrass));
        spinePipeGeo.dispose();
    }

    // 9. Top Telemetry Regulator Pod, Circular Pressure Gauge & Status Beacon
    const topPod = markNamedPart(makeMesh(
        'thruster_telemetry_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.22 * S, 0.32 * S, 0.028 * S, 2, 2.5)),
        matHousing
    ));
    topPod.position.set(0, L.nozzleY + L.rChamber + 0.08 * S, -0.26 * S);
    animGroup.add(topPod);

    const topVent = makeMesh(
        'thruster_top_vent_bay',
        makeRecessedPanel(0.24 * S, 0.05 * S, 0.18 * S, 0.025 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' }),
        matBell
    );
    topVent.position.set(0, L.nozzleY + L.rChamber + 0.195 * S, -0.28 * S);
    animGroup.add(topVent);

    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.055 * S], [L.rGauge * 0.94, 0.062 * S], [0, 0.062 * S]
    ], 18);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = makeMesh('thruster_pressure_gauge_body', gaugeBodyGeo, matBrass);
    gaugeBody.position.set(-0.07 * S, L.nozzleY + L.rChamber + 0.09 * S, -0.11 * S);
    animGroup.add(gaugeBody);

    const matGaugeDecal = makeCanvasDecal('mat_thruster_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.5, 0.6);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.75, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.48);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    const dialDiam = L.rGauge * 1.72;
    mountSurfaceDecal('thruster_pressure_gauge_face', gaugeBody, matGaugeDecal, [dialDiam, dialDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const beaconBase = makeMesh(
        'thruster_beacon_collar',
        makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.032 * S], [0.044 * S, 0.048 * S], [0, 0.048 * S]], 12),
        matBell
    );
    beaconBase.position.set(0.11 * S, L.nozzleY + L.rChamber + 0.18 * S, -0.18 * S);
    const beaconDome = makeMesh('thruster_status_beacon', new THREE.SphereGeometry(0.044 * S, 12, 8), matCore, false);
    beaconDome.position.set(0.11 * S, L.nozzleY + L.rChamber + 0.23 * S, -0.18 * S);
    const beaconGlass = makeMesh('thruster_beacon_lens', new THREE.SphereGeometry(0.052 * S, 12, 8), matGlass, false);
    beaconGlass.position.set(0.11 * S, L.nozzleY + L.rChamber + 0.23 * S, -0.18 * S);
    animGroup.add(beaconBase, beaconDome, beaconGlass);

    // 10. Twin Side Propellant Inlet Flanges (port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0.075 * S, 0], [0.145 * S, 0], [0.145 * S, 0.038 * S],
        [0.105 * S, 0.038 * S], [0.105 * S, 0.16 * S], [0.075 * S, 0.16 * S]
    ], 16);
    for (const sx of [-1, 1]) {
        const portMesh = makeMesh(`thruster_inlet_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matBrass);
        portMesh.rotation.z = -sx * Math.PI * 0.5;
        portMesh.position.set(sx * 0.34 * S, L.nozzleY - 0.02 * S, -0.35 * S);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // 11. Asymmetric Right (-X) Ignition Control Box & Stencil Decal
    const ctrlBox = markNamedPart(makeMesh(
        'thruster_ignition_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.28 * S, 0.024 * S, 2, 2.5)),
        matHousing
    ));
    ctrlBox.position.set(-0.50 * S, L.baseH + 0.19 * S, 0.12 * S);
    animGroup.add(ctrlBox);

    const matStencil = makeCanvasDecal('mat_thruster_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(14, 14, w - 28, 34);
        ctx2d.fillStyle = '#1B2028';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAUTION HOT', w * 0.5, 39, w - 40);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('THR-09', w * 0.5, 118, w - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 152, w - 56, 18);
        ctx2d.fillStyle = '#9BA8B8';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('LOX / CH4', w * 0.5, 212, w - 36);
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('thruster_ctrl_stencil', ctrlBox, matStencil, [0.18 * S, 0.22 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const purgeRimGeo = new THREE.TorusGeometry(0.068 * S, 0.014 * S, 8, 16);
    purgeRimGeo.rotateX(Math.PI * 0.5);
    const purgeWheel = makeMesh('thruster_purge_valve', purgeRimGeo, matBrass);
    purgeWheel.position.set(-0.50 * S, L.baseH + 0.40 * S, 0.12 * S);
    const purgeStem = makeMesh('thruster_purge_stem', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.06 * S], [0, 0.06 * S]], 8), matBell);
    purgeStem.position.set(-0.50 * S, L.baseH + 0.34 * S, 0.12 * S);
    animGroup.add(purgeWheel, purgeStem);
    purgeRimGeo.dispose();

    const ctrlHoseGeo = makeTaperedTube([
        [-0.44 * S, L.baseH + 0.26 * S, 0.02 * S],
        [-0.40 * S, L.baseH + 0.38 * S, -0.06 * S],
        [-0.31 * S, L.nozzleY - 0.12 * S, -0.14 * S]
    ], 0.024 * S, 14, 8);
    animGroup.add(makeMesh('thruster_ctrl_conduit', ctrlHoseGeo, matHose));
    ctrlHoseGeo.dispose();

    // 12. Asymmetric Left (+X) Cryo-Turbopump & Spinning Drive Gear (Structure Knob)
    let turbopumpGroup = null;
    if (hasTurbopump) {
        turbopumpGroup = makeGroup('thruster_turbopump_assembly');
        const pumpPedestal = makeMesh(
            'thruster_pump_pedestal',
            makeRoundedBox(0.28 * S, 0.16 * S, 0.30 * S, 0.020 * S, 2, 2.5),
            matBell
        );
        pumpPedestal.position.set(0.50 * S, L.baseH + 0.09 * S, 0.06 * S);
        turbopumpGroup.add(pumpPedestal);

        const cryoTankGeo = makeLatheProfile([
            [0, 0], [0.115 * S, 0], [0.125 * S, 0.04 * S],
            [0.125 * S, 0.34 * S], [0.10 * S, 0.40 * S], [0.055 * S, 0.43 * S], [0, 0.43 * S]
        ], 16);
        const cryoTank = markNamedPart(makeMesh('thruster_cryo_tank', cryoTankGeo, matHousing));
        cryoTank.position.set(0.50 * S, L.baseH + 0.15 * S, 0.06 * S);
        turbopumpGroup.add(cryoTank);

        const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', turbopumpGroup, [0.50 * S, L.baseH + 0.32 * S, 0.21 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const pumpGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            makeCogPoints(10, L.rGear, L.rGear * 0.78, 0.45),
            0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }
        ));
        gearPivot.add(markNamedPart(makeMesh('thruster_pump_gear', pumpGearGeo, matRotor)));
        pumpGearGeo.dispose();

        const gearHubGeo = makeLatheProfile([[0, -0.045 * S], [0.048 * S, -0.045 * S], [0.048 * S, 0.045 * S], [0, 0.045 * S]], 10);
        gearHubGeo.rotateX(Math.PI * 0.5);
        gearPivot.add(makeMesh('thruster_pump_gear_hub', gearHubGeo, matBrass));
        gearHubGeo.dispose();

        const feedHoseGeo = makeTaperedTube([
            [0.50 * S, L.baseH + 0.54 * S, 0.06 * S],
            [0.48 * S, L.nozzleY + 0.10 * S, -0.08 * S],
            [0.30 * S, L.nozzleY + 0.06 * S, -0.18 * S]
        ], 0.032 * S, 16, 10);
        turbopumpGroup.add(makeMesh('thruster_cryo_feed_hose', feedHoseGeo, matHose));
        feedHoseGeo.dispose();

        animGroup.add(turbopumpGroup);
    }

    // 13. Standard Hardware Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.50 * S, L.nozzleY - 0.02 * S, -0.35 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.50 * S, L.nozzleY - 0.02 * S, -0.35 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, L.nozzleY, L.exitZ], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(baseSlab, { name: 'col_thruster_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([chamberMesh, bellMesh], { name: 'col_thruster_bell', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (turbopumpGroup) {
        addAutoCollider(turbopumpGroup, { name: 'col_thruster_pump', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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