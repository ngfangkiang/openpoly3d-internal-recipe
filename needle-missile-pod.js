// Asset: needle_missile_pod | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Articulated orbital needle-missile launcher pod with slew turret, elevation hydraulics & blast doors.

export const meta = {
    id: 'needle_missile_pod',
    name: 'Needle Missile Pod',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_launcher', 'pipe_ports'],
    sceneTags: ['missile', 'pod', 'needle', 'turret', 'ordnance', 'scifi', 'space', 'launcher'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_slate', options: ['orbital_slate', 'vanguard_sand', 'interceptor_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        podLength: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.35, step: 0.05 },
        salvoTier: { type: 'select', group: 'structure', default: 'standard_9', options: ['light_6', 'standard_9', 'heavy_12'] },
        hasBlastDoors: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital 9-Cell Pod',
            values: { colorway: 'orbital_slate', accentColor: '', podLength: 1.05, salvoTier: 'standard_9', hasBlastDoors: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 6-Cell Pod',
            values: { colorway: 'vanguard_sand', accentColor: '', podLength: 0.85, salvoTier: 'light_6', hasBlastDoors: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 12-Cell Salvo',
            values: { colorway: 'interceptor_white', accentColor: '', podLength: 1.30, salvoTier: 'heavy_12', hasBlastDoors: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Lock-On',
            values: { colorway: 'orbital_slate', accentColor: '#00E5FF', podLength: 1.15, salvoTier: 'standard_9', hasBlastDoors: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Exposed Rapid-Reload',
            values: { colorway: 'vanguard_sand', accentColor: '#FF9E2C', podLength: 1.10, salvoTier: 'heavy_12', hasBlastDoors: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_sensor_relay', 'mecha_shoulder_railgun', 'space_ammo_resupply_crate', 'tactical_point_defense_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_slate', 'vanguard_sand', 'interceptor_white'], 'orbital_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const podLength = clamp(options.podLength, 0.85, 1.35, 1.05);
    const salvoTier = pick(options.salvoTier, ['light_6', 'standard_9', 'heavy_12'], 'standard_9');
    const hasBlastDoors = options.hasBlastDoors !== undefined ? Boolean(options.hasBlastDoors) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, podLength, salvoTier, hasBlastDoors, nightMode, scale: S });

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
        orbital_slate: { armor: '#465262', frame: '#2E3540', trim: '#D98A2B', base: '#23272F', steel: '#C2CDD8', glow: '#00E5FF' },
        vanguard_sand: { armor: '#B59E7A', frame: '#3B3A36', trim: '#C94A38', base: '#272624', steel: '#BCC4CC', glow: '#FF9E2C' },
        interceptor_white: { armor: '#DCE3EC', frame: '#36404E', trim: '#2F6FD6', base: '#222831', steel: '#CBD5E0', glow: '#38BDF8' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gridCols = salvoTier === 'heavy_12' ? 4 : 3;
    const gridRows = salvoTier === 'light_6' ? 2 : 3;
    const podW = (gridCols === 4 ? 0.86 : 0.72) * S;
    const podH = (gridRows === 3 ? 0.60 : 0.48) * S;
    const podD = 0.96 * podLength * S;
    const podCenterZ = 0.06 * S;
    const baseH = 0.18 * S;
    const slewH = 0.14 * S;

    const L = strictLayout({
        S,
        gridCols,
        gridRows,
        baseW: 1.24 * S,
        baseH,
        baseD: 1.18 * S,
        rSlew: 0.42 * S,
        slewY: baseH + slewH,
        turretDeckH: 0.12 * S,
        trunnionLocalY: 0.66 * S,
        podW,
        podHalfW: podW * 0.5,
        podH,
        podHalfH: podH * 0.5,
        podD,
        podCenterZ,
        podFrontZ: podCenterZ + podD * 0.5,
        podRearZ: podCenterZ - podD * 0.5,
        bayW: podW - 0.11 * S,
        bayH: podH - 0.10 * S,
        trunnionX: podW * 0.5 + 0.075 * S,
        rTrunnion: 0.085 * S,
        rNeedle: 0.036 * S,
        rGauge: 0.088 * S,
        rLens: 0.064 * S
    });

    const matArmor = makeMat('mat_pod_armor', 'primary_surface', {
        color: pal.armor,
        roughness: roleProfile.roughnessLadder.armorOrPaint || 0.44,
        metalness: 0.18,
        hdrMetalness: 0.32,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFrame = makeMat('mat_pod_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.40,
        metalness: 0.48,
        hdrMetalness: 0.80
    });
    const matSteel = makeMat('mat_pod_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matSlew = makeMat('mat_pod_slew', 'metal_hardware', {
        color: '#8E99A6',
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matBase = makeMat('mat_pod_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matTrim = makeMat('mat_pod_trim', 'cloth_accent', {
        color: pal.trim,
        roughness: 0.54,
        metalness: 0.10
    });
    const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.72,
        depthWrite: false
    });
    const matGlow = makeMat('mat_pod_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pod_armor) matByName.mat_pod_armor.color.set(p.armor);
        if (matByName.mat_pod_frame) matByName.mat_pod_frame.color.set(p.frame);
        if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
        if (matByName.mat_pod_base) matByName.mat_pod_base.color.set(p.base);
        if (matByName.mat_pod_steel) matByName.mat_pod_steel.color.set(p.steel);
        if (matByName.mat_pod_glow) {
            matByName.mat_pod_glow.color.set(g);
            setDayEmissive(matByName.mat_pod_glow, g, 0.35);
            setNightEmissive(matByName.mat_pod_glow, g, 1.65);
        }
    });

    // ---- 1. Static Ground Pedestal & Slew Ring (animGroup) ----
    const basePlinth = markNamedPart(makeMesh(
        'pod_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.036 * S, 2, 2.45)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const upperDeckPlate = makeMesh(
        'pod_base_armor_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.05 * S, L.baseD - 0.14 * S, 0.018 * S, 2, 2.5)),
        matFrame
    );
    upperDeckPlate.position.set(0, L.baseH + 0.018 * S, 0);
    animGroup.add(upperDeckPlate);

    const footPadGeo = makeRoundedBox(0.24 * S, 0.06 * S, 0.24 * S, 0.014 * S, 2, 2.4);
    const boltGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.03 * S], [0.016 * S, 0.042 * S], [0, 0.042 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`pod_anchor_pad_${tag}`, footPadGeo, matFrame);
            pad.position.set(sx * (L.baseW * 0.44), 0.03 * S, sz * (L.baseD * 0.44));
            const bolt = makeMesh(`pod_anchor_bolt_${tag}`, boltGeo, matSteel);
            bolt.position.set(sx * (L.baseW * 0.44), 0.055 * S, sz * (L.baseD * 0.44));
            animGroup.add(pad, bolt);
        }
    }
    footPadGeo.dispose();
    boltGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.085 * S, 0.13 * S], [0.115 * S, 0.13 * S],
        [0.115 * S, 0.16 * S], [0.058 * S, 0.16 * S], [0.058 * S, 0.08 * S], [0, 0.08 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const flange = markNamedPart(makeMesh(`pod_port_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        flange.rotation.z = -sx * Math.PI * 0.5;
        flange.position.set(sx * (L.baseW * 0.5 - 0.02 * S), L.baseH * 0.52, 0);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    const slewCollarGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.12, 0], [L.rSlew * 1.12, 0.045 * S],
        [L.rSlew * 0.96, 0.055 * S], [L.rSlew * 0.96, 0.115 * S],
        [L.rSlew * 1.05, 0.125 * S], [L.rSlew * 1.05, 0.165 * S], [0, 0.165 * S]
    ], 24);
    const slewCollar = markNamedPart(makeMesh('pod_slew_collar', slewCollarGeo, matSlew));
    slewCollar.position.set(0, L.baseH - 0.01 * S, 0);
    animGroup.add(slewCollar);
    slewCollarGeo.dispose();

    // ---- 2. Rotary Yaw Turret Carriage (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = makeLatheProfile([
        [0, -0.015 * S], [L.rSlew * 1.08, -0.015 * S], [L.rSlew * 1.08, L.turretDeckH * 0.72],
        [L.rSlew * 0.98, L.turretDeckH], [0, L.turretDeckH]
    ], 20);
    const turretDeck = markNamedPart(makeMesh('pod_turret_deck', deckGeo, matFrame));
    turretYawPivot.add(turretDeck);
    deckGeo.dispose();

    const cheekPts = [
        [-0.22 * S, 0.06 * S],
        [0.22 * S, 0.06 * S],
        [0.16 * S, L.trunnionLocalY + 0.11 * S],
        [-0.14 * S, L.trunnionLocalY + 0.11 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.095 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    for (const sx of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`pod_trunnion_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
        cheek.position.set(sx * L.trunnionX, 0, 0);
        turretYawPivot.add(cheek);

        const capGeo = makeLatheProfile([[0, 0], [L.rTrunnion * 1.08, 0], [L.rTrunnion * 1.08, 0.04 * S], [L.rTrunnion * 0.75, 0.055 * S], [0, 0.055 * S]], 14);
        const cap = makeMesh(`pod_trunnion_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matSlew);
        cap.rotation.z = -sx * Math.PI * 0.5;
        cap.position.set(sx * (L.trunnionX + 0.042 * S), L.trunnionLocalY, 0);
        turretYawPivot.add(cap);
        capGeo.dispose();
    }
    cheekGeo.dispose();

    const rearCapacitor = markNamedPart(makeMesh(
        'pod_rear_capacitor',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.15 * S, 0.28 * S, 0.022 * S, 2, 2.4)),
        matFrame
    ));
    rearCapacitor.position.set(0, 0.115 * S, -0.34 * S);
    turretYawPivot.add(rearCapacitor);

    const finGeo = makeRoundedBox(0.026 * S, 0.11 * S, 0.08 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`pod_cap_fin_${i + 1}`, finGeo, matSteel);
        fin.position.set((-0.18 + i * 0.12) * S, 0.115 * S, -0.49 * S);
        turretYawPivot.add(fin);
    }
    finGeo.dispose();

    const gaugeBezelGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.08, 0], [L.rGauge * 1.08, 0.036 * S], [L.rGauge * 0.94, 0.044 * S], [0, 0.044 * S]
    ], 16);
    const gaugeBezel = markNamedPart(makeMesh('pod_charge_gauge_bezel', gaugeBezelGeo, matSteel));
    gaugeBezel.rotation.x = -Math.PI * 0.5;
    gaugeBezel.position.set(-0.20 * S, 0.12 * S, -0.465 * S);
    turretYawPivot.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matChargeGauge = makeCanvasDecal('mat_pod_charge_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121720';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.75, Math.PI * 1.85);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6EEF8';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ARM', w * 0.5, h * 0.78, w * 0.56);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.30,
        nightUseAccent: true
    });
    const dialDiam = L.rGauge * 1.72;
    mountSurfaceDecal('pod_charge_gauge_dial', gaugeBezel, matChargeGauge, [dialDiam, dialDiam], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: turretYawPivot
    });

    // Asymmetric Right-Side Electro-Optical Targeting Mast (rotates with turret_yaw_pivot)
    const sensorX = -(L.trunnionX + 0.14 * S);
    const sensorY = L.trunnionLocalY + 0.20 * S;
    const sensorZ = 0.03 * S;
    makeStrutBetween('pod_sensor_bracket', [-(L.trunnionX + 0.01 * S), L.trunnionLocalY + 0.04 * S, 0.01 * S], [sensorX, sensorY - 0.04 * S, sensorZ], 0.032 * S, matFrame, { embed: 0.02 * S, parent: turretYawPivot });

    const sensorBody = markNamedPart(makeMesh(
        'pod_sensor_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.20 * S, 0.24 * S, 0.024 * S, 2, 2.4)),
        matArmor
    ));
    sensorBody.position.set(sensorX, sensorY, sensorZ);
    turretYawPivot.add(sensorBody);

    const opticRimGeo = makeLatheProfile([[0, 0], [L.rLens * 1.15, 0], [L.rLens * 1.15, 0.038 * S], [L.rLens * 0.88, 0.045 * S], [0, 0.045 * S]], 14);
    const opticRim = makeMesh('pod_sensor_rim', opticRimGeo, matFrame);
    opticRim.rotation.x = Math.PI * 0.5;
    opticRim.position.set(sensorX, sensorY, sensorZ + 0.11 * S);
    turretYawPivot.add(opticRim);
    opticRimGeo.dispose();

    const opticCore = makeMesh('pod_sensor_core', new THREE.SphereGeometry(L.rLens * 0.62, 12, 10), matGlow, false);
    opticCore.scale.set(1, 1, 0.45);
    opticCore.position.set(sensorX, sensorY, sensorZ + 0.135 * S);
    const opticGlass = makeMesh('pod_sensor_glass', new THREE.SphereGeometry(L.rLens * 0.86, 14, 10), matGlass, false);
    opticGlass.scale.set(1, 1, 0.52);
    opticGlass.position.set(sensorX, sensorY, sensorZ + 0.145 * S);
    turretYawPivot.add(opticCore, opticGlass);

    const beaconRing = makeMesh('pod_beacon_collar', makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.026 * S], [0.026 * S, 0.034 * S], [0, 0.034 * S]], 10), matFrame);
    beaconRing.position.set(sensorX, sensorY + 0.095 * S, sensorZ - 0.04 * S);
    const beaconBulb = makeMesh('pod_status_beacon', new THREE.SphereGeometry(0.028 * S, 10, 8), matGlow, false);
    beaconBulb.position.set(sensorX, sensorY + 0.135 * S, sensorZ - 0.04 * S);
    const antennaWhip = makeMesh('pod_comm_antenna', makeLatheProfile([[0, 0], [0.014 * S, 0], [0.008 * S, 0.24 * S], [0.005 * S, 0.34 * S], [0, 0.35 * S]], 8), matSteel);
    antennaWhip.position.set(sensorX - 0.04 * S, sensorY + 0.095 * S, sensorZ - 0.06 * S);
    turretYawPivot.add(beaconRing, beaconBulb, antennaWhip);

    // ---- 3. Elevating Needle Missile Pod (barrel_pitch_pivot) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 10] }
    }));

    const axleGeo = makeLatheProfile([[0, 0], [L.rTrunnion * 0.72, 0], [L.rTrunnion * 0.72, 0.14 * S], [0, 0.14 * S]], 12);
    for (const sx of [-1, 1]) {
        const axle = makeMesh(`pod_trunnion_axle_${sx > 0 ? 'l' : 'r'}`, axleGeo, matSlew);
        axle.rotation.z = -sx * Math.PI * 0.5;
        axle.position.set(sx * (L.podHalfW - 0.03 * S), 0, 0);
        barrelPitchPivot.add(axle);
    }
    axleGeo.dispose();

    // Chamfered Octagonal Armored Pod Casing
    const ch = 0.095 * S;
    const podProfile = [
        [-L.podHalfW + ch, -L.podHalfH],
        [L.podHalfW - ch, -L.podHalfH],
        [L.podHalfW, -L.podHalfH + ch],
        [L.podHalfW, L.podHalfH - ch],
        [L.podHalfW - ch, L.podHalfH],
        [-L.podHalfW + ch, L.podHalfH],
        [-L.podHalfW, L.podHalfH - ch],
        [-L.podHalfW, -L.podHalfH + ch]
    ];
    const podCasingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(podProfile, L.podD, 0.018 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 }));
    const podCasing = markNamedPart(makeMesh('pod_casing_main', podCasingGeo, matArmor));
    podCasing.position.set(0, 0, L.podCenterZ);
    barrelPitchPivot.add(podCasing);
    podCasingGeo.dispose();

    // Top-Down Polish: Dorsal Spine, Armor Ribs & Hoist Rail
    const dorsalSpine = markNamedPart(makeMesh(
        'pod_dorsal_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 0.44, 0.055 * S, L.podD * 0.78, 0.014 * S, 2, 2.4)),
        matFrame
    ));
    dorsalSpine.position.set(0, L.podHalfH + 0.022 * S, L.podCenterZ - 0.02 * S);
    barrelPitchPivot.add(dorsalSpine);

    const trimBand = makeMesh(
        'pod_dorsal_stripe',
        makeRoundedBox(L.podW * 0.54, 0.024 * S, 0.14 * S, 0.008 * S, 1, 2.5),
        matTrim
    );
    trimBand.position.set(0, L.podHalfH + 0.012 * S, L.podCenterZ + L.podD * 0.24);
    barrelPitchPivot.add(trimBand);

    const lugGeo = makeRoundedBox(0.05 * S, 0.065 * S, 0.07 * S, 0.01 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const lug = makeMesh(`pod_hoist_lug_${sz > 0 ? 'f' : 'r'}`, lugGeo, matSteel);
        lug.position.set(0, L.podHalfH + 0.062 * S, L.podCenterZ + sz * L.podD * 0.26);
        barrelPitchPivot.add(lug);
    }
    lugGeo.dispose();
    makeStrutBetween('pod_top_hoist_bar', [0, L.podHalfH + 0.08 * S, L.podCenterZ - L.podD * 0.26], [0, L.podHalfH + 0.08 * S, L.podCenterZ + L.podD * 0.26], 0.016 * S, matSteel, { embed: 0.012 * S, parent: barrelPitchPivot });

    // Side Hazard & Ordnance Stencil Decals on Pod Flanks
    const matSideStencil = makeCanvasDecal('mat_pod_side_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1A2029';
        ctx2d.fillRect(14, 18, w - 28, h - 36);
        ctx2d.fillStyle = pal.trim;
        for (let x = -40; x < w + 40; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 18);
            ctx2d.lineTo(x + 24, 18);
            ctx2d.lineTo(x + 4, 62);
            ctx2d.lineTo(x - 20, 62);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#ECF2F8';
        ctx2d.font = 'bold 58px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText(`NMP-${L.gridCols * L.gridRows}`, 36, 146, w - 72);
        ctx2d.fillStyle = '#A8B5C4';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('NEEDLE ORDNANCE', 36, 198, w - 72);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(20, 24, w - 40, h - 48);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.08 });

    const stencilW = L.podD * 0.56;
    const stencilH = (L.podH - ch * 2) * 0.72;
    mountSurfaceDecal('pod_stencil_l', podCasing, matSideStencil, [stencilW, stencilH], {
        face: '+x',
        offsetUV: [0, 0],
        surfaceOffset: 0.005 * S,
        parent: barrelPitchPivot
    });
    mountSurfaceDecal('pod_stencil_r', podCasing, matSideStencil, [stencilW, stencilH], {
        face: '-x',
        offsetUV: [0, 0],
        surfaceOffset: 0.005 * S,
        parent: barrelPitchPivot
    });

    // Recessed Front Launch Bay + Needle Missile Cluster
    const frontBay = markNamedPart(makeMesh(
        'pod_launch_bay',
        makeRecessedPanel(L.bayW, L.bayH, 0.20 * S, 0.042 * S, 0.145 * S, 0.012 * S, { upAxis: '+z' }),
        matFrame
    ));
    frontBay.position.set(0, 0, L.podFrontZ - 0.08 * S);
    barrelPitchPivot.add(frontBay);

    const innerW = L.bayW - 0.11 * S;
    const innerH = L.bayH - 0.11 * S;
    const stepX = L.gridCols > 1 ? innerW / L.gridCols : 0;
    const stepY = L.gridRows > 1 ? innerH / L.gridRows : 0;

    const tubeCollarGeo = makeLatheProfile([
        [0, 0], [L.rNeedle * 1.48, 0], [L.rNeedle * 1.48, 0.095 * S],
        [L.rNeedle * 1.18, 0.095 * S], [L.rNeedle * 1.18, 0.03 * S], [0, 0.03 * S]
    ], 12);
    const needleBodyGeo = makeLatheProfile([
        [0, 0], [L.rNeedle * 0.96, 0], [L.rNeedle * 0.96, 0.09 * S],
        [L.rNeedle * 0.82, 0.12 * S], [L.rNeedle * 0.82, 0.18 * S],
        [L.rNeedle * 0.42, 0.25 * S], [L.rNeedle * 0.12, 0.34 * S], [0, 0.39 * S]
    ], 10);
    const armRingGeo = new THREE.TorusGeometry(L.rNeedle * 0.86, 0.0065 * S, 6, 12);

    let cellIdx = 0;
    for (let r = 0; r < L.gridRows; r++) {
        const cy = ((L.gridRows - 1) * 0.5 - r) * stepY;
        for (let c = 0; c < L.gridCols; c++) {
            cellIdx += 1;
            const cx = (c - (L.gridCols - 1) * 0.5) * stepX;

            const collar = makeMesh(`pod_tube_collar_${cellIdx}`, tubeCollarGeo, matFrame);
            collar.rotation.x = Math.PI * 0.5;
            collar.position.set(cx, cy, L.podFrontZ - 0.11 * S);
            barrelPitchPivot.add(collar);

            const needle = makeMesh(`pod_needle_missile_${cellIdx}`, needleBodyGeo, matSteel);
            needle.rotation.x = Math.PI * 0.5;
            needle.position.set(cx, cy, L.podFrontZ - 0.12 * S);
            barrelPitchPivot.add(needle);

            const armRing = makeMesh(`pod_arm_ring_${cellIdx}`, armRingGeo, matGlow, false);
            armRing.position.set(cx, cy, L.podFrontZ + 0.035 * S);
            barrelPitchPivot.add(armRing);
        }
    }
    tubeCollarGeo.dispose();
    needleBodyGeo.dispose();
    armRingGeo.dispose();

    // Recessed Rear Blowout Exhaust Vent (Back-3/4 Polish)
    const rearVent = markNamedPart(makeMesh(
        'pod_rear_exhaust_bay',
        makeRecessedPanel(L.bayW * 0.88, L.bayH * 0.78, 0.14 * S, 0.04 * S, 0.088 * S, 0.010 * S, { upAxis: '-z' }),
        matFrame
    ));
    rearVent.position.set(0, 0, L.podRearZ + 0.055 * S);
    barrelPitchPivot.add(rearVent);

    const louverGeo = makeRoundedBox(L.bayW * 0.72, 0.028 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let lv = 0; lv < 3; lv++) {
        const louver = makeMesh(`pod_exhaust_louver_${lv + 1}`, louverGeo, matSlew);
        louver.rotation.x = 0.34;
        louver.position.set(0, (-0.11 + lv * 0.11) * S, L.podRearZ - 0.012 * S);
        barrelPitchPivot.add(louver);
    }
    louverGeo.dispose();

    // Optional Hinged Clamshell Armored Blast Doors (hasBlastDoors structure knob)
    if (hasBlastDoors) {
        const doorW = L.bayW + 0.02 * S;
        const doorH = L.bayH * 0.48;
        const doorThick = 0.036 * S;
        const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, doorThick, 0.010 * S, 2, 2.4));
        const ribGeo = makeRoundedBox(doorW * 0.76, 0.026 * S, 0.024 * S, 0.005 * S, 1, 2.5);
        const knuckleGeo = makeLatheProfile([[0, -0.04 * S], [0.024 * S, -0.04 * S], [0.024 * S, 0.04 * S], [0, 0.04 * S]], 10);

        const openAngRad = nightMode ? 1.48 : 1.18;

        const lidTopPivot = markNamedPart(mountPivotAtLocal('pod_lid_top_pivot', barrelPitchPivot, [0, L.podHalfH - 0.025 * S, L.podFrontZ + 0.02 * S], {
            role: 'blast_door_top',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-110, 0] }
        }));
        const lidTopOffset = makeOffsetGroup(lidTopPivot, 'pod_lid_top_offset', { rot: [-openAngRad, 0, 0] });
        const topPlate = makeMesh('pod_lid_top_plate', doorGeo, matArmor);
        topPlate.position.set(0, -doorH * 0.5, doorThick * 0.5);
        const topRib = makeMesh('pod_lid_top_rib', ribGeo, matTrim);
        topRib.position.set(0, -doorH * 0.5, doorThick + 0.006 * S);
        lidTopOffset.add(topPlate, topRib);

        const lidBotPivot = markNamedPart(mountPivotAtLocal('pod_lid_bot_pivot', barrelPitchPivot, [0, -(L.podHalfH - 0.025 * S), L.podFrontZ + 0.02 * S], {
            role: 'blast_door_bot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [0, 110] }
        }));
        const lidBotOffset = makeOffsetGroup(lidBotPivot, 'pod_lid_bot_offset', { rot: [openAngRad, 0, 0] });
        const botPlate = makeMesh('pod_lid_bot_plate', doorGeo, matArmor);
        botPlate.position.set(0, doorH * 0.5, doorThick * 0.5);
        const botRib = makeMesh('pod_lid_bot_rib', ribGeo, matTrim);
        botRib.position.set(0, doorH * 0.5, doorThick + 0.006 * S);
        lidBotOffset.add(botPlate, botRib);

        for (const sx of [-1, 1]) {
            const kTop = makeMesh(`pod_hinge_top_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matSteel);
            kTop.rotation.z = Math.PI * 0.5;
            kTop.position.set(sx * (doorW * 0.34), L.podHalfH - 0.025 * S, L.podFrontZ + 0.02 * S);
            const kBot = makeMesh(`pod_hinge_bot_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matSteel);
            kBot.rotation.z = Math.PI * 0.5;
            kBot.position.set(sx * (doorW * 0.34), -(L.podHalfH - 0.025 * S), L.podFrontZ + 0.02 * S);
            barrelPitchPivot.add(kTop, kBot);
        }

        doorGeo.dispose();
        ribGeo.dispose();
        knuckleGeo.dispose();
    }

    // ---- 4. Coupled Hydraulic Elevation Actuator (look_at_pair) ----
    const clevisDeck = makeMesh('pod_piston_clevis_deck', makeRoundedBox(0.11 * S, 0.07 * S, 0.11 * S, 0.012 * S, 1, 2.5), matFrame);
    clevisDeck.position.set(0, 0.115 * S, 0.24 * S);
    turretYawPivot.add(clevisDeck);

    const clevisPod = makeMesh('pod_piston_clevis_pod', makeRoundedBox(0.11 * S, 0.07 * S, 0.11 * S, 0.012 * S, 1, 2.5), matFrame);
    clevisPod.position.set(0, -(L.podHalfH + 0.012 * S), L.podCenterZ + 0.18 * S);
    barrelPitchPivot.add(clevisPod);

    buildTelescopingPiston(
        'pod_elev_piston',
        turretYawPivot,
        [0, 0.12 * S, 0.24 * S],
        barrelPitchPivot,
        [0, -(L.podHalfH + 0.01 * S), L.podCenterZ + 0.18 * S],
        [0.036 * S, 0.022 * S],
        { cylinder: matFrame, rod: matSteel },
        { embed: 0.018 * S, maxStrokeRatio: 0.72 }
    );

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', barrelPitchPivot, [0, 0, L.podFrontZ + 0.26 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-(L.baseW * 0.5 + 0.14 * S), L.baseH * 0.52, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.baseW * 0.5 + 0.14 * S, L.baseH * 0.52, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, slewCollar], { name: 'col_pod_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turretDeck, rearCapacitor, sensorBody], { name: 'col_pod_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider([podCasing, frontBay, dorsalSpine], { name: 'col_pod_launcher', type: 'box', parentNode: barrelPitchPivot, layer: 'mechanism' });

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