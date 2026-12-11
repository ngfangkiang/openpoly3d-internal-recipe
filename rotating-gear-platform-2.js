// Asset: rotating_gear_platform | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Concentric Y-axis rotating gear deck (radial_y AO), meshing counter-rotating pinion, pressure gauge & pipe ports

export const meta = {
    id: 'rotating_gear_platform',
    name: 'Rotating Gear Platform',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'standable_platform', 'pipe_ports'],
    sceneTags: ['gear', 'platform', 'rotating', 'turntable', 'factory', 'machinery', 'steampunk'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'factory_brass', options: ['factory_brass', 'hazard_steel', 'clockwork_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 14, min: 10, max: 18, step: 2 },
        spokeCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasDriveConsole: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Factory Brass Turntable', values: { colorway: 'factory_brass', accentColor: '', teethCount: 14, spokeCount: 6, hasDriveConsole: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Standalone Gear', values: { colorway: 'hazard_steel', accentColor: '', teethCount: 10, spokeCount: 4, hasDriveConsole: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 18-Tooth Drive Deck', values: { colorway: 'clockwork_copper', accentColor: '', teethCount: 18, spokeCount: 8, hasDriveConsole: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Shift Active Deck', values: { colorway: 'factory_brass', accentColor: '#00E5FF', teethCount: 16, spokeCount: 6, hasDriveConsole: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Steel Rotor Deck', values: { colorway: 'hazard_steel', accentColor: '#FF9E2C', teethCount: 12, spokeCount: 6, hasDriveConsole: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['steam_pressure_valve_manifold', 'industrial_conveyor_bridge', 'clockwork_piston_lift', 'factory_control_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['factory_brass', 'hazard_steel', 'clockwork_copper'], 'factory_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 10, 18, 14);
    const spokeCount = clampInt(options.spokeCount, 4, 8, 6);
    const hasDriveConsole = options.hasDriveConsole !== undefined ? Boolean(options.hasDriveConsole) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, spokeCount, hasDriveConsole, nightMode, scale: S });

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
        factory_brass: { housing: '#3A414A', gear: '#D4A24C', deck: '#525964', trim: '#C87D28', base: '#252932', glow: '#FF9E2C' },
        hazard_steel: { housing: '#434C59', gear: '#B8C4D0', deck: '#3B424D', trim: '#D99B26', base: '#1E222A', glow: '#FF3B6B' },
        clockwork_copper: { housing: '#38302E', gear: '#C8754B', deck: '#4B4442', trim: '#D4A24C', base: '#232022', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.factory_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        teethCount,
        spokeCount,
        hasDriveConsole,
        baseH: 0.18 * S,
        rBase: 1.02 * S,
        pedestalH: 0.34 * S,
        rPedestal: 0.42 * S,
        gearY: 0.52 * S,
        gearThick: 0.18 * S,
        rGearOuter: 1.12 * S,
        rGearInner: 0.94 * S,
        rDeck: 0.88 * S,
        rHub: 0.25 * S,
        rPinion: 0.27 * S,
        pinionX: 1.34 * S,
        consoleX: 1.54 * S,
        portY: 0.30 * S
    });

    const matBase = makeMat('mat_gear_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04 });
    const matRubber = makeMat('mat_gear_rubber', 'secondary_trim', { color: '#22262C', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matHousing = makeMat('mat_gear_housing', 'metal_hardware', { color: pal.housing, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines' });
    const matDeck = makeMat('mat_gear_deck', 'primary_surface', { color: pal.deck, roughness: 0.48, metalness: 0.44, hdrMetalness: 0.78, aoAxis: 'radial_y', microKind: 'knurled_grip' });
    const matGear = makeMat('mat_gear_metal', 'metal_hardware', { color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matTrim = makeMat('mat_gear_trim', 'secondary_trim', { color: pal.trim, roughness: 0.36, metalness: 0.32, hdrMetalness: 0.68, aoAxis: 'radial_y' });
    const matGlow = makeMat('mat_gear_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.factory_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gear_base) matByName.mat_gear_base.color.set(p.base);
        if (matByName.mat_gear_housing) matByName.mat_gear_housing.color.set(p.housing);
        if (matByName.mat_gear_deck) matByName.mat_gear_deck.color.set(p.deck);
        if (matByName.mat_gear_metal) matByName.mat_gear_metal.color.set(p.gear);
        if (matByName.mat_gear_trim) matByName.mat_gear_trim.color.set(p.trim);
        if (matByName.mat_gear_beacon) {
            matByName.mat_gear_beacon.color.set(g);
            setDayEmissive(matByName.mat_gear_beacon, g, 0.28);
            setNightEmissive(matByName.mat_gear_beacon, g, 1.55);
        }
    });

    // 1. Static Foundation Plinth & Bearing Pedestal
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, L.baseH * 0.62],
        [L.rBase * 0.94, L.baseH],
        [0, L.baseH]
    ], 16);
    const plinthMesh = markNamedPart(makeMesh('platform_base_plinth', plinthGeo, matBase));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footPadGeo = makeRoundedBox(0.26 * S, 0.08 * S, 0.26 * S, 0.016 * S, 2, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.036 * S], [0.032 * S, 0.048 * S], [0, 0.048 * S]], 6);
    const bumperGeo = makeRoundedBox(0.14 * S, 0.065 * S, 0.08 * S, 0.016 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const fx = Math.cos(ang) * (L.rBase * 0.90);
        const fz = Math.sin(ang) * (L.rBase * 0.90);
        const pad = makeMesh(`base_foot_pad_${i + 1}`, footPadGeo, matHousing);
        pad.position.set(fx, 0.042 * S, fz);
        pad.rotation.y = -ang;
        animGroup.add(pad);

        const bolt = makeMesh(`base_anchor_bolt_${i + 1}`, boltGeo, matGear);
        bolt.position.set(fx, 0.075 * S, fz);
        animGroup.add(bolt);

        const bx = Math.cos(ang) * (L.rBase * 1.01);
        const bz = Math.sin(ang) * (L.rBase * 1.01);
        const bumper = makeMesh(`base_rubber_bumper_${i + 1}`, bumperGeo, matRubber);
        bumper.position.set(bx, 0.045 * S, bz);
        bumper.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(bumper);
    }
    footPadGeo.dispose();
    boltGeo.dispose();
    bumperGeo.dispose();

    const pedGeo = makeLatheProfile([
        [0, L.baseH - 0.02 * S],
        [L.rPedestal * 1.18, L.baseH - 0.02 * S],
        [L.rPedestal * 1.18, L.baseH + 0.06 * S],
        [L.rPedestal, L.baseH + 0.09 * S],
        [L.rPedestal * 0.92, L.gearY - 0.14 * S],
        [L.rPedestal * 1.12, L.gearY - 0.11 * S],
        [L.rPedestal * 1.12, L.gearY - 0.05 * S],
        [L.rPedestal * 0.72, L.gearY - 0.05 * S],
        [L.rPedestal * 0.72, L.gearY + 0.04 * S],
        [0, L.gearY + 0.04 * S]
    ], 20);
    const pedMesh = markNamedPart(makeMesh('pedestal_bearing_column', pedGeo, matHousing));
    animGroup.add(pedMesh);
    pedGeo.dispose();

    const slewRingGeo = makeLatheProfile([
        [L.rPedestal * 0.96, L.gearY - 0.125 * S],
        [L.rPedestal * 1.22, L.gearY - 0.125 * S],
        [L.rPedestal * 1.22, L.gearY - 0.085 * S],
        [L.rPedestal * 0.96, L.gearY - 0.085 * S]
    ], 20);
    const slewRing = makeMesh('pedestal_slew_ring', slewRingGeo, matGear);
    animGroup.add(slewRing);
    slewRingGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const pA = [Math.cos(ang) * (L.rPedestal * 0.86), L.gearY - 0.15 * S, Math.sin(ang) * (L.rPedestal * 0.86)];
        const pB = [Math.cos(ang) * (L.rBase * 0.78), L.baseH - 0.02 * S, Math.sin(ang) * (L.rBase * 0.78)];
        makeStrutBetween(`pedestal_gusset_${i + 1}`, pA, pB, [0.042 * S, 0.052 * S], matHousing, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });
    }

    // Twin lower hydraulic pipe ports (below gear underside, outside gear radius)
    const pipeFlangeGeo = makeLatheProfile([
        [0.085 * S, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.045 * S],
        [0.115 * S, 0.045 * S],
        [0.115 * S, 0.74 * S],
        [0.085 * S, 0.74 * S]
    ], 14);
    const portA = markNamedPart(makeMesh('pipe_port_west', pipeFlangeGeo, matHousing));
    portA.rotation.z = -Math.PI * 0.5;
    portA.position.set(-1.14 * S, L.portY, 0);
    animGroup.add(portA);

    const portB = markNamedPart(makeMesh('pipe_port_north', pipeFlangeGeo, matHousing));
    portB.rotation.x = Math.PI * 0.5;
    portB.position.set(0, L.portY, -1.14 * S);
    animGroup.add(portB);
    pipeFlangeGeo.dispose();

    // 2. Main Rotating Gear Platform (Concentric Y-Axis Pivot)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.gearY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.teethCount, L.rGearOuter, L.rGearInner, 0.46),
        L.gearThick,
        0.016 * S,
        { axis: 'y', bevelSegments: 2 }
    ));
    const gearMesh = markNamedPart(makeMesh('platform_gear_ring', cogGeo, matGear));
    gearPivot.add(gearMesh);
    cogGeo.dispose();

    const deckGeo = makeLatheProfile([
        [0, -L.gearThick * 0.46],
        [L.rDeck, -L.gearThick * 0.46],
        [L.rDeck, L.gearThick * 0.5 + 0.018 * S],
        [L.rDeck * 0.96, L.gearThick * 0.5 + 0.028 * S],
        [0, L.gearThick * 0.5 + 0.028 * S]
    ], 24);
    const deckMesh = markNamedPart(makeMesh('platform_tread_deck', deckGeo, matDeck));
    gearPivot.add(deckMesh);
    deckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [L.rDeck * 0.92, L.gearThick * 0.5 + 0.012 * S],
        [L.rGearInner * 0.98, L.gearThick * 0.5 + 0.012 * S],
        [L.rGearInner * 0.98, L.gearThick * 0.5 + 0.044 * S],
        [L.rDeck * 0.935, L.gearThick * 0.5 + 0.044 * S]
    ], 24);
    const collarMesh = markNamedPart(makeMesh('platform_rim_collar', collarGeo, matTrim));
    gearPivot.add(collarMesh);
    collarGeo.dispose();

    const spokeLen = (L.rDeck * 0.90) - (L.rHub * 0.85);
    const spokeMidR = (L.rHub * 0.85) + spokeLen * 0.5;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(spokeLen, 0.036 * S, 0.088 * S, 0.010 * S, 1, 2.5));
    const rivetGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.020 * S], [0.018 * S, 0.030 * S], [0, 0.030 * S]], 8);
    for (let i = 0; i < L.spokeCount; i++) {
        const ang = (i / L.spokeCount) * Math.PI * 2;
        const sp = makeMesh(`platform_spoke_${i + 1}`, spokeGeo, matHousing);
        sp.position.set(Math.cos(ang) * spokeMidR, L.gearThick * 0.5 + 0.034 * S, Math.sin(ang) * spokeMidR);
        sp.rotation.y = -ang;
        gearPivot.add(sp);

        const rv = makeMesh(`platform_spoke_rivet_${i + 1}`, rivetGeo, matGear);
        rv.position.set(Math.cos(ang) * (L.rDeck * 0.84), L.gearThick * 0.5 + 0.046 * S, Math.sin(ang) * (L.rDeck * 0.84));
        gearPivot.add(rv);
    }
    spokeGeo.dispose();
    rivetGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, L.gearThick * 0.5 + 0.01 * S],
        [L.rHub, L.gearThick * 0.5 + 0.01 * S],
        [L.rHub, L.gearThick * 0.5 + 0.072 * S],
        [L.rHub * 0.82, L.gearThick * 0.5 + 0.095 * S],
        [0, L.gearThick * 0.5 + 0.095 * S]
    ], 20);
    const hubMesh = markNamedPart(makeMesh('platform_center_hub', hubGeo, matGear));
    gearPivot.add(hubMesh);
    hubGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rHub * 0.90, 0.016 * S, 8, 24);
    coreRingGeo.rotateX(Math.PI * 0.5);
    const coreRing = makeMesh('platform_core_ring', coreRingGeo, matGlow, false);
    coreRing.position.set(0, L.gearThick * 0.5 + 0.076 * S, 0);
    gearPivot.add(coreRing);
    coreRingGeo.dispose();

    const matHubDecal = makeCanvasDecal('mat_gear_hub_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        for (let k = 0; k < 3; k++) {
            const a0 = (k * Math.PI * 2) / 3 + 0.25;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.28, a0, a0 + 1.25);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RPM-12', cx, cy, w * 0.46);
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    mountSurfaceDecal('platform_hub_stencil', hubMesh, matHubDecal, [L.rHub * 1.44, L.rHub * 1.44], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: gearPivot
    });

    const rimBeaconGeo = makeRoundedBox(0.08 * S, 0.026 * S, 0.042 * S, 0.008 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rb = makeMesh(`platform_rim_beacon_${i + 1}`, rimBeaconGeo, matGlow, false);
        rb.position.set(Math.cos(ang) * (L.rGearInner * 0.94), L.gearThick * 0.5 + 0.048 * S, Math.sin(ang) * (L.rGearInner * 0.94));
        rb.rotation.y = -ang + Math.PI * 0.5;
        gearPivot.add(rb);
    }
    rimBeaconGeo.dispose();

    // 3. Asymmetric Side Drive Console & Counter-Rotating Meshing Pinion
    const consoleParts = [];
    if (L.hasDriveConsole) {
        const tieBeam = makeMesh('drive_tie_beam', makeRoundedBox(0.86 * S, 0.14 * S, 0.44 * S, 0.02 * S, 1, 2.5), matBase);
        tieBeam.position.set(1.24 * S, 0.07 * S, 0);
        animGroup.add(tieBeam);
        consoleParts.push(tieBeam);

        const driveBase = makeMesh('drive_console_plinth', makeRoundedBox(0.56 * S, 0.18 * S, 0.64 * S, 0.025 * S, 2, 2.5), matBase);
        driveBase.position.set(L.consoleX, 0.09 * S, 0);
        animGroup.add(driveBase);
        consoleParts.push(driveBase);

        const motorHousing = markNamedPart(makeMesh(
            'drive_motor_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.58 * S, 0.52 * S, 0.036 * S, 2, 2.55)),
            matHousing
        ));
        motorHousing.position.set(L.consoleX + 0.04 * S, 0.46 * S, 0);
        animGroup.add(motorHousing);
        consoleParts.push(motorHousing);

        const finGeo = makeRoundedBox(0.055 * S, 0.036 * S, 0.38 * S, 0.008 * S, 1, 2.5);
        for (let f = 0; f < 4; f++) {
            const fin = makeMesh(`drive_cooling_fin_${f + 1}`, finGeo, matGear);
            fin.position.set(L.consoleX + 0.26 * S, 0.26 * S + f * 0.11 * S, 0);
            animGroup.add(fin);
        }
        finGeo.dispose();

        const dialBezelGeo = makeLatheProfile([
            [0, 0],
            [0.125 * S, 0],
            [0.125 * S, 0.042 * S],
            [0.108 * S, 0.048 * S],
            [0, 0.048 * S]
        ], 16);
        dialBezelGeo.rotateX(Math.PI * 0.5);
        const dialBezel = makeMesh('drive_pressure_bezel', dialBezelGeo, matGear);
        dialBezel.position.set(L.consoleX + 0.04 * S, 0.54 * S, 0.255 * S);
        animGroup.add(dialBezel);
        dialBezelGeo.dispose();

        const matGauge = makeCanvasDecal('mat_drive_gauge', (ctx2d, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            ctx2d.fillStyle = '#141920';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.40, Math.PI * 0.75, Math.PI * 2.25);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(w * 0.74, h * 0.30);
            ctx2d.stroke();
            ctx2d.fillStyle = '#EEF5FB';
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', cx, h * 0.76, w * 0.44);
        }, {
            width: 256,
            height: 256,
            clipCircle: true,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.25,
            nightUseAccent: true
        });
        mountSurfaceDecal('drive_pressure_gauge', dialBezel, matGauge, [0.185 * S, 0.185 * S], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });

        const beaconPedGeo = makeLatheProfile([[0, 0], [0.08 * S, 0], [0.068 * S, 0.05 * S], [0, 0.05 * S]], 12);
        const beaconPed = makeMesh('drive_beacon_base', beaconPedGeo, matHousing);
        beaconPed.position.set(L.consoleX + 0.04 * S, 0.74 * S, 0);
        animGroup.add(beaconPed);
        beaconPedGeo.dispose();

        const beaconDome = makeMesh('drive_status_beacon', new THREE.SphereGeometry(0.062 * S, 12, 8), matGlow, false);
        beaconDome.position.set(L.consoleX + 0.04 * S, 0.81 * S, 0);
        animGroup.add(beaconDome);

        const shaftHousingGeo = makeLatheProfile([[0, 0], [0.10 * S, 0], [0.085 * S, L.gearY - 0.14 * S], [0, L.gearY - 0.14 * S]], 12);
        const shaftHousing = makeMesh('drive_pinion_pedestal', shaftHousingGeo, matHousing);
        shaftHousing.position.set(L.pinionX, 0.12 * S, 0);
        animGroup.add(shaftHousing);
        shaftHousingGeo.dispose();

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.pinionX, L.gearY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            makeCogPoints(8, L.rPinion, L.rPinion * 0.76, 0.46),
            L.gearThick * 0.92,
            0.012 * S,
            { axis: 'y', bevelSegments: 1 }
        ));
        rotorPivot.add(markNamedPart(makeMesh('drive_meshing_pinion', pinionGeo, matGear)));
        pinionGeo.dispose();

        const pinCapGeo = makeLatheProfile([[0, -0.02 * S], [0.10 * S, -0.02 * S], [0.10 * S, 0.125 * S], [0.06 * S, 0.145 * S], [0, 0.145 * S]], 10);
        rotorPivot.add(makeMesh('drive_pinion_cap', pinCapGeo, matHousing));
        pinCapGeo.dispose();
    }

    // 4. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-1.16 * S, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.portY, -1.16 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', gearPivot, [0, L.gearThick * 0.5 + 0.098 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinthMesh, pedMesh], { name: 'col_platform_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(gearPivot, { name: 'col_platform_deck', type: 'box', parentNode: gearPivot, layer: 'mechanism' });
    if (L.hasDriveConsole && consoleParts.length) {
        addAutoCollider(consoleParts, { name: 'col_drive_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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