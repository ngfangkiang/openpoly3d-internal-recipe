// Asset: ac_outdoor_unit | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized HVAC Outdoor Condenser Unit (16C_precision_machinery · rotary_mechanism)
// Hero Asymmetry: Left-offset recessed rotary fan bay + Right-side control panel, pressure gauge & insulated refrigerant manifold

export const meta = {
    id: 'ac_outdoor_unit',
    name: 'Air Conditioner Outdoor Unit',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'hvac_condenser'],
    sceneTags: ['air_conditioner', 'hvac', 'condenser', 'fan', 'machinery', 'industrial', 'rooftop'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'off_white_hvac', options: ['off_white_hvac', 'industrial_gray', 'coastal_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasSafetyGrille: { type: 'boolean', group: 'structure', default: true },
        hasSidePipeCover: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Standard Off-White HVAC',
            values: { colorway: 'off_white_hvac', accentColor: '', bladeCount: 4, hasSafetyGrille: true, hasSidePipeCover: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Service-Open Unit',
            values: { colorway: 'industrial_gray', accentColor: '', bladeCount: 3, hasSafetyGrille: false, hasSidePipeCover: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 6-Blade Commercial',
            values: { colorway: 'coastal_sage', accentColor: '', bladeCount: 6, hasSafetyGrille: true, hasSidePipeCover: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Cooling',
            values: { colorway: 'off_white_hvac', accentColor: '#00E5FF', bladeCount: 5, hasSafetyGrille: true, hasSidePipeCover: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Exposed Rotor Gray Unit',
            values: { colorway: 'industrial_gray', accentColor: '#FF9E2C', bladeCount: 4, hasSafetyGrille: false, hasSidePipeCover: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['rooftop_exhaust_vent', 'industrial_water_chiller', 'wall_junction_box', 'insulated_copper_pipe_run'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['off_white_hvac', 'industrial_gray', 'coastal_sage'], 'off_white_hvac');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 3, 6, 4);
    const hasSafetyGrille = options.hasSafetyGrille !== undefined ? Boolean(options.hasSafetyGrille) : true;
    const hasSidePipeCover = options.hasSidePipeCover !== undefined ? Boolean(options.hasSidePipeCover) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasSafetyGrille, hasSidePipeCover, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        off_white_hvac: { body: '#E6E2D8', trim: '#383F49', fan: '#2C333C', grille: '#B8C4D0', copper: '#D49452', rubber: '#23272E', glow: '#3FB950' },
        industrial_gray: { body: '#6D7784', trim: '#2E343D', fan: '#22272F', grille: '#C4CFD9', copper: '#D4A24C', rubber: '#1F2329', glow: '#FF9E2C' },
        coastal_sage: { body: '#8AA39B', trim: '#344240', fan: '#26302E', grille: '#CFD9D6', copper: '#C98A4B', rubber: '#222827', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.off_white_hvac;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        footH: 0.085 * S,
        cabW: 0.96 * S,
        cabH: 0.72 * S,
        cabD: 0.38 * S,
        cabBotY: 0.085 * S,
        cabCenterY: 0.085 * S + 0.36 * S,
        cabTopY: 0.085 * S + 0.72 * S,
        lidH: 0.048 * S,
        fanX: -0.13 * S,
        fanY: 0.085 * S + 0.36 * S,
        fanZ: 0.19 * S + 0.036 * S,
        rFan: 0.242 * S,
        rShroudIn: 0.268 * S,
        rShroudOut: 0.305 * S,
        rHub: 0.068 * S,
        rGauge: 0.056 * S,
        panelX: 0.305 * S,
        portYTop: 0.085 * S + 0.28 * S,
        portYBot: 0.085 * S + 0.15 * S
    });

    const matBody = makeMat('mat_ac_body', 'primary_surface', {
        color: pal.body, roughness: 0.46, metalness: 0.14, hdrMetalness: 0.26, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_ac_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.18, hdrMetalness: 0.36
    });
    const matFan = makeMat('mat_ac_fan', 'metal_hardware', {
        color: pal.fan, roughness: 0.34, metalness: 0.26, hdrMetalness: 0.48, aoAxis: 'radial_z'
    });
    const matGrille = makeMat('mat_ac_grille', 'metal_hardware', {
        color: pal.grille, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCopper = makeMat('mat_ac_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_ac_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matLed = makeMat('mat_ac_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.off_white_hvac;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ac_body) matByName.mat_ac_body.color.set(p.body);
        if (matByName.mat_ac_trim) matByName.mat_ac_trim.color.set(p.trim);
        if (matByName.mat_ac_fan) matByName.mat_ac_fan.color.set(p.fan);
        if (matByName.mat_ac_grille) matByName.mat_ac_grille.color.set(p.grille);
        if (matByName.mat_ac_copper) matByName.mat_ac_copper.color.set(p.copper);
        if (matByName.mat_ac_rubber) matByName.mat_ac_rubber.color.set(p.rubber);
        if (matByName.mat_ac_led) {
            matByName.mat_ac_led.color.set(g);
            setDayEmissive(matByName.mat_ac_led, g, 0.35);
            setNightEmissive(matByName.mat_ac_led, g, 1.65);
        }
    });

    // 1. Primary Base Rails & Vibration-Damping Rubber Feet
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.055 * S, L.cabD + 0.09 * S, 0.014 * S, 2, 2.5));
    const padGeo = makeRoundedBox(0.13 * S, 0.036 * S, 0.13 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`ac_foot_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matGrille));
        rail.position.set(sx * 0.33 * S, 0.062 * S, 0);
        animGroup.add(rail);
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`ac_rubber_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(sx * 0.33 * S, 0.018 * S, sz * (L.cabD * 0.42));
            animGroup.add(pad);
        }
    }
    railGeo.dispose();
    padGeo.dispose();

    // 2. Main Condenser Cabinet & Overhanging Ribbed Top Lid
    const cabinet = markNamedPart(makeMesh(
        'ac_main_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.028 * S, 2, 2.45)),
        matBody
    ));
    cabinet.position.set(0, L.cabCenterY, 0);
    animGroup.add(cabinet);

    const topLid = markNamedPart(makeMesh(
        'ac_top_lid',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.026 * S, L.lidH, L.cabD + 0.026 * S, 0.016 * S, 2, 2.5)),
        matBody
    ));
    topLid.position.set(0, L.cabTopY + L.lidH * 0.36, 0);
    animGroup.add(topLid);

    const topRibGeo = makeRoundedBox(L.cabW * 0.84, 0.016 * S, 0.042 * S, 0.006 * S, 1, 2.5);
    for (let i = -1; i <= 1; i++) {
        const rib = makeMesh(`ac_top_rib_${i + 2}`, topRibGeo, matGrille);
        rib.position.set(0, L.cabTopY + L.lidH * 0.86, i * 0.11 * S);
        animGroup.add(rib);
    }
    topRibGeo.dispose();

    const boltGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.012 * S], [0, 0.012 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`ac_top_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matGrille);
            bolt.position.set(sx * (L.cabW * 0.45), L.cabTopY + L.lidH * 0.84, sz * (L.cabD * 0.44));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 3. Front Recessed Fan Chamber & Bellmouth Shroud (+Z, Left-Offset)
    const chamberBackGeo = makeLatheProfile([
        [0, 0], [L.rShroudIn + 0.012 * S, 0], [L.rShroudIn + 0.012 * S, 0.012 * S], [0, 0.012 * S]
    ], 24);
    chamberBackGeo.rotateX(Math.PI * 0.5);
    const chamberBack = makeMesh('ac_fan_chamber_back', chamberBackGeo, matTrim);
    chamberBack.position.set(L.fanX, L.fanY, L.cabD * 0.5 + 0.002 * S);
    animGroup.add(chamberBack);
    chamberBackGeo.dispose();

    const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rShroudIn, -0.012 * S],
        [L.rShroudOut, -0.012 * S],
        [L.rShroudOut, 0.022 * S],
        [L.rShroudOut - 0.016 * S, 0.058 * S],
        [L.rShroudIn + 0.006 * S, 0.058 * S],
        [L.rShroudIn, 0.044 * S],
        [L.rShroudIn, -0.012 * S]
    ], 28));
    shroudGeo.rotateX(Math.PI * 0.5);
    const shroud = markNamedPart(makeMesh('ac_fan_shroud', shroudGeo, matTrim));
    shroud.position.set(L.fanX, L.fanY, L.cabD * 0.5 + 0.004 * S);
    animGroup.add(shroud);
    shroudGeo.dispose();

    // 4. Rotary Fan Assembly (Zeroed Rest Pose, Radial Z AO, Pure-Data idleMotion)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.fanX, L.fanY, L.fanZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.026 * S],
        [L.rHub, -0.026 * S],
        [L.rHub * 0.94, 0.014 * S],
        [L.rHub * 0.55, 0.028 * S],
        [0, 0.032 * S]
    ], 16);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('ac_fan_hub', hubGeo, matFan)));
    hubGeo.dispose();

    const bladePts = [
        [-0.026 * S, L.rHub * 0.72],
        [-0.068 * S, L.rFan * 0.58],
        [-0.056 * S, L.rFan * 0.96],
        [0.014 * S, L.rFan],
        [0.054 * S, L.rFan * 0.84],
        [0.036 * S, L.rFan * 0.45],
        [0.020 * S, L.rHub * 0.72]
    ];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.010 * S, 0.003 * S, { axis: 'z', bevelSegments: 1, cornerRadius: 0.012 * S });
    for (let b = 0; b < bladeCount; b++) {
        const ang = (b / bladeCount) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.name = `ac_blade_holder_${b + 1}`;
        bladeHolder.rotation.z = ang;
        const bladeMesh = makeMesh(`ac_fan_blade_${b + 1}`, bladeGeo, matFan);
        bladeMesh.rotation.y = 0.36;
        bladeHolder.add(bladeMesh);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // 5. Optional Concentric Wire Safety Grille (Structure Knob)
    if (hasSafetyGrille) {
        const grilleZ = L.cabD * 0.5 + 0.066 * S;
        for (let rIdx = 0; rIdx < 3; rIdx++) {
            const rRing = (0.095 + rIdx * 0.075) * S;
            const ringGeo = new THREE.TorusGeometry(rRing, 0.0065 * S, 8, 28);
            const ringMesh = makeMesh(`ac_grille_ring_${rIdx + 1}`, ringGeo, matGrille);
            ringMesh.position.set(L.fanX, L.fanY, grilleZ);
            animGroup.add(ringMesh);
            ringGeo.dispose();
        }
        const barGeo = makeRoundedBox(L.rShroudOut * 1.92, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.5);
        for (let c = 0; c < 2; c++) {
            const bar = makeMesh(`ac_grille_crossbar_${c + 1}`, barGeo, matGrille);
            bar.position.set(L.fanX, L.fanY, grilleZ + 0.006 * S);
            bar.rotation.z = c * Math.PI * 0.5;
            animGroup.add(bar);
        }
        barGeo.dispose();

        const capGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.042 * S, 0.014 * S], [0, 0.016 * S]], 16);
        capGeo.rotateX(Math.PI * 0.5);
        const cap = markNamedPart(makeMesh('ac_grille_center_cap', capGeo, matTrim));
        cap.position.set(L.fanX, L.fanY, grilleZ + 0.005 * S);
        animGroup.add(cap);
        capGeo.dispose();
    }

    // 6. Front Right Control Panel, Status LED, Nameplate Decal & Intake Ribs
    const ledBezel = makeMesh(
        'ac_control_led_bezel',
        makeRoundedBox(0.088 * S, 0.044 * S, 0.020 * S, 0.008 * S, 1, 2.5),
        matTrim
    );
    ledBezel.position.set(L.panelX, L.cabBotY + 0.58 * S, L.cabD * 0.5 + 0.006 * S);
    animGroup.add(ledBezel);

    const ledMesh = markNamedPart(makeMesh(
        'ac_control_led',
        makeRoundedBox(0.056 * S, 0.018 * S, 0.012 * S, 0.005 * S, 1, 2.5),
        matLed,
        false
    ));
    ledMesh.position.set(L.panelX, L.cabBotY + 0.58 * S, L.cabD * 0.5 + 0.015 * S);
    animGroup.add(ledMesh);

    const matNameplate = makeCanvasDecal('mat_ac_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AERO-COOL', w * 0.5, 76, w - 36);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('INVERTER 24K', w * 0.5, 118, w - 36);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(28, 146, w - 56, 36);
        ctx2d.fillStyle = '#14181F';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('CAUTION: FAN', w * 0.5, 172, w - 68);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = '18px monospace';
        ctx2d.fillText('R-32  240V 50Hz', w * 0.5, 220, w - 36);
    }, { width: 256, height: 256, roughness: 0.35, metalness: 0.15 });
    mountSurfaceDecal('ac_nameplate_decal', cabinet, matNameplate, [0.22 * S, 0.18 * S], {
        face: '+z',
        offsetUV: [L.panelX, 0.05 * S],
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    const frontRibGeo = makeRoundedBox(0.22 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const rib = makeMesh(`ac_front_rib_${i + 1}`, frontRibGeo, matTrim);
        rib.position.set(L.panelX, L.cabBotY + 0.13 * S + i * 0.044 * S, L.cabD * 0.5 + 0.006 * S);
        animGroup.add(rib);
    }
    frontRibGeo.dispose();

    // 7. Right Flank (+X): Refrigerant Service Valves, Pressure Gauge & Optional Insulated Pipe Manifold
    const valveGeo = makeLatheProfile([
        [0.018 * S, 0], [0.036 * S, 0], [0.036 * S, 0.024 * S],
        [0.026 * S, 0.024 * S], [0.026 * S, 0.072 * S], [0.018 * S, 0.072 * S]
    ], 12);
    const valveA = markNamedPart(makeMesh('ac_valve_port_a', valveGeo, matCopper));
    valveA.rotation.z = -Math.PI * 0.5;
    valveA.position.set(L.cabW * 0.5 - 0.010 * S, L.portYTop, -0.05 * S);
    const valveB = markNamedPart(makeMesh('ac_valve_port_b', valveGeo, matCopper));
    valveB.rotation.z = -Math.PI * 0.5;
    valveB.position.set(L.cabW * 0.5 - 0.010 * S, L.portYBot, -0.05 * S);
    animGroup.add(valveA, valveB);
    valveGeo.dispose();

    const gaugeGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.032 * S], [L.rGauge * 0.92, 0.036 * S], [0, 0.036 * S]
    ], 18);
    gaugeGeo.rotateZ(-Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('ac_gauge_body', gaugeGeo, matCopper));
    gaugeBody.position.set(L.cabW * 0.5 - 0.008 * S, L.cabBotY + 0.46 * S, 0.02 * S);
    animGroup.add(gaugeBody);
    gaugeGeo.dispose();

    const matGauge = makeCanvasDecal('mat_ac_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#252B34';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.8, Math.PI * 1.65); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 1.68, Math.PI * 2.15); ctx2d.stroke();
        ctx2d.strokeStyle = '#181C24';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65
    });
    mountSurfaceDecal('ac_gauge_decal', gaugeBody, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+x',
        shape: 'circle',
        surfaceOffset: 0.004 * S,
        parent: animGroup
    });

    const handleMesh = makeMesh(
        'ac_side_handle_r',
        makeRoundedBox(0.024 * S, 0.036 * S, 0.14 * S, 0.008 * S, 1, 2.5),
        matTrim
    );
    handleMesh.position.set(L.cabW * 0.5 + 0.006 * S, L.cabBotY + 0.60 * S, 0);
    animGroup.add(handleMesh);

    if (hasSidePipeCover) {
        const valveCover = markNamedPart(makeMesh(
            'ac_valve_cover_hood',
            bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.24 * S, 0.18 * S, 0.016 * S, 2, 2.5)),
            matTrim
        ));
        valveCover.position.set(L.cabW * 0.5 + 0.034 * S, L.cabBotY + 0.22 * S, 0.04 * S);
        animGroup.add(valveCover);

        const pipePts1 = [
            [L.cabW * 0.5 + 0.045 * S, L.portYTop, -0.05 * S],
            [L.cabW * 0.5 + 0.115 * S, L.portYTop, -0.05 * S],
            [L.cabW * 0.5 + 0.125 * S, L.cabBotY + 0.05 * S, -0.09 * S],
            [L.cabW * 0.5 + 0.125 * S, 0.025 * S, -0.15 * S]
        ];
        const pipePts2 = [
            [L.cabW * 0.5 + 0.045 * S, L.portYBot, -0.05 * S],
            [L.cabW * 0.5 + 0.092 * S, L.portYBot, -0.05 * S],
            [L.cabW * 0.5 + 0.095 * S, L.cabBotY + 0.03 * S, -0.11 * S],
            [L.cabW * 0.5 + 0.095 * S, 0.025 * S, -0.17 * S]
        ];
        animGroup.add(markNamedPart(makeMesh('ac_insulated_pipe_suction', makeTaperedTube(pipePts1, 0.022 * S, 16, 10), matRubber)));
        animGroup.add(makeMesh('ac_insulated_pipe_liquid', makeTaperedTube(pipePts2, 0.016 * S, 16, 10), matCopper));

        makeStrutBetween(
            'ac_pipe_clamp_strut',
            [L.cabW * 0.5 - 0.005 * S, L.cabBotY + 0.09 * S, -0.10 * S],
            [L.cabW * 0.5 + 0.130 * S, L.cabBotY + 0.09 * S, -0.10 * S],
            0.010 * S,
            matGrille,
            { parent: animGroup }
        );
    }

    // 8. Back (-Z) & Left (-X) Condenser Heat-Exchanger Coil Fins (back_34 Polish)
    const coilBack = makeMesh(
        'ac_rear_coil_back',
        makeRoundedBox(L.cabW * 0.78, L.cabH * 0.78, 0.018 * S, 0.006 * S, 1, 2.5),
        matTrim
    );
    coilBack.position.set(-0.04 * S, L.cabCenterY, -L.cabD * 0.5 - 0.004 * S);
    animGroup.add(coilBack);

    const rearFinGeo = makeRoundedBox(L.cabW * 0.74, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.5);
    for (let f = 0; f < 6; f++) {
        const fin = makeMesh(`ac_rear_fin_${f + 1}`, rearFinGeo, matGrille);
        fin.position.set(-0.04 * S, L.cabBotY + 0.14 * S + f * 0.088 * S, -L.cabD * 0.5 - 0.015 * S);
        animGroup.add(fin);
    }
    rearFinGeo.dispose();

    const rearBarGeo = makeRoundedBox(0.014 * S, L.cabH * 0.74, 0.014 * S, 0.004 * S, 1, 2.5);
    for (let v = -1; v <= 1; v++) {
        const vBar = makeMesh(`ac_rear_guard_bar_${v + 2}`, rearBarGeo, matTrim);
        vBar.position.set(-0.04 * S + v * 0.24 * S, L.cabCenterY, -L.cabD * 0.5 - 0.024 * S);
        animGroup.add(vBar);
    }
    rearBarGeo.dispose();

    const sideLouverGeo = makeRoundedBox(0.022 * S, 0.020 * S, L.cabD * 0.66, 0.005 * S, 1, 2.5);
    for (let s = 0; s < 5; s++) {
        const lv = makeMesh(`ac_side_louver_${s + 1}`, sideLouverGeo, matTrim);
        lv.position.set(-L.cabW * 0.5 - 0.006 * S, L.cabBotY + 0.16 * S + s * 0.098 * S, 0);
        lv.rotation.z = 0.24;
        animGroup.add(lv);
    }
    sideLouverGeo.dispose();

    const drainGeo = makeLatheProfile([[0.010 * S, 0], [0.018 * S, 0], [0.018 * S, 0.045 * S], [0.010 * S, 0.045 * S]], 10);
    drainGeo.rotateX(-Math.PI * 0.5);
    const drainStub = makeMesh('ac_drain_stub', drainGeo, matRubber);
    drainStub.position.set(0.32 * S, L.cabBotY + 0.04 * S, -L.cabD * 0.5 + 0.005 * S);
    animGroup.add(drainStub);
    drainGeo.dispose();

    // 9. Standard Pipe Ports & Analytical Collider
    addSocket('port_a', animGroup, [L.cabW * 0.5 + 0.062 * S, L.portYTop, -0.05 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.cabW * 0.5 + 0.062 * S, L.portYBot, -0.05 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_ac_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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