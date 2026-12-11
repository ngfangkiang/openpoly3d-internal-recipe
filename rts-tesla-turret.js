// Asset: rts_tesla_turret | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (defense_turret_rts) | Rig: rotary_mechanism
// 360-deg armored Tesla turret with yaw/pitch/recoil rig, spinning magnetic crown & modular capacitor banks.

export const meta = {
    id: 'rts_tesla_turret',
    name: 'RTS Tesla Defense Turret',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_turret', 'defense_structure', 'night_emissive', 'vfx_emitter', 'pipe_ports'],
    sceneTags: ['rts', 'tesla', 'turret', 'tower', 'defense', 'electric', 'military', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_steel', options: ['allied_steel', 'red_vanguard', 'cobalt_aegis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilRings: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasCapacitorBanks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Allied Tesla Coil', values: { colorway: 'allied_steel', accentColor: '', coilRings: 3, hasCapacitorBanks: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Scout Pylon', values: { colorway: 'allied_steel', accentColor: '', coilRings: 2, hasCapacitorBanks: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Vanguard Heavy Overcharge', values: { colorway: 'red_vanguard', accentColor: '', coilRings: 4, hasCapacitorBanks: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Arc Discharge', values: { colorway: 'cobalt_aegis', accentColor: '#00E5FF', coilRings: 3, hasCapacitorBanks: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stripped Vanguard Spire', values: { colorway: 'red_vanguard', accentColor: '#FF9E2C', coilRings: 4, hasCapacitorBanks: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_radar_uplink', 'rts_power_plant', 'rts_missile_battery', 'rts_command_bunker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeLightningBoltGeo, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, inferWorldTerrainRoleProfile,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_steel', 'red_vanguard', 'cobalt_aegis'], 'allied_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilRings = clampInt(options.coilRings, 2, 4, 3);
    const hasCapacitorBanks = options.hasCapacitorBanks !== undefined ? Boolean(options.hasCapacitorBanks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilRings, hasCapacitorBanks, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        allied_steel: { armor: '#5D6B7A', trim: '#2E353F', concrete: '#6A717A', copper: '#D4924A', steel: '#B8C4D0', ceramic: '#DCE4EC', glow: '#00E5FF' },
        red_vanguard: { armor: '#8F3438', trim: '#2B2F36', concrete: '#64686E', copper: '#D4A24C', steel: '#AEB8C4', ceramic: '#EAE2D6', glow: '#FF5A36' },
        cobalt_aegis: { armor: '#2E5385', trim: '#252C38', concrete: '#5E6875', copper: '#C99852', steel: '#C2CEDB', ceramic: '#E2EDF7', glow: '#38F2FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelLen = (1.18 + coilRings * 0.24) * S;
    const L = strictLayout({
        S,
        plinthH: 0.28 * S,
        rPlinthBot: 1.72 * S,
        rPlinthTop: 1.56 * S,
        bunkerW: 2.18 * S,
        bunkerH: 0.92 * S,
        bunkerD: 2.18 * S,
        bunkerBaseY: 0.26 * S,
        slewBaseY: 1.15 * S,
        rSlew: 0.86 * S,
        yawPivotY: 1.32 * S,
        deckW: 1.48 * S,
        deckH: 0.34 * S,
        deckD: 1.58 * S,
        trunnionLocalY: 0.46 * S,
        trunnionLocalZ: 0.08 * S,
        dorsalLocalZ: -0.44 * S,
        dorsalTopY: 1.36 * S,
        rRotor: 0.34 * S,
        rCoreOrb: 0.16 * S,
        barrelLen,
        rBarrelCore: 0.14 * S,
        rCoilMajor: 0.28 * S,
        rCoilTube: 0.048 * S,
        muzzleZ: barrelLen + 0.22 * S,
        recoilStroke: 0.20 * S
    });

    const matConcrete = makeMat('mat_tesla_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_tesla_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.48,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_tesla_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.38, hdrMetalness: 0.65
    });
    const matSteel = makeMat('mat_tesla_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSlew = makeMat('mat_tesla_slew', 'metal_hardware', {
        color: pal.trim, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_y'
    });
    const matCopper = makeMat('mat_tesla_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCopperSpin = makeMat('mat_tesla_copper_spin', 'metal_hardware', {
        color: pal.copper, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matCeramic = makeMat('mat_tesla_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.06
    });
    const matGlass = makeMat('mat_tesla_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.48, depthWrite: false
    });
    const matGlow = makeMat('mat_tesla_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 1.4, pulseAmpRange: [0.78, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tesla_armor) matByName.mat_tesla_armor.color.set(p.armor);
        if (matByName.mat_tesla_trim) matByName.mat_tesla_trim.color.set(p.trim);
        if (matByName.mat_tesla_concrete) matByName.mat_tesla_concrete.color.set(p.concrete);
        if (matByName.mat_tesla_copper) matByName.mat_tesla_copper.color.set(p.copper);
        if (matByName.mat_tesla_copper_spin) matByName.mat_tesla_copper_spin.color.set(p.copper);
        if (matByName.mat_tesla_steel) matByName.mat_tesla_steel.color.set(p.steel);
        if (matByName.mat_tesla_ceramic) matByName.mat_tesla_ceramic.color.set(p.ceramic);
        if (matByName.mat_tesla_emissive) {
            matByName.mat_tesla_emissive.color.set(g);
            setDayEmissive(matByName.mat_tesla_emissive, g, 0.45);
            setNightEmissive(matByName.mat_tesla_emissive, g, 1.75);
        }
    });

    // 1. Static Grounded Plinth & Armored Bunker Base
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, L.plinthH * 0.42],
        [L.rPlinthTop, L.plinthH],
        [0, L.plinthH]
    ], 8);
    const plinth = markNamedPart(makeMesh('tesla_plinth', plinthGeo, matConcrete));
    plinth.rotation.y = Math.PI / 8;
    animGroup.add(plinth);
    plinthGeo.dispose();

    const bunkerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW, L.bunkerH, L.bunkerD, 0.08 * S, 2, 2.45, 0.88));
    const bunkerBase = markNamedPart(makeMesh('tesla_bunker_base', bunkerGeo, matArmor));
    bunkerBase.position.set(0, L.bunkerBaseY + L.bunkerH * 0.5, 0);
    animGroup.add(bunkerBase);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.78 * S, 0.46 * S, 0.04 * S, 2, 2.5, 0.78));
    const boltGeo = makeRoundedBox(0.11 * S, 0.06 * S, 0.11 * S, 0.016 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const bx = Math.cos(ang) * 1.06 * S;
        const bz = Math.sin(ang) * 1.06 * S;
        const buttress = makeMesh(`tesla_buttress_${i + 1}`, buttressGeo, matTrim);
        buttress.position.set(bx, L.bunkerBaseY + 0.37 * S, bz);
        buttress.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(buttress);

        const bolt = makeMesh(`tesla_anchor_bolt_${i + 1}`, boltGeo, matSteel);
        bolt.position.set(Math.cos(ang) * 1.38 * S, L.plinthH + 0.02 * S, Math.sin(ang) * 1.38 * S);
        bolt.rotation.y = -ang;
        animGroup.add(bolt);
    }
    buttressGeo.dispose();
    boltGeo.dispose();

    // Front Recessed Maintenance Hatch + 512px Hazard Stencil Decal
    const hatchGeo = makeRecessedPanel(0.76 * S, 0.54 * S, 0.16 * S, 0.07 * S, 0.075 * S, 0.016 * S);
    const frontHatch = markNamedPart(makeMesh('tesla_service_hatch', hatchGeo, matTrim));
    mountOnBounds(frontHatch, bunkerBase, '+z', 0.02 * S, [0, -0.06 * S, 0], animGroup);
    hatchGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_tesla_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B705';
        const stripeH = h * 0.16;
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 24, 0); ctx2d.lineTo(x + 6, stripeH); ctx2d.lineTo(x - 18, stripeH);
            ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(x, h - stripeH); ctx2d.lineTo(x + 24, h - stripeH); ctx2d.lineTo(x + 6, h); ctx2d.lineTo(x - 18, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.26); ctx2d.lineTo(w * 0.14, h * 0.54); ctx2d.lineTo(w * 0.22, h * 0.54);
        ctx2d.lineTo(w * 0.17, h * 0.76); ctx2d.lineTo(w * 0.31, h * 0.46); ctx2d.lineTo(w * 0.23, h * 0.46);
        ctx2d.closePath(); ctx2d.fill();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HV-TESLA 04', w * 0.36, h * 0.50, w * 0.58);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.15, transparent: false });
    mountSurfaceDecal('tesla_hazard_decal', frontHatch, matHazardDecal, [0.56 * S, 0.34 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.075 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear Power Junction Box & Cooling Louvers (Back-3/4 Polish)
    const rearBox = makeMesh('tesla_rear_junction', makeRoundedBox(0.92 * S, 0.52 * S, 0.22 * S, 0.03 * S, 2, 2.5), matTrim);
    mountOnBounds(rearBox, bunkerBase, '-z', 0.03 * S, [0, -0.08 * S, 0], animGroup);
    const finGeo = makeRoundedBox(0.74 * S, 0.04 * S, 0.08 * S, 0.01 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`tesla_rear_louver_${f + 1}`, finGeo, matSteel);
        fin.position.set(0, L.bunkerBaseY + 0.26 * S + f * 0.12 * S, -(L.bunkerD * 0.5 + 0.12 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Side Power Conduit Flanges (port_a / port_b)
    const portFlangeGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.14 * S, 0.04 * S], [0.10 * S, 0.04 * S],
        [0.10 * S, 0.16 * S], [0.13 * S, 0.16 * S], [0.13 * S, 0.20 * S], [0, 0.20 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const flange = makeMesh(`tesla_power_port_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matSteel);
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * (L.bunkerW * 0.46), L.bunkerBaseY + 0.34 * S, -0.34 * S);
        animGroup.add(flange);
    }
    portFlangeGeo.dispose();

    // Hero Asymmetric Low-Profile Grounding Transformer (strictly below yawPivotY - 0.10*S, clamped inside plinth)
    const txX = -0.96 * S;
    const txZ = 0.72 * S;
    const txBox = markNamedPart(makeMesh('tesla_ground_transformer', makeRoundedBox(0.36 * S, 0.42 * S, 0.34 * S, 0.03 * S, 2, 2.5), matTrim));
    txBox.position.set(txX, L.plinthH + 0.19 * S, txZ);
    animGroup.add(txBox);
    const txCoilGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.10 * S, 0.05 * S], [0.07 * S, 0.09 * S],
        [0.10 * S, 0.14 * S], [0.07 * S, 0.18 * S], [0.09 * S, 0.22 * S], [0, 0.22 * S]
    ], 10);
    const txInsulator = makeMesh('tesla_ground_insulator', txCoilGeo, matCeramic);
    txInsulator.position.set(txX, L.plinthH + 0.39 * S, txZ);
    animGroup.add(txInsulator);
    txCoilGeo.dispose();
    const txBeacon = makeMesh('tesla_ground_beacon', new THREE.SphereGeometry(0.055 * S, 10, 8), matGlow, false);
    txBeacon.position.set(txX, L.plinthH + 0.64 * S, txZ);
    animGroup.add(txBeacon);

    // Slew Bearing Ring
    const slewGeo = makeLatheProfile([
        [0, 0], [L.rSlew + 0.08 * S, 0], [L.rSlew + 0.08 * S, 0.06 * S],
        [L.rSlew, 0.09 * S], [L.rSlew, 0.17 * S], [L.rSlew - 0.06 * S, 0.20 * S], [0, 0.20 * S]
    ], 20);
    const slewRing = markNamedPart(makeMesh('tesla_slew_ring', slewGeo, matSlew));
    slewRing.position.set(0, L.slewBaseY, 0);
    animGroup.add(slewRing);
    slewGeo.dispose();

    // 2. 360-Degree Rotating Turret Assembly
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const deckMesh = markNamedPart(makeMesh('tesla_turret_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.06 * S, 2, 2.45, 0.94)), matArmor));
    deckMesh.position.set(0, L.deckH * 0.5, -0.04 * S);
    turretYaw.add(deckMesh);

    // Twin Armored Trunnion Cheeks
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.54 * S, 0.86 * S, 0.04 * S, 2, 2.45, 0.90));
    const capGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.06 * S], [0.09 * S, 0.09 * S], [0, 0.09 * S]], 12);
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`tesla_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
        cheek.position.set(sgn * 0.58 * S, L.deckH + 0.18 * S, L.trunnionLocalZ);
        turretYaw.add(cheek);

        const axleCap = makeMesh(`tesla_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matSteel);
        axleCap.rotation.z = -sgn * Math.PI * 0.5;
        axleCap.position.set(sgn * 0.69 * S, L.trunnionLocalY, L.trunnionLocalZ);
        turretYaw.add(axleCap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    // Rear Counterweight Dynamo & Circular Voltage Gauge
    const dynamoMesh = markNamedPart(makeMesh('tesla_rear_dynamo', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.62 * S, 0.66 * S, 0.05 * S, 2, 2.45, 0.92)), matTrim));
    dynamoMesh.position.set(0, L.deckH + 0.28 * S, -0.56 * S);
    turretYaw.add(dynamoMesh);

    const drumGeo = makeLatheProfile([[0, -0.24 * S], [0.15 * S, -0.24 * S], [0.16 * S, -0.18 * S], [0.16 * S, 0.18 * S], [0.15 * S, 0.24 * S], [0, 0.24 * S]], 14);
    for (const sgn of [-1, 1]) {
        const drum = makeMesh(`tesla_dynamo_drum_${sgn > 0 ? 'l' : 'r'}`, drumGeo, matCopper);
        drum.position.set(sgn * 0.34 * S, L.deckH + 0.34 * S, -0.78 * S);
        turretYaw.add(drum);
    }
    drumGeo.dispose();

    const matVoltGauge = makeCanvasDecal('mat_tesla_volt_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#00E5FF';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.85, Math.PI * 2.15); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5A36';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    const gaugeCapGeo = makeLatheProfile([[0, 0], [0.14 * S, 0], [0.14 * S, 0.05 * S], [0.12 * S, 0.06 * S], [0, 0.06 * S]], 16);
    gaugeCapGeo.rotateX(-Math.PI * 0.5);
    const gaugeCap = makeMesh('tesla_rear_gauge_bezel', gaugeCapGeo, matSteel);
    gaugeCap.position.set(0, L.deckH + 0.34 * S, -0.88 * S);
    turretYaw.add(gaugeCap);
    gaugeCapGeo.dispose();
    mountSurfaceDecal('tesla_rear_gauge_face', gaugeCap, matVoltGauge, [0.21 * S, 0.21 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYaw
    });

    // Hero Asymmetric Targeting Sensor Pod on Left Side of Turret
    const sensorPod = markNamedPart(makeMesh('tesla_sensor_pod', makeRoundedBox(0.28 * S, 0.30 * S, 0.48 * S, 0.04 * S, 2, 2.5), matArmor));
    sensorPod.position.set(0.80 * S, L.deckH + 0.36 * S, 0.14 * S);
    turretYaw.add(sensorPod);
    const lensRingGeo = new THREE.TorusGeometry(0.085 * S, 0.018 * S, 8, 16);
    const lensRing = makeMesh('tesla_sensor_bezel', lensRingGeo, matSteel);
    lensRing.position.set(0.80 * S, L.deckH + 0.36 * S, 0.38 * S);
    turretYaw.add(lensRing);
    lensRingGeo.dispose();
    const lensGlass = makeMesh('tesla_sensor_lens', new THREE.SphereGeometry(0.075 * S, 10, 8), matGlass, false);
    lensGlass.scale.set(1, 1, 0.45);
    lensGlass.position.set(0.80 * S, L.deckH + 0.36 * S, 0.37 * S);
    turretYaw.add(lensGlass);
    const lensCore = makeMesh('tesla_sensor_dot', new THREE.SphereGeometry(0.036 * S, 8, 6), matGlow, false);
    lensCore.position.set(0.80 * S, L.deckH + 0.36 * S, 0.36 * S);
    turretYaw.add(lensCore);

    const antGeo = makeTaperedTube([[0, 0, 0], [0.02 * S, 0.26 * S, -0.02 * S], [0.03 * S, 0.52 * S, -0.05 * S]], [0.022 * S, 0.014 * S, 0.008 * S], 6, 6);
    const antMesh = makeMesh('tesla_sensor_antenna', antGeo, matSteel);
    antMesh.position.set(0.86 * S, L.deckH + 0.48 * S, 0.02 * S);
    turretYaw.add(antMesh);
    antGeo.dispose();

    // Dorsal Tesla Induction Spire + Spinning Stabilizer Rotor + Core Energy Orb
    const spireMastGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.20 * S, 0.14 * S], [0.13 * S, 0.42 * S],
        [0.18 * S, 0.48 * S], [0.11 * S, 0.56 * S], [0.08 * S, 0.72 * S], [0, 0.72 * S]
    ], 14);
    const spireMast = markNamedPart(makeMesh('tesla_dorsal_mast', spireMastGeo, matCeramic));
    spireMast.position.set(0, L.deckH + 0.56 * S, L.dorsalLocalZ);
    turretYaw.add(spireMast);
    spireMastGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [0, L.deckH + 1.04 * S, L.dorsalLocalZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorRingGeo = new THREE.TorusGeometry(L.rRotor, 0.038 * S, 10, 24);
    rotorRingGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('tesla_crown_rotor', rotorRingGeo, matCopperSpin)));
    rotorRingGeo.dispose();
    const vaneGeo = makeRoundedBox(0.11 * S, 0.14 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    for (let v = 0; v < 3; v++) {
        const a = (v / 3) * Math.PI * 2;
        const vane = makeMesh(`tesla_crown_vane_${v + 1}`, vaneGeo, matCopperSpin);
        vane.position.set(Math.cos(a) * (L.rRotor + 0.04 * S), 0, Math.sin(a) * (L.rRotor + 0.04 * S));
        vane.rotation.y = -a;
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYaw, [0, L.deckH + 1.32 * S, L.dorsalLocalZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreOrb = markNamedPart(makeMesh('tesla_dorsal_core_orb', new THREE.SphereGeometry(L.rCoreOrb, 14, 12), matGlow, false));
    corePivot.add(coreOrb);
    const coreCageGeo = new THREE.TorusGeometry(L.rCoreOrb + 0.045 * S, 0.018 * S, 8, 18);
    const coreCage = makeMesh('tesla_dorsal_core_cage', coreCageGeo, matSteel);
    corePivot.add(coreCage);
    coreCageGeo.dispose();

    // Modular Structure Knob: Flanking Armored Capacitor Banks
    if (hasCapacitorBanks) {
        const capBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.44 * S, 0.68 * S, 0.04 * S, 2, 2.45));
        const capCellGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.105 * S, 0.07 * S], [0.08 * S, 0.12 * S],
            [0.105 * S, 0.18 * S], [0.085 * S, 0.24 * S], [0, 0.24 * S]
        ], 10);
        const stripGeo = makeRoundedBox(0.03 * S, 0.07 * S, 0.44 * S, 0.008 * S, 1, 2.6);
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const bank = markNamedPart(makeMesh(`tesla_cap_bank_${sideTag}`, capBoxGeo, matArmor));
            bank.position.set(sgn * 0.86 * S, L.deckH + 0.14 * S, -0.34 * S);
            turretYaw.add(bank);

            const strip = makeMesh(`tesla_cap_strip_${sideTag}`, stripGeo, matGlow, false);
            strip.position.set(sgn * 1.02 * S, L.deckH + 0.16 * S, -0.34 * S);
            turretYaw.add(strip);

            for (const [ci, dz] of [-0.18 * S, 0.18 * S].entries()) {
                const cell = makeMesh(`tesla_cap_cell_${sideTag}_${ci + 1}`, capCellGeo, matCeramic);
                cell.position.set(sgn * 0.86 * S, L.deckH + 0.35 * S, -0.34 * S + dz);
                turretYaw.add(cell);
            }

            const cableGeo = makeTaperedTube([
                [sgn * 0.82 * S, L.deckH + 0.46 * S, -0.52 * S],
                [sgn * 0.72 * S, L.deckH + 0.58 * S, -0.66 * S],
                [sgn * 0.46 * S, L.deckH + 0.46 * S, -0.66 * S]
            ], 0.036 * S, 10, 8);
            turretYaw.add(makeMesh(`tesla_cap_cable_${sideTag}`, cableGeo, matTrim));
            cableGeo.dispose();
        }
        capBoxGeo.dispose();
        capCellGeo.dispose();
        stripGeo.dispose();
    }

    // 3. Elevating Tesla Arc Projector Barrel & Recoil Assembly
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 10] }
    }));

    const breechMesh = markNamedPart(makeMesh('tesla_barrel_breech', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.50 * S, 0.66 * S, 0.05 * S, 2, 2.45)), matTrim));
    breechMesh.position.set(0, 0, 0.06 * S);
    barrelPitch.add(breechMesh);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0.34 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const coreShaftGeo = makeLatheProfile([
        [0, -0.10 * S], [L.rBarrelCore + 0.03 * S, -0.10 * S],
        [L.rBarrelCore, 0.12 * S], [L.rBarrelCore * 0.88, L.barrelLen], [0, L.barrelLen]
    ], 14);
    coreShaftGeo.rotateX(Math.PI * 0.5);
    const coreShaft = markNamedPart(makeMesh('tesla_barrel_shaft', coreShaftGeo, matCeramic));
    recoilPivot.add(coreShaft);
    coreShaftGeo.dispose();

    // Parametric Tesla Induction Coil Rings (2..4 rings)
    const coilGeo = new THREE.TorusGeometry(L.rCoilMajor, L.rCoilTube, 10, 24);
    const ringStartZ = 0.22 * S;
    const ringEndZ = L.barrelLen - 0.18 * S;
    for (let r = 0; r < coilRings; r++) {
        const t = coilRings === 1 ? 0.5 : r / (coilRings - 1);
        const rz = ringStartZ + t * (ringEndZ - ringStartZ);
        const ringScale = 1.0 - t * 0.18;
        const ring = makeMesh(`tesla_coil_ring_${r + 1}`, coilGeo, matCopper);
        ring.position.set(0, 0, rz);
        ring.scale.set(ringScale, ringScale, 1.0);
        recoilPivot.add(ring);
    }
    coilGeo.dispose();

    // 3 Radial Structural Standoff Rails + Discharge Prongs + Arc Filaments
    const muzzleCollarGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.24 * S, 0.06 * S], [0.18 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    muzzleCollarGeo.rotateX(Math.PI * 0.5);
    const muzzleCollar = markNamedPart(makeMesh('tesla_muzzle_collar', muzzleCollarGeo, matSteel));
    muzzleCollar.position.set(0, 0, L.barrelLen - 0.06 * S);
    recoilPivot.add(muzzleCollar);
    muzzleCollarGeo.dispose();

    const emitterOrb = markNamedPart(makeMesh('tesla_muzzle_orb', new THREE.SphereGeometry(0.11 * S, 12, 10), matGlow, false));
    emitterOrb.position.set(0, 0, L.barrelLen + 0.12 * S);
    recoilPivot.add(emitterOrb);

    for (let p = 0; p < 3; p++) {
        const ang = Math.PI * 0.5 + (p * Math.PI * 2) / 3;
        const cx = Math.cos(ang);
        const cy = Math.sin(ang);

        makeStrutBetween(
            `tesla_barrel_rail_${p + 1}`,
            [cx * 0.25 * S, cy * 0.25 * S, -0.02 * S],
            [cx * 0.20 * S, cy * 0.20 * S, L.barrelLen + 0.02 * S],
            [0.026 * S, 0.020 * S],
            matSteel,
            { parent: recoilPivot, embed: 0.02 * S }
        );

        const prongGeo = makeTaperedTube([
            [cx * 0.19 * S, cy * 0.19 * S, L.barrelLen + 0.02 * S],
            [cx * 0.22 * S, cy * 0.22 * S, L.barrelLen + 0.14 * S],
            [cx * 0.15 * S, cy * 0.15 * S, L.barrelLen + 0.24 * S]
        ], [0.026 * S, 0.020 * S, 0.010 * S], 8, 6);
        recoilPivot.add(makeMesh(`tesla_emitter_prong_${p + 1}`, prongGeo, matCopper));
        prongGeo.dispose();

        const arcGeo = makeLightningBoltGeo(
            [cx * 0.15 * S, cy * 0.15 * S, L.barrelLen + 0.23 * S],
            [cx * 0.05 * S, cy * 0.05 * S, L.barrelLen + 0.13 * S],
            { segments: 6, jaggedness: 0.025 * S, radius: 0.008 * S, branches: 0, seed: 101 + p * 37 }
        );
        const arcMesh = makeMesh(`tesla_muzzle_arc_${p + 1}`, arcGeo, matGlow, false);
        arcMesh.userData.allowFloat = true;
        recoilPivot.add(arcMesh);
        arcGeo.dispose();
    }

    // 4. Sockets & Analytical Colliders
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-(L.bunkerW * 0.46 + 0.20 * S), L.bunkerBaseY + 0.34 * S, -0.34 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.bunkerW * 0.46 + 0.20 * S, L.bunkerBaseY + 0.34 * S, -0.34 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('roof_mount', turretYaw, [0, L.deckH + 1.48 * S, L.dorsalLocalZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinth, bunkerBase, slewRing], { name: 'col_tesla_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([deckMesh, dynamoMesh], { name: 'col_tesla_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_tesla_barrel', type: 'capsule', axis: 'z', parentNode: barrelPitch, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}