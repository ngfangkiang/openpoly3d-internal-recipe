// Asset: foundry_molten_ladle | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Floor-mounted tilting foundry molten metal ladle with worm-gear drive, spout, crane bail & pipe ports.

export const meta = {
    id: 'foundry_molten_ladle',
    name: 'Foundry Molten Ladle',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'molten_pour'],
    sceneTags: ['foundry', 'ladle', 'molten', 'smelter', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'foundry_iron', options: ['foundry_iron', 'hazard_yellow', 'slag_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasCraneBail: { type: 'boolean', group: 'structure', default: true },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Foundry Iron Hero',
            values: { colorway: 'foundry_iron', accentColor: '', teethCount: 12, hasCraneBail: true, hasValveWheel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bench Ladle',
            values: { colorway: 'slag_copper', accentColor: '', teethCount: 8, hasCraneBail: false, hasValveWheel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Smelter Unit',
            values: { colorway: 'hazard_yellow', accentColor: '', teethCount: 16, hasCraneBail: true, hasValveWheel: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Pour Active',
            values: { colorway: 'foundry_iron', accentColor: '#FF6B1A', teethCount: 10, hasCraneBail: true, hasValveWheel: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open-Top Hazard Rig',
            values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', teethCount: 14, hasCraneBail: false, hasValveWheel: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'foundry_ingot_mold_cart',
        'foundry_overhead_crane_trolley',
        'foundry_blast_furnace_hearth',
        'foundry_slag_quench_tank'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['foundry_iron', 'hazard_yellow', 'slag_copper'], 'foundry_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 8, 16, 12);
    const hasCraneBail = options.hasCraneBail !== undefined ? Boolean(options.hasCraneBail) : true;
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, hasCraneBail, hasValveWheel, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        foundry_iron: { body: '#3A414A', iron: '#2A3038', brass: '#D4A24C', steel: '#9AA7B5', base: '#494E57', brick: '#7D4234', molten: '#FF7A1A', hazard: '#E5A93C' },
        hazard_yellow: { body: '#D49A2A', iron: '#2E343D', brass: '#B8C4D0', steel: '#8B97A5', base: '#434850', brick: '#783E30', molten: '#FF5E14', hazard: '#F2B738' },
        slag_copper: { body: '#5C4036', iron: '#2E292B', brass: '#D88D56', steel: '#A8B2BC', base: '#454348', brick: '#874838', molten: '#FF8A24', hazard: '#E0923E' }
    };
    const pal = PALETTES[colorway] || PALETTES.foundry_iron;
    const moltenHex = resolveHex(accentColor, pal.molten);
    const sm = roleProfile.smoothness || 2.45;

    const L = strictLayout({
        S,
        baseW: 1.66 * S,
        baseH: 0.18 * S,
        baseD: 1.38 * S,
        pedX: 0.62 * S,
        pedW: 0.17 * S,
        pedD: 0.36 * S,
        trunnionY: 0.96 * S,
        ladleH: 0.90 * S,
        rLadleBot: 0.33 * S,
        rLadleMid: 0.39 * S,
        rLadleTop: 0.43 * S,
        rTrunnion: 0.068 * S,
        gearBoxX: 0.79 * S,
        gearBoxW: 0.22 * S,
        gearBoxH: 0.34 * S,
        gearBoxD: 0.36 * S,
        rGear: 0.19 * S,
        rWheel: 0.17 * S,
        rGauge: 0.095 * S,
        rearBeamZ: -0.50 * S,
        rearBeamY: 0.40 * S,
        bailApexY: 1.88 * S,
        teethCount,
        hasCraneBail,
        hasValveWheel
    });

    const matBody = makeMat('mat_ladle_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_ladle_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.46, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matBrass = makeMat('mat_ladle_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matSteel = makeMat('mat_ladle_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matBase = makeMat('mat_ladle_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.03, microKind: 'stone'
    });
    const matBrick = makeMat('mat_ladle_brick', 'stone_mineral', {
        color: pal.brick, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matSlag = makeMat('mat_ladle_slag', 'stone_mineral', {
        color: '#2B2729', roughness: 0.90, metalness: 0.04
    });
    const matMolten = makeMat('mat_ladle_molten', 'emissive_core', {
        color: moltenHex, roughness: 0.14, metalness: 0.05,
        emissive: moltenHex, emissiveIntensity: nightMode ? 1.55 : 0.65,
        dayEmissive: moltenHex, dayEmissiveIntensity: 0.65,
        nightEmissive: moltenHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_ladle_beacon', 'emissive_core', {
        color: moltenHex, roughness: 0.12, metalness: 0.08,
        emissive: moltenHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: moltenHex, dayEmissiveIntensity: 0.35,
        nightEmissive: moltenHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.foundry_iron;
        const g = rHex(applied.accentColor, p.molten);
        if (matByName.mat_ladle_body) matByName.mat_ladle_body.color.set(p.body);
        if (matByName.mat_ladle_iron) matByName.mat_ladle_iron.color.set(p.iron);
        if (matByName.mat_ladle_gear) matByName.mat_ladle_gear.color.set(p.brass);
        if (matByName.mat_ladle_steel) matByName.mat_ladle_steel.color.set(p.steel);
        if (matByName.mat_ladle_molten) {
            matByName.mat_ladle_molten.color.set(g);
            setDayEmissive(matByName.mat_ladle_molten, g, 0.65);
            setNightEmissive(matByName.mat_ladle_molten, g, 1.55);
        }
        if (matByName.mat_ladle_beacon) {
            matByName.mat_ladle_beacon.color.set(g);
            setDayEmissive(matByName.mat_ladle_beacon, g, 0.35);
            setNightEmissive(matByName.mat_ladle_beacon, g, 1.65);
        }
    });

    // ---- 1. Refractory Concrete Base & Front Slag Catch Trough ----
    const baseSlab = markNamedPart(makeMesh(
        'ladle_concrete_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, sm)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const troughGeo = makeRecessedPanel(0.84 * S, 0.08 * S, 0.34 * S, 0.055 * S, 0.045 * S, 0.012 * S, { upAxis: '+y' });
    const catchTrough = markNamedPart(makeMesh('ladle_catch_trough', troughGeo, matIron));
    catchTrough.position.set(0, L.baseH + 0.025 * S, 0.42 * S);
    animGroup.add(catchTrough);

    const boltGeo = makeRoundedBox(0.06 * S, 0.038 * S, 0.06 * S, 0.01 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`ladle_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
            bolt.position.set(sx * (L.baseW * 0.44), L.baseH + 0.015 * S, sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // ---- 2. Twin A-Frame Trunnion Pedestals & Rear Cross-Beam ----
    const pedColH = L.trunnionY - L.baseH + 0.04 * S;
    const pedFootGeo = makeRoundedBox(0.29 * S, 0.052 * S, 0.68 * S, 0.014 * S, 2, sm);
    const pedColGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, pedColH, L.pedD, 0.026 * S, { segments: 2, smoothness: sm, taper: 0.76 }));
    const bearingCapGeo = makeLatheProfile([
        [0, -0.10 * S], [0.115 * S, -0.10 * S], [0.125 * S, -0.075 * S],
        [0.125 * S, 0.075 * S], [0.115 * S, 0.10 * S], [0, 0.10 * S]
    ], 16);
    bearingCapGeo.rotateZ(-Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const foot = makeMesh(`ladle_stand_foot_${tag}`, pedFootGeo, matIron);
        foot.position.set(sgn * L.pedX, L.baseH + 0.018 * S, -0.04 * S);
        animGroup.add(foot);

        const col = markNamedPart(makeMesh(`ladle_stand_${tag}`, pedColGeo, matBody));
        col.position.set(sgn * L.pedX, L.baseH + pedColH * 0.5 + 0.01 * S, 0);
        animGroup.add(col);

        const cap = makeMesh(`ladle_bearing_cap_${tag}`, bearingCapGeo, matIron);
        cap.position.set(sgn * L.pedX, L.trunnionY, 0);
        animGroup.add(cap);

        makeStrutBetween(
            `ladle_stand_gusset_f_${tag}`,
            [sgn * L.pedX, L.baseH + 0.03 * S, 0.24 * S],
            [sgn * L.pedX, L.trunnionY - 0.18 * S, 0.08 * S],
            [0.038 * S, 0.032 * S],
            matIron,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `ladle_stand_gusset_b_${tag}`,
            [sgn * L.pedX, L.baseH + 0.03 * S, -0.34 * S],
            [sgn * L.pedX, L.trunnionY - 0.16 * S, -0.08 * S],
            [0.042 * S, 0.034 * S],
            matIron,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
    }
    pedFootGeo.dispose();
    pedColGeo.dispose();
    bearingCapGeo.dispose();

    const rearBeam = markNamedPart(makeMesh(
        'ladle_rear_crossbeam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedX * 2 + 0.08 * S, 0.24 * S, 0.20 * S, 0.024 * S, 2, sm)),
        matIron
    ));
    rearBeam.position.set(0, L.rearBeamY, L.rearBeamZ);
    animGroup.add(rearBeam);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `ladle_rear_tie_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * L.pedX, L.rearBeamY, L.rearBeamZ + 0.04 * S],
            [sgn * L.pedX, L.rearBeamY, -0.10 * S],
            [0.055 * S, 0.055 * S],
            matBody,
            { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const ribGeo = makeRoundedBox(0.05 * S, 0.19 * S, 0.06 * S, 0.008 * S, 1, 2.5);
    for (let i = -1; i <= 1; i++) {
        const rib = makeMesh(`ladle_rear_rib_${i + 2}`, ribGeo, matBody);
        rib.position.set(i * 0.32 * S, L.rearBeamY, L.rearBeamZ - 0.10 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.075 * S, 0], [0.135 * S, 0], [0.135 * S, 0.035 * S],
        [0.105 * S, 0.035 * S], [0.105 * S, 0.14 * S], [0.075 * S, 0.14 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`ladle_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.pedX + 0.04 * S), L.rearBeamY, L.rearBeamZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 3. Asymmetric Worm-Gear Tilt Drive, Spinning Gear, Gauge & Status Beacon ----
    const gearBox = markNamedPart(makeMesh(
        'ladle_gearbox_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.gearBoxW, L.gearBoxH, L.gearBoxD, 0.028 * S, 2, sm)),
        matIron
    ));
    gearBox.position.set(L.gearBoxX, L.trunnionY, 0);
    animGroup.add(gearBox);

    const gearCollar = makeMesh(
        'ladle_gearbox_collar',
        makeLatheProfile([[0, -0.05 * S], [0.12 * S, -0.05 * S], [0.10 * S, 0.05 * S], [0, 0.05 * S]], 14),
        matBody
    );
    gearCollar.rotation.x = Math.PI * 0.5;
    gearCollar.position.set(L.gearBoxX, L.trunnionY, L.gearBoxD * 0.5 + 0.015 * S);
    animGroup.add(gearCollar);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.gearBoxX, L.trunnionY, L.gearBoxD * 0.5 + 0.08 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.teethCount, L.rGear, L.rGear * 0.78, 0.46),
        0.075 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('ladle_primary_gear', cogGeo, matBrass)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([[0, -0.055 * S], [0.068 * S, -0.055 * S], [0.068 * S, 0.055 * S], [0, 0.055 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('ladle_gear_hub', gearHubGeo, matIron));
    gearHubGeo.dispose();

    if (L.hasValveWheel) {
        const wheelShaft = makeMesh(
            'ladle_valve_shaft',
            makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.14 * S], [0, 0.14 * S]], 10),
            matSteel
        );
        wheelShaft.rotation.z = -Math.PI * 0.5;
        wheelShaft.position.set(L.gearBoxX + L.gearBoxW * 0.42, L.trunnionY, 0);
        animGroup.add(wheelShaft);

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [L.gearBoxX + L.gearBoxW * 0.5 + 0.10 * S, L.trunnionY, 0], {
            role: 'valve_wheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.022 * S, 8, 18);
        rimGeo.rotateY(Math.PI * 0.5);
        valvePivot.add(makeMesh('ladle_valve_rim', rimGeo, matSteel));
        rimGeo.dispose();

        const vHubGeo = makeLatheProfile([[0, -0.035 * S], [0.048 * S, -0.035 * S], [0.048 * S, 0.035 * S], [0, 0.035 * S]], 10);
        vHubGeo.rotateZ(-Math.PI * 0.5);
        valvePivot.add(makeMesh('ladle_valve_hub', vHubGeo, matIron));
        vHubGeo.dispose();

        const spokeGeo = makeRoundedBox(0.022 * S, L.rWheel * 1.92, 0.024 * S, 0.006 * S, 1, 2.5);
        const sp1 = makeMesh('ladle_valve_spoke_1', spokeGeo, matIron);
        const sp2 = makeMesh('ladle_valve_spoke_2', spokeGeo, matIron);
        sp2.rotation.x = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();

        const crankGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.022 * S, 0.095 * S], [0, 0.095 * S]], 8);
        crankGeo.rotateZ(-Math.PI * 0.5);
        const crank = makeMesh('ladle_valve_handle', crankGeo, matBrass);
        crank.position.set(0.01 * S, L.rWheel * 0.96, 0);
        valvePivot.add(crank);
        crankGeo.dispose();
    }

    // Pressure gauge pod on opposite (-X) pedestal front face
    const gaugeBodyGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rGauge, -0.04 * S], [L.rGauge, 0.035 * S],
        [L.rGauge * 0.88, 0.045 * S], [0, 0.045 * S]
    ], 18);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugePod = markNamedPart(makeMesh('ladle_gauge_bezel', gaugeBodyGeo, matSteel));
    gaugePod.position.set(-L.pedX, L.trunnionY - 0.24 * S, L.pedD * 0.5 + 0.01 * S);
    animGroup.add(gaugePod);
    gaugeBodyGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_ladle_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5232';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.22); ctx2d.stroke();
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('1540C', w * 0.5, h * 0.76, w * 0.56);
        ctx2d.strokeStyle = moltenHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: moltenHex, dayEmissiveIntensity: 0.25,
        nightEmissive: moltenHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('ladle_pressure_gauge', gaugePod, matGaugeDecal, [L.rGauge * 1.54, L.rGauge * 1.54], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Thermal warning beacon on top of gearbox
    const beaconBase = makeMesh(
        'ladle_beacon_base',
        makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0.052 * S, 0.055 * S], [0, 0.055 * S]], 12),
        matIron
    );
    beaconBase.position.set(L.gearBoxX, L.trunnionY + L.gearBoxH * 0.5 - 0.01 * S, -0.06 * S);
    const beaconDome = makeMesh('ladle_status_beacon', new THREE.SphereGeometry(0.055 * S, 12, 8), matBeacon, false);
    beaconDome.position.set(L.gearBoxX, L.trunnionY + L.gearBoxH * 0.5 + 0.06 * S, -0.06 * S);
    animGroup.add(beaconBase, beaconDome);

    // ---- 4. Tilting Molten Ladle Crucible (rotor_pivot on X trunnion axis) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.trunnionY, 0], {
        role: 'ladle_tilt', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 62] }
    }));
    const ladleHost = makeOffsetGroup(rotorPivot, 'ladle_tilt_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const shellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.46 * S],
        [L.rLadleBot * 0.90, -0.46 * S],
        [L.rLadleBot, -0.43 * S],
        [L.rLadleMid, 0.0],
        [L.rLadleTop, 0.40 * S],
        [L.rLadleTop + 0.032 * S, 0.42 * S],
        [L.rLadleTop + 0.032 * S, 0.46 * S],
        [L.rLadleTop - 0.045 * S, 0.46 * S],
        [L.rLadleTop - 0.055 * S, 0.42 * S],
        [L.rLadleMid - 0.045 * S, 0.24 * S],
        [0, 0.24 * S]
    ], 24));
    const ladleShell = markNamedPart(makeMesh('ladle_crucible_shell', shellGeo, matBody));
    ladleHost.add(ladleShell);

    const liningGeo = makeLatheProfile([
        [0, 0.245 * S],
        [L.rLadleMid - 0.052 * S, 0.245 * S],
        [L.rLadleTop - 0.058 * S, 0.435 * S],
        [L.rLadleTop - 0.095 * S, 0.435 * S],
        [L.rLadleMid - 0.092 * S, 0.26 * S],
        [0, 0.26 * S]
    ], 22);
    ladleHost.add(makeMesh('ladle_refractory_lining', liningGeo, matBrick));

    // Belly reinforcing hoop bands
    for (const [idx, bandY] of [-0.14 * S, 0.14 * S].entries()) {
        const bandR = L.rLadleMid + (bandY > 0 ? 0.022 * S : 0.008 * S);
        const bandGeo = new THREE.TorusGeometry(bandR, 0.024 * S, 8, 24);
        bandGeo.rotateX(Math.PI * 0.5);
        const band = makeMesh(`ladle_belly_band_${idx + 1}`, bandGeo, matIron);
        band.position.y = bandY;
        ladleHost.add(band);
        bandGeo.dispose();
    }

    // 4 Vertical forged stiffener ribs around ladle shell
    const vRibGeo = makeRoundedBox(0.052 * S, 0.66 * S, 0.055 * S, 0.01 * S, 1, 2.5);
    for (const [idx, ang] of [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.25, -Math.PI * 0.75].entries()) {
        const rMid = L.rLadleMid + 0.005 * S;
        const rib = makeMesh(`ladle_stiffener_rib_${idx + 1}`, vRibGeo, matIron);
        rib.position.set(Math.sin(ang) * rMid, -0.02 * S, Math.cos(ang) * rMid);
        rib.rotation.y = ang;
        rib.rotation.x = -0.10;
        ladleHost.add(rib);
    }
    vRibGeo.dispose();

    // Twin forged trunnion shafts penetrating cleanly into pedestals
    const trunGeo = makeLatheProfile([
        [0, 0], [L.rTrunnion * 1.45, 0], [L.rTrunnion * 1.45, 0.06 * S],
        [L.rTrunnion, 0.075 * S], [L.rTrunnion, 0.28 * S], [0, 0.28 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const trun = makeMesh(`ladle_trunnion_${sgn > 0 ? 'l' : 'r'}`, trunGeo, matSteel);
        trun.rotation.z = -sgn * Math.PI * 0.5;
        trun.position.set(sgn * (L.rLadleMid - 0.03 * S), 0, 0);
        ladleHost.add(trun);
    }
    trunGeo.dispose();

    // Sculpted V-shaped pouring spout on +Z rim
    const spoutPts = [
        [-0.14 * S, 0.0],
        [-0.08 * S, -0.11 * S],
        [0.08 * S, -0.11 * S],
        [0.14 * S, 0.0],
        [0.095 * S, 0.0],
        [0.055 * S, -0.065 * S],
        [-0.055 * S, -0.065 * S],
        [-0.095 * S, 0.0]
    ];
    const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutPts, 0.26 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    const spout = markNamedPart(makeMesh('ladle_pour_spout', spoutGeo, matIron));
    spout.position.set(0, 0.43 * S, L.rLadleTop + 0.08 * S);
    spout.rotation.x = 0.14;
    ladleHost.add(spout);
    spoutGeo.dispose();

    const spoutGlow = makeMesh('ladle_spout_molten_lip', makeRoundedBox(0.095 * S, 0.022 * S, 0.22 * S, 0.008 * S, 1, 2.5), matMolten, false);
    spoutGlow.position.set(0, 0.375 * S, L.rLadleTop + 0.06 * S);
    spoutGlow.rotation.x = 0.14;
    ladleHost.add(spoutGlow);

    // Rear counterweight block (-Z back_34 focal detail)
    const cwBlock = markNamedPart(makeMesh(
        'ladle_rear_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.12 * S, 0.022 * S, 2, sm)),
        matIron
    ));
    cwBlock.position.set(0, -0.12 * S, -(L.rLadleMid + 0.02 * S));
    ladleHost.add(cwBlock);

    // Molten metal pool + floating dark slag crust islands (top_down hero detail)
    const poolGeo = makeLatheProfile([
        [0, 0.365 * S],
        [0.18 * S, 0.36 * S],
        [L.rLadleTop - 0.095 * S, 0.345 * S],
        [L.rLadleTop - 0.095 * S, 0.31 * S],
        [0, 0.31 * S]
    ], 20);
    const moltenPool = markNamedPart(makeMesh('ladle_molten_pool', poolGeo, matMolten, false));
    ladleHost.add(moltenPool);

    const slagOffsets = [
        [-0.14 * S, 0.355 * S, -0.08 * S, 0.075 * S],
        [0.12 * S, 0.352 * S, 0.09 * S, 0.062 * S],
        [-0.03 * S, 0.358 * S, -0.17 * S, 0.052 * S]
    ];
    for (let i = 0; i < slagOffsets.length; i++) {
        const [sx, sy, sz, sr] = slagOffsets[i];
        const slagGeo = makeFaceted(makeSmoothBlob(sr, { wSeg: 7, hSeg: 5, amp: 0.22, freq: 2.6, scaleX: 1.3, scaleY: 0.36, scaleZ: 1.0, seed: 41 + i * 17 }));
        const slag = makeMesh(`ladle_slag_crust_${i + 1}`, slagGeo, matSlag);
        slag.position.set(sx, sy, sz);
        slag.rotation.y = (rand() - 0.5) * Math.PI;
        ladleHost.add(slag);
    }

    // ---- 5. Optional Overhead Forged Crane Bail / Lifting Yoke ----
    if (L.hasCraneBail) {
        const bailX = L.pedX + 0.11 * S;
        const bailPts = [
            [-bailX, L.trunnionY, 0],
            [-bailX, L.trunnionY + 0.44 * S, 0],
            [-bailX * 0.72, L.bailApexY - 0.16 * S, 0],
            [0, L.bailApexY, 0],
            [bailX * 0.72, L.bailApexY - 0.16 * S, 0],
            [bailX, L.trunnionY + 0.44 * S, 0],
            [bailX, L.trunnionY, 0]
        ];
        const bailGeo = bakeConvexEdgeHighlight(makeTaperedTube(bailPts, 0.044 * S, 24, 10, { profile: 'rect', aspect: 1.35, normalHint: [0, 0, 1] }));
        animGroup.add(markNamedPart(makeMesh('ladle_crane_bail_arch', bailGeo, matSteel)));

        const clevisGeo = makeRoundedBox(0.11 * S, 0.14 * S, 0.14 * S, 0.018 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const clevis = makeMesh(`ladle_bail_clevis_${sgn > 0 ? 'l' : 'r'}`, clevisGeo, matIron);
            clevis.position.set(sgn * (L.pedX + 0.08 * S), L.trunnionY, 0);
            animGroup.add(clevis);
        }
        clevisGeo.dispose();

        const shackleGeo = new THREE.TorusGeometry(0.11 * S, 0.03 * S, 8, 16);
        const shackle = markNamedPart(makeMesh('ladle_bail_shackle', shackleGeo, matBrass));
        shackle.position.set(0, L.bailApexY + 0.09 * S, 0);
        animGroup.add(shackle);
        shackleGeo.dispose();

        const collarBlock = makeMesh('ladle_bail_crown_block', makeRoundedBox(0.20 * S, 0.10 * S, 0.12 * S, 0.018 * S, 1, 2.5), matIron);
        collarBlock.position.set(0, L.bailApexY, 0);
        animGroup.add(collarBlock);
    }

    // ---- 6. Front Hazard Stencil & Rear Foundry Plate Decals ----
    const matHazardDecal = makeCanvasDecal('mat_ladle_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2026';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let x = -h; x < w + h; x += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 22, 0);
            ctx2d.lineTo(x - 10, h); ctx2d.lineTo(x - 32, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#181B20';
        ctx2d.fillRect(w * 0.16, h * 0.18, w * 0.68, h * 0.64);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAUTION · MOLTEN METAL', w * 0.5, h * 0.52, w * 0.62);
    }, { width: 512, height: 128, roughness: 0.78 });
    mountSurfaceDecal('ladle_hazard_plate', baseSlab, matHazardDecal, [0.92 * S, 0.13 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const matRearPlate = makeCanvasDecal('mat_ladle_rear_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#E8EDF2';
        ctx2d.font = 'bold 44px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FOUNDRY-04 · 12T', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 128, roughness: 0.65 });
    mountSurfaceDecal('ladle_rear_id_plate', rearBeam, matRearPlate, [0.58 * S, 0.14 * S], {
        face: '-z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 7. Standard Sockets & Colliders ----
    addSocket('port_a', animGroup, [-(L.pedX + 0.18 * S), L.rearBeamY, L.rearBeamZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.pedX + 0.18 * S, L.rearBeamY, L.rearBeamZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_pour', ladleHost, [0, 0.39 * S, L.rLadleTop + 0.21 * S], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_muzzle'] });

    addAutoCollider(baseSlab, { name: 'col_ladle_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(ladleHost, { name: 'col_ladle_crucible', type: 'box', parentNode: ladleHost, layer: 'mechanism' });
    addAutoCollider(gearBox, { name: 'col_ladle_gearbox', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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