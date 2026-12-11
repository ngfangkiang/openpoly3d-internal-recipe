// Asset: thermal_drill | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Articulated spinning thermal auger bit (rotor_pivot), rear drive gear (gear_pivot), & induction coil (core_pivot)

export const meta = {
    id: 'thermal_drill',
    name: 'Industrial Thermal Drill',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_muzzle'],
    sceneTags: ['thermal', 'drill', 'factory', 'machinery', 'industrial', 'mining', 'vault'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'tactical_steel', 'foundry_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        drillLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasFuelTanks: { type: 'boolean', group: 'structure', default: true },
        hasHeatShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow Rig',
            values: { colorway: 'hazard_yellow', accentColor: '', drillLength: 1.0, hasFuelTanks: true, hasHeatShield: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Breach Unit',
            values: { colorway: 'tactical_steel', accentColor: '', drillLength: 0.75, hasFuelTanks: false, hasHeatShield: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Deep-Core Rig',
            values: { colorway: 'foundry_crimson', accentColor: '', drillLength: 1.35, hasFuelTanks: true, hasHeatShield: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Overheated Night Ops',
            values: { colorway: 'hazard_yellow', accentColor: '#FF5A1F', drillLength: 1.15, hasFuelTanks: true, hasHeatShield: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Exposed Tactical Lance',
            values: { colorway: 'tactical_steel', accentColor: '#00E5FF', drillLength: 1.0, hasFuelTanks: true, hasHeatShield: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['industrial_cooling_manifold', 'heavy_hydraulic_press', 'portable_plasma_generator', 'vault_breach_tripod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'tactical_steel', 'foundry_crimson'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const drillLength = clamp(options.drillLength, 0.75, 1.35, 1.0);
    const hasFuelTanks = options.hasFuelTanks !== undefined ? Boolean(options.hasFuelTanks) : true;
    const hasHeatShield = options.hasHeatShield !== undefined ? Boolean(options.hasHeatShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, drillLength, hasFuelTanks, hasHeatShield, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { body: '#E0A628', frame: '#343A44', tank: '#C9442E', steel: '#B8C4D0', brass: '#D4A24C', rubber: '#23272E', glow: '#FF7A1A' },
        tactical_steel: { body: '#4A5564', frame: '#282E38', tank: '#2F6FD6', steel: '#C8D2DC', brass: '#B69A5B', rubber: '#1E2228', glow: '#00E5FF' },
        foundry_crimson: { body: '#B8343E', frame: '#32363E', tank: '#D9822B', steel: '#BCC6D2', brass: '#DFAA46', rubber: '#22242A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        drillLength,
        hasFuelTanks,
        hasHeatShield,
        padH: 0.045 * S,
        skidW: 0.13 * S,
        skidH: 0.095 * S,
        skidD: 1.18 * S,
        skidHalfX: 0.38 * S,
        axleY: 0.62 * S,
        bodyW: 0.64 * S,
        bodyH: 0.48 * S,
        bodyD: 0.78 * S,
        bodyCenterZ: -0.18 * S,
        collarZ: 0.21 * S,
        coilZ: 0.34 * S,
        yokeZ: 0.50 * S,
        chuckZ: 0.42 * S,
        augerLen: 0.74 * S * drillLength,
        rChuck: 0.125 * S,
        rAugerBase: 0.095 * S,
        rAugerTip: 0.018 * S,
        rGear: 0.18 * S,
        rCoil: 0.135 * S,
        rTank: 0.088 * S,
        rGauge: 0.082 * S,
        rRail: 0.022 * S,
        railOffsetX: 0.21 * S,
        drillTipLocalZ: 0.16 * S + 0.74 * S * drillLength
    });

    const sm = roleProfile.smoothness || 2.45;
    const matBody = makeMat('mat_drill_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.30, hdrMetalness: 0.62,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_drill_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.42, hdrMetalness: 0.74,
        microKind: 'metal', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_drill_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matChrome = makeMat('mat_drill_chrome', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRotorSteel = makeMat('mat_drill_rotor_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRotorBrass = makeMat('mat_drill_rotor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_drill_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matTank = makeMat('mat_drill_tank', 'cloth_accent', {
        color: pal.tank, roughness: 0.36, metalness: 0.36, hdrMetalness: 0.66, weathering: 'subtle'
    });
    const matGlass = makeMat('mat_drill_glass', 'glass_clear', {
        color: '#A8DCFA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matThermal = makeMat('mat_drill_thermal_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08, aoAxis: 'radial_z',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drill_body) matByName.mat_drill_body.color.set(p.body);
        if (matByName.mat_drill_frame) matByName.mat_drill_frame.color.set(p.frame);
        if (matByName.mat_drill_tank) matByName.mat_drill_tank.color.set(p.tank);
        if (matByName.mat_drill_chrome) matByName.mat_drill_chrome.color.set(p.steel);
        if (matByName.mat_drill_rotor_steel) matByName.mat_drill_rotor_steel.color.set(p.steel);
        if (matByName.mat_drill_brass) matByName.mat_drill_brass.color.set(p.brass);
        if (matByName.mat_drill_rotor_brass) matByName.mat_drill_rotor_brass.color.set(p.brass);
        if (matByName.mat_drill_rubber) matByName.mat_drill_rubber.color.set(p.rubber);
        if (matByName.mat_drill_thermal_core) {
            matByName.mat_drill_thermal_core.color.set(g);
            setDayEmissive(matByName.mat_drill_thermal_core, g, 0.45);
            setNightEmissive(matByName.mat_drill_thermal_core, g, 1.65);
        }
    });

    const bodyGroup = [];

    // 1. Heavy Skid & Tripod Base
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.022 * S, 2, sm));
    const padGeo = makeRoundedBox(L.skidW + 0.045 * S, L.padH, 0.22 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.046 * S, 0.032 * S, 0.046 * S, 0.008 * S, 1, 2.6);
    const skidY = L.padH + L.skidH * 0.5 - 0.008 * S;

    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const skid = markNamedPart(makeMesh(`drill_skid_${side}`, skidGeo, matFrame));
        skid.position.set(sx * L.skidHalfX, skidY, -0.04 * S);
        animGroup.add(skid);
        bodyGroup.push(skid);

        for (const sz of [-1, 1]) {
            const fb = sz > 0 ? 'f' : 'b';
            const pad = makeMesh(`drill_pad_${fb}${side}`, padGeo, matRubber);
            pad.position.set(sx * L.skidHalfX, L.padH * 0.5, -0.04 * S + sz * (L.skidD * 0.37));
            animGroup.add(pad);
            bodyGroup.push(pad);

            const bolt = makeMesh(`drill_skid_bolt_${fb}${side}`, boltGeo, matBrass);
            bolt.position.set(sx * L.skidHalfX, skidY + L.skidH * 0.5 + 0.012 * S, -0.04 * S + sz * (L.skidD * 0.41));
            animGroup.add(bolt);
        }
    }
    skidGeo.dispose();
    padGeo.dispose();
    boltGeo.dispose();

    const crossGeo = makeRoundedBox(L.skidHalfX * 2 - L.skidW + 0.04 * S, 0.072 * S, 0.14 * S, 0.016 * S, 1, sm);
    for (const [idx, zPos] of [-0.46 * S, 0.38 * S].entries()) {
        const cross = makeMesh(`drill_cross_beam_${idx + 1}`, crossGeo, matFrame);
        cross.position.set(0, skidY, zPos);
        animGroup.add(cross);
        bodyGroup.push(cross);
    }
    crossGeo.dispose();

    // Angled A-frame stanchions supporting the main housing
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        for (const [idx, zPair] of [[-0.42 * S, -0.36 * S], [0.24 * S, 0.06 * S]].entries()) {
            const strut = makeStrutBetween(
                `drill_stanchion_${side}_${idx + 1}`,
                [sx * L.skidHalfX, skidY + 0.02 * S, zPair[0]],
                [sx * (L.bodyW * 0.38), L.axleY - L.bodyH * 0.38, zPair[1]],
                [0.036 * S, 0.032 * S],
                matFrame,
                { embed: 0.024 * S, radialSeg: lodSeg(10, 8), parent: animGroup }
            );
            bodyGroup.push(strut);
        }
    }

    // 2. Main Armored Motor & Gearbox Housing
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.045 * S, 2, sm));
    const housing = markNamedPart(makeMesh('drill_main_housing', housingGeo, matBody));
    housing.position.set(0, L.axleY, L.bodyCenterZ);
    animGroup.add(housing);
    bodyGroup.push(housing);
    housingGeo.dispose();

    // Recessed side intake vents (+X / -X) proud of main housing walls
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const ventGeo = makeRecessedPanel(0.048 * S, 0.24 * S, 0.42 * S, 0.036 * S, 0.028 * S, 0.008 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const vent = makeMesh(`drill_side_intake_${side}`, ventGeo, matFrame);
        vent.position.set(sx * (L.bodyW * 0.5 + 0.012 * S), L.axleY - 0.01 * S, L.bodyCenterZ - 0.02 * S);
        animGroup.add(vent);
        ventGeo.dispose();
    }

    // Top armored cowl cap (inset cleanly to prevent coplanar Z-fighting)
    const cowlH = 0.085 * S;
    const cowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.80, cowlH, L.bodyD * 0.78, 0.024 * S, 2, sm));
    const cowl = markNamedPart(makeMesh('drill_top_cowl', cowlGeo, matFrame));
    cowl.position.set(0, L.axleY + L.bodyH * 0.5 + cowlH * 0.42, L.bodyCenterZ - 0.02 * S);
    animGroup.add(cowl);
    bodyGroup.push(cowl);
    cowlGeo.dispose();

    // Top telemetry status screen decal
    const matScreen = makeCanvasDecal('mat_drill_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#384658';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('THERMAL DRILL', 24, 52, w - 48);
        ctx2d.fillStyle = '#DCE8F4';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('1420 C', 24, 108, w - 48);
        ctx2d.fillStyle = '#24303E';
        ctx2d.fillRect(24, 134, w - 48, 30);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 138, (w - 56) * 0.78, 22);
        ctx2d.fillStyle = '#90A8BE';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('RPM 1200  OK', 24, 206, w - 48);
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('drill_telemetry_screen', cowl, matScreen, [0.24 * S, 0.24 * S], {
        face: '+y', offsetUV: [-0.08 * S, 0.02 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Top tubular carry handle arch
    const handlePts = [
        [-0.22 * S, L.axleY + L.bodyH * 0.5 + 0.02 * S, L.bodyCenterZ - 0.24 * S],
        [-0.22 * S, L.axleY + L.bodyH * 0.5 + 0.21 * S, L.bodyCenterZ - 0.16 * S],
        [0.0, L.axleY + L.bodyH * 0.5 + 0.23 * S, L.bodyCenterZ - 0.16 * S],
        [0.22 * S, L.axleY + L.bodyH * 0.5 + 0.21 * S, L.bodyCenterZ - 0.16 * S],
        [0.22 * S, L.axleY + L.bodyH * 0.5 + 0.02 * S, L.bodyCenterZ - 0.24 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.024 * S, lodSeg(20, 14), lodSeg(10, 8));
    const carryHandle = markNamedPart(makeMesh('drill_carry_handle', handleGeo, matChrome));
    animGroup.add(carryHandle);
    handleGeo.dispose();

    // Asymmetric right-side status beacon on top cowl
    const beaconX = -0.17 * S;
    const beaconY = L.axleY + L.bodyH * 0.5 + cowlH * 0.84;
    const beaconZ = L.bodyCenterZ + 0.14 * S;
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.032 * S], [0.048 * S, 0.046 * S], [0, 0.046 * S]], lodSeg(12, 8));
    const beaconBase = makeMesh('drill_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(beaconX, beaconY, beaconZ);
    const beaconDomeGeo = new THREE.SphereGeometry(0.046 * S, lodSeg(12, 8), lodSeg(10, 6));
    const beaconDome = makeMesh('drill_beacon_dome', beaconDomeGeo, matThermal, false);
    beaconDome.position.set(beaconX, beaconY + 0.054 * S, beaconZ);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();
    beaconDomeGeo.dispose();

    // 3. Rear Power Pack, Cooling Fins & Exposed Reduction Drive Gear (back_34 detail)
    const rearZ = L.bodyCenterZ - L.bodyD * 0.5;
    const rearPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, L.bodyH * 0.76, 0.14 * S, 0.024 * S, 2, sm));
    const rearPack = markNamedPart(makeMesh('drill_rear_pack', rearPackGeo, matFrame));
    rearPack.position.set(0, L.axleY, rearZ - 0.055 * S);
    animGroup.add(rearPack);
    bodyGroup.push(rearPack);
    rearPackGeo.dispose();

    const finGeo = makeRoundedBox(L.bodyW * 0.62, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`drill_rear_fin_${f + 1}`, finGeo, matChrome);
        fin.position.set(0, L.axleY - 0.11 * S + f * 0.074 * S, rearZ - 0.135 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Rear exposed spinning drive gear (gear_pivot, Z-axis spin)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, rearZ - 0.19 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -45, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rearCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rGear, L.rGear * 0.78, 0.46), 0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('drill_rear_gear', rearCogGeo, matRotorBrass)));
    rearCogGeo.dispose();
    const rearHubGeo = makeLatheProfile([[0, -0.045 * S], [0.068 * S, -0.045 * S], [0.068 * S, 0.045 * S], [0, 0.045 * S]], lodSeg(12, 8));
    rearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('drill_rear_gear_hub', rearHubGeo, matRotorSteel));
    rearHubGeo.dispose();

    // Side pipe ports for industrial coolant/power hookup
    const portGeo = makeLatheProfile([[0, 0], [0.088 * S, 0], [0.088 * S, 0.032 * S], [0.064 * S, 0.032 * S], [0.064 * S, 0.11 * S], [0, 0.11 * S]], lodSeg(12, 8));
    for (const sx of [-1, 1]) {
        const port = makeMesh(`drill_pipe_port_${sx > 0 ? 'l' : 'r'}`, portGeo, matFrame);
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * (L.bodyW * 0.5 - 0.02 * S), L.axleY - 0.14 * S, L.bodyCenterZ - 0.20 * S);
        animGroup.add(port);
    }
    portGeo.dispose();

    // 4. Front Bulkhead Collar, Twin Chrome Guide Rails & Stabilizer Yoke
    const collarGeo = makeLatheProfile([
        [0, -0.04 * S], [0.185 * S, -0.04 * S], [0.185 * S, 0.055 * S],
        [0.155 * S, 0.085 * S], [0.155 * S, 0.14 * S], [0, 0.14 * S]
    ], lodSeg(16, 12));
    collarGeo.rotateX(Math.PI * 0.5);
    const frontCollar = markNamedPart(makeMesh('drill_front_collar', collarGeo, matFrame));
    frontCollar.position.set(0, L.axleY, L.collarZ);
    animGroup.add(frontCollar);
    collarGeo.dispose();

    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `drill_guide_rail_${side}`,
            [sx * L.railOffsetX, L.axleY, L.collarZ - 0.04 * S],
            [sx * L.railOffsetX, L.axleY, L.yokeZ + 0.04 * S],
            L.rRail,
            matChrome,
            { embed: 0.02 * S, radialSeg: lodSeg(10, 8), parent: animGroup }
        );
    }

    const yokeGeo = new THREE.TorusGeometry(L.railOffsetX, 0.028 * S, lodSeg(8, 6), lodSeg(20, 14));
    const frontYoke = markNamedPart(makeMesh('drill_front_yoke', yokeGeo, matBody));
    frontYoke.position.set(0, L.axleY, L.yokeZ);
    animGroup.add(frontYoke);
    yokeGeo.dispose();

    // Circular pressure gauge mounted on upper-right front housing shoulder
    const gaugeBodyGeo = makeLatheProfile([[0, -0.03 * S], [L.rGauge, -0.03 * S], [L.rGauge, 0.035 * S], [0, 0.035 * S]], lodSeg(16, 12));
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('drill_pressure_gauge_body', gaugeBodyGeo, matFrame));
    gaugeBody.position.set(-0.20 * S, L.axleY + 0.15 * S, L.collarZ + 0.01 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_drill_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F6F2E8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#222830';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#D9382E';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.35, Math.PI * 0.12);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#181C22';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.78, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#181C22';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });

    mountSurfaceDecal('drill_gauge_dial', gaugeBody, matGaugeDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.94, 0.012 * S, 8, lodSeg(18, 12));
    const gaugeRim = makeMesh('drill_gauge_rim', gaugeRimGeo, matBrass);
    gaugeRim.position.set(-0.20 * S, L.axleY + 0.15 * S, L.collarZ + 0.048 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    // 5. core_pivot (Energy Core — Thermal Plasma Induction Coils)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.axleY, L.coilZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const coilGeo = new THREE.TorusGeometry(L.rCoil, 0.018 * S, 8, lodSeg(18, 12));
    for (const [idx, zOff] of [-0.045 * S, 0.045 * S].entries()) {
        const coil = makeMesh(`drill_thermal_coil_${idx + 1}`, coilGeo, matThermal, false);
        coil.position.set(0, 0, zOff);
        corePivot.add(coil);
    }
    coilGeo.dispose();

    const coreSleeveGeo = makeLatheProfile([[0, -0.065 * S], [0.105 * S, -0.065 * S], [0.105 * S, 0.065 * S], [0, 0.065 * S]], lodSeg(14, 10));
    coreSleeveGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('drill_thermal_core_sleeve', coreSleeveGeo, matThermal, false));
    coreSleeveGeo.dispose();

    // 6. rotor_pivot (Continuous Z-Axis Spinning Thermal Auger & 3-Jaw Chuck)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.chuckZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 120, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Heavy 3-jaw chuck body (watertight closed lathe along +Z)
    const chuckGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rChuck, -0.04 * S], [L.rChuck, 0.08 * S],
        [L.rChuck * 0.82, 0.13 * S], [L.rChuck * 0.82, 0.17 * S], [0, 0.17 * S]
    ], lodSeg(16, 12));
    chuckGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('drill_chuck_body', chuckGeo, matRotorBrass)));
    chuckGeo.dispose();

    const jawGeo = makeRoundedBox(0.042 * S, 0.058 * S, 0.13 * S, 0.008 * S, 1, 2.5);
    for (let j = 0; j < 3; j++) {
        const ang = (j * Math.PI * 2) / 3;
        const jaw = makeMesh(`drill_chuck_jaw_${j + 1}`, jawGeo, matRotorSteel);
        jaw.position.set(Math.cos(ang) * (L.rChuck * 0.78), Math.sin(ang) * (L.rChuck * 0.78), 0.12 * S);
        jaw.rotation.z = ang - Math.PI * 0.5;
        rotorPivot.add(jaw);
    }
    jawGeo.dispose();

    // Tapered tungsten-carbide auger shaft
    const shaftStartZ = 0.15 * S;
    const shaftEndZ = shaftStartZ + L.augerLen * 0.82;
    const shaftGeo = makeLatheProfile([
        [0, shaftStartZ],
        [L.rAugerBase, shaftStartZ],
        [L.rAugerBase * 0.86, shaftStartZ + L.augerLen * 0.34],
        [L.rAugerBase * 0.58, shaftStartZ + L.augerLen * 0.66],
        [L.rAugerTip * 1.45, shaftEndZ],
        [0, shaftEndZ]
    ], lodSeg(16, 12));
    shaftGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('drill_auger_shaft', shaftGeo, matRotorSteel)));
    shaftGeo.dispose();

    // Dual helical cutting flutes spiraling cleanly around the tapered shaft
    const fluteSteps = 22;
    const turns = 2.6 * drillLength;
    for (let f = 0; f < 2; f++) {
        const phase = f * Math.PI;
        const pts = [];
        const radii = [];
        for (let i = 0; i <= fluteSteps; i++) {
            const u = i / fluteSteps;
            const z = shaftStartZ + 0.03 * S + u * (L.augerLen * 0.76);
            const rShaft = L.rAugerBase * (1 - u * 0.74) + 0.012 * S;
            const ang = phase + u * Math.PI * 2 * turns;
            pts.push([Math.cos(ang) * rShaft, Math.sin(ang) * rShaft, z]);
            radii.push((0.022 - u * 0.011) * S);
        }
        const fluteGeo = makeTaperedTube(pts, radii, lodSeg(26, 18), lodSeg(8, 6), { profile: 'd_trim', aspect: 1.25 });
        rotorPivot.add(markNamedPart(makeMesh(`drill_auger_flute_${f + 1}`, fluteGeo, matRotorSteel)));
        fluteGeo.dispose();
    }

    // Superheated glowing thermal lance tip at auger nose
    const tipGeo = makeLatheProfile([
        [0, shaftEndZ - 0.02 * S],
        [L.rAugerTip * 1.65, shaftEndZ - 0.02 * S],
        [L.rAugerTip * 1.25, shaftEndZ + L.augerLen * 0.08],
        [0.004 * S, L.drillTipLocalZ],
        [0, L.drillTipLocalZ]
    ], lodSeg(12, 8));
    tipGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('drill_thermal_tip', tipGeo, matThermal, false)));
    tipGeo.dispose();

    // 7. Structure Knob 1: Asymmetric Left-Side Pressurized Thermal Fuel Canisters
    if (L.hasFuelTanks) {
        const tankX = L.bodyW * 0.5 + L.rTank + 0.055 * S;
        const tankGeo = makeLatheProfile([
            [0, -0.22 * S], [L.rTank * 0.78, -0.22 * S], [L.rTank, -0.18 * S],
            [L.rTank, 0.18 * S], [L.rTank * 0.72, 0.225 * S], [0.032 * S, 0.24 * S],
            [0.032 * S, 0.275 * S], [0, 0.275 * S]
        ], lodSeg(16, 12));
        tankGeo.rotateX(Math.PI * 0.5);

        const strapGeo = makeRoundedBox(0.11 * S, 0.042 * S, 0.052 * S, 0.008 * S, 1, 2.5);
        for (const [tIdx, yOff] of [0.10 * S, -0.11 * S].entries()) {
            const tank = markNamedPart(makeMesh(`drill_fuel_tank_${tIdx + 1}`, tankGeo, matTank));
            tank.position.set(tankX, L.axleY + yOff, L.bodyCenterZ - 0.04 * S);
            animGroup.add(tank);
            bodyGroup.push(tank);

            for (const zOff of [-0.14 * S, 0.08 * S]) {
                const strap = makeMesh(`drill_tank_bracket_${tIdx + 1}_${zOff > 0 ? 'f' : 'b'}`, strapGeo, matFrame);
                strap.position.set(L.bodyW * 0.5 + 0.032 * S, L.axleY + yOff, L.bodyCenterZ + zOff);
                animGroup.add(strap);
            }
        }
        tankGeo.dispose();
        strapGeo.dispose();

        // Armored braided fuel hose feeding from upper canister to thermal induction collar
        const hosePts = [
            [tankX, L.axleY + 0.10 * S, L.bodyCenterZ + 0.21 * S],
            [tankX + 0.02 * S, L.axleY + 0.14 * S, L.collarZ + 0.08 * S],
            [0.14 * S, L.axleY + 0.13 * S, L.coilZ],
            [0.09 * S, L.axleY + 0.11 * S, L.coilZ]
        ];
        const hoseGeo = makeTaperedTube(hosePts, 0.020 * S, lodSeg(18, 12), lodSeg(8, 6));
        animGroup.add(markNamedPart(makeMesh('drill_fuel_feed_hose', hoseGeo, matBrass)));
        hoseGeo.dispose();
    }

    // 8. Structure Knob 2: Armored Thermal Heat Shield & Front Sensor Pod
    if (L.hasHeatShield) {
        const shieldGeo = makeCurvedPatch(0.34 * S, 0.28 * S, 0.024 * S, 1.85, 0.15, { segX: 10, segY: 4 });
        shieldGeo.rotateX(Math.PI * 0.5);
        const shield = markNamedPart(makeMesh('drill_heat_shield', shieldGeo, matBody));
        shield.position.set(0, L.axleY + 0.195 * S, L.coilZ + 0.04 * S);
        animGroup.add(shield);
        shieldGeo.dispose();

        // Side splash ribs connecting heat shield down to guide rail clamps
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `drill_shield_brace_${sx > 0 ? 'l' : 'r'}`,
                [sx * L.railOffsetX, L.axleY + 0.01 * S, L.coilZ + 0.04 * S],
                [sx * 0.155 * S, L.axleY + 0.175 * S, L.coilZ + 0.04 * S],
                0.016 * S,
                matFrame,
                { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
            );
        }

        // Protective glass lens over the thermal sensor pod on top-right yoke
        const sensorBoxGeo = makeRoundedBox(0.082 * S, 0.068 * S, 0.092 * S, 0.012 * S, 1, 2.5);
        const sensorBox = makeMesh('drill_laser_sensor_pod', sensorBoxGeo, matFrame);
        sensorBox.position.set(-0.14 * S, L.axleY + 0.175 * S, L.yokeZ - 0.01 * S);
        animGroup.add(sensorBox);
        sensorBoxGeo.dispose();

        const lensGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        const lens = makeMesh('drill_sensor_lens', lensGeo, matGlass, false);
        lens.position.set(-0.14 * S, L.axleY + 0.175 * S, L.yokeZ + 0.042 * S);
        animGroup.add(lens);
        lensGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.bodyW * 0.5 + 0.09 * S, L.axleY - 0.14 * S, L.bodyCenterZ - 0.20 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-(L.bodyW * 0.5 + 0.09 * S), L.axleY - 0.14 * S, L.bodyCenterZ - 0.20 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', rotorPivot, [0, 0, L.drillTipLocalZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(bodyGroup, { name: 'col_drill_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_drill_auger', type: 'capsule', axis: 'z', parentNode: rotorPivot, layer: 'mechanism' });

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