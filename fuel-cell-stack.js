// Asset: fuel_cell_stack | Pack: green_energy | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Proton-exchange membrane hydrogen fuel cell stack with cathode blower, busbars & optional humidifier.

export const meta = {
    id: 'fuel_cell_stack',
    name: 'Hydrogen Fuel Cell Stack',
    pack: 'green_energy',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['fuel_cell', 'hydrogen', 'green_energy', 'generator', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clean_hydrogen', options: ['clean_hydrogen', 'industrial_amber', 'cobalt_lab'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cellCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasHumidifier: { type: 'boolean', group: 'structure', default: true },
        hasGuardCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clean Hydrogen 8-Cell',
            values: { colorway: 'clean_hydrogen', accentColor: '', cellCount: 8, hasHumidifier: true, hasGuardCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 6-Cell Core',
            values: { colorway: 'cobalt_lab', accentColor: '', cellCount: 6, hasHumidifier: false, hasGuardCage: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 12-Cell Industrial',
            values: { colorway: 'industrial_amber', accentColor: '', cellCount: 12, hasHumidifier: true, hasGuardCage: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active 10-Cell',
            values: { colorway: 'clean_hydrogen', accentColor: '#00E5FF', cellCount: 10, hasHumidifier: true, hasGuardCage: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Caged Open-Back Stack',
            values: { colorway: 'industrial_amber', accentColor: '#3FB950', cellCount: 8, hasHumidifier: false, hasGuardCage: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['hydrogen_storage_tank', 'electrolyzer_unit', 'solar_inverter_cabinet', 'cooling_manifold_pump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clean_hydrogen', 'industrial_amber', 'cobalt_lab'], 'clean_hydrogen');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cellCount = clampInt(options.cellCount, 6, 12, 8);
    const hasHumidifier = options.hasHumidifier !== undefined ? Boolean(options.hasHumidifier) : true;
    const hasGuardCage = options.hasGuardCage !== undefined ? Boolean(options.hasGuardCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cellCount, hasHumidifier, hasGuardCage, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clean_hydrogen: {
            housing: '#DCE6EE', frame: '#2E6F5E', graphite: '#323944',
            steel: '#B8C4D0', copper: '#D49A48', cage: '#3B8C5A',
            base: '#252B33', glow: '#00E5FF'
        },
        industrial_amber: {
            housing: '#4A5260', frame: '#C98A2E', graphite: '#2A2F38',
            steel: '#B2BECB', copper: '#D4A24C', cage: '#E09A2B',
            base: '#22262E', glow: '#FF9E2C'
        },
        cobalt_lab: {
            housing: '#D8E1EC', frame: '#2F6FD6', graphite: '#2E3542',
            steel: '#BCC8D6', copper: '#C98F49', cage: '#2F6FD6',
            base: '#232833', glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clean_hydrogen;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cellPitch = 0.088 * S;
    const stackCoreW = cellCount * cellPitch;
    const endPlateThick = 0.095 * S;
    const totalStackW = stackCoreW + endPlateThick * 2;
    const baseW = Math.max(1.24 * S, totalStackW + 0.34 * S);
    const baseH = 0.16 * S;
    const baseD = 1.02 * S;
    const stackH = 0.66 * S;
    const stackD = 0.60 * S;
    const stackZ = -0.02 * S;
    const stackBotY = baseH + 0.08 * S;
    const stackCenterY = stackBotY + stackH * 0.5;
    const stackTopY = stackBotY + stackH;
    const stackFrontZ = stackZ + stackD * 0.5;
    const stackRearZ = stackZ - stackD * 0.5;
    const stackHalfW = totalStackW * 0.5;

    const L = strictLayout({
        S,
        cellCount,
        cellPitch,
        stackCoreW,
        endPlateThick,
        totalStackW,
        stackHalfW,
        baseW,
        baseH,
        baseD,
        stackH,
        stackD,
        stackZ,
        stackBotY,
        stackCenterY,
        stackTopY,
        stackFrontZ,
        stackRearZ,
        blowerX: Math.min(stackHalfW - 0.18 * S, 0.24 * S),
        blowerY: stackCenterY - 0.02 * S,
        blowerShroudZ: stackFrontZ + 0.055 * S,
        blowerRotorZ: stackFrontZ + 0.095 * S,
        ctrlPodX: -Math.min(stackHalfW - 0.18 * S, 0.24 * S),
        ctrlPodY: stackCenterY + 0.01 * S,
        ctrlPodZ: stackFrontZ + 0.055 * S,
        portLeftX: -(stackHalfW + 0.17 * S),
        portRightX: stackHalfW + 0.17 * S,
        portY: stackCenterY - 0.06 * S,
        rTieRod: 0.018 * S,
        rBlower: 0.115 * S,
        rGauge: 0.088 * S,
        rFlange: 0.135 * S,
        rTank: 0.125 * S,
        rCage: 0.022 * S
    });

    const matHousing = makeMat('mat_fc_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.40, metalness: 0.24, hdrMetalness: 0.52,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_fc_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.48
    });
    const matGraphite = makeMat('mat_fc_graphite', 'secondary_trim', {
        color: pal.graphite, roughness: 0.64, metalness: 0.12, microKind: 'carbon_weave'
    });
    const matSteel = makeMat('mat_fc_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCopper = makeMat('mat_fc_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_fc_rotor', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_z'
    });
    const matCage = makeMat('mat_fc_cage', 'metal_hardware', {
        color: pal.cage, roughness: 0.36, metalness: 0.38, hdrMetalness: 0.72
    });
    const matBase = makeMat('mat_fc_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_fc_glass', 'glass_clear', {
        color: '#9EE2FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_fc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clean_hydrogen;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fc_housing) matByName.mat_fc_housing.color.set(p.housing);
        if (matByName.mat_fc_frame) matByName.mat_fc_frame.color.set(p.frame);
        if (matByName.mat_fc_graphite) matByName.mat_fc_graphite.color.set(p.graphite);
        if (matByName.mat_fc_cage) matByName.mat_fc_cage.color.set(p.cage);
        if (matByName.mat_fc_glow) {
            matByName.mat_fc_glow.color.set(g);
            setDayEmissive(matByName.mat_fc_glow, g, 0.30);
            setNightEmissive(matByName.mat_fc_glow, g, 1.55);
        }
    });

    // 1. Skid Plinth, Vibration Rails & Anchor Bolts
    const baseSlab = markNamedPart(makeMesh('fc_skid_base', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.4), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const railGeo = makeRoundedBox(L.totalStackW + 0.06 * S, 0.095 * S, 0.10 * S, 0.016 * S, 2, 2.5);
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`fc_skid_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matGraphite);
        rail.position.set(0, L.baseH + 0.04 * S, L.stackZ + sz * (L.stackD * 0.34));
        animGroup.add(rail);
    }
    railGeo.dispose();

    const boltGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.056 * S, 0.01 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`fc_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.014 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Compression End-Plates, Bipolar Cell Stack & Compression Tie-Rods
    const endPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.endPlateThick, L.stackH + 0.05 * S, L.stackD + 0.05 * S, 0.026 * S, 2, 2.45));
    for (const sx of [-1, 1]) {
        const ep = markNamedPart(makeMesh(`fc_endplate_${sx > 0 ? 'r' : 'l'}`, endPlateGeo, matHousing));
        ep.position.set(sx * (L.stackCoreW * 0.5 + L.endPlateThick * 0.5 - 0.006 * S), L.stackCenterY, L.stackZ);
        animGroup.add(ep);
    }
    endPlateGeo.dispose();

    const cellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cellPitch * 0.58, L.stackH, L.stackD, 0.016 * S, 1, 2.4));
    const spacerGeo = makeRoundedBox(L.cellPitch * 0.46, L.stackH - 0.032 * S, L.stackD - 0.032 * S, 0.012 * S, 1, 2.5);
    const startX = -L.stackCoreW * 0.5 + L.cellPitch * 0.5;
    for (let i = 0; i < L.cellCount; i++) {
        const cx = startX + i * L.cellPitch;
        const cell = makeMesh(`fc_cell_plate_${i + 1}`, cellGeo, i % 2 === 0 ? matGraphite : matFrame);
        cell.position.set(cx, L.stackCenterY, L.stackZ);
        animGroup.add(cell);
        if (i < L.cellCount - 1) {
            const sp = makeMesh(`fc_cell_spacer_${i + 1}`, spacerGeo, matSteel);
            sp.position.set(cx + L.cellPitch * 0.5, L.stackCenterY, L.stackZ);
            animGroup.add(sp);
        }
    }
    cellGeo.dispose();
    spacerGeo.dispose();

    const rodLen = L.totalStackW + 0.14 * S;
    const tieNutGeo = makeLatheProfile([[0, -0.024 * S], [0.036 * S, -0.024 * S], [0.036 * S, 0.024 * S], [0, 0.024 * S]], 6);
    tieNutGeo.rotateZ(Math.PI * 0.5);
    for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const ry = L.stackCenterY + sy * (L.stackH * 0.42);
            const rz = L.stackZ + sz * (L.stackD * 0.42);
            const tag = `${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'r'}`;
            makeStrutBetween(
                `fc_tie_rod_${tag}`,
                [-rodLen * 0.5, ry, rz],
                [rodLen * 0.5, ry, rz],
                L.rTieRod,
                matSteel,
                { radialSeg: 8, parent: animGroup }
            );
            for (const sx of [-1, 1]) {
                const nut = makeMesh(`fc_tie_nut_${tag}_${sx > 0 ? 'r' : 'l'}`, tieNutGeo, matCopper);
                nut.position.set(sx * (L.stackHalfW + 0.022 * S), ry, rz);
                animGroup.add(nut);
            }
        }
    }
    tieNutGeo.dispose();

    // 3. Top Copper Busbars, High-Voltage Junction Box & Localized Status Beacon
    const busGeo = makeRoundedBox(L.stackCoreW + 0.06 * S, 0.032 * S, 0.056 * S, 0.008 * S, 1, 2.6);
    for (const sz of [-1, 1]) {
        const bus = makeMesh(`fc_busbar_${sz > 0 ? 'pos' : 'neg'}`, busGeo, matCopper);
        bus.position.set(0, L.stackTopY + 0.034 * S, L.stackZ + sz * 0.14 * S);
        animGroup.add(bus);
    }
    busGeo.dispose();

    const hvBox = markNamedPart(makeMesh('fc_hv_junction', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.13 * S, 0.24 * S, 0.02 * S, 2, 2.45)), matHousing));
    hvBox.position.set(-0.08 * S, L.stackTopY + 0.085 * S, L.stackZ);
    animGroup.add(hvBox);

    const hvStrip = makeMesh('fc_hv_led_strip', makeRoundedBox(0.20 * S, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.5), matGlow, false);
    hvStrip.position.set(-0.08 * S, L.stackTopY + 0.105 * S, L.stackZ + 0.122 * S);
    animGroup.add(hvStrip);

    const beaconX = L.stackHalfW - 0.16 * S;
    const beaconBase = makeMesh('fc_beacon_base', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.04 * S], [0.050 * S, 0.065 * S], [0, 0.065 * S]], 12), matGraphite);
    beaconBase.position.set(beaconX, L.stackTopY + 0.016 * S, L.stackZ + 0.06 * S);
    const beacon = makeMesh('fc_status_beacon', new THREE.SphereGeometry(0.054 * S, 12, 8), matGlow, false);
    beacon.position.set(beaconX, L.stackTopY + 0.105 * S, L.stackZ + 0.06 * S);
    animGroup.add(beaconBase, beacon);

    // 4. Front-Left Telemetry Control Pod, Screen & Circular Pressure Gauge
    const ctrlPod = markNamedPart(makeMesh('fc_ctrl_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.44 * S, 0.14 * S, 0.022 * S, 2, 2.45)), matHousing));
    ctrlPod.position.set(L.ctrlPodX, L.ctrlPodY, L.ctrlPodZ);
    animGroup.add(ctrlPod);

    const matScreen = makeCanvasDecal('mat_fc_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('H2 PEM 98%', 22, 46, w - 44);
        ctx2d.fillStyle = '#DCE6EE';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('48.2V  12.4kW', 22, 82, w - 44);
        for (let b = 0; b < 6; b++) {
            ctx2d.fillStyle = b < 5 ? '#3FB950' : glowHex;
            ctx2d.fillRect(22 + b * 34, 96, 24, 14);
        }
    }, {
        width: 256, height: 128, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('fc_telemetry_screen', ctrlPod, matScreen, [0.24 * S, 0.12 * S], {
        face: '+z', offsetUV: [0, 0.11 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const gaugeDialGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.032 * S], [L.rGauge * 0.88, 0.036 * S], [0, 0.036 * S]], 16);
    gaugeDialGeo.rotateX(Math.PI * 0.5);
    const gaugeDial = makeMesh('fc_pressure_gauge_body', gaugeDialGeo, matCopper);
    gaugeDial.position.set(L.ctrlPodX, L.ctrlPodY - 0.095 * S, L.ctrlPodZ + 0.062 * S);
    animGroup.add(gaugeDial);
    gaugeDialGeo.dispose();

    const matGauge = makeCanvasDecal('mat_fc_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE6EE';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.75, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.85, Math.PI * 1.75); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE6EE';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.80, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('fc_pressure_gauge_face', gaugeDial, matGauge, [L.rGauge * 1.62, L.rGauge * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Front-Right Recessed Cathode Blower Shroud & Rotary Impeller (rotor_pivot)
    const shroudGeo = makeRecessedPanel(0.36 * S, 0.36 * S, 0.14 * S, 0.042 * S, 0.055 * S, 0.014 * S, { upAxis: '+z' });
    const blowerShroud = markNamedPart(makeMesh('fc_blower_shroud', shroudGeo, matFrame));
    blowerShroud.position.set(L.blowerX, L.blowerY, L.blowerShroudZ);
    animGroup.add(blowerShroud);
    shroudGeo.dispose();

    const shroudRingGeo = new THREE.TorusGeometry(L.rBlower + 0.018 * S, 0.016 * S, 8, 20);
    const shroudRing = makeMesh('fc_blower_ring', shroudRingGeo, matSteel);
    shroudRing.position.set(L.blowerX, L.blowerY, L.blowerShroudZ + 0.068 * S);
    animGroup.add(shroudRing);
    shroudRingGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.blowerX, L.blowerY, L.blowerRotorZ], {
        role: 'cathode_blower', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hubGeo = makeLatheProfile([[0, -0.026 * S], [0.036 * S, -0.026 * S], [0.038 * S, 0.014 * S], [0.020 * S, 0.028 * S], [0, 0.028 * S]], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('fc_blower_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.036 * S, L.rBlower * 0.78, 0.014 * S, 0.005 * S, 1, 2.5);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const blade = makeMesh(`fc_blower_blade_${b + 1}`, bladeGeo, matRotor);
        const midR = L.rBlower * 0.54;
        blade.position.set(Math.cos(ang) * midR, Math.sin(ang) * midR, 0);
        blade.rotation.z = ang - Math.PI * 0.5;
        blade.rotation.x = 0.34;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // 6. Side Flanged Pipe Ports & Rear Collector Manifolds
    const flangeGeo = makeLatheProfile([
        [0, 0], [L.rFlange, 0], [L.rFlange, 0.036 * S],
        [L.rFlange * 0.74, 0.036 * S], [L.rFlange * 0.74, 0.16 * S],
        [L.rFlange * 0.55, 0.16 * S], [0, 0.16 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const port = markNamedPart(makeMesh(`fc_pipe_flange_${sx > 0 ? 'r' : 'l'}`, flangeGeo, matSteel));
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * (L.stackHalfW - 0.01 * S), L.portY, L.stackZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const manifoldGeo = makeTaperedTube(
        [[-L.stackHalfW + 0.06 * S, 0, 0], [0, 0, -0.02 * S], [L.stackHalfW - 0.06 * S, 0, 0]],
        0.036 * S, 10, 10
    );
    for (const sy of [-1, 1]) {
        const mf = makeMesh(`fc_rear_manifold_${sy > 0 ? 'top' : 'bot'}`, manifoldGeo, matSteel);
        mf.position.set(0, L.stackCenterY + sy * 0.18 * S, L.stackRearZ - 0.045 * S);
        animGroup.add(mf);
    }
    manifoldGeo.dispose();

    // 7. Optional Structure: Asymmetric Rear-Left Humidifier / Condenser Tank
    if (hasHumidifier) {
        const tankX = -L.stackHalfW + 0.14 * S;
        const tankZ = L.stackRearZ - 0.15 * S;
        const tankH = 0.52 * S;
        const tankGeo = makeLatheProfile([
            [0, 0], [L.rTank * 0.85, 0], [L.rTank, 0.04 * S],
            [L.rTank, tankH - 0.05 * S], [L.rTank * 0.78, tankH],
            [L.rTank * 0.42, tankH + 0.04 * S], [0, tankH + 0.04 * S]
        ], 14);
        const tank = markNamedPart(makeMesh('fc_humidifier_tank', tankGeo, matHousing));
        tank.position.set(tankX, L.baseH + 0.04 * S, tankZ);
        animGroup.add(tank);
        tankGeo.dispose();

        const sightGlass = makeMesh('fc_humidifier_sight', makeRoundedBox(0.052 * S, 0.24 * S, 0.03 * S, 0.01 * S, 1, 2.5), matGlass, false);
        sightGlass.position.set(tankX, L.baseH + 0.30 * S, tankZ - L.rTank + 0.004 * S);
        animGroup.add(sightGlass);

        const clampGeo = new THREE.TorusGeometry(L.rTank + 0.008 * S, 0.014 * S, 6, 14);
        clampGeo.rotateX(Math.PI * 0.5);
        for (const cy of [0.18 * S, 0.42 * S]) {
            const band = makeMesh(`fc_humidifier_band_${cy > 0.3 * S ? 't' : 'b'}`, clampGeo, matFrame);
            band.position.set(tankX, L.baseH + cy, tankZ);
            animGroup.add(band);
        }
        clampGeo.dispose();

        const hoseGeo = makeTaperedTube([
            [tankX, L.baseH + tankH + 0.03 * S, tankZ],
            [tankX, L.stackCenterY + 0.22 * S, tankZ + 0.04 * S],
            [tankX + 0.14 * S, L.stackCenterY + 0.18 * S, L.stackRearZ - 0.045 * S]
        ], 0.024 * S, 12, 8);
        animGroup.add(makeMesh('fc_humidifier_hose', hoseGeo, matCopper));
        hoseGeo.dispose();

        makeStrutBetween('fc_humidifier_bracket', [tankX, L.baseH + 0.26 * S, tankZ + L.rTank * 0.6], [tankX, L.baseH + 0.26 * S, L.stackRearZ + 0.02 * S], 0.022 * S, matGraphite, { radialSeg: 8, parent: animGroup });
    }

    // 8. Optional Structure: Protective Tubular Guard Cage
    if (hasGuardCage) {
        const cageX = L.baseW * 0.45;
        const cageTopY = L.stackTopY + 0.14 * S;
        const cageFrontZ = L.baseD * 0.38;
        const cageRearZ = -L.baseD * 0.38;
        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'r' : 'l';
            const px = sx * cageX;
            const archGeo = makeTaperedTube([
                [px, L.baseH - 0.01 * S, cageFrontZ],
                [px, cageTopY, cageFrontZ],
                [px, cageTopY, cageRearZ],
                [px, L.baseH - 0.01 * S, cageRearZ]
            ], L.rCage, 16, 8);
            animGroup.add(makeMesh(`fc_guard_arch_${side}`, archGeo, matCage));
            archGeo.dispose();
        }
        makeStrutBetween('fc_guard_crossbar_rear', [-cageX, cageTopY, cageRearZ], [cageX, cageTopY, cageRearZ], L.rCage * 0.92, matCage, { radialSeg: 8, parent: animGroup });
        makeStrutBetween('fc_guard_crossbar_front', [-cageX, cageTopY, cageFrontZ], [cageX, cageTopY, cageFrontZ], L.rCage * 0.92, matCage, { radialSeg: 8, parent: animGroup });
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.portLeftX, L.portY, L.stackZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portRightX, L.portY, L.stackZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_fuel_cell_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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