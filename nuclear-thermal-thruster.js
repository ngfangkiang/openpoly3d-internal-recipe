// Asset: nuclear_thermal_thruster | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
export const meta = {
    id: 'nuclear_thermal_thruster',
    name: 'Nuclear Thermal Thruster',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thruster'],
    sceneTags: ['thruster', 'nuclear', 'reactor', 'propulsion', 'space', 'machinery', 'sci-fi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_titanium', options: ['orbital_titanium', 'deep_space_gold', 'hazard_reactor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        finCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasRadiatorShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Titanium NTR', values: { colorway: 'orbital_titanium', accentColor: '', finCount: 6, hasRadiatorShroud: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Test Core', values: { colorway: 'hazard_reactor', accentColor: '', finCount: 4, hasRadiatorShroud: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep Space Heavy Drive', values: { colorway: 'deep_space_gold', accentColor: '', finCount: 8, hasRadiatorShroud: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Cherenkov Burn', values: { colorway: 'orbital_titanium', accentColor: '#00E5FF', finCount: 8, hasRadiatorShroud: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Exposed Core Assembly', values: { colorway: 'hazard_reactor', accentColor: '#FF9E2C', finCount: 6, hasRadiatorShroud: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cryogenic_propellant_tank', 'orbital_docking_collar', 'ion_drive_thruster_array', 'deep_space_reactor_core'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_titanium', 'deep_space_gold', 'hazard_reactor'], 'orbital_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const finCount = clampInt(options.finCount, 4, 8, 6);
    const hasRadiatorShroud = options.hasRadiatorShroud !== undefined ? Boolean(options.hasRadiatorShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, finCount, hasRadiatorShroud, nightMode, scale: S });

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
        orbital_titanium: { housing: '#B8C4D0', nozzle: '#363D47', rotor: '#D4A24C', hardware: '#6C7684', base: '#252A32', glow: '#00E5FF' },
        deep_space_gold: { housing: '#D8DEE6', nozzle: '#2E343D', rotor: '#E0AE46', hardware: '#8A94A2', base: '#22262E', glow: '#38BDF8' },
        hazard_reactor: { housing: '#4A5260', nozzle: '#2B3038', rotor: '#D98A2B', hardware: '#9AA4B2', base: '#1E222A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        finCount,
        hasRadiatorShroud,
        baseW: 1.44 * S,
        baseH: 0.16 * S,
        baseD: 1.64 * S,
        baseZ: 0.08 * S,
        axleY: 0.78 * S,
        coreZ: 0.06 * S,
        pumpZ: 0.72 * S,
        rVessel: 0.34 * S,
        rRotor: 0.42 * S,
        rGear: 0.23 * S,
        rNozzleExit: 0.43 * S,
        rGauge: 0.095 * S,
        nozzleExitZ: -1.16 * S
    });

    const matHousing = makeMat('mat_ntt_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.80,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matNozzle = makeMat('mat_ntt_nozzle', 'secondary_trim', {
        color: pal.nozzle, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matRotor = makeMat('mat_ntt_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matHardware = makeMat('mat_ntt_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBase = makeMat('mat_ntt_base', 'stone_mineral', {
        color: pal.base, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_ntt_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_ntt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ntt_housing) matByName.mat_ntt_housing.color.set(p.housing);
        if (matByName.mat_ntt_nozzle) matByName.mat_ntt_nozzle.color.set(p.nozzle);
        if (matByName.mat_ntt_rotor) matByName.mat_ntt_rotor.color.set(p.rotor);
        if (matByName.mat_ntt_hardware) matByName.mat_ntt_hardware.color.set(p.hardware);
        if (matByName.mat_ntt_base) matByName.mat_ntt_base.color.set(p.base);
        if (matByName.mat_ntt_glow) {
            matByName.mat_ntt_glow.color.set(g);
            setDayEmissive(matByName.mat_ntt_glow, g, 0.35);
            setNightEmissive(matByName.mat_ntt_glow, g, 1.65);
        }
    });

    // Primary mounting skid & twin structural cradles
    const baseSlab = markNamedPart(makeMesh('thruster_base_skid', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, L.baseZ);
    animGroup.add(baseSlab);

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.42 * S, 0.18 * S, 0.024 * S, 2, 2.55, 0.88));
    const cradleFront = markNamedPart(makeMesh('thruster_cradle_front', cradleGeo, matNozzle));
    cradleFront.position.set(0, L.baseH + 0.19 * S, 0.42 * S);
    const cradleRear = markNamedPart(makeMesh('thruster_cradle_rear', cradleGeo, matNozzle));
    cradleRear.position.set(0, L.baseH + 0.19 * S, -0.30 * S);
    animGroup.add(cradleFront, cradleRear);
    cradleGeo.dispose();

    const boltGeo = makeRoundedBox(0.06 * S, 0.038 * S, 0.06 * S, 0.010 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`thruster_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.015 * S, L.baseZ + sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // Central Nuclear Reactor Pressure Vessel (+Z forward)
    const vesselGeo = makeLatheProfile([
        [0, -0.44 * S],
        [0.22 * S, -0.44 * S],
        [0.30 * S, -0.36 * S],
        [L.rVessel, -0.28 * S],
        [L.rVessel, -0.14 * S],
        [0.24 * S, -0.10 * S],
        [0.24 * S, 0.22 * S],
        [0.35 * S, 0.26 * S],
        [0.35 * S, 0.54 * S],
        [0.30 * S, 0.62 * S],
        [0.18 * S, 0.68 * S],
        [0, 0.68 * S]
    ], 24);
    vesselGeo.rotateX(Math.PI * 0.5);
    const reactorVessel = markNamedPart(makeMesh('thruster_reactor_vessel', vesselGeo, matHousing));
    reactorVessel.position.set(0, L.axleY, 0);
    animGroup.add(reactorVessel);
    vesselGeo.dispose();

    // De Laval Thermal Expansion Bell Nozzle (extends along -Z)
    const nozzleGeo = makeLatheProfile([
        [0, -0.36 * S],
        [0.24 * S, -0.36 * S],
        [0.17 * S, -0.48 * S],
        [0.28 * S, -0.68 * S],
        [0.38 * S, -0.92 * S],
        [L.rNozzleExit, -1.14 * S],
        [0.41 * S, L.nozzleExitZ],
        [0.37 * S, -1.12 * S],
        [0.30 * S, -0.88 * S],
        [0.13 * S, -0.50 * S],
        [0, -0.48 * S]
    ], 24);
    nozzleGeo.rotateX(Math.PI * 0.5);
    const bellNozzle = markNamedPart(makeMesh('thruster_de_laval_nozzle', nozzleGeo, matNozzle));
    bellNozzle.position.set(0, L.axleY, 0);
    animGroup.add(bellNozzle);
    nozzleGeo.dispose();

    // Glowing inner nozzle throat cavity
    const throatGeo = makeLatheProfile([
        [0, -0.49 * S],
        [0.125 * S, -0.49 * S],
        [0.145 * S, -0.58 * S],
        [0.09 * S, -0.62 * S],
        [0, -0.62 * S]
    ], 16);
    throatGeo.rotateX(Math.PI * 0.5);
    const throatGlow = makeMesh('thruster_nozzle_throat_glow', throatGeo, matGlow, false);
    throatGlow.position.set(0, L.axleY, 0);
    animGroup.add(throatGlow);
    throatGeo.dispose();

    // Regenerative cooling bands & radial nozzle ribs
    const bandSpecs = [
        { z: -0.72 * S, r: 0.305 * S },
        { z: -0.96 * S, r: 0.392 * S }
    ];
    for (const [idx, spec] of bandSpecs.entries()) {
        const bandGeo = new THREE.TorusGeometry(spec.r, 0.018 * S, 8, 24);
        const band = makeMesh(`thruster_nozzle_band_${idx + 1}`, bandGeo, matHardware);
        band.position.set(0, L.axleY, spec.z);
        animGroup.add(band);
        bandGeo.dispose();
    }

    const nRibGeo = makeRoundedBox(0.032 * S, 0.055 * S, 0.44 * S, 0.008 * S, 1, 2.6);
    for (let i = 0; i < L.finCount; i++) {
        const ang = (i / L.finCount) * Math.PI * 2;
        const rib = makeMesh(`thruster_nozzle_rib_${i + 1}`, nRibGeo, matHardware);
        const rMid = 0.33 * S;
        rib.position.set(Math.cos(ang) * rMid, L.axleY + Math.sin(ang) * rMid, -0.82 * S);
        rib.rotation.z = ang - Math.PI * 0.5;
        rib.rotation.x = 0.28;
        animGroup.add(rib);
    }
    nRibGeo.dispose();

    // Standard Energy Core Pivot (Cherenkov fission core + armored glass sleeve)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.axleY, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const coreColGeo = makeLatheProfile([
        [0, -0.13 * S], [0.275 * S, -0.13 * S], [0.275 * S, 0.13 * S], [0, 0.13 * S]
    ], 20);
    coreColGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('thruster_core_column', coreColGeo, matGlow, false)));
    coreColGeo.dispose();

    const glassGeo = makeLatheProfile([
        [0, -0.15 * S], [0.305 * S, -0.15 * S], [0.305 * S, 0.15 * S], [0, 0.15 * S]
    ], 20);
    glassGeo.rotateX(Math.PI * 0.5);
    const coreGlass = makeMesh('thruster_core_glass', glassGeo, matGlass, false);
    coreGlass.position.set(0, L.axleY, L.coreZ);
    animGroup.add(coreGlass);
    glassGeo.dispose();

    const cageGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.42 * S, 0.008 * S, 1, 2.6);
    for (let i = 0; i < L.finCount; i++) {
        const ang = (i / L.finCount) * Math.PI * 2 + Math.PI / L.finCount;
        const bar = makeMesh(`thruster_core_cage_${i + 1}`, cageGeo, matNozzle);
        bar.position.set(Math.cos(ang) * 0.32 * S, L.axleY + Math.sin(ang) * 0.32 * S, L.coreZ);
        bar.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(bar);
    }
    cageGeo.dispose();

    // Rotary Magnetic Containment Ring (centered at [0,0,0], radial_z AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.coreZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorRingGeo = new THREE.TorusGeometry(L.rRotor, 0.032 * S, 10, 28);
    rotorPivot.add(markNamedPart(makeMesh('thruster_rotor_ring', rotorRingGeo, matRotor)));
    rotorRingGeo.dispose();

    const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.12 * S, 0.10 * S, 0.010 * S, 1, 2.5));
    for (let i = 0; i < L.finCount; i++) {
        const ang = (i / L.finCount) * Math.PI * 2;
        const vane = makeMesh(`thruster_rotor_vane_${i + 1}`, vaneGeo, matRotor);
        vane.position.set(Math.cos(ang) * (L.rRotor + 0.015 * S), Math.sin(ang) * (L.rRotor + 0.015 * S), 0);
        vane.rotation.z = ang - Math.PI * 0.5;
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    // Forward Cryogenic Turbopump Drive Gear (centered at [0,0,0], radial_z AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, L.pumpZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -36, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.075 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('thruster_pump_gear', cogGeo, matRotor)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([[0, -0.06 * S], [0.10 * S, -0.06 * S], [0.10 * S, 0.06 * S], [0.06 * S, 0.09 * S], [0, 0.09 * S]], 14);
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('thruster_pump_hub', hubGeo, matNozzle));
    hubGeo.dispose();

    // Cryogenic LH2 Feed Conduits & Side Pipe Port Flanges
    const flangeGeo = makeLatheProfile([[0.07 * S, 0], [0.13 * S, 0], [0.13 * S, 0.036 * S], [0.10 * S, 0.036 * S], [0.10 * S, 0.16 * S], [0.07 * S, 0.16 * S]], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pipeGeo = makeTaperedTube([
            [sgn * 0.30 * S, L.axleY + 0.16 * S, 0.42 * S],
            [sgn * 0.54 * S, L.axleY + 0.16 * S, 0.24 * S],
            [sgn * 0.56 * S, L.axleY + 0.08 * S, -0.10 * S],
            [sgn * 0.46 * S, L.axleY + 0.04 * S, -0.46 * S],
            [sgn * 0.30 * S, L.axleY + 0.02 * S, -0.72 * S]
        ], 0.038 * S, 18, 10);
        animGroup.add(makeMesh(`thruster_cryo_pipe_${tag}`, pipeGeo, matHardware));
        pipeGeo.dispose();

        const port = makeMesh(`thruster_pipe_flange_${tag}`, flangeGeo, matNozzle);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.33 * S, L.axleY, 0.42 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Optional Armored Thermal Radiator Shroud (structure knob)
    if (L.hasRadiatorShroud) {
        const shroudGeo = makeCurvedPatch(0.64 * S, 0.62 * S, 0.028 * S, 1.35, 0.0, { segX: 12, segY: 6 });
        shroudGeo.rotateX(Math.PI * 0.5);
        const shroud = markNamedPart(makeMesh('thruster_radiator_shroud', shroudGeo, matHousing));
        shroud.position.set(0, L.axleY + 0.56 * S, L.coreZ);
        animGroup.add(shroud);
        shroudGeo.dispose();

        const finPlateGeo = makeRoundedBox(0.022 * S, 0.12 * S, 0.54 * S, 0.006 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const finPlate = makeMesh(`thruster_shroud_fin_${sx > 0 ? 'l' : 'r'}`, finPlateGeo, matNozzle);
            finPlate.position.set(sx * 0.16 * S, L.axleY + 0.61 * S, L.coreZ);
            animGroup.add(finPlate);

            makeStrutBetween(`thruster_shroud_strut_f_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.22 * S, L.axleY + 0.31 * S, 0.34 * S],
                [sx * 0.26 * S, L.axleY + 0.54 * S, 0.28 * S],
                0.020 * S, matHardware, { embed: 0.02 * S, parent: animGroup });
            makeStrutBetween(`thruster_shroud_strut_r_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.22 * S, L.axleY + 0.30 * S, -0.24 * S],
                [sx * 0.26 * S, L.axleY + 0.54 * S, -0.18 * S],
                0.020 * S, matHardware, { embed: 0.02 * S, parent: animGroup });
        }
        finPlateGeo.dispose();
    }

    // Hero Asymmetry 1 (+X): Telemetry Console + Circular Reactor Pressure Gauge
    const consoleMesh = markNamedPart(makeMesh('thruster_telemetry_console', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.40 * S, 0.32 * S, 0.022 * S, 2, 2.5)), matNozzle));
    consoleMesh.position.set(0.56 * S, L.baseH + 0.19 * S, 0.52 * S);
    animGroup.add(consoleMesh);

    const dialGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.035 * S], [0, 0.035 * S]], 18);
    dialGeo.rotateX(Math.PI * 0.5);
    const gaugeDial = makeMesh('thruster_gauge_dial', dialGeo, matHardware);
    gaugeDial.position.set(0.56 * S, L.baseH + 0.26 * S, 0.67 * S);
    animGroup.add(gaugeDial);
    dialGeo.dispose();

    const matGauge = makeCanvasDecal('mat_ntt_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, -Math.PI * 0.15, Math.PI * 0.35); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MPa', w * 0.5, h * 0.76, w * 0.45);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    const gaugeSize = L.rGauge * 2 * 0.88;
    mountSurfaceDecal('thruster_gauge_decal', gaugeDial, matGauge, [gaugeSize, gaugeSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Hero Asymmetry 2 (-X): Cryogenic Accumulator Bottle + Twin Braces
    const tankGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.12 * S, 0.05 * S], [0.12 * S, 0.36 * S], [0.08 * S, 0.43 * S], [0.04 * S, 0.46 * S], [0, 0.46 * S]
    ], 16);
    const cryoTank = markNamedPart(makeMesh('thruster_cryo_tank', tankGeo, matHousing));
    cryoTank.position.set(-0.56 * S, L.baseH - 0.01 * S, 0.48 * S);
    animGroup.add(cryoTank);
    tankGeo.dispose();

    makeStrutBetween('thruster_tank_brace_1', [-0.46 * S, L.baseH + 0.14 * S, 0.44 * S], [-0.28 * S, L.baseH + 0.18 * S, 0.42 * S], 0.020 * S, matHardware, { embed: 0.02 * S, parent: animGroup });
    makeStrutBetween('thruster_tank_brace_2', [-0.46 * S, L.baseH + 0.32 * S, 0.44 * S], [-0.28 * S, L.baseH + 0.30 * S, 0.42 * S], 0.020 * S, matHardware, { embed: 0.02 * S, parent: animGroup });

    // Top Status Beacon on forward containment collar
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.04 * S], [0.050 * S, 0.06 * S], [0, 0.06 * S]], 12);
    const beaconBase = makeMesh('thruster_beacon_base', beaconBaseGeo, matNozzle);
    beaconBase.position.set(0, L.axleY + 0.33 * S, 0.42 * S);
    const beacon = makeMesh('thruster_status_beacon', new THREE.SphereGeometry(0.055 * S, 10, 8), matGlow, false);
    beacon.position.set(0, L.axleY + 0.40 * S, 0.42 * S);
    animGroup.add(beaconBase, beacon);
    beaconBaseGeo.dispose();

    // Forward Radiation / Thermal Hazard Stencil Decal on Base Skid
    const matHazard = makeCanvasDecal('mat_ntt_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D98A2B';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0); ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 10, h); ctx2d.lineTo(i * 44 - 32, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(w * 0.16, h * 0.18, w * 0.68, h * 0.64);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('NTR-01 THERMAL', w * 0.5, h * 0.62, w * 0.62);
    }, { width: 512, height: 128 });
    mountSurfaceDecal('thruster_hazard_stencil', baseSlab, matHazard, [0.46 * S, 0.11 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.49 * S, L.axleY, 0.42 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.49 * S, L.axleY, 0.42 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, L.axleY, L.nozzleExitZ], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(baseSlab, { name: 'col_thruster_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([reactorVessel, bellNozzle], { name: 'col_thruster_core', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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