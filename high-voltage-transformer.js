// Asset: high_voltage_transformer | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'high_voltage_transformer',
    name: 'High Voltage Substation Transformer',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'power_substation'],
    sceneTags: ['transformer', 'high_voltage', 'substation', 'factory', 'machinery', 'industrial', 'electrical'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'substation_slate', options: ['substation_slate', 'hazard_yellow', 'grid_green'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        finCount: { type: 'number', group: 'proportion', default: 5, min: 3, max: 7, step: 1 },
        hasConservator: { type: 'boolean', group: 'structure', default: true },
        hasSurgeArresters: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Substation Slate Unit',
            values: { colorway: 'substation_slate', accentColor: '', finCount: 5, hasConservator: true, hasSurgeArresters: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Distribution Unit',
            values: { colorway: 'grid_green', accentColor: '', finCount: 3, hasConservator: false, hasSurgeArresters: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 7-Fin Grid Transformer',
            values: { colorway: 'hazard_yellow', accentColor: '', finCount: 7, hasConservator: true, hasSurgeArresters: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Substation',
            values: { colorway: 'substation_slate', accentColor: '#00E5FF', finCount: 5, hasConservator: true, hasSurgeArresters: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low-Profile Arrester Rig',
            values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', finCount: 6, hasConservator: false, hasSurgeArresters: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['substation_switchgear_cabinet', 'industrial_cooling_tower', 'high_voltage_transmission_pylon', 'backup_diesel_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['substation_slate', 'hazard_yellow', 'grid_green'], 'substation_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const finCount = clampInt(options.finCount, 3, 7, 5);
    const hasConservator = options.hasConservator !== undefined ? Boolean(options.hasConservator) : true;
    const hasSurgeArresters = options.hasSurgeArresters !== undefined ? Boolean(options.hasSurgeArresters) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, finCount, hasConservator, hasSurgeArresters, nightMode, scale: S });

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
        substation_slate: { tank: '#5A6573', trim: '#343B44', ceramic: '#8B4A3B', copper: '#D4A24C', concrete: '#7A828E', glow: '#FF9E2C' },
        hazard_yellow: { tank: '#D69E2E', trim: '#2E333B', ceramic: '#6E3B2E', copper: '#C98A3C', concrete: '#737B86', glow: '#FF3B6B' },
        grid_green: { tank: '#3B6E5C', trim: '#2A3338', ceramic: '#7D8B99', copper: '#D4A24C', concrete: '#78808A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.substation_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        finCount,
        hasConservator,
        hasSurgeArresters,
        baseW: 1.96 * S,
        baseH: 0.18 * S,
        baseD: 1.46 * S,
        skidH: 0.11 * S,
        tankW: 1.12 * S,
        tankH: 1.08 * S,
        tankD: 0.86 * S,
        lidH: 0.08 * S,
        finW: 0.24 * S,
        finH: 0.82 * S,
        finThick: 0.036 * S,
        rBushing: 0.078 * S,
        bushingH: 0.58 * S,
        rConservator: 0.17 * S,
        conservatorLen: 0.78 * S,
        rFan: 0.19 * S,
        rGauge: 0.095 * S,
        portY: 0.84 * S
    });

    const tankBotY = L.baseH + L.skidH - 0.015 * S;
    const tankCenterY = tankBotY + L.tankH * 0.5;
    const tankTopY = tankBotY + L.tankH;
    const lidTopY = tankTopY + L.lidH - 0.01 * S;

    const matConcrete = makeMat('mat_hv_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03
    });
    const matTank = makeMat('mat_hv_tank', 'primary_surface', {
        color: pal.tank, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_hv_iron', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.46, hdrMetalness: 0.78
    });
    const matCeramic = makeMat('mat_hv_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.06, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matCopper = makeMat('mat_hv_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_hv_rotor', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matBeacon = makeMat('mat_hv_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.substation_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hv_tank) matByName.mat_hv_tank.color.set(p.tank);
        if (matByName.mat_hv_iron) matByName.mat_hv_iron.color.set(p.trim);
        if (matByName.mat_hv_ceramic) matByName.mat_hv_ceramic.color.set(p.ceramic);
        if (matByName.mat_hv_copper) matByName.mat_hv_copper.color.set(p.copper);
        if (matByName.mat_hv_concrete) matByName.mat_hv_concrete.color.set(p.concrete);
        if (matByName.mat_hv_beacon) {
            matByName.mat_hv_beacon.color.set(g);
            setDayEmissive(matByName.mat_hv_beacon, g, 0.28);
            setNightEmissive(matByName.mat_hv_beacon, g, 1.55);
        }
    });

    // Concrete plinth & heavy steel skid rails
    const plinth = markNamedPart(makeMesh('hv_concrete_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, 2.5), matConcrete));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);

    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tankW + 0.28 * S, L.skidH, 0.16 * S, 0.018 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const skid = makeMesh(`hv_skid_rail_${sz > 0 ? 'f' : 'b'}`, skidGeo, matTrim);
        skid.position.set(0, L.baseH + L.skidH * 0.5 - 0.012 * S, sz * (L.tankD * 0.34));
        animGroup.add(skid);
    }
    skidGeo.dispose();

    const anchorBoltGeo = makeRoundedBox(0.062 * S, 0.042 * S, 0.062 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`hv_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matCopper);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.016 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    // Main oil-filled transformer tank & bolted cover flange
    const mainTank = markNamedPart(makeMesh('hv_main_tank', bakeConvexEdgeHighlight(makeRoundedBox(L.tankW, L.tankH, L.tankD, 0.045 * S, 2, 2.5)), matTank));
    mainTank.position.set(0, tankCenterY, 0);
    animGroup.add(mainTank);

    const tankLid = markNamedPart(makeMesh('hv_tank_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.tankW + 0.09 * S, L.lidH, L.tankD + 0.09 * S, 0.022 * S, 2, 2.5)), matTrim));
    tankLid.position.set(0, tankTopY + L.lidH * 0.5 - 0.012 * S, 0);
    animGroup.add(tankLid);

    const lidBoltGeo = makeRoundedBox(0.038 * S, 0.026 * S, 0.038 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 0, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`hv_lid_bolt_${sx + 1}_${sz > 0 ? 'f' : 'b'}`, lidBoltGeo, matCopper);
            bolt.position.set(sx * (L.tankW * 0.44), lidTopY + 0.008 * S, sz * (L.tankD * 0.48));
            animGroup.add(bolt);
        }
    }
    lidBoltGeo.dispose();

    // Side radiator cooling fin banks & collector manifolds
    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.finW, L.finH, L.finThick, 0.012 * S, 2, 2.4));
    const manifoldGeo = makeLatheProfile([[0, -L.tankD * 0.40], [0.052 * S, -L.tankD * 0.40], [0.052 * S, L.tankD * 0.40], [0, L.tankD * 0.40]], 10);
    manifoldGeo.rotateX(Math.PI * 0.5);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const finX = sx * (L.tankW * 0.5 + L.finW * 0.5 + 0.045 * S);
        for (let i = 0; i < L.finCount; i++) {
            const t = L.finCount > 1 ? (i / (L.finCount - 1)) - 0.5 : 0;
            const fz = t * (L.tankD * 0.68);
            const fin = makeMesh(`hv_radiator_fin_${sideTag}_${i + 1}`, finGeo, matTank);
            fin.position.set(finX, tankCenterY, fz);
            animGroup.add(fin);
        }
        for (const sy of [-1, 1]) {
            const my = tankCenterY + sy * (L.finH * 0.36);
            const manifold = makeMesh(`hv_manifold_${sideTag}_${sy > 0 ? 't' : 'b'}`, manifoldGeo, matTrim);
            manifold.position.set(sx * (L.tankW * 0.5 + 0.055 * S), my, 0);
            animGroup.add(manifold);
            makeStrutBetween(
                `hv_manifold_pipe_${sideTag}_${sy > 0 ? 't' : 'b'}`,
                [sx * (L.tankW * 0.46), my, 0],
                [finX, my, 0],
                0.042 * S, matTrim, { embed: 0.02 * S, parent: animGroup }
            );
        }
    }
    finGeo.dispose();
    manifoldGeo.dispose();

    // Primary HV porcelain bushing insulators (3-phase row on top deck)
    const bushingPts = [
        [0, 0],
        [L.rBushing * 0.88, 0],
        [L.rBushing * 0.88, 0.05 * S],
        [L.rBushing * 0.62, 0.08 * S],
        [L.rBushing * 1.05, 0.12 * S],
        [L.rBushing * 0.58, 0.16 * S],
        [L.rBushing * 1.00, 0.21 * S],
        [L.rBushing * 0.55, 0.25 * S],
        [L.rBushing * 0.94, 0.30 * S],
        [L.rBushing * 0.52, 0.34 * S],
        [L.rBushing * 0.88, 0.39 * S],
        [L.rBushing * 0.48, 0.43 * S],
        [L.rBushing * 0.80, 0.48 * S],
        [L.rBushing * 0.44, 0.52 * S],
        [0, 0.53 * S]
    ];
    const hvInsulatorGeo = makeLatheProfile(bushingPts, 14);
    const turretGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.105 * S, 0.03 * S], [0.082 * S, 0.035 * S], [0.078 * S, 0.12 * S], [0, 0.12 * S]
    ], 12);
    const capGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.056 * S, 0.04 * S], [0.032 * S, 0.075 * S], [0.022 * S, 0.13 * S], [0, 0.135 * S]
    ], 10);

    const phaseX = [-0.34 * S, 0, 0.34 * S];
    for (let i = 0; i < 3; i++) {
        const px = phaseX[i];
        const pz = 0.06 * S;
        const turret = markNamedPart(makeMesh(`hv_bushing_turret_${i + 1}`, turretGeo, matTrim));
        turret.position.set(px, lidTopY - 0.015 * S, pz);
        animGroup.add(turret);

        const insul = markNamedPart(makeMesh(`hv_porcelain_bushing_${i + 1}`, hvInsulatorGeo, matCeramic));
        insul.position.set(px, lidTopY + 0.09 * S, pz);
        animGroup.add(insul);

        const cap = makeMesh(`hv_terminal_cap_${i + 1}`, capGeo, matCopper);
        cap.position.set(px, lidTopY + 0.09 * S + 0.515 * S, pz);
        animGroup.add(cap);
    }

    // Secondary LV bushings along rear top edge (back-3/4 silhouette detail)
    const lvInsulatorGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.055 * S, 0.04 * S], [0.038 * S, 0.07 * S],
        [0.062 * S, 0.11 * S], [0.036 * S, 0.15 * S], [0.056 * S, 0.19 * S], [0.034 * S, 0.23 * S], [0, 0.24 * S]
    ], 12);
    for (const [idx, lx] of [-0.26 * S, 0.26 * S].entries()) {
        const lvBushing = makeMesh(`hv_lv_bushing_${idx + 1}`, lvInsulatorGeo, matCeramic);
        lvBushing.position.set(lx, lidTopY - 0.01 * S, -0.28 * S);
        animGroup.add(lvBushing);
        const lvCap = makeMesh(`hv_lv_terminal_${idx + 1}`, capGeo, matCopper);
        lvCap.scale.set(0.7, 0.7, 0.7);
        lvCap.position.set(lx, lidTopY + 0.22 * S, -0.28 * S);
        animGroup.add(lvCap);
    }
    hvInsulatorGeo.dispose();
    turretGeo.dispose();
    capGeo.dispose();
    lvInsulatorGeo.dispose();

    // Front marshalling control cabinet, recessed telemetry bay, analog oil gauge & hazard stencil
    const cabW = 0.46 * S;
    const cabH = 0.52 * S;
    const cabD = 0.18 * S;
    const cabPos = [0.24 * S, tankCenterY - 0.08 * S, L.tankD * 0.5 + cabD * 0.5 - 0.02 * S];
    const cabinet = markNamedPart(makeMesh('hv_control_cabinet', makeRecessedPanel(cabW, cabH, cabD, 0.042 * S, 0.038 * S, 0.012 * S, { upAxis: '+z' }), matTrim));
    cabinet.position.set(cabPos[0], cabPos[1], cabPos[2]);
    animGroup.add(cabinet);

    const statusBar = makeMesh('hv_cabinet_status_led', makeRoundedBox(0.24 * S, 0.032 * S, 0.024 * S, 0.008 * S, 1, 2.4), matBeacon, false);
    statusBar.position.set(cabPos[0], cabPos[1] + 0.14 * S, cabPos[2] + cabD * 0.5 - 0.015 * S);
    animGroup.add(statusBar);

    const gaugeBodyGeo = makeLatheProfile([[0, -0.035 * S], [L.rGauge, -0.035 * S], [L.rGauge, 0.035 * S], [0, 0.035 * S]], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('hv_temp_gauge_body', gaugeBodyGeo, matTrim));
    gaugeBody.position.set(-0.28 * S, tankCenterY + 0.22 * S, L.tankD * 0.5 + 0.022 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge, 0.013 * S, 8, 18);
    const gaugeRim = makeMesh('hv_temp_gauge_rim', gaugeRimGeo, matCopper);
    gaugeRim.position.set(-0.28 * S, tankCenterY + 0.22 * S, L.tankD * 0.5 + 0.056 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_hv_gauge_face', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#242A33';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#D9383A';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 1.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#181C24';
        ctx2d.lineWidth = 11;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.34);
        ctx2d.stroke();
        ctx2d.fillStyle = '#242A33';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OIL °C', w * 0.5, h * 0.78, w * 0.65);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65
    });
    mountSurfaceDecal('hv_temp_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.78, L.rGauge * 1.78], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const matHazardDecal = makeCanvasDecal('mat_hv_hazard_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F5B82E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#181C24';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#181C24';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.54, h * 0.16);
        ctx2d.lineTo(w * 0.32, h * 0.52);
        ctx2d.lineTo(w * 0.48, h * 0.52);
        ctx2d.lineTo(w * 0.40, h * 0.78);
        ctx2d.lineTo(w * 0.68, h * 0.44);
        ctx2d.lineTo(w * 0.52, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.90, w * 0.84);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.08 });
    mountSurfaceDecal('hv_hazard_plate', mainTank, matHazardDecal, [0.30 * S, 0.24 * S], {
        face: '+z', offsetUV: [-0.28 * S, -0.14 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Warning beacon on front-right tank lid corner
    const beaconBase = makeMesh('hv_beacon_base', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.04 * S], [0.052 * S, 0.06 * S], [0, 0.06 * S]], 10), matTrim);
    beaconBase.position.set(0.42 * S, lidTopY - 0.008 * S, 0.30 * S);
    const beaconDome = markNamedPart(makeMesh('hv_status_beacon', new THREE.SphereGeometry(0.056 * S, 10, 8), matBeacon, false));
    beaconDome.position.set(0.42 * S, lidTopY + 0.065 * S, 0.30 * S);
    animGroup.add(beaconBase, beaconDome);

    // Side forced-air cooling fan shroud + motorized rotary fan (rotary_mechanism core)
    const fanX = L.tankW * 0.5 + L.finW + 0.145 * S;
    const fanShroudGeo = new THREE.TorusGeometry(L.rFan + 0.032 * S, 0.034 * S, 10, 20);
    fanShroudGeo.rotateY(Math.PI * 0.5);
    const fanShroud = markNamedPart(makeMesh('hv_cooling_fan_shroud', fanShroudGeo, matTrim));
    fanShroud.position.set(fanX, tankCenterY, 0);
    animGroup.add(fanShroud);
    fanShroudGeo.dispose();

    for (const sy of [-1, 1]) {
        makeStrutBetween(
            `hv_fan_mount_${sy > 0 ? 't' : 'b'}`,
            [L.tankW * 0.5 + L.finW * 0.65, tankCenterY + sy * (L.rFan + 0.02 * S), 0],
            [fanX, tankCenterY + sy * (L.rFan + 0.02 * S), 0],
            0.024 * S, matTrim, { embed: 0.02 * S, parent: animGroup }
        );
    }

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [fanX, tankCenterY, 0], {
        role: 'cooling_fan',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 45, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fanHubGeo = makeLatheProfile([[0, -0.055 * S], [0.058 * S, -0.055 * S], [0.058 * S, 0.045 * S], [0.032 * S, 0.068 * S], [0, 0.068 * S]], 12);
    fanHubGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(makeMesh('hv_fan_hub', fanHubGeo, matTrim));
    fanHubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.018 * S, L.rFan * 0.78, 0.068 * S, 0.006 * S, 1, 2.4);
    for (let b = 0; b < 5; b++) {
        const ang = (b / 5) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.rotation.x = ang;
        const blade = makeMesh(`hv_fan_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(0, L.rFan * 0.48, 0);
        blade.rotation.y = 0.34;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // Rear earth-grounding busbar, drain valve & junction box (back-3/4 detail)
    const rearBox = makeMesh('hv_rear_junction_box', makeRoundedBox(0.38 * S, 0.30 * S, 0.14 * S, 0.02 * S, 2, 2.5), matTrim);
    rearBox.position.set(-0.24 * S, tankCenterY + 0.06 * S, -L.tankD * 0.5 - 0.05 * S);
    animGroup.add(rearBox);

    const groundBar = makeMesh('hv_ground_busbar', makeRoundedBox(0.055 * S, L.tankH * 0.86, 0.024 * S, 0.006 * S, 1, 2.4), matCopper);
    groundBar.position.set(0.30 * S, tankBotY + L.tankH * 0.36, -L.tankD * 0.5 - 0.022 * S);
    animGroup.add(groundBar);

    const groundStake = makeMesh('hv_ground_stake', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.12 * S], [0.028 * S, 0.14 * S], [0, 0.14 * S]], 10), matCopper);
    groundStake.position.set(0.30 * S, L.baseH - 0.01 * S, -L.tankD * 0.5 - 0.08 * S);
    animGroup.add(groundStake);

    // Optional Hero Asymmetry: Elevated oil conservator tank, brackets, relay pipe & breather
    if (L.hasConservator) {
        const consX = -0.34 * S;
        const consY = lidTopY + 0.38 * S;
        const consZ = -0.26 * S;
        const consGeo = makeLatheProfile([
            [0, -L.conservatorLen * 0.5],
            [L.rConservator * 0.85, -L.conservatorLen * 0.46],
            [L.rConservator, -L.conservatorLen * 0.38],
            [L.rConservator, L.conservatorLen * 0.38],
            [L.rConservator * 0.85, L.conservatorLen * 0.46],
            [0, L.conservatorLen * 0.5]
        ], 14);
        consGeo.rotateZ(Math.PI * 0.5);
        const conservator = markNamedPart(makeMesh('hv_oil_conservator', consGeo, matTank));
        conservator.position.set(consX, consY, consZ);
        animGroup.add(conservator);
        consGeo.dispose();

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `hv_conservator_bracket_${sx > 0 ? 'l' : 'r'}`,
                [consX + sx * 0.22 * S, lidTopY - 0.01 * S, consZ],
                [consX + sx * 0.22 * S, consY - L.rConservator * 0.72, consZ],
                0.028 * S, matTrim, { embed: 0.02 * S, parent: animGroup }
            );
        }

        const relayPipeGeo = makeTaperedTube([
            [consX + 0.18 * S, consY - L.rConservator * 0.70, consZ + 0.04 * S],
            [consX + 0.28 * S, lidTopY + 0.14 * S, consZ + 0.14 * S],
            [consX + 0.30 * S, lidTopY - 0.02 * S, consZ + 0.18 * S]
        ], 0.032 * S, 10, 8);
        animGroup.add(makeMesh('hv_buchholz_pipe', relayPipeGeo, matTrim));
        relayPipeGeo.dispose();

        const breather = makeMesh('hv_silica_breather', makeLatheProfile([[0, 0], [0.046 * S, 0], [0.046 * S, 0.16 * S], [0, 0.16 * S]], 10), matCopper);
        breather.position.set(consX - L.conservatorLen * 0.44, consY - 0.22 * S, consZ);
        animGroup.add(breather);
        makeStrutBetween(
            'hv_breather_tube',
            [consX - L.conservatorLen * 0.44, consY - 0.06 * S, consZ],
            [consX - L.conservatorLen * 0.44, consY - L.rConservator * 0.5, consZ],
            0.018 * S, matTrim, { embed: 0.02 * S, parent: animGroup }
        );
    }

    // Optional Structure: 3 Front polymer surge arresters with brackets & jumper leads
    if (L.hasSurgeArresters) {
        const arresterGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.044 * S, 0.04 * S], [0.030 * S, 0.06 * S],
            [0.052 * S, 0.10 * S], [0.028 * S, 0.14 * S], [0.050 * S, 0.18 * S],
            [0.028 * S, 0.22 * S], [0.048 * S, 0.26 * S], [0.026 * S, 0.30 * S], [0, 0.31 * S]
        ], 10);
        for (let i = 0; i < 3; i++) {
            const ax = phaseX[i];
            const az = L.tankD * 0.5 + 0.16 * S;
            const ay = lidTopY - 0.06 * S;
            makeStrutBetween(
                `hv_arrester_arm_${i + 1}`,
                [ax, ay, L.tankD * 0.46],
                [ax, ay, az + 0.02 * S],
                0.024 * S, matTrim, { embed: 0.02 * S, parent: animGroup }
            );
            const arr = markNamedPart(makeMesh(`hv_surge_arrester_${i + 1}`, arresterGeo, matCeramic));
            arr.position.set(ax, ay, az);
            animGroup.add(arr);

            const leadGeo = makeTaperedTube([
                [ax, lidTopY + 0.09 * S + 0.58 * S, 0.06 * S],
                [ax, lidTopY + 0.54 * S, 0.28 * S],
                [ax, ay + 0.29 * S, az]
            ], 0.013 * S, 10, 6);
            animGroup.add(makeMesh(`hv_jumper_lead_${i + 1}`, leadGeo, matCopper));
            leadGeo.dispose();
        }
        arresterGeo.dispose();
    }

    // Standard pipe/conduit port sockets & physics collider
    addSocket('port_a', animGroup, [-L.tankW * 0.5 - L.finW - 0.08 * S, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [fanX + 0.08 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_transformer_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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