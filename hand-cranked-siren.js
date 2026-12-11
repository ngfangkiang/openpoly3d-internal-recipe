// Asset: hand_cranked_siren | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'hand_cranked_siren',
    name: 'Hand-Cranked Air-Raid Siren',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hand_crank', 'acoustic_alarm'],
    sceneTags: ['siren', 'hand_crank', 'alarm', 'factory', 'machinery', 'industrial', 'emergency'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civil_olive', options: ['civil_olive', 'hazard_crimson', 'brass_industrial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        vaneCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        standStyle: { type: 'select', group: 'structure', default: 'tripod', options: ['tripod', 'pedestal'] },
        hasShutterHorn: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Civil Defense Tripod', values: { colorway: 'civil_olive', accentColor: '', vaneCount: 8, standStyle: 'tripod', hasShutterHorn: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pedestal Siren', values: { colorway: 'hazard_crimson', accentColor: '', vaneCount: 6, standStyle: 'pedestal', hasShutterHorn: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 12-Vane Brass', values: { colorway: 'brass_industrial', accentColor: '', vaneCount: 12, standStyle: 'tripod', hasShutterHorn: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Alert Active', values: { colorway: 'hazard_crimson', accentColor: '#FF9E2C', vaneCount: 10, standStyle: 'tripod', hasShutterHorn: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Factory Floor Pedestal', values: { colorway: 'brass_industrial', accentColor: '#00E5FF', vaneCount: 8, standStyle: 'pedestal', hasShutterHorn: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wall_alarm_bell', 'emergency_beacon_tower', 'industrial_pressure_gauge', 'factory_steam_whistle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civil_olive', 'hazard_crimson', 'brass_industrial'], 'civil_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const vaneCount = clampInt(options.vaneCount, 6, 12, 8);
    const standStyle = pick(options.standStyle, ['tripod', 'pedestal'], 'tripod');
    const hasShutterHorn = options.hasShutterHorn !== undefined ? Boolean(options.hasShutterHorn) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, vaneCount, standStyle, hasShutterHorn, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        civil_olive: { body: '#4D6144', iron: '#2F353E', brass: '#D4A24C', steel: '#B8C4D0', wood: '#9C6B3F', rubber: '#22262C', glow: '#FF9E2C' },
        hazard_crimson: { body: '#B8363B', iron: '#2B3038', brass: '#D9AE59', steel: '#C2CDD8', wood: '#8A5A32', rubber: '#20242A', glow: '#FF3B6B' },
        brass_industrial: { body: '#3A414A', iron: '#282D35', brass: '#DDA84B', steel: '#C8D2DC', wood: '#7D4E29', rubber: '#23272D', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.civil_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        vaneCount,
        hubY: 0.64 * S,
        axleY: 0.86 * S,
        gearZ: -0.10 * S,
        drumZ: 0.14 * S,
        rFootSpread: 0.34 * S,
        rGearbox: 0.155 * S,
        rDrum: 0.205 * S,
        rRotor: 0.168 * S,
        rCrankGear: 0.125 * S,
        crankPivotX: 0.215 * S,
        crankArmLen: 0.21 * S,
        hornLen: 0.24 * S,
        rHornMouth: 0.235 * S
    });

    const matBody = makeMat('mat_siren_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.64,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_siren_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.56, metalness: 0.48, hdrMetalness: 0.78,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matBrassZ = makeMat('mat_siren_brass_z', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matSteelX = makeMat('mat_siren_steel_x', 'metal_hardware', {
        color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matWood = makeMat('mat_siren_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matRubber = makeMat('mat_siren_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matBeacon = makeMat('mat_siren_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_siren_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 9; i++) {
            const ang = (Math.PI * 0.75) + (i / 8) * (Math.PI * 1.5);
            ctx2d.strokeStyle = i >= 6 ? '#FF4D4D' : '#DCE4EC';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.29, h * 0.5 + Math.sin(ang) * w * 0.29);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.38, h * 0.5 + Math.sin(ang) * w * 0.38);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', w * 0.5, h * 0.76, w * 0.55);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matSpecPlate = makeCanvasDecal('mat_siren_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B241A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2D28B';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-IV', w * 0.5, h * 0.42, w * 0.65);
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('SIREN', w * 0.5, h * 0.64, w * 0.65);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civil_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_siren_body) matByName.mat_siren_body.color.set(p.body);
        if (matByName.mat_siren_iron) matByName.mat_siren_iron.color.set(p.iron);
        if (matByName.mat_siren_brass_z) matByName.mat_siren_brass_z.color.set(p.brass);
        if (matByName.mat_siren_steel_x) matByName.mat_siren_steel_x.color.set(p.steel);
        if (matByName.mat_siren_wood) matByName.mat_siren_wood.color.set(p.wood);
        if (matByName.mat_siren_beacon) {
            matByName.mat_siren_beacon.color.set(g);
            setDayEmissive(matByName.mat_siren_beacon, g, 0.28);
            setNightEmissive(matByName.mat_siren_beacon, g, 1.65);
        }
        if (matByName.mat_siren_gauge) {
            setDayEmissive(matByName.mat_siren_gauge, g, 0.22);
            setNightEmissive(matByName.mat_siren_gauge, g, 1.25);
        }
    });

    // 1. STAND ASSEMBLY (Tripod vs Heavy Floor Pedestal)
    if (standStyle === 'tripod') {
        const crownGeo = makeLatheProfile([
            [0, 0], [0.088 * S, 0], [0.095 * S, 0.025 * S], [0.082 * S, 0.085 * S], [0.068 * S, 0.10 * S], [0, 0.10 * S]
        ], 14);
        const crown = markNamedPart(makeMesh('siren_tripod_crown', crownGeo, matIron));
        crown.position.set(0, L.hubY - 0.05 * S, -0.02 * S);
        animGroup.add(crown);
        crownGeo.dispose();

        const spreaderGeo = makeLatheProfile([
            [0, 0], [0.062 * S, 0], [0.068 * S, 0.03 * S], [0.062 * S, 0.06 * S], [0, 0.06 * S]
        ], 12);
        const spreader = makeMesh('siren_tripod_spreader', spreaderGeo, matIron);
        spreader.position.set(0, 0.24 * S, -0.02 * S);
        animGroup.add(spreader);
        spreaderGeo.dispose();

        const centerCol = makeStrutBetween('siren_tripod_column', [0, 0.26 * S, -0.02 * S], [0, L.hubY, -0.02 * S], [0.024 * S, 0.026 * S], matSteelX, { embed: 0.018 * S, radialSeg: 10 });
        animGroup.add(centerCol);

        const footGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.056 * S, 0.022 * S], [0.040 * S, 0.042 * S], [0, 0.042 * S]
        ], 12);
        const legAngles = [Math.PI * 0.20, Math.PI * 0.80, Math.PI * 1.50];
        for (let i = 0; i < 3; i++) {
            const ang = legAngles[i];
            const fx = Math.cos(ang) * L.rFootSpread;
            const fz = Math.sin(ang) * L.rFootSpread - 0.02 * S;
            const tx = Math.cos(ang) * 0.065 * S;
            const tz = Math.sin(ang) * 0.065 * S - 0.02 * S;

            const foot = makeMesh(`siren_tripod_foot_${i + 1}`, footGeo, matRubber);
            foot.position.set(fx, 0, fz);
            animGroup.add(foot);

            const leg = makeStrutBetween(`siren_tripod_leg_${i + 1}`, [fx, 0.032 * S, fz], [tx, L.hubY - 0.015 * S, tz], [0.020 * S, 0.024 * S], matBody, { embed: 0.020 * S, radialSeg: 10 });
            animGroup.add(leg);

            const mx = fx * 0.62 + tx * 0.38;
            const mz = fz * 0.62 + tz * 0.38;
            const my = 0.032 * S * 0.62 + (L.hubY - 0.015 * S) * 0.38;
            const brace = makeStrutBetween(`siren_tripod_brace_${i + 1}`, [0, 0.27 * S, -0.02 * S], [mx, my, mz], [0.012 * S, 0.012 * S], matIron, { embed: 0.016 * S, radialSeg: 8 });
            animGroup.add(brace);
        }
        footGeo.dispose();

        const clampCollar = makeMesh('siren_tripod_collar', makeRoundedBox(0.11 * S, 0.036 * S, 0.11 * S, 0.010 * S, 1, 2.5), matBrassZ);
        clampCollar.position.set(0, L.hubY + 0.055 * S, -0.02 * S);
        animGroup.add(clampCollar);
    } else {
        const pedBase = markNamedPart(makeMesh('siren_pedestal_base', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.075 * S, 0.56 * S, 0.024 * S, 2, 2.55)), matIron));
        pedBase.position.set(0, 0.0375 * S, -0.02 * S);
        animGroup.add(pedBase);

        const pedRubber = makeMesh('siren_pedestal_pad', makeRoundedBox(0.58 * S, 0.016 * S, 0.58 * S, 0.008 * S, 1, 2.5), matRubber);
        pedRubber.position.set(0, 0.008 * S, -0.02 * S);
        animGroup.add(pedRubber);

        const colGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.145 * S, 0.05 * S], [0.095 * S, 0.12 * S],
            [0.078 * S, 0.44 * S], [0.105 * S, 0.56 * S], [0.105 * S, 0.62 * S], [0, 0.62 * S]
        ], 16);
        const pedCol = markNamedPart(makeMesh('siren_pedestal_column', colGeo, matBody));
        pedCol.position.set(0, 0.065 * S, -0.02 * S);
        animGroup.add(pedCol);
        colGeo.dispose();

        const boltGeo = makeRoundedBox(0.044 * S, 0.028 * S, 0.044 * S, 0.008 * S, 1, 2.6);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bolt = makeMesh(`siren_ped_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrassZ);
                bolt.position.set(sx * 0.21 * S, 0.082 * S, -0.02 * S + sz * 0.21 * S);
                animGroup.add(bolt);
            }
        }
        boltGeo.dispose();

        const gussetGeo = makeRoundedBox(0.032 * S, 0.16 * S, 0.11 * S, 0.008 * S, 1, 2.5);
        for (let g = 0; g < 4; g++) {
            const ang = g * Math.PI * 0.5 + Math.PI * 0.25;
            const gus = makeMesh(`siren_ped_gusset_${g + 1}`, gussetGeo, matIron);
            gus.position.set(Math.sin(ang) * 0.12 * S, 0.14 * S, -0.02 * S + Math.cos(ang) * 0.12 * S);
            gus.rotation.y = ang;
            animGroup.add(gus);
        }
        gussetGeo.dispose();
    }

    // 2. MOUNTING YOKE & STEP-UP GEARBOX HOUSING
    const yokeBase = markNamedPart(makeMesh('siren_yoke_base', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.055 * S, 0.24 * S, 0.014 * S, 2, 2.5)), matIron));
    yokeBase.position.set(0, L.hubY + 0.08 * S, -0.02 * S);
    animGroup.add(yokeBase);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.20 * S, 0.16 * S, 0.012 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`siren_yoke_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matIron);
        cheek.position.set(sgn * 0.11 * S, L.hubY + 0.17 * S, -0.02 * S);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const gboxGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rGearbox * 0.88, -0.14 * S], [L.rGearbox, -0.11 * S],
        [L.rGearbox, 0.11 * S], [L.rGearbox * 0.92, 0.14 * S], [0, 0.14 * S]
    ], 18);
    gboxGeo.rotateX(Math.PI * 0.5);
    const gearbox = markNamedPart(makeMesh('siren_gearbox_housing', gboxGeo, matBody));
    gearbox.position.set(0, L.axleY, L.gearZ);
    animGroup.add(gearbox);
    gboxGeo.dispose();

    const rearCapGeo = makeLatheProfile([
        [0, -0.025 * S], [0.125 * S, -0.025 * S], [0.135 * S, 0], [0.135 * S, 0.02 * S], [0, 0.02 * S]
    ], 16);
    rearCapGeo.rotateX(Math.PI * 0.5);
    const rearCap = markNamedPart(makeMesh('siren_gearbox_rear_cap', rearCapGeo, matIron));
    rearCap.position.set(0, L.axleY, L.gearZ - 0.145 * S);
    animGroup.add(rearCap);
    rearCapGeo.dispose();

    mountSurfaceDecal('siren_rear_spec_plate', rearCap, matSpecPlate, [0.17 * S, 0.17 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const capBoltGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const bolt = makeMesh(`siren_rear_bolt_${b + 1}`, capBoltGeo, matBrassZ);
        bolt.position.set(Math.cos(ang) * 0.112 * S, L.axleY + Math.sin(ang) * 0.112 * S, L.gearZ - 0.165 * S);
        animGroup.add(bolt);
    }
    capBoltGeo.dispose();

    const ribGeo = makeRoundedBox(0.24 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    for (let r = 0; r < 3; r++) {
        const rib = makeMesh(`siren_gearbox_rib_${r + 1}`, ribGeo, matIron);
        rib.position.set(0, L.axleY + (r - 1) * 0.065 * S, L.gearZ - 0.145 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Left-side Tachometer Dial & Pipe Port Flange
    const gaugeHousing = makeMesh('siren_gauge_housing', makeRoundedBox(0.055 * S, 0.14 * S, 0.14 * S, 0.014 * S, 2, 2.5), matIron);
    gaugeHousing.position.set(-L.rGearbox - 0.012 * S, L.axleY + 0.02 * S, L.gearZ);
    animGroup.add(gaugeHousing);

    mountSurfaceDecal('siren_rpm_gauge', gaugeHousing, matGauge, [0.112 * S, 0.112 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const gaugeBezelGeo = new THREE.TorusGeometry(0.060 * S, 0.008 * S, 8, 16);
    gaugeBezelGeo.rotateY(Math.PI * 0.5);
    const gaugeBezel = makeMesh('siren_gauge_bezel', gaugeBezelGeo, matBrassZ);
    gaugeBezel.position.set(-L.rGearbox - 0.040 * S, L.axleY + 0.02 * S, L.gearZ);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    // Top Oil Cup & Portable Carry Handle
    const oilCupGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.016 * S, 0.025 * S], [0.026 * S, 0.032 * S], [0.026 * S, 0.052 * S], [0, 0.052 * S]
    ], 10);
    const oilCup = makeMesh('siren_oil_cup', oilCupGeo, matBrassZ);
    oilCup.position.set(-0.075 * S, L.axleY + L.rGearbox - 0.012 * S, L.gearZ - 0.04 * S);
    animGroup.add(oilCup);
    oilCupGeo.dispose();

    const handlePts = [
        [0, L.axleY + L.rGearbox - 0.01 * S, L.gearZ - 0.08 * S],
        [0, L.axleY + L.rGearbox + 0.095 * S, L.gearZ - 0.07 * S],
        [0, L.axleY + L.rGearbox + 0.115 * S, L.gearZ + 0.01 * S],
        [0, L.axleY + L.rGearbox + 0.095 * S, L.gearZ + 0.09 * S],
        [0, L.axleY + L.rGearbox - 0.01 * S, L.gearZ + 0.10 * S]
    ];
    const carryHandle = markNamedPart(makeMesh('siren_carry_handle', makeTaperedTube(handlePts, 0.014 * S, 16, 10, { capEnds: true }), matIron));
    animGroup.add(carryHandle);

    const handleGripGeo = makeLatheProfile([
        [0, -0.055 * S], [0.022 * S, -0.050 * S], [0.025 * S, 0], [0.022 * S, 0.050 * S], [0, 0.055 * S]
    ], 12);
    handleGripGeo.rotateX(Math.PI * 0.5);
    const handleGrip = makeMesh('siren_carry_grip', handleGripGeo, matRubber);
    handleGrip.position.set(0, L.axleY + L.rGearbox + 0.108 * S, L.gearZ + 0.01 * S);
    animGroup.add(handleGrip);
    handleGripGeo.dispose();

    // 3. SLOTTED ACOUSTIC STATOR DRUM
    const statorBackGeo = makeLatheProfile([
        [0, -0.025 * S], [L.rDrum, -0.025 * S], [L.rDrum + 0.012 * S, 0], [L.rDrum, 0.025 * S], [0, 0.025 * S]
    ], 20);
    statorBackGeo.rotateX(Math.PI * 0.5);
    const statorBack = markNamedPart(makeMesh('siren_stator_backplate', statorBackGeo, matBody));
    statorBack.position.set(0, L.axleY, L.drumZ - 0.10 * S);
    animGroup.add(statorBack);
    statorBackGeo.dispose();

    const statorFrontGeo = makeLatheProfile([
        [L.rDrum * 0.68, -0.022 * S], [L.rDrum, -0.022 * S], [L.rDrum + 0.014 * S, 0],
        [L.rDrum, 0.026 * S], [L.rDrum * 0.68, 0.026 * S], [L.rDrum * 0.68, -0.022 * S]
    ], 22);
    statorFrontGeo.rotateX(Math.PI * 0.5);
    const statorFront = markNamedPart(makeMesh('siren_stator_front_ring', statorFrontGeo, matBody));
    statorFront.position.set(0, L.axleY, L.drumZ + 0.095 * S);
    animGroup.add(statorFront);
    statorFrontGeo.dispose();

    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.21 * S, 0.006 * S, 1, 2.5));
    for (let i = 0; i < L.vaneCount; i++) {
        const ang = (i / L.vaneCount) * Math.PI * 2;
        const bar = makeMesh(`siren_stator_bar_${i + 1}`, barGeo, matBody);
        bar.position.set(Math.cos(ang) * (L.rDrum - 0.008 * S), L.axleY + Math.sin(ang) * (L.rDrum - 0.008 * S), L.drumZ);
        bar.rotation.z = ang + Math.PI * 0.5;
        animGroup.add(bar);
    }
    barGeo.dispose();

    // Front Acoustic Safety Grille
    for (const [idx, rRing] of [[1, L.rDrum * 0.52], [2, L.rDrum * 0.28]]) {
        const gRingGeo = new THREE.TorusGeometry(rRing, 0.008 * S, 8, 18);
        const gRing = makeMesh(`siren_grille_ring_${idx}`, gRingGeo, matBrassZ);
        gRing.position.set(0, L.axleY, L.drumZ + 0.112 * S);
        animGroup.add(gRing);
        gRingGeo.dispose();
    }
    const crossGeo = makeRoundedBox(L.rDrum * 1.48, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5);
    for (let c = 0; c < 2; c++) {
        const cross = makeMesh(`siren_grille_bar_${c + 1}`, crossGeo, matBrassZ);
        cross.position.set(0, L.axleY, L.drumZ + 0.110 * S);
        cross.rotation.z = c * Math.PI * 0.5;
        animGroup.add(cross);
    }
    crossGeo.dispose();

    // 4. SPINNING IMPELLER ROTOR (`rotor_pivot`, centered at [0, 0, 0], aoAxis: 'radial_z')
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.drumZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.075 * S], [0.068 * S, -0.075 * S], [0.068 * S, 0.065 * S],
        [0.042 * S, 0.095 * S], [0, 0.105 * S]
    ], 14);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('siren_rotor_hub', hubGeo, matBrassZ)));
    hubGeo.dispose();

    const rotorDiscGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(L.vaneCount * 2, L.rRotor * 0.88, L.rRotor * 0.76, 0.45), 0.024 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
    const rotorDisc = makeMesh('siren_rotor_flywheel', rotorDiscGeo, matBrassZ);
    rotorDisc.position.set(0, 0, -0.055 * S);
    rotorPivot.add(rotorDisc);
    rotorDiscGeo.dispose();

    const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.rRotor - 0.042 * S, 0.135 * S, 0.004 * S, 1, 2.5));
    for (let v = 0; v < L.vaneCount; v++) {
        const ang = (v / L.vaneCount) * Math.PI * 2;
        const rMid = (0.055 * S + L.rRotor) * 0.5;
        const vane = makeMesh(`siren_rotor_vane_${v + 1}`, vaneGeo, matBrassZ);
        vane.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, 0.005 * S);
        vane.rotation.z = ang - Math.PI * 0.5 + 0.16;
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    // 5. RIGHT-SIDE HAND CRANK & STEP-UP DRIVE GEAR (`gear_pivot`, X-axis, balanced counterweight)
    const crankPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.crankPivotX, L.axleY, L.gearZ], {
        role: 'hand_crank', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }
    }));

    const crankShaftGeo = makeLatheProfile([
        [0, -0.08 * S], [0.032 * S, -0.08 * S], [0.032 * S, 0.05 * S], [0, 0.05 * S]
    ], 12);
    crankShaftGeo.rotateZ(-Math.PI * 0.5);
    crankPivot.add(makeMesh('siren_crank_shaft', crankShaftGeo, matSteelX));
    crankShaftGeo.dispose();

    const driveGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(16, L.rCrankGear, L.rCrankGear * 0.82, 0.48), 0.034 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }));
    const driveGear = markNamedPart(makeMesh('siren_drive_gear', driveGearGeo, matSteelX));
    driveGear.position.set(-0.025 * S, 0, 0);
    crankPivot.add(driveGear);
    driveGearGeo.dispose();

    const crankArm = markNamedPart(makeMesh('siren_crank_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.crankArmLen + 0.10 * S, 0.048 * S, 0.009 * S, 2, 2.5)), matIron));
    crankArm.position.set(0.036 * S, L.crankArmLen * 0.34, 0);
    crankPivot.add(crankArm);

    const counterWeight = makeMesh('siren_crank_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.085 * S, 0.072 * S, 0.014 * S, 2, 2.5)), matIron);
    counterWeight.position.set(0.036 * S, -0.068 * S, 0);
    crankPivot.add(counterWeight);

    const gripGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.028 * S, 0.025 * S], [0.030 * S, 0.095 * S],
        [0.024 * S, 0.135 * S], [0.018 * S, 0.145 * S], [0, 0.145 * S]
    ], 14);
    gripGeo.rotateZ(-Math.PI * 0.5);
    const woodGrip = markNamedPart(makeMesh('siren_crank_handle', gripGeo, matWood));
    woodGrip.position.set(0.042 * S, L.crankArmLen * 0.86, 0);
    crankPivot.add(woodGrip);
    gripGeo.dispose();

    const gripCap = makeMesh('siren_crank_cap', makeRoundedBox(0.018 * S, 0.032 * S, 0.032 * S, 0.006 * S, 1, 2.5), matBrassZ);
    gripCap.position.set(0.188 * S, L.crankArmLen * 0.86, 0);
    crankPivot.add(gripCap);

    // 6. OPTIONAL ACOUSTIC SHUTTER HORN & WARNING BEACON (`hasShutterHorn`)
    if (hasShutterHorn) {
        const hornProfile = [
            [L.rDrum * 0.72, 0],
            [L.rDrum * 0.78, 0.04 * S],
            [L.rDrum * 0.96, 0.13 * S],
            [L.rHornMouth, L.hornLen - 0.018 * S],
            [L.rHornMouth + 0.012 * S, L.hornLen],
            [L.rHornMouth - 0.010 * S, L.hornLen],
            [L.rHornMouth - 0.018 * S, L.hornLen - 0.020 * S],
            [L.rDrum * 0.88, 0.13 * S],
            [L.rDrum * 0.68, 0.04 * S],
            [L.rDrum * 0.65, 0],
            [L.rDrum * 0.72, 0]
        ];
        const hornGeo = makeLatheProfile(hornProfile, 24);
        hornGeo.rotateX(Math.PI * 0.5);
        const hornMesh = markNamedPart(makeMesh('siren_acoustic_horn', hornGeo, matBody));
        hornMesh.position.set(0, L.axleY, L.drumZ + 0.10 * S);
        animGroup.add(hornMesh);
        hornGeo.dispose();

        const hornRimGeo = new THREE.TorusGeometry(L.rHornMouth, 0.012 * S, 8, 24);
        const hornRim = makeMesh('siren_horn_rim', hornRimGeo, matBrassZ);
        hornRim.position.set(0, L.axleY, L.drumZ + 0.10 * S + L.hornLen);
        animGroup.add(hornRim);
        hornRimGeo.dispose();

        for (let st = 0; st < 3; st++) {
            const ang = (st / 3) * Math.PI * 2 + Math.PI * 0.16;
            const pA = [Math.cos(ang) * (L.rDrum - 0.01 * S), L.axleY + Math.sin(ang) * (L.rDrum - 0.01 * S), L.drumZ + 0.08 * S];
            const pB = [Math.cos(ang) * (L.rHornMouth - 0.025 * S), L.axleY + Math.sin(ang) * (L.rHornMouth - 0.025 * S), L.drumZ + 0.10 * S + L.hornLen * 0.72];
            animGroup.add(makeStrutBetween(`siren_horn_strut_${st + 1}`, pA, pB, [0.011 * S, 0.010 * S], matIron, { embed: 0.016 * S, radialSeg: 8 }));
        }

        // Shutter Tone Lever (`shutter_pivot`)
        const shutterPivot = markNamedPart(mountPivotAtLocal('shutter_pivot', animGroup, [-0.145 * S, L.axleY + 0.14 * S, L.drumZ + 0.04 * S], {
            role: 'shutter_lever', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 40] }
        }));
        const leverArm = makeMesh('siren_shutter_lever', makeRoundedBox(0.018 * S, 0.14 * S, 0.022 * S, 0.005 * S, 1, 2.5), matSteelX);
        leverArm.position.set(0, 0.065 * S, 0);
        const leverKnob = makeMesh('siren_shutter_knob', new THREE.SphereGeometry(0.026 * S, 10, 8), matBrassZ);
        leverKnob.position.set(0, 0.145 * S, 0);
        shutterPivot.add(leverArm, leverKnob);

        // Caged Alert Beacon on Rear Shoulder
        const bX = 0.085 * S;
        const bY = L.axleY + L.rGearbox - 0.01 * S;
        const bZ = L.gearZ - 0.055 * S;
        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.028 * S], [0.036 * S, 0.042 * S], [0, 0.042 * S]], 12);
        const beaconBase = makeMesh('siren_beacon_base', beaconBaseGeo, matIron);
        beaconBase.position.set(bX, bY, bZ);
        animGroup.add(beaconBase);
        beaconBaseGeo.dispose();

        const beaconDome = markNamedPart(makeMesh('siren_alert_beacon', new THREE.SphereGeometry(0.036 * S, 12, 10), matBeacon, false));
        beaconDome.position.set(bX, bY + 0.058 * S, bZ);
        animGroup.add(beaconDome);

        const cageRingGeo = new THREE.TorusGeometry(0.044 * S, 0.005 * S, 6, 14);
        cageRingGeo.rotateX(Math.PI * 0.5);
        const cageRing = makeMesh('siren_beacon_cage_ring', cageRingGeo, matBrassZ);
        cageRing.position.set(bX, bY + 0.064 * S, bZ);
        animGroup.add(cageRing);
        cageRingGeo.dispose();
    }

    // 7. SOCKETS & ANALYTICAL COLLIDERS
    addSocket('port_a', animGroup, [-L.rGearbox - 0.045 * S, L.axleY + 0.02 * S, L.gearZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.axleY, L.gearZ - 0.175 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('acoustic_out', animGroup, [0, L.axleY, L.drumZ + (hasShutterHorn ? 0.10 * S + L.hornLen : 0.115 * S)], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(animGroup, { name: 'col_siren_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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