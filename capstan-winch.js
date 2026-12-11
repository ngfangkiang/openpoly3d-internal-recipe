// Asset: capstan_winch | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'capstan_winch',
    name: 'Capstan Winch',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'winch_hauling'],
    sceneTags: ['capstan', 'winch', 'machinery', 'factory', 'harbor', 'industrial', 'rotary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harbor_iron', options: ['harbor_iron', 'brass_maritime', 'safety_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        whelpCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 10, step: 2 },
        drumHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasCapstanBars: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Harbor Iron Capstan',
            values: { colorway: 'harbor_iron', accentColor: '', whelpCount: 8, drumHeight: 1.0, hasCapstanBars: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Deck Winch',
            values: { colorway: 'safety_yellow', accentColor: '', whelpCount: 6, drumHeight: 0.85, hasCapstanBars: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Maritime Capstan',
            values: { colorway: 'brass_maritime', accentColor: '', whelpCount: 10, drumHeight: 1.2, hasCapstanBars: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Dock Active',
            values: { colorway: 'harbor_iron', accentColor: '#00E5FF', whelpCount: 8, drumHeight: 1.05, hasCapstanBars: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Motorized Barless Winch',
            values: { colorway: 'safety_yellow', accentColor: '#FF9E2C', whelpCount: 10, drumHeight: 0.95, hasCapstanBars: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['anchor_windlass_winch', 'dockside_jib_crane', 'hydraulic_bollard_clamp', 'steam_bilge_pump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harbor_iron', 'brass_maritime', 'safety_yellow'], 'harbor_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const whelpCount = clampInt(options.whelpCount, 6, 10, 8);
    const drumHeight = clamp(options.drumHeight, 0.85, 1.2, 1.0);
    const hasCapstanBars = options.hasCapstanBars !== undefined ? Boolean(options.hasCapstanBars) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, whelpCount, drumHeight, hasCapstanBars, nightMode, scale: S });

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
        harbor_iron: { housing: '#384352', drum: '#B8C4D0', brass: '#D4A24C', base: '#252A33', rope: '#C9A875', wood: '#8B5E38', glow: '#FF9E2C' },
        brass_maritime: { housing: '#2E3B46', drum: '#D4A24C', brass: '#E2BA6C', base: '#22262E', rope: '#D4B684', wood: '#6E4726', glow: '#00E5FF' },
        safety_yellow: { housing: '#D69E2E', drum: '#8D99A6', brass: '#3A414A', base: '#23272F', rope: '#C8B088', wood: '#7D5330', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.harbor_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const drumHVal = 0.84 * drumHeight * S;
    const L = strictLayout({
        S,
        whelpCount,
        drumHeight,
        hasCapstanBars,
        baseW: 1.34 * S,
        baseH: 0.14 * S,
        baseD: 1.18 * S,
        flangeH: 0.08 * S,
        rFlange: 0.36 * S,
        drumBaseY: 0.20 * S,
        drumH: drumHVal,
        rDrumBase: 0.30 * S,
        rDrumWaist: 0.185 * S,
        rDrumHead: 0.275 * S,
        rRatchet: 0.315 * S,
        barLocalY: drumHVal - 0.105 * S,
        rBar: 0.032 * S,
        barLen: 0.44 * S,
        motorX: -0.50 * S,
        motorZ: -0.08 * S,
        rGauge: 0.085 * S,
        fairleadZ: 0.44 * S,
        rRoller: 0.055 * S,
        ctrlX: 0.45 * S,
        ctrlZ: -0.34 * S
    });

    const matBase = makeMat('mat_cap_base', 'stone_mineral', {
        color: pal.base, roughness: 0.86, metalness: 0.06, microKind: 'rubber'
    });
    const matHousing = makeMat('mat_cap_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matBrassStatic = makeMat('mat_cap_brass_static', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDrum = makeMat('mat_cap_drum', 'metal_hardware', {
        color: pal.drum, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBrassSpin = makeMat('mat_cap_brass_spin', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRatchet = makeMat('mat_cap_ratchet', 'metal_hardware', {
        color: '#3A414A', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_y'
    });
    const matRopeSpin = makeMat('mat_cap_rope_spin', 'cloth_accent', {
        color: pal.rope, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket', aoAxis: 'radial_y'
    });
    const matRopeStatic = makeMat('mat_cap_rope_static', 'cloth_accent', {
        color: pal.rope, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBarWood = makeMat('mat_cap_bar_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood', aoAxis: 'radial_y'
    });
    const matBeacon = makeMat('mat_cap_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harbor_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cap_base) matByName.mat_cap_base.color.set(p.base);
        if (matByName.mat_cap_housing) matByName.mat_cap_housing.color.set(p.housing);
        if (matByName.mat_cap_brass_static) matByName.mat_cap_brass_static.color.set(p.brass);
        if (matByName.mat_cap_drum) matByName.mat_cap_drum.color.set(p.drum);
        if (matByName.mat_cap_brass_spin) matByName.mat_cap_brass_spin.color.set(p.brass);
        if (matByName.mat_cap_rope_spin) matByName.mat_cap_rope_spin.color.set(p.rope);
        if (matByName.mat_cap_rope_static) matByName.mat_cap_rope_static.color.set(p.rope);
        if (matByName.mat_cap_bar_wood) matByName.mat_cap_bar_wood.color.set(p.wood);
        if (matByName.mat_cap_beacon) {
            matByName.mat_cap_beacon.color.set(g);
            setDayEmissive(matByName.mat_cap_beacon, g, 0.30);
            setNightEmissive(matByName.mat_cap_beacon, g, 1.55);
        }
    });

    // 1. Primary Deck Plinth & Bolted Base Flange
    const basePlinth = markNamedPart(makeMesh(
        'capstan_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const flangeProfile = [
        [0, 0],
        [L.rFlange, 0],
        [L.rFlange, L.flangeH * 0.55],
        [L.rFlange * 0.88, L.flangeH],
        [0, L.flangeH]
    ];
    const baseFlange = markNamedPart(makeMesh('capstan_base_flange', makeLatheProfile(flangeProfile, 20), matHousing));
    baseFlange.position.set(0, L.baseH - 0.01 * S, 0);
    animGroup.add(baseFlange);

    const padGeo = makeRoundedBox(0.20 * S, 0.036 * S, 0.20 * S, 0.010 * S, 1, 2.5);
    const cornerBoltGeo = makeLatheProfile([[0, 0], [0.030 * S, 0], [0.030 * S, 0.032 * S], [0.022 * S, 0.042 * S], [0, 0.042 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`capstan_corner_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matHousing);
            pad.position.set(sx * (L.baseW * 0.41), L.baseH + 0.010 * S, sz * (L.baseD * 0.40));
            animGroup.add(pad);
            const bolt = makeMesh(`capstan_corner_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBoltGeo, matBrassStatic);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.024 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    cornerBoltGeo.dispose();

    const ringBoltGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.028 * S], [0, 0.034 * S]], 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rB = L.rFlange * 0.91;
        const rBolt = makeMesh(`capstan_flange_bolt_${i + 1}`, ringBoltGeo, matBrassStatic);
        rBolt.position.set(Math.cos(ang) * rB, L.baseH + L.flangeH * 0.48, Math.sin(ang) * rB);
        animGroup.add(rBolt);
    }
    ringBoltGeo.dispose();

    // 2. Vertical Spinning Capstan Drum (rotor_pivot, Y-axis continuous spin)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.drumBaseY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(16, L.rRatchet, L.rRatchet * 0.84, 0.48), 0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    ratchetGeo.rotateX(Math.PI * 0.5);
    const ratchetGear = markNamedPart(makeMesh('capstan_ratchet_gear', ratchetGeo, matRatchet));
    ratchetGear.position.set(0, 0.042 * S, 0);
    rotorPivot.add(ratchetGear);
    ratchetGeo.dispose();

    const barrelProfile = [
        [0, 0],
        [L.rDrumBase * 0.96, 0],
        [L.rDrumBase, 0.07 * S],
        [L.rDrumBase * 0.90, 0.14 * S],
        [L.rDrumWaist * 1.18, L.drumH * 0.28],
        [L.rDrumWaist, L.drumH * 0.48],
        [L.rDrumWaist * 1.12, L.drumH * 0.66],
        [L.rDrumHead * 0.92, L.drumH * 0.78],
        [L.rDrumHead, L.drumH * 0.83],
        [L.rDrumHead, L.drumH * 0.94],
        [L.rDrumHead * 0.84, L.drumH],
        [0, L.drumH + 0.032 * S]
    ];
    const drumBarrel = markNamedPart(makeMesh('capstan_drum_barrel', makeLatheProfile(barrelProfile, 24), matDrum));
    rotorPivot.add(drumBarrel);

    const crownNutGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.095 * S, 0.032 * S],
        [0.068 * S, 0.058 * S],
        [0, 0.068 * S]
    ], 12);
    const crownNut = makeMesh('capstan_crown_cap', crownNutGeo, matBrassSpin);
    crownNut.position.set(0, L.drumH + 0.018 * S, 0);
    rotorPivot.add(crownNut);
    crownNutGeo.dispose();

    const whelpH = L.drumH * 0.52;
    const whelpGeo = makeRoundedBox(0.036 * S, whelpH, 0.046 * S, 0.008 * S, 1, 2.5);
    for (let w = 0; w < L.whelpCount; w++) {
        const ang = (w / L.whelpCount) * Math.PI * 2;
        const whelp = makeMesh(`capstan_whelp_${w + 1}`, whelpGeo, matBrassSpin);
        const rW = L.rDrumWaist + 0.016 * S;
        whelp.position.set(Math.sin(ang) * rW, L.drumH * 0.46, Math.cos(ang) * rW);
        whelp.rotation.y = ang;
        rotorPivot.add(whelp);
    }
    whelpGeo.dispose();

    const ropeY0 = L.drumH * 0.24;
    const ropeY1 = L.drumH * 0.66;
    const ropeCoilGeo = wrapRibbonOnSurface(
        (_y, t) => L.rDrumWaist + 0.024 * S + 0.028 * S * Math.pow(2 * t - 1, 2),
        ropeY0,
        ropeY1,
        { turns: 4, samples: 84, thickness: 0.032 * S, width: 0.036 * S, embed: 0.006 * S, profile: 'round' }
    );
    const ropeCoil = markNamedPart(makeMesh('capstan_rope_coil', ropeCoilGeo, matRopeSpin));
    rotorPivot.add(ropeCoil);
    ropeCoilGeo.dispose();

    const socketGeo = makeRoundedBox(0.088 * S, 0.088 * S, 0.056 * S, 0.010 * S, 1, 2.5);
    const barProfile = [
        [0, 0],
        [L.rBar * 0.92, 0],
        [L.rBar, L.barLen * 0.22],
        [L.rBar * 0.86, L.barLen * 0.82],
        [L.rBar * 0.72, L.barLen],
        [0, L.barLen + 0.014 * S]
    ];
    const barGeo = makeLatheProfile(barProfile, 10);
    barGeo.rotateX(Math.PI * 0.5);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rBar * 1.06, 0],
        [L.rBar * 1.06, 0.055 * S],
        [0, 0.055 * S]
    ], 10);
    ferruleGeo.rotateX(Math.PI * 0.5);

    for (let b = 0; b < 4; b++) {
        const ang = (b / 4) * Math.PI * 2 + Math.PI * 0.25;
        const dirX = Math.sin(ang);
        const dirZ = Math.cos(ang);
        const sock = makeMesh(`capstan_pigeonhole_${b + 1}`, socketGeo, matRatchet);
        sock.position.set(dirX * (L.rDrumHead - 0.012 * S), L.barLocalY, dirZ * (L.rDrumHead - 0.012 * S));
        sock.rotation.y = ang;
        rotorPivot.add(sock);

        if (L.hasCapstanBars) {
            const bar = makeMesh(`capstan_bar_${b + 1}`, barGeo, matBarWood);
            bar.position.set(dirX * (L.rDrumHead - 0.03 * S), L.barLocalY, dirZ * (L.rDrumHead - 0.03 * S));
            bar.rotation.y = ang;
            rotorPivot.add(bar);

            const fer = makeMesh(`capstan_bar_ferrule_${b + 1}`, ferruleGeo, matBrassSpin);
            fer.position.set(dirX * (L.rDrumHead + L.barLen - 0.075 * S), L.barLocalY, dirZ * (L.rDrumHead + L.barLen - 0.075 * S));
            fer.rotation.y = ang;
            rotorPivot.add(fer);
        }
    }
    socketGeo.dispose();
    barGeo.dispose();
    ferruleGeo.dispose();

    // 3. Ratchet Pawl Dog & Side Drive Motor / Gearbox (-X side, strictly below bar sweep plane)
    const pawlBase = makeMesh('capstan_pawl_bracket', makeRoundedBox(0.12 * S, 0.11 * S, 0.14 * S, 0.014 * S, 1, 2.5), matHousing);
    pawlBase.position.set(0.36 * S, L.baseH + 0.048 * S, 0.16 * S);
    const pawlArm = makeMesh('capstan_pawl_dog', makeRoundedBox(0.11 * S, 0.042 * S, 0.056 * S, 0.008 * S, 1, 2.5), matBrassStatic);
    pawlArm.position.set(0.33 * S, L.baseH + 0.095 * S, 0.13 * S);
    pawlArm.rotation.y = -0.45;
    animGroup.add(pawlBase, pawlArm);

    const gearboxBridge = makeMesh('capstan_gearbox_bridge', makeRoundedBox(0.42 * S, 0.08 * S, 0.24 * S, 0.016 * S, 1, 2.5), matHousing);
    gearboxBridge.position.set(-0.26 * S, L.baseH + 0.032 * S, L.motorZ);
    animGroup.add(gearboxBridge);

    const motorHousing = markNamedPart(makeMesh(
        'capstan_motor_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, 0.42 * S, 0.032 * S, 2, 2.55)),
        matHousing
    ));
    motorHousing.position.set(L.motorX, L.baseH + 0.165 * S, L.motorZ);
    animGroup.add(motorHousing);

    const endbellGeo = makeLatheProfile([
        [0, 0],
        [0.125 * S, 0],
        [0.125 * S, 0.09 * S],
        [0.105 * S, 0.13 * S],
        [0, 0.145 * S]
    ], 14);
    endbellGeo.rotateX(-Math.PI * 0.5);
    const motorEndbell = makeMesh('capstan_motor_endbell', endbellGeo, matHousing);
    motorEndbell.position.set(L.motorX, L.baseH + 0.175 * S, L.motorZ - 0.20 * S);
    animGroup.add(motorEndbell);
    endbellGeo.dispose();

    const finGeo = makeRoundedBox(0.032 * S, 0.034 * S, 0.32 * S, 0.007 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`capstan_motor_fin_${f + 1}`, finGeo, matBrassStatic);
        fin.position.set(L.motorX - 0.075 * S + f * 0.075 * S, L.baseH + 0.342 * S, L.motorZ);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Circular Pressure Gauge on +Z face of Motor Housing
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge, 0],
        [L.rGauge, 0.045 * S],
        [0, 0.045 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('capstan_gauge_housing', gaugeBodyGeo, matBrassStatic));
    gaugeBody.position.set(L.motorX, L.baseH + 0.215 * S, L.motorZ + 0.205 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGauge = makeCanvasDecal('mat_capstan_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#171C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let k = 0; k < 9; k++) {
            const a = Math.PI * 0.75 + (k / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = k >= 6 ? '#FF4D4F' : '#DCE4EC';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.28, h * 0.5 + Math.sin(a) * h * 0.28);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.37, h * 0.5 + Math.sin(a) * h * 0.37);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    mountSurfaceDecal('capstan_pressure_gauge', gaugeBody, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const matSpecPlate = makeCanvasDecal('mat_capstan_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAPSTAN 12T', w * 0.5, h * 0.46, w * 0.82);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('MAX LOAD 120 KN', w * 0.5, h * 0.78, w * 0.82);
    }, { width: 256, height: 128 });
    mountSurfaceDecal('capstan_spec_plate', motorHousing, matSpecPlate, [0.22 * S, 0.11 * S], {
        face: '-x',
        offsetUV: [0, 0.02 * S],
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // 4. Front Hawser Fairlead Roller (+Z) & Emerging Rope Lead
    const cheekGeo = makeRoundedBox(0.052 * S, 0.22 * S, 0.14 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`capstan_fairlead_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matHousing);
        cheek.position.set(sgn * 0.13 * S, L.baseH + 0.10 * S, L.fairleadZ);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const rollerGeo = makeLatheProfile([
        [0, -0.11 * S],
        [L.rRoller * 1.18, -0.11 * S],
        [L.rRoller * 1.18, -0.075 * S],
        [L.rRoller, -0.05 * S],
        [L.rRoller, 0.05 * S],
        [L.rRoller * 1.18, 0.075 * S],
        [L.rRoller * 1.18, 0.11 * S],
        [0, 0.11 * S]
    ], 16);
    rollerGeo.rotateZ(Math.PI * 0.5);
    const fairleadRoller = markNamedPart(makeMesh('capstan_fairlead_roller', rollerGeo, matBrassStatic));
    fairleadRoller.position.set(0, L.baseH + 0.12 * S, L.fairleadZ);
    animGroup.add(fairleadRoller);
    rollerGeo.dispose();

    const ropeLeadPts = [
        [L.rDrumWaist * 0.88, L.drumBaseY + ropeY0 + 0.02 * S, 0.08 * S],
        [0.09 * S, L.baseH + 0.21 * S, 0.29 * S],
        [0.0, L.baseH + 0.195 * S, L.fairleadZ + 0.02 * S],
        [0.0, L.baseH + 0.13 * S, L.fairleadZ + 0.16 * S]
    ];
    const ropeLead = makeMesh('capstan_rope_lead', makeTaperedTube(ropeLeadPts, 0.022 * S, 18, 8), matRopeStatic);
    animGroup.add(ropeLead);

    // 5. Rear Control Pedestal, Brake Lever & Status Beacon (+X, -Z, strictly below bar sweep)
    const ctrlPedestal = markNamedPart(makeMesh(
        'capstan_ctrl_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.24 * S, 0.026 * S, 2, 2.5)),
        matHousing
    ));
    ctrlPedestal.position.set(L.ctrlX, L.baseH + 0.165 * S, L.ctrlZ);
    animGroup.add(ctrlPedestal);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.ctrlX + 0.04 * S, L.baseH + 0.33 * S, L.ctrlZ], {
        role: 'brake_lever',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 35] }
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0.22, 0, 0] });
    const leverStem = makeMesh('capstan_lever_stem', makeRoundedBox(0.026 * S, 0.17 * S, 0.026 * S, 0.006 * S, 1, 2.5), matBrassStatic);
    leverStem.position.set(0, 0.08 * S, 0);
    const leverGrip = makeMesh('capstan_lever_grip', new THREE.SphereGeometry(0.036 * S, 10, 8), matBase);
    leverGrip.position.set(0, 0.17 * S, 0);
    leverOffset.add(leverStem, leverGrip);

    const beaconBase = makeMesh(
        'capstan_beacon_base',
        makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.032 * S], [0.044 * S, 0.048 * S], [0, 0.048 * S]], 12),
        matBrassStatic
    );
    beaconBase.position.set(L.ctrlX - 0.05 * S, L.baseH + 0.33 * S, L.ctrlZ - 0.04 * S);
    const beaconLens = markNamedPart(makeMesh('capstan_status_beacon', new THREE.SphereGeometry(0.046 * S, 10, 8), matBeacon, false));
    beaconLens.position.set(L.ctrlX - 0.05 * S, L.baseH + 0.39 * S, L.ctrlZ - 0.04 * S);
    animGroup.add(beaconBase, beaconLens);

    // 6. Standard Hydraulic / Power Pipe Flanges & Sockets
    const pipeFlangeGeo = makeLatheProfile([
        [0.055 * S, 0],
        [0.105 * S, 0],
        [0.105 * S, 0.032 * S],
        [0.078 * S, 0.032 * S],
        [0.078 * S, 0.12 * S],
        [0.055 * S, 0.12 * S]
    ], 14);
    const portL = makeMesh('capstan_pipe_port_a', pipeFlangeGeo, matBrassStatic);
    portL.rotation.z = Math.PI * 0.5;
    portL.position.set(L.motorX - 0.13 * S, L.baseH + 0.15 * S, L.motorZ);
    const portR = makeMesh('capstan_pipe_port_b', pipeFlangeGeo, matBrassStatic);
    portR.rotation.z = -Math.PI * 0.5;
    portR.position.set(L.ctrlX + 0.11 * S, L.baseH + 0.15 * S, L.ctrlZ);
    animGroup.add(portL, portR);
    pipeFlangeGeo.dispose();

    addSocket('port_a', animGroup, [L.motorX - 0.25 * S, L.baseH + 0.15 * S, L.motorZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.ctrlX + 0.23 * S, L.baseH + 0.15 * S, L.ctrlZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    // 7. Analytical Colliders
    addAutoCollider([basePlinth, motorHousing, ctrlPedestal, fairleadRoller], {
        name: 'col_capstan_base',
        type: 'box',
        parentNode: animGroup,
        layer: 'mechanism'
    });
    addAutoCollider(rotorPivot, {
        name: 'col_capstan_drum',
        type: 'capsule',
        axis: 'y',
        parentNode: rotorPivot,
        layer: 'mechanism'
    });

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