// Asset: inflatable_heat_shield | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Hypersonic Inflatable Aerodynamic Decelerator (HIAD/LOFTID) with stacked torus bladders, cradle & telemetry rotor.

export const meta = {
    id: 'inflatable_heat_shield',
    name: 'Inflatable Heat Shield',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'aerospace_reentry'],
    sceneTags: ['space', 'heat_shield', 'inflatable', 'aerospace', 'reentry', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_ceramic', options: ['orbital_ceramic', 'mars_kapton', 'deep_space_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringCount: { type: 'number', group: 'proportion', default: 5, min: 4, max: 7, step: 1 },
        strapCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 12, step: 2 },
        hasGasTanks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Ceramic HIAD', values: { colorway: 'orbital_ceramic', accentColor: '', ringCount: 5, strapCount: 8, hasGasTanks: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4-Ring Probe', values: { colorway: 'mars_kapton', accentColor: '', ringCount: 4, strapCount: 6, hasGasTanks: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 7-Ring Lander', values: { colorway: 'deep_space_carbon', accentColor: '', ringCount: 7, strapCount: 12, hasGasTanks: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Orbital Telemetry', values: { colorway: 'orbital_ceramic', accentColor: '#00E5FF', ringCount: 5, strapCount: 10, hasGasTanks: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mars Kapton Aeroshell', values: { colorway: 'mars_kapton', accentColor: '#FF9E2C', ringCount: 6, strapCount: 8, hasGasTanks: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_cryo_fuel_depot', 'deep_space_comm_array', 'reentry_cargo_capsule', 'lunar_lander_thruster_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_ceramic', 'mars_kapton', 'deep_space_carbon'], 'orbital_ceramic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringCount = clampInt(options.ringCount, 4, 7, 5);
    const strapCount = clampInt(options.strapCount, 6, 12, 8);
    const hasGasTanks = options.hasGasTanks !== undefined ? Boolean(options.hasGasTanks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, ringCount, strapCount, hasGasTanks, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_ceramic: { fabric: '#E8E4DC', nose: '#3C424C', frame: '#3A4350', metal: '#D4A24C', strap: '#C94A38', glow: '#00E5FF' },
        mars_kapton: { fabric: '#D9A75A', nose: '#4A362C', frame: '#363C46', metal: '#B8C4D0', strap: '#2F6FD6', glow: '#FF9E2C' },
        deep_space_carbon: { fabric: '#5E6876', nose: '#262B33', frame: '#2E3440', metal: '#DCE4EC', strap: '#E07A2F', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_ceramic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rTube = 0.085 * S;
    const rNose = 0.34 * S;
    const ringStepR = 0.145 * S;
    const ringStepY = 0.088 * S;
    const cradleY = 0.24 * S;
    const noseBotY = 0.16 * S;
    const firstRingY = noseBotY + 0.17 * S;
    const topRingY = firstRingY + (ringCount - 1) * ringStepY;
    const rOuterRim = rNose + (ringCount - 1) * ringStepR + rTube;
    const hubBaseY = firstRingY + 0.04 * S;
    const hubH = 0.34 * S + (ringCount - 4) * 0.045 * S;
    const rotorY = hubBaseY + hubH + 0.04 * S;

    const L = strictLayout({
        S, ringCount, strapCount, hasGasTanks,
        rTube, rNose, ringStepR, ringStepY, cradleY, noseBotY,
        firstRingY, topRingY, rOuterRim, hubBaseY, hubH, rotorY,
        rCradle: 0.56 * S,
        footSpan: 0.88 * S,
        rHub: 0.24 * S,
        rRotor: 0.22 * S,
        rotorHubH: 0.14 * S,
        rTank: 0.072 * S,
        tankLen: 0.28 * S,
        rGauge: 0.082 * S,
        rValve: 0.105 * S,
        portX: 0.68 * S,
        portY: cradleY + 0.02 * S
    });

    const matFabric = makeMat('mat_shield_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.82, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matNose = makeMat('mat_shield_nose', 'stone_mineral', {
        color: pal.nose, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matFrame = makeMat('mat_shield_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_shield_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_shield_rotor', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matValve = makeMat('mat_shield_valve', 'metal_hardware', {
        color: pal.strap, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.72, aoAxis: 'radial_z'
    });
    const matStrap = makeMat('mat_shield_strap', 'secondary_trim', {
        color: pal.strap, roughness: 0.72, metalness: 0.05, microKind: 'carbon_weave'
    });
    const matGlass = makeMat('mat_shield_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_shield_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_ceramic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_fabric) matByName.mat_shield_fabric.color.set(p.fabric);
        if (matByName.mat_shield_nose) matByName.mat_shield_nose.color.set(p.nose);
        if (matByName.mat_shield_frame) matByName.mat_shield_frame.color.set(p.frame);
        if (matByName.mat_shield_metal) matByName.mat_shield_metal.color.set(p.metal);
        if (matByName.mat_shield_rotor) matByName.mat_shield_rotor.color.set(p.metal);
        if (matByName.mat_shield_strap) matByName.mat_shield_strap.color.set(p.strap);
        if (matByName.mat_shield_valve) matByName.mat_shield_valve.color.set(p.strap);
        if (matByName.mat_shield_beacon) {
            matByName.mat_shield_beacon.color.set(g);
            setDayEmissive(matByName.mat_shield_beacon, g, 0.30);
            setNightEmissive(matByName.mat_shield_beacon, g, 1.55);
        }
    });

    // 1. Ground-Support Cradle Ring & 4 Stabilizer Outriggers (y = 0 grounded)
    const cradleGeo = makeLatheProfile([
        [0, 0.06 * S], [L.rCradle * 0.92, 0.06 * S], [L.rCradle, 0.10 * S],
        [L.rCradle, L.cradleY + 0.04 * S], [L.rCradle * 0.86, L.cradleY + 0.06 * S],
        [L.rNose * 0.82, L.cradleY + 0.04 * S], [0, L.cradleY - 0.02 * S]
    ], lodSeg(24, 16));
    const cradleRing = markNamedPart(makeMesh('shield_cradle_ring', bakeConvexEdgeHighlight(cradleGeo), matFrame));
    animGroup.add(cradleRing);
    cradleGeo.dispose();

    const footPadGeo = makeRoundedBox(0.24 * S, 0.075 * S, 0.24 * S, 0.018 * S, 2, 2.5);
    const boltGeo = makeRoundedBox(0.045 * S, 0.032 * S, 0.045 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const fx = Math.cos(ang) * L.footSpan;
        const fz = Math.sin(ang) * L.footSpan;
        const cx = Math.cos(ang) * (L.rCradle * 0.88);
        const cz = Math.sin(ang) * (L.rCradle * 0.88);

        const pad = makeMesh(`shield_foot_pad_${i + 1}`, footPadGeo, matNose);
        pad.position.set(fx, 0.0375 * S, fz);
        pad.rotation.y = -ang;
        animGroup.add(pad);

        const cap = makeMesh(`shield_foot_bolt_${i + 1}`, boltGeo, matMetal);
        cap.position.set(fx, 0.082 * S, fz);
        cap.rotation.y = -ang;
        animGroup.add(cap);

        makeStrutBetween(
            `shield_cradle_leg_${i + 1}`,
            [fx, 0.06 * S, fz],
            [cx, L.cradleY, cz],
            [0.052 * S, 0.046 * S],
            matFrame,
            { embed: 0.03 * S, radialSeg: 10, parent: animGroup }
        );
    }
    footPadGeo.dispose();
    boltGeo.dispose();

    // 2. Umbilical Inflation Pipe Flanges (port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.036 * S],
        [0.078 * S, 0.036 * S], [0.078 * S, 0.16 * S], [0, 0.16 * S]
    ], lodSeg(16, 12));
    for (const sgn of [-1, 1]) {
        const flange = markNamedPart(makeMesh(`shield_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMetal));
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * (L.rCradle - 0.02 * S), L.portY, 0);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // 3. Front Telemetry Control Box + Pressure Gauge & Mission Stencil (+Z)
    const ctrlBox = markNamedPart(makeMesh(
        'shield_control_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.20 * S, 0.18 * S, 0.022 * S, 2, 2.5)),
        matFrame
    ));
    ctrlBox.position.set(0, 0.15 * S, L.rCradle + 0.04 * S);
    animGroup.add(ctrlBox);

    const matStencil = makeCanvasDecal('mat_shield_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.metal;
        ctx2d.fillRect(0, 0, w, 18);
        ctx2d.fillRect(0, h - 18, w, 18);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HIAD-09', w * 0.5, h * 0.42, w * 0.86);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('TPS 1650C', w * 0.5, h * 0.72, w * 0.86);
    }, { width: 256, height: 128, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('shield_mission_stencil', ctrlBox, matStencil, [0.22 * S, 0.11 * S], {
        face: '+z', offsetUV: [-0.06 * S, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gaugeDialGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.032 * S], [L.rGauge * 0.88, 0.038 * S], [0, 0.038 * S]
    ], lodSeg(18, 12));
    gaugeDialGeo.rotateX(Math.PI * 0.5);
    const gaugeDial = markNamedPart(makeMesh('shield_gauge_bezel', gaugeDialGeo, matMetal));
    gaugeDial.position.set(0.11 * S, 0.16 * S, L.rCradle + 0.125 * S);
    animGroup.add(gaugeDial);
    gaugeDialGeo.dispose();

    const matGauge = makeCanvasDecal('mat_shield_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141921';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.8, Math.PI * 1.85); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.78, w * 0.48);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('shield_pressure_gauge', gaugeDial, matGauge, [L.rGauge * 1.62, L.rGauge * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Rear Cooling Manifold & Manual Purge Valve Wheel (-Z back_34 detail)
    const rearHousing = markNamedPart(makeMesh(
        'shield_rear_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.20 * S, 0.16 * S, 0.02 * S, 2, 2.5)),
        matFrame
    ));
    rearHousing.position.set(0, 0.15 * S, -(L.rCradle + 0.03 * S));
    animGroup.add(rearHousing);

    const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, 0.16 * S, -(L.rCradle + 0.145 * S)], {
        role: 'valve_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.018 * S, 8, 16);
    valvePivot.add(makeMesh('shield_purge_valve_rim', vRimGeo, matValve));
    vRimGeo.dispose();
    const vSpokeGeo = makeRoundedBox(L.rValve * 1.85, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5);
    const vSp1 = makeMesh('shield_purge_spoke_1', vSpokeGeo, matMetal);
    const vSp2 = makeMesh('shield_purge_spoke_2', vSpokeGeo, matMetal);
    vSp2.rotation.z = Math.PI * 0.5;
    valvePivot.add(vSp1, vSp2);
    vSpokeGeo.dispose();
    makeStrutBetween('shield_valve_stem', [0, 0.16 * S, -(L.rCradle + 0.08 * S)], [0, 0.16 * S, -(L.rCradle + 0.145 * S)], 0.024 * S, matMetal, { embed: 0.015 * S, parent: animGroup });

    // 5. Rigid Ablative Nose Cap + Inner Structural Liner Shell
    const noseGeo = makeLatheProfile([
        [0, L.noseBotY], [L.rNose * 0.45, L.noseBotY + 0.02 * S],
        [L.rNose * 0.88, L.noseBotY + 0.08 * S], [L.rNose + 0.03 * S, L.firstRingY + 0.02 * S],
        [L.rNose * 0.78, L.firstRingY + 0.07 * S], [0, L.firstRingY + 0.05 * S]
    ], lodSeg(24, 16));
    const noseCap = markNamedPart(makeMesh('shield_ablative_nose', bakeConvexEdgeHighlight(noseGeo), matNose));
    animGroup.add(noseCap);
    noseGeo.dispose();

    const linerGeo = makeLatheProfile([
        [0, L.firstRingY + 0.01 * S],
        [L.rNose, L.firstRingY + 0.01 * S],
        [L.rOuterRim - L.rTube * 0.65, L.topRingY - 0.01 * S],
        [L.rOuterRim - L.rTube * 0.85, L.topRingY + 0.045 * S],
        [L.rNose * 0.85, L.firstRingY + 0.065 * S],
        [0, L.firstRingY + 0.055 * S]
    ], lodSeg(28, 18));
    const linerShell = markNamedPart(makeMesh('shield_inner_liner', linerGeo, matFrame));
    animGroup.add(linerShell);
    linerGeo.dispose();

    // 6. Stacked Inflatable Torus Bladder Array (Primary Hero Silhouette)
    for (let r = 0; r < L.ringCount; r++) {
        const ringRad = L.rNose + r * L.ringStepR;
        const ringY = L.firstRingY + r * L.ringStepY;
        const tubeRad = L.rTube * (1.0 + r * 0.045);
        const torusGeo = new THREE.TorusGeometry(ringRad, tubeRad, lodSeg(12, 8), lodSeg(28, 20));
        torusGeo.rotateX(Math.PI * 0.5);
        const torusMesh = markNamedPart(makeMesh(`shield_torus_ring_${r + 1}`, torusGeo, matFabric));
        torusMesh.position.set(0, ringY, 0);
        animGroup.add(torusMesh);
        torusGeo.dispose();
    }

    // Outer perimeter thermal lip ring
    const lipGeo = new THREE.TorusGeometry(L.rOuterRim - 0.015 * S, 0.032 * S, 8, lodSeg(28, 20));
    lipGeo.rotateX(Math.PI * 0.5);
    const outerLip = markNamedPart(makeMesh('shield_outer_thermal_lip', lipGeo, matMetal));
    outerLip.position.set(0, L.topRingY + L.rTube * 0.68, 0);
    animGroup.add(outerLip);
    lipGeo.dispose();

    // 7. Radial Kevlar Tension Straps & Perimeter Clamps (strapCount structure knob)
    const clampGeo = makeRoundedBox(0.065 * S, 0.055 * S, 0.095 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < L.strapCount; i++) {
        const ang = (i / L.strapCount) * Math.PI * 2;
        const cs = Math.cos(ang);
        const sn = Math.sin(ang);
        const pts = [
            [cs * (L.rNose * 0.72), L.firstRingY + 0.03 * S, sn * (L.rNose * 0.72)],
            [cs * (L.rNose + L.ringStepR * (L.ringCount - 1) * 0.5), L.firstRingY + L.ringStepY * (L.ringCount - 1) * 0.5 + L.rTube * 0.92, sn * (L.rNose + L.ringStepR * (L.ringCount - 1) * 0.5)],
            [cs * (L.rOuterRim + 0.015 * S), L.topRingY + L.rTube * 0.65, sn * (L.rOuterRim + 0.015 * S)],
            [cs * (L.rOuterRim - 0.01 * S), L.topRingY - L.rTube * 0.72, sn * (L.rOuterRim - 0.01 * S)],
            [cs * (L.rNose * 0.92), L.noseBotY + 0.085 * S, sn * (L.rNose * 0.92)]
        ];
        const strapGeo = makeTaperedTube(pts, 0.024 * S, { profile: 'strap', aspect: 0.42, tubularSeg: 14, radialSeg: 6, normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(`shield_tension_strap_${i + 1}`, strapGeo, matStrap));
        strapGeo.dispose();

        const rimClamp = makeMesh(`shield_rim_clamp_${i + 1}`, clampGeo, matMetal);
        rimClamp.position.set(cs * (L.rOuterRim - 0.005 * S), L.topRingY + L.rTube * 0.68, sn * (L.rOuterRim - 0.005 * S));
        rimClamp.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(rimClamp);
    }
    clampGeo.dispose();

    // 8. Central Payload Adapter Hub & Pressurized N2 Inflation Tanks (hasGasTanks structure knob)
    const hubGeo = makeLatheProfile([
        [0, 0], [L.rHub * 1.18, 0], [L.rHub * 1.18, 0.05 * S],
        [L.rHub, 0.06 * S], [L.rHub * 0.92, L.hubH - 0.05 * S],
        [L.rHub * 1.08, L.hubH - 0.04 * S], [L.rHub * 1.08, L.hubH], [0, L.hubH]
    ], lodSeg(20, 14));
    const payloadHub = markNamedPart(makeMesh('shield_payload_hub', bakeConvexEdgeHighlight(hubGeo), matFrame));
    payloadHub.position.set(0, L.hubBaseY, 0);
    animGroup.add(payloadHub);
    hubGeo.dispose();

    if (L.hasGasTanks) {
        const tankGeo = makeLatheProfile([
            [0, -L.tankLen * 0.5], [L.rTank * 0.72, -L.tankLen * 0.46], [L.rTank, -L.tankLen * 0.32],
            [L.rTank, L.tankLen * 0.32], [L.rTank * 0.72, L.tankLen * 0.46], [0, L.tankLen * 0.5]
        ], lodSeg(14, 10));
        const bandGeo = new THREE.TorusGeometry(L.rTank + 0.008 * S, 0.010 * S, 6, 14);
        bandGeo.rotateX(Math.PI * 0.5);

        for (let t = 0; t < 4; t++) {
            const ang = t * Math.PI * 0.5 + Math.PI * 0.25;
            const rDist = L.rHub + L.rTank + 0.095 * S;
            const tx = Math.cos(ang) * rDist;
            const tz = Math.sin(ang) * rDist;
            const ty = L.hubBaseY + L.hubH * 0.56;

            const tank = markNamedPart(makeMesh(`shield_n2_tank_${t + 1}`, tankGeo, matMetal));
            tank.position.set(tx, ty, tz);
            tank.rotation.z = -Math.cos(ang) * 0.42;
            tank.rotation.x = Math.sin(ang) * 0.42;
            animGroup.add(tank);

            const band = makeMesh(`shield_tank_band_${t + 1}`, bandGeo, matStrap);
            band.position.set(tx, ty, tz);
            band.rotation.copy(tank.rotation);
            animGroup.add(band);

            makeStrutBetween(
                `shield_tank_feed_${t + 1}`,
                [tx * 0.85, ty + 0.04 * S, tz * 0.85],
                [Math.cos(ang) * (L.rHub * 0.88), L.hubBaseY + L.hubH * 0.72, Math.sin(ang) * (L.rHub * 0.88)],
                0.018 * S,
                matFrame,
                { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
            );
        }
        tankGeo.dispose();
        bandGeo.dispose();
    }

    // 9. Concentric Spinning Telemetry & Attitude-Control Rotor (rotor_pivot + core_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([
        [0, -0.05 * S], [L.rHub * 0.65, -0.05 * S], [L.rHub * 0.78, 0.02 * S],
        [L.rHub * 0.68, L.rotorHubH], [0, L.rotorHubH]
    ], lodSeg(18, 12));
    rotorPivot.add(markNamedPart(makeMesh('shield_rotor_hub', rotorHubGeo, matRotor)));
    rotorHubGeo.dispose();

    const vaneGeo = makeRoundedBox(L.rRotor * 0.95, 0.036 * S, 0.068 * S, 0.008 * S, 1, 2.5);
    const lensGeo = new THREE.SphereGeometry(0.034 * S, 10, 8);
    for (let v = 0; v < 3; v++) {
        const ang = (v / 3) * Math.PI * 2;
        const armGrp = new THREE.Group();
        armGrp.rotation.y = ang;
        const vane = makeMesh(`shield_sensor_vane_${v + 1}`, vaneGeo, matRotor);
        vane.position.set(L.rHub * 0.62 + L.rRotor * 0.36, L.rotorHubH * 0.55, 0);
        const lens = makeMesh(`shield_horizon_lens_${v + 1}`, lensGeo, matGlass, false);
        lens.position.set(L.rHub * 0.62 + L.rRotor * 0.80, L.rotorHubH * 0.55, 0);
        armGrp.add(vane, lens);
        rotorPivot.add(armGrp);
    }
    vaneGeo.dispose();
    lensGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, L.rotorHubH + 0.01 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const coreBeacon = makeMesh('shield_telemetry_core', new THREE.SphereGeometry(0.072 * S, 12, 10), matGlow, false);
    coreBeacon.position.set(0, 0.035 * S, 0);
    corePivot.add(coreBeacon);

    // 10. Hero Asymmetric Telemetry Whip Mast (Strictly outside rotor_pivot 360° sweep cylinder)
    const mastX = L.footSpan * 0.72;
    const mastZ = L.footSpan * 0.72;
    makeStrutBetween('shield_telemetry_mast', [mastX, 0.06 * S, mastZ], [mastX + 0.04 * S, L.topRingY - 0.06 * S, mastZ + 0.04 * S], [0.022 * S, 0.012 * S], matMetal, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });
    const mastTip = makeMesh('shield_mast_beacon', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
    mastTip.position.set(mastX + 0.04 * S, L.topRingY - 0.045 * S, mastZ + 0.04 * S);
    animGroup.add(mastTip);

    // 11. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', corePivot, [0, 0.095 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([cradleRing, ctrlBox, rearHousing], { name: 'col_shield_cradle', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([noseCap, linerShell, outerLip], { name: 'col_shield_aeroshell', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([payloadHub], { name: 'col_shield_hub', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}