// Asset: mech_arm_pile_driver | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Articulated heavy mecha pneumatic pile driver arm with telescoping hydraulic ram, rotary flywheel & prismatic bunker spike.

export const meta = {
    id: 'mech_arm_pile_driver',
    name: 'Mech Arm Pile Driver',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'articulated_arm', 'pneumatic_ram', 'pipe_ports'],
    sceneTags: ['mech', 'robotic_arm', 'pile_driver', 'pile_bunker', 'factory', 'machinery', 'industrial', 'hydraulic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'titan_cobalt', 'foundry_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armReach: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        spikeLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.58, max: 0.98, step: 0.08 },
        hasHeatShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Bunker Arm', values: { colorway: 'hazard_amber', accentColor: '', armReach: 1.0, spikeLength: 0.78, hasHeatShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Assembly Arm', values: { colorway: 'titan_cobalt', accentColor: '', armReach: 0.85, spikeLength: 0.58, hasHeatShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Siege Breaker Rig', values: { colorway: 'foundry_crimson', accentColor: '', armReach: 1.2, spikeLength: 0.98, hasHeatShield: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Overdrive', values: { colorway: 'hazard_amber', accentColor: '#00E5FF', armReach: 1.05, spikeLength: 0.82, hasHeatShield: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Frame Striker', values: { colorway: 'titan_cobalt', accentColor: '#FF9E2C', armReach: 1.1, spikeLength: 0.90, hasHeatShield: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_hydraulic_press', 'mech_servo_gantry', 'industrial_coolant_manifold', 'armored_ammo_autoloader'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferHeroMechVehicleRoleProfile, buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeCogPoints, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'titan_cobalt', 'foundry_crimson'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armReach = clamp(options.armReach, 0.85, 1.2, 1.0);
    const spikeLength = clamp(options.spikeLength, 0.58, 0.98, 0.78);
    const hasHeatShield = options.hasHeatShield !== undefined ? Boolean(options.hasHeatShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armReach, spikeLength, hasHeatShield, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_amber: { armor: '#D98E2B', frame: '#343B44', chrome: '#C8D4E0', brass: '#D4A24C', base: '#272C34', glow: '#FF9E2C' },
        titan_cobalt: { armor: '#3464A6', frame: '#2E343E', chrome: '#CFDCE8', brass: '#C49A48', base: '#242930', glow: '#00E5FF' },
        foundry_crimson: { armor: '#B4383E', frame: '#32363E', chrome: '#C4D0DC', brass: '#D8A852', base: '#262930', glow: '#FF5E3A' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, armReach,
        plinthW: 1.26 * S, plinthH: 0.22 * S, plinthD: 1.26 * S,
        slewY: 0.34 * S, rSlew: 0.44 * S,
        portX: 0.72 * S, portY: 0.14 * S, rPipe: 0.125 * S,
        deckW: 0.82 * S, deckH: 0.24 * S, deckD: 0.96 * S,
        shoulderLocalY: 0.46 * S, shoulderLocalZ: 0.04 * S,
        upperArmLen: 0.78 * S * armReach, upperArmW: 0.34 * S, upperArmD: 0.28 * S,
        forearmLen: 0.96 * S * armReach, forearmHalfW: 0.24 * S, forearmH: 0.36 * S,
        rDrum: 0.16 * S, rTank: 0.11 * S, rFlywheel: 0.22 * S,
        muzzleZ: 0.94 * S * armReach,
        spikeLen: spikeLength * S, spikeStroke: 0.34 * S, rSpike: 0.072 * S
    });

    const matArmor = makeMat('mat_pd_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.78,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_pd_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82
    });
    const matChrome = makeMat('mat_pd_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_pd_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matBase = makeMat('mat_pd_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.03
    });
    const matRubber = makeMat('mat_pd_rubber', 'secondary_trim', {
        color: '#20242B', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_pd_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pd_armor) matByName.mat_pd_armor.color.set(p.armor);
        if (matByName.mat_pd_frame) matByName.mat_pd_frame.color.set(p.frame);
        if (matByName.mat_pd_chrome) matByName.mat_pd_chrome.color.set(p.chrome);
        if (matByName.mat_pd_brass) matByName.mat_pd_brass.color.set(p.brass);
        if (matByName.mat_pd_glow) {
            matByName.mat_pd_glow.color.set(g);
            setDayEmissive(matByName.mat_pd_glow, g, 0.30);
            setNightEmissive(matByName.mat_pd_glow, g, 1.55);
        }
    });

    // 1. Static Pedestal Base & Dual Hydraulic Pipe Ports (strictly below slewY)
    const octH = L.plinthW * 0.5;
    const octC = octH * 0.62;
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-octC, -octH], [octC, -octH], [octH, -octC], [octH, octC],
        [octC, octH], [-octC, octH], [-octH, octC], [-octH, -octC]
    ], L.plinthH, 0.024 * S, { axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2 }), 0.10);
    const basePlinth = markNamedPart(makeMesh('pd_base_plinth', plinthGeo, matBase));
    basePlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(basePlinth);
    plinthGeo.dispose();

    const padGeo = makeRoundedBox(0.24 * S, 0.06 * S, 0.24 * S, 0.016 * S, 2, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.032 * S], [0.022 * S, 0.042 * S], [0, 0.042 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`pd_anchor_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(sx * 0.48 * S, 0.03 * S, sz * 0.48 * S);
            animGroup.add(pad);
            const bolt = makeMesh(`pd_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * 0.44 * S, L.plinthH - 0.005 * S, sz * 0.44 * S);
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [L.rPipe * 1.38, 0], [L.rPipe * 1.38, 0.045 * S],
        [L.rPipe, 0.045 * S], [L.rPipe, 0.16 * S], [L.rPipe * 1.24, 0.16 * S],
        [L.rPipe * 1.24, 0.20 * S], [0, 0.20 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`pd_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.plinthW * 0.46), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const slewRaceGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.12, 0], [L.rSlew * 1.12, 0.055 * S],
        [L.rSlew, 0.070 * S], [L.rSlew, 0.135 * S], [L.rSlew * 0.88, 0.145 * S], [0, 0.145 * S]
    ], 20);
    const slewRace = markNamedPart(makeMesh('pd_slew_bearing_ring', slewRaceGeo, matFrame));
    slewRace.position.set(0, L.plinthH - 0.015 * S, 0);
    animGroup.add(slewRace);
    slewRaceGeo.dispose();

    // 2. 360-Degree Rotating Turret Yaw Assembly
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.036 * S, 2, 2.55), 0.12);
    const turretDeck = markNamedPart(makeMesh('pd_turret_deck', deckGeo, matArmor));
    turretDeck.position.set(0, L.deckH * 0.5, -0.04 * S);
    turretYawPivot.add(turretDeck);
    deckGeo.dispose();

    const powerpackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.42 * S, 0.36 * S, 0.032 * S, 2, 2.55), 0.12);
    const powerpack = markNamedPart(makeMesh('pd_rear_powerpack', powerpackGeo, matFrame));
    powerpack.position.set(0, L.deckH + 0.18 * S, -0.32 * S);
    turretYawPivot.add(powerpack);
    powerpackGeo.dispose();

    const radGrillGeo = makeRecessedPanel(0.56 * S, 0.24 * S, 0.06 * S, 0.038 * S, 0.034 * S, 0.008 * S, { upAxis: '-z' });
    const radGrill = makeMesh('pd_rear_radiator_bay', radGrillGeo, matFrame);
    radGrill.position.set(0, L.deckH + 0.19 * S, -0.50 * S);
    turretYawPivot.add(radGrill);
    radGrillGeo.dispose();

    const finGeo = makeRoundedBox(0.46 * S, 0.022 * S, 0.038 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`pd_radiator_fin_${i + 1}`, finGeo, matChrome);
        fin.position.set(0, L.deckH + 0.115 * S + i * 0.048 * S, -0.51 * S);
        turretYawPivot.add(fin);
    }
    finGeo.dispose();

    // Asymmetric rear-left status beacon & rear-right exhaust pipe on powerpack
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0.050 * S, 0.056 * S], [0, 0.056 * S]], 12);
    const beaconBase = makeMesh('pd_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(0.24 * S, L.deckH + 0.38 * S, -0.32 * S);
    const beaconDome = makeMesh('pd_status_beacon', new THREE.SphereGeometry(0.054 * S, 12, 10), matGlow, false);
    beaconDome.position.set(0.24 * S, L.deckH + 0.445 * S, -0.32 * S);
    turretYawPivot.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    const exhaustGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.20 * S], [0.060 * S, 0.22 * S], [0.042 * S, 0.24 * S], [0, 0.24 * S]], 10);
    const rearExhaust = makeMesh('pd_powerpack_exhaust', exhaustGeo, matChrome);
    rearExhaust.position.set(-0.24 * S, L.deckH + 0.36 * S, -0.34 * S);
    rearExhaust.rotation.x = -0.18;
    turretYawPivot.add(rearExhaust);
    exhaustGeo.dispose();

    // Twin Shoulder Trunnion Cheeks
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.22 * S, 0], [0.24 * S, 0], [0.16 * S, 0.36 * S], [0.04 * S, 0.42 * S], [-0.14 * S, 0.36 * S]
    ], 0.11 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2 }), 0.12);
    let leftCheekMesh = null;
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`pd_shoulder_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
        cheek.position.set(sgn * (L.upperArmW * 0.5 + 0.065 * S), L.deckH - 0.02 * S, L.shoulderLocalZ);
        turretYawPivot.add(cheek);
        if (sgn > 0) leftCheekMesh = cheek;
    }
    cheekGeo.dispose();

    // Circular Pressure Gauge on Left Shoulder Cheek
    const gaugeHousingGeo = makeLatheProfile([[0, 0], [0.092 * S, 0], [0.092 * S, 0.042 * S], [0.080 * S, 0.048 * S], [0, 0.048 * S]], 16);
    gaugeHousingGeo.rotateZ(-Math.PI * 0.5);
    const gaugeHousing = makeMesh('pd_pressure_gauge_housing', gaugeHousingGeo, matFrame);
    gaugeHousing.position.set(L.upperArmW * 0.5 + 0.115 * S, L.deckH + 0.18 * S, L.shoulderLocalZ + 0.02 * S);
    turretYawPivot.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matGauge = makeCanvasDecal('mat_pd_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF4B3E';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.6);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('pd_pressure_gauge_face', gaugeHousing, matGauge, [0.145 * S, 0.145 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYawPivot
    });

    // Front Deck Hazard Chevron Stencil
    const matHazard = makeCanvasDecal('mat_pd_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1A1E24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8A825';
        for (let x = -h; x < w + h; x += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h); ctx2d.lineTo(x + 32, h);
            ctx2d.lineTo(x + 32 + h * 0.65, 0); ctx2d.lineTo(x + h * 0.65, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1A1E24';
        ctx2d.fillRect(w * 0.26, h * 0.20, w * 0.48, h * 0.60);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAUTION', w * 0.5, h * 0.52, w * 0.42);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.12 });
    mountSurfaceDecal('pd_deck_hazard_front', turretDeck, matHazard, [0.62 * S, 0.14 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: turretYawPivot
    });

    // Front Hydraulic Clevis Bracket on Turret Deck
    const clevisDeckGeo = makeRoundedBox(0.14 * S, 0.11 * S, 0.14 * S, 0.014 * S, 2, 2.5);
    const clevisDeck = makeMesh('pd_piston_clevis_deck', clevisDeckGeo, matFrame);
    clevisDeck.position.set(0, L.deckH + 0.035 * S, 0.34 * S);
    turretYawPivot.add(clevisDeck);
    clevisDeckGeo.dispose();

    // 3. Nested Articulated Shoulder -> Upper Arm -> Elbow -> Forearm Chain
    const shoulderPitchPivot = markNamedPart(mountPivotAtLocal('shoulder_pitch_pivot', turretYawPivot, [0, L.shoulderLocalY, L.shoulderLocalZ], {
        role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 25] }
    }));
    const shoulderOffset = makeOffsetGroup(shoulderPitchPivot, 'shoulder_arm_offset', { rot: [-0.38, 0, 0] });

    const drumGeo = makeLatheProfile([
        [0, -L.upperArmW * 0.72], [L.rDrum * 0.85, -L.upperArmW * 0.72], [L.rDrum, -L.upperArmW * 0.62],
        [L.rDrum, L.upperArmW * 0.62], [L.rDrum * 0.85, L.upperArmW * 0.72], [0, L.upperArmW * 0.72]
    ], 16);
    drumGeo.rotateZ(Math.PI * 0.5);
    shoulderOffset.add(markNamedPart(makeMesh('pd_shoulder_drum', drumGeo, matFrame)));

    const upperArmBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperArmW * 0.82, L.upperArmLen, L.upperArmD, 0.028 * S, 2, 2.55), 0.12);
    const upperArmBeam = markNamedPart(makeMesh('pd_upper_arm_boom', upperArmBeamGeo, matArmor));
    upperArmBeam.position.set(0, L.upperArmLen * 0.5, 0);
    shoulderOffset.add(upperArmBeam);
    upperArmBeamGeo.dispose();

    for (const sgn of [-1, 1]) {
        const sideRecessGeo = makeRecessedPanel(0.055 * S, L.upperArmLen * 0.62, L.upperArmD * 0.62, 0.028 * S, 0.026 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
        const sideRecess = makeMesh(`pd_upper_arm_panel_${sgn > 0 ? 'l' : 'r'}`, sideRecessGeo, matFrame);
        sideRecess.position.set(sgn * (L.upperArmW * 0.42), L.upperArmLen * 0.5, 0);
        shoulderOffset.add(sideRecess);
        sideRecessGeo.dispose();
    }

    const clevisArmGeo = makeRoundedBox(0.14 * S, 0.12 * S, 0.14 * S, 0.014 * S, 2, 2.5);
    const clevisArm = makeMesh('pd_piston_clevis_arm', clevisArmGeo, matFrame);
    clevisArm.position.set(0, L.upperArmLen * 0.52, L.upperArmD * 0.48);
    shoulderOffset.add(clevisArm);
    clevisArmGeo.dispose();

    // Telescoping Hydraulic Lift Ram across Shoulder Joint
    buildTelescopingPiston(
        'arm_lift_piston',
        turretYawPivot, [0, L.deckH + 0.04 * S, 0.34 * S],
        shoulderOffset, [0, L.upperArmLen * 0.52, L.upperArmD * 0.50],
        [0.058 * S, 0.036 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 0.55 }
    );

    // 4. Elbow Pitch Pivot & Pile Driver Forearm Receiver
    const elbowPitchPivot = markNamedPart(mountPivotAtLocal('elbow_pitch_pivot', shoulderOffset, [0, L.upperArmLen, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 45] }
    }));
    const forearmOffset = makeOffsetGroup(elbowPitchPivot, 'forearm_assembly_offset', { rot: [0.38, 0, 0] });

    forearmOffset.add(markNamedPart(makeMesh('pd_elbow_knuckle', drumGeo, matFrame)));
    drumGeo.dispose();

    const receiverSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.forearmHalfW * 1.48, L.forearmH * 0.88, L.forearmLen + 0.24 * S, 0.028 * S, 2, 2.55), 0.12);
    const receiverSpine = markNamedPart(makeMesh('pd_receiver_spine', receiverSpineGeo, matFrame));
    receiverSpine.position.set(0, 0, L.forearmLen * 0.5 - 0.10 * S);
    forearmOffset.add(receiverSpine);
    receiverSpineGeo.dispose();

    // Sculpted Left & Right Forearm Armor Shells
    const shellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.22 * S, -0.15 * S], [L.forearmLen * 0.92, -0.17 * S],
        [L.forearmLen, -0.06 * S], [L.forearmLen, 0.10 * S],
        [L.forearmLen * 0.78, 0.19 * S], [-0.14 * S, 0.19 * S], [-0.26 * S, 0.08 * S]
    ], 0.095 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2 }), 0.14);
    for (const sgn of [-1, 1]) {
        const shell = markNamedPart(makeMesh(`pd_forearm_armor_${sgn > 0 ? 'l' : 'r'}`, shellGeo, matArmor));
        shell.position.set(sgn * (L.forearmHalfW - 0.032 * S), 0.01 * S, 0);
        forearmOffset.add(shell);
    }
    shellGeo.dispose();

    // Dorsal Pneumatic Accumulator Tank & Flexible Hydraulic Hose
    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.72, 0.02 * S], [L.rTank, 0.08 * S],
        [L.rTank, L.forearmLen * 0.62], [L.rTank * 0.72, L.forearmLen * 0.68], [0, L.forearmLen * 0.70]
    ], 16);
    tankGeo.rotateX(Math.PI * 0.5);
    const accumTank = markNamedPart(makeMesh('pd_pneumatic_tank', tankGeo, matChrome));
    accumTank.position.set(0, L.forearmH * 0.5 + L.rTank * 0.72, 0.08 * S);
    forearmOffset.add(accumTank);
    tankGeo.dispose();

    const strapGeo = makeRoundedBox(L.rTank * 2.35, 0.06 * S, 0.065 * S, 0.012 * S, 1, 2.5);
    for (const zFrac of [0.22, 0.58]) {
        const strap = makeMesh(`pd_tank_clamp_${zFrac > 0.4 ? 'f' : 'b'}`, strapGeo, matFrame);
        strap.position.set(0, L.forearmH * 0.5 + L.rTank * 0.55, L.forearmLen * zFrac);
        forearmOffset.add(strap);
    }
    strapGeo.dispose();

    const hoseGeo = makeTaperedTube([
        [0.14 * S, 0.04 * S, -0.18 * S],
        [0.26 * S, 0.18 * S, -0.26 * S],
        [0.24 * S, 0.28 * S, -0.06 * S],
        [0.08 * S, L.forearmH * 0.5 + L.rTank * 0.65, 0.14 * S]
    ], [0.026 * S, 0.024 * S, 0.024 * S, 0.026 * S], 18, 8);
    forearmOffset.add(makeMesh('pd_hydraulic_hose', hoseGeo, matRubber));
    hoseGeo.dispose();

    // Localized Emissive Thermal Capacitor Strip on Receiver Breech
    const coreFrameGeo = makeRoundedBox(0.24 * S, 0.10 * S, 0.26 * S, 0.014 * S, 2, 2.5);
    const coreFrame = makeMesh('pd_breech_core_housing', coreFrameGeo, matFrame);
    coreFrame.position.set(0, L.forearmH * 0.42, -0.10 * S);
    const coreStripGeo = makeRoundedBox(0.16 * S, 0.048 * S, 0.18 * S, 0.010 * S, 1, 2.4);
    const coreStrip = makeMesh('pd_breech_thermal_core', coreStripGeo, matGlow, false);
    coreStrip.position.set(0, L.forearmH * 0.46, -0.10 * S);
    forearmOffset.add(coreFrame, coreStrip);
    coreFrameGeo.dispose();
    coreStripGeo.dispose();

    // Heavy Muzzle Clamp Collar & Top/Bottom Guide Rails
    const muzzleCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.forearmHalfW * 2.15, L.forearmH * 1.12, 0.18 * S, 0.024 * S, 2, 2.6), 0.14);
    const muzzleCollar = markNamedPart(makeMesh('pd_muzzle_collar', muzzleCollarGeo, matFrame));
    muzzleCollar.position.set(0, 0, L.muzzleZ - 0.04 * S);
    forearmOffset.add(muzzleCollar);
    muzzleCollarGeo.dispose();

    const guideRailGeo = makeRoundedBox(0.065 * S, 0.055 * S, 0.28 * S, 0.010 * S, 1, 2.5);
    for (const sy of [-1, 1]) {
        const rail = makeMesh(`pd_muzzle_guide_${sy > 0 ? 'top' : 'bot'}`, guideRailGeo, matArmor);
        rail.position.set(0, sy * (L.forearmH * 0.48), L.muzzleZ + 0.08 * S);
        forearmOffset.add(rail);
    }
    guideRailGeo.dispose();

    // 5. Rotary Brass Pressure Flywheel (Right Side -X, radial_x AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', forearmOffset, [-L.forearmHalfW - 0.062 * S, 0.02 * S, 0.28 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rFlywheel, L.rFlywheel * 0.80, 0.46),
        0.068 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }
    ), 0.14);
    gearPivot.add(markNamedPart(makeMesh('pd_rotary_flywheel', cogGeo, matBrass)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([[0, -0.065 * S], [0.072 * S, -0.065 * S], [0.072 * S, 0.065 * S], [0, 0.065 * S]], 10);
    hubGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('pd_flywheel_hub', hubGeo, matFrame));
    hubGeo.dispose();

    const flywheelAxleGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.045 * S, 0.12 * S], [0, 0.12 * S]], 10);
    flywheelAxleGeo.rotateZ(Math.PI * 0.5);
    const flywheelAxle = makeMesh('pd_flywheel_axle_bridge', flywheelAxleGeo, matFrame);
    flywheelAxle.position.set(-L.forearmHalfW + 0.03 * S, 0.02 * S, 0.28 * S);
    forearmOffset.add(flywheelAxle);
    flywheelAxleGeo.dispose();

    // 6. Optional Structure Knob: Asymmetric Heavy Forearm Heat/Blast Shield (+X Left Flank)
    if (hasHeatShield) {
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.10 * S, -0.20 * S], [L.forearmLen * 0.86, -0.22 * S],
            [L.forearmLen * 0.98, -0.04 * S], [L.forearmLen * 0.84, 0.22 * S],
            [0.02 * S, 0.24 * S], [-0.16 * S, 0.08 * S]
        ], 0.062 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2 }), 0.15);
        const blastShield = markNamedPart(makeMesh('pd_forearm_heat_shield', shieldGeo, matArmor));
        blastShield.position.set(L.forearmHalfW + 0.068 * S, 0.01 * S, 0.04 * S);
        forearmOffset.add(blastShield);
        shieldGeo.dispose();

        const bracketGeo = makeRoundedBox(0.11 * S, 0.08 * S, 0.08 * S, 0.010 * S, 1, 2.5);
        for (const zOff of [0.16 * S, L.forearmLen * 0.68]) {
            const br = makeMesh(`pd_shield_mount_${zOff > 0.3 * S ? 'f' : 'b'}`, bracketGeo, matFrame);
            br.position.set(L.forearmHalfW + 0.02 * S, 0.01 * S, zOff);
            forearmOffset.add(br);
        }
        bracketGeo.dispose();

        const louverGeo = makeRoundedBox(0.032 * S, 0.028 * S, 0.22 * S, 0.006 * S, 1, 2.5);
        for (let lv = 0; lv < 3; lv++) {
            const louver = makeMesh(`pd_shield_louver_${lv + 1}`, louverGeo, matFrame);
            louver.position.set(L.forearmHalfW + 0.104 * S, -0.08 * S + lv * 0.075 * S, 0.26 * S);
            forearmOffset.add(louver);
        }
        louverGeo.dispose();

        const matUnitStencil = makeCanvasDecal('mat_pd_unit_stencil', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181C22';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 76px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PIL-09', w * 0.5, h * 0.46, w * 0.84);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.fillText('PNEUMATIC RAM', w * 0.5, h * 0.78, w * 0.84);
        }, { width: 512, height: 256, roughness: 0.38, metalness: 0.18 });
        mountSurfaceDecal('pd_shield_unit_stencil', blastShield, matUnitStencil, [0.34 * S, 0.17 * S], {
            face: '+x', offsetUV: [-0.18 * S, 0.02 * S], surfaceOffset: 0.0045 * S, parent: forearmOffset
        });
    }

    // 7. Prismatic Slide Pile Driver Bunker Spike
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', forearmOffset, [0, 0, L.muzzleZ], {
        role: 'pile_ram_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.spikeStroke, 0] }, defaultOpenRatio: 0
    }));

    const plungerGeo = makeLatheProfile([
        [0, -0.44 * S], [L.rSpike * 0.76, -0.44 * S], [L.rSpike * 0.76, 0.04 * S],
        [L.rSpike * 1.28, 0.06 * S], [L.rSpike * 1.28, 0.14 * S], [L.rSpike * 1.05, 0.16 * S], [0, 0.16 * S]
    ], 12);
    plungerGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(markNamedPart(makeMesh('pd_ram_plunger_collar', plungerGeo, matFrame)));
    plungerGeo.dispose();

    const glowRingGeo = makeLatheProfile([
        [0, 0.15 * S], [L.rSpike * 1.02, 0.15 * S], [L.rSpike * 1.02, 0.21 * S], [0, 0.21 * S]
    ], 12);
    glowRingGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(makeMesh('pd_ram_thermal_ring', glowRingGeo, matGlow, false));
    glowRingGeo.dispose();

    const spikeRaw = makeLatheProfile([
        [0, 0.20 * S], [L.rSpike * 0.96, 0.20 * S], [L.rSpike * 0.88, L.spikeLen * 0.45],
        [L.rSpike * 0.56, L.spikeLen * 0.78], [0.006 * S, L.spikeLen], [0, L.spikeLen]
    ], 8);
    spikeRaw.rotateX(Math.PI * 0.5);
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(spikeRaw), 0.16);
    recoilPivot.add(markNamedPart(makeMesh('pd_bunker_spike', spikeGeo, matChrome)));
    spikeGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.spikeLen], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_impact'] });
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(basePlinth, { name: 'col_base_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretDeck, { name: 'col_turret_housing', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(forearmOffset, { name: 'col_piledriver_arm', type: 'box', parentNode: forearmOffset, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}